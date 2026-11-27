import { useEffect, useRef } from 'react';
import { createApp, h, shallowRef } from 'vue';
import Incidents from './Incidents.vue';

export default function IncidentExplorer(props) {
  const host = useRef(null);
  const state = useRef(null);
  useEffect(() => {
    state.current = shallowRef(props);
    const app = createApp({ setup: () => () => h(Incidents, state.current.value) });
    app.mount(host.current);
    return () => app.unmount();
  }, []);
  useEffect(() => {
    state.current.value = props;
  }, [props]);
  return <div ref={host} />;
}
