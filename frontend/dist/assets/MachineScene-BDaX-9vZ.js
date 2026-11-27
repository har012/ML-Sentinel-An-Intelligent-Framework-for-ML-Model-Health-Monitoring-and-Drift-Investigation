import{r as Xt,j as Xr}from"./index-DTJOKje3.js";import{c as Yr,N as Rt,S as mr,C as We,R as Kr,V as dt,w as Vn,M as jt,F as _r,W as oi,a as Vt,b as nt,L as qt,H as En,U as yt,D as Tt,B as vt,d as en,e as ye,f as Sn,p as qr,E as $r,P as dn,A as Zr,g as bn,h as ct,i as xt,j as mn,k as Qn,l as tn,m as nn,n as vr,o as Qr,q as Bt,r as _n,s as Jr,t as jr,u as Yt,O as ea,v as ta,x as na,y as ia,z as ra,G as aa,I as oa,J as sa,K as ca,Q as la,T as fa,X as da,Y as ua,Z as pa,_ as ha,$ as ma,a0 as _a,a1 as va,a2 as Pn,a3 as Gt,a4 as sn,a5 as ga,a6 as Qt,a7 as Ea,a8 as Sa,a9 as Ma,aa as Ta,ab as gr,ac as xa,ad as Aa,ae as Ra,af as Ca,ag as Be,ah as ba,ai as Pa,aj as La,ak as Nt,al as Jn,am as un,an as At,ao as Er,ap as It,aq as Mt,ar as vn,as as Sr,at as Mr,au as Tr,av as xr,aw as Ua,ax as wa,ay as Da,az as Ia,aA as Ar,aB as Dt,aC as ya,aD as Na,aE as Oa,aF as Rr,aG as Fa,aH as Cr,aI as br,aJ as Ln,aK as Un,aL as wn,aM as Dn,aN as Ke,aO as si,aP as ci,aQ as li,aR as fi,aS as di,aT as ui,aU as pi,aV as hi,aW as mi,aX as _i,aY as vi,aZ as gi,a_ as Ei,a$ as Si,b0 as Mi,b1 as Ti,b2 as xi,b3 as Ai,b4 as Ri,b5 as Ci,b6 as bi,b7 as Pi,b8 as Li,b9 as Ui,ba as wi,bb as Di,bc as Ii,bd as yi,be as kn,bf as zn,bg as Wn,bh as Xn,bi as Yn,bj as Kn,bk as qn,bl as Ba,bm as Ni,bn as Ga,bo as pn,bp as Ha,bq as Oi,br as Fi,bs as Bi,bt as gn,bu as $n,bv as Va,bw as Pr,bx as ka,by as Mn,bz as za,bA as Wa,bB as Lr,bC as Tn,bD as Gi,bE as Ur,bF as Hi,bG as wr,bH as rn,bI as kt,bJ as Dr,bK as Xa,bL as Ya,bM as Ka,bN as qa,bO as Vi,bP as ft,bQ as $a,bR as Za,bS as Qa,bT as Ja,bU as ja,bV as Ir,bW as eo,bX as to,bY as no,bZ as io,b_ as ro,b$ as ao,c0 as oo,c1 as so,c2 as co,c3 as lo,c4 as fo,c5 as uo,c6 as po,c7 as In,c8 as ho,c9 as mo,ca as _o,cb as ki,cc as zi,cd as yn,ce as vo,cf as go,cg as Eo,ch as So}from"./three-core-xoVPo9ZX.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yr(){let e=null,n=!1,t=null,i=null;function s(a,d){t(a,d),i=e.requestAnimationFrame(s)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(s),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function Mo(e){const n=new WeakMap;function t(f,T){const m=f.array,L=f.usage,_=m.byteLength,v=e.createBuffer();e.bindBuffer(T,v),e.bufferData(T,m,L),f.onUploadCallback();let g;if(m instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)g=e.HALF_FLOAT;else if(m instanceof Uint16Array)f.isFloat16BufferAttribute?g=e.HALF_FLOAT:g=e.UNSIGNED_SHORT;else if(m instanceof Int16Array)g=e.SHORT;else if(m instanceof Uint32Array)g=e.UNSIGNED_INT;else if(m instanceof Int32Array)g=e.INT;else if(m instanceof Int8Array)g=e.BYTE;else if(m instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:g,bytesPerElement:m.BYTES_PER_ELEMENT,version:f.version,size:_}}function i(f,T,m){const L=T.array,_=T.updateRanges;if(e.bindBuffer(m,f),_.length===0)e.bufferSubData(m,0,L);else{_.sort((g,y)=>g.start-y.start);let v=0;for(let g=1;g<_.length;g++){const y=_[v],A=_[g];A.start<=y.start+y.count+1?y.count=Math.max(y.count,A.start+A.count-y.start):(++v,_[v]=A)}_.length=v+1;for(let g=0,y=_.length;g<y;g++){const A=_[g];e.bufferSubData(m,A.start*L.BYTES_PER_ELEMENT,L,A.start,A.count)}T.clearUpdateRanges()}T.onUploadCallback()}function s(f){return f.isInterleavedBufferAttribute&&(f=f.data),n.get(f)}function a(f){f.isInterleavedBufferAttribute&&(f=f.data);const T=n.get(f);T&&(e.deleteBuffer(T.buffer),n.delete(f))}function d(f,T){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const L=n.get(f);(!L||L.version<f.version)&&n.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const m=n.get(f);if(m===void 0)n.set(f,t(f,T));else if(m.version<f.version){if(m.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(m.buffer,f,T),m.version=f.version}}return{get:s,remove:a,update:d}}var To=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xo=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ao=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ro=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Co=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Po=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Lo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uo=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,wo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Do=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Io=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yo=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,No=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Oo=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Fo=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Bo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Go=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ho=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vo=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ko=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wo=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Xo=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Yo=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ko=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,qo=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$o=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zo=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qo=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jo="gl_FragColor = linearToOutputTexel( gl_FragColor );",jo=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,es=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ts=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ns=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,is=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rs=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,as=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,os=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ss=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cs=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ls=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fs=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ds=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,us=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ps=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,hs=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ms=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_s=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vs=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gs=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Es=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ss=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ms=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ts=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xs=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,As=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cs=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bs=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ps=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ls=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Us=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ws=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ds=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Is=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ys=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ns=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Os=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fs=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Bs=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gs=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hs=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vs=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ks=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zs=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ws=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Xs=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ys=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ks=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qs=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$s=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zs=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Qs=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Js=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,js=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ec=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ic=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,rc=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ac=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,oc=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cc=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fc=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hc=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,mc=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_c=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ec=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tc=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ac=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Pc=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lc=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Uc=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,wc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ic=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yc=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Oc=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fc=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bc=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gc=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hc=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vc=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,kc=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zc=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wc=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xc=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Yc=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kc=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qc=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$c=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zc=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qc=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jc=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jc=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,el=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ie={alphahash_fragment:To,alphahash_pars_fragment:xo,alphamap_fragment:Ao,alphamap_pars_fragment:Ro,alphatest_fragment:Co,alphatest_pars_fragment:bo,aomap_fragment:Po,aomap_pars_fragment:Lo,batching_pars_vertex:Uo,batching_vertex:wo,begin_vertex:Do,beginnormal_vertex:Io,bsdfs:yo,iridescence_fragment:No,bumpmap_pars_fragment:Oo,clipping_planes_fragment:Fo,clipping_planes_pars_fragment:Bo,clipping_planes_pars_vertex:Go,clipping_planes_vertex:Ho,color_fragment:Vo,color_pars_fragment:ko,color_pars_vertex:zo,color_vertex:Wo,common:Xo,cube_uv_reflection_fragment:Yo,defaultnormal_vertex:Ko,displacementmap_pars_vertex:qo,displacementmap_vertex:$o,emissivemap_fragment:Zo,emissivemap_pars_fragment:Qo,colorspace_fragment:Jo,colorspace_pars_fragment:jo,envmap_fragment:es,envmap_common_pars_fragment:ts,envmap_pars_fragment:ns,envmap_pars_vertex:is,envmap_physical_pars_fragment:hs,envmap_vertex:rs,fog_vertex:as,fog_pars_vertex:os,fog_fragment:ss,fog_pars_fragment:cs,gradientmap_pars_fragment:ls,lightmap_pars_fragment:fs,lights_lambert_fragment:ds,lights_lambert_pars_fragment:us,lights_pars_begin:ps,lights_toon_fragment:ms,lights_toon_pars_fragment:_s,lights_phong_fragment:vs,lights_phong_pars_fragment:gs,lights_physical_fragment:Es,lights_physical_pars_fragment:Ss,lights_fragment_begin:Ms,lights_fragment_maps:Ts,lights_fragment_end:xs,logdepthbuf_fragment:As,logdepthbuf_pars_fragment:Rs,logdepthbuf_pars_vertex:Cs,logdepthbuf_vertex:bs,map_fragment:Ps,map_pars_fragment:Ls,map_particle_fragment:Us,map_particle_pars_fragment:ws,metalnessmap_fragment:Ds,metalnessmap_pars_fragment:Is,morphinstance_vertex:ys,morphcolor_vertex:Ns,morphnormal_vertex:Os,morphtarget_pars_vertex:Fs,morphtarget_vertex:Bs,normal_fragment_begin:Gs,normal_fragment_maps:Hs,normal_pars_fragment:Vs,normal_pars_vertex:ks,normal_vertex:zs,normalmap_pars_fragment:Ws,clearcoat_normal_fragment_begin:Xs,clearcoat_normal_fragment_maps:Ys,clearcoat_pars_fragment:Ks,iridescence_pars_fragment:qs,opaque_fragment:$s,packing:Zs,premultiplied_alpha_fragment:Qs,project_vertex:Js,dithering_fragment:js,dithering_pars_fragment:ec,roughnessmap_fragment:tc,roughnessmap_pars_fragment:nc,shadowmap_pars_fragment:ic,shadowmap_pars_vertex:rc,shadowmap_vertex:ac,shadowmask_pars_fragment:oc,skinbase_vertex:sc,skinning_pars_vertex:cc,skinning_vertex:lc,skinnormal_vertex:fc,specularmap_fragment:dc,specularmap_pars_fragment:uc,tonemapping_fragment:pc,tonemapping_pars_fragment:hc,transmission_fragment:mc,transmission_pars_fragment:_c,uv_pars_fragment:vc,uv_pars_vertex:gc,uv_vertex:Ec,worldpos_vertex:Sc,background_vert:Mc,background_frag:Tc,backgroundCube_vert:xc,backgroundCube_frag:Ac,cube_vert:Rc,cube_frag:Cc,depth_vert:bc,depth_frag:Pc,distanceRGBA_vert:Lc,distanceRGBA_frag:Uc,equirect_vert:wc,equirect_frag:Dc,linedashed_vert:Ic,linedashed_frag:yc,meshbasic_vert:Nc,meshbasic_frag:Oc,meshlambert_vert:Fc,meshlambert_frag:Bc,meshmatcap_vert:Gc,meshmatcap_frag:Hc,meshnormal_vert:Vc,meshnormal_frag:kc,meshphong_vert:zc,meshphong_frag:Wc,meshphysical_vert:Xc,meshphysical_frag:Yc,meshtoon_vert:Kc,meshtoon_frag:qc,points_vert:$c,points_frag:Zc,shadow_vert:Qc,shadow_frag:Jc,sprite_vert:jc,sprite_frag:el},ie={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Et={basic:{uniforms:ft([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:ft([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new We(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:ft([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:ft([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:ft([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new We(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:ft([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:ft([ie.points,ie.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:ft([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:ft([ie.common,ie.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:ft([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:ft([ie.sprite,ie.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:ft([ie.common,ie.displacementmap,{referencePosition:{value:new ye},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:ft([ie.lights,ie.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Et.physical={uniforms:ft([Et.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const cn={r:0,b:0,g:0},Pt=new Ur,tl=new jt;function nl(e,n,t,i,s,a,d){const f=new We(0);let T=a===!0?0:1,m,L,_=null,v=0,g=null;function y(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:n).get(M)),M}function A(b){let M=!1;const D=y(b);D===null?r(f,T):D&&D.isColor&&(r(D,1),M=!0);const S=e.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,d):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,d),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function l(b,M){const D=y(M);D&&(D.isCubeTexture||D.mapping===Mn)?(L===void 0&&(L=new At(new Tn(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Gi(Et.backgroundCube.uniforms),vertexShader:Et.backgroundCube.vertexShader,fragmentShader:Et.backgroundCube.fragmentShader,side:vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),L.geometry.deleteAttribute("normal"),L.geometry.deleteAttribute("uv"),L.onBeforeRender=function(S,w,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(L.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(L)),Pt.copy(M.backgroundRotation),Pt.x*=-1,Pt.y*=-1,Pt.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Pt.y*=-1,Pt.z*=-1),L.material.uniforms.envMap.value=D,L.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,L.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,L.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,L.material.uniforms.backgroundRotation.value.setFromMatrix4(tl.makeRotationFromEuler(Pt)),L.material.toneMapped=nt.getTransfer(D.colorSpace)!==Ke,(_!==D||v!==D.version||g!==e.toneMapping)&&(L.material.needsUpdate=!0,_=D,v=D.version,g=e.toneMapping),L.layers.enableAll(),b.unshift(L,L.geometry,L.material,0,0,null)):D&&D.isTexture&&(m===void 0&&(m=new At(new xr(2,2),new Nt({name:"BackgroundMaterial",uniforms:Gi(Et.background.uniforms),vertexShader:Et.background.vertexShader,fragmentShader:Et.background.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=D,m.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,m.material.toneMapped=nt.getTransfer(D.colorSpace)!==Ke,D.matrixAutoUpdate===!0&&D.updateMatrix(),m.material.uniforms.uvTransform.value.copy(D.matrix),(_!==D||v!==D.version||g!==e.toneMapping)&&(m.material.needsUpdate=!0,_=D,v=D.version,g=e.toneMapping),m.layers.enableAll(),b.unshift(m,m.geometry,m.material,0,0,null))}function r(b,M){b.getRGB(cn,Lr(e)),i.buffers.color.setClear(cn.r,cn.g,cn.b,M,d)}function C(){L!==void 0&&(L.geometry.dispose(),L.material.dispose(),L=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return f},setClearColor:function(b,M=1){f.set(b),T=M,r(f,T)},getClearAlpha:function(){return T},setClearAlpha:function(b){T=b,r(f,T)},render:A,addToRenderList:l,dispose:C}}function il(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=v(null);let a=s,d=!1;function f(u,R,F,X,Y){let q=!1;const k=_(X,F,R);a!==k&&(a=k,m(a.object)),q=g(u,X,F,Y),q&&y(u,X,F,Y),Y!==null&&n.update(Y,e.ELEMENT_ARRAY_BUFFER),(q||d)&&(d=!1,M(u,R,F,X),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Y).buffer))}function T(){return e.createVertexArray()}function m(u){return e.bindVertexArray(u)}function L(u){return e.deleteVertexArray(u)}function _(u,R,F){const X=F.wireframe===!0;let Y=i[u.id];Y===void 0&&(Y={},i[u.id]=Y);let q=Y[R.id];q===void 0&&(q={},Y[R.id]=q);let k=q[X];return k===void 0&&(k=v(T()),q[X]=k),k}function v(u){const R=[],F=[],X=[];for(let Y=0;Y<t;Y++)R[Y]=0,F[Y]=0,X[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:X,object:u,attributes:{},index:null}}function g(u,R,F,X){const Y=a.attributes,q=R.attributes;let k=0;const ee=F.getAttributes();for(const H in ee)if(ee[H].location>=0){const Te=Y[H];let we=q[H];if(we===void 0&&(H==="instanceMatrix"&&u.instanceMatrix&&(we=u.instanceMatrix),H==="instanceColor"&&u.instanceColor&&(we=u.instanceColor)),Te===void 0||Te.attribute!==we||we&&Te.data!==we.data)return!0;k++}return a.attributesNum!==k||a.index!==X}function y(u,R,F,X){const Y={},q=R.attributes;let k=0;const ee=F.getAttributes();for(const H in ee)if(ee[H].location>=0){let Te=q[H];Te===void 0&&(H==="instanceMatrix"&&u.instanceMatrix&&(Te=u.instanceMatrix),H==="instanceColor"&&u.instanceColor&&(Te=u.instanceColor));const we={};we.attribute=Te,Te&&Te.data&&(we.data=Te.data),Y[H]=we,k++}a.attributes=Y,a.attributesNum=k,a.index=X}function A(){const u=a.newAttributes;for(let R=0,F=u.length;R<F;R++)u[R]=0}function l(u){r(u,0)}function r(u,R){const F=a.newAttributes,X=a.enabledAttributes,Y=a.attributeDivisors;F[u]=1,X[u]===0&&(e.enableVertexAttribArray(u),X[u]=1),Y[u]!==R&&(e.vertexAttribDivisor(u,R),Y[u]=R)}function C(){const u=a.newAttributes,R=a.enabledAttributes;for(let F=0,X=R.length;F<X;F++)R[F]!==u[F]&&(e.disableVertexAttribArray(F),R[F]=0)}function b(u,R,F,X,Y,q,k){k===!0?e.vertexAttribIPointer(u,R,F,Y,q):e.vertexAttribPointer(u,R,F,X,Y,q)}function M(u,R,F,X){A();const Y=X.attributes,q=F.getAttributes(),k=R.defaultAttributeValues;for(const ee in q){const H=q[ee];if(H.location>=0){let ve=Y[ee];if(ve===void 0&&(ee==="instanceMatrix"&&u.instanceMatrix&&(ve=u.instanceMatrix),ee==="instanceColor"&&u.instanceColor&&(ve=u.instanceColor)),ve!==void 0){const Te=ve.normalized,we=ve.itemSize,Ge=n.get(ve);if(Ge===void 0)continue;const et=Ge.buffer,Je=Ge.type,ke=Ge.bytesPerElement,z=Je===e.INT||Je===e.UNSIGNED_INT||ve.gpuType===Ar;if(ve.isInterleavedBufferAttribute){const $=ve.data,le=$.stride,be=ve.offset;if($.isInstancedInterleavedBuffer){for(let Ee=0;Ee<H.locationSize;Ee++)r(H.location+Ee,$.meshPerAttribute);u.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ee=0;Ee<H.locationSize;Ee++)l(H.location+Ee);e.bindBuffer(e.ARRAY_BUFFER,et);for(let Ee=0;Ee<H.locationSize;Ee++)b(H.location+Ee,we/H.locationSize,Je,Te,le*ke,(be+we/H.locationSize*Ee)*ke,z)}else{if(ve.isInstancedBufferAttribute){for(let $=0;$<H.locationSize;$++)r(H.location+$,ve.meshPerAttribute);u.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let $=0;$<H.locationSize;$++)l(H.location+$);e.bindBuffer(e.ARRAY_BUFFER,et);for(let $=0;$<H.locationSize;$++)b(H.location+$,we/H.locationSize,Je,Te,we*ke,we/H.locationSize*$*ke,z)}}else if(k!==void 0){const Te=k[ee];if(Te!==void 0)switch(Te.length){case 2:e.vertexAttrib2fv(H.location,Te);break;case 3:e.vertexAttrib3fv(H.location,Te);break;case 4:e.vertexAttrib4fv(H.location,Te);break;default:e.vertexAttrib1fv(H.location,Te)}}}}C()}function D(){G();for(const u in i){const R=i[u];for(const F in R){const X=R[F];for(const Y in X)L(X[Y].object),delete X[Y];delete R[F]}delete i[u]}}function S(u){if(i[u.id]===void 0)return;const R=i[u.id];for(const F in R){const X=R[F];for(const Y in X)L(X[Y].object),delete X[Y];delete R[F]}delete i[u.id]}function w(u){for(const R in i){const F=i[R];if(F[u.id]===void 0)continue;const X=F[u.id];for(const Y in X)L(X[Y].object),delete X[Y];delete F[u.id]}}function G(){p(),d=!0,a!==s&&(a=s,m(a.object))}function p(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:f,reset:G,resetDefaultState:p,dispose:D,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:A,enableAttribute:l,disableUnusedAttributes:C}}function rl(e,n,t){let i;function s(m){i=m}function a(m,L){e.drawArrays(i,m,L),t.update(L,i,1)}function d(m,L,_){_!==0&&(e.drawArraysInstanced(i,m,L,_),t.update(L,i,_))}function f(m,L,_){if(_===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,m,0,L,0,_);let g=0;for(let y=0;y<_;y++)g+=L[y];t.update(g,i,1)}function T(m,L,_,v){if(_===0)return;const g=n.get("WEBGL_multi_draw");if(g===null)for(let y=0;y<m.length;y++)d(m[y],L[y],v[y]);else{g.multiDrawArraysInstancedWEBGL(i,m,0,L,0,v,0,_);let y=0;for(let A=0;A<_;A++)y+=L[A]*v[A];t.update(y,i,1)}}this.setMode=s,this.render=a,this.renderInstances=d,this.renderMultiDraw=f,this.renderMultiDrawInstances=T}function al(e,n,t,i){let s;function a(){if(s!==void 0)return s;if(n.has("EXT_texture_filter_anisotropic")===!0){const w=n.get("EXT_texture_filter_anisotropic");s=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function d(w){return!(w!==xt&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(w){const G=w===En&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(w!==yt&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Dt&&!G)}function T(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const L=T(m);L!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",L,"instead."),m=L);const _=t.logarithmicDepthBuffer===!0,v=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_TEXTURE_SIZE),l=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),r=e.getParameter(e.MAX_VERTEX_ATTRIBS),C=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),D=y>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:T,textureFormatReadable:d,textureTypeReadable:f,precision:m,logarithmicDepthBuffer:_,reversedDepthBuffer:v,maxTextures:g,maxVertexTextures:y,maxTextureSize:A,maxCubemapSize:l,maxAttributes:r,maxVertexUniforms:C,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:D,maxSamples:S}}function ol(e){const n=this;let t=null,i=0,s=!1,a=!1;const d=new Ca,f=new Be,T={value:null,needsUpdate:!1};this.uniform=T,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const g=_.length!==0||v||i!==0||s;return s=v,i=_.length,g},this.beginShadows=function(){a=!0,L(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(_,v){t=L(_,v,0)},this.setState=function(_,v,g){const y=_.clippingPlanes,A=_.clipIntersection,l=_.clipShadows,r=e.get(_);if(!s||y===null||y.length===0||a&&!l)a?L(null):m();else{const C=a?0:i,b=C*4;let M=r.clippingState||null;T.value=M,M=L(y,v,b,g);for(let D=0;D!==b;++D)M[D]=t[D];r.clippingState=M,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=C}};function m(){T.value!==t&&(T.value=t,T.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function L(_,v,g,y){const A=_!==null?_.length:0;let l=null;if(A!==0){if(l=T.value,y!==!0||l===null){const r=g+A*4,C=v.matrixWorldInverse;f.getNormalMatrix(C),(l===null||l.length<r)&&(l=new Float32Array(r));for(let b=0,M=g;b!==A;++b,M+=4)d.copy(_[b]).applyMatrix4(C,f),d.normal.toArray(l,M),l[M+3]=d.constant}T.value=l,T.needsUpdate=!0}return n.numPlanes=A,n.numIntersection=0,l}}function sl(e){let n=new WeakMap;function t(d,f){return f===gn?d.mapping=rn:f===$n&&(d.mapping=kt),d}function i(d){if(d&&d.isTexture){const f=d.mapping;if(f===gn||f===$n)if(n.has(d)){const T=n.get(d).texture;return t(T,d.mapping)}else{const T=d.image;if(T&&T.height>0){const m=new Va(T.height);return m.fromEquirectangularTexture(e,d),n.set(d,m),d.addEventListener("dispose",s),t(m.texture,d.mapping)}else return null}}return d}function s(d){const f=d.target;f.removeEventListener("dispose",s);const T=n.get(f);T!==void 0&&(n.delete(f),T.dispose())}function a(){n=new WeakMap}return{get:i,dispose:a}}const Ht=4,Wi=[.125,.215,.35,.446,.526,.582],wt=20,Nn=new Dr,Xi=new We;let On=null,Fn=0,Bn=0,Gn=!1;const Ut=(1+Math.sqrt(5))/2,Ft=1/Ut,Yi=[new ye(-Ut,Ft,0),new ye(Ut,Ft,0),new ye(-Ft,0,Ut),new ye(Ft,0,Ut),new ye(0,Ut,-Ft),new ye(0,Ut,Ft),new ye(-1,1,-1),new ye(1,1,-1),new ye(-1,1,1),new ye(1,1,1)],cl=new ye;class Ki{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,s=100,a={}){const{size:d=256,position:f=cl}=a;On=this._renderer.getRenderTarget(),Fn=this._renderer.getActiveCubeFace(),Bn=this._renderer.getActiveMipmapLevel(),Gn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const T=this._allocateTargets();return T.depthBuffer=!0,this._sceneToCubeUV(n,i,s,T,f),t>0&&this._blur(T,0,0,t),this._applyPMREM(T),this._cleanup(T),T}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zi(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$i(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(On,Fn,Bn),this._renderer.xr.enabled=Gn,n.scissorTest=!1,ln(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===rn||n.mapping===kt?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),On=this._renderer.getRenderTarget(),Fn=this._renderer.getActiveCubeFace(),Bn=this._renderer.getActiveMipmapLevel(),Gn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:En,format:xt,colorSpace:Sn,depthBuffer:!1},s=qi(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qi(n,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ll(a)),this._blurMaterial=fl(a,n,t)}return s}_compileMaterial(n){const t=new At(this._lodPlanes[0],n);this._renderer.compile(t,Nn)}_sceneToCubeUV(n,t,i,s,a){const T=new dn(90,1,t,i),m=[1,-1,1,1,1,1],L=[1,1,1,-1,-1,-1],_=this._renderer,v=_.autoClear,g=_.toneMapping;_.getClearColor(Xi),_.toneMapping=Rt,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(s),_.clearDepth(),_.setRenderTarget(null));const A=new Xa({name:"PMREM.Background",side:vt,depthWrite:!1,depthTest:!1}),l=new At(new Tn,A);let r=!1;const C=n.background;C?C.isColor&&(A.color.copy(C),n.background=null,r=!0):(A.color.copy(Xi),r=!0);for(let b=0;b<6;b++){const M=b%3;M===0?(T.up.set(0,m[b],0),T.position.set(a.x,a.y,a.z),T.lookAt(a.x+L[b],a.y,a.z)):M===1?(T.up.set(0,0,m[b]),T.position.set(a.x,a.y,a.z),T.lookAt(a.x,a.y+L[b],a.z)):(T.up.set(0,m[b],0),T.position.set(a.x,a.y,a.z),T.lookAt(a.x,a.y,a.z+L[b]));const D=this._cubeSize;ln(s,M*D,b>2?D:0,D,D),_.setRenderTarget(s),r&&_.render(l,T),_.render(n,T)}l.geometry.dispose(),l.material.dispose(),_.toneMapping=g,_.autoClear=v,n.background=C}_textureToCubeUV(n,t){const i=this._renderer,s=n.mapping===rn||n.mapping===kt;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zi()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$i());const a=s?this._cubemapMaterial:this._equirectMaterial,d=new At(this._lodPlanes[0],a),f=a.uniforms;f.envMap.value=n;const T=this._cubeSize;ln(t,0,0,3*T,2*T),i.setRenderTarget(t),i.render(d,Nn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const d=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),f=Yi[(s-a-1)%Yi.length];this._blur(n,a-1,a,d,f)}t.autoClear=i}_blur(n,t,i,s,a){const d=this._pingPongRenderTarget;this._halfBlur(n,d,t,i,s,"latitudinal",a),this._halfBlur(d,n,i,i,s,"longitudinal",a)}_halfBlur(n,t,i,s,a,d,f){const T=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const L=3,_=new At(this._lodPlanes[s],m),v=m.uniforms,g=this._sizeLods[i]-1,y=isFinite(a)?Math.PI/(2*g):2*Math.PI/(2*wt-1),A=a/y,l=isFinite(a)?1+Math.floor(L*A):wt;l>wt&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${l} samples when the maximum is set to ${wt}`);const r=[];let C=0;for(let w=0;w<wt;++w){const G=w/A,p=Math.exp(-G*G/2);r.push(p),w===0?C+=p:w<l&&(C+=2*p)}for(let w=0;w<r.length;w++)r[w]=r[w]/C;v.envMap.value=n.texture,v.samples.value=l,v.weights.value=r,v.latitudinal.value=d==="latitudinal",f&&(v.poleAxis.value=f);const{_lodMax:b}=this;v.dTheta.value=y,v.mipInt.value=b-i;const M=this._sizeLods[s],D=3*M*(s>b-Ht?s-b+Ht:0),S=4*(this._cubeSize-M);ln(t,D,S,3*M,2*M),T.setRenderTarget(t),T.render(_,Nn)}}function ll(e){const n=[],t=[],i=[];let s=e;const a=e-Ht+1+Wi.length;for(let d=0;d<a;d++){const f=Math.pow(2,s);t.push(f);let T=1/f;d>e-Ht?T=Wi[d-e+Ht-1]:d===0&&(T=0),i.push(T);const m=1/(f-2),L=-m,_=1+m,v=[L,L,_,L,_,_,L,L,_,_,L,_],g=6,y=6,A=3,l=2,r=1,C=new Float32Array(A*y*g),b=new Float32Array(l*y*g),M=new Float32Array(r*y*g);for(let S=0;S<g;S++){const w=S%3*2/3-1,G=S>2?0:-1,p=[w,G,0,w+2/3,G,0,w+2/3,G+1,0,w,G,0,w+2/3,G+1,0,w,G+1,0];C.set(p,A*y*S),b.set(v,l*y*S);const u=[S,S,S,S,S,S];M.set(u,r*y*S)}const D=new Jn;D.setAttribute("position",new un(C,A)),D.setAttribute("uv",new un(b,l)),D.setAttribute("faceIndex",new un(M,r)),n.push(D),s>Ht&&s--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function qi(e,n,t){const i=new Vt(e,n,t);return i.texture.mapping=Mn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ln(e,n,t,i,s){e.viewport.set(n,t,i,s),e.scissor.set(n,t,i,s)}function fl(e,n,t){const i=new Float32Array(wt),s=new ye(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:wt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:It,depthTest:!1,depthWrite:!1})}function $i(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:It,depthTest:!1,depthWrite:!1})}function Zi(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:It,depthTest:!1,depthWrite:!1})}function jn(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function dl(e){let n=new WeakMap,t=null;function i(f){if(f&&f.isTexture){const T=f.mapping,m=T===gn||T===$n,L=T===rn||T===kt;if(m||L){let _=n.get(f);const v=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return t===null&&(t=new Ki(e)),_=m?t.fromEquirectangular(f,_):t.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,n.set(f,_),_.texture;if(_!==void 0)return _.texture;{const g=f.image;return m&&g&&g.height>0||L&&g&&s(g)?(t===null&&(t=new Ki(e)),_=m?t.fromEquirectangular(f):t.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,n.set(f,_),f.addEventListener("dispose",a),_.texture):null}}}return f}function s(f){let T=0;const m=6;for(let L=0;L<m;L++)f[L]!==void 0&&T++;return T===m}function a(f){const T=f.target;T.removeEventListener("dispose",a);const m=n.get(T);m!==void 0&&(n.delete(T),m.dispose())}function d(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:d}}function ul(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return n[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Vn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function pl(e,n,t,i){const s={},a=new WeakMap;function d(_){const v=_.target;v.index!==null&&n.remove(v.index);for(const y in v.attributes)n.remove(v.attributes[y]);v.removeEventListener("dispose",d),delete s[v.id];const g=a.get(v);g&&(n.remove(g),a.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function f(_,v){return s[v.id]===!0||(v.addEventListener("dispose",d),s[v.id]=!0,t.memory.geometries++),v}function T(_){const v=_.attributes;for(const g in v)n.update(v[g],e.ARRAY_BUFFER)}function m(_){const v=[],g=_.index,y=_.attributes.position;let A=0;if(g!==null){const C=g.array;A=g.version;for(let b=0,M=C.length;b<M;b+=3){const D=C[b+0],S=C[b+1],w=C[b+2];v.push(D,S,S,w,w,D)}}else if(y!==void 0){const C=y.array;A=y.version;for(let b=0,M=C.length/3-1;b<M;b+=3){const D=b+0,S=b+1,w=b+2;v.push(D,S,S,w,w,D)}}else return;const l=new(qa(v)?Ya:Ka)(v,1);l.version=A;const r=a.get(_);r&&n.remove(r),a.set(_,l)}function L(_){const v=a.get(_);if(v){const g=_.index;g!==null&&v.version<g.version&&m(_)}else m(_);return a.get(_)}return{get:f,update:T,getWireframeAttribute:L}}function hl(e,n,t){let i;function s(v){i=v}let a,d;function f(v){a=v.type,d=v.bytesPerElement}function T(v,g){e.drawElements(i,g,a,v*d),t.update(g,i,1)}function m(v,g,y){y!==0&&(e.drawElementsInstanced(i,g,a,v*d,y),t.update(g,i,y))}function L(v,g,y){if(y===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,a,v,0,y);let l=0;for(let r=0;r<y;r++)l+=g[r];t.update(l,i,1)}function _(v,g,y,A){if(y===0)return;const l=n.get("WEBGL_multi_draw");if(l===null)for(let r=0;r<v.length;r++)m(v[r]/d,g[r],A[r]);else{l.multiDrawElementsInstancedWEBGL(i,g,0,a,v,0,A,0,y);let r=0;for(let C=0;C<y;C++)r+=g[C]*A[C];t.update(r,i,1)}}this.setMode=s,this.setIndex=f,this.render=T,this.renderInstances=m,this.renderMultiDraw=L,this.renderMultiDrawInstances=_}function ml(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,d,f){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=f*(a/3);break;case e.LINES:t.lines+=f*(a/2);break;case e.LINE_STRIP:t.lines+=f*(a-1);break;case e.LINE_LOOP:t.lines+=f*a;break;case e.POINTS:t.points+=f*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:s,update:i}}function _l(e,n,t){const i=new WeakMap,s=new dt;function a(d,f,T){const m=d.morphTargetInfluences,L=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,_=L!==void 0?L.length:0;let v=i.get(f);if(v===void 0||v.count!==_){let p=function(){w.dispose(),i.delete(f),f.removeEventListener("dispose",p)};v!==void 0&&v.texture.dispose();const g=f.morphAttributes.position!==void 0,y=f.morphAttributes.normal!==void 0,A=f.morphAttributes.color!==void 0,l=f.morphAttributes.position||[],r=f.morphAttributes.normal||[],C=f.morphAttributes.color||[];let b=0;g===!0&&(b=1),y===!0&&(b=2),A===!0&&(b=3);let M=f.attributes.position.count*b,D=1;M>n.maxTextureSize&&(D=Math.ceil(M/n.maxTextureSize),M=n.maxTextureSize);const S=new Float32Array(M*D*4*_),w=new Pr(S,M,D,_);w.type=Dt,w.needsUpdate=!0;const G=b*4;for(let u=0;u<_;u++){const R=l[u],F=r[u],X=C[u],Y=M*D*4*u;for(let q=0;q<R.count;q++){const k=q*G;g===!0&&(s.fromBufferAttribute(R,q),S[Y+k+0]=s.x,S[Y+k+1]=s.y,S[Y+k+2]=s.z,S[Y+k+3]=0),y===!0&&(s.fromBufferAttribute(F,q),S[Y+k+4]=s.x,S[Y+k+5]=s.y,S[Y+k+6]=s.z,S[Y+k+7]=0),A===!0&&(s.fromBufferAttribute(X,q),S[Y+k+8]=s.x,S[Y+k+9]=s.y,S[Y+k+10]=s.z,S[Y+k+11]=X.itemSize===4?s.w:1)}}v={count:_,texture:w,size:new ct(M,D)},i.set(f,v),f.addEventListener("dispose",p)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)T.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let g=0;for(let A=0;A<m.length;A++)g+=m[A];const y=f.morphTargetsRelative?1:1-g;T.getUniforms().setValue(e,"morphTargetBaseInfluence",y),T.getUniforms().setValue(e,"morphTargetInfluences",m)}T.getUniforms().setValue(e,"morphTargetsTexture",v.texture,t),T.getUniforms().setValue(e,"morphTargetsTextureSize",v.size)}return{update:a}}function vl(e,n,t,i){let s=new WeakMap;function a(T){const m=i.render.frame,L=T.geometry,_=n.get(T,L);if(s.get(_)!==m&&(n.update(_),s.set(_,m)),T.isInstancedMesh&&(T.hasEventListener("dispose",f)===!1&&T.addEventListener("dispose",f),s.get(T)!==m&&(t.update(T.instanceMatrix,e.ARRAY_BUFFER),T.instanceColor!==null&&t.update(T.instanceColor,e.ARRAY_BUFFER),s.set(T,m))),T.isSkinnedMesh){const v=T.skeleton;s.get(v)!==m&&(v.update(),s.set(v,m))}return _}function d(){s=new WeakMap}function f(T){const m=T.target;m.removeEventListener("dispose",f),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:a,dispose:d}}const Nr=new ao,Qi=new vr(1,1),Or=new Pr,Fr=new ro,Br=new io,Ji=[],ji=[],er=new Float32Array(16),tr=new Float32Array(9),nr=new Float32Array(4);function zt(e,n,t){const i=e[0];if(i<=0||i>0)return e;const s=n*t;let a=Ji[s];if(a===void 0&&(a=new Float32Array(s),Ji[s]=a),n!==0){i.toArray(a,0);for(let d=1,f=0;d!==n;++d)f+=t,e[d].toArray(a,f)}return a}function it(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function rt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function xn(e,n){let t=ji[n];t===void 0&&(t=new Int32Array(n),ji[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function gl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function El(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(it(t,n))return;e.uniform2fv(this.addr,n),rt(t,n)}}function Sl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(it(t,n))return;e.uniform3fv(this.addr,n),rt(t,n)}}function Ml(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(it(t,n))return;e.uniform4fv(this.addr,n),rt(t,n)}}function Tl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(it(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),rt(t,n)}else{if(it(t,i))return;nr.set(i),e.uniformMatrix2fv(this.addr,!1,nr),rt(t,i)}}function xl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(it(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),rt(t,n)}else{if(it(t,i))return;tr.set(i),e.uniformMatrix3fv(this.addr,!1,tr),rt(t,i)}}function Al(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(it(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),rt(t,n)}else{if(it(t,i))return;er.set(i),e.uniformMatrix4fv(this.addr,!1,er),rt(t,i)}}function Rl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Cl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(it(t,n))return;e.uniform2iv(this.addr,n),rt(t,n)}}function bl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(it(t,n))return;e.uniform3iv(this.addr,n),rt(t,n)}}function Pl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(it(t,n))return;e.uniform4iv(this.addr,n),rt(t,n)}}function Ll(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Ul(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(it(t,n))return;e.uniform2uiv(this.addr,n),rt(t,n)}}function wl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(it(t,n))return;e.uniform3uiv(this.addr,n),rt(t,n)}}function Dl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(it(t,n))return;e.uniform4uiv(this.addr,n),rt(t,n)}}function Il(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?(Qi.compareFunction=gr,a=Qi):a=Nr,t.setTexture2D(n||a,s)}function yl(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(n||Fr,s)}function Nl(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(n||Br,s)}function Ol(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(n||Or,s)}function Fl(e){switch(e){case 5126:return gl;case 35664:return El;case 35665:return Sl;case 35666:return Ml;case 35674:return Tl;case 35675:return xl;case 35676:return Al;case 5124:case 35670:return Rl;case 35667:case 35671:return Cl;case 35668:case 35672:return bl;case 35669:case 35673:return Pl;case 5125:return Ll;case 36294:return Ul;case 36295:return wl;case 36296:return Dl;case 35678:case 36198:case 36298:case 36306:case 35682:return Il;case 35679:case 36299:case 36307:return yl;case 35680:case 36300:case 36308:case 36293:return Nl;case 36289:case 36303:case 36311:case 36292:return Ol}}function Bl(e,n){e.uniform1fv(this.addr,n)}function Gl(e,n){const t=zt(n,this.size,2);e.uniform2fv(this.addr,t)}function Hl(e,n){const t=zt(n,this.size,3);e.uniform3fv(this.addr,t)}function Vl(e,n){const t=zt(n,this.size,4);e.uniform4fv(this.addr,t)}function kl(e,n){const t=zt(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function zl(e,n){const t=zt(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Wl(e,n){const t=zt(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Xl(e,n){e.uniform1iv(this.addr,n)}function Yl(e,n){e.uniform2iv(this.addr,n)}function Kl(e,n){e.uniform3iv(this.addr,n)}function ql(e,n){e.uniform4iv(this.addr,n)}function $l(e,n){e.uniform1uiv(this.addr,n)}function Zl(e,n){e.uniform2uiv(this.addr,n)}function Ql(e,n){e.uniform3uiv(this.addr,n)}function Jl(e,n){e.uniform4uiv(this.addr,n)}function jl(e,n,t){const i=this.cache,s=n.length,a=xn(t,s);it(i,a)||(e.uniform1iv(this.addr,a),rt(i,a));for(let d=0;d!==s;++d)t.setTexture2D(n[d]||Nr,a[d])}function ef(e,n,t){const i=this.cache,s=n.length,a=xn(t,s);it(i,a)||(e.uniform1iv(this.addr,a),rt(i,a));for(let d=0;d!==s;++d)t.setTexture3D(n[d]||Fr,a[d])}function tf(e,n,t){const i=this.cache,s=n.length,a=xn(t,s);it(i,a)||(e.uniform1iv(this.addr,a),rt(i,a));for(let d=0;d!==s;++d)t.setTextureCube(n[d]||Br,a[d])}function nf(e,n,t){const i=this.cache,s=n.length,a=xn(t,s);it(i,a)||(e.uniform1iv(this.addr,a),rt(i,a));for(let d=0;d!==s;++d)t.setTexture2DArray(n[d]||Or,a[d])}function rf(e){switch(e){case 5126:return Bl;case 35664:return Gl;case 35665:return Hl;case 35666:return Vl;case 35674:return kl;case 35675:return zl;case 35676:return Wl;case 5124:case 35670:return Xl;case 35667:case 35671:return Yl;case 35668:case 35672:return Kl;case 35669:case 35673:return ql;case 5125:return $l;case 36294:return Zl;case 36295:return Ql;case 36296:return Jl;case 35678:case 36198:case 36298:case 36306:case 35682:return jl;case 35679:case 36299:case 36307:return ef;case 35680:case 36300:case 36308:case 36293:return tf;case 36289:case 36303:case 36311:case 36292:return nf}}class af{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Fl(t.type)}}class of{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rf(t.type)}}class sf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const s=this.seq;for(let a=0,d=s.length;a!==d;++a){const f=s[a];f.setValue(n,t[f.id],i)}}}const Hn=/(\w+)(\])?(\[|\.)?/g;function ir(e,n){e.seq.push(n),e.map[n.id]=n}function cf(e,n,t){const i=e.name,s=i.length;for(Hn.lastIndex=0;;){const a=Hn.exec(i),d=Hn.lastIndex;let f=a[1];const T=a[2]==="]",m=a[3];if(T&&(f=f|0),m===void 0||m==="["&&d+2===s){ir(t,m===void 0?new af(f,e,n):new of(f,e,n));break}else{let _=t.map[f];_===void 0&&(_=new sf(f),ir(t,_)),t=_}}}class hn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=n.getActiveUniform(t,s),d=n.getUniformLocation(t,a.name);cf(a,d,this)}}setValue(n,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(n,i,s)}setOptional(n,t,i){const s=t[i];s!==void 0&&this.setValue(n,i,s)}static upload(n,t,i,s){for(let a=0,d=t.length;a!==d;++a){const f=t[a],T=i[f.id];T.needsUpdate!==!1&&f.setValue(n,T.value,s)}}static seqWithValue(n,t){const i=[];for(let s=0,a=n.length;s!==a;++s){const d=n[s];d.id in t&&i.push(d)}return i}}function rr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const lf=37297;let ff=0;function df(e,n){const t=e.split(`
`),i=[],s=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let d=s;d<a;d++){const f=d+1;i.push(`${f===n?">":" "} ${f}: ${t[d]}`)}return i.join(`
`)}const ar=new Be;function uf(e){nt._getMatrix(ar,nt.workingColorSpace,e);const n=`mat3( ${ar.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(e)){case wr:return[n,"LinearTransferOETF"];case Ke:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function or(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const d=/ERROR: 0:(\d+)/.exec(a);if(d){const f=parseInt(d[1]);return t.toUpperCase()+`

`+a+`

`+df(e.getShaderSource(n),f)}else return a}function pf(e,n){const t=uf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hf(e,n){let t;switch(n){case no:t="Linear";break;case to:t="Reinhard";break;case eo:t="Cineon";break;case Ir:t="ACESFilmic";break;case ja:t="AgX";break;case Ja:t="Neutral";break;case Qa:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fn=new ye;function mf(){nt.getLuminanceCoefficients(fn);const e=fn.x.toFixed(4),n=fn.y.toFixed(4),t=fn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _f(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($t).join(`
`)}function vf(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function gf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=e.getActiveAttrib(n,s),d=a.name;let f=1;a.type===e.FLOAT_MAT2&&(f=2),a.type===e.FLOAT_MAT3&&(f=3),a.type===e.FLOAT_MAT4&&(f=4),t[d]={type:a.type,location:e.getAttribLocation(n,d),locationSize:f}}return t}function $t(e){return e!==""}function sr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function cr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Ef=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zn(e){return e.replace(Ef,Mf)}const Sf=new Map;function Mf(e,n){let t=Ie[n];if(t===void 0){const i=Sf.get(n);if(i!==void 0)t=Ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Zn(t)}const Tf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lr(e){return e.replace(Tf,xf)}function xf(e,n,t,i){let s="";for(let a=parseInt(n);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function fr(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function Af(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Er?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Za?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Mt&&(n="SHADOWMAP_TYPE_VSM"),n}function Rf(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case rn:case kt:n="ENVMAP_TYPE_CUBE";break;case Mn:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Cf(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case kt:n="ENVMAP_MODE_REFRACTION";break}return n}function bf(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case lo:n="ENVMAP_BLENDING_MULTIPLY";break;case co:n="ENVMAP_BLENDING_MIX";break;case so:n="ENVMAP_BLENDING_ADD";break}return n}function Pf(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Lf(e,n,t,i){const s=e.getContext(),a=t.defines;let d=t.vertexShader,f=t.fragmentShader;const T=Af(t),m=Rf(t),L=Cf(t),_=bf(t),v=Pf(t),g=_f(t),y=vf(a),A=s.createProgram();let l,r,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter($t).join(`
`),l.length>0&&(l+=`
`),r=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter($t).join(`
`),r.length>0&&(r+=`
`)):(l=[fr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+L:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+T:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($t).join(`
`),r=[fr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+L:"",t.envMap?"#define "+_:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+T:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rt?"#define TONE_MAPPING":"",t.toneMapping!==Rt?Ie.tonemapping_pars_fragment:"",t.toneMapping!==Rt?hf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,pf("linearToOutputTexel",t.outputColorSpace),mf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($t).join(`
`)),d=Zn(d),d=sr(d,t),d=cr(d,t),f=Zn(f),f=sr(f,t),f=cr(f,t),d=lr(d),f=lr(f),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,l=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+l,r=["#define varying in",t.glslVersion===Vi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+r);const b=C+l+d,M=C+r+f,D=rr(s,s.VERTEX_SHADER,b),S=rr(s,s.FRAGMENT_SHADER,M);s.attachShader(A,D),s.attachShader(A,S),t.index0AttributeName!==void 0?s.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function w(R){if(e.debug.checkShaderErrors){const F=s.getProgramInfoLog(A)||"",X=s.getShaderInfoLog(D)||"",Y=s.getShaderInfoLog(S)||"",q=F.trim(),k=X.trim(),ee=Y.trim();let H=!0,ve=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,A,D,S);else{const Te=or(s,D,"vertex"),we=or(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+q+`
`+Te+`
`+we)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(k===""||ee==="")&&(ve=!1);ve&&(R.diagnostics={runnable:H,programLog:q,vertexShader:{log:k,prefix:l},fragmentShader:{log:ee,prefix:r}})}s.deleteShader(D),s.deleteShader(S),G=new hn(s,A),p=gf(s,A)}let G;this.getUniforms=function(){return G===void 0&&w(this),G};let p;this.getAttributes=function(){return p===void 0&&w(this),p};let u=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return u===!1&&(u=s.getProgramParameter(A,lf)),u},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ff++,this.cacheKey=n,this.usedTimes=1,this.program=A,this.vertexShader=D,this.fragmentShader=S,this}let Uf=0;class wf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),d=this._getShaderCacheForMaterial(n);return d.has(s)===!1&&(d.add(s),s.usedTimes++),d.has(a)===!1&&(d.add(a),a.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Df(n),t.set(n,i)),i}}class Df{constructor(n){this.id=Uf++,this.code=n,this.usedTimes=0}}function If(e,n,t,i,s,a,d){const f=new $a,T=new wf,m=new Set,L=[],_=s.logarithmicDepthBuffer,v=s.vertexTextures;let g=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(p){return m.add(p),p===0?"uv":`uv${p}`}function l(p,u,R,F,X){const Y=F.fog,q=X.geometry,k=p.isMeshStandardMaterial?F.environment:null,ee=(p.isMeshStandardMaterial?t:n).get(p.envMap||k),H=ee&&ee.mapping===Mn?ee.image.height:null,ve=y[p.type];p.precision!==null&&(g=s.getMaxPrecision(p.precision),g!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",g,"instead."));const Te=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,we=Te!==void 0?Te.length:0;let Ge=0;q.morphAttributes.position!==void 0&&(Ge=1),q.morphAttributes.normal!==void 0&&(Ge=2),q.morphAttributes.color!==void 0&&(Ge=3);let et,Je,ke,z;if(ve){const He=Et[ve];et=He.vertexShader,Je=He.fragmentShader}else et=p.vertexShader,Je=p.fragmentShader,T.update(p),ke=T.getVertexShaderID(p),z=T.getFragmentShaderID(p);const $=e.getRenderTarget(),le=e.state.buffers.depth.getReversed(),be=X.isInstancedMesh===!0,Ee=X.isBatchedMesh===!0,Oe=!!p.map,ot=!!p.matcap,E=!!ee,qe=!!p.aoMap,Le=!!p.lightMap,Re=!!p.bumpMap,ue=!!p.normalMap,$e=!!p.displacementMap,pe=!!p.emissiveMap,De=!!p.metalnessMap,at=!!p.roughnessMap,tt=p.anisotropy>0,h=p.clearcoat>0,o=p.dispersion>0,I=p.iridescence>0,V=p.sheen>0,K=p.transmission>0,B=tt&&!!p.anisotropyMap,ge=h&&!!p.clearcoatMap,te=h&&!!p.clearcoatNormalMap,he=h&&!!p.clearcoatRoughnessMap,me=I&&!!p.iridescenceMap,J=I&&!!p.iridescenceThicknessMap,oe=V&&!!p.sheenColorMap,Ae=V&&!!p.sheenRoughnessMap,_e=!!p.specularMap,re=!!p.specularColorMap,Ue=!!p.specularIntensityMap,x=K&&!!p.transmissionMap,j=K&&!!p.thicknessMap,ne=!!p.gradientMap,ce=!!p.alphaMap,Z=p.alphaTest>0,W=!!p.alphaHash,de=!!p.extensions;let Pe=Rt;p.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Pe=e.toneMapping);const Xe={shaderID:ve,shaderType:p.type,shaderName:p.name,vertexShader:et,fragmentShader:Je,defines:p.defines,customVertexShaderID:ke,customFragmentShaderID:z,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:g,batching:Ee,batchingColor:Ee&&X._colorsTexture!==null,instancing:be,instancingColor:be&&X.instanceColor!==null,instancingMorph:be&&X.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:$===null?e.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Sn,alphaToCoverage:!!p.alphaToCoverage,map:Oe,matcap:ot,envMap:E,envMapMode:E&&ee.mapping,envMapCubeUVHeight:H,aoMap:qe,lightMap:Le,bumpMap:Re,normalMap:ue,displacementMap:v&&$e,emissiveMap:pe,normalMapObjectSpace:ue&&p.normalMapType===Wa,normalMapTangentSpace:ue&&p.normalMapType===za,metalnessMap:De,roughnessMap:at,anisotropy:tt,anisotropyMap:B,clearcoat:h,clearcoatMap:ge,clearcoatNormalMap:te,clearcoatRoughnessMap:he,dispersion:o,iridescence:I,iridescenceMap:me,iridescenceThicknessMap:J,sheen:V,sheenColorMap:oe,sheenRoughnessMap:Ae,specularMap:_e,specularColorMap:re,specularIntensityMap:Ue,transmission:K,transmissionMap:x,thicknessMap:j,gradientMap:ne,opaque:p.transparent===!1&&p.blending===pn&&p.alphaToCoverage===!1,alphaMap:ce,alphaTest:Z,alphaHash:W,combine:p.combine,mapUv:Oe&&A(p.map.channel),aoMapUv:qe&&A(p.aoMap.channel),lightMapUv:Le&&A(p.lightMap.channel),bumpMapUv:Re&&A(p.bumpMap.channel),normalMapUv:ue&&A(p.normalMap.channel),displacementMapUv:$e&&A(p.displacementMap.channel),emissiveMapUv:pe&&A(p.emissiveMap.channel),metalnessMapUv:De&&A(p.metalnessMap.channel),roughnessMapUv:at&&A(p.roughnessMap.channel),anisotropyMapUv:B&&A(p.anisotropyMap.channel),clearcoatMapUv:ge&&A(p.clearcoatMap.channel),clearcoatNormalMapUv:te&&A(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&A(p.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&A(p.iridescenceMap.channel),iridescenceThicknessMapUv:J&&A(p.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&A(p.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&A(p.sheenRoughnessMap.channel),specularMapUv:_e&&A(p.specularMap.channel),specularColorMapUv:re&&A(p.specularColorMap.channel),specularIntensityMapUv:Ue&&A(p.specularIntensityMap.channel),transmissionMapUv:x&&A(p.transmissionMap.channel),thicknessMapUv:j&&A(p.thicknessMap.channel),alphaMapUv:ce&&A(p.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ue||tt),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!q.attributes.uv&&(Oe||ce),fog:!!Y,useFog:p.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:p.flatShading===!0&&p.wireframe===!1,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:le,skinning:X.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ge,numDirLights:u.directional.length,numPointLights:u.point.length,numSpotLights:u.spot.length,numSpotLightMaps:u.spotLightMap.length,numRectAreaLights:u.rectArea.length,numHemiLights:u.hemi.length,numDirLightShadows:u.directionalShadowMap.length,numPointLightShadows:u.pointShadowMap.length,numSpotLightShadows:u.spotShadowMap.length,numSpotLightShadowsWithMaps:u.numSpotLightShadowsWithMaps,numLightProbes:u.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Oe&&p.map.isVideoTexture===!0&&nt.getTransfer(p.map.colorSpace)===Ke,decodeVideoTextureEmissive:pe&&p.emissiveMap.isVideoTexture===!0&&nt.getTransfer(p.emissiveMap.colorSpace)===Ke,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Tt,flipSided:p.side===vt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:de&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&p.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Xe.vertexUv1s=m.has(1),Xe.vertexUv2s=m.has(2),Xe.vertexUv3s=m.has(3),m.clear(),Xe}function r(p){const u=[];if(p.shaderID?u.push(p.shaderID):(u.push(p.customVertexShaderID),u.push(p.customFragmentShaderID)),p.defines!==void 0)for(const R in p.defines)u.push(R),u.push(p.defines[R]);return p.isRawShaderMaterial===!1&&(C(u,p),b(u,p),u.push(e.outputColorSpace)),u.push(p.customProgramCacheKey),u.join()}function C(p,u){p.push(u.precision),p.push(u.outputColorSpace),p.push(u.envMapMode),p.push(u.envMapCubeUVHeight),p.push(u.mapUv),p.push(u.alphaMapUv),p.push(u.lightMapUv),p.push(u.aoMapUv),p.push(u.bumpMapUv),p.push(u.normalMapUv),p.push(u.displacementMapUv),p.push(u.emissiveMapUv),p.push(u.metalnessMapUv),p.push(u.roughnessMapUv),p.push(u.anisotropyMapUv),p.push(u.clearcoatMapUv),p.push(u.clearcoatNormalMapUv),p.push(u.clearcoatRoughnessMapUv),p.push(u.iridescenceMapUv),p.push(u.iridescenceThicknessMapUv),p.push(u.sheenColorMapUv),p.push(u.sheenRoughnessMapUv),p.push(u.specularMapUv),p.push(u.specularColorMapUv),p.push(u.specularIntensityMapUv),p.push(u.transmissionMapUv),p.push(u.thicknessMapUv),p.push(u.combine),p.push(u.fogExp2),p.push(u.sizeAttenuation),p.push(u.morphTargetsCount),p.push(u.morphAttributeCount),p.push(u.numDirLights),p.push(u.numPointLights),p.push(u.numSpotLights),p.push(u.numSpotLightMaps),p.push(u.numHemiLights),p.push(u.numRectAreaLights),p.push(u.numDirLightShadows),p.push(u.numPointLightShadows),p.push(u.numSpotLightShadows),p.push(u.numSpotLightShadowsWithMaps),p.push(u.numLightProbes),p.push(u.shadowMapType),p.push(u.toneMapping),p.push(u.numClippingPlanes),p.push(u.numClipIntersection),p.push(u.depthPacking)}function b(p,u){f.disableAll(),u.supportsVertexTextures&&f.enable(0),u.instancing&&f.enable(1),u.instancingColor&&f.enable(2),u.instancingMorph&&f.enable(3),u.matcap&&f.enable(4),u.envMap&&f.enable(5),u.normalMapObjectSpace&&f.enable(6),u.normalMapTangentSpace&&f.enable(7),u.clearcoat&&f.enable(8),u.iridescence&&f.enable(9),u.alphaTest&&f.enable(10),u.vertexColors&&f.enable(11),u.vertexAlphas&&f.enable(12),u.vertexUv1s&&f.enable(13),u.vertexUv2s&&f.enable(14),u.vertexUv3s&&f.enable(15),u.vertexTangents&&f.enable(16),u.anisotropy&&f.enable(17),u.alphaHash&&f.enable(18),u.batching&&f.enable(19),u.dispersion&&f.enable(20),u.batchingColor&&f.enable(21),u.gradientMap&&f.enable(22),p.push(f.mask),f.disableAll(),u.fog&&f.enable(0),u.useFog&&f.enable(1),u.flatShading&&f.enable(2),u.logarithmicDepthBuffer&&f.enable(3),u.reversedDepthBuffer&&f.enable(4),u.skinning&&f.enable(5),u.morphTargets&&f.enable(6),u.morphNormals&&f.enable(7),u.morphColors&&f.enable(8),u.premultipliedAlpha&&f.enable(9),u.shadowMapEnabled&&f.enable(10),u.doubleSided&&f.enable(11),u.flipSided&&f.enable(12),u.useDepthPacking&&f.enable(13),u.dithering&&f.enable(14),u.transmission&&f.enable(15),u.sheen&&f.enable(16),u.opaque&&f.enable(17),u.pointsUvs&&f.enable(18),u.decodeVideoTexture&&f.enable(19),u.decodeVideoTextureEmissive&&f.enable(20),u.alphaToCoverage&&f.enable(21),p.push(f.mask)}function M(p){const u=y[p.type];let R;if(u){const F=Et[u];R=ka.clone(F.uniforms)}else R=p.uniforms;return R}function D(p,u){let R;for(let F=0,X=L.length;F<X;F++){const Y=L[F];if(Y.cacheKey===u){R=Y,++R.usedTimes;break}}return R===void 0&&(R=new Lf(e,u,p,a),L.push(R)),R}function S(p){if(--p.usedTimes===0){const u=L.indexOf(p);L[u]=L[L.length-1],L.pop(),p.destroy()}}function w(p){T.remove(p)}function G(){T.dispose()}return{getParameters:l,getProgramCacheKey:r,getUniforms:M,acquireProgram:D,releaseProgram:S,releaseShaderCache:w,programs:L,dispose:G}}function yf(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let f=e.get(d);return f===void 0&&(f={},e.set(d,f)),f}function i(d){e.delete(d)}function s(d,f,T){e.get(d)[f]=T}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:s,dispose:a}}function Nf(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function dr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function ur(){const e=[];let n=0;const t=[],i=[],s=[];function a(){n=0,t.length=0,i.length=0,s.length=0}function d(_,v,g,y,A,l){let r=e[n];return r===void 0?(r={id:_.id,object:_,geometry:v,material:g,groupOrder:y,renderOrder:_.renderOrder,z:A,group:l},e[n]=r):(r.id=_.id,r.object=_,r.geometry=v,r.material=g,r.groupOrder=y,r.renderOrder=_.renderOrder,r.z=A,r.group=l),n++,r}function f(_,v,g,y,A,l){const r=d(_,v,g,y,A,l);g.transmission>0?i.push(r):g.transparent===!0?s.push(r):t.push(r)}function T(_,v,g,y,A,l){const r=d(_,v,g,y,A,l);g.transmission>0?i.unshift(r):g.transparent===!0?s.unshift(r):t.unshift(r)}function m(_,v){t.length>1&&t.sort(_||Nf),i.length>1&&i.sort(v||dr),s.length>1&&s.sort(v||dr)}function L(){for(let _=n,v=e.length;_<v;_++){const g=e[_];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:f,unshift:T,finish:L,sort:m}}function Of(){let e=new WeakMap;function n(i,s){const a=e.get(i);let d;return a===void 0?(d=new ur,e.set(i,[d])):s>=a.length?(d=new ur,a.push(d)):d=a[s],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function Ff(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new ye,color:new We};break;case"SpotLight":t={position:new ye,direction:new ye,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ye,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ye,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new ye,halfWidth:new ye,halfHeight:new ye};break}return e[n.id]=t,t}}}function Bf(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Gf=0;function Hf(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Vf(e){const n=new Ff,t=Bf(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)i.probe.push(new ye);const s=new ye,a=new jt,d=new jt;function f(m){let L=0,_=0,v=0;for(let p=0;p<9;p++)i.probe[p].set(0,0,0);let g=0,y=0,A=0,l=0,r=0,C=0,b=0,M=0,D=0,S=0,w=0;m.sort(Hf);for(let p=0,u=m.length;p<u;p++){const R=m[p],F=R.color,X=R.intensity,Y=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)L+=F.r*X,_+=F.g*X,v+=F.b*X;else if(R.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(R.sh.coefficients[k],X);w++}else if(R.isDirectionalLight){const k=n.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const ee=R.shadow,H=t.get(R);H.shadowIntensity=ee.intensity,H.shadowBias=ee.bias,H.shadowNormalBias=ee.normalBias,H.shadowRadius=ee.radius,H.shadowMapSize=ee.mapSize,i.directionalShadow[g]=H,i.directionalShadowMap[g]=q,i.directionalShadowMatrix[g]=R.shadow.matrix,C++}i.directional[g]=k,g++}else if(R.isSpotLight){const k=n.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(F).multiplyScalar(X),k.distance=Y,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,i.spot[A]=k;const ee=R.shadow;if(R.map&&(i.spotLightMap[D]=R.map,D++,ee.updateMatrices(R),R.castShadow&&S++),i.spotLightMatrix[A]=ee.matrix,R.castShadow){const H=t.get(R);H.shadowIntensity=ee.intensity,H.shadowBias=ee.bias,H.shadowNormalBias=ee.normalBias,H.shadowRadius=ee.radius,H.shadowMapSize=ee.mapSize,i.spotShadow[A]=H,i.spotShadowMap[A]=q,M++}A++}else if(R.isRectAreaLight){const k=n.get(R);k.color.copy(F).multiplyScalar(X),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),i.rectArea[l]=k,l++}else if(R.isPointLight){const k=n.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){const ee=R.shadow,H=t.get(R);H.shadowIntensity=ee.intensity,H.shadowBias=ee.bias,H.shadowNormalBias=ee.normalBias,H.shadowRadius=ee.radius,H.shadowMapSize=ee.mapSize,H.shadowCameraNear=ee.camera.near,H.shadowCameraFar=ee.camera.far,i.pointShadow[y]=H,i.pointShadowMap[y]=q,i.pointShadowMatrix[y]=R.shadow.matrix,b++}i.point[y]=k,y++}else if(R.isHemisphereLight){const k=n.get(R);k.skyColor.copy(R.color).multiplyScalar(X),k.groundColor.copy(R.groundColor).multiplyScalar(X),i.hemi[r]=k,r++}}l>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ie.LTC_FLOAT_1,i.rectAreaLTC2=ie.LTC_FLOAT_2):(i.rectAreaLTC1=ie.LTC_HALF_1,i.rectAreaLTC2=ie.LTC_HALF_2)),i.ambient[0]=L,i.ambient[1]=_,i.ambient[2]=v;const G=i.hash;(G.directionalLength!==g||G.pointLength!==y||G.spotLength!==A||G.rectAreaLength!==l||G.hemiLength!==r||G.numDirectionalShadows!==C||G.numPointShadows!==b||G.numSpotShadows!==M||G.numSpotMaps!==D||G.numLightProbes!==w)&&(i.directional.length=g,i.spot.length=A,i.rectArea.length=l,i.point.length=y,i.hemi.length=r,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+D-S,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,G.directionalLength=g,G.pointLength=y,G.spotLength=A,G.rectAreaLength=l,G.hemiLength=r,G.numDirectionalShadows=C,G.numPointShadows=b,G.numSpotShadows=M,G.numSpotMaps=D,G.numLightProbes=w,i.version=Gf++)}function T(m,L){let _=0,v=0,g=0,y=0,A=0;const l=L.matrixWorldInverse;for(let r=0,C=m.length;r<C;r++){const b=m[r];if(b.isDirectionalLight){const M=i.directional[_];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(l),_++}else if(b.isSpotLight){const M=i.spot[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(l),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(l),g++}else if(b.isRectAreaLight){const M=i.rectArea[y];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(l),d.identity(),a.copy(b.matrixWorld),a.premultiply(l),d.extractRotation(a),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(d),M.halfHeight.applyMatrix4(d),y++}else if(b.isPointLight){const M=i.point[v];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(l),v++}else if(b.isHemisphereLight){const M=i.hemi[A];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(l),A++}}}return{setup:f,setupView:T,state:i}}function pr(e){const n=new Vf(e),t=[],i=[];function s(L){m.camera=L,t.length=0,i.length=0}function a(L){t.push(L)}function d(L){i.push(L)}function f(){n.setup(t)}function T(L){n.setupView(t,L)}const m={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:s,state:m,setupLights:f,setupLightsView:T,pushLight:a,pushShadow:d}}function kf(e){let n=new WeakMap;function t(s,a=0){const d=n.get(s);let f;return d===void 0?(f=new pr(e),n.set(s,[f])):a>=d.length?(f=new pr(e),d.push(f)):f=d[a],f}function i(){n=new WeakMap}return{get:t,dispose:i}}const zf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wf=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Xf(e,n,t){let i=new _r;const s=new ct,a=new ct,d=new dt,f=new ba({depthPacking:Pa}),T=new La,m={},L=t.maxTextureSize,_={[en]:vt,[vt]:en,[Tt]:Tt},v=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:zf,fragmentShader:Wf}),g=v.clone();g.defines.HORIZONTAL_PASS=1;const y=new Jn;y.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new At(y,v),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let r=this.type;this.render=function(S,w,G){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||S.length===0)return;const p=e.getRenderTarget(),u=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),F=e.state;F.setBlending(It),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const X=r!==Mt&&this.type===Mt,Y=r===Mt&&this.type!==Mt;for(let q=0,k=S.length;q<k;q++){const ee=S[q],H=ee.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ve=H.getFrameExtents();if(s.multiply(ve),a.copy(H.mapSize),(s.x>L||s.y>L)&&(s.x>L&&(a.x=Math.floor(L/ve.x),s.x=a.x*ve.x,H.mapSize.x=a.x),s.y>L&&(a.y=Math.floor(L/ve.y),s.y=a.y*ve.y,H.mapSize.y=a.y)),H.map===null||X===!0||Y===!0){const we=this.type!==Mt?{minFilter:Qt,magFilter:Qt}:{};H.map!==null&&H.map.dispose(),H.map=new Vt(s.x,s.y,we),H.map.texture.name=ee.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();const Te=H.getViewportCount();for(let we=0;we<Te;we++){const Ge=H.getViewport(we);d.set(a.x*Ge.x,a.y*Ge.y,a.x*Ge.z,a.y*Ge.w),F.viewport(d),H.updateMatrices(ee,we),i=H.getFrustum(),M(w,G,H.camera,ee,this.type)}H.isPointLightShadow!==!0&&this.type===Mt&&C(H,G),H.needsUpdate=!1}r=this.type,l.needsUpdate=!1,e.setRenderTarget(p,u,R)};function C(S,w){const G=n.update(A);v.defines.VSM_SAMPLES!==S.blurSamples&&(v.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,v.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Vt(s.x,s.y)),v.uniforms.shadow_pass.value=S.map.texture,v.uniforms.resolution.value=S.mapSize,v.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(w,null,G,v,A,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value=S.mapSize,g.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(w,null,G,g,A,null)}function b(S,w,G,p){let u=null;const R=G.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)u=R;else if(u=G.isPointLight===!0?T:f,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const F=u.uuid,X=w.uuid;let Y=m[F];Y===void 0&&(Y={},m[F]=Y);let q=Y[X];q===void 0&&(q=u.clone(),Y[X]=q,w.addEventListener("dispose",D)),u=q}if(u.visible=w.visible,u.wireframe=w.wireframe,p===Mt?u.side=w.shadowSide!==null?w.shadowSide:w.side:u.side=w.shadowSide!==null?w.shadowSide:_[w.side],u.alphaMap=w.alphaMap,u.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,u.map=w.map,u.clipShadows=w.clipShadows,u.clippingPlanes=w.clippingPlanes,u.clipIntersection=w.clipIntersection,u.displacementMap=w.displacementMap,u.displacementScale=w.displacementScale,u.displacementBias=w.displacementBias,u.wireframeLinewidth=w.wireframeLinewidth,u.linewidth=w.linewidth,G.isPointLight===!0&&u.isMeshDistanceMaterial===!0){const F=e.properties.get(u);F.light=G}return u}function M(S,w,G,p,u){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&u===Mt)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld);const X=n.update(S),Y=S.material;if(Array.isArray(Y)){const q=X.groups;for(let k=0,ee=q.length;k<ee;k++){const H=q[k],ve=Y[H.materialIndex];if(ve&&ve.visible){const Te=b(S,ve,p,u);S.onBeforeShadow(e,S,w,G,X,Te,H),e.renderBufferDirect(G,null,X,Te,S,H),S.onAfterShadow(e,S,w,G,X,Te,H)}}}else if(Y.visible){const q=b(S,Y,p,u);S.onBeforeShadow(e,S,w,G,X,q,null),e.renderBufferDirect(G,null,X,q,S,null),S.onAfterShadow(e,S,w,G,X,q,null)}}const F=S.children;for(let X=0,Y=F.length;X<Y;X++)M(F[X],w,G,p,u)}function D(S){S.target.removeEventListener("dispose",D);for(const G in m){const p=m[G],u=S.target.uuid;u in p&&(p[u].dispose(),delete p[u])}}}const Yf={[qn]:Kn,[Yn]:zn,[Xn]:kn,[_n]:Wn,[Kn]:qn,[zn]:Yn,[kn]:Xn,[Wn]:_n};function Kf(e,n){function t(){let x=!1;const j=new dt;let ne=null;const ce=new dt(0,0,0,0);return{setMask:function(Z){ne!==Z&&!x&&(e.colorMask(Z,Z,Z,Z),ne=Z)},setLocked:function(Z){x=Z},setClear:function(Z,W,de,Pe,Xe){Xe===!0&&(Z*=Pe,W*=Pe,de*=Pe),j.set(Z,W,de,Pe),ce.equals(j)===!1&&(e.clearColor(Z,W,de,Pe),ce.copy(j))},reset:function(){x=!1,ne=null,ce.set(-1,0,0,0)}}}function i(){let x=!1,j=!1,ne=null,ce=null,Z=null;return{setReversed:function(W){if(j!==W){const de=n.get("EXT_clip_control");W?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),j=W;const Pe=Z;Z=null,this.setClear(Pe)}},getReversed:function(){return j},setTest:function(W){W?$(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(W){ne!==W&&!x&&(e.depthMask(W),ne=W)},setFunc:function(W){if(j&&(W=Yf[W]),ce!==W){switch(W){case qn:e.depthFunc(e.NEVER);break;case Kn:e.depthFunc(e.ALWAYS);break;case Yn:e.depthFunc(e.LESS);break;case _n:e.depthFunc(e.LEQUAL);break;case Xn:e.depthFunc(e.EQUAL);break;case Wn:e.depthFunc(e.GEQUAL);break;case zn:e.depthFunc(e.GREATER);break;case kn:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=W}},setLocked:function(W){x=W},setClear:function(W){Z!==W&&(j&&(W=1-W),e.clearDepth(W),Z=W)},reset:function(){x=!1,ne=null,ce=null,Z=null,j=!1}}}function s(){let x=!1,j=null,ne=null,ce=null,Z=null,W=null,de=null,Pe=null,Xe=null;return{setTest:function(He){x||(He?$(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(He){j!==He&&!x&&(e.stencilMask(He),j=He)},setFunc:function(He,St,gt){(ne!==He||ce!==St||Z!==gt)&&(e.stencilFunc(He,St,gt),ne=He,ce=St,Z=gt)},setOp:function(He,St,gt){(W!==He||de!==St||Pe!==gt)&&(e.stencilOp(He,St,gt),W=He,de=St,Pe=gt)},setLocked:function(He){x=He},setClear:function(He){Xe!==He&&(e.clearStencil(He),Xe=He)},reset:function(){x=!1,j=null,ne=null,ce=null,Z=null,W=null,de=null,Pe=null,Xe=null}}}const a=new t,d=new i,f=new s,T=new WeakMap,m=new WeakMap;let L={},_={},v=new WeakMap,g=[],y=null,A=!1,l=null,r=null,C=null,b=null,M=null,D=null,S=null,w=new We(0,0,0),G=0,p=!1,u=null,R=null,F=null,X=null,Y=null;const q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ee=0;const H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=ee>=1):H.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=ee>=2);let ve=null,Te={};const we=e.getParameter(e.SCISSOR_BOX),Ge=e.getParameter(e.VIEWPORT),et=new dt().fromArray(we),Je=new dt().fromArray(Ge);function ke(x,j,ne,ce){const Z=new Uint8Array(4),W=e.createTexture();e.bindTexture(x,W),e.texParameteri(x,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(x,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let de=0;de<ne;de++)x===e.TEXTURE_3D||x===e.TEXTURE_2D_ARRAY?e.texImage3D(j,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,Z):e.texImage2D(j+de,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Z);return W}const z={};z[e.TEXTURE_2D]=ke(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=ke(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=ke(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=ke(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),d.setClear(1),f.setClear(0),$(e.DEPTH_TEST),d.setFunc(_n),Re(!1),ue(Ni),$(e.CULL_FACE),qe(It);function $(x){L[x]!==!0&&(e.enable(x),L[x]=!0)}function le(x){L[x]!==!1&&(e.disable(x),L[x]=!1)}function be(x,j){return _[x]!==j?(e.bindFramebuffer(x,j),_[x]=j,x===e.DRAW_FRAMEBUFFER&&(_[e.FRAMEBUFFER]=j),x===e.FRAMEBUFFER&&(_[e.DRAW_FRAMEBUFFER]=j),!0):!1}function Ee(x,j){let ne=g,ce=!1;if(x){ne=v.get(j),ne===void 0&&(ne=[],v.set(j,ne));const Z=x.textures;if(ne.length!==Z.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let W=0,de=Z.length;W<de;W++)ne[W]=e.COLOR_ATTACHMENT0+W;ne.length=Z.length,ce=!0}}else ne[0]!==e.BACK&&(ne[0]=e.BACK,ce=!0);ce&&e.drawBuffers(ne)}function Oe(x){return y!==x?(e.useProgram(x),y=x,!0):!1}const ot={[Yt]:e.FUNC_ADD,[jr]:e.FUNC_SUBTRACT,[Jr]:e.FUNC_REVERSE_SUBTRACT};ot[fo]=e.MIN,ot[uo]=e.MAX;const E={[ha]:e.ZERO,[pa]:e.ONE,[ua]:e.SRC_COLOR,[da]:e.SRC_ALPHA,[fa]:e.SRC_ALPHA_SATURATE,[la]:e.DST_COLOR,[ca]:e.DST_ALPHA,[sa]:e.ONE_MINUS_SRC_COLOR,[oa]:e.ONE_MINUS_SRC_ALPHA,[aa]:e.ONE_MINUS_DST_COLOR,[ra]:e.ONE_MINUS_DST_ALPHA,[ia]:e.CONSTANT_COLOR,[na]:e.ONE_MINUS_CONSTANT_COLOR,[ta]:e.CONSTANT_ALPHA,[ea]:e.ONE_MINUS_CONSTANT_ALPHA};function qe(x,j,ne,ce,Z,W,de,Pe,Xe,He){if(x===It){A===!0&&(le(e.BLEND),A=!1);return}if(A===!1&&($(e.BLEND),A=!0),x!==Ha){if(x!==l||He!==p){if((r!==Yt||M!==Yt)&&(e.blendEquation(e.FUNC_ADD),r=Yt,M=Yt),He)switch(x){case pn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Bi:e.blendFunc(e.ONE,e.ONE);break;case Fi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Oi:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}else switch(x){case pn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Bi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Fi:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oi:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}C=null,b=null,D=null,S=null,w.set(0,0,0),G=0,l=x,p=He}return}Z=Z||j,W=W||ne,de=de||ce,(j!==r||Z!==M)&&(e.blendEquationSeparate(ot[j],ot[Z]),r=j,M=Z),(ne!==C||ce!==b||W!==D||de!==S)&&(e.blendFuncSeparate(E[ne],E[ce],E[W],E[de]),C=ne,b=ce,D=W,S=de),(Pe.equals(w)===!1||Xe!==G)&&(e.blendColor(Pe.r,Pe.g,Pe.b,Xe),w.copy(Pe),G=Xe),l=x,p=!1}function Le(x,j){x.side===Tt?le(e.CULL_FACE):$(e.CULL_FACE);let ne=x.side===vt;j&&(ne=!ne),Re(ne),x.blending===pn&&x.transparent===!1?qe(It):qe(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),d.setFunc(x.depthFunc),d.setTest(x.depthTest),d.setMask(x.depthWrite),a.setMask(x.colorWrite);const ce=x.stencilWrite;f.setTest(ce),ce&&(f.setMask(x.stencilWriteMask),f.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),f.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),pe(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?$(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function Re(x){u!==x&&(x?e.frontFace(e.CW):e.frontFace(e.CCW),u=x)}function ue(x){x!==Ba?($(e.CULL_FACE),x!==R&&(x===Ni?e.cullFace(e.BACK):x===Ga?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):le(e.CULL_FACE),R=x}function $e(x){x!==F&&(k&&e.lineWidth(x),F=x)}function pe(x,j,ne){x?($(e.POLYGON_OFFSET_FILL),(X!==j||Y!==ne)&&(e.polygonOffset(j,ne),X=j,Y=ne)):le(e.POLYGON_OFFSET_FILL)}function De(x){x?$(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function at(x){x===void 0&&(x=e.TEXTURE0+q-1),ve!==x&&(e.activeTexture(x),ve=x)}function tt(x,j,ne){ne===void 0&&(ve===null?ne=e.TEXTURE0+q-1:ne=ve);let ce=Te[ne];ce===void 0&&(ce={type:void 0,texture:void 0},Te[ne]=ce),(ce.type!==x||ce.texture!==j)&&(ve!==ne&&(e.activeTexture(ne),ve=ne),e.bindTexture(x,j||z[x]),ce.type=x,ce.texture=j)}function h(){const x=Te[ve];x!==void 0&&x.type!==void 0&&(e.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)}function o(){try{e.compressedTexImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function I(){try{e.compressedTexImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function V(){try{e.texSubImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function K(){try{e.texSubImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function B(){try{e.compressedTexSubImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function ge(){try{e.compressedTexSubImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function te(){try{e.texStorage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function he(){try{e.texStorage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function me(){try{e.texImage2D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function J(){try{e.texImage3D(...arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function oe(x){et.equals(x)===!1&&(e.scissor(x.x,x.y,x.z,x.w),et.copy(x))}function Ae(x){Je.equals(x)===!1&&(e.viewport(x.x,x.y,x.z,x.w),Je.copy(x))}function _e(x,j){let ne=m.get(j);ne===void 0&&(ne=new WeakMap,m.set(j,ne));let ce=ne.get(x);ce===void 0&&(ce=e.getUniformBlockIndex(j,x.name),ne.set(x,ce))}function re(x,j){const ce=m.get(j).get(x);T.get(j)!==ce&&(e.uniformBlockBinding(j,ce,x.__bindingPointIndex),T.set(j,ce))}function Ue(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),L={},ve=null,Te={},_={},v=new WeakMap,g=[],y=null,A=!1,l=null,r=null,C=null,b=null,M=null,D=null,S=null,w=new We(0,0,0),G=0,p=!1,u=null,R=null,F=null,X=null,Y=null,et.set(0,0,e.canvas.width,e.canvas.height),Je.set(0,0,e.canvas.width,e.canvas.height),a.reset(),d.reset(),f.reset()}return{buffers:{color:a,depth:d,stencil:f},enable:$,disable:le,bindFramebuffer:be,drawBuffers:Ee,useProgram:Oe,setBlending:qe,setMaterial:Le,setFlipSided:Re,setCullFace:ue,setLineWidth:$e,setPolygonOffset:pe,setScissorTest:De,activeTexture:at,bindTexture:tt,unbindTexture:h,compressedTexImage2D:o,compressedTexImage3D:I,texImage2D:me,texImage3D:J,updateUBOMapping:_e,uniformBlockBinding:re,texStorage2D:te,texStorage3D:he,texSubImage2D:V,texSubImage3D:K,compressedTexSubImage2D:B,compressedTexSubImage3D:ge,scissor:oe,viewport:Ae,reset:Ue}}function qf(e,n,t,i,s,a,d){const f=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,T=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ct,L=new WeakMap;let _;const v=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(h,o){return g?new OffscreenCanvas(h,o):oo("canvas")}function A(h,o,I){let V=1;const K=tt(h);if((K.width>I||K.height>I)&&(V=I/Math.max(K.width,K.height)),V<1)if(typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap||typeof VideoFrame<"u"&&h instanceof VideoFrame){const B=Math.floor(V*K.width),ge=Math.floor(V*K.height);_===void 0&&(_=y(B,ge));const te=o?y(B,ge):_;return te.width=B,te.height=ge,te.getContext("2d").drawImage(h,0,0,B,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+B+"x"+ge+")."),te}else return"data"in h&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),h;return h}function l(h){return h.generateMipmaps}function r(h){e.generateMipmap(h)}function C(h){return h.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:h.isWebGL3DRenderTarget?e.TEXTURE_3D:h.isWebGLArrayRenderTarget||h.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(h,o,I,V,K=!1){if(h!==null){if(e[h]!==void 0)return e[h];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+h+"'")}let B=o;if(o===e.RED&&(I===e.FLOAT&&(B=e.R32F),I===e.HALF_FLOAT&&(B=e.R16F),I===e.UNSIGNED_BYTE&&(B=e.R8)),o===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(B=e.R8UI),I===e.UNSIGNED_SHORT&&(B=e.R16UI),I===e.UNSIGNED_INT&&(B=e.R32UI),I===e.BYTE&&(B=e.R8I),I===e.SHORT&&(B=e.R16I),I===e.INT&&(B=e.R32I)),o===e.RG&&(I===e.FLOAT&&(B=e.RG32F),I===e.HALF_FLOAT&&(B=e.RG16F),I===e.UNSIGNED_BYTE&&(B=e.RG8)),o===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(B=e.RG8UI),I===e.UNSIGNED_SHORT&&(B=e.RG16UI),I===e.UNSIGNED_INT&&(B=e.RG32UI),I===e.BYTE&&(B=e.RG8I),I===e.SHORT&&(B=e.RG16I),I===e.INT&&(B=e.RG32I)),o===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(B=e.RGB8UI),I===e.UNSIGNED_SHORT&&(B=e.RGB16UI),I===e.UNSIGNED_INT&&(B=e.RGB32UI),I===e.BYTE&&(B=e.RGB8I),I===e.SHORT&&(B=e.RGB16I),I===e.INT&&(B=e.RGB32I)),o===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(B=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(B=e.RGBA16UI),I===e.UNSIGNED_INT&&(B=e.RGBA32UI),I===e.BYTE&&(B=e.RGBA8I),I===e.SHORT&&(B=e.RGBA16I),I===e.INT&&(B=e.RGBA32I)),o===e.RGB&&(I===e.UNSIGNED_INT_5_9_9_9_REV&&(B=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(B=e.R11F_G11F_B10F)),o===e.RGBA){const ge=K?wr:nt.getTransfer(V);I===e.FLOAT&&(B=e.RGBA32F),I===e.HALF_FLOAT&&(B=e.RGBA16F),I===e.UNSIGNED_BYTE&&(B=ge===Ke?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT_4_4_4_4&&(B=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(B=e.RGB5_A1)}return(B===e.R16F||B===e.R32F||B===e.RG16F||B===e.RG32F||B===e.RGBA16F||B===e.RGBA32F)&&n.get("EXT_color_buffer_float"),B}function M(h,o){let I;return h?o===null||o===nn||o===tn?I=e.DEPTH24_STENCIL8:o===Dt?I=e.DEPTH32F_STENCIL8:o===vn&&(I=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):o===null||o===nn||o===tn?I=e.DEPTH_COMPONENT24:o===Dt?I=e.DEPTH_COMPONENT32F:o===vn&&(I=e.DEPTH_COMPONENT16),I}function D(h,o){return l(h)===!0||h.isFramebufferTexture&&h.minFilter!==Qt&&h.minFilter!==Gt?Math.log2(Math.max(o.width,o.height))+1:h.mipmaps!==void 0&&h.mipmaps.length>0?h.mipmaps.length:h.isCompressedTexture&&Array.isArray(h.image)?o.mipmaps.length:1}function S(h){const o=h.target;o.removeEventListener("dispose",S),G(o),o.isVideoTexture&&L.delete(o)}function w(h){const o=h.target;o.removeEventListener("dispose",w),u(o)}function G(h){const o=i.get(h);if(o.__webglInit===void 0)return;const I=h.source,V=v.get(I);if(V){const K=V[o.__cacheKey];K.usedTimes--,K.usedTimes===0&&p(h),Object.keys(V).length===0&&v.delete(I)}i.remove(h)}function p(h){const o=i.get(h);e.deleteTexture(o.__webglTexture);const I=h.source,V=v.get(I);delete V[o.__cacheKey],d.memory.textures--}function u(h){const o=i.get(h);if(h.depthTexture&&(h.depthTexture.dispose(),i.remove(h.depthTexture)),h.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(o.__webglFramebuffer[V]))for(let K=0;K<o.__webglFramebuffer[V].length;K++)e.deleteFramebuffer(o.__webglFramebuffer[V][K]);else e.deleteFramebuffer(o.__webglFramebuffer[V]);o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer[V])}else{if(Array.isArray(o.__webglFramebuffer))for(let V=0;V<o.__webglFramebuffer.length;V++)e.deleteFramebuffer(o.__webglFramebuffer[V]);else e.deleteFramebuffer(o.__webglFramebuffer);if(o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer),o.__webglMultisampledFramebuffer&&e.deleteFramebuffer(o.__webglMultisampledFramebuffer),o.__webglColorRenderbuffer)for(let V=0;V<o.__webglColorRenderbuffer.length;V++)o.__webglColorRenderbuffer[V]&&e.deleteRenderbuffer(o.__webglColorRenderbuffer[V]);o.__webglDepthRenderbuffer&&e.deleteRenderbuffer(o.__webglDepthRenderbuffer)}const I=h.textures;for(let V=0,K=I.length;V<K;V++){const B=i.get(I[V]);B.__webglTexture&&(e.deleteTexture(B.__webglTexture),d.memory.textures--),i.remove(I[V])}i.remove(h)}let R=0;function F(){R=0}function X(){const h=R;return h>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+h+" texture units while this GPU supports only "+s.maxTextures),R+=1,h}function Y(h){const o=[];return o.push(h.wrapS),o.push(h.wrapT),o.push(h.wrapR||0),o.push(h.magFilter),o.push(h.minFilter),o.push(h.anisotropy),o.push(h.internalFormat),o.push(h.format),o.push(h.type),o.push(h.generateMipmaps),o.push(h.premultiplyAlpha),o.push(h.flipY),o.push(h.unpackAlignment),o.push(h.colorSpace),o.join()}function q(h,o){const I=i.get(h);if(h.isVideoTexture&&De(h),h.isRenderTargetTexture===!1&&h.isExternalTexture!==!0&&h.version>0&&I.__version!==h.version){const V=h.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(I,h,o);return}}else h.isExternalTexture&&(I.__webglTexture=h.sourceTexture?h.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+o)}function k(h,o){const I=i.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&I.__version!==h.version){z(I,h,o);return}t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+o)}function ee(h,o){const I=i.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&I.__version!==h.version){z(I,h,o);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+o)}function H(h,o){const I=i.get(h);if(h.version>0&&I.__version!==h.version){$(I,h,o);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+o)}const ve={[va]:e.REPEAT,[_a]:e.CLAMP_TO_EDGE,[ma]:e.MIRRORED_REPEAT},Te={[Qt]:e.NEAREST,[ga]:e.NEAREST_MIPMAP_NEAREST,[sn]:e.NEAREST_MIPMAP_LINEAR,[Gt]:e.LINEAR,[Pn]:e.LINEAR_MIPMAP_NEAREST,[qt]:e.LINEAR_MIPMAP_LINEAR},we={[Ra]:e.NEVER,[Aa]:e.ALWAYS,[xa]:e.LESS,[gr]:e.LEQUAL,[Ta]:e.EQUAL,[Ma]:e.GEQUAL,[Sa]:e.GREATER,[Ea]:e.NOTEQUAL};function Ge(h,o){if(o.type===Dt&&n.has("OES_texture_float_linear")===!1&&(o.magFilter===Gt||o.magFilter===Pn||o.magFilter===sn||o.magFilter===qt||o.minFilter===Gt||o.minFilter===Pn||o.minFilter===sn||o.minFilter===qt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(h,e.TEXTURE_WRAP_S,ve[o.wrapS]),e.texParameteri(h,e.TEXTURE_WRAP_T,ve[o.wrapT]),(h===e.TEXTURE_3D||h===e.TEXTURE_2D_ARRAY)&&e.texParameteri(h,e.TEXTURE_WRAP_R,ve[o.wrapR]),e.texParameteri(h,e.TEXTURE_MAG_FILTER,Te[o.magFilter]),e.texParameteri(h,e.TEXTURE_MIN_FILTER,Te[o.minFilter]),o.compareFunction&&(e.texParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(h,e.TEXTURE_COMPARE_FUNC,we[o.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(o.magFilter===Qt||o.minFilter!==sn&&o.minFilter!==qt||o.type===Dt&&n.has("OES_texture_float_linear")===!1)return;if(o.anisotropy>1||i.get(o).__currentAnisotropy){const I=n.get("EXT_texture_filter_anisotropic");e.texParameterf(h,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,s.getMaxAnisotropy())),i.get(o).__currentAnisotropy=o.anisotropy}}}function et(h,o){let I=!1;h.__webglInit===void 0&&(h.__webglInit=!0,o.addEventListener("dispose",S));const V=o.source;let K=v.get(V);K===void 0&&(K={},v.set(V,K));const B=Y(o);if(B!==h.__cacheKey){K[B]===void 0&&(K[B]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,I=!0),K[B].usedTimes++;const ge=K[h.__cacheKey];ge!==void 0&&(K[h.__cacheKey].usedTimes--,ge.usedTimes===0&&p(o)),h.__cacheKey=B,h.__webglTexture=K[B].texture}return I}function Je(h,o,I){return Math.floor(Math.floor(h/I)/o)}function ke(h,o,I,V){const B=h.updateRanges;if(B.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,o.width,o.height,I,V,o.data);else{B.sort((J,oe)=>J.start-oe.start);let ge=0;for(let J=1;J<B.length;J++){const oe=B[ge],Ae=B[J],_e=oe.start+oe.count,re=Je(Ae.start,o.width,4),Ue=Je(oe.start,o.width,4);Ae.start<=_e+1&&re===Ue&&Je(Ae.start+Ae.count-1,o.width,4)===re?oe.count=Math.max(oe.count,Ae.start+Ae.count-oe.start):(++ge,B[ge]=Ae)}B.length=ge+1;const te=e.getParameter(e.UNPACK_ROW_LENGTH),he=e.getParameter(e.UNPACK_SKIP_PIXELS),me=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,o.width);for(let J=0,oe=B.length;J<oe;J++){const Ae=B[J],_e=Math.floor(Ae.start/4),re=Math.ceil(Ae.count/4),Ue=_e%o.width,x=Math.floor(_e/o.width),j=re,ne=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ue),e.pixelStorei(e.UNPACK_SKIP_ROWS,x),t.texSubImage2D(e.TEXTURE_2D,0,Ue,x,j,ne,I,V,o.data)}h.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,te),e.pixelStorei(e.UNPACK_SKIP_PIXELS,he),e.pixelStorei(e.UNPACK_SKIP_ROWS,me)}}function z(h,o,I){let V=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(V=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(V=e.TEXTURE_3D);const K=et(h,o),B=o.source;t.bindTexture(V,h.__webglTexture,e.TEXTURE0+I);const ge=i.get(B);if(B.version!==ge.__version||K===!0){t.activeTexture(e.TEXTURE0+I);const te=nt.getPrimaries(nt.workingColorSpace),he=o.colorSpace===Bt?null:nt.getPrimaries(o.colorSpace),me=o.colorSpace===Bt||te===he?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let J=A(o.image,!1,s.maxTextureSize);J=at(o,J);const oe=a.convert(o.format,o.colorSpace),Ae=a.convert(o.type);let _e=b(o.internalFormat,oe,Ae,o.colorSpace,o.isVideoTexture);Ge(V,o);let re;const Ue=o.mipmaps,x=o.isVideoTexture!==!0,j=ge.__version===void 0||K===!0,ne=B.dataReady,ce=D(o,J);if(o.isDepthTexture)_e=M(o.format===mn,o.type),j&&(x?t.texStorage2D(e.TEXTURE_2D,1,_e,J.width,J.height):t.texImage2D(e.TEXTURE_2D,0,_e,J.width,J.height,0,oe,Ae,null));else if(o.isDataTexture)if(Ue.length>0){x&&j&&t.texStorage2D(e.TEXTURE_2D,ce,_e,Ue[0].width,Ue[0].height);for(let Z=0,W=Ue.length;Z<W;Z++)re=Ue[Z],x?ne&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,re.width,re.height,oe,Ae,re.data):t.texImage2D(e.TEXTURE_2D,Z,_e,re.width,re.height,0,oe,Ae,re.data);o.generateMipmaps=!1}else x?(j&&t.texStorage2D(e.TEXTURE_2D,ce,_e,J.width,J.height),ne&&ke(o,J,oe,Ae)):t.texImage2D(e.TEXTURE_2D,0,_e,J.width,J.height,0,oe,Ae,J.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){x&&j&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ce,_e,Ue[0].width,Ue[0].height,J.depth);for(let Z=0,W=Ue.length;Z<W;Z++)if(re=Ue[Z],o.format!==xt)if(oe!==null)if(x){if(ne)if(o.layerUpdates.size>0){const de=Hi(re.width,re.height,o.format,o.type);for(const Pe of o.layerUpdates){const Xe=re.data.subarray(Pe*de/re.data.BYTES_PER_ELEMENT,(Pe+1)*de/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,Pe,re.width,re.height,1,oe,Xe)}o.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,re.width,re.height,J.depth,oe,re.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,_e,re.width,re.height,J.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else x?ne&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,re.width,re.height,J.depth,oe,Ae,re.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Z,_e,re.width,re.height,J.depth,0,oe,Ae,re.data)}else{x&&j&&t.texStorage2D(e.TEXTURE_2D,ce,_e,Ue[0].width,Ue[0].height);for(let Z=0,W=Ue.length;Z<W;Z++)re=Ue[Z],o.format!==xt?oe!==null?x?ne&&t.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,re.width,re.height,oe,re.data):t.compressedTexImage2D(e.TEXTURE_2D,Z,_e,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):x?ne&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,re.width,re.height,oe,Ae,re.data):t.texImage2D(e.TEXTURE_2D,Z,_e,re.width,re.height,0,oe,Ae,re.data)}else if(o.isDataArrayTexture)if(x){if(j&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ce,_e,J.width,J.height,J.depth),ne)if(o.layerUpdates.size>0){const Z=Hi(J.width,J.height,o.format,o.type);for(const W of o.layerUpdates){const de=J.data.subarray(W*Z/J.data.BYTES_PER_ELEMENT,(W+1)*Z/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,W,J.width,J.height,1,oe,Ae,de)}o.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,oe,Ae,J.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,_e,J.width,J.height,J.depth,0,oe,Ae,J.data);else if(o.isData3DTexture)x?(j&&t.texStorage3D(e.TEXTURE_3D,ce,_e,J.width,J.height,J.depth),ne&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,oe,Ae,J.data)):t.texImage3D(e.TEXTURE_3D,0,_e,J.width,J.height,J.depth,0,oe,Ae,J.data);else if(o.isFramebufferTexture){if(j)if(x)t.texStorage2D(e.TEXTURE_2D,ce,_e,J.width,J.height);else{let Z=J.width,W=J.height;for(let de=0;de<ce;de++)t.texImage2D(e.TEXTURE_2D,de,_e,Z,W,0,oe,Ae,null),Z>>=1,W>>=1}}else if(Ue.length>0){if(x&&j){const Z=tt(Ue[0]);t.texStorage2D(e.TEXTURE_2D,ce,_e,Z.width,Z.height)}for(let Z=0,W=Ue.length;Z<W;Z++)re=Ue[Z],x?ne&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,oe,Ae,re):t.texImage2D(e.TEXTURE_2D,Z,_e,oe,Ae,re);o.generateMipmaps=!1}else if(x){if(j){const Z=tt(J);t.texStorage2D(e.TEXTURE_2D,ce,_e,Z.width,Z.height)}ne&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,oe,Ae,J)}else t.texImage2D(e.TEXTURE_2D,0,_e,oe,Ae,J);l(o)&&r(V),ge.__version=B.version,o.onUpdate&&o.onUpdate(o)}h.__version=o.version}function $(h,o,I){if(o.image.length!==6)return;const V=et(h,o),K=o.source;t.bindTexture(e.TEXTURE_CUBE_MAP,h.__webglTexture,e.TEXTURE0+I);const B=i.get(K);if(K.version!==B.__version||V===!0){t.activeTexture(e.TEXTURE0+I);const ge=nt.getPrimaries(nt.workingColorSpace),te=o.colorSpace===Bt?null:nt.getPrimaries(o.colorSpace),he=o.colorSpace===Bt||ge===te?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const me=o.isCompressedTexture||o.image[0].isCompressedTexture,J=o.image[0]&&o.image[0].isDataTexture,oe=[];for(let W=0;W<6;W++)!me&&!J?oe[W]=A(o.image[W],!0,s.maxCubemapSize):oe[W]=J?o.image[W].image:o.image[W],oe[W]=at(o,oe[W]);const Ae=oe[0],_e=a.convert(o.format,o.colorSpace),re=a.convert(o.type),Ue=b(o.internalFormat,_e,re,o.colorSpace),x=o.isVideoTexture!==!0,j=B.__version===void 0||V===!0,ne=K.dataReady;let ce=D(o,Ae);Ge(e.TEXTURE_CUBE_MAP,o);let Z;if(me){x&&j&&t.texStorage2D(e.TEXTURE_CUBE_MAP,ce,Ue,Ae.width,Ae.height);for(let W=0;W<6;W++){Z=oe[W].mipmaps;for(let de=0;de<Z.length;de++){const Pe=Z[de];o.format!==xt?_e!==null?x?ne&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,de,0,0,Pe.width,Pe.height,_e,Pe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,de,Ue,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):x?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,de,0,0,Pe.width,Pe.height,_e,re,Pe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,de,Ue,Pe.width,Pe.height,0,_e,re,Pe.data)}}}else{if(Z=o.mipmaps,x&&j){Z.length>0&&ce++;const W=tt(oe[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,ce,Ue,W.width,W.height)}for(let W=0;W<6;W++)if(J){x?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,oe[W].width,oe[W].height,_e,re,oe[W].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Ue,oe[W].width,oe[W].height,0,_e,re,oe[W].data);for(let de=0;de<Z.length;de++){const Xe=Z[de].image[W].image;x?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,de+1,0,0,Xe.width,Xe.height,_e,re,Xe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,de+1,Ue,Xe.width,Xe.height,0,_e,re,Xe.data)}}else{x?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,_e,re,oe[W]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Ue,_e,re,oe[W]);for(let de=0;de<Z.length;de++){const Pe=Z[de];x?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,de+1,0,0,_e,re,Pe.image[W]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,de+1,Ue,_e,re,Pe.image[W])}}}l(o)&&r(e.TEXTURE_CUBE_MAP),B.__version=K.version,o.onUpdate&&o.onUpdate(o)}h.__version=o.version}function le(h,o,I,V,K,B){const ge=a.convert(I.format,I.colorSpace),te=a.convert(I.type),he=b(I.internalFormat,ge,te,I.colorSpace),me=i.get(o),J=i.get(I);if(J.__renderTarget=o,!me.__hasExternalTextures){const oe=Math.max(1,o.width>>B),Ae=Math.max(1,o.height>>B);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?t.texImage3D(K,B,he,oe,Ae,o.depth,0,ge,te,null):t.texImage2D(K,B,he,oe,Ae,0,ge,te,null)}t.bindFramebuffer(e.FRAMEBUFFER,h),pe(o)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,V,K,J.__webglTexture,0,$e(o)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,V,K,J.__webglTexture,B),t.bindFramebuffer(e.FRAMEBUFFER,null)}function be(h,o,I){if(e.bindRenderbuffer(e.RENDERBUFFER,h),o.depthBuffer){const V=o.depthTexture,K=V&&V.isDepthTexture?V.type:null,B=M(o.stencilBuffer,K),ge=o.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=$e(o);pe(o)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,te,B,o.width,o.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,te,B,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,B,o.width,o.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ge,e.RENDERBUFFER,h)}else{const V=o.textures;for(let K=0;K<V.length;K++){const B=V[K],ge=a.convert(B.format,B.colorSpace),te=a.convert(B.type),he=b(B.internalFormat,ge,te,B.colorSpace),me=$e(o);I&&pe(o)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,me,he,o.width,o.height):pe(o)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me,he,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,he,o.width,o.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(h,o){if(o&&o.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,h),!(o.depthTexture&&o.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=i.get(o.depthTexture);V.__renderTarget=o,(!V.__webglTexture||o.depthTexture.image.width!==o.width||o.depthTexture.image.height!==o.height)&&(o.depthTexture.image.width=o.width,o.depthTexture.image.height=o.height,o.depthTexture.needsUpdate=!0),q(o.depthTexture,0);const K=V.__webglTexture,B=$e(o);if(o.depthTexture.format===Qn)pe(o)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0);else if(o.depthTexture.format===mn)pe(o)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Oe(h){const o=i.get(h),I=h.isWebGLCubeRenderTarget===!0;if(o.__boundDepthTexture!==h.depthTexture){const V=h.depthTexture;if(o.__depthDisposeCallback&&o.__depthDisposeCallback(),V){const K=()=>{delete o.__boundDepthTexture,delete o.__depthDisposeCallback,V.removeEventListener("dispose",K)};V.addEventListener("dispose",K),o.__depthDisposeCallback=K}o.__boundDepthTexture=V}if(h.depthTexture&&!o.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");const V=h.texture.mipmaps;V&&V.length>0?Ee(o.__webglFramebuffer[0],h):Ee(o.__webglFramebuffer,h)}else if(I){o.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[V]),o.__webglDepthbuffer[V]===void 0)o.__webglDepthbuffer[V]=e.createRenderbuffer(),be(o.__webglDepthbuffer[V],h,!1);else{const K=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,B=o.__webglDepthbuffer[V];e.bindRenderbuffer(e.RENDERBUFFER,B),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,B)}}else{const V=h.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer),o.__webglDepthbuffer===void 0)o.__webglDepthbuffer=e.createRenderbuffer(),be(o.__webglDepthbuffer,h,!1);else{const K=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,B=o.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,B),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,B)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function ot(h,o,I){const V=i.get(h);o!==void 0&&le(V.__webglFramebuffer,h,h.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&Oe(h)}function E(h){const o=h.texture,I=i.get(h),V=i.get(o);h.addEventListener("dispose",w);const K=h.textures,B=h.isWebGLCubeRenderTarget===!0,ge=K.length>1;if(ge||(V.__webglTexture===void 0&&(V.__webglTexture=e.createTexture()),V.__version=o.version,d.memory.textures++),B){I.__webglFramebuffer=[];for(let te=0;te<6;te++)if(o.mipmaps&&o.mipmaps.length>0){I.__webglFramebuffer[te]=[];for(let he=0;he<o.mipmaps.length;he++)I.__webglFramebuffer[te][he]=e.createFramebuffer()}else I.__webglFramebuffer[te]=e.createFramebuffer()}else{if(o.mipmaps&&o.mipmaps.length>0){I.__webglFramebuffer=[];for(let te=0;te<o.mipmaps.length;te++)I.__webglFramebuffer[te]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(ge)for(let te=0,he=K.length;te<he;te++){const me=i.get(K[te]);me.__webglTexture===void 0&&(me.__webglTexture=e.createTexture(),d.memory.textures++)}if(h.samples>0&&pe(h)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let te=0;te<K.length;te++){const he=K[te];I.__webglColorRenderbuffer[te]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[te]);const me=a.convert(he.format,he.colorSpace),J=a.convert(he.type),oe=b(he.internalFormat,me,J,he.colorSpace,h.isXRRenderTarget===!0),Ae=$e(h);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae,oe,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.RENDERBUFFER,I.__webglColorRenderbuffer[te])}e.bindRenderbuffer(e.RENDERBUFFER,null),h.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),be(I.__webglDepthRenderbuffer,h,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(B){t.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture),Ge(e.TEXTURE_CUBE_MAP,o);for(let te=0;te<6;te++)if(o.mipmaps&&o.mipmaps.length>0)for(let he=0;he<o.mipmaps.length;he++)le(I.__webglFramebuffer[te][he],h,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,he);else le(I.__webglFramebuffer[te],h,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);l(o)&&r(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let te=0,he=K.length;te<he;te++){const me=K[te],J=i.get(me);let oe=e.TEXTURE_2D;(h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(oe=h.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),Ge(oe,me),le(I.__webglFramebuffer,h,me,e.COLOR_ATTACHMENT0+te,oe,0),l(me)&&r(oe)}t.unbindTexture()}else{let te=e.TEXTURE_2D;if((h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(te=h.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(te,V.__webglTexture),Ge(te,o),o.mipmaps&&o.mipmaps.length>0)for(let he=0;he<o.mipmaps.length;he++)le(I.__webglFramebuffer[he],h,o,e.COLOR_ATTACHMENT0,te,he);else le(I.__webglFramebuffer,h,o,e.COLOR_ATTACHMENT0,te,0);l(o)&&r(te),t.unbindTexture()}h.depthBuffer&&Oe(h)}function qe(h){const o=h.textures;for(let I=0,V=o.length;I<V;I++){const K=o[I];if(l(K)){const B=C(h),ge=i.get(K).__webglTexture;t.bindTexture(B,ge),r(B),t.unbindTexture()}}}const Le=[],Re=[];function ue(h){if(h.samples>0){if(pe(h)===!1){const o=h.textures,I=h.width,V=h.height;let K=e.COLOR_BUFFER_BIT;const B=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=i.get(h),te=o.length>1;if(te)for(let me=0;me<o.length;me++)t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);const he=h.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let me=0;me<o.length;me++){if(h.resolveDepthBuffer&&(h.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),h.stencilBuffer&&h.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),te){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);const J=i.get(o[me]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0)}e.blitFramebuffer(0,0,I,V,0,0,I,V,K,e.NEAREST),T===!0&&(Le.length=0,Re.length=0,Le.push(e.COLOR_ATTACHMENT0+me),h.depthBuffer&&h.resolveDepthBuffer===!1&&(Le.push(B),Re.push(B),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Re)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),te)for(let me=0;me<o.length;me++){t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);const J=i.get(o[me]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,J,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(h.depthBuffer&&h.resolveDepthBuffer===!1&&T){const o=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[o])}}}function $e(h){return Math.min(s.maxSamples,h.samples)}function pe(h){const o=i.get(h);return h.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&o.__useRenderToTexture!==!1}function De(h){const o=d.render.frame;L.get(h)!==o&&(L.set(h,o),h.update())}function at(h,o){const I=h.colorSpace,V=h.format,K=h.type;return h.isCompressedTexture===!0||h.isVideoTexture===!0||I!==Sn&&I!==Bt&&(nt.getTransfer(I)===Ke?(V!==xt||K!==yt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),o}function tt(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement?(m.width=h.naturalWidth||h.width,m.height=h.naturalHeight||h.height):typeof VideoFrame<"u"&&h instanceof VideoFrame?(m.width=h.displayWidth,m.height=h.displayHeight):(m.width=h.width,m.height=h.height),m}this.allocateTextureUnit=X,this.resetTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=k,this.setTexture3D=ee,this.setTextureCube=H,this.rebindTextures=ot,this.setupRenderTarget=E,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=pe}function $f(e,n){function t(i,s=Bt){let a;const d=nt.getTransfer(s);if(i===yt)return e.UNSIGNED_BYTE;if(i===Sr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Mr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ua)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===wa)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Da)return e.BYTE;if(i===Ia)return e.SHORT;if(i===vn)return e.UNSIGNED_SHORT;if(i===Ar)return e.INT;if(i===nn)return e.UNSIGNED_INT;if(i===Dt)return e.FLOAT;if(i===En)return e.HALF_FLOAT;if(i===ya)return e.ALPHA;if(i===Na)return e.RGB;if(i===xt)return e.RGBA;if(i===Qn)return e.DEPTH_COMPONENT;if(i===mn)return e.DEPTH_STENCIL;if(i===Oa)return e.RED;if(i===Rr)return e.RED_INTEGER;if(i===Fa)return e.RG;if(i===Cr)return e.RG_INTEGER;if(i===br)return e.RGBA_INTEGER;if(i===Ln||i===Un||i===wn||i===Dn)if(d===Ke)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Ln)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Un)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Ln)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Un)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wn)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dn)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===si||i===ci||i===li||i===fi)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===si)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ci)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===li)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fi)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===di||i===ui||i===pi)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===di||i===ui)return d===Ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===pi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hi||i===mi||i===_i||i===vi||i===gi||i===Ei||i===Si||i===Mi||i===Ti||i===xi||i===Ai||i===Ri||i===Ci||i===bi)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===hi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_i)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ei)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Si)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ti)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ai)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ri)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ci)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pi||i===Li||i===Ui)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===Pi)return d===Ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Li)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ui)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wi||i===Di||i===Ii||i===yi)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===wi)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Di)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ii)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yi)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Zf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qf=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Jf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Tr(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Nt({vertexShader:Zf,fragmentShader:Qf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new xr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jf extends $r{constructor(n,t){super();const i=this;let s=null,a=1,d=null,f="local-floor",T=1,m=null,L=null,_=null,v=null,g=null,y=null;const A=typeof XRWebGLBinding<"u",l=new Jf,r={},C=t.getContextAttributes();let b=null,M=null;const D=[],S=[],w=new ct;let G=null;const p=new dn;p.viewport=new dt;const u=new dn;u.viewport=new dt;const R=[p,u],F=new Zr;let X=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let $=D[z];return $===void 0&&($=new bn,D[z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(z){let $=D[z];return $===void 0&&($=new bn,D[z]=$),$.getGripSpace()},this.getHand=function(z){let $=D[z];return $===void 0&&($=new bn,D[z]=$),$.getHandSpace()};function q(z){const $=S.indexOf(z.inputSource);if($===-1)return;const le=D[$];le!==void 0&&(le.update(z.inputSource,z.frame,m||d),le.dispatchEvent({type:z.type,data:z.inputSource}))}function k(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",ee);for(let z=0;z<D.length;z++){const $=S[z];$!==null&&(S[z]=null,D[z].disconnect($))}X=null,Y=null,l.reset();for(const z in r)delete r[z];n.setRenderTarget(b),g=null,v=null,_=null,s=null,M=null,ke.stop(),i.isPresenting=!1,n.setPixelRatio(G),n.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){f=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(z){m=z},this.getBaseLayer=function(){return v!==null?v:g},this.getBinding=function(){return _===null&&A&&(_=new XRWebGLBinding(s,t)),_},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(b=n.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",k),s.addEventListener("inputsourceschange",ee),C.xrCompatible!==!0&&await t.makeXRCompatible(),G=n.getPixelRatio(),n.getSize(w),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,be=null,Ee=null;C.depth&&(Ee=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=C.stencil?mn:Qn,be=C.stencil?tn:nn);const Oe={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:a};_=this.getBinding(),v=_.createProjectionLayer(Oe),s.updateRenderState({layers:[v]}),n.setPixelRatio(1),n.setSize(v.textureWidth,v.textureHeight,!1),M=new Vt(v.textureWidth,v.textureHeight,{format:xt,type:yt,depthTexture:new vr(v.textureWidth,v.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:C.stencil,colorSpace:n.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const le={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:g}),n.setPixelRatio(1),n.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Vt(g.framebufferWidth,g.framebufferHeight,{format:xt,type:yt,colorSpace:n.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(T),m=null,d=await s.requestReferenceSpace(f),ke.setContext(s),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return l.getDepthTexture()};function ee(z){for(let $=0;$<z.removed.length;$++){const le=z.removed[$],be=S.indexOf(le);be>=0&&(S[be]=null,D[be].disconnect(le))}for(let $=0;$<z.added.length;$++){const le=z.added[$];let be=S.indexOf(le);if(be===-1){for(let Oe=0;Oe<D.length;Oe++)if(Oe>=S.length){S.push(le),be=Oe;break}else if(S[Oe]===null){S[Oe]=le,be=Oe;break}if(be===-1)break}const Ee=D[be];Ee&&Ee.connect(le)}}const H=new ye,ve=new ye;function Te(z,$,le){H.setFromMatrixPosition($.matrixWorld),ve.setFromMatrixPosition(le.matrixWorld);const be=H.distanceTo(ve),Ee=$.projectionMatrix.elements,Oe=le.projectionMatrix.elements,ot=Ee[14]/(Ee[10]-1),E=Ee[14]/(Ee[10]+1),qe=(Ee[9]+1)/Ee[5],Le=(Ee[9]-1)/Ee[5],Re=(Ee[8]-1)/Ee[0],ue=(Oe[8]+1)/Oe[0],$e=ot*Re,pe=ot*ue,De=be/(-Re+ue),at=De*-Re;if($.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(at),z.translateZ(De),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),Ee[10]===-1)z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const tt=ot+De,h=E+De,o=$e-at,I=pe+(be-at),V=qe*E/h*tt,K=Le*E/h*tt;z.projectionMatrix.makePerspective(o,I,V,K,tt,h),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function we(z,$){$===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices($.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let $=z.near,le=z.far;l.texture!==null&&(l.depthNear>0&&($=l.depthNear),l.depthFar>0&&(le=l.depthFar)),F.near=u.near=p.near=$,F.far=u.far=p.far=le,(X!==F.near||Y!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),X=F.near,Y=F.far),F.layers.mask=z.layers.mask|6,p.layers.mask=F.layers.mask&3,u.layers.mask=F.layers.mask&5;const be=z.parent,Ee=F.cameras;we(F,be);for(let Oe=0;Oe<Ee.length;Oe++)we(Ee[Oe],be);Ee.length===2?Te(F,p,u):F.projectionMatrix.copy(p.projectionMatrix),Ge(z,F,be)};function Ge(z,$,le){le===null?z.matrix.copy($.matrixWorld):(z.matrix.copy(le.matrixWorld),z.matrix.invert(),z.matrix.multiply($.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Qr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(v===null&&g===null))return T},this.setFoveation=function(z){T=z,v!==null&&(v.fixedFoveation=z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=z)},this.hasDepthSensing=function(){return l.texture!==null},this.getDepthSensingMesh=function(){return l.getMesh(F)},this.getCameraTexture=function(z){return r[z]};let et=null;function Je(z,$){if(L=$.getViewerPose(m||d),y=$,L!==null){const le=L.views;g!==null&&(n.setRenderTargetFramebuffer(M,g.framebuffer),n.setRenderTarget(M));let be=!1;le.length!==F.cameras.length&&(F.cameras.length=0,be=!0);for(let E=0;E<le.length;E++){const qe=le[E];let Le=null;if(g!==null)Le=g.getViewport(qe);else{const ue=_.getViewSubImage(v,qe);Le=ue.viewport,E===0&&(n.setRenderTargetTextures(M,ue.colorTexture,ue.depthStencilTexture),n.setRenderTarget(M))}let Re=R[E];Re===void 0&&(Re=new dn,Re.layers.enable(E),Re.viewport=new dt,R[E]=Re),Re.matrix.fromArray(qe.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(qe.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Le.x,Le.y,Le.width,Le.height),E===0&&(F.matrix.copy(Re.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),be===!0&&F.cameras.push(Re)}const Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){_=i.getBinding();const E=_.getDepthInformation(le[0]);E&&E.isValid&&E.texture&&l.init(E,s.renderState)}if(Ee&&Ee.includes("camera-access")&&A){n.state.unbindTexture(),_=i.getBinding();for(let E=0;E<le.length;E++){const qe=le[E].camera;if(qe){let Le=r[qe];Le||(Le=new Tr,r[qe]=Le);const Re=_.getCameraImage(qe);Le.sourceTexture=Re}}}}for(let le=0;le<D.length;le++){const be=S[le],Ee=D[le];be!==null&&Ee!==void 0&&Ee.update(be,$,m||d)}et&&et(z,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),y=null}const ke=new yr;ke.setAnimationLoop(Je),this.setAnimationLoop=function(z){et=z},this.dispose=function(){}}}const Lt=new Ur,ed=new jt;function td(e,n){function t(l,r){l.matrixAutoUpdate===!0&&l.updateMatrix(),r.value.copy(l.matrix)}function i(l,r){r.color.getRGB(l.fogColor.value,Lr(e)),r.isFog?(l.fogNear.value=r.near,l.fogFar.value=r.far):r.isFogExp2&&(l.fogDensity.value=r.density)}function s(l,r,C,b,M){r.isMeshBasicMaterial||r.isMeshLambertMaterial?a(l,r):r.isMeshToonMaterial?(a(l,r),_(l,r)):r.isMeshPhongMaterial?(a(l,r),L(l,r)):r.isMeshStandardMaterial?(a(l,r),v(l,r),r.isMeshPhysicalMaterial&&g(l,r,M)):r.isMeshMatcapMaterial?(a(l,r),y(l,r)):r.isMeshDepthMaterial?a(l,r):r.isMeshDistanceMaterial?(a(l,r),A(l,r)):r.isMeshNormalMaterial?a(l,r):r.isLineBasicMaterial?(d(l,r),r.isLineDashedMaterial&&f(l,r)):r.isPointsMaterial?T(l,r,C,b):r.isSpriteMaterial?m(l,r):r.isShadowMaterial?(l.color.value.copy(r.color),l.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}function a(l,r){l.opacity.value=r.opacity,r.color&&l.diffuse.value.copy(r.color),r.emissive&&l.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(l.map.value=r.map,t(r.map,l.mapTransform)),r.alphaMap&&(l.alphaMap.value=r.alphaMap,t(r.alphaMap,l.alphaMapTransform)),r.bumpMap&&(l.bumpMap.value=r.bumpMap,t(r.bumpMap,l.bumpMapTransform),l.bumpScale.value=r.bumpScale,r.side===vt&&(l.bumpScale.value*=-1)),r.normalMap&&(l.normalMap.value=r.normalMap,t(r.normalMap,l.normalMapTransform),l.normalScale.value.copy(r.normalScale),r.side===vt&&l.normalScale.value.negate()),r.displacementMap&&(l.displacementMap.value=r.displacementMap,t(r.displacementMap,l.displacementMapTransform),l.displacementScale.value=r.displacementScale,l.displacementBias.value=r.displacementBias),r.emissiveMap&&(l.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,l.emissiveMapTransform)),r.specularMap&&(l.specularMap.value=r.specularMap,t(r.specularMap,l.specularMapTransform)),r.alphaTest>0&&(l.alphaTest.value=r.alphaTest);const C=n.get(r),b=C.envMap,M=C.envMapRotation;b&&(l.envMap.value=b,Lt.copy(M),Lt.x*=-1,Lt.y*=-1,Lt.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Lt.y*=-1,Lt.z*=-1),l.envMapRotation.value.setFromMatrix4(ed.makeRotationFromEuler(Lt)),l.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,l.reflectivity.value=r.reflectivity,l.ior.value=r.ior,l.refractionRatio.value=r.refractionRatio),r.lightMap&&(l.lightMap.value=r.lightMap,l.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,l.lightMapTransform)),r.aoMap&&(l.aoMap.value=r.aoMap,l.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,l.aoMapTransform))}function d(l,r){l.diffuse.value.copy(r.color),l.opacity.value=r.opacity,r.map&&(l.map.value=r.map,t(r.map,l.mapTransform))}function f(l,r){l.dashSize.value=r.dashSize,l.totalSize.value=r.dashSize+r.gapSize,l.scale.value=r.scale}function T(l,r,C,b){l.diffuse.value.copy(r.color),l.opacity.value=r.opacity,l.size.value=r.size*C,l.scale.value=b*.5,r.map&&(l.map.value=r.map,t(r.map,l.uvTransform)),r.alphaMap&&(l.alphaMap.value=r.alphaMap,t(r.alphaMap,l.alphaMapTransform)),r.alphaTest>0&&(l.alphaTest.value=r.alphaTest)}function m(l,r){l.diffuse.value.copy(r.color),l.opacity.value=r.opacity,l.rotation.value=r.rotation,r.map&&(l.map.value=r.map,t(r.map,l.mapTransform)),r.alphaMap&&(l.alphaMap.value=r.alphaMap,t(r.alphaMap,l.alphaMapTransform)),r.alphaTest>0&&(l.alphaTest.value=r.alphaTest)}function L(l,r){l.specular.value.copy(r.specular),l.shininess.value=Math.max(r.shininess,1e-4)}function _(l,r){r.gradientMap&&(l.gradientMap.value=r.gradientMap)}function v(l,r){l.metalness.value=r.metalness,r.metalnessMap&&(l.metalnessMap.value=r.metalnessMap,t(r.metalnessMap,l.metalnessMapTransform)),l.roughness.value=r.roughness,r.roughnessMap&&(l.roughnessMap.value=r.roughnessMap,t(r.roughnessMap,l.roughnessMapTransform)),r.envMap&&(l.envMapIntensity.value=r.envMapIntensity)}function g(l,r,C){l.ior.value=r.ior,r.sheen>0&&(l.sheenColor.value.copy(r.sheenColor).multiplyScalar(r.sheen),l.sheenRoughness.value=r.sheenRoughness,r.sheenColorMap&&(l.sheenColorMap.value=r.sheenColorMap,t(r.sheenColorMap,l.sheenColorMapTransform)),r.sheenRoughnessMap&&(l.sheenRoughnessMap.value=r.sheenRoughnessMap,t(r.sheenRoughnessMap,l.sheenRoughnessMapTransform))),r.clearcoat>0&&(l.clearcoat.value=r.clearcoat,l.clearcoatRoughness.value=r.clearcoatRoughness,r.clearcoatMap&&(l.clearcoatMap.value=r.clearcoatMap,t(r.clearcoatMap,l.clearcoatMapTransform)),r.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=r.clearcoatRoughnessMap,t(r.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),r.clearcoatNormalMap&&(l.clearcoatNormalMap.value=r.clearcoatNormalMap,t(r.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(r.clearcoatNormalScale),r.side===vt&&l.clearcoatNormalScale.value.negate())),r.dispersion>0&&(l.dispersion.value=r.dispersion),r.iridescence>0&&(l.iridescence.value=r.iridescence,l.iridescenceIOR.value=r.iridescenceIOR,l.iridescenceThicknessMinimum.value=r.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=r.iridescenceThicknessRange[1],r.iridescenceMap&&(l.iridescenceMap.value=r.iridescenceMap,t(r.iridescenceMap,l.iridescenceMapTransform)),r.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=r.iridescenceThicknessMap,t(r.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),r.transmission>0&&(l.transmission.value=r.transmission,l.transmissionSamplerMap.value=C.texture,l.transmissionSamplerSize.value.set(C.width,C.height),r.transmissionMap&&(l.transmissionMap.value=r.transmissionMap,t(r.transmissionMap,l.transmissionMapTransform)),l.thickness.value=r.thickness,r.thicknessMap&&(l.thicknessMap.value=r.thicknessMap,t(r.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=r.attenuationDistance,l.attenuationColor.value.copy(r.attenuationColor)),r.anisotropy>0&&(l.anisotropyVector.value.set(r.anisotropy*Math.cos(r.anisotropyRotation),r.anisotropy*Math.sin(r.anisotropyRotation)),r.anisotropyMap&&(l.anisotropyMap.value=r.anisotropyMap,t(r.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=r.specularIntensity,l.specularColor.value.copy(r.specularColor),r.specularColorMap&&(l.specularColorMap.value=r.specularColorMap,t(r.specularColorMap,l.specularColorMapTransform)),r.specularIntensityMap&&(l.specularIntensityMap.value=r.specularIntensityMap,t(r.specularIntensityMap,l.specularIntensityMapTransform))}function y(l,r){r.matcap&&(l.matcap.value=r.matcap)}function A(l,r){const C=n.get(r).light;l.referencePosition.value.setFromMatrixPosition(C.matrixWorld),l.nearDistance.value=C.shadow.camera.near,l.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nd(e,n,t,i){let s={},a={},d=[];const f=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function T(C,b){const M=b.program;i.uniformBlockBinding(C,M)}function m(C,b){let M=s[C.id];M===void 0&&(y(C),M=L(C),s[C.id]=M,C.addEventListener("dispose",l));const D=b.program;i.updateUBOMapping(C,D);const S=n.render.frame;a[C.id]!==S&&(v(C),a[C.id]=S)}function L(C){const b=_();C.__bindingPointIndex=b;const M=e.createBuffer(),D=C.__size,S=C.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,D,S),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,M),M}function _(){for(let C=0;C<f;C++)if(d.indexOf(C)===-1)return d.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(C){const b=s[C.id],M=C.uniforms,D=C.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let S=0,w=M.length;S<w;S++){const G=Array.isArray(M[S])?M[S]:[M[S]];for(let p=0,u=G.length;p<u;p++){const R=G[p];if(g(R,S,p,D)===!0){const F=R.__offset,X=Array.isArray(R.value)?R.value:[R.value];let Y=0;for(let q=0;q<X.length;q++){const k=X[q],ee=A(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,e.bufferSubData(e.UNIFORM_BUFFER,F+Y,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,Y),Y+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,F,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function g(C,b,M,D){const S=C.value,w=b+"_"+M;if(D[w]===void 0)return typeof S=="number"||typeof S=="boolean"?D[w]=S:D[w]=S.clone(),!0;{const G=D[w];if(typeof S=="number"||typeof S=="boolean"){if(G!==S)return D[w]=S,!0}else if(G.equals(S)===!1)return G.copy(S),!0}return!1}function y(C){const b=C.uniforms;let M=0;const D=16;for(let w=0,G=b.length;w<G;w++){const p=Array.isArray(b[w])?b[w]:[b[w]];for(let u=0,R=p.length;u<R;u++){const F=p[u],X=Array.isArray(F.value)?F.value:[F.value];for(let Y=0,q=X.length;Y<q;Y++){const k=X[Y],ee=A(k),H=M%D,ve=H%ee.boundary,Te=H+ve;M+=ve,Te!==0&&D-Te<ee.storage&&(M+=D-Te),F.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=ee.storage}}}const S=M%D;return S>0&&(M+=D-S),C.__size=M,C.__cache={},this}function A(C){const b={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(b.boundary=4,b.storage=4):C.isVector2?(b.boundary=8,b.storage=8):C.isVector3||C.isColor?(b.boundary=16,b.storage=12):C.isVector4?(b.boundary=16,b.storage=16):C.isMatrix3?(b.boundary=48,b.storage=48):C.isMatrix4?(b.boundary=64,b.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),b}function l(C){const b=C.target;b.removeEventListener("dispose",l);const M=d.indexOf(b.__bindingPointIndex);d.splice(M,1),e.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function r(){for(const C in s)e.deleteBuffer(s[C]);d=[],s={},a={}}return{bind:T,update:m,dispose:r}}class id{constructor(n={}){const{canvas:t=Yr(),context:i=null,depth:s=!0,stencil:a=!1,alpha:d=!1,antialias:f=!1,premultipliedAlpha:T=!0,preserveDrawingBuffer:m=!1,powerPreference:L="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1}=n;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=d;const y=new Uint32Array(4),A=new Int32Array(4);let l=null,r=null;const C=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let D=!1;this._outputColorSpace=mr;let S=0,w=0,G=null,p=-1,u=null;const R=new dt,F=new dt;let X=null;const Y=new We(0);let q=0,k=t.width,ee=t.height,H=1,ve=null,Te=null;const we=new dt(0,0,k,ee),Ge=new dt(0,0,k,ee);let et=!1;const Je=new _r;let ke=!1,z=!1;const $=new jt,le=new ye,be=new dt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function ot(){return G===null?H:1}let E=i;function qe(c,P){return t.getContext(c,P)}try{const c={alpha:!0,depth:s,stencil:a,antialias:f,premultipliedAlpha:T,preserveDrawingBuffer:m,powerPreference:L,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Kr}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",Z,!1),E===null){const P="webgl2";if(E=qe(P,c),E===null)throw qe(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(c){throw console.error("THREE.WebGLRenderer: "+c.message),c}let Le,Re,ue,$e,pe,De,at,tt,h,o,I,V,K,B,ge,te,he,me,J,oe,Ae,_e,re,Ue;function x(){Le=new ul(E),Le.init(),_e=new $f(E,Le),Re=new al(E,Le,n,_e),ue=new Kf(E,Le),Re.reversedDepthBuffer&&v&&ue.buffers.depth.setReversed(!0),$e=new ml(E),pe=new yf,De=new qf(E,Le,ue,pe,Re,_e,$e),at=new sl(M),tt=new dl(M),h=new Mo(E),re=new il(E,h),o=new pl(E,h,$e,re),I=new vl(E,o,h,$e),J=new _l(E,Re,De),te=new ol(pe),V=new If(M,at,tt,Le,Re,re,te),K=new td(M,pe),B=new Of,ge=new kf(Le),me=new nl(M,at,tt,ue,I,g,T),he=new Xf(M,I,Re),Ue=new nd(E,$e,Re,ue),oe=new rl(E,Le,$e),Ae=new hl(E,Le,$e),$e.programs=V.programs,M.capabilities=Re,M.extensions=Le,M.properties=pe,M.renderLists=B,M.shadowMap=he,M.state=ue,M.info=$e}x();const j=new jf(M,E);this.xr=j,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const c=Le.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){const c=Le.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(c){c!==void 0&&(H=c,this.setSize(k,ee,!1))},this.getSize=function(c){return c.set(k,ee)},this.setSize=function(c,P,N=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=c,ee=P,t.width=Math.floor(c*H),t.height=Math.floor(P*H),N===!0&&(t.style.width=c+"px",t.style.height=P+"px"),this.setViewport(0,0,c,P)},this.getDrawingBufferSize=function(c){return c.set(k*H,ee*H).floor()},this.setDrawingBufferSize=function(c,P,N){k=c,ee=P,H=N,t.width=Math.floor(c*N),t.height=Math.floor(P*N),this.setViewport(0,0,c,P)},this.getCurrentViewport=function(c){return c.copy(R)},this.getViewport=function(c){return c.copy(we)},this.setViewport=function(c,P,N,O){c.isVector4?we.set(c.x,c.y,c.z,c.w):we.set(c,P,N,O),ue.viewport(R.copy(we).multiplyScalar(H).round())},this.getScissor=function(c){return c.copy(Ge)},this.setScissor=function(c,P,N,O){c.isVector4?Ge.set(c.x,c.y,c.z,c.w):Ge.set(c,P,N,O),ue.scissor(F.copy(Ge).multiplyScalar(H).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(c){ue.setScissorTest(et=c)},this.setOpaqueSort=function(c){ve=c},this.setTransparentSort=function(c){Te=c},this.getClearColor=function(c){return c.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(c=!0,P=!0,N=!0){let O=0;if(c){let U=!1;if(G!==null){const Q=G.texture.format;U=Q===br||Q===Cr||Q===Rr}if(U){const Q=G.texture.type,ae=Q===yt||Q===nn||Q===vn||Q===tn||Q===Sr||Q===Mr,fe=me.getClearColor(),se=me.getClearAlpha(),xe=fe.r,Ce=fe.g,Se=fe.b;ae?(y[0]=xe,y[1]=Ce,y[2]=Se,y[3]=se,E.clearBufferuiv(E.COLOR,0,y)):(A[0]=xe,A[1]=Ce,A[2]=Se,A[3]=se,E.clearBufferiv(E.COLOR,0,A))}else O|=E.COLOR_BUFFER_BIT}P&&(O|=E.DEPTH_BUFFER_BIT),N&&(O|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),me.dispose(),B.dispose(),ge.dispose(),pe.dispose(),at.dispose(),tt.dispose(),I.dispose(),re.dispose(),Ue.dispose(),V.dispose(),j.dispose(),j.removeEventListener("sessionstart",gt),j.removeEventListener("sessionend",ei),Ct.stop()};function ne(c){c.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const c=$e.autoReset,P=he.enabled,N=he.autoUpdate,O=he.needsUpdate,U=he.type;x(),$e.autoReset=c,he.enabled=P,he.autoUpdate=N,he.needsUpdate=O,he.type=U}function Z(c){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}function W(c){const P=c.target;P.removeEventListener("dispose",W),de(P)}function de(c){Pe(c),pe.remove(c)}function Pe(c){const P=pe.get(c).programs;P!==void 0&&(P.forEach(function(N){V.releaseProgram(N)}),c.isShaderMaterial&&V.releaseShaderCache(c))}this.renderBufferDirect=function(c,P,N,O,U,Q){P===null&&(P=Ee);const ae=U.isMesh&&U.matrixWorld.determinant()<0,fe=Gr(c,P,N,O,U);ue.setMaterial(O,ae);let se=N.index,xe=1;if(O.wireframe===!0){if(se=o.getWireframeAttribute(N),se===void 0)return;xe=2}const Ce=N.drawRange,Se=N.attributes.position;let Ne=Ce.start*xe,Ve=(Ce.start+Ce.count)*xe;Q!==null&&(Ne=Math.max(Ne,Q.start*xe),Ve=Math.min(Ve,(Q.start+Q.count)*xe)),se!==null?(Ne=Math.max(Ne,0),Ve=Math.min(Ve,se.count)):Se!=null&&(Ne=Math.max(Ne,0),Ve=Math.min(Ve,Se.count));const je=Ve-Ne;if(je<0||je===1/0)return;re.setup(U,O,fe,N,se);let Ye,ze=oe;if(se!==null&&(Ye=h.get(se),ze=Ae,ze.setIndex(Ye)),U.isMesh)O.wireframe===!0?(ue.setLineWidth(O.wireframeLinewidth*ot()),ze.setMode(E.LINES)):ze.setMode(E.TRIANGLES);else if(U.isLine){let Me=O.linewidth;Me===void 0&&(Me=1),ue.setLineWidth(Me*ot()),U.isLineSegments?ze.setMode(E.LINES):U.isLineLoop?ze.setMode(E.LINE_LOOP):ze.setMode(E.LINE_STRIP)}else U.isPoints?ze.setMode(E.POINTS):U.isSprite&&ze.setMode(E.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Vn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ze.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))ze.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Me=U._multiDrawStarts,Ze=U._multiDrawCounts,Fe=U._multiDrawCount,ut=se?h.get(se).bytesPerElement:1,Ot=pe.get(O).currentProgram.getUniforms();for(let pt=0;pt<Fe;pt++)Ot.setValue(E,"_gl_DrawID",pt),ze.render(Me[pt]/ut,Ze[pt])}else if(U.isInstancedMesh)ze.renderInstances(Ne,je,U.count);else if(N.isInstancedBufferGeometry){const Me=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Ze=Math.min(N.instanceCount,Me);ze.renderInstances(Ne,je,Ze)}else ze.render(Ne,je)};function Xe(c,P,N){c.transparent===!0&&c.side===Tt&&c.forceSinglePass===!1?(c.side=vt,c.needsUpdate=!0,on(c,P,N),c.side=en,c.needsUpdate=!0,on(c,P,N),c.side=Tt):on(c,P,N)}this.compile=function(c,P,N=null){N===null&&(N=c),r=ge.get(N),r.init(P),b.push(r),N.traverseVisible(function(U){U.isLight&&U.layers.test(P.layers)&&(r.pushLight(U),U.castShadow&&r.pushShadow(U))}),c!==N&&c.traverseVisible(function(U){U.isLight&&U.layers.test(P.layers)&&(r.pushLight(U),U.castShadow&&r.pushShadow(U))}),r.setupLights();const O=new Set;return c.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const Q=U.material;if(Q)if(Array.isArray(Q))for(let ae=0;ae<Q.length;ae++){const fe=Q[ae];Xe(fe,N,U),O.add(fe)}else Xe(Q,N,U),O.add(Q)}),r=b.pop(),O},this.compileAsync=function(c,P,N=null){const O=this.compile(c,P,N);return new Promise(U=>{function Q(){if(O.forEach(function(ae){pe.get(ae).currentProgram.isReady()&&O.delete(ae)}),O.size===0){U(c);return}setTimeout(Q,10)}Le.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let He=null;function St(c){He&&He(c)}function gt(){Ct.stop()}function ei(){Ct.start()}const Ct=new yr;Ct.setAnimationLoop(St),typeof self<"u"&&Ct.setContext(self),this.setAnimationLoop=function(c){He=c,j.setAnimationLoop(c),c===null?Ct.stop():Ct.start()},j.addEventListener("sessionstart",gt),j.addEventListener("sessionend",ei),this.render=function(c,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(P),P=j.getCamera()),c.isScene===!0&&c.onBeforeRender(M,c,P,G),r=ge.get(c,b.length),r.init(P),b.push(r),$.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Je.setFromProjectionMatrix($,oi,P.reversedDepth),z=this.localClippingEnabled,ke=te.init(this.clippingPlanes,z),l=B.get(c,C.length),l.init(),C.push(l),j.enabled===!0&&j.isPresenting===!0){const Q=M.xr.getDepthSensingMesh();Q!==null&&Rn(Q,P,-1/0,M.sortObjects)}Rn(c,P,0,M.sortObjects),l.finish(),M.sortObjects===!0&&l.sort(ve,Te),Oe=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Oe&&me.addToRenderList(l,c),this.info.render.frame++,ke===!0&&te.beginShadows();const N=r.state.shadowsArray;he.render(N,c,P),ke===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const O=l.opaque,U=l.transmissive;if(r.setupLights(),P.isArrayCamera){const Q=P.cameras;if(U.length>0)for(let ae=0,fe=Q.length;ae<fe;ae++){const se=Q[ae];ni(O,U,c,se)}Oe&&me.render(c);for(let ae=0,fe=Q.length;ae<fe;ae++){const se=Q[ae];ti(l,c,se,se.viewport)}}else U.length>0&&ni(O,U,c,P),Oe&&me.render(c),ti(l,c,P);G!==null&&w===0&&(De.updateMultisampleRenderTarget(G),De.updateRenderTargetMipmap(G)),c.isScene===!0&&c.onAfterRender(M,c,P),re.resetDefaultState(),p=-1,u=null,b.pop(),b.length>0?(r=b[b.length-1],ke===!0&&te.setGlobalState(M.clippingPlanes,r.state.camera)):r=null,C.pop(),C.length>0?l=C[C.length-1]:l=null};function Rn(c,P,N,O){if(c.visible===!1)return;if(c.layers.test(P.layers)){if(c.isGroup)N=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(P);else if(c.isLight)r.pushLight(c),c.castShadow&&r.pushShadow(c);else if(c.isSprite){if(!c.frustumCulled||Je.intersectsSprite(c)){O&&be.setFromMatrixPosition(c.matrixWorld).applyMatrix4($);const ae=I.update(c),fe=c.material;fe.visible&&l.push(c,ae,fe,N,be.z,null)}}else if((c.isMesh||c.isLine||c.isPoints)&&(!c.frustumCulled||Je.intersectsObject(c))){const ae=I.update(c),fe=c.material;if(O&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),be.copy(c.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),be.copy(ae.boundingSphere.center)),be.applyMatrix4(c.matrixWorld).applyMatrix4($)),Array.isArray(fe)){const se=ae.groups;for(let xe=0,Ce=se.length;xe<Ce;xe++){const Se=se[xe],Ne=fe[Se.materialIndex];Ne&&Ne.visible&&l.push(c,ae,Ne,N,be.z,Se)}}else fe.visible&&l.push(c,ae,fe,N,be.z,null)}}const Q=c.children;for(let ae=0,fe=Q.length;ae<fe;ae++)Rn(Q[ae],P,N,O)}function ti(c,P,N,O){const U=c.opaque,Q=c.transmissive,ae=c.transparent;r.setupLightsView(N),ke===!0&&te.setGlobalState(M.clippingPlanes,N),O&&ue.viewport(R.copy(O)),U.length>0&&an(U,P,N),Q.length>0&&an(Q,P,N),ae.length>0&&an(ae,P,N),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function ni(c,P,N,O){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;r.state.transmissionRenderTarget[O.id]===void 0&&(r.state.transmissionRenderTarget[O.id]=new Vt(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?En:yt,minFilter:qt,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const Q=r.state.transmissionRenderTarget[O.id],ae=O.viewport||R;Q.setSize(ae.z*M.transmissionResolutionScale,ae.w*M.transmissionResolutionScale);const fe=M.getRenderTarget(),se=M.getActiveCubeFace(),xe=M.getActiveMipmapLevel();M.setRenderTarget(Q),M.getClearColor(Y),q=M.getClearAlpha(),q<1&&M.setClearColor(16777215,.5),M.clear(),Oe&&me.render(N);const Ce=M.toneMapping;M.toneMapping=Rt;const Se=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),r.setupLightsView(O),ke===!0&&te.setGlobalState(M.clippingPlanes,O),an(c,N,O),De.updateMultisampleRenderTarget(Q),De.updateRenderTargetMipmap(Q),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Ve=0,je=P.length;Ve<je;Ve++){const Ye=P[Ve],ze=Ye.object,Me=Ye.geometry,Ze=Ye.material,Fe=Ye.group;if(Ze.side===Tt&&ze.layers.test(O.layers)){const ut=Ze.side;Ze.side=vt,Ze.needsUpdate=!0,ii(ze,N,O,Me,Ze,Fe),Ze.side=ut,Ze.needsUpdate=!0,Ne=!0}}Ne===!0&&(De.updateMultisampleRenderTarget(Q),De.updateRenderTargetMipmap(Q))}M.setRenderTarget(fe,se,xe),M.setClearColor(Y,q),Se!==void 0&&(O.viewport=Se),M.toneMapping=Ce}function an(c,P,N){const O=P.isScene===!0?P.overrideMaterial:null;for(let U=0,Q=c.length;U<Q;U++){const ae=c[U],fe=ae.object,se=ae.geometry,xe=ae.group;let Ce=ae.material;Ce.allowOverride===!0&&O!==null&&(Ce=O),fe.layers.test(N.layers)&&ii(fe,P,N,se,Ce,xe)}}function ii(c,P,N,O,U,Q){c.onBeforeRender(M,P,N,O,U,Q),c.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),U.onBeforeRender(M,P,N,O,c,Q),U.transparent===!0&&U.side===Tt&&U.forceSinglePass===!1?(U.side=vt,U.needsUpdate=!0,M.renderBufferDirect(N,P,O,U,c,Q),U.side=en,U.needsUpdate=!0,M.renderBufferDirect(N,P,O,U,c,Q),U.side=Tt):M.renderBufferDirect(N,P,O,U,c,Q),c.onAfterRender(M,P,N,O,U,Q)}function on(c,P,N){P.isScene!==!0&&(P=Ee);const O=pe.get(c),U=r.state.lights,Q=r.state.shadowsArray,ae=U.state.version,fe=V.getParameters(c,U.state,Q,P,N),se=V.getProgramCacheKey(fe);let xe=O.programs;O.environment=c.isMeshStandardMaterial?P.environment:null,O.fog=P.fog,O.envMap=(c.isMeshStandardMaterial?tt:at).get(c.envMap||O.environment),O.envMapRotation=O.environment!==null&&c.envMap===null?P.environmentRotation:c.envMapRotation,xe===void 0&&(c.addEventListener("dispose",W),xe=new Map,O.programs=xe);let Ce=xe.get(se);if(Ce!==void 0){if(O.currentProgram===Ce&&O.lightsStateVersion===ae)return ai(c,fe),Ce}else fe.uniforms=V.getUniforms(c),c.onBeforeCompile(fe,M),Ce=V.acquireProgram(fe,se),xe.set(se,Ce),O.uniforms=fe.uniforms;const Se=O.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&(Se.clippingPlanes=te.uniform),ai(c,fe),O.needsLights=Vr(c),O.lightsStateVersion=ae,O.needsLights&&(Se.ambientLightColor.value=U.state.ambient,Se.lightProbe.value=U.state.probe,Se.directionalLights.value=U.state.directional,Se.directionalLightShadows.value=U.state.directionalShadow,Se.spotLights.value=U.state.spot,Se.spotLightShadows.value=U.state.spotShadow,Se.rectAreaLights.value=U.state.rectArea,Se.ltc_1.value=U.state.rectAreaLTC1,Se.ltc_2.value=U.state.rectAreaLTC2,Se.pointLights.value=U.state.point,Se.pointLightShadows.value=U.state.pointShadow,Se.hemisphereLights.value=U.state.hemi,Se.directionalShadowMap.value=U.state.directionalShadowMap,Se.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Se.spotShadowMap.value=U.state.spotShadowMap,Se.spotLightMatrix.value=U.state.spotLightMatrix,Se.spotLightMap.value=U.state.spotLightMap,Se.pointShadowMap.value=U.state.pointShadowMap,Se.pointShadowMatrix.value=U.state.pointShadowMatrix),O.currentProgram=Ce,O.uniformsList=null,Ce}function ri(c){if(c.uniformsList===null){const P=c.currentProgram.getUniforms();c.uniformsList=hn.seqWithValue(P.seq,c.uniforms)}return c.uniformsList}function ai(c,P){const N=pe.get(c);N.outputColorSpace=P.outputColorSpace,N.batching=P.batching,N.batchingColor=P.batchingColor,N.instancing=P.instancing,N.instancingColor=P.instancingColor,N.instancingMorph=P.instancingMorph,N.skinning=P.skinning,N.morphTargets=P.morphTargets,N.morphNormals=P.morphNormals,N.morphColors=P.morphColors,N.morphTargetsCount=P.morphTargetsCount,N.numClippingPlanes=P.numClippingPlanes,N.numIntersection=P.numClipIntersection,N.vertexAlphas=P.vertexAlphas,N.vertexTangents=P.vertexTangents,N.toneMapping=P.toneMapping}function Gr(c,P,N,O,U){P.isScene!==!0&&(P=Ee),De.resetTextureUnits();const Q=P.fog,ae=O.isMeshStandardMaterial?P.environment:null,fe=G===null?M.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Sn,se=(O.isMeshStandardMaterial?tt:at).get(O.envMap||ae),xe=O.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Ce=!!N.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Se=!!N.morphAttributes.position,Ne=!!N.morphAttributes.normal,Ve=!!N.morphAttributes.color;let je=Rt;O.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(je=M.toneMapping);const Ye=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ze=Ye!==void 0?Ye.length:0,Me=pe.get(O),Ze=r.state.lights;if(ke===!0&&(z===!0||c!==u)){const st=c===u&&O.id===p;te.setState(O,c,st)}let Fe=!1;O.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==Ze.state.version||Me.outputColorSpace!==fe||U.isBatchedMesh&&Me.batching===!1||!U.isBatchedMesh&&Me.batching===!0||U.isBatchedMesh&&Me.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Me.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Me.instancing===!1||!U.isInstancedMesh&&Me.instancing===!0||U.isSkinnedMesh&&Me.skinning===!1||!U.isSkinnedMesh&&Me.skinning===!0||U.isInstancedMesh&&Me.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Me.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Me.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Me.instancingMorph===!1&&U.morphTexture!==null||Me.envMap!==se||O.fog===!0&&Me.fog!==Q||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==te.numPlanes||Me.numIntersection!==te.numIntersection)||Me.vertexAlphas!==xe||Me.vertexTangents!==Ce||Me.morphTargets!==Se||Me.morphNormals!==Ne||Me.morphColors!==Ve||Me.toneMapping!==je||Me.morphTargetsCount!==ze)&&(Fe=!0):(Fe=!0,Me.__version=O.version);let ut=Me.currentProgram;Fe===!0&&(ut=on(O,P,U));let Ot=!1,pt=!1,Wt=!1;const Qe=ut.getUniforms(),ht=Me.uniforms;if(ue.useProgram(ut.program)&&(Ot=!0,pt=!0,Wt=!0),O.id!==p&&(p=O.id,pt=!0),Ot||u!==c){ue.buffers.depth.getReversed()&&c.reversedDepth!==!0&&(c._reversedDepth=!0,c.updateProjectionMatrix()),Qe.setValue(E,"projectionMatrix",c.projectionMatrix),Qe.setValue(E,"viewMatrix",c.matrixWorldInverse);const lt=Qe.map.cameraPosition;lt!==void 0&&lt.setValue(E,le.setFromMatrixPosition(c.matrixWorld)),Re.logarithmicDepthBuffer&&Qe.setValue(E,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Qe.setValue(E,"isOrthographic",c.isOrthographicCamera===!0),u!==c&&(u=c,pt=!0,Wt=!0)}if(U.isSkinnedMesh){Qe.setOptional(E,U,"bindMatrix"),Qe.setOptional(E,U,"bindMatrixInverse");const st=U.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),Qe.setValue(E,"boneTexture",st.boneTexture,De))}U.isBatchedMesh&&(Qe.setOptional(E,U,"batchingTexture"),Qe.setValue(E,"batchingTexture",U._matricesTexture,De),Qe.setOptional(E,U,"batchingIdTexture"),Qe.setValue(E,"batchingIdTexture",U._indirectTexture,De),Qe.setOptional(E,U,"batchingColorTexture"),U._colorsTexture!==null&&Qe.setValue(E,"batchingColorTexture",U._colorsTexture,De));const mt=N.morphAttributes;if((mt.position!==void 0||mt.normal!==void 0||mt.color!==void 0)&&J.update(U,N,ut),(pt||Me.receiveShadow!==U.receiveShadow)&&(Me.receiveShadow=U.receiveShadow,Qe.setValue(E,"receiveShadow",U.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(ht.envMap.value=se,ht.flipEnvMap.value=se.isCubeTexture&&se.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&P.environment!==null&&(ht.envMapIntensity.value=P.environmentIntensity),pt&&(Qe.setValue(E,"toneMappingExposure",M.toneMappingExposure),Me.needsLights&&Hr(ht,Wt),Q&&O.fog===!0&&K.refreshFogUniforms(ht,Q),K.refreshMaterialUniforms(ht,O,H,ee,r.state.transmissionRenderTarget[c.id]),hn.upload(E,ri(Me),ht,De)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(hn.upload(E,ri(Me),ht,De),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Qe.setValue(E,"center",U.center),Qe.setValue(E,"modelViewMatrix",U.modelViewMatrix),Qe.setValue(E,"normalMatrix",U.normalMatrix),Qe.setValue(E,"modelMatrix",U.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const st=O.uniformsGroups;for(let lt=0,Cn=st.length;lt<Cn;lt++){const bt=st[lt];Ue.update(bt,ut),Ue.bind(bt,ut)}}return ut}function Hr(c,P){c.ambientLightColor.needsUpdate=P,c.lightProbe.needsUpdate=P,c.directionalLights.needsUpdate=P,c.directionalLightShadows.needsUpdate=P,c.pointLights.needsUpdate=P,c.pointLightShadows.needsUpdate=P,c.spotLights.needsUpdate=P,c.spotLightShadows.needsUpdate=P,c.rectAreaLights.needsUpdate=P,c.hemisphereLights.needsUpdate=P}function Vr(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(c,P,N){const O=pe.get(c);O.__autoAllocateDepthBuffer=c.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),pe.get(c.texture).__webglTexture=P,pe.get(c.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:N,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(c,P){const N=pe.get(c);N.__webglFramebuffer=P,N.__useDefaultFramebuffer=P===void 0};const kr=E.createFramebuffer();this.setRenderTarget=function(c,P=0,N=0){G=c,S=P,w=N;let O=!0,U=null,Q=!1,ae=!1;if(c){const se=pe.get(c);if(se.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(E.FRAMEBUFFER,null),O=!1;else if(se.__webglFramebuffer===void 0)De.setupRenderTarget(c);else if(se.__hasExternalTextures)De.rebindTextures(c,pe.get(c.texture).__webglTexture,pe.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){const Se=c.depthTexture;if(se.__boundDepthTexture!==Se){if(Se!==null&&pe.has(Se)&&(c.width!==Se.image.width||c.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(c)}}const xe=c.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ae=!0);const Ce=pe.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(Ce[P])?U=Ce[P][N]:U=Ce[P],Q=!0):c.samples>0&&De.useMultisampledRTT(c)===!1?U=pe.get(c).__webglMultisampledFramebuffer:Array.isArray(Ce)?U=Ce[N]:U=Ce,R.copy(c.viewport),F.copy(c.scissor),X=c.scissorTest}else R.copy(we).multiplyScalar(H).floor(),F.copy(Ge).multiplyScalar(H).floor(),X=et;if(N!==0&&(U=kr),ue.bindFramebuffer(E.FRAMEBUFFER,U)&&O&&ue.drawBuffers(c,U),ue.viewport(R),ue.scissor(F),ue.setScissorTest(X),Q){const se=pe.get(c.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+P,se.__webglTexture,N)}else if(ae){const se=P;for(let xe=0;xe<c.textures.length;xe++){const Ce=pe.get(c.textures[xe]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+xe,Ce.__webglTexture,N,se)}}else if(c!==null&&N!==0){const se=pe.get(c.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,se.__webglTexture,N)}p=-1},this.readRenderTargetPixels=function(c,P,N,O,U,Q,ae,fe=0){if(!(c&&c.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=pe.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&ae!==void 0&&(se=se[ae]),se){ue.bindFramebuffer(E.FRAMEBUFFER,se);try{const xe=c.textures[fe],Ce=xe.format,Se=xe.type;if(!Re.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=c.width-O&&N>=0&&N<=c.height-U&&(c.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+fe),E.readPixels(P,N,O,U,_e.convert(Ce),_e.convert(Se),Q))}finally{const xe=G!==null?pe.get(G).__webglFramebuffer:null;ue.bindFramebuffer(E.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(c,P,N,O,U,Q,ae,fe=0){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=pe.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&ae!==void 0&&(se=se[ae]),se)if(P>=0&&P<=c.width-O&&N>=0&&N<=c.height-U){ue.bindFramebuffer(E.FRAMEBUFFER,se);const xe=c.textures[fe],Ce=xe.format,Se=xe.type;if(!Re.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ne=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Ne),E.bufferData(E.PIXEL_PACK_BUFFER,Q.byteLength,E.STREAM_READ),c.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+fe),E.readPixels(P,N,O,U,_e.convert(Ce),_e.convert(Se),0);const Ve=G!==null?pe.get(G).__webglFramebuffer:null;ue.bindFramebuffer(E.FRAMEBUFFER,Ve);const je=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await qr(E,je,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Ne),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Q),E.deleteBuffer(Ne),E.deleteSync(je),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(c,P=null,N=0){const O=Math.pow(2,-N),U=Math.floor(c.image.width*O),Q=Math.floor(c.image.height*O),ae=P!==null?P.x:0,fe=P!==null?P.y:0;De.setTexture2D(c,0),E.copyTexSubImage2D(E.TEXTURE_2D,N,0,0,ae,fe,U,Q),ue.unbindTexture()};const zr=E.createFramebuffer(),Wr=E.createFramebuffer();this.copyTextureToTexture=function(c,P,N=null,O=null,U=0,Q=null){Q===null&&(U!==0?(Vn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=U,U=0):Q=0);let ae,fe,se,xe,Ce,Se,Ne,Ve,je;const Ye=c.isCompressedTexture?c.mipmaps[Q]:c.image;if(N!==null)ae=N.max.x-N.min.x,fe=N.max.y-N.min.y,se=N.isBox3?N.max.z-N.min.z:1,xe=N.min.x,Ce=N.min.y,Se=N.isBox3?N.min.z:0;else{const mt=Math.pow(2,-U);ae=Math.floor(Ye.width*mt),fe=Math.floor(Ye.height*mt),c.isDataArrayTexture?se=Ye.depth:c.isData3DTexture?se=Math.floor(Ye.depth*mt):se=1,xe=0,Ce=0,Se=0}O!==null?(Ne=O.x,Ve=O.y,je=O.z):(Ne=0,Ve=0,je=0);const ze=_e.convert(P.format),Me=_e.convert(P.type);let Ze;P.isData3DTexture?(De.setTexture3D(P,0),Ze=E.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(De.setTexture2DArray(P,0),Ze=E.TEXTURE_2D_ARRAY):(De.setTexture2D(P,0),Ze=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,P.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,P.unpackAlignment);const Fe=E.getParameter(E.UNPACK_ROW_LENGTH),ut=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Ot=E.getParameter(E.UNPACK_SKIP_PIXELS),pt=E.getParameter(E.UNPACK_SKIP_ROWS),Wt=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Ye.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ye.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,xe),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ce),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Se);const Qe=c.isDataArrayTexture||c.isData3DTexture,ht=P.isDataArrayTexture||P.isData3DTexture;if(c.isDepthTexture){const mt=pe.get(c),st=pe.get(P),lt=pe.get(mt.__renderTarget),Cn=pe.get(st.__renderTarget);ue.bindFramebuffer(E.READ_FRAMEBUFFER,lt.__webglFramebuffer),ue.bindFramebuffer(E.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let bt=0;bt<se;bt++)Qe&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,pe.get(c).__webglTexture,U,Se+bt),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,pe.get(P).__webglTexture,Q,je+bt)),E.blitFramebuffer(xe,Ce,ae,fe,Ne,Ve,ae,fe,E.DEPTH_BUFFER_BIT,E.NEAREST);ue.bindFramebuffer(E.READ_FRAMEBUFFER,null),ue.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(U!==0||c.isRenderTargetTexture||pe.has(c)){const mt=pe.get(c),st=pe.get(P);ue.bindFramebuffer(E.READ_FRAMEBUFFER,zr),ue.bindFramebuffer(E.DRAW_FRAMEBUFFER,Wr);for(let lt=0;lt<se;lt++)Qe?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,mt.__webglTexture,U,Se+lt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,mt.__webglTexture,U),ht?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,st.__webglTexture,Q,je+lt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,st.__webglTexture,Q),U!==0?E.blitFramebuffer(xe,Ce,ae,fe,Ne,Ve,ae,fe,E.COLOR_BUFFER_BIT,E.NEAREST):ht?E.copyTexSubImage3D(Ze,Q,Ne,Ve,je+lt,xe,Ce,ae,fe):E.copyTexSubImage2D(Ze,Q,Ne,Ve,xe,Ce,ae,fe);ue.bindFramebuffer(E.READ_FRAMEBUFFER,null),ue.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else ht?c.isDataTexture||c.isData3DTexture?E.texSubImage3D(Ze,Q,Ne,Ve,je,ae,fe,se,ze,Me,Ye.data):P.isCompressedArrayTexture?E.compressedTexSubImage3D(Ze,Q,Ne,Ve,je,ae,fe,se,ze,Ye.data):E.texSubImage3D(Ze,Q,Ne,Ve,je,ae,fe,se,ze,Me,Ye):c.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Q,Ne,Ve,ae,fe,ze,Me,Ye.data):c.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Q,Ne,Ve,Ye.width,Ye.height,ze,Ye.data):E.texSubImage2D(E.TEXTURE_2D,Q,Ne,Ve,ae,fe,ze,Me,Ye);E.pixelStorei(E.UNPACK_ROW_LENGTH,Fe),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ut),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ot),E.pixelStorei(E.UNPACK_SKIP_ROWS,pt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Wt),Q===0&&P.generateMipmaps&&E.generateMipmap(Ze),ue.unbindTexture()},this.initRenderTarget=function(c){pe.get(c).__webglFramebuffer===void 0&&De.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?De.setTextureCube(c,0):c.isData3DTexture?De.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?De.setTexture2DArray(c,0):De.setTexture2D(c,0),ue.unbindTexture()},this.resetState=function(){S=0,w=0,G=null,ue.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(n),t.unpackColorSpace=nt._getUnpackColorSpace()}}const Kt=new ye;function _t(e,n,t,i,s,a){const d=2*Math.PI*s/4,f=Math.max(a-2*s,0),T=Math.PI/4;Kt.copy(n),Kt[i]=0,Kt.normalize();const m=.5*d/(d+f),L=1-Kt.angleTo(e)/T;return Math.sign(Kt[t])===1?L*m:f/(d+f)+m+m*(1-L)}class Jt extends Tn{constructor(n=1,t=1,i=1,s=2,a=.1){const d=s*2+1;if(a=Math.min(n/2,t/2,i/2,a),super(1,1,1,d,d,d),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:s,radius:a},d===1)return;const f=this.toNonIndexed();this.index=null,this.attributes.position=f.attributes.position,this.attributes.normal=f.attributes.normal,this.attributes.uv=f.attributes.uv;const T=new ye,m=new ye,L=new ye(n,t,i).divideScalar(2).subScalar(a),_=this.attributes.position.array,v=this.attributes.normal.array,g=this.attributes.uv.array,y=_.length/6,A=new ye,l=.5/d;for(let r=0,C=0;r<_.length;r+=3,C+=2)switch(T.fromArray(_,r),m.copy(T),m.x-=Math.sign(m.x)*l,m.y-=Math.sign(m.y)*l,m.z-=Math.sign(m.z)*l,m.normalize(),_[r+0]=L.x*Math.sign(T.x)+m.x*a,_[r+1]=L.y*Math.sign(T.y)+m.y*a,_[r+2]=L.z*Math.sign(T.z)+m.z*a,v[r+0]=m.x,v[r+1]=m.y,v[r+2]=m.z,Math.floor(r/y)){case 0:A.set(1,0,0),g[C+0]=_t(A,m,"z","y",a,i),g[C+1]=1-_t(A,m,"y","z",a,t);break;case 1:A.set(-1,0,0),g[C+0]=1-_t(A,m,"z","y",a,i),g[C+1]=1-_t(A,m,"y","z",a,t);break;case 2:A.set(0,1,0),g[C+0]=1-_t(A,m,"x","z",a,n),g[C+1]=_t(A,m,"z","x",a,i);break;case 3:A.set(0,-1,0),g[C+0]=1-_t(A,m,"x","z",a,n),g[C+1]=1-_t(A,m,"z","x",a,i);break;case 4:A.set(0,0,1),g[C+0]=1-_t(A,m,"x","y",a,n),g[C+1]=1-_t(A,m,"y","x",a,t);break;case 5:A.set(0,0,-1),g[C+0]=_t(A,m,"x","y",a,n),g[C+1]=1-_t(A,m,"y","x",a,t);break}}static fromJSON(n){return new Jt(n.width,n.height,n.depth,n.segments,n.radius)}}const An=Math.PI*2,Zt=(e,n,t)=>Math.min(t,Math.max(n,e));function rd(){const t=new Uint8Array(32768);for(let s=0;s<64;s++)for(let a=0;a<128;a++){const d=a/128,f=s/64,T=(g,y)=>Math.exp(-Math.pow((d-g)/y,2)),m=(T(.19,.055)+T(.78,.027))*Math.sin(Math.PI*f),L=T(.54,.083)*Math.sin(Math.PI*f)**2,_=12+32*f,v=4*(s*128+a);t[v]=Math.min(255,_+m*210+L*26),t[v+1]=Math.min(255,_+m*218+L*110),t[v+2]=Math.min(255,_+7+m*223+L*139),t[v+3]=255}const i=new _o(t,128,64);return i.mapping=gn,i.colorSpace=mr,i.needsUpdate=!0,i}function ad(){const t=[],i=[];for(let a=0;a<=16;a++){const d=a/16;for(let f=0;f<=84;f++){const T=An*f/84,L=.075+.071*(.5+.5*Math.cos(3*(T-2.25*d)))**.7;if(t.push(L*Math.cos(T),-1.81+.59*d,L*Math.sin(T)),a<16&&f<84){const _=a*85+f;i.push(_,_+84+1,_+1,_+1,_+84+1,_+84+2)}}}const s=new Jn;return s.setAttribute("position",new So(t,3)),s.setIndex(i),s.computeVertexNormals(),s}function od(){const e=new ki,n=new ki;e.add(n);const t=(D,S=.75,w=.32)=>new zi({color:D,metalness:S,roughness:w}),i=t(3495274,.68,.37),s=t(2504002,.65,.32),a=t(859174,.42,.44),d=t(11387079,.92,.26),f=t(6124929,.84,.3),T=t(14476516,.93,.19),m=t(8888230,.89,.25),L=new zi({color:4642753,emissive:2340263,emissiveIntensity:.8,roughness:.32});function _(D,S,w,G,p,u=e){const R=new At(D,S);return R.position.set(w,G,p),u.add(R),R}function v(D,S,w,G,p,u,R,F){return _(new Jt(D,S,w,2,G),p,u,R,F)}function g(D,S,w,G,p,u=56,R=e){return _(new yn(D,S,w,u),G,0,p,0,R)}function y(D,S,w=e){const G=D.map(([p,u])=>new ct(p,u));return _(new Eo(G,80),S,0,0,0,w)}v(1.26,1.47,1.23,.13,i,0,.8,0),v(1.35,.14,1.31,.072,f,0,1.53,0),v(1.27,.083,1.25,.055,a,0,1.62,0),v(1.24,.115,1.19,.065,s,0,1.69,0),v(1.45,.15,1.39,.083,d,0,.085,0),v(1.41,.075,1.35,.052,s,0,-.018,0);const A=new Jt(.095,.059,1.01,2,.022);for(let D=0;D<9;D++)for(const S of[-1,1])_(A,f,S*.64,.27+D*.132,-.048);v(.99,1.09,.065,.075,a,0,.83,.614),v(.92,1.02,.07,.066,i,0,.83,.653);const l=new yn(.055,.055,.032,14),r=new yn(.029,.029,.009,6);for(const D of[-.373,.373])for(const S of[.416,1.24])_(l,d,D,S,.694).rotation.x=Math.PI/2,_(r,a,D,S,.713).rotation.x=Math.PI/2;const C=new Jt(.43,.025,.022,2,.009);for(let D=0;D<5;D++)_(C,a,0,.55+D*.079,.695);v(.29,.056,.026,.015,L,0,1.074,.699);for(const D of[-.49,.49])for(const S of[-.46,.46])_(l,T,D,1.764,S);g(.31,.34,.11,f,1.785,8),g(.2,.23,.15,d,1.9),g(.165,.185,.095,a,2.002);const b=new vo([new ye(0,2.03,0),new ye(0,2.17,-.06),new ye(.17,2.25,-.32),new ye(.46,2.17,-.6),new ye(.58,1.87,-.71)]);_(new go(b,28,.072,10,!1),s,0,0,0),y([[0,-.52],[.39,-.52],[.49,-.465],[.49,-.4],[.55,-.375],[.55,-.21],[.61,-.19],[.61,-.09],[.55,-.055],[0,-.055]],d),g(.58,.58,.044,a,-.196),g(.49,.49,.032,f,-.425),y([[0,-.91],[.267,-.91],[.283,-.84],[.34,-.8],[.34,-.73],[.38,-.7],[.41,-.55],[.4,-.51],[0,-.51]],T,n),g(.355,.355,.042,s,-.754,60,n),g(.32,.32,.21,f,-.962,12,n),g(.3,.25,.073,s,-1.099,12,n),g(.172,.164,.13,d,-1.193,40,n);const M=new Tn(.032,.106,.044);for(let D=0;D<6;D++){const S=D*An/6+Math.PI/12,w=_(M,a,.305*Math.sin(S),-.972,.305*Math.cos(S),n);w.rotation.y=S}return _(ad(),m,0,0,0,n),g(.12,.1,.028,m,-1.817,24,n),{assembly:e,rotor:n,lamp:L}}function sd(e,n){const t=new id({canvas:e,context:n,alpha:!0,antialias:!0});t.setClearColor(0,0),t.toneMapping=Ir,t.toneMappingExposure=1.23;const i=new po,s=rd();i.environment=s;const a=new Dr(-3,3,2.3,-2.3,.1,40);a.position.set(3.5,2.05,6.5),a.lookAt(0,.1,0);const{assembly:d,rotor:f,lamp:T}=od();i.add(d);const m=new In(15793407,3.9);m.position.set(-3,6,6);const L=new In(7401458,3.15);L.position.set(3,2,-3);const _=new In(14609663,1.45);_.position.set(5,1,4),i.add(m,L,_,new ho(12180711,2705241,1.25));const v=new mo(10,20,3372926,3436921);v.position.y=-1.88,v.material.transparent=!0,v.material.opacity=.21,v.material.depthWrite=!1,i.add(v);const g=new We(5038543),y=new We(16752718),A=new We;return{resize(l,r,C){t.setPixelRatio(C),t.setSize(l,r,!1);const b=l/r,M=Math.max(2.12,1.85/b);a.top=M,a.bottom=-M,a.left=-M*b,a.right=M*b,a.updateProjectionMatrix()},render({angle:l,tiltX:r,tiltY:C,scroll:b,risk:M}){d.rotation.set(.035+C*.1,-.18+r*.22+b*.28,-.515+b*.1),f.rotation.y=l,A.copy(g).lerp(y,Zt(M*1.8,0,1)),T.color.copy(A),T.emissive.copy(A),t.render(i,a)},dispose(){const l=new Set,r=new Set;i.traverse(C=>{C.geometry&&l.add(C.geometry),C.material&&r.add(C.material)}),l.forEach(C=>C.dispose()),r.forEach(C=>C.dispose()),s.dispose(),t.dispose(),t.forceContextLoss()}}}function hr(e){const n=e.getContext("2d");let t=1,i=1,s=1;function a(v,g,y,A,l){const r=n.createLinearGradient(v,g,y,A);return l.forEach(([C,b])=>r.addColorStop(C,b)),r}function d(v,g,y){n.beginPath(),v.forEach(([A,l],r)=>r?n.lineTo(A,l):n.moveTo(A,l)),n.closePath(),n.fillStyle=g,n.fill(),y&&(n.lineWidth=.6,n.strokeStyle=y,n.stroke())}function f(v,g,y,A,l,r=1){n.beginPath(),n.moveTo(v,g),n.lineTo(y,A),n.lineWidth=r,n.strokeStyle=l,n.stroke()}function T(v,g,y,A,l){n.beginPath(),n.ellipse(v,g,y,A,0,0,An),n.fillStyle=l,n.fill()}const m=[[0,"#293f4c"],[.12,"#637e8c"],[.27,"#ccdce0"],[.37,"#8ca2ac"],[.54,"#405762"],[.78,"#8ca4ab"],[.92,"#c5d9db"],[1,"#4f6976"]],L=[[0,"#182a35"],[.22,"#6a8490"],[.42,"#344953"],[.71,"#1d323e"],[.9,"#66808a"],[1,"#203a47"]];function _(v,g,y,A,l){const r=a(-y,0,y,0,l);n.beginPath(),n.moveTo(-y,v),n.quadraticCurveTo(0,v+y*.36,y,v),n.lineTo(A,g),n.quadraticCurveTo(0,g+A*.42,-A,g),n.closePath(),n.fillStyle=r,n.fill(),n.beginPath(),n.moveTo(-A,g),n.quadraticCurveTo(0,g+A*.42,A,g),n.strokeStyle="rgba(187,213,219,.48)",n.lineWidth=.65,n.stroke()}return{resize(v,g,y){t=v,i=g,s=y,e.width=Math.round(v*s),e.height=Math.round(g*s)},render({angle:v,tiltX:g,tiltY:y,scroll:A,risk:l}){if(!n)return;n.setTransform(s,0,0,s,0,0),n.clearRect(0,0,t,i);const r=.62*i,C=t*(.53+.025*g),b=a(0,r,0,i,[[0,"rgba(44,115,119,0)"],[.35,"rgba(59,123,133,.22)"],[1,"rgba(59,123,133,.08)"]]);for(let S=-8;S<=8;S++)f(C,r,C+S*t*.2,i,b,.8);for(const S of[.055,.13,.25,.43,.67,.97]){const w=r+S*(i-r);f(0,w,t,w,b,.75)}const M=Math.min(i/222,t/210);n.translate(t*.5,i*.515),n.scale(M,M),n.rotate(.45+g*.035-A*.08),n.transform(1,y*.018,g*.038,1,0,0),n.save(),n.beginPath(),n.roundRect(-5.2,67,10.4,30,1),n.clip(),n.fillStyle=a(-5.2,0,5.2,0,L),n.fillRect(-6,66,12,32);const D=v*3%12;for(let S=51+D;S<112;S+=12)n.beginPath(),n.moveTo(-6,S),n.bezierCurveTo(-2,S-1,2,S-6,6,S-10),n.strokeStyle="#ccdadc",n.lineWidth=1.9,n.stroke();n.restore(),_(64,71,6.8,6.6,m),_(52,63,12,9,L);for(const S of[-7.5,1.7,9])f(S,54,S-.8,60,"#172a33",1.4);_(47,54,12,12,m),_(36,47,17,12,m),_(33,36,18,16.9,L),_(24,33,20,18.5,m),_(21,24,22,20,L),_(8,21,25,22,m),n.lineCap="round",n.beginPath(),n.moveTo(0,-84),n.bezierCurveTo(-5,-111,35,-113,39,-76),n.lineWidth=5,n.strokeStyle="#405563",n.stroke(),n.lineWidth=2,n.strokeStyle="#152530",n.stroke(),n.lineCap="butt",d([[-34,-66],[18,-56],[41,-68],[-10,-80]],"#456170","#78929c"),d([[-34,-66],[18,-56],[18,9],[-34,0]],a(-32,-40,22,0,[[0,"#536b7a"],[.35,"#2f4859"],[1,"#1c333f"]]),"#536e7d"),d([[18,-56],[41,-68],[41,-3],[18,9]],a(15,0,43,0,[[0,"#192e39"],[.7,"#284651"],[1,"#496b72"]]),"#4d7079");for(let S=0;S<9;S++){const w=-51+S*6.4;d([[20,w],[41,w-11],[42,w-9],[20,w+3]],"#516b77","#71909a"),f(20,w+3,41,w-8,"#142d37",1)}d([[-28,-58],[11,-50],[11,1],[-28,-6]],"#152a35","#77919b"),d([[-26,-56],[9,-49],[9,-1],[-26,-8]],a(-22,-50,11,-3,[[0,"#3d5d70"],[1,"#304b59"]]),"#243e4d");for(const[S,w]of[[-22,-51],[5,-46],[-22,-14],[5,-8]])T(S,w,1.9,1.7,"#acbdc0"),T(S,w,.92,.92,"#1d3441");for(let S=0;S<5;S++)f(-17,-32+S*3.1,0,-28.6+S*3.1,"#152c36",1.3);f(-16,-42,-3,-39.5,l>.3?"#ffab5e":"#6ee7cd",2.1),d([[-35,-67],[-10,-81],[42,-70],[18,-56]],"#4f6874","#a3b7bc"),d([[-34,-70],[-9,-83],[41,-72],[18,-59]],"#263e4d","#658391"),T(0,-73,11,4.2,"#1a2e39"),_(-83,-76,7.4,9.8,m),_(-88,-84,6,6.6,L),d([[-36,-2],[18,8],[44,-5],[44,1],[18,15],[-36,4]],a(-34,0,44,0,m),"#91a9ae"),d([[-35,4],[18,14],[43,1],[43,4],[18,18],[-35,8]],"#283f4a","#69858c")},dispose(){}}}function fd({rpm:e=1450,risk:n=0,running:t=!1}){const i=Xt.useRef(null),s=Xt.useRef({rpm:e,risk:n,running:t}),a=Xt.useRef(null);return Xt.useEffect(()=>{var d;s.current={rpm:Number.isFinite(e)?Math.max(0,e):1450,risk:Number.isFinite(n)?Zt(n,0,1):0,running:!!t},(d=a.current)==null||d.call(a)},[e,n,t]),Xt.useEffect(()=>{const d=i.current,f=window.matchMedia("(prefers-reduced-motion: reduce)");let T=document.createElement("canvas"),m;try{const R=T.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});R&&(m=sd(T,R))}catch{}m||(T=document.createElement("canvas"),m=hr(T)),d.appendChild(T);let L=!0,_=0,v=0,g=!1,y=0,A=0,l=0;const r={angle:.4,tiltX:0,tiltY:0,scroll:0,risk:0};function C(){!_&&L&&!g&&(_=window.requestAnimationFrame(b))}function b(R){_=0;const F=v?Math.min(.08,(R-v)/1e3):.016;v=R;const{rpm:X,risk:Y,running:q}=s.current,k=1-Math.exp(-F*8),ee=f.matches;r.tiltX+=((ee?0:y)-r.tiltX)*k,r.tiltY+=((ee?0:A)-r.tiltY)*k,r.scroll+=((ee?0:l)-r.scroll)*k,q&&!ee&&(r.angle=(r.angle+Math.min(8,X/580)*F)%An),r.risk=Y,m.render(r);const H=Math.abs(y-r.tiltX)+Math.abs(A-r.tiltY)+Math.abs(l-r.scroll)>.005;!ee&&(q&&X>0||H)&&C()}function M(R){if(R.pointerType==="touch")return;const F=d.getBoundingClientRect();y=Zt(2*(R.clientX-F.left)/F.width-1,-1,1),A=Zt(2*(R.clientY-F.top)/F.height-1,-1,1),C()}function D(){y=0,A=0,C()}function S(){const R=d.getBoundingClientRect();l=Zt(-R.top/Math.max(R.height,1),0,1),C()}function w(){m.resize(Math.max(1,d.clientWidth),Math.max(1,d.clientHeight),Math.min(window.devicePixelRatio||1,1.75)),S()}function G(R){if(R.preventDefault(),g)return;T.removeEventListener("webglcontextlost",G),m.dispose();const F=document.createElement("canvas");T.replaceWith(F),T=F,m=hr(T),w()}a.current=C;const p=new ResizeObserver(w);p.observe(d);const u=new IntersectionObserver(R=>{L=R[0].isIntersecting,L?C():(window.cancelAnimationFrame(_),_=0,v=0)});return u.observe(d),T.addEventListener("webglcontextlost",G),d.addEventListener("pointermove",M),d.addEventListener("pointerleave",D),window.addEventListener("scroll",S,{passive:!0}),f.addEventListener("change",C),w(),()=>{g=!0,a.current=null,window.cancelAnimationFrame(_),p.disconnect(),u.disconnect(),T.removeEventListener("webglcontextlost",G),d.removeEventListener("pointermove",M),d.removeEventListener("pointerleave",D),window.removeEventListener("scroll",S),f.removeEventListener("change",C),m.dispose(),T.remove()}},[]),Xr.jsx("div",{ref:i,className:"machine-scene",role:"img","aria-label":"Milling spindle with a fluted cutting tool"})}export{fd as default};
