from contextlib import asynccontextmanager
from typing import Literal
from uuid import UUID

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, ConfigDict, Field

from .schema import ROOT
from .store import ModelChangedError, Store


class Inputs(BaseModel):
    model_config = ConfigDict(extra="forbid", allow_inf_nan=False)
    air_delta: float = Field(0, ge=-6, le=6)
    rpm_delta: int = Field(0, ge=-500, le=500)
    torque_delta: float = Field(0, ge=-15, le=20)
    wear_delta: int = Field(0, ge=-80, le=140)
    dropout: float = Field(0, ge=0, le=100)


class NewRun(BaseModel):
    id: UUID
    warmup: bool = True


class BatchRequest(BaseModel):
    request_id: UUID
    scenario: Literal["normal", "cooling", "dropout", "custom"] = "normal"
    controls: Inputs = Field(default_factory=Inputs)


def create_app(provided_store=None):
    @asynccontextmanager
    async def lifespan(app):
        app.state.store = provided_store or Store.open()
        yield

    app = FastAPI(title="ML Sentinel", version="1.0.0", lifespan=lifespan)

    @app.exception_handler(ModelChangedError)
    async def changed(request: Request, exc: ModelChangedError):
        return JSONResponse({"detail": str(exc)}, status_code=409)

    @app.exception_handler(KeyError)
    async def missing(request: Request, exc: KeyError):
        return JSONResponse({"detail": exc.args[0]}, status_code=404)

    @app.get("/api/model")
    def metadata():
        return app.state.store.bundle["metadata"]

    @app.get("/api/runs")
    def runs():
        return app.state.store.list_runs()

    @app.post("/api/runs")
    def start(body: NewRun):
        return app.state.store.create(str(body.id), body.warmup)

    @app.get("/api/runs/{run}")
    def read(run: UUID):
        return app.state.store.snapshot(str(run))

    @app.post("/api/runs/{run}/batches")
    def advance(run: UUID, body: BatchRequest):
        return app.state.store.append(
            str(run), str(body.request_id), body.scenario, body.controls.model_dump()
        )

    @app.get("/api/runs/{run}/batches/{seq}")
    def detail(run: UUID, seq: int):
        return app.state.store.batch(str(run), seq)

    @app.post("/api/runs/{run}/labels")
    def release(run: UUID):
        return app.state.store.release(str(run))

    @app.post("/api/runs/{run}/incidents/{incident}/acknowledge")
    def acknowledge(run: UUID, incident: int):
        return app.state.store.acknowledge(str(run), incident)

    dist = ROOT / "frontend" / "dist"
    if dist.is_dir():
        app.mount("/", StaticFiles(directory=str(dist), html=True), name="dashboard")
    return app


app = create_app()
