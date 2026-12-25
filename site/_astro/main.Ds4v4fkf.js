const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/undersea.B2jJTdq5.js","_astro/BufferGeometryUtils.CkzFZjHB.js","_astro/sentinel.gN7bAFtK.js","_astro/City.astro_astro_type_script_index_0_lang.DMcq2s-V.js","_astro/furniture.CrB_F-8y.js","_astro/museum.6uqRmrHI.js","_astro/RoomEnvironment.BpNOmuSe.js","_astro/lair.CUAlONUf.js","_astro/port.Bn_yUj5L.js","_astro/santa.CghUMV2O.js","_astro/rocket.BM4YFToK.js","_astro/plates.B84DDGYM.js","_astro/case.B4-g9U3e.js","_astro/spy.DXI4D1fO.js","_astro/blackbird.B7oLiYz-.js","_astro/earth.C5KicCg-.js","_astro/lights.C1RMGaqQ.js","_astro/darkstar.Bznv8yLJ.js","_astro/runway.Brmce4yT.js","_astro/mission.C0qY6pQc.js","_astro/opening.CQUyRLEA.js","_astro/glide.BevbRVGZ.js","_astro/cinema.CXg0xUWZ.js","_astro/orbit.BbLnOPAX.js","_astro/city.DL2UbyuE.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,o as r,r as i,t as a}from"./City.astro_astro_type_script_index_0_lang.DMcq2s-V.js";import{t as o}from"./contact.BFPGaXpw.js";import{A as s,Ar as c,At as l,B as u,Bn as d,Br as f,Bt as p,C as m,Cr as h,Ct as g,D as _,Dr as v,Gn as y,Gr as b,Gt as x,Hr as S,Ir as C,Jn as w,Jr as T,Jt as ee,K as E,Kn as D,Kr as O,Lr as k,M as te,Mr as A,Mt as j,N as M,Nr as N,Nt as P,O as ne,Or as re,Ot as F,P as ie,Pt as ae,Q as oe,R as se,Rr as ce,Rt as I,Sr as le,St as ue,T as de,Tr as fe,U as pe,Ur as L,V as me,Vn as he,Vr as ge,Vt as _e,W as et,Wr as tt,X as nt,Xr as R,Y as rt,Yr as it,Yt as at,Zr as ot,Zt as st,b as ct,br as lt,bt as ut,cn as dt,d as ft,dt as pt,er as mt,g as ht,gr as gt,in as _t,ir as en,jr as tn,jt as nn,k as rn,kr as an,kt as z,l as B,ln as on,lr as sn,m as cn,mr as ln,n as V,o as un,pr as H,q as dn,qr as fn,qt as U,rr as pn,t as mn,tn as hn,tr as gn,u as _n,ur as er,ut as tr,v as nr,vt as rr,w as ir,xr as ar,xt as or,y as W,yr as sr,yt as cr,z as lr,zn as ur,zt as dr}from"./BufferGeometryUtils.CkzFZjHB.js";var fr=Object.defineProperty,pr=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)fr(n,r,{get:e[r],enumerable:!0});return t&1||fr(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)};function mr(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hr(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},gr=class extends k{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new de(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new B(5,5,5),i=new pn({name:`CubemapFromEquirect`,uniforms:f(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new nn(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=cr),new m(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_r=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new m(1,10,null),this._boxMesh=new nn(new B(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ri(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ni(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ri(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ni(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ei(e,t,n){return new gr(e,{minFilter:ut,generateMipmaps:t,type:nt,colorSpace:ue,depthBuffer:n})}function ti(e,t,n){return new pn({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ni(e){return ti(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ri(e){return ti(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ii=256,ai=256,oi=512,si=class{constructor(e){this._cubeMapGenerator=new _r(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(tt(6/i),16),ii),o=Math.min(2*a,ai),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ei(a,!1,!1),n.texture.minFilter=cr);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ci());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(tt(n),ai),oi);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ei(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ci(){return ti(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var K={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new tn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new tn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},li={basic:{uniforms:T([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:T([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:T([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:T([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:T([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new W(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:T([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:T([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:T([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:T([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:T([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:T([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:T([K.common,K.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:T([K.lights,K.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};li.physical={uniforms:T([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new tn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new tn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new tn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var ui={r:0,b:0,g:0},di=new l,fi=new z;fi.set(-1,0,0,0,1,0,0,0,1);function pi(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,p=null,m=new WeakMap,h=null;function g(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?_(e):t.get(n)}return n}function _(t){let n=t.background,r=m.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},m.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;h===null&&(h=new si(e)),r.renderTarget=h.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function v(t,r){t.getRGB(ui,O(e)),n.buffers.color.setClear(ui.r,ui.g,ui.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,v(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,v(o,s)},render:function(t){let r=!1,i=g(t);i===null?v(o,s):i&&i.isColor&&(v(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=g(n);i&&i.isCubeTexture?(l===void 0&&(l=new nn(new B(1,1,1),new pn({name:`BackgroundCubeMaterial`,uniforms:f(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(di.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(fi),l.material.toneMapped=ct.getTransfer(i.colorSpace)!==gn,(u!==i||d!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new nn(new at(2,2),new pn({name:`BackgroundMaterial`,uniforms:f(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ct.getTransfer(i.colorSpace)!==gn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,h!==null&&(h.dispose(),h=null)}}}function mi(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function hi(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function gi(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function _i(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ee,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ea=256,ta=3,na=20,ra=256,ia=16,aa=3,oa=new A,sa=new W,ca=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _r(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=oa}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,h=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,h===null&&(e.background=s.getClearColor(sa));let g=new m(n,r,l);return g.position.copy(o),g.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=h,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ea,tt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ea:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ei(e,!1,!1),n=Math.log2(e)-ta;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ei(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=la(),this._integrationMaterial=ua());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ia);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-aa)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ra*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=da());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function la(){return ti(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ra}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ua(){return ti(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ia}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function da(){return ti(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${na}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function fa(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new gr(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ca(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ca(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function pa(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ot(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ma(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ar:lt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ha(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ga(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function _a(e,t,n){let r=new WeakMap,i=new N;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new rn(h,p,m,u);g.type=et,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new tn(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function eo(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var to={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function no(e,t,n,r,i,a){let o=new k(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ft;u.setAttribute(`position`,new pe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new pe([0,2,0,0,2,0],2));let d=new he({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new nn(u,d),p=new x(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,S=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new k(t,n,{type:nt,depthBuffer:!1,stencilBuffer:!1}),c=new k(t,n,{type:nt,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ie(t,n),a===!0&&(l.format=M,l.type=fe)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ct.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=to[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ro=new gt,io=new ie(1,1),ao=new ir(1),oo=new rn,so=new ne,co=new de,lo=[],uo=[],fo=new Float32Array(16),po=new Float32Array(9),mo=new Float32Array(4);function ho(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=lo[i];if(a===void 0&&(a=new Float32Array(i),lo[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function go(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _o(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function es(e,t){let n=uo[t];n===void 0&&(n=new Int32Array(t),uo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ts(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ns(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(go(n,t))return;e.uniform2fv(this.addr,t),_o(n,t)}}function rs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(go(n,t))return;e.uniform3fv(this.addr,t),_o(n,t)}}function is(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(go(n,t))return;e.uniform4fv(this.addr,t),_o(n,t)}}function as(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(go(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_o(n,t)}else{if(go(n,r))return;mo.set(r),e.uniformMatrix2fv(this.addr,!1,mo),_o(n,r)}}function os(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(go(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_o(n,t)}else{if(go(n,r))return;po.set(r),e.uniformMatrix3fv(this.addr,!1,po),_o(n,r)}}function ss(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(go(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_o(n,t)}else{if(go(n,r))return;fo.set(r),e.uniformMatrix4fv(this.addr,!1,fo),_o(n,r)}}function cs(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(go(n,t))return;e.uniform2iv(this.addr,t),_o(n,t)}}function us(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(go(n,t))return;e.uniform3iv(this.addr,t),_o(n,t)}}function ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(go(n,t))return;e.uniform4iv(this.addr,t),_o(n,t)}}function fs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(go(n,t))return;e.uniform2uiv(this.addr,t),_o(n,t)}}function ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(go(n,t))return;e.uniform3uiv(this.addr,t),_o(n,t)}}function hs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(go(n,t))return;e.uniform4uiv(this.addr,t),_o(n,t)}}function gs(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function _s(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?gs(io):ro,n.setTexture2D(t||a,i)}function ec(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||so,i)}function tc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?gs(ao):co,n.setTextureCube(t||a,i)}function nc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||oo,i)}function rc(e){switch(e){case 5126:return ts;case 35664:return ns;case 35665:return rs;case 35666:return is;case 35674:return as;case 35675:return os;case 35676:return ss;case 5124:case 35670:return cs;case 35667:case 35671:return ls;case 35668:case 35672:return us;case 35669:case 35673:return ds;case 5125:return fs;case 36294:return ps;case 36295:return ms;case 36296:return hs;case 35678:case 36198:case 36298:case 36306:case 35682:return _s;case 35679:case 36299:case 36307:return ec;case 35680:case 36300:case 36308:case 36293:return tc;case 36289:case 36303:case 36311:case 36292:return nc}}function ic(e,t){e.uniform1fv(this.addr,t)}function ac(e,t){let n=ho(t,this.size,2);e.uniform2fv(this.addr,n)}function oc(e,t){let n=ho(t,this.size,3);e.uniform3fv(this.addr,n)}function sc(e,t){let n=ho(t,this.size,4);e.uniform4fv(this.addr,n)}function cc(e,t){let n=ho(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function lc(e,t){let n=ho(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function uc(e,t){let n=ho(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function dc(e,t){e.uniform1iv(this.addr,t)}function fc(e,t){e.uniform2iv(this.addr,t)}function pc(e,t){e.uniform3iv(this.addr,t)}function mc(e,t){e.uniform4iv(this.addr,t)}function hc(e,t){e.uniform1uiv(this.addr,t)}function gc(e,t){e.uniform2uiv(this.addr,t)}function _c(e,t){e.uniform3uiv(this.addr,t)}function el(e,t){e.uniform4uiv(this.addr,t)}function tl(e,t,n){let r=this.cache,i=t.length,a=es(n,i),o;go(r,a)||(e.uniform1iv(this.addr,a),_o(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?gs(io):ro;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function nl(e,t,n){let r=this.cache,i=t.length,a=es(n,i);go(r,a)||(e.uniform1iv(this.addr,a),_o(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||so,a[e])}function rl(e,t,n){let r=this.cache,i=t.length,a=es(n,i),o;go(r,a)||(e.uniform1iv(this.addr,a),_o(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?gs(ao):co;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function il(e,t,n){let r=this.cache,i=t.length,a=es(n,i);go(r,a)||(e.uniform1iv(this.addr,a),_o(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||oo,a[e])}function al(e){switch(e){case 5126:return ic;case 35664:return ac;case 35665:return oc;case 35666:return sc;case 35674:return cc;case 35675:return lc;case 35676:return uc;case 5124:case 35670:return dc;case 35667:case 35671:return fc;case 35668:case 35672:return pc;case 35669:case 35673:return mc;case 5125:return hc;case 36294:return gc;case 36295:return _c;case 36296:return el;case 35678:case 36198:case 36298:case 36306:case 35682:return tl;case 35679:case 36299:case 36307:return nl;case 35680:case 36300:case 36308:case 36293:return rl;case 36289:case 36303:case 36311:case 36292:return il}}var ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rc(t.type)}},sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=al(t.type)}},cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ll=/(\w+)(\])?(\[|\.)?/g;function ul(e,t){e.seq.push(t),e.map[t.id]=t}function dl(e,t,n){let r=e.name,i=r.length;for(ll.lastIndex=0;;){let a=ll.exec(r),o=ll.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ul(n,l===void 0?new ol(s,e,t):new sl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new cl(s),ul(n,e)),n=e}}}var fl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);dl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function pl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ml=37297,hl=0;function gl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var _l=new z;function eu(e){ct._getMatrix(_l,ct.workingColorSpace,e);let t=`mat3( ${_l.elements.map(e=>e.toFixed(4))} )`;switch(ct.getTransfer(e)){case g:return[t,`LinearTransferOETF`];case gn:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function tu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+gl(e.getShaderSource(t),r)}return i}var nu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ru=new A;function iu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function au(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ou(e){return e!==``}function su(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lu=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(e){return e.replace(lu,du)}function du(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return uu(n)}var fu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(e){return e.replace(fu,mu)}function mu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hu(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var gu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},_u={302:`ENVMAP_MODE_REFRACTION`},ed={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function td(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return gu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=function(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:_u[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}(n),d=function(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ed[e.combine]||`ENVMAP_BLENDING_NONE`}(n),f=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ou).join(`
`)}(n),p=iu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ou).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ou).join(`
`)).length>0&&(g+=`
`)):(h=[hu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ou).join(`
`),g=[hu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=nu[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=eu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ct.getLuminanceCoefficients(ru),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ru.x.toFixed(4)}, ${ru.y.toFixed(4)}, ${ru.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ou).join(`
`)),o=uu(o),o=su(o,n),o=cu(o,n),s=uu(s),s=su(s,n),s=cu(s,n),o=pu(o),s=pu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=pl(i,i.VERTEX_SHADER,v),x=pl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=tu(i,b,`vertex`),n=tu(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new fl(i,m),w=au(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ml)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=hl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var nd=0,rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new id(e),t.set(e,n)),n}},id=class{constructor(e){this.id=nd++,this.code=e,this.usedTimes=0}};function ad(e,t,n,r,i,a){let o=new pt,s=new rd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`);let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0,ee,E,D,O;if(_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3),x){let e=li[x];ee=e.vertexShader,E=e.fragmentShader}else{ee=i.vertexShader,E=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),D=e.id,O=t.id}let k=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,P=!!b,ne=P&&b.isPMREMTexture===!0,re=!!i.aoMap,F=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,I=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,L=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=le&&!!i.anisotropyMap,_e=ue&&!!i.clearcoatMap,et=ue&&!!i.clearcoatNormalMap,tt=ue&&!!i.clearcoatRoughnessMap,nt=de&&!!i.diffuseRoughnessMap,rt=L&&!!i.iridescenceMap,it=L&&!!i.iridescenceThicknessMap,at=me&&!!i.sheenColorMap,ot=me&&!!i.sheenRoughnessMap,st=!!i.specularMap,lt=!!i.specularColorMap,ut=!!i.specularIntensityMap,dt=he&&!!i.transmissionMap,ft=he&&!!i.thicknessMap,pt=!!i.gradientMap,mt=!!i.alphaMap,ht=i.alphaTest>0,gt=!!i.alphaHash,_t=!!i.extensions,en=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(en=e.toneMapping);let tn=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,nn={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:ee,fragmentShader:E,defines:i.defines,customVertexShaderID:D,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?tn.length-1:null,envMapSize:ne?tn[0].width:null,aoMap:re,lightMap:F,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&function(e){return e===1030||e===37490||e===36285}(i.normalMap.format),metalnessMap:ce,roughnessMap:I,anisotropy:le,anisotropyMap:ge,clearcoat:ue,clearcoatMap:_e,clearcoatNormalMap:et,clearcoatRoughnessMap:tt,diffuseRoughness:de,diffuseRoughnessMap:nt,dispersion:fe,retroreflection:pe,iridescence:L,iridescenceMap:rt,iridescenceThicknessMap:it,sheen:me,sheenColorMap:at,sheenRoughnessMap:ot,specularMap:st,specularColorMap:lt,specularIntensityMap:ut,transmission:he,transmissionMap:dt,thicknessMap:ft,gradientMap:pt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:mt,alphaTest:ht,alphaHash:gt,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:F&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:I&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:et&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:it&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:at&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(i.sheenRoughnessMap.channel),specularMapUv:st&&p(i.specularMap.channel),specularColorMapUv:lt&&p(i.specularColorMap.channel),specularIntensityMapUv:ut&&p(i.specularIntensityMap.channel),transmissionMapUv:dt&&p(i.transmissionMap.channel),thicknessMapUv:ft&&p(i.thicknessMap.channel),alphaMapUv:mt&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||mt),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:en,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&ct.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&ct.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:_t&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(_t&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=li[t];n=le.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new td(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function od(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function sd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ld(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||sd),r.length>1&&r.sort(t||cd),i.length>1&&i.sort(t||cd)}}}function ud(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ld,e.set(t,[i])):n>=r.length?(i=new ld,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function dd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new A,color:new W};break;case`SpotLight`:n={position:new A,direction:new A,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new A,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new A,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new A,halfWidth:new A,halfHeight:new A}}return e[t.id]=n,n}}}function fd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tn};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tn,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var pd=0;function md(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function hd(e){let t=new dd,n=fd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new A,a=new l,o=new l;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(md);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=pd++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function gd(e){let t=new hd(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function _d(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new gd(e),t.set(n,[a])):r>=i.length?(a=new gd(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ef=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tf=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nf=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],rf=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],af=new l,of=new A,sf=new A;function cf(e,t,n){let r=new E,i=new tn,a=new tn,o=new N,s=new P,c=new ae,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tn},radius:{value:4}},vertexShader:ef,fragmentShader:tf}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ft;m.setAttribute(`position`,new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new nn(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new k(i.x,i.y,{format:ur,type:nt,minFilter:cr,magFilter:cr,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ie(i.x,i.y,et),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=te,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=dr,d.map.depthTexture.magFilter=dr}else l.isPointLight?(d.map=new gr(i.x),d.map.depthTexture=new ir(i.x,v)):(d.map=new k(i.x,i.y),d.map.depthTexture=new ie(i.x,i.y,v)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=te,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=cr,d.map.depthTexture.magFilter=cr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=dr,d.map.depthTexture.magFilter=dr);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),of.setFromMatrixPosition(l.matrixWorld),e.position.copy(of),sf.copy(e.position),sf.add(nf[t]),e.up.copy(rf[t]),e.lookAt(sf),e.updateMatrixWorld(),n.makeTranslation(-of.x,-of.y,-of.z),af.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(af,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),x(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&y(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function y(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new k(i.x,i.y,{format:ur,type:nt}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=b(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)x(l[e],i,a,o,s,c)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function lf(e,t){let n=new function(){let t=!1,n=new N,r=null,i=new N(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=w[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,T=null,ee=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),te=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),te=A>=1);let M=null,P={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),F=new N().fromArray(ne),ie=new N().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),se(e.CULL_FACE),ue(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(I[n],I[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function fe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function pe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(te&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,T=null,ee=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function uf(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tn,u=new WeakMap,d=new Set,f,m=new WeakMap,h=new Set,_=new FinalizationRegistry(e=>h.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):S(`canvas`)}function x(e,t,n){let r=1,i=dt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=y(n,a));let o=t?y(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?g:ct.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return C(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);r.get(e).__ref=t,h.add(t),_.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(h.delete(t),_.unregister(t))}function A(e){N(e.target)}function j(e){P(e.target)}function N(e){e.removeEventListener(`dispose`,A),te(e),ne(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function P(e){e.removeEventListener(`dispose`,j),te(e),F(e)}function ne(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&re(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}function re(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}function F(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&N(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ie=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[D]:e.REPEAT,[nr]:e.CLAMP_TO_EDGE,[I]:e.MIRRORED_REPEAT},le={[dr]:e.NEAREST,[_e]:e.NEAREST_MIPMAP_NEAREST,[p]:e.NEAREST_MIPMAP_LINEAR,[cr]:e.LINEAR,[or]:e.LINEAR_MIPMAP_NEAREST,[ut]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ot(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=dr,s=s!==1003&&s!==1006&&a.mipmaps.length>0?_e:dr),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),k(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=ae(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ct.getPrimaries(ct.workingColorSpace),r=o.colorSpace===``?null:ct.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=x(o.image,!1,i.maxTextureSize);r=lt(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=ee(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);de(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,S=u.dataReady,T=O(o,r);if(o.isDepthTexture)h=E(o.format===M,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,T,h,r.width,r.height),S&&me(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(S){if(o.layerUpdates.size>0){let r=b(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,r.width,r.height,r.depth),S){if(o.layerUpdates.size>0){let t=b(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,T,h,r.width,r.height,r.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,T,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<T;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=dt(_[0]);n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(y){let t=dt(r);n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);C(o)&&o.mipmapsAutoUpdate===!0&&w(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ct.getPrimaries(ct.workingColorSpace),r=o.colorSpace===``?null:ct.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=x(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=lt(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=ee(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,S=l.dataReady,T=O(o,h),D;if(de(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=E(o.format===M,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,T,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let i=D[r];o.format===1023?y?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(D=o.mipmaps,y&&b){D.length>0&&T++;let t=dt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,T,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}C(o)&&o.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function et(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=ee(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),st(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,at(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function tt(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;st(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,at(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,at(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=ee(o.internalFormat,c,l,o.normalized,o.colorSpace);st(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,at(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,at(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function nt(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let u=c.__webglTexture,d=at(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)st(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)st(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function rt(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)nt(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?nt(i.__webglFramebuffer[0],t,0):nt(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),tt(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),tt(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let it=[];function at(e){return Math.min(i.maxSamples,e.samples)}function st(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function lt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ct.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function dt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ie;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&et(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&rt(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,j),k(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&st(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=ee(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=at(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),tt(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)et(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else et(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);C(i)?w(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),de(c,a),et(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),C(a)&&w(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)et(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else et(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);C(i)?w(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&rt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(C(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(st(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(it.length=0,it.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&it.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,it))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=st,this.dispose=function(){for(let e of h){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?P(t):N(t))}h.clear(),d.clear()}}function df(e,t){return{convert:function(n,r=``){let i,a=ct.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ff=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pf=`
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

}`,mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new u(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:ff,fragmentShader:pf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nn(new at(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hf=class extends lr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new mf,y={},b=t.getContextAttributes(),x=null,S=null,C=[],w=[],T=new tn,ee=null,E=null,D=new U;D.viewport=new N;let O=new U;O.viewport=new N;let A=[D,O],j=new un,P=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ce,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ce,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ce,C[e]=t),t.getHandSpace()};function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}P=null,ne=null,_.reset();for(let e in y)delete y[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(T.width,T.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(T),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?M:te,a=b.stencil?fe:v);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new k(f.textureWidth,f.textureHeight,{format:dt,type:h,depthTexture:new ie(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new k(p.framebufferWidth,p.framebufferHeight,{format:dt,type:h,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(P!==j.near||ne!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),P=j.near,ne=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;oe(j,i);for(let e=0;e<a.length;e++)oe(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),se(e,j,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_t*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return y[e]};let I=null,le=new mr;le.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new U,o.layers.enable(n),o.viewport=new N,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new u,y[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},gf=new l,_f=new z;_f.set(-1,0,0,0,1,0,0,0,1);function ep(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(gf.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_f),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,O(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function tp(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var np=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rp=null;function ip(){return rp===null&&(rp=new s(np,16,16,ur,nt),rp.name=`DFG_LUT`,rp.minFilter=cr,rp.magFilter=cr,rp.wrapS=nr,rp.wrapT=nr,rp.generateMipmaps=!1,rp.needsUpdate=!0),rp}var ap=class{constructor(e={}){let{canvas:t=ge(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:g=h}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let b=g,x=new Set([on,d,y]),S=new Set([h,v,c,fe,re,an]),w=new Uint32Array(4),T=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,O=null,te=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,F=null,ie=null,ae=null,oe=null;this._outputColorSpace=mt;let se=0,ce=0,I=null,le=-1,ue=null,de=new N,pe=new N,me=null,he=new W(0),_e=0,et=t.width,tt=t.height,rt=1,at=null,ot=null,st=new N(0,0,et,tt),lt=new N(0,0,et,tt),dt=!1,ft=new E,pt=new dn,ht=!1,gt=!1,_t=new l,en=new A,tn=new N,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function z(){return I===null?rt:1}let B=n;function sn(e,n){return t.getContext(e,n)}let cn,ln,V,un,H,U,pn,mn,hn,gn,_n,er,tr,nr,rr,ir,ar,or,sr,cr,lr,ur,dr;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,G,!1),t.addEventListener(`webglcontextrestored`,gr,!1),t.addEventListener(`webglcontextcreationerror`,_r,!1),B===null){let t=`webgl2`;if((B=sn(t,e))===null)throw sn(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}fr()}catch(e){throw t.removeEventListener(`webglcontextlost`,G,!1),t.removeEventListener(`webglcontextrestored`,gr,!1),t.removeEventListener(`webglcontextcreationerror`,_r,!1),L(`WebGLRenderer: `+e.message),e}function fr(){cn=new pa(B),cn.init(),lr=new df(B,cn),ln=new gi(B,cn,e,lr),V=new lf(B,cn),ln.reversedDepthBuffer&&m&&V.buffers.depth.setReversed(!0),ie=B.createFramebuffer(),ae=B.createFramebuffer(),oe=B.createFramebuffer(),un=new ga(B),H=new od,U=new uf(B,cn,V,H,ln,lr,un),pn=new fa(P),mn=new hr(B),ur=new mi(B,mn),hn=new ma(B,mn,un,ur),gn=new eo(B,hn,mn,ur,un),or=new _a(B,ln,U),rr=new _i(H),_n=new ad(P,pn,cn,ln,ur,rr),er=new ep(P,H),tr=new ud,nr=new _d(cn),ar=new pi(P,pn,V,gn,_,s),ir=new cf(P,gn,ln),dr=new tp(B,un,ln,V),sr=new hi(B,cn,un),cr=new ha(B,cn,un),un.programs=_n.programs,P.capabilities=ln,P.extensions=cn,P.properties=H,P.renderLists=tr,P.shadowMap=ir,P.state=V,P.info=un}b!==1009&&(M=new no(b,t.width,t.height,o,r,i));let pr=new hf(P,B);this.xr=pr,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=cn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=cn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(e){e!==void 0&&e!==rt&&(rt=e,this.setSize(et,tt,!1))},this.getSize=function(e){return e.set(et,tt)},this.setSize=function(e,n,r=!0){pr.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(et=e,tt=n,t.width=Math.floor(e*rt),t.height=Math.floor(n*rt),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(et*rt,tt*rt).floor()},this.setDrawingBufferSize=function(e,n,r){et=e,tt=n,rt=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(b===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(st)},this.setViewport=function(e,t,n,r){e.isVector4?st.set(e.x,e.y,e.z,e.w):st.set(e,t,n,r),V.viewport(de.copy(st).multiplyScalar(z()).round())},this.getScissor=function(e){return e.copy(lt)},this.setScissor=function(e,t,n,r){e.isVector4?lt.set(e.x,e.y,e.z,e.w):lt.set(e,t,n,r),V.scissor(pe.copy(lt).multiplyScalar(z()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(e){V.setScissorTest(dt=e)},this.setOpaqueSort=function(e){at=e},this.setTransparentSort=function(e){ot=e},this.getClearColor=function(e){return e.copy(ar.getClearColor())},this.setClearColor=function(){ar.setClearColor(...arguments)},this.getClearAlpha=function(){return ar.getClearAlpha()},this.setClearAlpha=function(){ar.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=x.has(t)}if(e){let e=I.texture.type,t=S.has(e),n=ar.getClearColor(),r=ar.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(w[0]=i,w[1]=a,w[2]=o,w[3]=r,B.clearBufferuiv(B.COLOR,0,w)):(T[0]=i,T[1]=a,T[2]=o,T[3]=r,B.clearBufferiv(B.COLOR,0,T))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,G,!1),t.removeEventListener(`webglcontextrestored`,gr,!1),t.removeEventListener(`webglcontextcreationerror`,_r,!1),M!==null&&M.dispose(),ar.dispose(),tr.dispose(),nr.dispose(),U.dispose(),H.dispose(),pn.dispose(),gn.dispose(),hn.dispose(),ur.dispose(),dr.dispose(),_n.dispose(),pr.dispose(),pr.removeEventListener(`sessionstart`,ri),pr.removeEventListener(`sessionend`,ii),ai.stop()};function G(e){e.preventDefault(),fn(`WebGLRenderer: Context Lost.`),ne=!0}function gr(){fn(`WebGLRenderer: Context Restored.`),ne=!1;let e=un.autoReset,t=ir.enabled,n=ir.autoUpdate,r=ir.needsUpdate,i=ir.type;fr(),un.autoReset=e,ir.enabled=t,ir.autoUpdate=n,ir.needsUpdate=r,ir.type=i}function _r(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ei(e){let t=e.target;t.removeEventListener(`dispose`,ei),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){_n.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_n.releaseShaderCache(e)})(e),H.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nn);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=na(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=hn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ur.setup(i,r,s,n,c);let h,g=sr;if(c!==null&&(h=mn.get(c),(g=cr).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*z()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*z()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(cn.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mn.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ti(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),ht===!0&&rr.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,di(e,t,r),e.side=0,e.needsUpdate=!0,di(e,t,r),e.side=2):di(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),O=nr.get(n),O.init(t),j.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),F!==null&&F.updateLights(O.state.lightsArray),gt=this.localClippingEnabled,(ht=rr.init(this.clippingPlanes,gt))===!0&&rr.setGlobalState(this.clippingPlanes,t),F!==null&&ir.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ti(o,n,t,e),r.add(o)}else ti(i,n,t,e),r.add(i)}}),O=j.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}cn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ni=null;function ri(){ai.stop()}function ii(){ai.start()}let ai=new mr;ai.setAnimationLoop(function(e){ni&&ni(e)}),typeof self<`u`&&ai.setContext(self),this.setAnimationLoop=function(e){ni=e,pr.setAnimationLoop(e),e===null?ai.stop():ai.start()},pr.addEventListener(`sessionstart`,ri),pr.addEventListener(`sessionend`,ii),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;F!==null&&F.renderStart(e,t);let n=pr.enabled===!0&&pr.isPresenting===!0,r=M!==null&&(I===null||n)&&M.begin(P,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pr.enabled===!0&&pr.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(pr.cameraAutoUpdate===!0&&pr.updateCamera(t),t=pr.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,I),O=nr.get(e,j.length),O.init(t),O.state.textureUnits=U.getTextureUnits(),j.push(O),_t.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pt.setFromArrayCamera(t):ft.setFromProjectionMatrix(_t,C,t.reversedDepth),gt=this.localClippingEnabled,ht=rr.init(this.clippingPlanes,gt),D=tr.get(e,te.length),D.init(),te.push(D),this.info.render.frame++,pr.enabled===!0&&pr.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&oi(e,t,-1/0,P.sortObjects)}oi(e,t,0,P.sortObjects),D.finish(),F!==null&&F.updateLights(O.state.lightsArray),P.sortObjects===!0&&D.sort(at,ot),(rn=pr.enabled===!1||pr.isPresenting===!1||pr.hasDepthSensing()===!1)&&ar.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),ht===!0&&rr.beginShadows();let i=O.state.shadowsArray;if(ir.render(i,e,t),ht===!0&&rr.endShadows(),(r&&M.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ci(n,r,e,i[t]);rn&&ar.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];si(D,e,n,n.viewport)}}else r.length>0&&ci(n,r,e,t),rn&&ar.render(e),si(D,e,t)}I!==null&&ce===0&&(U.updateMultisampleRenderTarget(I),U.updateRenderTargetMipmap(I)),r&&M.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),ur.resetDefaultState(),le=-1,ue=null,j.pop(),j.length>0?(O=j[j.length-1],U.setTextureUnits(O.state.textureUnits),ht===!0&&rr.setGlobalState(P.clippingPlanes,O.state.camera)):O=null,te.pop(),D=te.length>0?te[te.length-1]:null,F!==null&&F.renderEnd()};function oi(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pt:ft;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tn.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_t);let i=gn.update(e),a=e.material;a.visible&&D.push(e,i,a,n,tn.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pt:ft;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tn.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tn.copy(e.boundingSphere.center)),tn.applyMatrix4(e.matrixWorld).applyMatrix4(_t)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,tn.z,s,t)}}else a.visible&&D.push(e,i,a,n,tn.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)oi(i[e],t,n,r)}function si(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),ht===!0&&rr.setGlobalState(P.clippingPlanes,n),r&&V.viewport(de.copy(r)),i.length>0&&K(i,t,n),a.length>0&&K(a,t,n),o.length>0&&K(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function ci(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[r.id]===void 0){let e=cn.has(`EXT_color_buffer_half_float`)||cn.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[r.id]=new k(1,1,{generateMipmaps:!0,type:e?nt:h,minFilter:ut,samples:Math.max(4,ln.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let a=O.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(he),(_e=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),rn&&ar.render(n);let u=P.toneMapping;P.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),O.setupLightsView(r),ht===!0&&rr.setGlobalState(P.clippingPlanes,r),K(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),cn.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,li(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,l),P.setClearColor(he,_e),d!==void 0&&(r.viewport=d),P.toneMapping=u}function K(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&li(o,t,n,s,l,c)}}function li(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function ui(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function di(e,t,n){t.isScene!==!0&&(t=nn);let r=H.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=_n.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=_n.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ei),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ta(e,s),d}else s.uniforms=_n.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,P),d=_n.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rr.uniform),ta(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ui(O.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function fi(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=di(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ea(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=fl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ta(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function na(e,t,n,r,i){t.isScene!==!0&&(t=nn),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?P.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ct.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=O.state.lights;if(ht===!0&&(gt===!0||e!==ue)){let t=e===ue&&r.id===le;rr.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==rr.numPlanes||v.numIntersection!==rr.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ui(O.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?fi(r,t,i,s,h):di(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(V.useProgram(S.program)&&(T=w=C=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(B,`projectionMatrix`,e.projectionMatrix),E.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(B,en.setFromMatrixPosition(e.matrixWorld)),ln.logarithmicDepthBuffer&&E.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(B,`sunShadowMap`,y.state.sunShadowMap,U),y.state.directionalShadowMap.length>0&&E.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,U),y.state.spotShadowMap.length>0&&E.setValue(B,`spotShadowMap`,y.state.spotShadowMap,U),y.state.pointShadowMap.length>0&&E.setValue(B,`pointShadowMap`,y.state.pointShadowMap,U)),i.isSkinnedMesh){E.setOptional(B,i,`bindMatrix`),E.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(E.setOptional(B,i,`batchingTexture`),E.setValue(B,`batchingTexture`,i._matricesTexture,U),E.setOptional(B,i,`batchingIdTexture`),E.setValue(B,`batchingIdTexture`,i._indirectTexture,U),E.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&or.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=ip()),w){if(E.setValue(B,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&ra(D,T),a&&r.fog===!0&&er.refreshFogUniforms(D,a),er.refreshMaterialUniforms(D,r,rt,tt,O.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=ee,t=0;for(let n of O.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution,D.probesIntensity.value=e.intensity}fl.upload(B,ea(v),D,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(fl.upload(B,ea(v),D,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(B,`center`,i.center),E.setValue(B,`modelViewMatrix`,i.modelViewMatrix),E.setValue(B,`normalMatrix`,i.normalMatrix),E.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dr.update(n,S),dr.bind(n,S)}}return S}function ra(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,V.viewport(de),V.scissor(pe),V.setScissorTest(me),le=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else de.copy(st).multiplyScalar(rt).round(),pe.copy(lt).multiplyScalar(rt).round(),me=dt;if(n!==0&&(r=ie),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(de),V.scissor(pe),V.setScissorTest(me),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}le=-1};function ia(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ln.textureFormatReadable(e.format),t.__typeReadable=ln.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=ia(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,lr.convert(c),lr.convert(l),a)}finally{V.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=ia(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,lr.convert(u),lr.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await it(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),V.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=lr.convert(t.format),_=lr.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,ae),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){se=0,ce=0,I=null,V.reset(),ur.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return C}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}},op={blackbird:{level:1,where:`Level 1, the fastest jet that ever flew with a crew`,title:`SR-71 Blackbird`,call:`Blackbird`,top:3.2,sheet:[[`Country`,`United States`],[`Maker`,`Lockheed Skunk Works`],[`First flight`,`22 December 1964`],[`Top speed`,`Mach 3.2, 3,530 km/h`],[`Flies at`,`25.9 km`],[`Crew`,`2`]],facts:{cameras:`It never carried a weapon. It took pictures from 25 km up, and was gone before anybody could answer.`,cockpit:`The crew wore pressure suits, like astronauts. At Mach 3 the windows got too hot to touch.`,spike:`The spike moves back as the jet speeds up, to keep the shock wave where it belongs.`,skin:`Almost all titanium, painted black to lose heat. In flight the whole jet grew by about 10 cm.`,burner:`Two J58 engines. A chemical that burns as soon as it meets air lights them, with a green flash.`,fuel:`It leaked on the ground. The panels only fit tightly once the flight had made them hot.`}},darkstar:{level:2,where:`Level 2, a jet from a film`,title:`Darkstar`,call:`Darkstar`,top:10,sheet:[[`Country`,`United States, in the film`],[`Designers`,`Lockheed Skunk Works`],[`First seen`,`Top Gun: Maverick, 2022`],[`Top speed`,`Mach 10, in the film`],[`Engines`,`Turbines and scramjets`],[`In real life`,`A model, it never flew`]],facts:{nose:`Long and sharp, to part the air early. At Mach 10 the air in front of it would be hotter than lava.`,cockpit:`Only a few narrow windows. Glass is the first thing that suffers when it gets hot.`,intake:`Ordinary engines take it to about Mach 3. Then the air goes straight to the scramjets.`,scramjet:`A scramjet has no turning parts. Fuel burns in air that is faster than sound, and here the fire turns blue.`,fins:`They lean outwards, so that a radar beam bounces away instead of back.`}}},sp=[{at:.4,text:`{call}, this is Night Eye. How do you read?`},{at:3.8,text:`Loud and clear.`},{at:5.8,text:`The runway is yours. Clear skies.`}],cp={up:`Runway opening`,one:`Engine one`,two:`Engine two`,burn:`Afterburners`,go:`Go`,home:`Home again`},lp={name:`Sri Lanka`,at:[7.75,80.7]},up=[{id:`himalayas`,at:[28,87],name:`Himalayas`,title:`The Himalayas`,where:`Sunrise`,text:`The highest mountains on Earth. The tops get the light first.`,ink:`#a3301f`},{id:`sahara`,at:[23,10],name:`Sahara`,title:`The Sahara`,where:`Late afternoon`,text:`Almost as large as the United States, and most of it is not even sand.`,ink:`#a8611a`},{id:`aurora`,at:[69,19],name:`Northern Lights`,title:`The Northern Lights`,where:`Polar night`,text:`The sun throws particles at the Earth, and the air lights up where they hit it.`,ink:`#1f7a55`},{id:`tokyo`,at:[35.7,139.7],name:`Tokyo`,title:`Tokyo`,where:`Night`,text:`Look for the orange tower, 333 m high, and the blue one, 634 m.`,ink:`#5a3a8c`},{id:`arctic`,at:[84,-20],name:`Arctic`,title:`The Arctic ice`,where:`Midnight sun`,text:`No land under it, only sea. There is a red icebreaker down there.`,ink:`#1f5f8f`},{id:`space`,at:[2,-28],name:`Edge of space`,title:`The edge of space`,where:`26 km up`,text:`The sky is almost black here, even at noon, and the Earth is round.`,ink:`#27313c`}],dp={where:`Above the clouds`,title:`Where to?`,text:`Pick a place. Drag to look round.`},fp={next:`Next stop:`,low:`Fuel is low. The tanker is waiting for you.`,fuel:{where:`Refuelling`,title:`Get under the boom`,text:`Drag the jet, or use the arrow keys, until the lamp is green. Then hold it there.`},filling:{where:`Refuelling`,title:`Contact`,text:`Hold it steady.`},contact:`Contact. Fuel is flowing.`,full:`Full tanks. Thanks for the drink.`,missile:`Missile launch! Push the throttle!`,chase:{where:`Warning`,title:`Missile behind you`,text:`Push the throttle all the way up.`},safe:{where:`Warning over`,title:`Too slow`,text:{blackbird:`No SR-71 was ever shot down.`,darkstar:`Nothing catches a jet at this speed.`}},away:`It can't keep up. We are clear.`,all:`All six places. Night Eye is impressed.`},pp=new A;function mp(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;pp.copy(t),pp[r]=0,pp.normalize();let l=.5*o/(o+s),u=1-pp.angleTo(e)/c;return Math.sign(pp[n])===1?u*l:s/(o+s)+l+l*(1-u)}var hp=class e extends B{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new A,c=new A,l=new A(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new A,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=mp(m,c,`z`,`y`,i,n),f[a+1]=1-mp(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-mp(m,c,`z`,`y`,i,n),f[a+1]=1-mp(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-mp(m,c,`x`,`z`,i,e),f[a+1]=mp(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-mp(m,c,`x`,`z`,i,e),f[a+1]=1-mp(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-mp(m,c,`x`,`y`,i,e),f[a+1]=1-mp(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=mp(m,c,`x`,`y`,i,e),f[a+1]=1-mp(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},gp=G.lights_fragment_begin.replace(`getPointLightInfo( pointLight, geometryPosition, directLight );`,`$& directLight.color *= smoothstep( 0.0, 0.08, dot( directLight.direction, nonPerturbedNormal ) );`),_p=[`paint`,`wood`,`fabric`,`plaster`,`tiles`,`stone`,`grass`,`leaf`,`gloss`,`metal`],em=`
  varying vec3 vSurface;
  varying vec3 vSpot;
  varying vec3 vFace;
  varying vec3 vInRoom;
  varying vec3 vRoomFace;
  uniform float uCorners;
  float hash3(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float noise3(vec3 p) {
    vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  // Fades fine patterns out in the distance, where they would only shimmer
  float finely(float size) { return 1.0 - smoothstep(0.25, 0.9, size * length(fwidth(vSpot))); }
  bool is(float kind) { return abs(vSurface.x - kind) < 0.5; }
  // x is how light the surface is here, y is how high it stands, z is how rough it is
  vec3 surfaceAt(vec3 p, vec3 face) {
    float seed = vSurface.z;
    // Walls and ground are drawn in several pieces, so their pattern runs on from one to the next
    float soft = noise3(p * 1.7 + (is(3.0) || is(5.0) || is(6.0) ? 0.0 : seed));
    if (is(1.0)) {
      vec3 q = (vSurface.y < 0.5 ? p.yzx : vSurface.y < 1.5 ? p.xzy : p.xyz) + seed * 0.37;
      float streak = noise3(vec3(q.xy * 7.0, q.z * 0.8));
      float grain = noise3(vec3(q.xy * 46.0, q.z * 2.4));
      float ring = sin((q.x + q.y * 0.7) * 17.0 + streak * 8.0 + q.z * 0.7);
      float near = finely(20.0);
      return vec3(0.8 + 0.24 * streak + (0.22 * (grain - 0.5) + 0.05 * ring) * near + 0.12 * (fract(seed * 0.173) - 0.5), grain * 0.004 * near, 0.5 + 0.2 * grain);
    }
    if (is(2.0)) {
      vec3 w = abs(face);
      vec2 t = w.y > w.x && w.y > w.z ? p.xz : w.x > w.z ? p.zy : p.xy;
      float weave = sin(t.x * 95.0) * sin(t.y * 95.0);
      float near = finely(110.0);
      return vec3(0.93 + 0.12 * soft + 0.09 * weave * near + 0.08 * (noise3(p * 19.0) - 0.5), weave * 0.003 * near + 0.008 * noise3(p * 3.0), 0.96);
    }
    if (is(3.0)) return vec3(0.95 + 0.07 * soft + 0.035 * (noise3(p * 9.0) - 0.5), 0.0012 * noise3(p * 16.0) * finely(10.0), 0.93);
    if (is(4.0)) {
      if (abs(face.x) > 0.8 || face.y < -0.2) return vec3(0.9, 0.0, 0.9);
      // The rows run along the ridge, whichever way the roof was turned
      if (abs(face.x) > abs(face.z)) p.xz = vec2(p.z, p.x - 1.6);
      float row = abs(p.z + 1.6) / 0.34;
      float column = p.x / 0.3 + 0.5 * mod(floor(row), 2.0);
      float round_ = sin(fract(column) * 3.14159);
      float lip = fract(row);
      float near = finely(2.2);
      return vec3(mix(0.88, (0.62 + 0.36 * pow(round_, 0.5)) * (0.72 + 0.28 * smoothstep(0.0, 0.22, 1.0 - lip)), near) + 0.22 * (hash3(vec3(floor(column), floor(row), 3.0)) - 0.5) * near + 0.12 * (soft - 0.5), round_ * 0.026 * smoothstep(0.0, 0.14, lip) * (1.0 - smoothstep(0.86, 1.0, lip)) * near, 0.82);
    }
    if (is(5.0)) return vec3(0.86 + 0.2 * soft + 0.22 * (noise3(p * 26.0) - 0.5) * finely(14.0), 0.005 * noise3(p * 12.0) * finely(8.0), 0.95);
    if (is(6.0)) return vec3(0.72 + 0.32 * noise3(p * 2.3) + 0.36 * (noise3(p * vec3(30.0, 6.0, 30.0)) - 0.3) * finely(16.0), 0.0, 1.0);
    if (is(7.0)) return vec3(0.86 + 0.28 * noise3(p * 5.0 + seed), 0.0, 0.62);
    if (is(8.0)) return vec3(0.98 + 0.04 * soft, 0.0, 0.22);
    if (is(9.0)) return vec3(0.95 + 0.1 * noise3(p * vec3(4.0, 60.0, 4.0)) * finely(30.0), 0.0, 0.32);
    return vec3(0.96 + 0.07 * soft, 0.0, 0.62);
  }
`,tm=`
  if (uCorners > 0.5) {
    vec3 open = 1.0 - abs(normalize(vRoomFace));
    vec3 edge = vec3(4.0 - abs(vInRoom.x), min(vInRoom.y, 4.5 - vInRoom.y), vInRoom.z + 4.0);
    vec3 dim = 1.0 - 0.42 * open * exp(-max(edge, 0.0) * 2.1);
    diffuseColor.rgb *= dim.x * dim.y * dim.z;
  }
`;function nm(e,t){return e.onBeforeCompile=e=>{e.uniforms.uInRoom={value:t??new l},e.uniforms.uCorners={value:+!!t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 surface;
uniform mat4 uInRoom;
varying vec3 vSurface;
varying vec3 vSpot;
varying vec3 vFace;
varying vec3 vInRoom;
varying vec3 vRoomFace;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSurface = surface;
vSpot = position;
vFace = normal;
vInRoom = (uInRoom * vec4(position, 1.0)).xyz;
vRoomFace = mat3(uInRoom) * normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${em}`).replace(`#include <color_fragment>`,`#include <color_fragment>
vec3 made = surfaceAt(vSpot, normalize(vFace));
diffuseColor.rgb *= made.x;
${tm}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = made.z;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = is(9.0) ? 0.55 : 0.0;`).replace(`#include <lights_fragment_begin>`,gp).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec3 dx = dFdx(-vViewPosition); vec3 dy = dFdy(-vViewPosition);
          vec3 r1 = cross(dy, normal); vec3 r2 = cross(normal, dx);
          float det = dot(dx, r1);
          // A step between two tiles is no steeper than this, or single dots would sparkle
          vec2 rise = clamp(vec2(dFdx(made.y), dFdy(made.y)), vec2(-0.7 * length(dx), -0.7 * length(dy)), vec2(0.7 * length(dx), 0.7 * length(dy)));
          vec3 slope = sign(det) * (rise.x * r1 + rise.y * r2);
          normal = normalize(max(abs(det), 1e-9) * normal - slope);
        }`)},e.customProgramCacheKey=()=>`finished`,e}function rm(e){let t=e.index?e.toNonIndexed():e,n=t.clone();for(let e of Object.keys(n.attributes)){let t=n.attributes[e],r=e===`normal`?-1:1;for(let e=0;e<t.count;e+=3){let[n,r]=[e+1,e+2],[i,a,o]=[t.getX(n),t.getY(n),t.getZ(n)];t.setXYZ(n,t.getX(r),t.getY(r),t.getZ(r)),t.setXYZ(r,i,a,o)}if(r<0)for(let e=0;e<t.count;e++)t.setXYZ(e,-t.getX(e),-t.getY(e),-t.getZ(e))}return mn([t,n])}var im=matchMedia(`(pointer: coarse)`).matches||Math.min(innerWidth,innerHeight)<600;function am(e){if(e.index)return e;let t=Object.values(e.attributes),n=t[0].count,r=t.reduce((e,t)=>e+t.itemSize,0),i=new Int32Array(n*r),a=0;for(let e of t){let{array:t,itemSize:o}=e;for(let e=0;e<n;e++)for(let n=0;n<o;n++)i[e*r+a+n]=Math.round(t[e*o+n]*4096);a+=o}let o=2**Math.ceil(Math.log2(n*2)),s=new Int32Array(o).fill(-1),c=new Uint32Array(n),l=new Uint32Array(n),u=0;for(let e=0;e<n;e++){let t=0;for(let n=0;n<r;n++)t=Math.imul(t^i[e*r+n],0x9e3779b1)+(t>>>13);let n=(t^t>>>15)&o-1;for(;;){let t=s[n];if(t<0){s[n]=u,l[u]=e,c[e]=u++;break}let a=l[t]*r,d=!0;for(let t=0;d&&t<r;t++)d=i[a+t]===i[e*r+t];if(d){c[e]=t;break}n=n+1&o-1}}let d=new ft;for(let[t,n]of Object.entries(e.attributes)){let e=new Float32Array(u*n.itemSize);for(let t=0;t<u;t++)for(let r=0;r<n.itemSize;r++)e[t*n.itemSize+r]=n.array[l[t]*n.itemSize+r];d.setAttribute(t,new _n(e,n.itemSize))}return d.setIndex(new _n(u<65536?new Uint16Array(c):c,1))}var om=.62,sm=[],cm=new sn,lm=im?34:62;function um(e){for(let t of sm){if(!t.mesh.parent?.parent)continue;t.mesh.geometry.boundingSphere||t.mesh.geometry.computeBoundingSphere(),cm.copy(t.mesh.geometry.boundingSphere).applyMatrix4(t.mesh.matrixWorld);let n=cm.center.distanceTo(e)-cm.radius,r=t.mesh.geometry.drawRange.count===t.large,i=n>lm+(r?-4:4);i!==r&&t.mesh.geometry.setDrawRange(0,i?t.large:1/0)}}function dm(e){let t=new Set;e.traverse(e=>t.add(e));for(let e=sm.length-1;e>=0;e--)t.has(sm[e].mesh)&&sm.splice(e,1)}var fm=class{finish;body=[];glass=[];height=0;roofing=.62;frame=new l;made=null;dice=7;constructor(e){this.finish=e}random(){return this.dice=this.dice*16807%0x7fffffff,this.dice/0x7fffffff}of(e=null){return this.made=e,this}at(e,t,n,r,i){let a=this.frame.clone();return this.frame.multiply(new l().makeRotationY(F.degToRad(r)).setPosition(e,t,n)),i(this),this.frame.copy(a),this}add(e,t,n,r,i,a=!1){let o=e.index?e.toNonIndexed():e;o.deleteAttribute(`uv`),o.translate(t,n,r),this.finish&&!a&&this.describe(o,i),o.applyMatrix4(this.frame);let s=o.attributes.position.count;return o.attributes.color||this.paint(o,s,i),(a?this.glass:this.body).push(o),o.computeBoundingBox(),this.height=Math.max(this.height,o.boundingBox.max.y),this}describe(e,t){e.computeBoundingBox();let n=e.boundingBox.getSize(new A),r=n.x>=n.y&&n.x>=n.z?0:n.y>=n.z?1:2,i=_p.indexOf(this.made??this.finish.colours[t]??`paint`),a=Math.floor(this.random()*90),o=e.attributes.position.count,s=new Float32Array(o*3);for(let e=0;e<o;e++)s.set([i,r,a],e*3);e.setAttribute(`surface`,new _n(s,3))}paint(e,t,n){let{r,g:i,b:a}=typeof n==`number`?new W().setRGB(n,n,n,ue):new W(n),o=new Float32Array(t*3);for(let e=0;e<t;e++)o.set([r,i,a],e*3);e.setAttribute(`color`,new _n(o,3))}block(e,t,n){let r=Math.min(e,t,n),i=Math.min(this.finish?.bevel??0,r*.3);return i<.012||im&&r<1||r<(this.finish?.plain??0)||Math.max(e,t,n)>4.3&&r<.2?new B(e,t,n):new hp(e,t,n,1,i)}mesh(e,t,n,r,i,a=!1){return this.add(e,t,n,r,i,a)}loft(e,t,n=!0,r=!0,i=!1){let a=e[0].length,o=[],s=(e,t,n)=>{o.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2])};for(let t=0;t<e.length-1;t++){let n=e[t],r=e[t+1];for(let e=0;e<a;e++){let t=(e+1)%a;s(n[e],r[e],r[t]),s(n[e],r[t],n[t])}}let c=(e,t)=>{let n=[e.reduce((e,t)=>e+t[0],0)/a,e.reduce((e,t)=>e+t[1],0)/a,e.reduce((e,t)=>e+t[2],0)/a];for(let r=0;r<a;r++){let i=(r+1)%a;t?s(n,e[i],e[r]):s(n,e[r],e[i])}};n&&c(e[0],!0),r&&c(e[e.length-1],!1);let l=new ft;l.setAttribute(`position`,new pe(o,3));let u=V(l,1e-4);return u.computeVertexNormals(),l.dispose(),this.add(u,0,0,0,t,i)}scaled(e,t){let n=this.frame.clone();return this.frame.scale(new A(e,e,e)),t(this),this.frame.copy(n),this}box(e,t,n,r=0,i=0,a=0,o=.8){return this.add(this.block(e,t,n),r,i+t/2,a,o)}tilted(e,t,n,r,i,a,o,s){return this.add(this.block(e,t,n).rotateX(o),r,i,a,s)}cylinder(e,t,n,r=0,i=0,a=0,o=.8,s=24){return this.add(new _(e,t,n,s),r,i+n/2,a,o)}dome(e,t=0,n=0,r=0,i=.8){return this.add(new er(e,24,10,0,Math.PI*2,0,Math.PI/2),t,n,r,i)}ball(e,t=0,n=0,r=0,i=.8){return this.add(new er(e,14,10),t,n,r,i)}globe(e,t,n,r,i){return this.add(new er(e,24,18),t,n,r,i)}roof(e,t,n,r=0,i=0,a=0,o=this.roofing){let s=new _(1,1,1,3,1);s.rotateZ(Math.PI/2).rotateX(-Math.PI/2),s.computeBoundingBox();let c=s.boundingBox.getSize(new A);s.translate(0,-s.boundingBox.min.y,0).scale(e/c.x,t/c.y,n/c.z);let l=s.toNonIndexed();return l.computeVertexNormals(),this.add(l,r,i,a,o)}soft(e,t,n,r,i,a,o,s=.45){return this.add(new hp(e,t,n,3,Math.min(e,t,n)*s),r,i+t/2,a,o)}pillow(e,t,n,r,i,a,o,s=0,c=.5){let l=new er(1,20,14);l.deleteAttribute(`uv`),l.deleteAttribute(`normal`);let u=l.attributes.position,d=(e,t)=>Math.sign(e)*Math.abs(e)**t,f=t<=n&&t<=e?1:n<=e?2:0;for(let r=0;r<u.count;r++){let i=[u.getX(r),u.getY(r),u.getZ(r)].map((e,t)=>d(e,t===f?.9:c));u.setXYZ(r,i[0]*e/2,i[1]*t/2,i[2]*n/2)}let p=V(l,1e-4);return p.computeVertexNormals(),this.add(p.rotateX(s),r,i,a,o)}turned(e,t,n,r,i,a=22){return this.add(new tr(e.map(([e,t])=>new tn(e,t)),a),t,n,r,i)}rod(e,t,n,r,i=n,a=10){let[o,s]=[new A(...e),new A(...t)],c=new _(i,n,o.distanceTo(s),a);c.applyQuaternion(new hn().setFromUnitVectors(new A(0,1,0),s.clone().sub(o).normalize()));let l=o.add(s).multiplyScalar(.5);return this.add(c,l.x,l.y,l.z,r)}tube(e,t,n,r=e.length*5){return this.add(new sr(new ht(e.map(e=>new A(...e))),r,t,7),0,0,0,n)}hanging(e,t,n,r,i,a,o=4,s=.05){let c=new at(e,t,Math.max(10,o*8),8),l=c.attributes.position;for(let n=0;n<l.count;n++){let[r,i]=[l.getX(n)/e+.5,.5-l.getY(n)/t];l.setXYZ(n,l.getX(n)*(1-.06*Math.sin(i*Math.PI)),l.getY(n)+.015*Math.sin(r*9)*i,Math.sin(r*o*Math.PI*2+i*.7)*s*(.55+.45*i)+Math.sin(r*5+i*4)*s*.4*i)}return c.computeVertexNormals(),this.add(rm(c),n,r-t/2,i,a)}draped(e,t,n,r,i,a,o,s=.03,c=!0){let[l,u]=[30,30],d=t+n*(c?2:1),f=new at(1,1,l,u).rotateX(-Math.PI/2),p=f.attributes.position;for(let r=0;r<p.count;r++){let i=p.getX(r)*(e+n*2),a=p.getZ(r)*d+(c?0:n/2),o=[Math.max(0,Math.abs(i)-e/2),Math.max(0,a>0?a-t/2:c?-a-t/2:0)],l=Math.max(...o),u=Math.sin(i*2.1+a*1.3)*.5+Math.sin(i*4.7-a*3.1+1)*.3+Math.sin(a*6.3+i*1.7)*.2,f=l>0?.03+Math.min(1,l*3)*.035*(1+Math.sin((o[0]>o[1]?a:i)*9)):0;p.setXYZ(r,F.clamp(i,-e/2,e/2)+(o[0]?Math.sign(i)*f:0),.015+(l?-l:s*(.6+u)),F.clamp(a,-t/2,t/2)+(o[1]?Math.sign(a)*f:0))}return f.computeVertexNormals(),this.add(rm(f),r,i,a,o)}sling(e,t,n,r){let i=new ht(e.map(([e,t])=>new A(0,t,e))),a=new at(1,1,1,24),o=a.attributes.position;for(let e=0;e<o.count;e++){let n=i.getPoint(.5-o.getY(e));o.setXYZ(e,o.getX(e)*t,n.y,n.z)}return a.computeVertexNormals(),this.add(rm(a),n,0,0,r)}board(e,t,n,r){let i=new me(new en(e.map(([e,t])=>new tn(e,t))),{depth:t,bevelEnabled:!1});return this.add(i.rotateY(-Math.PI/2),n+t/2,0,0,r)}bush(e,t,n,r,i,a=110,o,s=1,c=2){let l=this.made;this.made=`leaf`;let u=typeof i==`number`?new W().setRGB(i,i,i,ue):new W(i),d=o?new W(o):u,f=new oe(e*.78,c),p=f.attributes.position,m=new A;for(let n=0;n<p.count;n++)m.fromBufferAttribute(p,n),m.multiplyScalar(1+.16*Math.sin(m.x/e*5+t*3)*Math.cos(m.z/e*4+r)+.08*Math.sin(m.y/e*7)),p.setXYZ(n,m.x,m.y*s,m.z);f.computeVertexNormals(),this.add(f,t,n,r,`#${u.clone().multiplyScalar(.62).getHexString()}`);let h=[],g=[],_=[],[v,y,b,x]=[new A,new A,new A,new W];for(let t=0;t<a;t++){let n=1-2*(t+.5)/a,r=t*2.39996+this.random()*.5,i=Math.sqrt(1-n*n);v.set(Math.cos(r)*i,n,Math.sin(r)*i);let c=!!o&&this.random()<.55,l=e*(c?2:3)*Math.max(.055,Math.min(.12,1/Math.sqrt(a)))*(.7+this.random()*.6);b.set(this.random()-.5,this.random()*.7-.45,this.random()-.5).multiplyScalar(1.5).add(v).normalize(),y.crossVectors(b,v).normalize().multiplyScalar(l*(c?.55:.34)),y.lengthSq()<1e-8&&y.set(l*.3,0,0);let f=v.clone().multiplyScalar(e*(.72+this.random()*.2)),p=f.clone().addScaledVector(b,l*1.5),m=f.clone().addScaledVector(b,l*.65).addScaledVector(v,l*.12),[S,C]=[m.clone().add(y),m.clone().sub(y)];x.copy(c?d:u).multiplyScalar(.78+this.random()*.5);for(let e of[f,S,p,f,p,C,f,p,S,f,C,p])h.push(e.x,e.y*s,e.z),g.push(v.x,v.y*.8+.25,v.z),_.push(x.r,x.g,x.b)}let S=new ft;return S.setAttribute(`position`,new pe(h,3)),S.setAttribute(`normal`,new pe(g,3)),S.setAttribute(`color`,new pe(_,3)),this.add(S,t,n,r,i),this.made=l,this}fronds(e,t,n,r,i,a,o,s=1){for(let c=0;c<e;c++){let e=c*2.39996,l=.35+.65*(c*.618%1),u=t*(.75+this.random()*.35),d=new at(1,1,2,7),f=d.attributes.position;for(let e=0;e<f.count;e++){let t=f.getY(e)+.5,r=Math.sin(Math.min(1,t*.92+.08)*Math.PI)**.7*n,i=Math.abs(f.getX(e))*r*.5;f.setXYZ(e,f.getX(e)*r,u*s*(t*1.15-t*t*l*.95)+i,u*l*t*.95)}d.computeVertexNormals(),this.add(rm(d).rotateY(e),r,i,a,o)}return this}footprints(){return this.body.map(e=>e.boundingBox).filter(e=>e.min.y<.32&&e.max.y-e.min.y>.12&&e.max.x-e.min.x<6&&e.max.z-e.min.z<6)}leaf(e,t,n=.66){let r=new B(.42,.07,1.7).translate(0,0,.8).rotateX(.42).rotateY(e);return this.add(r,0,t,0,n)}window(e,t,n,r,i,a=`front`){let o=a===`front`?new B(e,t,.12):new B(.12,t,e);return this.add(o,n,r+t/2,i,1,!0)}windows(e,t,n,r,i=1,a=0,o=2.2){for(let s=0;s<t;s++)for(let t=0;t<e;t++){let c=n/e;this.window(c*.55,1.1,a-n/2+c*(t+.5),i+s*o,r)}return this}build(e,t){let n=new rt,r=new A,i=new Set(this.body.filter(e=>e.boundingBox.getSize(r).length()<om));this.body=[...this.body.filter(e=>!i.has(e)),...i];let a=this.body.reduce((e,t)=>e+(i.has(t)?0:t.attributes.position.count),0);for(let[r,o]of[[this.body,e],[this.glass,t]]){if(!r.length)continue;let t=new nn(am(mn(r)),o);t.castShadow=o===e,t.receiveShadow=!0,r===this.body&&i.size>20&&sm.push({mesh:t,large:a}),n.add(t),r.forEach(e=>e.dispose())}return n}},pm=`/films/`,mm=[{id:`making-of-this-city`,title:`The making of this city`,line:`From grey boxes to a place you can walk through`,project:`city`,file:`making-of-this-city.mp4`,long:48,credits:[[`A city by`,`Sahan Pramuditha`],[`Drawn live with`,`Three.js`],[`Written in`,`TypeScript`],[`Pages by`,`Astro`],[`Kept online by`,`Cloudflare`],[`Built together with`,`Claude`],[`Filmed in`,`the city itself`]]},{id:`istore-erp`,title:`iStore ERP`,line:`A whole phone shop in one app`,project:`istore`,credits:[[`A shop system by`,`Sahan Pramuditha`],[`Server`,`FastAPI`],[`Screens`,`React and Electron`],[`Memory`,`PostgreSQL`]]},{id:`studyos`,title:`StudyOS`,line:`Courses, deadlines and notes in one place`,project:`studyos`,credits:[[`A workspace by`,`Sahan Pramuditha`],[`Screens`,`React`],[`Written in`,`TypeScript`],[`Memory`,`Firebase`],[`Study assistant`,`Orion`]]},{id:`pynetscope`,title:`pyNetScope`,line:`What the network calls in your app are doing`,project:`pynetscope`,credits:[[`A library by`,`Sahan Pramuditha`],[`Written in`,`Python`]]}],hm=`/api/films?3`,gm={from:`hand`,now:[{title:`Avengers: Doomsday`},{title:`Dune: Part Three`},{title:`Jumanji: Open World`},{title:`King`}],soon:[{title:`The Beekeeper 2`,date:`2027-01-15`},{title:`Ice Age: Boiling Point`,date:`2027-02-05`},{title:`Sonic the Hedgehog 4`,date:`2027-03-19`},{title:`Godzilla x Kong: Supernova`,date:`2027-03-26`}]},_m={C:[48,60,64,67],F:[41,60,65,69],G:[43,59,62,67],D:[50,60,66,69],A:[45,60,64,69],E:[52,59,64,68]};function eh(e,{eighth:t,each:n,beat:r=2,chorus:i=0}){let a=[],o=e=>a[e]??={at:e,notes:[],shake:0},s=0,c=0;return e.forEach(({line:e,chords:t,shake:a},l)=>{l===i&&(c=s);let u=s;for(let[t,n]of e)t&&o(u).notes.push([t+12,1.5,.05],[t+24,.5,.012]),u+=n;[...t].forEach((e,t)=>{if(e===`-`)return;let[i,...c]=_m[e],l=s+t*n;o(l).notes.push([i+12,1.4,.026]);for(let e=r;e<n;e+=r)if(n%4||e%4==2)for(let t of c)o(l+e).notes.push([t,.7,.011]);else o(l+e).notes.push([i+12,1.4,.017]);if(a)for(let e=0;e<n;e+=r)o(l+e).shake=a*(e?.55:1)}),s=u}),{beats:a.filter(Boolean),length:s,chorus:c,eighth:t}}var th=[[76,2],[76,2],[76,4],[76,2],[76,2],[76,4],[76,2],[79,2],[72,3],[74,1],[76,8],[77,2],[77,2],[77,3],[77,1],[77,2],[76,2],[76,2],[76,1],[76,1]],nh=eh([{line:[[67,2],[76,2],[74,2],[72,2],[67,6],[67,1],[67,1],[67,2],[76,2],[74,2],[72,2],[69,8],[69,2],[77,2],[76,2],[74,2],[71,8],[79,2],[79,2],[77,2],[74,2],[76,8],[67,2],[76,2],[74,2],[72,2],[67,8],[67,2],[76,2],[74,2],[72,2],[69,8],[69,2],[77,2],[76,2],[74,2],[79,2],[79,2],[79,2],[79,2],[81,2],[79,2],[77,2],[74,2],[72,4],[79,4]],chords:`CCCFFGGCCCCFFGGC`,shake:.35},{line:[...th,[76,2],[74,2],[74,2],[76,2],[74,4],[79,4],...th,[79,2],[79,2],[77,2],[74,2],[72,8]],chords:`CCCCFCDGCCCCFCGC`,shake:1}],{eighth:.165,each:8,chorus:1}),rh=[[79,3],[77,1],[76,2],[74,2],[72,2],[74,2],[76,2],[72,2],[74,1],[76,1],[77,1],[74,1],[76,3],[74,1],[72,2],[71,2],[72,4]],ih=eh([{line:rh,chords:`CCCCGCGC`,shake:.7},{line:rh,chords:`CCCCGCGC`,shake:.7},{line:[[74,3],[76,1],[77,2],[74,2],[76,3],[77,1],[79,2],[74,2],[76,1],[78,1],[79,2],[81,1],[83,1],[84,2],[83,2],[81,2],[79,4]],chords:`GGCGCCDG`,shake:.35},{line:[[79,3],[77,1],[76,2],[74,2],[72,2],[74,2],[76,2],[72,2],[81,1],[81,1],[81,1],[81,1],[79,3],[77,1],[76,2],[74,2],[72,4]],chords:`CCCCFCGC`,shake:1}],{eighth:.17,each:4}),ah=[[72,2],[72,1],[74,1],[72,1],[71,1],[69,2],[69,2],[69,2],[74,2],[74,1],[76,1],[74,1],[72,1],[71,2],[67,2],[67,2],[76,2],[76,1],[77,1],[76,1],[74,1],[72,2],[69,2],[67,1],[67,1],[69,2],[74,2],[71,2]],oh=eh([{line:[[0,4],[67,2]],chords:`-`,shake:0},{line:[...ah,[72,4],[67,2]],chords:`CFDGEAGC`,shake:.8},{line:[[72,2],[72,2],[72,2],[71,4],[71,2],[72,2],[71,2],[69,2],[67,4],[74,2],[76,2],[74,2],[72,2],[79,2],[67,2],[67,1],[67,1],[69,2],[74,2],[71,2],[72,4],[67,2]],chords:`CGDGCCGC`,shake:.35},{line:[...ah,[72,6]],chords:`CFDGEAGC`,shake:1}],{eighth:.19,each:6}),sh=eh([{line:[[0,6],[67,2]],chords:`-`,shake:0},{line:[[72,3],[72,1],[72,2],[76,2],[74,3],[72,1],[74,2],[76,2],[72,3],[72,1],[76,2],[79,2],[81,6],[81,2],[79,3],[76,1],[76,2],[72,2],[74,3],[72,1],[74,2],[76,2],[72,3],[69,1],[69,2],[67,2],[72,6],[81,2]],chords:`CGCFCGFC`,shake:0},{line:[[79,3],[76,1],[76,2],[72,2],[74,3],[72,1],[74,2],[81,2],[79,3],[76,1],[76,2],[79,2],[81,6],[84,2],[79,3],[76,1],[76,2],[72,2],[74,3],[72,1],[74,2],[76,2],[72,3],[69,1],[69,2],[67,2],[72,8]],chords:`CGCFCGFC`,shake:0}],{eighth:.27,each:8}),ch=eh([{line:[[67,3],[67,1]],chords:`-`,shake:0},{line:[[69,4],[67,4],[72,4],[71,8],[67,3],[67,1],[69,4],[67,4],[74,4],[72,8],[67,3],[67,1],[79,4],[76,4],[72,4],[71,4],[69,4],[77,3],[77,1],[76,4],[72,4],[74,4],[72,12]],chords:`CGGCCFCC`,shake:0}],{eighth:.135,each:12,beat:4}),lh=[nh,ih,oh],uh=e=>440*2**((e-69)/12);function dh(e){try{localStorage.setItem(`sound`,e?`on`:`off`)}catch{}}var fh=9,ph=class{on=!1;playing=!1;audio=null;air;muffle;near;radio;song;songMuffle;songFrom=0;songNext=0;tune=lh[0];closeness=.7;room=1;high=0;humming=!0;nearby={};round=null;waiting=!1;hiss;dark=!1;where=`out`;timers={};beat=0;nextBeat=0;boil=null;away=!1;motors=null;changed=new Set;engine=null;constructor(){document.addEventListener(`visibilitychange`,()=>{document.hidden?this.audio?.suspend():(this.on||this.playing||this.singing)&&this.audio?.resume()})}ready(){if(this.audio)return void this.audio.resume();let e=this.audio=new AudioContext,t=e.createDynamicsCompressor();t.connect(e.destination),this.air=new GainNode(e,{gain:0}),this.muffle=new BiquadFilterNode(e,{type:`lowpass`,frequency:9e3}),this.air.connect(this.muffle).connect(t),this.near=new GainNode(e,{gain:0}),this.near.connect(t),this.song=new GainNode(e,{gain:0}),this.songMuffle=new BiquadFilterNode(e,{type:`lowpass`,frequency:12e3}),this.song.connect(this.songMuffle).connect(t),this.radio=new GainNode(e,{gain:0}),this.radio.connect(new BiquadFilterNode(e,{type:`highpass`,frequency:170})).connect(new BiquadFilterNode(e,{type:`lowpass`,frequency:2900})).connect(t),this.hiss=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.hiss.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let r=new AudioBufferSourceNode(e,{buffer:this.hiss,loop:!0}),i=new GainNode(e,{gain:.018}),a=new OscillatorNode(e,{frequency:.09});a.connect(new GainNode(e,{gain:.009})).connect(i.gain),r.connect(new BiquadFilterNode(e,{type:`lowpass`,frequency:420})).connect(i).connect(this.air),r.start(),a.start()}turn(e){this.on=e,e&&this.ready(),e&&this.away&&this.humming&&this.hum(),e&&!this.away?this.jingle():clearInterval(this.timers.song),clearInterval(this.timers.air),clearInterval(this.timers.places),e&&(this.timers.places=setInterval(()=>this.audio?.state===`running`&&!this.away&&this.life(),260)),e&&(this.timers.air=setInterval(()=>this.audio?.state===`running`&&(this.dark?this.cricket():Math.random()<.42&&this.bird()),900)),this.level(),this.changed.forEach(e=>e()),!e&&!this.playing&&setTimeout(()=>!this.on&&!this.playing&&!this.singing&&void this.audio?.suspend(),700)}night(e){this.dark=e}place(e,t){this.where=e,this.playing&&!t&&this.play(!1),this.level()}level(){if(!this.audio)return;let e=this.audio.currentTime,t=this.where===`in`;this.air.gain.setTargetAtTime(this.on&&!this.away?(t?.45:1)*(1-this.high):0,e,this.away?.25:.6),this.engine?.gain.gain.setTargetAtTime(this.on&&this.away&&this.humming?1:0,e,.5),this.muffle.frequency.setTargetAtTime(t?1900:9e3,e,.25),this.near.gain.setTargetAtTime(+!!this.on,e,.1);let n=!this.on||this.playing||this.singing||this.waiting||this.away?0:this.room*(this.where===`out`?this.closeness:this.where===`open`?.6:.4);this.song.gain.setTargetAtTime(n,e,n?.7:.2),this.songMuffle.frequency.setTargetAtTime(t?2400:12e3,e,.25),this.radio.gain.setTargetAtTime(this.playing?t?.5:.18:0,e,.2)}note(e,t,n,r,i,a=`sine`,o=t){let s=this.audio,c=new OscillatorNode(s,{type:a,frequency:t}),l=new GainNode(s,{gain:0});c.frequency.setValueAtTime(t,n),o!==t&&c.frequency.exponentialRampToValueAtTime(o,n+r),l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(i,n+Math.min(.012,r/4)),l.gain.exponentialRampToValueAtTime(1e-4,n+r),c.connect(l).connect(e),c.start(n),c.stop(n+r+.02)}puff(e,t,n,r,i,a=`lowpass`){let o=this.audio,s=new AudioBufferSourceNode(o,{buffer:this.hiss}),c=new GainNode(o,{gain:0});c.gain.setValueAtTime(r,t),c.gain.exponentialRampToValueAtTime(1e-4,t+n),s.connect(new BiquadFilterNode(o,{type:a,frequency:i})).connect(c).connect(e),s.start(t,Math.random()),s.stop(t+n)}bird(){let e=this.audio.currentTime+Math.random()*.4,t=2100+Math.random()*1700,n=.012+Math.random()*.02,r=2+Math.floor(Math.random()*4);for(let i=0;i<r;i++)this.note(this.air,t*(1+i%2*.12),e+i*.15,.1,n,`sine`,t*(i%2?.86:1.3))}cricket(){let e=this.audio.currentTime+Math.random()*.15;for(let[t,n,r]of[[4300,.011,0],[4750,.005,.4]])for(let i=0;i<4;i++)this.note(this.air,t,e+r+i*.055,.045,n)}horn(){if(!this.on||!this.audio)return;let e=this.audio.currentTime+.05;for(let[t,n]of[[0,1.5],[2,2.6]])for(let[r,i]of[[116.5,.05],[174.6,.03],[233,.018]])this.note(this.air,r,e+t,n,i,`sawtooth`)}space(e,t=!0){let n=this.away;this.away=e,e?(this.humming=t,this.quieten(),clearInterval(this.timers.song),this.on&&t&&this.hum()):(this.rush(0),n&&this.on&&this.jingle()),this.level()}quieten(){if(!this.singing)return;let{sung:e}=this;this.carol(!1),e?.()}hum(){if(this.engine||!this.audio)return;let e=this.audio,t=new GainNode(e,{gain:0});t.connect(e.destination);let n=new BiquadFilterNode(e,{type:`lowpass`,frequency:260});n.connect(t);for(let[t,r]of[[55,.05],[82.6,.035],[110.4,.02],[164.8,.012]]){let i=new OscillatorNode(e,{type:`triangle`,frequency:t});i.connect(new GainNode(e,{gain:r})).connect(n),i.start()}let r=new GainNode(e,{gain:0}),i=new AudioBufferSourceNode(e,{buffer:this.hiss,loop:!0});i.connect(new BiquadFilterNode(e,{type:`bandpass`,frequency:620,Q:.5})).connect(r).connect(t),i.start(),this.engine={gain:t,wind:r},this.level()}rush(e){this.engine&&this.audio&&this.engine.wind.gain.setTargetAtTime(e*e*.22,this.audio.currentTime,.12)}ping(){if(!this.on||!this.audio)return;let e=this.audio.currentTime+.02;this.note(this.near,880,e,1.6,.06),this.note(this.near,1320,e,1.1,.02)}step(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;this.puff(this.near,e,.09,.16,300+Math.random()*120),this.note(this.near,95+Math.random()*20,e,.08,.06,`sine`,60)}purr(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;for(let t=0;t<90;t++)this.puff(this.near,e+t*.042,.036,.05*Math.sin(t/90*Math.PI)*(Math.floor(t/22)%2?.65:1)+.001,210)}post(){if(!this.on||!this.audio)return;let e=this.audio.currentTime+1.3;this.puff(this.near,e,.16,.12,2600,`bandpass`),this.note(this.near,130,e+.42,.16,.12,`sine`,70)}jingle(e=this.tune,t=0){if(clearInterval(this.timers.song),this.round?.disconnect(),!i())return;let n=this.audio,r=this.round=new GainNode(n);r.connect(this.song),this.tune=e,this.songFrom=n.currentTime+.25-t*e.eighth,this.songNext=e.beats.findIndex(e=>e.at>=t);let a=()=>{if(n.state===`running`)for(;;){let e=this.tune.beats[this.songNext],t=this.songFrom+e.at*this.tune.eighth;if(t>n.currentTime+3)return;if(t>=n.currentTime&&!this.waiting){for(let[n,i,a]of e.notes)this.note(r,uh(n),t,i,a);if(e.shake){for(let n of[3136,3951,5274])this.note(r,n*(.99+Math.random()*.02),t+Math.random()*.012,.15,.0045*e.shake);this.puff(r,t,.05,.011*e.shake,7e3,`highpass`)}}++this.songNext===this.tune.beats.length&&(this.songNext=0,this.songFrom+=this.tune.length*this.tune.eighth+fh,this.tune=lh[(lh.indexOf(this.tune)+1)%lh.length])}};a(),this.timers.song=setInterval(a,300)}hear(e,t,n){if(!this.on||!this.audio)return;let r=this.audio.currentTime;for(let[t,n]of Object.entries(e)){let e=this.nearby[t];if(!e&&n<.02)continue;let i=e??this.open(t);Math.abs(i.level-n)>.01&&i.gain.gain.setTargetAtTime(i.level=n,r,.5)}(Math.abs(t-this.closeness)>.01||Math.abs(n-this.room)>.01)&&(this.closeness=t,this.room=n,this.level())}open(e){let t=this.audio,n=new GainNode(t,{gain:0});n.connect(this.air);let r=(e,r,i,a,o=.7)=>{let s=new AudioBufferSourceNode(t,{buffer:e,loop:!0}),c=new GainNode(t,{gain:a});return s.connect(new BiquadFilterNode(t,{type:r,frequency:i,Q:o})).connect(c).connect(n),s.start(0,Math.random()),c};if(e===`waves`)for(let[e,n,i]of[[520,.1,.105],[1500,.035,.137]]){let a=r(this.hiss,`lowpass`,e,n*.55),o=new OscillatorNode(t,{frequency:i});o.connect(new GainNode(t,{gain:n*.45})).connect(a.gain),o.start()}else if(e===`school`)r(this.hiss,`bandpass`,640,.012,1.1);else if(e===`market`)r(this.hiss,`bandpass`,520,.05,.9);else if(e===`jet`)r(this.hiss,`lowpass`,320,.2),r(this.hiss,`bandpass`,1250,.03,5);else if(e===`train`)r(this.hiss,`lowpass`,150,.4);else if(e===`projector`){let e=t.createBuffer(1,Math.round(t.sampleRate/18),t.sampleRate),n=e.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=(Math.random()*2-1)*(Math.exp(-e/160)+.35*Math.exp(-Math.abs(e-n.length*.45)/120)+.03);r(e,`bandpass`,2300,.16,.8)}return this.nearby[e]={gain:n,level:0}}life(){let e=this.audio.currentTime+.03,t=e=>{let t=this.nearby[e];return t&&t.level>.03?t.gain:null},n=t(`market`);if(n){for(let t=0;t<2;t++)if(Math.random()<.75){let t=120+Math.random()*150,r=e+Math.random()*.2;for(let[e,i]of[[1,.016],[2,.012],[3.1,.009],[5,.004]])this.note(n,t*e,r,.13+Math.random()*.14,i,`triangle`,t*e*(.86+Math.random()*.25))}}n&&Math.random()<.03&&this.note(n,1900,e,.5,.012);let r=t(`train`);if(r&&e>this.nextJoint){this.nextJoint=e+.76;for(let t of[0,.11,.3,.41])this.puff(r,e+t,.07,t===.11||t===.41?.2:.3,420)}let i=t(`harbour`);i&&this.port(i,e);let a=t(`school`);a&&this.yard(a,e);let o=t(`court`);if(o&&e>this.nextBall){this.nextBall=e+5+Math.random()*5;let t=3+Math.floor(Math.random()*3);for(let n=0;n<t;n++)this.note(o,150,e+n*.42,.11,.16,`sine`,78),this.puff(o,e+n*.42,.05,.16,520);Math.random()<.6&&this.puff(o,e+t*.42+.7,.22,.14,2600,`bandpass`)}}nextJoint=0;nextGull=0;nextShip=0;nextChild=0;nextLesson=0;port(e,t){if(t>this.nextGull){this.nextGull=t+2.5+Math.random()*6;let n=1250+Math.random()*450,r=.02+Math.random()*.026,i=2+Math.floor(Math.random()*4);for(let a=0;a<i;a++){let i=t+a*(.34-a*.02);this.voice(e,n*(1-a*.03),n*(.62-a*.02),i,.3-a*.02,r,[1900,3300])}}if(t>this.nextShip){if(this.nextShip)for(let[n,r]of[[98,.05],[147,.03],[196,.016]])this.note(e,n,t,3.2,r,`sawtooth`);this.nextShip=t+(this.nextShip?38+Math.random()*35:9)}}yard(e,t){if(t>this.nextLesson&&(this.nextLesson=t+70+Math.random()*30,this.nextChild=t+3.4,this.ringing(e,t,6)),t<this.nextChild)return;this.nextChild=t+.25+Math.random()*.9;let n=340+Math.random()*230,r=.012+Math.random()*.02,i=Math.random()<.5?[950,2700]:[620,2300],a=Math.random();if(a<.3){let i=4+Math.floor(Math.random()*4);for(let a=0;a<i;a++)this.voice(e,n*(1.25-a*.05),n*(1.05-a*.05),t+a*.13,.1,r,[1e3,2800])}else if(a<.55)this.voice(e,n*1.3,n*1.42,t,.2,r*1.3,i),this.voice(e,n*1.2,n*1.05,t+.24,.42,r*1.3,i);else for(let i=0,a=2+Math.floor(Math.random()*4);i<a;i++)this.voice(e,n*(.9+Math.random()*.3),n*(.85+Math.random()*.3),t+i*.17,.14,r*.8,i%2?[620,2300]:[950,2700])}voice(e,t,n,r,i,a,o){let s=this.audio,c=new OscillatorNode(s,{type:`sawtooth`,frequency:t});c.frequency.setValueAtTime(t,r),c.frequency.linearRampToValueAtTime((t+n)*.54,r+i*.35),c.frequency.linearRampToValueAtTime(n,r+i);let l=new GainNode(s,{gain:0});l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(a,r+i*.2),l.gain.linearRampToValueAtTime(0,r+i),o.forEach((e,t)=>c.connect(new BiquadFilterNode(s,{type:`bandpass`,frequency:e,Q:4})).connect(new GainNode(s,{gain:t?.7:1.6})).connect(l)),l.connect(e),c.start(r),c.stop(r+i+.02)}ringing(e,t,n){for(let r=0;r<n;r++)for(let[n,i,a]of[[1,.05,1.5],[2.02,.035,1.1],[2.74,.03,.7],[4.1,.016,.4],[5.4,.01,.2]])this.note(e,640*n,t+r*.42,a,i)}motor(e,t,n,r=0){(Math.abs(r-this.high)>.02||!r&&this.high)&&(this.high=r,this.level());let{audio:i}=this;if(!i||!this.on)return;if(!this.motors){if(!e&&!n)return;let t=new GainNode(i,{gain:0}),r=new BiquadFilterNode(i,{type:`lowpass`,frequency:1700});r.connect(new BiquadFilterNode(i,{type:`highpass`,frequency:150})).connect(t).connect(this.near);let a=[172,176.5,181,187].map(e=>{let t=new OscillatorNode(i,{type:`sawtooth`,frequency:e});return t.connect(new GainNode(i,{gain:.2})).connect(r),t.start(),t}),o=new GainNode(i,{gain:0});o.connect(this.near);for(let[e,t,n,r]of[[`lowpass`,380,.5,.5],[`bandpass`,1400,.06,4]]){let a=new AudioBufferSourceNode(i,{buffer:this.hiss,loop:!0});a.connect(new BiquadFilterNode(i,{type:e,frequency:t,Q:r})).connect(new GainNode(i,{gain:n})).connect(o),a.start(0,Math.random())}this.motors={drone:t,tones:a,jet:o}}let a=i.currentTime;this.motors.drone.gain.setTargetAtTime(e*.11,a,.12),this.motors.jet.gain.setTargetAtTime(n*.5,a,.2),this.motors.tones.forEach(e=>e.detune.setTargetAtTime(t*500,a,.15))}nextBall=0;tick(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;this.note(this.near,1250,e,.05,.016,`triangle`,900)}key(e){this.on&&this.audio&&this.note(this.near,620+e*46,this.audio.currentTime,.09,.05,`triangle`)}answer(e){if(!this.on||!this.audio)return;let t=this.audio.currentTime;e?[660,880,1320].forEach((e,n)=>this.note(this.near,e,t+n*.09,.3,.05,`triangle`)):[0,.2].forEach(e=>this.note(this.near,118,t+e,.16,.09,`sawtooth`))}hatch(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;for(let t=0;t<9;t++)this.puff(this.near,e+.3+t*.16,.05,.09,1700,`bandpass`);this.note(this.near,92,e+1.6,1.7,.09,`sawtooth`,61),this.puff(this.near,e+3.3,.5,.4,240),this.note(this.near,62,e+3.3,.6,.2,`sine`,40)}rumble(e,t){if(!this.on||!this.audio)return;let n=this.audio,r=n.currentTime,i=new AudioBufferSourceNode(n,{buffer:this.hiss,loop:!0}),a=new BiquadFilterNode(n,{type:`lowpass`,frequency:90+260*t}),o=new GainNode(n,{gain:0});o.gain.setValueAtTime(0,r),o.gain.linearRampToValueAtTime(.5*t,r+e*.3),o.gain.linearRampToValueAtTime(.34*t,r+e*.6),o.gain.linearRampToValueAtTime(0,r+e),i.connect(a).connect(o).connect(this.near),i.start(r,Math.random()),i.stop(r+e+.05)}tock(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;this.note(this.near,880,e,.09,.05,`triangle`,900),this.note(this.near,440,e,.14,.04,`triangle`,700)}whoosh(e){if(!this.on||!this.audio)return;let t=this.audio,n=t.currentTime,r=new AudioBufferSourceNode(t,{buffer:this.hiss,loop:!0}),i=new BiquadFilterNode(t,{type:`bandpass`,frequency:260,Q:.8}),a=new GainNode(t,{gain:0});i.frequency.setValueAtTime(260,n),i.frequency.exponentialRampToValueAtTime(850,n+e*.45),i.frequency.exponentialRampToValueAtTime(240,n+e),a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(.075,n+e*.42),a.gain.linearRampToValueAtTime(0,n+e),r.connect(i).connect(a).connect(this.near),r.start(n,Math.random()),r.stop(n+e+.05)}chime(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;[72,76,79,84,88,91].forEach((t,n)=>this.note(this.near,uh(t+12),e+n*.085,1.1,.03))}dingDong(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;[76,72].forEach((t,n)=>[1,2,3].forEach(r=>this.note(this.near,uh(t)*r,e+n*.55,1.6/r,.045/r**1.6)))}doorBell(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;[0,.16,.36].forEach((t,n)=>[1,2.4,3.9].forEach(r=>this.note(this.near,2090*r*(n%2?1.06:1),e+t,1.1/r,.022/(r*(n+1)))))}counterBell(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;for(let[t,n,r]of[[1,.05,1.9],[2.76,.022,1.1],[5.4,.01,.5]])this.note(this.near,1480*t,e,r,n)}receipt(e){if(!this.on||!this.audio)return;let t=this.audio.currentTime;for(let n=0;n<e*11;n++)this.puff(this.near,t+n/11,.05,.03,2600,`bandpass`)}twinkle(e){if(!this.on||!this.audio)return;let t=[84,88,91,93,96,100,103];this.note(this.near,uh(t[(e*3+(e>>2))%t.length]),this.audio.currentTime+Math.random()*.03,.7,.014)}serenade(){this.waiting=!1,this.on&&this.jingle(lh[2]),this.level()}birthday(){if(!this.on||!this.audio)return()=>{};let e=new GainNode(this.audio,{gain:1.5});e.connect(this.near);let t=this.audio.currentTime+.1;for(let n of ch.beats)for(let[r,i,a]of n.notes)this.note(e,uh(r),t+n.at*ch.eighth,i,a);return()=>e.disconnect()}hush(e){e&&this.quieten(),this.waiting=e,this.level()}chorus(e=!1){this.waiting=!1;let t=e?sh:lh[0];this.on&&this.jingle(t,t.chorus),this.level()}bell(e){if(!this.on||!this.audio||e<.02)return;let t=this.audio.currentTime+Math.random()*.03;for(let n of[2637,3136,3951,5274])this.note(this.near,n*(.99+Math.random()*.02),t+Math.random()*.02,.16+Math.random()*.1,.007*e);this.puff(this.near,t,.05,.014*e,7e3,`highpass`)}hoHoHo(){if(!this.on||!this.audio)return;let e=this.audio.currentTime+.05;for(let[t,n]of[196,175,156].entries())for(let[r,i]of[[1,.1],[2,.05],[3,.03],[4.1,.012]])this.note(this.near,n*r,e+t*.42,.34,i,`triangle`,n*r*.8)}strike(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;for(let[t,n,r]of[[.5,.05,5],[1,.09,4.2],[1.19,.05,3],[1.5,.035,2.4],[2,.04,2],[2.52,.02,1.2],[4.1,.012,.6]])this.note(this.near,233*t,e,r,n)}whistle(){if(!this.on||!this.audio)return;let e=700+Math.random()*500;this.note(this.near,e,this.audio.currentTime,1.1,.008,`sine`,e*2.1)}boom(e){if(!this.on||!this.audio)return;let t=this.audio.currentTime;this.puff(this.near,t,e?1.5:.9,e?.42:.26,e?260:380),this.note(this.near,85,t,.6,e?.2:.12,`sine`,34);for(let e=0;e<14;e++)this.puff(this.near,t+.45+Math.random()*1.1,.03,.018,4200,`highpass`)}gun(e,t){if(!this.on||!this.audio)return;let n=this.audio.currentTime;if(e===`gun`)this.puff(this.near,n,1.3,.5*t,420),this.puff(this.near,n,.12,.3*t,2400),this.note(this.near,74,n,.7,.26*t,`sine`,30);else if(e===`splash`)this.puff(this.near,n,1.4,.16*t,1500),this.puff(this.near,n+.7,1.2,.08*t,2600);else if(e===`hit`)this.puff(this.near,n,.9,.34*t,620),this.note(this.near,120,n,.5,.14*t,`triangle`,40);else if(e===`flare`)this.puff(this.near,n,1.1,.12*t,1900,`bandpass`);else{this.puff(this.near,n,.7,.2*t,700);for(let e=0;e<9;e++)this.puff(this.near,n+.25+Math.random()*1.2,.03,.02*t,4600,`highpass`)}}carol(e,t){if(clearTimeout(this.timers.carol),this.box?.gain.setTargetAtTime(0,this.audio.currentTime,.15),this.box=null,this.singing=e,this.sung=e?t:void 0,this.level(),!e){!this.on&&!this.playing&&setTimeout(()=>!this.on&&!this.playing&&!this.singing&&void this.audio?.suspend(),900);return}this.ready();let n=this.audio,r=this.box=new GainNode(n,{gain:.9});r.connect(n.destination);let i=e=>440*2**((e-69)/12),a=.31,o=[[67,3],[69,1],[67,2],[64,6],[67,3],[69,1],[67,2],[64,6],[74,4],[74,2],[71,6],[72,4],[72,2],[67,6],[69,4],[69,2],[72,3],[71,1],[69,2],[67,3],[69,1],[67,2],[64,6],[69,4],[69,2],[72,3],[71,1],[69,2],[67,3],[69,1],[67,2],[64,6],[74,4],[74,2],[77,3],[74,1],[71,2],[72,6],[76,6],[72,3],[67,1],[64,2],[67,3],[65,1],[62,2],[60,6]],s=[48,55,60,64],[c,l]=[[43,55,59,65],[41,53,57,60]],u=[s,s,s,s,c,c,s,s,l,l,s,s,l,l,s,s,c,c,s,s,s,c,s],d=n.currentTime+.15,f=d;for(let[e,t]of o)this.note(r,i(e+12),d,1.9,.085),this.note(r,i(e+24),d,.7,.022),d+=t*a;u.forEach((e,t)=>[0,1,2,3,2,1].forEach((n,o)=>this.note(r,i(e[n]+12),f+(t*6+o)*a,1.3,o?.02:.034))),this.timers.carol=setTimeout(()=>{this.carol(!1),t?.()},(d-f+1.6)*1e3)}singing=!1;sung;box=null;bubble(e){if(this.boil?.stop(),this.boil=null,!e||!this.on||!this.audio)return;let t=new AudioBufferSourceNode(this.audio,{buffer:this.hiss,loop:!0}),n=new GainNode(this.audio,{gain:0});n.gain.linearRampToValueAtTime(.02,this.audio.currentTime+3),t.connect(new BiquadFilterNode(this.audio,{type:`bandpass`,frequency:1300,Q:.7})).connect(n).connect(this.near),t.start(),this.boil={stop:()=>t.stop()}}play(e){if(this.playing=e,e&&this.ready(),clearInterval(this.timers.radio),this.level(),!e){this.on||setTimeout(()=>!this.on&&!this.playing&&!this.singing&&void this.audio?.suspend(),900);return}this.nextBeat=this.audio.currentTime+.1;let t=()=>{for(this.nextBeat<this.audio.currentTime&&(this.nextBeat=this.audio.currentTime+.05);this.nextBeat<this.audio.currentTime+.5;)this.bar()};t(),this.timers.radio=setInterval(t,180)}bar(){let e=[[50,57,61,66],[47,54,57,62],[43,55,59,66],[45,55,59,64]],t=[74,76,78,81,83,81,78,76],n=e=>440*2**((e-69)/12),{beat:r,nextBeat:i}=this,a=e[Math.floor(r/8)%4],o=r%8;if((o===0||o===5)&&this.note(this.radio,n(a[0]),i,1.1,.2,`triangle`),o===0||o===3)for(let e of a.slice(1))this.note(this.radio,n(e),i+Math.random()*.012,1.6,.075,`triangle`);o%4==2&&this.puff(this.radio,i,.13,.06,1900,`highpass`),(o%2==0?Math.random()<.55:Math.random()<.25)&&this.note(this.radio,n(t[Math.floor(Math.random()*t.length)]),i,.9,.1,`sine`),this.beat++,this.nextBeat+=o%2?.36:.44}},mh=`"Hanken Grotesk Variable", system-ui, sans-serif`,hh={w:512,h:768},gh=()=>Promise.all([`700 40px`,`500 24px`].map(e=>document.fonts.load(`${e} "Hanken Grotesk Variable"`))).catch(()=>null);function _h(e,t,n){let r=[``];for(let i of t.split(` `)){let t=`${r.at(-1)} ${i}`.trim();e.measureText(t).width>n&&r.at(-1)?r.push(i):r[r.length-1]=t}return r}function eg(e,t,n,r,i,a,o=96){let s=o,c=[];for(;s>26&&(e.font=`700 ${s}px ${mh}`,!((c=_h(e,t,i)).length*s*.96<=a&&c.every(t=>e.measureText(t).width<=i)));s-=3);return c.forEach((t,i)=>e.fillText(t,n,r-(c.length-1-i)*s*.96)),r-c.length*s*.96}var tg={city(e,t,n){let r=e.createLinearGradient(0,0,0,n);[[0,`#17264f`],[.45,`#5b3a78`],[.72,`#f0785a`],[1,`#ffc56b`]].forEach(([e,t])=>r.addColorStop(e,t)),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#ffe9b8`,e.beginPath(),e.arc(t*.62,n*.4,84,0,7),e.fill();let i=[`#c4552f`,`#f2c572`,`#2f7f7c`,`#f0e2c4`,`#d8487f`,`#e2685c`];[150,230,120,280,190,330,170,250,140,210].forEach((r,a)=>{let o=t/10*a,s=a<5,c=n*.66-r*.72;e.fillStyle=s?[`#c9ccd2`,`#a9adb6`,`#dcdee2`][a%3]:i[a%6],e.fillRect(o,c,t/10+1,n),e.fillStyle=s?`#8d929c`:`#fff0b8`;for(let t=c+18;t<n*.7;t+=30)for(let n of[10,29])(!s||a%2)&&e.fillRect(o+n,t,11,16);!s&&a%3==0&&(e.fillStyle=`#7c2f2a`,e.beginPath(),e.moveTo(o-4,c),e.lineTo(o+t/20,c-38),e.lineTo(o+t/10+4,c),e.fill())}),e.strokeStyle=`#ffd36b`,e.lineWidth=7,e.beginPath(),e.moveTo(176,n*.62),e.lineTo(176,118),e.moveTo(80,132),e.lineTo(400,132),e.moveTo(176,88),e.lineTo(380,130),e.moveTo(176,88),e.lineTo(90,130),e.stroke(),e.lineWidth=3,e.beginPath(),e.moveTo(338,132),e.lineTo(338,214),e.stroke(),e.fillStyle=`#eceef1`,e.fillRect(306,214,64,54),e.fillStyle=`#b9bdc6`,e.fillRect(306,214,64,12)},istore(e,t,n){e.fillStyle=`#4038a8`,e.fillRect(0,0,t,n),e.fillStyle=`#5a50d2`,e.beginPath(),e.arc(t/2,n*.36,270,0,7),e.fill(),e.fillStyle=`#14123a`,e.beginPath(),e.roundRect(126,62,260,470,36),e.fill(),e.fillStyle=`#fff6e4`,e.beginPath(),e.roundRect(142,84,228,426,20),e.fill();for(let t=0;t<6;t++)e.fillStyle=t%2?`#fff`:`#ff6b57`,e.beginPath(),e.moveTo(126+t*43.3,128),e.lineTo(126+(t+1)*43.3,128),e.lineTo(126+(t+1)*43.3,178),e.arc(126+(t+.5)*43.3,178,21.6,0,Math.PI),e.fill();[240,318,396].forEach((t,n)=>{e.fillStyle=`#b99b6b`,e.fillRect(152,t+44,208,7);for(let r=0;r<5;r++)e.fillStyle=[`#2f7f7c`,`#ffc24a`,`#4038a8`,`#ff6b57`,`#14123a`][(r+n*2)%5],e.beginPath(),e.roundRect(162+r*39,t,25,44,5),e.fill()}),e.fillStyle=`#14123a`;for(let t=0;t<30;t++)e.fillRect(166+t*6.2,462,t%3?2:4,32)},studyos(e,t,n){e.fillStyle=`#0f3f6b`,e.fillRect(0,0,t,n),e.fillStyle=`#ffd97a`,e.beginPath(),e.moveTo(300,150),e.lineTo(40,520),e.lineTo(t+40,520),e.lineTo(372,128),e.fill(),e.fillStyle=`#f7743f`,e.beginPath(),e.moveTo(280,160),e.quadraticCurveTo(318,70,396,118),e.closePath(),e.fill(),e.strokeStyle=`#f7743f`,e.lineWidth=13,e.beginPath(),e.moveTo(362,104),e.lineTo(456,250),e.lineTo(420,505),e.stroke(),[-.24,-.08,.08].forEach((t,n)=>{if(e.save(),e.translate(214,420),e.rotate(t),e.fillStyle=[`#d9e6f2`,`#eef3f8`,`#fff`][n],e.fillRect(-96,-130,192,240),n===2){e.fillStyle=`#3d86b8`;for(let t=0;t<6;t++)e.fillRect(-70,-96+t*30,[140,118,134,90,126,64][t],9);e.strokeStyle=`#f7743f`,e.lineWidth=9,e.beginPath(),e.moveTo(14,78),e.lineTo(34,96),e.lineTo(74,48),e.stroke()}e.restore()}),e.fillStyle=`#0a2c4d`,e.fillRect(0,510,t,n)},pynetscope(e,t,n){e.fillStyle=`#e9efe0`,e.fillRect(0,0,t,n);let r=[[80,110],[230,70],[410,130],[140,250],[300,220],[450,300],[70,400],[240,390],[390,450],[170,520],[480,540]];e.strokeStyle=`#1d4d4f`,e.lineWidth=5;for(let[t,n]of[[0,1],[1,2],[0,3],[1,4],[2,4],[2,5],[3,4],[3,6],[3,7],[4,7],[4,5],[5,8],[7,8],[6,9],[7,9],[8,10],[5,10]])e.beginPath(),e.moveTo(r[t][0],r[t][1]),e.lineTo(r[n][0],r[n][1]),e.stroke();r.forEach(([t,n],r)=>{e.fillStyle=r===7?`#e5432f`:r%3?`#1d4d4f`:`#3aa28b`,e.beginPath(),e.arc(t,n,r===7?40:20+r%3*5,0,7),e.fill()}),e.strokeStyle=`#f0a92e`,e.lineWidth=24,e.beginPath(),e.arc(240,390,104,0,7),e.stroke(),e.lineWidth=34,e.lineCap=`round`,e.beginPath(),e.moveTo(322,472),e.lineTo(402,556),e.stroke()}};function ng(e,t){[e.width,e.height]=[hh.w,hh.h];let[n,r]=[e.width,e.height],i=e.getContext(`2d`);tg[t.project]?.(i,n,r);let a={city:`#17264f`,istore:`#ff6b57`,studyos:`#ffd97a`,pynetscope:`#1d4d4f`}[t.project]??`#17264f`,o=t.project===`studyos`?`#0a2c4d`:t.project===`istore`?`#14123a`:`#fff6e4`,s=r*.7;i.fillStyle=a,i.fillRect(0,s,n,r-s),i.fillStyle=o,i.textBaseline=`alphabetic`,eg(i,t.title,34,r-84,n-68,r-s-110,88),i.font=`500 25px ${mh}`,i.fillText(t.file?`A film by Sahan Pramuditha`:`Coming soon`,36,r-34)}var rg=[[`#a81e2d`,`#ffcf5c`,`#fff4dc`],[`#e2913a`,`#5a1f33`,`#2b0f1c`],[`#0f6d5f`,`#f3d35b`,`#f7f8e6`],[`#23366f`,`#f26a4b`,`#f3f0ff`],[`#f0c63c`,`#1f3f77`,`#13233f`],[`#7f2a6b`,`#59c9c0`,`#fff0f8`],[`#1b87b0`,`#f7e3a0`,`#fbfdf4`],[`#d9502e`,`#2a2350`,`#fff3df`]];function ig(e,t,n){[e.width,e.height]=[hh.w,hh.h];let[r,i]=[e.width,e.height],a=e.getContext(`2d`),[o,s,c]=rg[n%rg.length];a.fillStyle=o,a.fillRect(0,0,r,i),a.fillStyle=a.strokeStyle=s;let l=n%4;if(l===0)for(let e=0;e<14;e++)a.beginPath(),a.moveTo(r/2,250),a.arc(r/2,250,700,e/14*6.283,(e+.5)/14*6.283),a.globalAlpha=.5,a.fill(),a.globalAlpha=1;else if(l===1)for(let e=0;e<6;e++)a.beginPath(),a.moveTo(-10,210+e*58),a.bezierCurveTo(160,100+e*64,330,330+e*46,r+10,180+e*62),a.lineWidth=26-e*3,a.stroke();else if(l===2)for(let e=5;e>0;e--)a.beginPath(),a.arc(r*.5,268,e*46,0,7),a.fillStyle=e%2?s:o,a.fill();else for(let e=0;e<7;e++)a.beginPath(),a.moveTo(e*92-60,470),a.lineTo(e*92+10,150+e*97%170),a.lineTo(e*92+80,470),a.fill();a.fillStyle=o,a.fillRect(0,456,r,i),a.fillStyle=c,a.textBaseline=`alphabetic`,eg(a,t.title,32,i-88,r-64,212,104),a.font=`500 28px ${mh}`,a.fillText(t.date?ag(t.date):`In cinemas`,34,i-36)}var ag=(e,t=`long`)=>new Date(`${e}T00:00:00Z`).toLocaleDateString(`en-GB`,{day:`numeric`,month:t,year:`numeric`,timeZone:`UTC`});function og(e,t,n,r=()=>{}){let i=document.createElement(`canvas`);[i.width,i.height]=[e,t];let a=new cn(i);return a.colorSpace=mt,a.anisotropy=8,gh().then(()=>{n(i),a.needsUpdate=!0,r()}),a}var sg={words:`A light sea breeze`,clouds:.3,rain:0,wind:14,from:45},cg=[[0,`Clear sky`],[1,`Mostly clear`],[2,`Some clouds`],[3,`Cloudy`],[48,`Misty`],[57,`Drizzle`],[61,`Light rain`],[63,`Rain`],[67,`Heavy rain`],[80,`Showers`],[82,`Heavy showers`],[99,`Thunderstorm`]],lg=e=>[`north`,`north-east`,`east`,`south-east`,`south`,`south-west`,`west`,`north-west`][Math.round(e/45)%8],ug=null;function dg(){return ug??=(async()=>{try{let e=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=7.87&longitude=80.77&current=temperature_2m,weather_code,cloud_cover,precipitation,wind_speed_10m,wind_direction_10m`,{signal:AbortSignal.timeout(6e3),credentials:`omit`,referrerPolicy:`no-referrer`});if(!e.ok)return sg;let{current:t}=await e.json(),n=[t.temperature_2m,t.weather_code,t.cloud_cover,t.precipitation,t.wind_speed_10m,t.wind_direction_10m];if(n.some(e=>!Number.isFinite(e)))return sg;let[r,i,a,o,s,c]=n,l=i>=51?F.clamp(.25+o/5,.25,1):0;return{warm:r,words:cg.find(([e])=>i<=e)?.[1]??`Changeable`,clouds:a/100,rain:l,wind:s,from:c}}catch{return sg}})()}var fg=class{dry;group=new rt;now=sg;clouds=[];rain;gone=0;last=0;cover=0;wet=0;constructor(e){this.dry=e;let t=pg();for(let e=0;e<9;e++){let n=new H(new ln({map:t,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),r=e*.618%1,i=26+r*22;n.scale.set(i,i*.46,1),this.clouds.push({sprite:n,own:r,size:i,x:-110+e*97%240,z:-95+e*53%190,y:44+r*12}),this.group.add(n)}let n=1100,r=new Float32Array(n*6),i=new Float32Array(n*2);for(let e=0;e<n;e++){let t=[Math.random(),Math.random(),Math.random()];r.set([...t,...t],e*6),i[e*2+1]=1}let a=new ft;a.setAttribute(`position`,new _n(r,3)),a.setAttribute(`end`,new _n(i,1)),this.rain=new rr(a,new pn({uniforms:{uTime:{value:0},uMiddle:{value:new A},uLean:{value:new tn},uWet:{value:0},uNight:{value:0}},vertexShader:`
        attribute float end; uniform float uTime; uniform vec3 uMiddle; uniform vec2 uLean; varying float vFade;
        void main() {
          vec3 box = vec3(90.0, 46.0, 90.0);
          vec3 p = position;
          p.y = fract(p.y - uTime * (0.75 + 0.35 * position.x));
          p = (p - vec3(0.5, 0.0, 0.5)) * box;
          p.y += end * 1.5;
          p.xz -= uLean * p.y;
          vFade = 1.0 - end * 0.9;
          gl_Position = projectionMatrix * viewMatrix * vec4(p + uMiddle, 1.0);
        }`,fragmentShader:`uniform float uWet, uNight; varying float vFade; void main() { gl_FragColor = vec4(mix(vec3(0.82, 0.88, 0.94), vec3(0.55, 0.66, 0.85), uNight), vFade * uWet * 0.42); }`,transparent:!0,depthWrite:!1})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.group.add(this.rain)}get blows(){return F.degToRad(-(this.now.from+90))}move(e,t,n,r,i){let a=F.clamp(e-this.last,0,.1);this.last=e;let o=1-Math.exp(-a*.5);this.cover+=(this.now.clouds-this.cover)*o,this.wet+=((this.dry?0:this.now.rain)-this.wet)*o,this.gone+=a*(.5+this.now.wind*.05);let[s,c]=[Math.cos(this.blows),-Math.sin(this.blows)],l=e=>((e+150)%300+300)%300-150;this.clouds.forEach(({sprite:e,own:a,x:o,y:u,z:d},f)=>{e.position.set(l(o+s*this.gone),u,l(d+c*this.gone));let p=Math.max(Math.abs(e.position.x),Math.abs(e.position.z)),m=F.smoothstep(e.position.distanceTo(t),45,95),h=1-F.smoothstep(Math.hypot(e.position.x-n.x,e.position.z-n.z),34,70),g=F.smoothstep(this.cover*1.15,f/9-.05,f/9+.12)*m*i*(1-.8*h)*(1-F.smoothstep(p,105,145))*(.5+.2*a)*(1-.55*r);e.visible=g>.01,e.material.opacity=g;let _=1-.32*this.wet;e.material.color.setRGB(_*(1-.62*r),_*(1-.56*r),_*(1-.4*r))});let{uniforms:u}=this.rain.material;this.rain.visible=this.wet*i>.02,u.uTime.value=e%1e3,u.uMiddle.value.set(n.x,0,n.z),u.uLean.value.set(s,c).multiplyScalar(this.now.wind*.006),u.uWet.value=Math.min(1,.4+this.wet)*Math.min(1,this.wet*4)*i,u.uNight.value=r}};function pg(){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`);for(let e=0;e<46;e++){let[n,r]=[e*.618%1,e*.755%1],i=34+n*188,a=1-((i-128)/104)**2,o=14+a*20+r*8,s=92-r*a*46,c=t.createRadialGradient(i,s-o*.2,0,i,s,o),l=Math.round(246-s/128*26);c.addColorStop(0,`rgba(${l},${l+2},${l+6},0.5)`),c.addColorStop(1,`rgba(${l},${l+2},${l+6},0)`),t.fillStyle=c,t.fillRect(0,0,256,128)}let n=new cn(e);return n.colorSpace=mt,n}var mg=`SahanPramuditha-Dev`,hg=(e,t=`See the code`)=>({label:t,href:`https://github.com/${mg}/${e}`}),gg=[{id:`istore`,tint:`#8f86ff`,name:`iStore ERP`,kind:`apps`,repos:[`I-Store-Website`,`I-Store-Customer-Portal`],short:`Runs a phone shop, from the till to the repair bench`,text:`Billing, stock, repairs, returns and warranties for a mobile phone shop, in one Windows app. Customers get their own portal to look up what they bought.`,made:`FastAPI, React, Electron, PostgreSQL`,pictures:[`Sales, stock and credit at a glance`,`Reports for a day, a month or a year`,`Every item in stock, with its price and serial number`,`Returns and refunds`],links:[hg(`I-Store-Website`,`Shop code`),hg(`I-Store-Customer-Portal`,`Customer portal code`)]},{id:`city`,tint:`#f2a65e`,name:`This city`,kind:`3d`,repos:[`Under_Consruction`],short:`The place you are standing in`,text:`My website, as somewhere to walk around. It started as a building site on an under construction page, and I open one place at a time.`,made:`Three.js, TypeScript, Astro`,pictures:[`The city from above, in its early days`,`Home, the first place to open`,`The kitchen, where coffee comes first`,`My room, where you are sitting now`],links:[hg(`Under_Consruction`)]},{id:`internshipos`,tint:`#e9b872`,name:`InternshipOS`,kind:`apps`,repos:[`InternshipOS`],short:`A journal that keeps proof of an internship`,text:`Write down each day, track tasks, hours and goals, and turn it all into weekly and monthly reports. It is still in development.`,made:`React, TypeScript, Firebase`,pictures:[`The front page, with a week taking shape`,`The same page after dark`,`In December, Santa flies past`],links:[hg(`InternshipOS`)]},{id:`oracle`,tint:`#a5bdf0`,name:`Oracle`,kind:`ai`,repos:[`Oracle`,`Oracle-Companion`],short:`A desktop assistant that listens, sees and answers`,text:`An assistant for Windows that can run its AI on the computer itself. It has a voice, camera recognition and maps, and an Android app that pairs with it.`,made:`React, FastAPI, Ollama, Kotlin`,pictures:[`Oracle waiting for a question`,`The Android app, ready to pair with the desktop`],links:[hg(`Oracle`,`Desktop code`),hg(`Oracle-Companion`,`Android code`)]},{id:`sitelens`,tint:`#3fcf9f`,name:`SiteLens`,kind:`security`,repos:[`SiteLens`],short:`Shows what a website gives away about its security`,text:`A browser extension that inspects the site in front of you with 58 documented checks. It shows the evidence for each one, and says so when it cannot tell.`,made:`TypeScript, React, Chromium extension`,pictures:[`What one inspection found`,`Ready for the first website`,`The extension, opened over a website`],links:[hg(`SiteLens`)]},{id:`cipherone`,tint:`#35d08a`,name:`CipherOne`,kind:`security`,repos:[`CipherOne`],short:`Checks suspicious files and links without uploading them`,text:`Look inside a strange attachment, take a scam link apart, or remove the hidden location from a photo. The files stay in your browser.`,made:`Next.js, TypeScript, WebCrypto`,pictures:[`The workbench, ready for a file to check`,`Taking a suspicious link apart`,`Reading what a photo hides`,`Practice cases for learning`],links:[hg(`CipherOne`)]},{id:`nexis`,tint:`#5aa2ff`,name:`Nexis`,kind:`systems`,repos:[`Nexis-Web`,`Nexis-Web-Admin`],short:`Finds out why your internet feels slow`,text:`Measures speed, delay and how a connection behaves under load, then maps mobile coverage. A second app checks the readings people send in.`,made:`React, TypeScript, PostGIS`,pictures:[`The speed dial, ready to start`,`Working out how walls and distance slow the Wi-Fi`,`The control room, where readings are checked`],links:[hg(`Nexis-Web`,`App code`),hg(`Nexis-Web-Admin`,`Control room code`)]},{id:`armageddon`,tint:`#56c5e8`,name:`Armageddon`,kind:`3d`,repos:[`Armageddon`],short:`A naval battle on a real-time ocean`,text:`Fit out a fleet, leave harbour and defend it. The server decides every shot, and the ocean and ships are drawn live in the browser.`,made:`Three.js, React, FastAPI, WebSockets`,pictures:[`The Sentinel by day, with a helicopter ahead`,`The same ship at sunset`],film:`The Sentinel and its helicopter searching the sea at night`,links:[hg(`Armageddon`)]},{id:`studyos`,tint:`#3db4f5`,name:`StudyOS`,kind:`apps`,repos:[`StudyOS`],short:`Courses, deadlines and notes in one place`,text:`A workspace for students, with courses, grades, a planner and an AI study assistant called Orion.`,made:`React, TypeScript, Firebase`,pictures:[`The day at a glance`,`A weekly summary written by the assistant`,`Courses and how far along they are`,`A timer for one task at a time`],links:[{label:`Try it`,href:`https://studyos.sahanpramuditha.me`},hg(`StudyOS`)]},{id:`familytree`,tint:`#3ecb8f`,name:`FamilyTree`,kind:`apps`,repos:[`FamilyTree`],short:`Works out how two people are related`,text:`An interactive family tree for relatives, photos and stories. It hides private details about anyone living.`,made:`React, TypeScript, Firebase`,pictures:[`The front page`,`What the tree can do`],links:[{label:`Try it`,href:`https://familytree.sahan-dev-tech.workers.dev`},hg(`FamilyTree`)]},{id:`scenic`,tint:`#9a7bff`,name:`Scenic`,kind:`apps`,repos:[`Scenic-2.0`,`Scenic`],short:`Remembers what you watch, and helps you pick what is next`,text:`A group project for films, series and anime. It keeps your history, learns your taste and helps you decide.`,made:`TypeScript`,pictures:[`The way in`,`A library waiting for its first film`],links:[hg(`Scenic-2.0`,`Plans for version 2`),hg(`Scenic`,`First version`)]},{id:`pynetscope`,tint:`#7ab0ff`,name:`pyNetScope`,kind:`systems`,repos:[`pyNetScope`],short:`Shows what the network calls in your app are doing`,text:`A Python library that watches web requests and database queries, and points out the slow and strange ones in the terminal.`,made:`Python`,pictures:[`How it fits between an app and its alerts`],links:[hg(`pyNetScope`)]},{id:`syslens`,tint:`#f0a93c`,name:`SysLens`,kind:`systems`,repos:[`Syslens`],short:`Learns how a computer normally behaves`,text:`A Python toolkit that reads processor, memory and disk use, gives the machine a health score and notices when something is off.`,made:`Python`,pictures:[`The dashboard, keeping an eye on a busy computer`],links:[hg(`Syslens`)]}],_g=(e,t)=>`/work/${e}-${t}.webp`,e_=e=>gg.find(t=>t.id===e).pictures.map((t,n)=>_g(e,n+1)),t_=1.3,n_={start:-33,sky:[-33,-29.8],seam:[-31,-29.2],collar:[-29.5,-27.9],sink:[-28.3,-21.7],rise:[-21.5,-15.2],hold:-14.4,arms:[-8.6,-4.6],burn:-3.4,boost:-.35,apart:4.7,alone:7.1,space:9.6,tower:[10,14.6],shut:[14.4,15.8],star:10.6,greeting:12.2},r_=[{h:0,sky:1385020,fog:1385020,sun:0x9db4ea,sunPower:1,fill:8360912,fillPower:1.05},{h:5,sky:2043207,fog:2043207,sun:0x9fb4e0,sunPower:1,fill:8820684,fillPower:1.05},{h:6.5,sky:0xd9b7a0,fog:0xd9b7a0,sun:0xffc793,sunPower:2.4,fill:0xd6cfd0,fillPower:1.3},{h:9,sky:0xc4d6de,fog:0xc4d6de,sun:0xfff3df,sunPower:3.1,fill:0xdfe9ee,fillPower:1.7},{h:15.5,sky:0xc4d6de,fog:0xc4d6de,sun:0xfff3df,sunPower:3.1,fill:0xdfe9ee,fillPower:1.7},{h:17.9,sky:9274516,fog:9274516,sun:0xffc08a,sunPower:2.7,fill:0xaebbd6,fillPower:1.75},{h:18.5,sky:4672095,fog:4672095,sun:0xffa877,sunPower:1.5,fill:9411773,fillPower:1.3},{h:19.2,sky:1779524,fog:1779524,sun:0x9db4ea,sunPower:1,fill:8623568,fillPower:1.05},{h:24,sky:1385020,fog:1385020,sun:0x9db4ea,sunPower:1,fill:8360912,fillPower:1.05}],i_=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Colombo`,hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`});function a_(e=new Date){let t=i_.format(e),[n,r]=t.split(`:`).map(Number);return{text:t,hour:n+r/60}}function o_(e){return e===`live`?a_().hour:{evening:18.05,day:11,night:21.5}[e]}var s_=e=>e>=18.5||e<6;function c_(e){let t=r_.findIndex(t=>t.h>e),n=r_[t===-1?r_.length-1:t],r=r_[Math.max(0,(t===-1?r_.length:t)-1)],i=n.h===r.h?0:(e-r.h)/(n.h-r.h),a=(e,t)=>new W(e).lerp(new W(t),i),o=s_(e),s=F.clamp((e-6)/12.5,0,1),c=o?new A(-40,80,45):new A(Math.cos(s*Math.PI)*90,30+Math.sin(s*Math.PI)*70,48),l=F.smoothstep(e,16.6,18.2),u=1-F.smoothstep(e,5.6,7);return{sky:a(r.sky,n.sky),sun:a(r.sun,n.sun),sunPower:F.lerp(r.sunPower,n.sunPower,i),fill:a(r.fill,n.fill),fillPower:F.lerp(r.fillPower,n.fillPower,i),sunAt:c,glow:Math.max(l,u)}}var l_=[1e6,1e6+1],u_=(e,t=`christmas`)=>t===`new-year`?d_(e):e?{start:-10,tree:[0,3.6],sky:[3.4,8.4],words:24,santa:[27,35],greeting:31.5,home:37,end:42}:{start:-2.5,tree:[0,2.6],sky:[2,6.4],words:12,santa:[14.5,21.5],greeting:19,home:24,end:28.5},d_=e=>e?{start:-10,tree:l_,sky:[1.2,7.2],before:7.4,words:14,santa:l_,greeting:24,dawn:[26,37],home:35,end:41}:{start:-4,tree:l_,sky:[.8,5.6],before:5.8,words:11,santa:l_,greeting:18,dawn:[19.5,28],home:27,end:32},f_={from:new A(3,27,116),to:new A(3,33.5,0),lens:44},p_=-52,m_=5.2;function h_(e,t,n,r){let i=document.createElement(`canvas`),a=i.getContext(`2d`,{willReadFrequently:!0}),o=`700 120px "Hanken Grotesk Variable", sans-serif`;a.font=o,i.width=Math.ceil(Math.max(...e.map(e=>a.measureText(e).width)))+20,i.height=e.length*120*1.08+20,a.font=o,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#fff`,e.forEach((e,t)=>a.fillText(e,i.width/2,(t+.5)*120*1.08+10));let{data:s}=a.getImageData(0,0,i.width,i.height),c=(e,t)=>s[(Math.round(t)*i.width+Math.round(e))*4+3]>120,l=0;for(let e=3;e<s.length;e+=16)s[e]>120&&(l+=4);let u=Math.max(3.2,Math.sqrt(l/r)),d=Math.min(t/i.width,n/i.height),f=[];for(let e=0,t=2;t<i.height-1;t+=u*.87,e++)for(let n=2+e%2*u*.5;n<i.width-1;n+=u)c(n,t)&&f.push([(n-i.width/2)*d,(i.height/2-t)*d]);return{spots:f,gap:u*d,line:120*1.08*d}}function g_({kind:e,before:t,words:n,whole:r,aspect:i,colours:a}){let o=u_(r,e),s=23,c=()=>(s=s*16807%0x7fffffff)/0x7fffffff,l=f_.from.z-p_,u=Math.tan(F.degToRad(f_.lens/2))*l,d=u*i,f=f_.from.x,p=i<.8,m=[],h=[],g=[],_=[],v=[],y=(e,t,n,r,i,a,o,s=0,c=1.1,l=0)=>{m.push(e.x,e.y,e.z),h.push(t.x,t.y,t.z),g.push(n.r,n.g,n.b),_.push(r,i,a,o),v.push(s,c,l)},b=e=>new W().setHex(e,ue),x=[],S=[],C=new A,w=(e,t,n)=>{let r=new A(e.x*.86+f*.14,0,e.z+6);for(let i=0;i<12;i++)y(r,e,n.clone().lerp(new W(1,.8,.5),.6),t,1.35,2.3-i*.14,1,i*.028)},T=(e,t,n,r,i,a,o=1)=>{let s=new A(e,t,p_+(c()-.5)*26),[l,u]=[b(i),b(a)];x.push({at:s,when:n,colour:l}),S.push({rise:n-1.35,burst:n,large:o>1}),w(s,n,l);let d=Math.round((r===`ring`?60:r===`willow`?92:132)*(p?.75:1)),f=(r===`willow`?19:r===`ring`?25:29)*o*(p?.55:1),m=new se(.9+c()*.7,c()*.8,c()*3),h=r===`willow`?7:5;for(let e=0;e<d;e++){if(r===`ring`)C.set(Math.cos(e/d*Math.PI*2),0,Math.sin(e/d*Math.PI*2)).applyEuler(m);else{let t=1-2*(e+.5)/d,n=Math.sqrt(1-t*t);C.set(Math.cos(e*2.39996)*n,t,Math.sin(e*2.39996)*n)}let t=r===`double`&&e%3==0;C.multiplyScalar(f*(t?.48:.92+c()*.14));let i=r===`willow`?3.6+c()*.8:2+c()*.6,a=r===`willow`?b(0xffc56a):t||r===`crackle`&&e%2?u:l;for(let e=0;e<h;e++)y(s,C,a,n,i,(r===`willow`?1.9:2.7)*(p?.8:1)*(1-e*.12),0,e*(r===`willow`?.07:.034),r===`willow`?.85:1.2,r===`crackle`?1:r===`willow`?.45:.1)}};if(e===`new-year`){let e=(e,t,n,r,i,o=1)=>{for(let s of[-1,1])T(f+s*e*d,t,n,r,a[i%a.length],0xfff0c0,o)},t=33+u*.02;for(let n=0;n<5;n++)e(.14+n*.17,t+u*.05*n,o.sky[0]+1.9+n*.36,`crackle`,n,.62);let n=o.words-o.before-3.2;for(let t=0;t<3;t++)e(.78-t*.12,33+u*(.5-.1*t),o.before+3+n*t/3,t%2?`double`:`willow`,t+1,1.1);let r=o.greeting-o.words-1,i=Math.round(r/(p?1.7:1.25));for(let t=0;t<i;t++)e(.62+.24*(t*.618%1),33+u*(.12+.6*(t*.382%1)),o.words+1.2+r*t/i,[`willow`,`ball`,`ring`,`double`][t%4],t,t%4==1?1.15:.95)}else{let e=[`ball`,`ring`,`double`,`willow`,`crackle`],[t,n]=[o.sky[0]+(r?2.4:1.7),o.words-1.4],i=Math.round((n-t)*(p?1.7:2.3));for(let r=0;r<i;r++){let o=r/(i-1),s=t+(n-t)*(1-(1-o)**1.35),l=r*.618%1*2-1;T(f+l*d*.74,33+u*(.3+.42*c())*(1-Math.abs(l)*.22),s,e[(r*2+ +(r%5==0))%e.length],a[r%a.length],a[(r*3+1)%a.length],r%6==5?1.25:1)}}let ee=(e,t,n,r,i,a,o,s)=>{let{spots:l,gap:m}=h_(e,d*2*i,u*a,o),h=e.flatMap((n,i)=>(p?[-.3,.3]:[-.55,-.18,.18,.55]).map((n,a)=>({x:f+n*d*(p?1:.95),y:r+((e.length-1)/2-i)*u*.2,when:t+a*.16+i*.35})));for(let e of h){let t=new A(e.x,e.y,p_);x.push({at:t,when:e.when,colour:b(s[1])}),S.push({rise:e.when-1.35,burst:e.when,large:!0}),w(t,e.when,b(s[1]))}for(let[e,t]of l){let i=new A(f+e,r+t,p_),a=h.reduce((e,t)=>Math.hypot(e.x-i.x,(e.y-i.y)*1.6)<Math.hypot(t.x-i.x,(t.y-i.y)*1.6)?e:t),o=b(c()<.78?s[0]:c()<.6?s[1]:s[2]);y(new A(a.x,a.y,p_),i,o,a.when,n+c()*1.3,Math.min(3,m*2.7),2,c()*.25,1,.55)}},E=p?n.tall:n.wide,D=33.5+u*(p?.42:.44),O=[0xffb83d,0xffe9b0,0xff7a4a];if(e===`new-year`?(ee(t,o.before,o.words-o.before-2.6,D,p?.8:.5,.42,p?800:1100,[0x9fc4ff,0xe8f1ff,7310847]),ee(E,o.words,o.dawn[0]+2-o.words,D,p?.88:.66,.62,p?1200:1900,O)):ee(E,o.words,o.greeting+(r?3.2:2.6)-o.words,D,p?.86:.74,p?.62:.46,p?1100:1700,O),e===`christmas`)for(let[e,t]of(p?[-.6,.6]:[-.86,.86,-.7,.7]).entries())T(f+t*d,33+u*(.16+e%3*.1),o.words+1.8+e*.7,e%2?`willow`:`crackle`,a[e%a.length],0xfff0c0,.8);let k=new ft,te=(e,t,n)=>k.setAttribute(e,new pe(t,n));te(`position`,m,3),te(`way`,h,3),te(`tint`,g,3),te(`life`,_,4),te(`nature`,v,3);let j={uT:{value:-100},uHeight:{value:1}},M=new st(k,new pn({uniforms:j,vertexShader:`
      attribute vec3 way, tint, nature; attribute vec4 life;
      uniform float uT, uHeight; varying vec3 vTint; varying float vCore;
      float chance(float n) { return fract(sin(n * 78.233) * 43758.5453); }
      void main() {
        float own = chance(dot(way, vec3(0.13, 0.71, 0.37)) + position.x);
        vec3 p = position; float shine = 0.0; float size = life.z;
        if (life.w > 1.5) {
          // Out of the burst, into the letter, and down again at the end
          float t = uT - life.x - nature.x;
          float u = clamp(t / 1.25, 0.0, 1.0);
          float there = 1.0 - pow(1.0 - u, 3.0);
          p = mix(position, way, there);
          p.y += sin(there * 3.14159) * 2.2;
          float over = max(0.0, t - life.y);
          p.y -= over * over * 2.6;
          p.x += sin(own * 40.0) * over * 0.9;
          shine = step(0.0, t) * (1.0 - smoothstep(0.0, 1.5, over));
          shine *= 0.72 + 0.28 * sin(uT * (5.0 + own * 6.0) + own * 60.0) + (1.0 - u) * 0.6;
        } else if (life.w > 0.5) {
          float t = uT - (life.x - life.y) - nature.x;
          float u = clamp(t / life.y, 0.0, 1.0);
          p = mix(position, way, 1.0 - pow(1.0 - u, 1.9));
          p.x += sin(u * 18.0 + position.x) * 0.16;
          shine = step(0.0, t) * step(uT, life.x) * (1.0 - nature.x * 2.6) * 0.8;
        } else {
          float t = uT - life.x - nature.x;
          float u = t / life.y;
          float held = max(t, 0.0);
          p += way * (1.0 - exp(-nature.y * held)) / nature.y;
          p.y -= ${(m_/2).toFixed(2)} * held * held * 0.55;
          shine = step(0.0, t) * step(u, 1.0) * (1.0 - smoothstep(0.35, 1.0, u)) * (1.0 - nature.x * 2.2);
          // Small at first, or all sparks together would be one white disc
          size *= 0.3 + 0.7 * smoothstep(0.0, 0.55, t);
          shine *= 0.55 + 0.45 * smoothstep(0.0, 0.3, t);
          float glitter = step(0.45, chance(own * 91.0 + floor(uT * 18.0)));
          shine *= mix(1.0, glitter * 1.7, nature.z * smoothstep(0.25, 0.6, u));
        }
        vec4 at = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * at;
        float px = size * projectionMatrix[1][1] * uHeight * 0.5 / max(-at.z, 1.0);
        gl_PointSize = shine > 0.003 ? clamp(px, 2.0, 40.0) : 0.0;
        if (shine <= 0.003) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        vTint = tint * shine;
        vCore = shine;
      }`,fragmentShader:`
      varying vec3 vTint; varying float vCore;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float soft = max(0.0, 1.0 - d);
        float core = smoothstep(0.4, 0.14, d);
        gl_FragColor = vec4(vTint * (soft * soft * 0.7 + core * 1.05) + core * vCore * 0.16, 1.0);
      }`,blending:2,transparent:!0,depthWrite:!1}));M.frustumCulled=!1,M.renderOrder=8;let N=new tn;return M.onBeforeRender=e=>j.uHeight.value=e.getDrawingBufferSize(N).y,{points:M,bangs:S,set:e=>j.uT.value=e,flash(e,t){t.setRGB(0,0,0);for(let n of x){let r=e-n.when;if(r<0||r>2.4)continue;let i=Math.exp(-r*2.6)*.24;t.r+=n.colour.r*i,t.g+=n.colour.g*i,t.b+=n.colour.b*i}let n=Math.max(t.r,t.g,t.b);return n>.34?t.multiplyScalar(.34/n):t}}}function __(e,t,n,r,i){let a=document.createElement(`canvas`),o=a.getContext(`2d`,{willReadFrequently:!0}),s=`96px ${t}`;o.font=s,a.width=Math.ceil(o.measureText(e).width)+60,a.height=190,o.font=s,o.textBaseline=`middle`,o.fillText(e,30,95);let[c,l]=[a.width,a.height],{data:u}=o.getImageData(0,0,c,l),d=new Uint8Array(c*l),[f,p,m,h,g]=[c,0,l,0,0];for(let e=1;e<l-1;e++)for(let t=1;t<c-1;t++)u[(e*c+t)*4+3]>120&&(d[e*c+t]=1,g++,f=Math.min(f,t),p=Math.max(p,t),m=Math.min(m,e),h=Math.max(h,e));let _=Math.min(n/Math.max(1,p-f),r/Math.max(1,h-m)),[v,y]=[(f+p)/2,(m+h)/2],b=(e,t)=>({x:(e-v)*_,y:(y-t)*_}),x=t1(e1(d.slice(),c,l),c),S=Math.max(2.3,Math.sqrt(g/i)),C=[];for(let e=0,t=m;t<=h;t+=S*.87,e++)for(let n=f+e%2*S*.5;n<=p;n+=S){if(!d[Math.round(t)*c+Math.round(n)])continue;let[e,r]=[0,1/0];for(let i=0;i<x.length;i+=2){let a=(x[i].x-n)**2+(x[i].y-t)**2;a<r&&([r,e]=[a,i])}C.push({...b(n,t),at:e/Math.max(1,x.length-1)})}return{dots:C,path:x.map(e=>({...b(e.x,e.y),lift:e.lift})),gap:S*_}}function e1(e,t,n){let r=[-t,-t+1,1,t+1,t,t-1,-1,-t-1];for(let i=!0;i;){i=!1;for(let a of[0,1]){let o=[];for(let i=1;i<n-1;i++)for(let n=1;n<t-1;n++){let s=i*t+n;if(!e[s])continue;let c=r.map(t=>e[s+t]),l=c.reduce((e,t)=>e+t,0);if(l<2||l>6)continue;let u=0;for(let e=0;e<8;e++)!c[e]&&c[(e+1)%8]&&u++;u===1&&((a?c[0]*c[2]*c[6]||c[0]*c[4]*c[6]:c[0]*c[2]*c[4]||c[2]*c[4]*c[6])||o.push(s))}for(let t of o)e[t]=0;o.length&&(i=!0)}}return e}function t1(e,t){let n=new Set;e.forEach((e,t)=>e&&n.add(t));let r=e=>{let r=0;for(let i of[-1,0,1])for(let a of[-1,0,1])(a||i)&&n.has(e+i*t+a)&&r++;return r},i=[],a=-1,[o,s]=[1,0];for(;n.size;){let e=-1,c=1/0,[l,u]=[a%t,Math.floor(a/t)];if(a>=0)for(let r=-3;r<=3;r++)for(let i=-3;i<=3;i++){let l=a+r*t+i;if(!i&&!r||!n.has(l))continue;let u=Math.hypot(i,r),d=u-1.1*((i*o+r*s)/u);d<c&&([c,e]=[d,l])}let d=e<0;if(d){for(let i of n){let[n,o]=[i%t,Math.floor(i/t)],s=(a<0?n:Math.hypot(n-l,(o-u)*.6)+n*.8)+(r(i)===1?0:14);s<c&&([c,e]=[s,i])}[o,s]=[1,0]}n.delete(e);let[f,p]=[e%t,Math.floor(e/t)];if(!d){let e=Math.hypot(f-l,p-u)||1;[o,s]=[o*.72+(f-l)/e*.28,s*.72+(p-u)/e*.28]}i.push({x:f,y:p,lift:d}),a=e}return i.length?i:[{x:0,y:0,lift:!0}]}var n1=`"Yellowtail", "Hanken Grotesk Variable", cursive`;function r1(){let e=document.createElement(`canvas`);[e.width,e.height]=[192,128];let t=e.getContext(`2d`);t.fillStyle=`#f3e4c4`,t.fillRect(0,0,192,128),t.strokeStyle=`#b89a66`,t.lineWidth=4,t.strokeRect(2,2,188,124),t.beginPath(),t.moveTo(0,128),t.lineTo(80,60),t.moveTo(192,128),t.lineTo(112,60),t.stroke(),t.fillStyle=`#e8d3a6`,t.beginPath(),t.moveTo(0,0),t.lineTo(96,76),t.lineTo(192,0),t.fill(),t.stroke(),t.fillStyle=`#b8272f`,t.beginPath(),t.arc(96,72,13,0,7),t.fill();let n=new cn(e);return n.colorSpace=mt,new nn(new B(.98,.65,.04),new j({map:n,color:0xe6e0d4}))}function i1(e){let t=15.1+F.clamp(1.7+.3*[...e].length,2.6,5),n=t+7.4;return{caught:1.5,ride:[0,8.8],drop:[8.7,10.1],tree:[10,12.2],spark:[12.2,15.1],write:[15.1,t],words:t+.2,heart:t+.8,fall:n,from:n+.8,home:[n+1.2,n+6.2],buttons:n+5.6,end:n+32,still:t+3.4}}var a1=-52,o1=new A(0,1,0);function s1({name:e,words:t,aspect:n,home:r,tree:i}){let a=i1(e),o=41,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff,c=Math.tan(F.degToRad(f_.lens/2))*(f_.from.z-a1),l=c*n,u=f_.from.x,d=n<.8,f=(e,t,n)=>new A(e,t,n),p=f(i.start.x-5.5,i.end.y+4,i.start.z+4.5),m=new ht([f(r.x-24,17,r.z+20),f(r.x-5,14.5,r.z+9),f((r.x*2+p.x)/3,13,r.z+5),f((r.x+p.x*2)/3,13.2,r.z+3),p],!1,`centripetal`),h=new ht([p,f(p.x+12,p.y+2.5,p.z+1),f(p.x+34,p.y+14,p.z-14),f(p.x+62,p.y+34,p.z-60)],!1,`centripetal`),g=e=>F.smootherstep(e,a.ride[0]-1.6,a.ride[1]),_=i.end.clone().addScaledVector(o1,.6),v=33.5+c*(d?.24:.23),y=__(e,n1,l*2*(d?.8:.58),c*(d?.4:.52),d?1200:1900),b=e=>f(u+e.x,v+e.y,a1),x=b(y.path[0]),S=new ht([_,_.clone().add(f(3,9,0)),f(x.x-14,x.y*.62,-18),f(x.x-9,x.y-5,-42),x],!1,`centripetal`),C=e=>{if(e<a.spark[1])return S.getPoint(F.smootherstep(e,...a.spark));let t=F.clamp((e-a.write[0])/(a.write[1]-a.write[0]),0,1);return b(y.path[Math.round(t*(y.path.length-1))])},[w,T,ee,E,D]=[[],[],[],[],[]],O=(e,t,n,r,i,a,o,c=0,l=0)=>{w.push(e.x,e.y,e.z),T.push(t.x,t.y,t.z),ee.push(n.r,n.g,n.b),E.push(r,i,a,o),D.push(c,l,s())},k=e=>new W().setHex(e,ue),te=[0xffb83d,0xffc860,0xffe9b0].map(k),j=f(0,0,0),M=()=>te[s()<.6?0:s()<.6?1:2],N=a.write[1]-a.write[0];for(let e of y.dots)O(b(e),j,M(),a.write[0]+e.at*N,0,Math.min(3.1,y.gap*2.6),1);let P=h_([t],l*2*(d?.74:.36),c*.2,d?700:900),ne=v+c*(d?.4:.42);for(let[e,t]of P.spots)O(f(u+e,ne+t,a1),j,k(s()<.8?0xffe2b0:0xffffff),a.words+s()*.9,0,Math.min(2,P.gap*2.4),1);let re=(e,t,n,r)=>{for(let i=0;i<e;i++){let a=t+(n-t)*(i+s())/e,o=C(a);O(o,f((s()-.5)*r,(s()-.7)*r,(s()-.5)*r),M(),a,.7+s()*.9,.9+s()*1.3,2)}};re(320,...a.spark,5),re(d?420:640,...a.write,8);for(let e of[9,5,2.6])O(j,j,k(0xffdf9a),0,0,e,3);let ie=d?[{x:u+l*.5,y:v-c*.33,when:a.heart,reach:11},{x:u-l*.55,y:v-c*.3,when:a.heart+.9,reach:7}]:[{x:u+l*.74,y:v+c*.16,when:a.heart,reach:17},{x:u-l*.76,y:v+c*.02,when:a.heart+.9,reach:10}];for(let{x:e,y:t,when:n,reach:r}of ie){let i=f(e,t,a1);for(let e of[1,.62])for(let t=0;t<64*e;t++){let a=t/(64*e)*Math.PI*2,o=f(16*Math.sin(a)**3,13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a),0).multiplyScalar(r/16*e);for(let t=0;t<4;t++)O(i,o,k(e===1?0xff3f68:0xff9ab0),n,3+s()*.7,(d?1.9:2.5)*(1-t*.15),0,t*.045,2.1)}}let ae=[0xff4a3d,4054148,5941759,0xffc24a,0xff6fc3,0xb57bff,4251856],oe=[],ce=[],I=(e,t,n,r,i,a,o)=>{let c=f(e,t,-60);ce.push({when:n,colour:a}),oe.push({rise:n-1.2,burst:n,large:r>24});for(let r=0;r<26;r++){let i=r/26;O(f(e*.9+u*.1+(e-u)*.1*i+Math.sin(i*16)*.2,t*(1-(1-i)**1.8),-60),f(0,-1.5,0),te[1],n-1.2+i*1.2,.5,1.7,2)}let l=Math.round((i===`ring`?54:i===`willow`?80:112)*(d?.75:1)),p=new se(.9+s()*.6,s()*.8,s()*3),m=i===`willow`?6:4;for(let e=0;e<l;e++){let t=1-2*(e+.5)/l,u=Math.sqrt(1-t*t),h=i===`ring`?f(Math.cos(e/l*Math.PI*2),0,Math.sin(e/l*Math.PI*2)).applyEuler(p):f(Math.cos(e*2.39996)*u,t,Math.sin(e*2.39996)*u),g=i===`double`&&e%3==0;h.multiplyScalar(r*(g?.45:.92+s()*.14));let _=i===`willow`?te[0]:g?o:a;for(let e=0;e<m;e++)O(c,h,_,n,(i===`willow`?3.4:2.1)+s()*.6,(d?1.9:2.5)*(1-e*.13),0,e*(i===`willow`?.07:.04),i===`willow`?1:1.5)}},le=[`ball`,`willow`,`double`,`ring`],[de,fe]=[a.words+.5,a.fall-.9],L=d?9:13;for(let e=0;e<L;e++){let t=e/(L-1),n=e%2?1:-1,r=e*.618%1,[i,a]=d?[u+n*l*(.25+.5*s()),e%3?v+c*(.52+.18*r):v-c*(.26+.12*r)]:[u+n*l*(.6+.3*s()),v+c*(.02+.52*r)];I(i,a,de+(fe-de)*t**.9,(d?11:17)*(.85+.35*s()),le[e%4],k(ae[e%7]),k(ae[(e*3+2)%7]))}for(let[e,t]of(d?[-.45,.45,0]:[-.72,.72,-.3,.32,0]).entries())I(u+t*l,v+c*(d?.34:.3)-Math.abs(t)*c*.12,a.fall+.25+e*.22,d?17:29,e%2?`double`:e===4?`willow`:`ball`,k(ae[e*2%7]),k(0xffe9b0));let me=new ft,he=(e,t,n)=>me.setAttribute(e,new pe(t,n));he(`position`,w,3),he(`way`,T,3),he(`tint`,ee,3),he(`life`,E,4),he(`nature`,D,3);let ge={uT:{value:-100},uHeight:{value:1},uPen:{value:new A},uPenOn:{value:0},uFall:{value:a.fall}},_e=new st(me,new pn({uniforms:ge,vertexShader:`
      attribute vec3 way, tint, nature; attribute vec4 life;
      uniform float uT, uHeight, uPenOn, uFall; uniform vec3 uPen; varying vec3 vTint; varying float vCore;
      void main() {
        float own = nature.z;
        vec3 p = position; float shine = 0.0; float size = life.z;
        float t = uT - life.x - nature.x;
        if (life.w > 2.5) {
          p = uPen;
          shine = uPenOn * (0.55 + 0.25 * sin(uT * 31.0 + size));
        } else if (life.w > 1.5) {
          float held = max(t, 0.0);
          p += way * (1.0 - exp(-1.8 * held)) / 1.8;
          p.y -= held * held * 2.2;
          shine = step(0.0, t) * (1.0 - smoothstep(0.1, 1.0, t / life.y)) * (0.6 + 0.4 * sin(uT * 22.0 + own * 50.0));
        } else if (life.w > 0.5) {
          // Bright under the pen, then a steady glow
          shine = step(0.0, t) * (0.7 + 0.22 * sin(uT * (2.5 + own * 3.0) + own * 60.0) + 1.5 * exp(-max(t, 0.0) * 3.0));
          size *= 1.0 + 0.7 * exp(-max(t, 0.0) * 4.0);
          // Down over the city like snow, each in its own time
          float over = max(0.0, uT - uFall - own * 2.2);
          float loose = smoothstep(0.0, 1.6, over);
          p.y -= loose * over * (4.6 + 3.4 * fract(own * 7.3));
          p.x += loose * (sin(over * 1.1 + own * 40.0) * 2.2 + (fract(own * 3.7) - 0.5) * over * 3.0);
          p.z += loose * over * (4.0 + 9.0 * fract(own * 5.1));
          shine *= mix(1.0, 0.55 + 0.45 * sin(uT * 6.0 + own * 90.0), loose) * (1.0 - smoothstep(6.0, 9.0, over));
        } else {
          float held = max(t, 0.0);
          p += way * (1.0 - exp(-nature.y * held));
          p.y -= held * held * 0.35;
          shine = step(0.0, t) * (1.0 - smoothstep(0.55, 1.0, t / life.y)) * (1.0 - nature.x * 3.0);
          size *= 0.4 + 0.6 * smoothstep(0.0, 0.5, t);
        }
        vec4 at = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * at;
        gl_PointSize = clamp(size * projectionMatrix[1][1] * uHeight * 0.5 / max(-at.z, 1.0), 2.0, 60.0);
        if (shine <= 0.003) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        vTint = tint * shine;
        vCore = shine;
      }`,fragmentShader:`
      varying vec3 vTint; varying float vCore;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float soft = max(0.0, 1.0 - d);
        float core = smoothstep(0.4, 0.14, d);
        gl_FragColor = vec4(vTint * (soft * soft * 0.7 + core * 1.05) + core * vCore * 0.16, 1.0);
      }`,blending:2,transparent:!0,depthWrite:!1}));_e.frustumCulled=!1,_e.renderOrder=8;let et=new tn;_e.onBeforeRender=e=>ge.uHeight.value=e.getDrawingBufferSize(et).y;let tt=new A;return{points:_e,cues:a,bangs:oe,set(e){ge.uT.value=e,ge.uPenOn.value=F.smoothstep(e,a.spark[0],a.spark[0]+.3)*(1-F.smoothstep(e,a.write[1],a.write[1]+.35)),ge.uPenOn.value&&ge.uPen.value.copy(C(e))},flash(e,t){let n=.07*F.smoothstep(e,a.write[0],a.write[0]+1.5)*(1-F.smoothstep(e,a.fall+4,a.fall+8));t.setRGB(n,n*.72,n*.3);for(let n of ie)if(e>n.when){let r=Math.exp(-(e-n.when)*1.6)*.16;t.r+=r,t.g+=r*.25,t.b+=r*.4}for(let n of ce){let r=e-n.when;if(r<0||r>2.4)continue;let i=Math.exp(-r*2.4)*.2;t.r+=n.colour.r*i,t.g+=n.colour.g*i,t.b+=n.colour.b*i}let r=Math.max(t.r,t.g,t.b);return r>.34?t.multiplyScalar(.34/r):t},santa(e,t,n){if(e<a.drop[1]+.2){let r=g(e);return m.getPointAt(r,t),t.y+=Math.sin(e*1.7)*.25,n.copy(t).add(m.getTangentAt(Math.min(1,r+.02))),!0}let r=((e-a.drop[1]-.2)/4.6)**2;return r>=1?!1:(h.getPointAt(r,t),t.y+=Math.sin(e*1.7)*.25*(1-r),n.copy(t).add(h.getTangentAt(r)),!0)},follow(e,t,n){let r=g(e);m.getPointAt(r,tt);let i=m.getTangentAt(r),a=F.smootherstep(e,3.4,7.6),o=F.lerp(.95,2.8,a),s=F.lerp(d?13:9.5,d?17:13.5,a);t.copy(tt).addScaledVector(i,Math.cos(o)*s).add(f(-i.z,0,i.x).multiplyScalar(Math.sin(o)*s)),t.y+=F.lerp(3.2,5.6,a),n.copy(tt).addScaledVector(i,F.lerp(d?.6:2,d?2.6:6,a)).addScaledVector(o1,F.lerp(1.5,-1.4,a))}}}var c1=[{after:3,text:`Look at the bow of the ship in the harbour, and at the far end of the airport runway.`},{after:6,text:`The ship is number 57. The runway has two numbers, and planes land over the larger one.`}],l1=[{title:`Idea one`,text:`Still a secret. Come back later.`,sketch:`robot`},{title:`Idea two`,text:`I only think about this one late at night. Come back later.`,sketch:`planet`},{title:`Idea three`,text:`I have told nobody about this one yet.`,sketch:`rocket`},{title:`Idea four`,text:`This one may never work, so it stays a secret for now.`,sketch:`bulb`},{title:`Idea five`,text:`The next thing for this city. You will see it when it is built.`,sketch:`city`}],u1=[`You found the PIN, so this one is for you.`,`The rest is not written yet. Come back soon.`,`Sahan`],d1={name:`My biggest dream`,dream:``,line:`Started on a small island. Not stopping here.`},f1=[[`School`,`where it started`],[`A Levels, 2023`,`Engineering Technology and ICT`],[`Star Garments`,`keeping a factory’s systems running`],[`University`,`a BICT degree, since 2024`],[`Wybe Fashion`,`an online store and a team of seven`],[`iStore ERP`,`a whole shop in one app`],[`StudyOS`,`a workspace for students`],[`pyNetScope`,`a Python library of my own`],[`sahanpramuditha.me`,`my first home online`],[`This city`,`one place at a time`]],p1=[{id:`sahan-pramuditha-software-engineer`,file:`wall-1`,width:640,height:640,alt:`Sahan Pramuditha, a software engineer in Sri Lanka, in a navy blazer and a white shirt`,caption:`Sahan Pramuditha, software engineer in Sri Lanka`},{id:`sahan-pramuditha-misty-mountains`,file:`poster`,width:1254,height:1254,alt:`Sahan Pramuditha in a white hoodie in front of misty mountains, beside the words: Know me before you judge me`,caption:`Sahan Pramuditha, with misty mountains behind`},{id:`sahan-pramuditha-by-the-pool`,file:`fridge`,width:960,height:1280,alt:`Sahan Pramuditha in a green shirt and sunglasses, sitting by a pool on a sunny day`,caption:`Sahan Pramuditha, on a sunny day by the pool`},{id:`sahan-pramuditha-tea-field`,file:`wall-6`,width:960,height:1280,alt:`Sahan Pramuditha in a black UOC university shirt and sunglasses, standing among green tea bushes`,caption:`Sahan Pramuditha, in a tea field`}],m1=e=>`/photos/${e}.webp`,h1=`https://sahanpramuditha.com`,g1=`Sahan Pramuditha`,_1=`${g1} | Software engineering intern and ICT student`,e0=[`https://github.com/${mg}`,`https://www.linkedin.com/in/sahan-pramuditha`,`https://www.sahanpramuditha.me/`],t0={"@type":`Person`,"@id":`${h1}/#sahan`,name:g1,alternateName:`sahanpramuditha`,url:`${h1}/`,image:p1.map(e=>h1+m1(e.id)),jobTitle:`Software Engineering Intern`,worksFor:{"@type":`Organization`,name:`Gargantua Software Solutions`},description:`Software engineering intern and ICT student in Sri Lanka.`,knowsAbout:[`Python`,`TypeScript`,`React`,`FastAPI`,`SQL`,`Cybersecurity`,`3D on the web`],sameAs:e0};`${h1}`,`${h1}`,t0[`@id`];var n0=[`The tree is up. Everything after this counts as decorating.`,`Call someone you have been meaning to call. It takes five minutes and lasts all week.`,`A tip for December: hide one biscuit from yourself. You will be so pleased later.`,`Something small you made is worth more than something big you ordered.`,`If the lights are tangled, sit down first. Then blame last year.`,`Good things are often built after everyone else has gone to sleep. So is Christmas.`,`Say thank you to someone who fixes things. Nobody notices when it works.`,`Play one old song today, all the way to the end.`,`You are allowed to leave one thing unfinished. The city is, too.`,`Send a photo to someone who is in it.`,`The best present I know is an afternoon with no plan.`,`Halfway there. Go on, have the cake.`,`Every snowman here was put up by hand. None of them has complained about the heat.`,`Look up tonight. Some of those lights left home before you were born.`,`Wrap it badly. They will know it was you.`,`Ask someone older how they spent Christmas when they were small.`,`Save your work. Then close the laptop.`,`Leave a chair free. Somebody always turns up.`,`Kindness needs no charger.`,`Five days to go, and no, you have not forgotten anything important.`,`Share the last piece. Or eat it quietly in the kitchen. I won't tell.`,`If the year was hard, you still got here. That counts.`,`Tonight, turn off one screen and switch on one string of lights.`,`Nearly midnight. Stay up for this one.`,`Merry Christmas. Thank you for coming to my city.`],r0=e=>[...e.normalize(`NFC`).replace(/[^\p{L}\p{M}\u200d .'’-]/gu,``).replace(/\s+/g,` `).trim()].slice(0,18).join(``).trim(),i0=e=>[...e.normalize(`NFC`).replace(/[^\p{L}\p{M}\p{N}\p{Extended_Pictographic}\u200d\ufe0f ,.!?'’&()+-]/gu,``).replace(/\d{5,}/g,``).replace(/([.])(?=[^\s.])/g,`. `).replace(/\s+/g,` `).trim()].slice(0,70).join(``).trim();function a0(){let{year:e,month:t,day:r}=n();return t===1?{kind:`new-year`,year:e}:r>25?{kind:`new-year`,year:e+1}:{kind:`christmas`,year:e}}function o0({to:e,from:t,line:n,kind:r,year:i},a){let o=new URLSearchParams({wish:e});return t&&o.set(`from`,t),n&&o.set(`line`,n),r===`new-year`&&o.set(`year`,String(i)),`${a}/#${o.toString().replace(/\+/g,`%20`)}`}function s0(e){if(!e.startsWith(`#wish=`))return null;let t=new URLSearchParams(e.slice(1)),n=r0(t.get(`wish`)??``);if(!n)return null;let r=Number(t.get(`year`)),i=Number.isInteger(r)&&r>2025&&r<2100;return{to:n,from:r0(t.get(`from`)??``),line:i0(t.get(`line`)??``),...i?{kind:`new-year`,year:r}:{kind:`christmas`,year:a0().year}}}var c0=(e,t,n)=>Date.UTC(e,t-1,n)-198e5,l0=864e5,u0=3e5;function d0(e=Date.now()){let t=new Date(e).getUTCFullYear();return[t-1,t,t+1].flatMap(e=>[{kind:`christmas`,at:c0(e,12,25),year:e},{kind:`new-year`,at:c0(e+1,1,1),year:e+1}]).find(t=>e<t.at+l0)}var f0={christmas:{before:`Christmas in`,words:()=>({wide:[`Merry Christmas`],tall:[`Merry`,`Christmas`]}),greeting:()=>`Merry Christmas, from Sahan`,colours:[0xff4a3d,4054148,0xffc24a,5941759,0xff6fc3,0xf4f7ff]},"new-year":{before:`New Year in`,words:e=>({wide:[`Happy New Year`,String(e)],tall:[`Happy`,`New Year`,String(e)]}),greeting:e=>`Happy ${e}, from Sahan`,colours:[0xffc24a,5941759,0xb57bff,0xf4f7ff,4251856,0xff6fc3]}},q=e=>document.getElementById(e);function p0({city:e,sound:t,free:r,clear:a,restore:o}){if(!i())return;let s=document.documentElement,[c,l,u]=[q(`soon`),q(`count`),q(`greeting`)],d=null,f=null,p=e=>`${e.kind}-${e.year}`,m=e=>{try{return localStorage.getItem(`party`)===p(e)}catch{return!1}};function h(n,r,i=null){if(d)return;if(d=n,f=i,!i&&n.at&&Date.now()>n.at-u0)try{localStorage.setItem(`party`,p(n))}catch{}t.carol(!1),t.hush(!0),a(),s.classList.add(`showing`),c.hidden=!0,u.querySelector(`p`).textContent=i?[i.line?`“${i.line}”`:`${g(i)}, ${i.to}.`,i.from&&`From ${i.from}`].filter(Boolean).join(` `):f0[n.kind].greeting(n.year),q(`greeting-wish`).textContent=i?.from?`Send one back`:`Send a wish`;let{wide:m,tall:h}=f0[n.kind].words(n.year),_=n.kind===`new-year`?{wide:[i?.to??String(n.year)],tall:[i?.to??String(n.year)]}:i?{wide:[m[0],i.to],tall:[...h.slice(0,2),i.to]}:{wide:[...m],tall:[...h]},v=``,y=!1;l.classList.toggle(`is-low`,n.kind===`new-year`),e.startShow({kind:n.kind,...n.kind===`new-year`?{before:[i?`Happy ${n.year}`:String(n.year-1)]}:{},words:_,colours:[...f0[n.kind].colours],whole:r,onTime(e,i){let a=r&&e<0&&e>=-10?String(Math.ceil(-e)):``;a!==v&&(v=a,l.textContent=a,l.getAnimations().forEach(e=>e.cancel()),a&&l.animate([{opacity:0,scale:1.35},{opacity:1,scale:1,offset:.22},{opacity:1,scale:1,offset:.7},{opacity:0,scale:.86}],{duration:1e3,easing:`ease-out`,fill:`forwards`})),!y&&e>=i.words+.8&&(y=!0,t.chorus(n.kind===`new-year`)),u.classList.toggle(`is-on`,e>=i.greeting&&e<i.home+2)},onEnd(){d=null,f=null,q(`greeting-wish`).textContent=`Send a wish`,t.hush(!1),l.textContent=``,u.classList.remove(`is-on`),s.classList.remove(`showing`),o(),k()}}),q(`show-stop`).focus({preventScroll:!0})}let g=e=>e.kind===`christmas`?`Merry Christmas`:`Happy ${e.year}`,_=``;try{_=localStorage.getItem(`wish-told`)??``}catch{}function v(e){if(e.kind===`new-year`)return h({kind:e.kind,at:0,year:e.year},!1,e);_=_===`letter`||!_&&Math.random()<.5?`fireworks`:`letter`;try{localStorage.setItem(`wish-told`,_)}catch{}_===`letter`?ee(e):h({kind:e.kind,at:0,year:e.year},!1,e)}let[y,b,x,S]=[q(`post`),q(`envelope`),q(`paper`),q(`show-stop`)],C=matchMedia(`(prefers-reduced-motion: reduce)`).matches,w=e=>new Promise(t=>setTimeout(t,e)),T=0;async function ee(n){if(d)return;d={kind:n.kind,at:0,year:n.year},f=n;let r=++T,i=g(n);if(t.carol(!1),t.hush(!0),a(),c.hidden=!0,s.classList.add(`showing`,`telling`),q(`post-hint`).textContent=`Open your letter`,b.style.transform=``,q(`envelope-to`).textContent=n.to,q(`envelope-from`).textContent=n.from?`from ${n.from}`:``,q(`paper-dear`).textContent=`Dear ${n.to},`,q(`paper-line`).textContent=n.line||`${i}! Now look up at the sky.`,q(`paper-from`).textContent=n.from||`A friend`,u.querySelector(`p`).textContent=n.from?`From ${n.from}`:`${i}, ${n.to}`,q(`greeting-wish`).textContent=n.from?`Send one back`:`Send a wish`,y.className=`post`,y.getAnimations({subtree:!0}).forEach(e=>e.cancel()),await Promise.race([document.fonts.load(`96px ${n1}`,n.to),w(3e3)]).catch(()=>null),r!==T)return;y.hidden=!1,b.focus({preventScroll:!0});let l=!1;e.startTale({name:n.to,words:i,onTime(e,t){u.classList.toggle(`is-on`,e>=t.from||C&&e>0),s.classList.toggle(`told`,e>=t.buttons||C&&e>0),e<t.buttons||l||(l=!0,S.textContent=`Look around the city`)},onEnd(){T++,d=null,f=null,y.hidden=!0,S.textContent=`Skip`,t.hush(!1),u.classList.remove(`is-on`),s.classList.remove(`showing`,`telling`,`told`),q(`greeting-wish`).textContent=`Send a wish`,o(),k()}})}let E=null;b.addEventListener(`click`,async()=>{if(E)return E();if(y.classList.contains(`is-open`))return;let n=T;y.classList.add(`is-open`),q(`post-hint`).textContent=``,t.on||q(`sound`).click(),t.serenade();let r=2600+x.textContent.length*45;if(await Promise.race([w(r),new Promise(e=>setTimeout(()=>E=e,900))]),E=null,n!==T||(y.classList.replace(`is-open`,`is-closed`),await w(C?0:750),n!==T))return;e.sendLetter();let i=b.getBoundingClientRect(),a=performance.now(),o=t=>{if(n!==T)return;let r=C?1:Math.min(1,(t-a)/1500),s=r*r*(3-2*r),{x:c,y:l}=e.santaOnScreen(),[u,d]=[c-(i.left+i.width/2),l-(i.top+i.height/2)];if(b.style.transform=`translate(${u*s}px, ${d*s-Math.sin(s*Math.PI)*60}px) rotate(${s*14}deg) scale(${1-.93*s})`,r<1)return void requestAnimationFrame(o);y.hidden=!0,b.style.transform=``,S.focus({preventScroll:!0})};requestAnimationFrame(o)}),S.addEventListener(`click`,()=>e.stopShow()),addEventListener(`keydown`,t=>t.key===`Escape`&&d&&e.stopShow());let D=null,O=!1;function k(){if(d)return;if(oe){if(!r()||!s.classList.contains(`arrived`)||document.hidden)return;let e=oe;oe=null,setTimeout(()=>r()&&!d&&v(e),900);return}let e=Date.now(),t=d0(e),n=t.at-e,i=n<=0;if(n<=1e4&&n>0&&!document.hidden){if(r())return h(t,!0);D=t}let a=D&&i&&!r();if(c.hidden=s.classList.contains(`opening`)||!(n>0&&n<=u0||a),!c.hidden){let e=Math.ceil(n/1e3);q(`soon-text`).textContent=n>0?`${f0[t.kind].before} ${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`:`It’s midnight`,q(`soon-watch`).hidden=r(),q(`soon-watch`).textContent=n>0?`Watch from the city`:`See the fireworks`}i&&!m(t)&&!O&&r()&&s.classList.contains(`arrived`)&&!s.classList.contains(`opening`)&&!document.hidden&&(O=!0,setTimeout(()=>{O=!1,D=null,r()&&!d&&h(t,!1)},2200))}q(`soon-watch`).addEventListener(`click`,()=>{let e=D;D=null,a(),e&&Date.now()>e.at&&h(e,!1),k()});let te=e=>{let t=d0();if(t.kind===e)return t;let{year:r,month:i}=n();return{kind:e,at:0,year:e===`new-year`&&i!==1?r+1:r}};q(`again`).addEventListener(`click`,()=>h(te(`christmas`),!0)),q(`again-new-year`).addEventListener(`click`,()=>h(te(`new-year`),!0)),q(`greeting-again`).addEventListener(`click`,()=>{let[t,n]=[d,f];e.stopShow(),n?v(n):t&&h(t,!1)});let A=q(`wish`),[j,M,N,P]=[q(`wish-to`),q(`wish-from`),q(`wish-line`),q(`wish-note`)],[ne,re]=[q(`wish-letter`),q(`wish-copy`)],F=(e=``)=>{P.textContent=e||(a0().kind===`christmas`?`It arrives as a letter from Santa or in fireworks.`:`It arrives in the New Year fireworks.`),P.classList.toggle(`is-said`,!!e),P.classList.remove(`is-link`)},ie=()=>{ne.classList.remove(`is-sealed`),re.textContent=`Copy the link`,j.removeAttribute(`aria-invalid`),F()},ae=()=>{let e=r0(j.value);return e||(F(`Write their name first.`),j.setAttribute(`aria-invalid`,`true`),j.focus()),e?{to:e,from:r0(M.value),line:i0(N.value),...a0()}:null};document.querySelectorAll(`[data-wish]`).forEach(t=>t.addEventListener(`click`,()=>{let t=d&&f;d&&e.stopShow(),a(!1),t&&([j.value,M.value]=[t.from,t.to]);let n=a0();N.placeholder=`${n.kind===`christmas`?`Merry Christmas`:`Happy ${n.year}`}! Or write a line of your own.`,ie(),A.showModal(),j.focus()})),q(`wish-close`).addEventListener(`click`,()=>A.close()),A.addEventListener(`click`,e=>e.target===A&&A.close()),q(`wish-form`).addEventListener(`input`,()=>{/\n/.test(N.value)&&(N.value=N.value.replace(/\s*\n\s*/g,` `)),ie()}),N.addEventListener(`keydown`,e=>{e.key!==`Enter`||e.isComposing||(e.preventDefault(),M.focus())}),q(`wish-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=ae();if(!t)return;let n=o0(t,document.body.dataset.site);try{await navigator.clipboard.writeText(n),ne.classList.add(`is-sealed`),re.textContent=`Copied`,F(`Now send it to ${t.to}.`)}catch{F(n),P.classList.add(`is-link`),getSelection()?.selectAllChildren(P)}}),q(`wish-whatsapp`).addEventListener(`click`,e=>{let t=ae();if(!t)return e.preventDefault();e.currentTarget.href=`https://wa.me/?text=${encodeURIComponent(`${t.kind===`christmas`?`Merry Christmas`:`Happy New Year`}, ${t.to}! ${o0(t,document.body.dataset.site)}`)}`}),q(`wish-see`).addEventListener(`click`,()=>{let e=ae();e&&(A.close(),v(e))});let oe=s0(location.hash);addEventListener(`hashchange`,()=>oe=s0(location.hash)??oe),setInterval(k,500),k();let se=q(`carol`),ce=()=>{t.carol(!t.singing,()=>se.textContent=`Play “Silent Night”`),se.textContent=t.singing?`Stop the music`:`Play “Silent Night”`};se.addEventListener(`click`,ce);let{month:I,day:le}=n(),ue=I===12?Math.min(25,le):25,de=ue,fe=q(`present`),pe=t=>{de=t,e.openGift(),fe.hidden=!1,q(`present-day`).textContent=`${t} December`,q(`present-text`).textContent=n0[t-1],q(`present-open`).textContent=t>1?`Open the one before`:`Back to today’s`,fe.getAnimations().forEach(e=>e.cancel()),fe.animate([{opacity:0,translate:`0 10px`},{opacity:1,translate:`0 0`}],{duration:700,easing:`ease-out`})},L=()=>pe(fe.hidden?ue:de>1?de-1:ue);return q(`present-open`).addEventListener(`click`,L),{sing:ce,unwrap:L,leave(){t.singing&&ce(),fe.hidden=!0,q(`present-open`).textContent=`Open today’s present`},get playing(){return!!d}}}var m0=864e5,h0=40,g0=`https://api.github.com`,_0=e=>document.getElementById(e),ev=e=>Math.floor((e+198e5)/m0),tv=e=>Math.floor((e+3)/7),nv=(e,t)=>new Date(e*m0).toLocaleDateString(`en-GB`,{timeZone:`UTC`,...t}),rv=(e,t)=>`${e} ${t}${e===1?``:`s`}`;function iv(e){let t=ev(Date.now())-ev(e);return t<=0?`Today`:t===1?`Yesterday`:t<14?`${t} days ago`:t<60?`${Math.round(t/7)} weeks ago`:`${Math.round(t/30.4)} months ago`}var av=matchMedia(`(prefers-reduced-motion: reduce)`).matches,ov=null,sv=()=>document.querySelectorAll(`#exhibits video`).forEach(e=>e.pause());function cv(){if(ov)return ov();let{owner:e,taken:t,projects:n,history:r}=JSON.parse(_0(`work-data`).textContent),i=_0(`work-list`),a=e=>i.querySelector(`[data-job="${e}"]`),o=()=>[...i.querySelectorAll(`.project`)],s=e=>document.querySelector(`[data-exhibit="${e}"]`),c=``,l=Number(i.dataset.few),u=tv(ev(Date.now())),d=``,f=e=>{let t=Array(h0).fill(0);for(let n of e)for(let[e,i]of r[n].days){let n=tv(e)-u+h0-1;n>=0&&n<h0&&(t[n]+=i)}return t},p=e=>e.flatMap(e=>r[e].latest.map(t=>({...t,repo:e}))).sort((e,t)=>t.time-e.time),m=e=>e===0?0:e<3?1:e<8?2:e<20?3:4,h=({id:t,repos:n})=>{let r=a(t),i=p(n);r.querySelector(`.weeks`).replaceChildren(...f(n).map(e=>{let t=document.createElement(`i`);return t.dataset.level=String(m(e)),t})),r.querySelector(`.project-when`).textContent=iv(i[0].time),s(t).querySelector(`ol`).replaceChildren(...i.slice(0,3).map(t=>{let n=document.createElement(`li`),r=document.createElement(`a`);r.href=`https://github.com/${e}/${t.repo}/commit/${t.sha}`,r.target=`_blank`,r.rel=`noopener`,r.textContent=function(e){let t=e.replace(/^\uFEFF/,``).replace(/^\w+(\([^)]*\))?!?:\s+(?=\S)/,e=>/^(feat|fix|docs|chore|refactor|perf|test|style|build|ci)\b/i.test(e)?``:e).replace(/\s*\(#\d+\)$/,``);return t.charAt(0).toUpperCase()+t.slice(1)}(t.words);let i=document.createElement(`time`);return i.dateTime=new Date(t.time).toISOString(),i.textContent=iv(t.time),n.append(r,i),n}))},g=()=>{let e=n.filter(e=>!d||a(e.id).dataset.kind===d),t=f(e.flatMap(e=>e.repos)),r=Math.max(1,...t);_0(`work-all`).replaceChildren(...t.map(e=>{let t=document.createElement(`i`);return t.style.height=e?`${Math.max(10,Math.sqrt(e/r)*100)}%`:`2px`,t}));let i=[];for(let e=0;e<h0;e++){let t=(u-h0+1+e)*7-3;if(new Date(t*m0).getUTCDate()>7||e>38)continue;let n=document.createElement(`span`);n.style.gridColumn=`${e+1}`,n.textContent=nv(t,{month:`short`}),i.push(n)}_0(`work-months`).replaceChildren(...i);let o=`${rv(t.reduce((e,t)=>e+t,0),`change`)} in ${rv(e.length,`project`)} since ${nv((u-h0+1)*7-3,{month:`long`})}`;_0(`work-week`).textContent=o;let s=(e,n=``,r=t)=>{_0(`work`).style.setProperty(`--at`,String(e??0)),_0(`work`).classList.toggle(`pointing`,e!==null),_0(`work-week`).textContent=e===null?o:`${n?`${n}, week`:`Week`} of ${nv((u-h0+1+e)*7-3,{day:`numeric`,month:`long`})}: ${r[e]?rv(r[e],`change`):`nothing public`}`};_0(`work`).onpointermove=e=>{let t=e.target.closest(`.project`)?.querySelector(`.weeks`)??_0(`work-all`),r=t.getBoundingClientRect();if(e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top-8||e.clientY>r.bottom+8)return s(null);let i=Math.floor((e.clientX-r.left)/r.width*h0),a=n.find(e=>e.id===t.closest(`.project`)?.dataset.job);s(i,a&&t.closest(`.project`).querySelector(`b`).textContent,a&&f(a.repos))},_0(`work`).onpointerleave=()=>s(null)},_=e=>{d=e,document.querySelectorAll(`.kinds button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.kind===d))),o().forEach(e=>e.hidden=d?e.dataset.kind!==d:n.findIndex(t=>t.id===e.dataset.job)>=l),g()};document.querySelectorAll(`.kinds button`).forEach(e=>e.addEventListener(`click`,()=>_(e.dataset.kind)));let v=(e,t)=>{let n=s(e),r=[...n.querySelectorAll(`.show-main > *`)];r.forEach((e,n)=>{e.hidden=n!==t,n===t&&!e.src&&(e.src=e.dataset.src),e instanceof HTMLVideoElement&&(e.poster||=e.dataset.poster,n===t&&!av?e.play().catch(()=>{}):e.pause())}),n.querySelectorAll(`.dots button`).forEach((e,n)=>e.setAttribute(`aria-pressed`,String(n===t))),n.querySelector(`.show-words`).textContent=r[t].getAttribute(`alt`)??r[t].getAttribute(`aria-label`)},y=e=>{c&&(s(c).hidden=!0),sv(),c=e;let t=s(e);t.hidden=!1,o().forEach(t=>t.toggleAttribute(`data-on`,t.dataset.job===e)),_0(`desk`).style.setProperty(`--tint`,t.style.getPropertyValue(`--tint`)),v(e,0)};for(let{id:e}of n){let t=s(e);[...t.querySelectorAll(`.dots button`)].forEach((t,n)=>t.addEventListener(`click`,()=>v(e,n)));let n=t.querySelector(`.show-main`);n.addEventListener(`click`,()=>{let e=t.classList.toggle(`exhibit--close`);n.setAttribute(`aria-pressed`,String(e)),n.setAttribute(`aria-label`,e?`Step back`:`Look closer`)});let r=t.querySelector(`.show-main img`),i=a(e).querySelector(`img`);i.loading=`lazy`,i.src=r.dataset.src,a(e).addEventListener(`click`,()=>{y(e),_0(`desk`).scrollTo({top:Math.max(0,_0(`exhibits`).getBoundingClientRect().top+_0(`desk`).scrollTop-24),behavior:av?`auto`:`smooth`}),t.querySelector(`h3`).focus({preventScroll:!0})})}n.forEach(h),_(``);let b=n[0].id;y(b),ov=()=>y(c);let x=`As of ${nv(ev(t),{day:`numeric`,month:`long`})}`;_0(`work-fresh`).textContent=x;let S=async e=>{let t=sessionStorage.getItem(e);if(t)return JSON.parse(t);let n=await fetch(g0+e,{headers:{Accept:`application/vnd.github+json`},signal:AbortSignal.timeout(8e3)});if(!n.ok)throw Error(String(n.status));let r=await n.text();try{sessionStorage.setItem(e,r)}catch{}return JSON.parse(r)};(async()=>{let o=await S(`/users/${e}/events/public?per_page=100`),s=new Map;for(let n of o){let i=n.repo.name.split(`/`)[1];n.type===`PushEvent`&&n.actor.login===e&&n.payload.head&&r[i]&&Date.parse(n.created_at)>t&&!s.has(i)&&s.set(i,n.payload.head)}await Promise.all([...s].slice(0,4).map(async([n,i])=>{let a=await S(`/repos/${e}/${n}/commits?sha=${encodeURIComponent(i)}&per_page=30`),o=r[n],s=new Set(o.latest.map(e=>e.sha.slice(0,7))),c=a.map(t=>({sha:t.sha,time:Date.parse(t.commit.committer.date),words:t.commit.message.split(`
`)[0],mine:t.author?.login===e&&t.parents.length<2})).filter(e=>e.mine&&e.time>t&&!s.has(e.sha.slice(0,7)));o.latest=[...c,...o.latest].sort((e,t)=>t.time-e.time),c.forEach(e=>o.days.push([ev(e.time),1]))})),n.sort((e,t)=>p(t.repos)[0].time-p(e.repos)[0].time),s.size&&(n.forEach(e=>(h(e),i.append(a(e.id)))),_(d),c===b&&!_0(`exhibits`).matches(`:hover, :focus-within`)&&y(n[0].id)),_0(`work-fresh`).textContent=`Up to date with GitHub`})().catch(()=>_0(`work-fresh`).textContent=x)}var lv=e=>document.getElementById(e),uv=e=>[...i0(e)].slice(0,90).join(``).trim(),dv=e=>btoa(String.fromCharCode(...new TextEncoder().encode(e).map((e,t)=>e^57+t%19))).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``),fv=e=>new TextDecoder(`utf-8`,{fatal:!0}).decode(Uint8Array.from(atob(e.replace(/-/g,`+`).replace(/_/g,`/`)),(e,t)=>e.charCodeAt(0)^57+t%19));function pv({words:e,from:t},n){let r=new URLSearchParams({signal:dv(uv(e))});return t&&r.set(`from`,r0(t)),`${n}/#${r.toString().replace(/\+/g,`%20`)}`}function mv(e){if(!e.startsWith(`#signal=`))return null;let t=new URLSearchParams(e.slice(1));try{let e=uv(fv(t.get(`signal`)??``));return e?{words:e,from:r0(t.get(`from`)??``)}:null}catch{return null}}function hv(e,t,n,r){if(e.setAttribute(`aria-label`,t),n)return void(e.textContent=t);let i=[...t],a=performance.now(),o=0,s=t=>{if(!e.isConnected)return;let n=Math.floor(((t-a)/1e3-.7)*17);e.textContent=i.map((e,t)=>t<=n||e===` `?e:`ABCDEFGHKLMNPRSTUVXYZ0123456789#%&*`[Math.floor(Math.random()*35)]).join(``),n>o&&(o=n,r?.()),n<i.length&&requestAnimationFrame(s)};requestAnimationFrame(s)}var gv=e=>document.getElementById(e),_v=e=>[...i0(e)].slice(0,60).join(``).trim();function ey({words:e,from:t},n){let r=new URLSearchParams({dream:e});return t&&r.set(`from`,t),`${n}/#${r.toString().replace(/\+/g,`%20`)}`}function ty(e){if(!e.startsWith(`#dream=`))return null;let t=new URLSearchParams(e.slice(1)),n=_v(t.get(`dream`)??``);return n?{words:n,from:r0(t.get(`from`)??``)}:null}var ny=e=>document.getElementById(e),ry={429:`That was a lot of letters at once. Please wait a minute and try again.`,400:`Something in the letter looks wrong. Please check your name and email address.`};function iy(e){let t=e.querySelector(`.shots`);if(!t)return;let n=t.querySelector(`.shots-strip`),r=[...n.querySelectorAll(`img`)];r.forEach((e,n)=>{e.getAttribute(`src`)||(e.src=_g(t.dataset.shots,n+1)),e.loading=`eager`});let i=document.createElement(`p`);i.className=`shots-words`,i.setAttribute(`aria-live`,`polite`);let a=document.createElement(`div`);a.className=`dots`;let o=matchMedia(`(prefers-reduced-motion: reduce)`).matches,s=r.map((e,t)=>{let r=document.createElement(`button`);return r.type=`button`,r.setAttribute(`aria-label`,e.alt),r.append(document.createElement(`i`)),r.addEventListener(`click`,()=>n.scrollTo({left:t*n.clientWidth,behavior:o?`auto`:`smooth`})),r});a.append(...s),a.hidden=r.length<2;let c=-1,l=()=>{let e=Math.min(r.length-1,Math.max(0,Math.round(n.scrollLeft/Math.max(1,n.clientWidth))));e!==c&&(c=e,i.textContent=r[c].alt,s.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(t===c))))};n.addEventListener(`scroll`,l,{passive:!0});let u=document.createElement(`div`);u.className=`shots-foot`,u.append(i,a),t.append(u),l()}var ay=`8tkv3z 4ifn0h 6hdqhp 6gv78d 6h8zml 4j7o01 8tz2pr os8w 6lirng 5arpip cls34 5g1h3u 1crz0s 2xdwmp 34omn0 8mkltu 4enxn0 7ysmlx 4to62c 6amqj6 59plh3 s00v 8toqxo 4ja2oh 6h3zzr 6h5v64 6h3uv2 4ix9re 8u1jbw`.split(` `).map(e=>parseInt(e,36).toString(2).padStart(29,`0`));function oy(e,t,n,r,i){let a=r/(ay.length+6);e.fillStyle=`#ffffff`,e.beginPath(),e.roundRect(t,n,r,r,a*1.5),e.fill(),e.fillStyle=i,ay.forEach((r,i)=>[...r].forEach((r,o)=>r===`1`&&e.fillRect(t+(o+3)*a,n+(i+3)*a,a+.4,a+.4)))}function sy(e,t=`Boarding pass`){let n=Array.isArray(e)?e:[e],r=e=>4+e*4,i=[`<< /Type /Catalog /Pages 2 0 R >>`,`<< /Type /Pages /Kids [${n.map((e,t)=>`${r(t)} 0 R`).join(` `)}] /Count ${n.length} >>`,`<< /Title (${t}) >>`];n.forEach((e,t)=>{let{width:a,height:o}=e,s=Object.assign(document.createElement(`canvas`),{width:a,height:o}),c=s.getContext(`2d`);c.fillStyle=`#ffffff`,c.fillRect(0,0,a,o),c.drawImage(e,0,0);let l=atob(s.toDataURL(`image/jpeg`,n.length>1?.88:.95).split(`,`)[1]),u=n.length>1?842:567,d=Math.round(u*o/a),f=`q ${u} 0 0 ${d} 0 0 cm /Pass Do Q`,p=r(t);i.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${u} ${d}] /Resources << /XObject << /Pass ${p+1} 0 R >> >> /Contents ${p+2} 0 R /Annots [${p+3} 0 R] >>`,`<< /Type /XObject /Subtype /Image /Width ${a} /Height ${o} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${l.length} >>
stream
${l}
endstream`,`<< /Length ${f.length} >>
stream
${f}
endstream`,`<< /Type /Annot /Subtype /Link /Rect [0 0 ${u} ${d}] /Border [0 0 0] /A << /S /URI /URI (https://sahanpramuditha.com) >> >>`)});let a=`%PDF-1.4
`,o=i.map((e,t)=>{let n=a.length;return a+=`${t+1} 0 obj
${e}
endobj
`,n}),s=a.length;return a+=`xref
0 ${i.length+1}
0000000000 65535 f 
${o.map(e=>`${String(e).padStart(10,`0`)} 00000 n 
`).join(``)}trailer
<< /Size ${i.length+1} /Root 1 0 R /Info 3 0 R >>
startxref
${s}
%%EOF`,new Blob([Uint8Array.from(a,e=>e.charCodeAt(0))],{type:`application/pdf`})}var cy=e=>document.getElementById(e),ly=class{audio=new AudioContext;out=new GainNode(this.audio,{gain:.8});noise;reel;constructor(){let e=this.audio;this.out.connect(new DynamicsCompressorNode(e)).connect(e.destination),this.noise=new AudioBuffer({length:e.sampleRate*2,sampleRate:e.sampleRate});let t=this.noise.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;this.reel=new GainNode(e,{gain:0}),this.reel.connect(this.out);let n=new GainNode(e,{gain:.5}),r=new OscillatorNode(e,{type:`square`,frequency:24});r.connect(new GainNode(e,{gain:.5})).connect(n.gain);let i=new AudioBufferSourceNode(e,{buffer:this.noise,loop:!0});i.connect(new BiquadFilterNode(e,{type:`bandpass`,frequency:1500,Q:.7})).connect(n).connect(new GainNode(e,{gain:.1})).connect(this.reel);let a=new OscillatorNode(e,{type:`triangle`,frequency:72});a.connect(new GainNode(e,{gain:.06})).connect(this.reel),[r,i,a].forEach(e=>e.start())}puff(e,t,n,r,i=`bandpass`,a=0){let o=this.audio,s=o.currentTime+.01+e,c=new AudioBufferSourceNode(o,{buffer:this.noise,loop:!0}),l=new GainNode(o,{gain:0});l.gain.setValueAtTime(a?1e-4:n,s),a&&l.gain.linearRampToValueAtTime(n,s+a),l.gain.exponentialRampToValueAtTime(1e-4,s+t),c.connect(new BiquadFilterNode(o,{type:i,frequency:r})).connect(l).connect(this.out),c.start(s,Math.random()),c.stop(s+t)}tone(e,t,n,r,i,a=`sine`){let o=this.audio,s=o.currentTime+.01+n,c=new OscillatorNode(o,{type:a,frequency:e});c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(t,s+r);let l=new GainNode(o,{gain:0});l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(i,s+Math.min(.012,r/4)),l.gain.exponentialRampToValueAtTime(1e-4,s+r),c.connect(l).connect(this.out),c.start(s),c.stop(s+r+.03)}print(){for(let e=0;e<9;e++)this.puff(1.3+e*.12,.07,.16,2300+e%2*400)}tear(){for(let e=0;e<9;e++)this.puff(e*.022,.05,.22,3200+e*260,`highpass`)}dim(){this.puff(0,.05,.14,700),this.tone(120,70,0,.14,.12)}sit(){this.puff(0,.3,.14,420,`lowpass`,.05)}curtain(){this.puff(0,3.1,.085,900,`bandpass`,.9),this.tone(58,64,0,3,.05,`triangle`)}count(e){this.tone(e?1e3:660,e?1e3:660,0,.12,.07)}run(e,t=.55){this.reel.gain.setTargetAtTime(e?t:0,this.audio.currentTime,.35)}wake(){this.audio.resume()}close(){this.out.gain.setTargetAtTime(0,this.audio.currentTime,.15),setTimeout(()=>void this.audio.close(),900)}},J=e=>document.getElementById(e),uy=`:host{all:initial;display:block}*{box-sizing:border-box;margin:0}[hidden]{display:none!important}.scroll{overscroll-behavior:contain;scrollbar-width:thin;width:100%;height:100%;overflow:hidden auto;container-type:size}.site{--first:clamp(740px, 100cqh, 900px);--pad:56px;--body:"Hanken Grotesk Variable", sans-serif;background:var(--bg);min-height:100%;color:var(--ink);font:400 17px/1.55 var(--body);-webkit-font-smoothing:antialiased;position:relative}.site :is(h1,h2,h3){font-family:var(--type);text-wrap:balance;font-weight:400;line-height:1.08}.site p{text-wrap:pretty}img{object-fit:cover;width:100%;height:100%;display:block}button,input,select{font:inherit;color:inherit}button{cursor:pointer;background:0 0;border:0;padding:0}:focus-visible{outline-offset:3px;outline:2px solid}ul,ol{padding:0;list-style:none}fieldset{border:0;min-width:0;padding:0}i,em{font-style:normal}header{padding:0 var(--pad);align-items:center;gap:32px;display:flex}nav{gap:28px;display:flex}nav button,.bag{white-space:nowrap;min-height:44px}nav button:hover,.bag:hover{text-underline-offset:.35em;text-decoration:underline}.mark{font:400 26px/1.2 var(--type);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.do{min-height:52px;padding:0 26px;font-weight:600;transition:background .25s,color .25s}.chips{flex-wrap:wrap;gap:8px;display:flex}.row{flex-wrap:wrap;justify-content:space-between;align-items:end;gap:16px;margin-bottom:32px;display:flex}[role=status]:not(:empty){margin-top:12px;font-size:15px}footer{padding:40px var(--pad) 56px;grid-template-columns:2fr repeat(3,auto);align-items:baseline;gap:12px 48px;display:grid}.goods{gap:40px 24px;display:grid}.goods li>div{justify-content:space-between;gap:12px;margin-top:14px;display:flex}.goods b{font-weight:600}.shop{--bg:#f1efeb;--ink:#23262b;--type:"Hedvig Letters Serif", serif}.shop header{height:76px}.shop nav{margin-left:auto}.shop .bag i{background:var(--ink);color:#fff;border-radius:13px;place-items:center;min-width:26px;height:26px;margin-left:6px;font-size:14px;display:inline-grid}.shop .hero{height:calc(var(--first) - 76px);margin:0 24px;position:relative;overflow:hidden}.shop .hero img{object-position:50% 30%}.shop .hero div{color:#fff;width:520px;position:absolute;bottom:40px;left:40px}.shop h1{letter-spacing:-.02em;font-size:68px;line-height:1}.shop .hero p{max-width:21em;margin:18px 0 26px;font-size:19px}.shop .do{color:var(--ink);background:#fff}.shop .do:hover{background:#d9e4f2}.shop h2{letter-spacing:-.015em;font-size:42px}.things{padding:96px var(--pad)}.shop .chips button{border:1px solid #b9b6af;min-height:40px;padding:0 16px}.shop .chips [aria-pressed=true]{border-color:var(--ink);background:var(--ink);color:#fff}.shop .goods{grid-template-columns:repeat(3,1fr)}.shop .goods img{aspect-ratio:1/1.1;height:auto}.shop .goods p{color:#63666b}.goods button{border-bottom:1px solid;min-height:30px;margin-top:6px;font-weight:600}.about{background:#dcdfe0;grid-template-columns:1.15fr 1fr;display:grid}.about img{min-height:600px}.about>div{padding:56px var(--pad);align-self:center}.about p{margin:18px 0 30px}.about dl div{border-top:1px solid #a9aeb0;grid-template-columns:110px 1fr;padding:14px 0;display:grid}.about dt{font-weight:600}.about dd{margin:0}.cafe{--bg:#fff6f4;--ink:#3b0f17;--type:"Gloock", serif;--deep:#5a1420;--rose:#f3b8b4}.cafe .hero{height:var(--first);background:var(--deep);color:#ffe9e4;grid-template-rows:92px 1fr auto;grid-template-columns:1.12fr 1fr;display:grid;position:relative}.cafe .hero img{grid-area:1/2/4/3;min-height:0}.cafe .hero header{grid-area:1/1;justify-content:space-between}.cafe .say{padding:0 var(--pad);align-self:center}.cafe h1{color:var(--rose);letter-spacing:-.015em;font-size:88px;line-height:.98}.cafe .say p{max-width:24em;margin:26px 0 32px;font-size:20px}.acts{flex-wrap:wrap;gap:12px;display:flex}.cafe .do{background:var(--rose);color:var(--deep);border-radius:26px}.cafe .do:hover{background:#fff}.also{border:1px solid #ffe9e480;border-radius:26px;min-height:52px;padding:0 26px;font-weight:600}.also:hover{border-color:#fff}.cafe .hours{padding:0 var(--pad) 34px}.cafe .hours b{color:var(--rose);margin-right:10px}.menu{padding:104px var(--pad);grid-template-columns:1fr 1.25fr;align-items:center;gap:72px;display:grid}.menu .pics img{aspect-ratio:5/6;border-radius:300px 300px 0 0;height:auto}.cafe h2{font-size:52px}.tabs{gap:28px;margin:22px 0 14px;display:flex}.tabs button{color:#8d5a5c;min-height:44px;font-size:19px;font-weight:600}.tabs [aria-pressed=true]{color:var(--ink);box-shadow:inset 0 -3px #d0505a}.menu li{grid-template-columns:auto 1fr auto;align-items:baseline;gap:0 12px;padding:14px 0;display:grid}.menu li b{font:400 23px/1.3 var(--type)}.menu li i{border-bottom:2px dotted #d9a9a6}.menu li p{color:#7d4d50;grid-column:1/-1}.table{min-height:620px;padding:56px var(--pad);align-items:center;display:grid;position:relative}.table>img{position:absolute;inset:0}.cafe .card{background:var(--bg);border-radius:6px;justify-self:end;width:430px;padding:36px;position:relative}.cafe .card h2{font-size:40px}.cafe legend{padding:20px 0 10px;font-weight:600}.cafe .chips button{border:1px solid #dcb1ae;border-radius:23px;min-width:46px;min-height:46px;padding:0 12px}.cafe .chips [aria-pressed=true]{border-color:var(--deep);background:var(--deep);color:#fff}.cafe .card .do{background:var(--deep);color:#fff;width:100%;margin-top:26px}.salon{--bg:#0b1c35;--ink:#e9edf3;--type:"Tenor Sans", sans-serif;--gold:#e0a43c}.salon header{z-index:2;justify-content:space-between;height:92px;position:absolute;inset:0 0 auto}.salon .hero{height:var(--first);position:relative;overflow:hidden}.salon .hero>img{object-position:50% 78%;width:67%;position:absolute;left:33%;-webkit-mask:linear-gradient(90deg,#0000,#000 26%);mask:linear-gradient(90deg,#0000,#000 26%)}.salon .hero:after{content:"";background:linear-gradient(#0b1c35d0,#0b1c3500);height:200px;position:absolute;inset:0 0 auto}.salon h1{z-index:1;left:var(--pad);letter-spacing:-.03em;width:6.2em;font-size:92px;line-height:1;position:absolute;top:21%}.salon .card{z-index:1;left:var(--pad);grid-template-columns:1.05fr 1fr;gap:18px 32px;width:620px;display:grid;position:absolute;bottom:48px}.salon legend{color:#a9b6c8;padding:0 0 8px;font-size:15px}.salon .card fieldset:first-child{grid-row:span 2}.lines button{text-align:left;border-top:1px solid #ffffff2e;justify-content:space-between;align-items:center;width:100%;min-height:54px;display:flex}.lines button:last-child{border-bottom:1px solid #ffffff2e}.lines b{font-weight:500}.lines span{color:#a9b6c8;font-size:15px}.lines [aria-pressed=true] b{color:var(--gold)}.lines [aria-pressed=true] b:before{content:"✓ "}.salon .chips{gap:6px}.salon .chips button{background:#0b1c3599;border:1px solid #ffffff3d;min-height:44px;padding:0 11px}.salon .days button{text-align:center;flex:1;padding:6px 0;line-height:1.2;display:grid}.salon .days span{font-size:13px}.salon .days b{font-size:19px;font-weight:500}.salon .chips [aria-pressed=true]{border-color:var(--gold);background:var(--gold);color:#14243d}.salon .do{background:var(--gold);color:#14243d}.salon .do:hover{background:#f4c46d}.salon .card .do{grid-column:1/-1}.salon .card [role=status]{grid-column:1/-1;margin:0}.salon h2{letter-spacing:-.02em;font-size:48px}.care{padding:104px var(--pad);color:#14243d;background:#eef0f2;grid-template-columns:1fr 1.7fr;gap:64px;display:grid}.care p{margin-top:16px}.care li{border-top:1px solid #b9c2cd;grid-template-columns:1fr 100px 150px;align-items:baseline;padding:20px 0;display:grid}.care li b{font:400 25px/1.3 var(--type)}.care li em{text-align:right;font-weight:600}.us{grid-template-columns:1fr 1fr 1.1fr;display:grid}.us img{height:560px}.us div{padding:40px var(--pad);align-self:center}.us p{margin:18px 0 28px}.wide{height:520px;position:relative}.wide h2{right:var(--pad);font-size:64px;position:absolute;bottom:48px}.clothes{--bg:#fff;--ink:#15171a;--type:"Familjen Grotesk", sans-serif;--pad:32px}.clothes header{grid-template-columns:1fr auto 1fr;height:72px;display:grid}.clothes .mark{font:600 28px/1.2 var(--type);letter-spacing:-.03em;text-align:center}.clothes .bag{justify-self:end}.clothes .hero{height:calc(var(--first) - 72px);grid-template-columns:1fr 1fr;display:grid;position:relative}.clothes .hero img{height:calc(var(--first) - 72px);object-position:50% 100%}.clothes h1{left:calc(var(--pad) - 8px);color:#7c2f1d;font:600 158px/.84 var(--type);letter-spacing:-.06em;position:absolute;top:34px}.clothes h1 span{display:block}.clothes .hero .do{left:var(--pad);background:var(--ink);color:#fff;position:absolute;bottom:32px}.clothes .do:hover{background:#b7472b}.clothes h2{font:600 52px/1 var(--type);letter-spacing:-.045em}.new{padding:80px var(--pad)}.clothes .chips{gap:22px}.clothes .chips button{color:#6b6f75;min-height:44px;font-size:19px}.clothes .chips [aria-pressed=true]{color:var(--ink);text-underline-offset:.35em;text-decoration:underline 2px}.clothes .goods{grid-template-columns:repeat(4,1fr);gap:40px 12px}.clothes .goods img{aspect-ratio:640/820;height:auto}.dots{gap:6px;margin:8px 0 4px;display:flex}.dots i{border:1px solid #0003;border-radius:50%;width:18px;height:18px}.cloth{height:640px;position:relative}.cloth div{right:var(--pad);background:#fff;width:430px;padding:32px;position:absolute;bottom:32px}.cloth p{margin-top:14px}.facts{padding:56px var(--pad);grid-template-columns:repeat(3,1fr);gap:24px;display:grid}.facts b{font:600 22px/1.4 var(--type);display:block}.clothes footer{background:var(--ink);color:#fff}.clothes footer .mark{text-align:left}.guests{--bg:#f4f7f3;--ink:#10332f;--type:"Marcellus", serif}.guests .hero{height:var(--first);color:#fff;text-align:center;grid-template-rows:96px 1fr auto;display:grid;position:relative}.guests .hero>img{object-position:50% 60%;position:absolute;inset:0}.guests .hero:after{content:"";background:linear-gradient(#06201ec9,#06201e40 34% 62%,#06201eb8);position:absolute;inset:0}.guests .hero>:not(img){z-index:1;position:relative}.guests header{grid-template-columns:1fr auto 1fr;display:grid}.guests header nav:last-child{justify-content:end}.guests .mark{font-size:32px}.guests h1{place-self:center;max-width:9.5em;font-size:86px;line-height:1.04}.guests .card{margin:0 var(--pad) 40px;color:var(--ink);text-align:left;background:#fff;grid-template-columns:1fr 1fr 1fr auto;display:grid}.guests label{color:#48645f;border-right:1px solid #cfdad4;padding:14px 22px;font-size:14px;display:grid}.guests :is(input,select){width:100%;min-height:34px;color:var(--ink);color-scheme:light;background:0 0;border:0;padding:0;font-size:18px;font-weight:500}.guests .do{color:var(--ink);background:#c9e265;padding:0 34px}.guests .do:hover{background:#dcf086}.guests .card [role=status]:not(:empty){border-top:1px solid #cfdad4;grid-column:1/-1;margin:0;padding:12px 22px}.hello{padding:96px var(--pad) 72px;grid-template-columns:1fr 1fr;gap:56px;display:grid}.guests h2{font-size:48px}.hello p{font-size:20px}.rooms{padding:0 var(--pad) 104px;grid-template-columns:1.35fr 1fr 1fr;gap:20px;display:grid}.rooms img{height:380px}.rooms div{margin-top:16px}.rooms h3{font-size:27px}.rooms .cost b{font-weight:600}.near{padding:96px var(--pad);color:#eaf4ee;background:#0f3b38;grid-template-columns:1.1fr repeat(3,1fr);align-items:end;gap:20px;display:grid}.near div{align-self:start;padding-right:20px}.near div p{margin-top:14px}.near img{height:360px}.near figcaption{margin-top:12px}.water{grid-template-columns:1fr 1fr;display:grid}.water img{height:520px}.water div{padding:48px var(--pad);align-self:center}.water p{margin:16px 0 28px;font-size:19px}.repair{--bg:#fff;--ink:#10151b;--type:"Barlow Condensed", sans-serif;--blue:#4db5f0}.repair :is(h1,h2,h3),.repair .mark{letter-spacing:-.01em;font-weight:600}.repair header{z-index:2;color:#fff;height:88px;position:absolute;inset:0 0 auto}.repair .mark{font-size:32px}.repair nav{margin-left:auto}.repair .call{border:1px solid #ffffff80;min-height:46px;padding:0 20px;font-weight:600}.repair .call:hover{color:var(--ink);background:#fff}.repair .hero{height:var(--first);color:#fff;background:#0b0e11;position:relative}.repair .hero>img{object-position:0 50%;width:78%;position:absolute;left:22%}.repair .hero:after{content:"";background:linear-gradient(90deg,#0b0e11 24%,#0b0e1100 62%),linear-gradient(#0b0e11e0,#0b0e1100 26%);position:absolute;inset:0}.repair .say{z-index:1;left:var(--pad);width:560px;position:absolute;bottom:48px}.repair h1{font-size:80px;line-height:.94}.repair .card{color:var(--ink);background:#fff;margin-top:32px;padding:26px}.repair legend{padding:0 0 8px;font-weight:600}.repair fieldset+fieldset{margin-top:18px}.repair .chips button{background:#e9edf0;min-height:44px;padding:0 15px;font-weight:500}.repair .chips [aria-pressed=true]{background:var(--ink);color:#fff}.repair .do{background:var(--blue);color:#06131d}.repair .do:hover{background:#86cff7}.repair .card .do{width:100%;margin-top:20px}.repair h2{font-size:60px;line-height:.95}.track{padding:88px var(--pad);background:var(--blue);color:#06131d;grid-template-columns:1fr 1fr;align-items:center;gap:72px;display:grid}.track p{margin:14px 0 22px}.track form{align-items:end;gap:10px;display:flex}.track label{flex:1;font-weight:600}.track input{width:100%;min-height:52px;font:600 24px/1 var(--type);background:#fff;border:0;margin-top:6px;padding:0 16px}.track .do{color:#fff;background:#06131d}.track .do:hover{background:#1f3444}.track li{font:600 27px/32px var(--type);opacity:.5;padding:0 0 26px 48px;position:relative}.track li:last-child{padding-bottom:0}.track li:before{content:"";border:3px solid #06131d;border-radius:50%;width:32px;height:32px;position:absolute;top:0;left:0}.track li:not(:last-child):after{content:"";background:#06131d;width:3px;position:absolute;top:32px;bottom:0;left:14.5px}.track li.done{opacity:1}.track li.done:before{content:"✓";color:#fff;font:600 16px/1 var(--body);background:#06131d;place-items:center;display:grid}.track li.now{opacity:1}.track li.now:before{background:radial-gradient(#06131d 38%,#0000 42%)}.fix{padding:96px var(--pad);grid-template-columns:repeat(3,1fr);gap:28px 24px;display:grid}.fix h2{grid-column:1/-1}.fix img{height:270px}.fix h3{margin:16px 0 4px;font-size:32px}.scope{color:#fff;background:#0b0e11;grid-template-columns:1.2fr 1fr;display:grid}.scope img{height:520px}.scope div{padding:48px var(--pad);align-self:center}.scope p{margin-top:18px;font-size:19px}@container (width<=760px){.site{--pad:20px;font-size:16px}header nav{display:none}.mark{font-size:24px}.site h2{font-size:36px}footer{grid-template-columns:1fr;gap:4px;padding-block:32px 40px}footer .mark{margin-bottom:8px}.row{margin-bottom:22px}.site :is(.about,.menu,.care,.us,.hello,.rooms,.water,.track,.fix,.scope,.facts){grid-template-columns:1fr;gap:26px;padding-block:60px}.site :is(.about,.us,.water,.scope){gap:0;padding:0}.site :is(.about,.us,.water,.scope) img{height:320px;min-height:0}.site :is(.about,.us,.water,.scope)>div{padding:36px var(--pad) 44px}.shop header{justify-content:space-between;height:62px}.shop .hero{height:600px;margin:0}.shop .hero img{object-position:62% 50%}.shop .hero:after{content:"";background:linear-gradient(#0000,#1b1d20d9 70%);position:absolute;inset:40% 0 0}.shop .hero div{z-index:1;width:auto;bottom:28px;left:20px;right:20px}.shop h1{font-size:46px}.shop .goods,.clothes .goods{grid-template-columns:1fr 1fr;gap:28px 12px}.goods li>div{margin-top:10px;display:block}.goods li>div :is(b,span){display:block}.things,.new{padding-block:56px}.cafe .hero{grid-template-rows:62px 270px auto auto;grid-template-columns:1fr;height:auto}.cafe .hero img{object-position:50% 82%;grid-area:2/1}.cafe .say{padding-top:28px}.cafe h1{font-size:50px}.cafe .say p{margin:14px 0 20px;font-size:17px}.cafe .hours{padding-block:22px 26px}.cafe .also,.cafe .hero .do{min-height:48px;padding:0 20px}.menu .pics{width:62%}.table{min-height:0;padding:200px 0 0}.table>img{height:240px}.cafe .card{width:auto;padding:28px var(--pad) 36px;border-radius:0;justify-self:stretch}.salon header{height:62px}.salon .hero{height:auto;padding:300px var(--pad) 40px}.salon .hero>img{object-position:50% 86%;width:100%;height:400px;top:0;left:0;-webkit-mask:linear-gradient(#000 50%,#0000);mask:linear-gradient(#000 50%,#0000)}.salon h1{font-size:56px;position:relative;top:0;left:0}.salon .card{grid-template-columns:1fr;width:auto;margin-top:24px;position:relative;bottom:0;left:0}.care li{grid-template-columns:1fr auto}.care li em{text-align:left;grid-column:1/-1}.us img:nth-child(2){display:none}.wide{height:380px}.wide h2{left:var(--pad);font-size:44px;bottom:28px}.clothes header{grid-template-columns:1fr auto;height:60px}.clothes .mark{text-align:left;font-size:25px}.clothes .hero,.clothes .hero img{height:600px}.clothes .hero{grid-template-columns:1fr}.clothes .hero img:nth-child(2){display:none}.clothes h1{font-size:96px;top:26px;left:16px}.clothes .hero .do{bottom:20px;left:20px;right:20px}.cloth{height:auto}.cloth img{height:300px}.cloth div{width:auto;padding:32px var(--pad);position:static}.guests .hero{grid-template-rows:70px 1fr auto;height:auto;min-height:640px}.guests header{padding-top:18px;display:block}.guests .mark{font-size:27px}.guests h1{padding:40px 16px;font-size:52px}.guests .card{grid-template-columns:1fr 1fr;margin:0 14px 20px}.guests label{border-bottom:1px solid #cfdad4;padding:10px 14px}.guests label:nth-child(3){grid-column:1/-1}.guests :is(input,select){font-size:16px}.guests .card .do{grid-column:1/-1}.hello{gap:14px;padding-block:56px 36px}.hello p{font-size:17px}.rooms{padding-top:0}.rooms img{height:240px}.near{scrollbar-width:none;grid-template-columns:repeat(3,78%);gap:12px;padding-block:56px;overflow:auto hidden}.near div{grid-column:1/-1;width:calc(100cqw - 40px);padding:0 0 10px;position:sticky;left:0}.repair header{height:62px}.repair .call{white-space:nowrap;min-height:40px;margin-left:auto;padding:0 14px;font-size:15px}.repair .hero{height:auto;padding:250px 0 0}.repair .hero>img{object-position:60% 50%;width:100%;height:330px;top:0;left:0}.repair .hero:after{background:linear-gradient(#0b0e11b0,#0b0e1100 80px 170px,#0b0e11 320px)}.repair .say{width:auto;padding:0 var(--pad) 28px;position:relative;bottom:0;left:0}.repair h1{font-size:64px}.repair .card{margin-top:20px;padding:20px}.fix img{height:220px}}@media (hover:none){.scroll{scrollbar-width:none}}`,dy=`Your business`;function fy(e,t){let n=e.attachShadow({mode:`open`}),r=document.createElement(`style`);r.textContent=uy;let i=document.createElement(`div`);i.className=`scroll`,n.append(r,i);let a=dy,o=``,s=()=>i.querySelectorAll(`[data-n]`).forEach(e=>e.textContent=a),c=(e,t)=>[...e.querySelectorAll(t)],l=(e,t,n)=>c(e,t).forEach(e=>e.setAttribute(`aria-pressed`,String(e===n))),u=e=>{l(e.closest(`[data-filter]`),`[data-show]`,e),c(i,`[data-kind]`).forEach(t=>t.hidden=e.dataset.show!==`all`&&t.dataset.kind!==e.dataset.show)},d=e=>c(i,`[data-steps] li`).forEach((t,n)=>t.className=n<e?`done`:n===e?`now`:``);return i.addEventListener(`click`,e=>{let n=e.target.closest(`button`);if(!n)return;if(n.dataset.press&&u(i.querySelector(`[data-show="${n.dataset.press}"]`)),n.dataset.show&&u(n),n.dataset.tab){let e=n.closest(`[data-tabs]`);l(e,`[data-tab]`,n),c(e,`[data-of]`).forEach(e=>e.hidden=e.dataset.of!==n.dataset.tab)}let r=n.closest(`[data-pick]`);if(r){l(r,`button`,n);let e=r.closest(`form`),t=e.querySelector(`[data-picked="${c(e,`[data-pick]`).indexOf(r)}"]`);t&&(t.textContent=n.dataset.value??n.textContent)}if(n.hasAttribute(`data-add`)){let e=i.querySelector(`[data-bag]`);e.textContent=String(Number(e.textContent)+1),n.textContent=`Added`,setTimeout(()=>n.textContent=`Add to bag`,1400)}if(n.dataset.go){let e=i.querySelector(`[data-at="${n.dataset.go}"]`);i.scrollTo({top:e?.offsetTop??0,behavior:t?`auto`:`smooth`})}}),i.addEventListener(`submit`,e=>{e.preventDefault();let t=e.target;t.dataset.say?t.querySelector(`[role="status"]`).textContent=t.dataset.say:d((Number(t.querySelector(`input`).value)||0)%4)}),i.addEventListener(`keydown`,e=>e.key!==`Escape`&&e.stopPropagation()),{show(e){if(e===o)return;let t=document.querySelector(`template[data-sample="${e}"]`);if(!t)return;o=e,i.replaceChildren(document.importNode(t.content,!0)),i.scrollTop=0,s();let n=i.querySelector(`[data-steps]`);n&&d(Number(n.dataset.steps))},name(e){a=e.trim()||dy,s()}}}var Y=e=>document.getElementById(e),py=`shop-systems`;function my(){let e=e=>[...document.querySelectorAll(`[data-panel="${e}"] [data-word]`)].map(e=>e.dataset.word);return{products:[...document.querySelectorAll(`[data-product]`)].map(e=>({id:e.dataset.product,name:e.dataset.name})),steps:e(`steps`),always:e(`always`)}}var hy=e=>e===`demo`||e===`steps`||e===`always`,gy=e=>document.getElementById(e),_y=e=>[...i0(e.replace(/\p{Extended_Pictographic}|\ufe0f/gu,``))].slice(0,40).join(``).trim();function e2({words:e,birthday:t,from:n,line:r},i){let a=new URLSearchParams({[t?`birthday`:`sky`]:e});return n&&a.set(`from`,n),t&&r&&a.set(`line`,r),`${i}/#${a.toString().replace(/\+/g,`%20`)}`}function t2(e){let t=e.startsWith(`#birthday=`);if(!t&&!e.startsWith(`#sky=`))return null;let n=new URLSearchParams(e.slice(1)),r=t?r0(n.get(`birthday`)??``):_y(n.get(`sky`)??``);return r?{words:r,birthday:t,from:r0(n.get(`from`)??``),line:t?i0(n.get(`line`)??``):``}:null}function n2({city:e,sound:t,free:n,clear:r}){let i=document.documentElement,a=gy(`message`),[o,s,c,l]=[gy(`message-words`),gy(`message-line`),gy(`message-from`),gy(`message-note`)],[u,d,f]=[gy(`sky-greeting`),gy(`show-stop`),gy(`message-copy`)],p=[...a.querySelectorAll(`[name="message-kind"]`)],m=document.body.dataset.site,h=null,g=null;function _(n){if(h)return;h=g=n,t.hush(!0),r(),i.classList.add(`showing`);let{birthday:a,from:o,line:s}=n;u.querySelector(`p`).textContent=a?[s?`“${s}”`:`Happy birthday, ${n.words}.`,o&&`From ${o}`].filter(Boolean).join(` `):o?`From ${o}`:``,e.startSky({words:n.words,birthday:a,onTime:(e,t)=>u.classList.toggle(`is-on`,e>=t.greeting&&e<t.home+1.5),onEnd(){h=null,t.hush(!1),u.classList.remove(`is-on`),i.classList.remove(`showing`)}}),d.focus({preventScroll:!0})}d.addEventListener(`click`,()=>h&&e.stopShow()),addEventListener(`keydown`,t=>t.key===`Escape`&&h&&e.stopShow()),gy(`sky-again`).addEventListener(`click`,()=>{e.stopShow(),g&&_(g)});let v=()=>p.find(e=>e.checked).value===`birthday`,y=(e,t=!1)=>{l.textContent=e,l.classList.toggle(`is-said`,!!e),l.classList.toggle(`is-link`,t)},b=()=>{let e=v();gy(`message-ask`).textContent=e?`Your friend’s name`:`Your words`,o.placeholder=e?`Their name`:`Up to 40 letters`,o.maxLength=e?18:40,o.autocapitalize=e?`words`:`sentences`,gy(`message-extra`).hidden=!e,gy(`message-title`).textContent=e?`Send a birthday flight`:`Write in the sky`,f.textContent=`Copy the link`,o.removeAttribute(`aria-invalid`),y(``)},x=()=>{let e=v(),t=e?r0(o.value):_y(o.value);return t?{words:t,birthday:e,from:r0(c.value),line:e?i0(s.value):``}:(y(e?`Write their name first.`:`Write a few words first.`),o.setAttribute(`aria-invalid`,`true`),o.focus(),null)},S=t=>{h&&e.stopShow(),r(),p.forEach(e=>e.checked=e.value===`birthday`===t),b(),a.showModal(),o.focus()};document.querySelectorAll(`[data-message]`).forEach(e=>e.addEventListener(`click`,()=>S(e.dataset.message===`birthday`))),gy(`sky-write`).addEventListener(`click`,()=>S(!!g?.birthday)),gy(`message-close`).addEventListener(`click`,()=>a.close()),a.addEventListener(`click`,e=>e.target===a&&a.close()),gy(`message-form`).addEventListener(`input`,b),gy(`message-form`).addEventListener(`submit`,e=>{e.preventDefault();let t=x();t&&(a.close(),_(t))}),f.addEventListener(`click`,async()=>{let e=x();if(!e)return;let t=e2(e,m);try{await navigator.clipboard.writeText(t),f.textContent=`Copied`,y(e.birthday?`Now send it to ${e.words}.`:`Now send it to someone.`)}catch{y(t,!0),getSelection()?.selectAllChildren(l)}}),gy(`message-whatsapp`).addEventListener(`click`,e=>{let t=x();if(!t)return e.preventDefault();e.currentTarget.href=`https://wa.me/?text=${encodeURIComponent(`${t.birthday?`Happy birthday, ${t.words}!`:`I wrote you something in the sky.`} ${e2(t,m)}`)}`});let C=t2(location.hash);addEventListener(`hashchange`,()=>C=t2(location.hash)??C),setInterval(()=>{if(!C||!n()||!i.classList.contains(`arrived`)||document.hidden)return;let e=C;C=null,_(e)},700)}var r2=pr({}),X=e=>document.getElementById(e),Z=document.documentElement,i2=JSON.parse(X(`city-data`).textContent),a2=i2.filter(e=>e.tour&&e.open).sort((e,t)=>e.order-t.order),o2=new Map(i2.map(e=>[e.id,e])),s2=X(`panel`),c2=X(`places`),l2=X(`card`),u2=X(`desk`),d2=new ph,f2=matchMedia(`(prefers-reduced-motion: reduce)`).matches,p2=g1,Q=null,m2,$=null,h2=null,g2=e=>e?`/${e}/`:`/`,_2=()=>location.pathname.replace(/^\/|\/$/g,``),e4=()=>_2().match(/^cinema[/-](.+)$/)?.[1]??null,t4=()=>{let e=e4()?`cinema`:_2();return o2.has(e)?e:null};function n4(){let e=_3?.inset()??e6?.inset();if(e)return e;if(l6)return{left:0,right:0,bottom:innerHeight-X(`photo`).getBoundingClientRect().top};if(t3&&!t3.box.hidden){let{top:e,left:t}=t3.box.getBoundingClientRect();return innerWidth<=760?{left:0,right:0,bottom:innerHeight-e}:{left:innerWidth*.2,right:innerWidth-t,bottom:innerHeight*.06}}if(c4&&innerWidth>760)return{left:innerWidth*.06,right:l2.offsetWidth+30,bottom:innerHeight*.14};if(innerWidth<=760){let e=s2.hidden?X(`intro`):l2.hidden?s2:l2;return{left:0,right:0,bottom:Math.max(0,innerHeight-e.getBoundingClientRect().top-30)}}return s2.hidden?{left:innerWidth*.08,right:0,bottom:innerHeight*.08}:{left:innerWidth*($===`signal-tower`?.4:$===`shop`?.34:.2),right:0,bottom:innerHeight*.14}}function r4(e){let t=a2.findIndex(e=>e.id===$);return t<0?a2[e>0?0:a2.length-1]:a2[(t+e+a2.length)%a2.length]}function i4(){for(let[e,t]of[[`previous`,-1],[`next`,1]]){let n=r4(t),r=X(e);r.href=g2(n.id),r.dataset.place=n.id,delete r.dataset.room,r.querySelector(`b`).textContent=n.name;let i=o2.get($??``)?.open;r.hidden=a2.length<2&&(i||t<0)||a2.length===2&&t<0,t>0&&(r.querySelector(`span`).textContent=i?`Next`:`Open now`)}}function a4(e,{push:t=!0,focus:n=!0,outside:r=!1}={}){e&&Z.classList.contains(`opening`)&&(pb++,fb?.clear(),fb=null,Q?.rest(!1),Z.classList.remove(`opening`,`landed`),Z.classList.add(`arrived`)),$===`clock-tower`&&e!==$&&m2?.leave(),$=e,h2=null,g6(!1),e!==`cinema`&&_3?.at(!1),e6?.at(!1);let i=e?o2.get(e):null;document.querySelectorAll(`[data-article]`).forEach(t=>t.hidden=t.dataset.article!==e),s2.hidden=!i,s2.scrollTop=0,X(`intro`).hidden=!!i,Z.classList.toggle(`visiting`,!!i),(t||!e4())&&(document.title=i?`${i.name} · ${p2}`:_1),t&&history.pushState(null,``,g2(e)),o4(),i4(),function(){let e=rb??`live`;e!==ib&&ab(e)}(),t3?.show(e===`secret-lair`&&!!Q),e===`secret-lair`&&t3?.known?setTimeout(()=>$===e&&i3(),2600):e!==`secret-lair`&&a3(),Z.classList.toggle(`at-hatch`,!!t3&&!t3.box.hidden),Z.classList.toggle(`at-signal`,e===`signal-tower`),i?(Q?.showPlace(i.id,n4(),r),n&&s2.querySelector(`[data-article="${e}"] :is(h1, h2)`)?.focus({preventScroll:!0})):Q?.showOverview(n4()),e===`cinema`&&_3?.at(!0),e===`shop`&&e6?.at(!0)}function o4(){let e=s2.querySelector(`[data-article="${$}"]`);e?.classList.toggle(`is-in-room`,!!h2),e?.querySelectorAll(`[data-in-room]`).forEach(e=>e.classList.toggle(`is-here`,e.dataset.inRoom===h2)),X(`leave`).textContent=h2?`Go outside`:`Back to the city`}function s4(e){if(h2!==e){if(g6(!1),h2=e,o4(),o2.get($).things.some(t=>t.view===`sky`&&t.room===e)&&f4().catch(()=>d4=null),e){let t=o2.get($).rooms,n=t.findIndex(t=>t.id===e);for(let[e,r]of[[`previous`,-1],[`next`,1]]){let i=t[(n+r+t.length)%t.length],a=X(e);a.dataset.room=i.id,a.hidden=!1,a.querySelector(`span`).textContent=r>0?`Next`:`Previous`,a.querySelector(`b`).textContent=i.name}}else i4();Q?.enterRoom(e,n4()),e&&!l4&&Z.classList.add(`new-here`),e?s2.querySelector(`[data-article="${$}"] .is-here h3`)?.focus({preventScroll:!0}):s2.querySelector(`#things .tag--door`)?.focus({preventScroll:!0})}}var c4=null,l4=!1;function u4(){Z.classList.contains(`new-here`)&&(l4=!0,Z.classList.remove(`new-here`))}var d4=null,f4=()=>d4??=a(()=>import(`./telescope.BrDwNHOu.js`).then(e=>new e.Telescope(f2)),[]);function p4(e){let t=f4();Z.classList.add(`reading`);let n=[...s2.querySelectorAll(`#things button`)].find(e=>e===document.activeElement),r=async()=>{let r=await t.catch(()=>null);if(c4===e){if(!r)return h6(e);Q?.rest(!0),s6=!0,r.show(()=>{s6=!1,c4=null,Z.classList.remove(`reading`),Q?.rest(!1),Q?.focusThing(null),n?.focus({preventScroll:!0})})}};c4=e,Q?.lookThrough(e,()=>void r())||r()}var m4=null,h4=!1;async function g4(){if(h4||!Q)return;h4=!0,Z.classList.add(`diving`);let e=m4??=a(()=>import(`./undersea.B2jJTdq5.js`).then(e=>new e.Undersea(f2,d2)),__vite__mapDeps([0,1,2,3,4]));if(!await new Promise(e=>Q.dive(e))){Z.classList.remove(`diving`),h4=!1;return}let t=()=>{Q.rest(!1),Q.resurface(),Z.classList.remove(`diving`),h4=!1,X(`board-submarine`).focus({preventScroll:!0})},n=await e.catch(()=>m4=null);if(!n)return t();await n.show(()=>Q.rest(!0),t)}document.getElementById(`board-submarine`)?.addEventListener(`click`,()=>void g4());var _4=null;async function e3(){if(h4||!Q)return;h4=!0,Z.classList.add(`diving`);let e=()=>{Q.rest(!1),Z.classList.remove(`diving`),h4=!1,X(`museum-in`).focus({preventScroll:!0})},t=await(_4??=a(()=>import(`./museum.6uqRmrHI.js`).then(e=>new e.Museum(f2,d2)),__vite__mapDeps([5,6,1,3]))).catch(()=>_4=null);if(!t)return e();await t.show(Q.darkness,()=>Q.rest(!0),e)}document.getElementById(`museum-in`)?.addEventListener(`click`,()=>void e3());var t3=function({sound:e,city:t,typing:n,opened:r}){let i=document.getElementById(`lock`);if(!i)return null;let[a,o]=[[...lv(`lock-lamps`).children],lv(`lock-says`)],s=``,c=0,l=!1,u=!1;try{u=localStorage.getItem(`lair`)===`open`}catch{}let d=()=>a.forEach((e,t)=>{e.textContent=s[t]??``,e.classList.toggle(`is-on`,t<s.length)}),f=e=>{i.dataset.state=e,t()?.lockLamp(e)},p=()=>{s=``,d(),f(`wait`),l=!1};function m(){if(l=!0,s===`5727`){f(`right`),e.answer(!0),o.textContent=`Open. Mind your head.`,u=!0;try{localStorage.setItem(`lair`,`open`)}catch{}setTimeout(()=>{p(),o.textContent=``,r()},850);return}c++,f(`wrong`),e.answer(!1);let t=c1.findLast(e=>c>=e.after);o.textContent=s===`5709`?`Right runway, wrong end.`:t?t.text:s.startsWith(`57`)?`The first half is right.`:`Wrong PIN.`,setTimeout(p,950)}function h(t){l||(n(),t===`back`?s=s.slice(0,-1):s.length<4&&(s+=t,e.key(Number(t))),d(),s.length===4&&m())}i.addEventListener(`click`,e=>{let t=e.target.closest(`[data-key]`)?.dataset.key;t&&h(t)});let g=()=>!i.hidden&&getComputedStyle(i).visibility!==`hidden`&&!document.querySelector(`dialog[open]`);return addEventListener(`keydown`,e=>{if(!(!g()||e.ctrlKey||e.metaKey||e.altKey)){if(/^[0-9]$/.test(e.key))h(e.key);else if(e.key===`Backspace`)h(`back`);else return;e.preventDefault()}}),{box:i,get known(){return u},show(e){i.hidden=!e||u,lv(`climb-down`).hidden=!u,lv(`lock-hint`).hidden=u,e||(s=``),d()}}}({sound:d2,city:()=>Q,typing:()=>i3(),opened:()=>o3()}),n3=null,r3=!1;function i3(){!r3&&Q&&(r3=!0,(n3??=a(()=>import(`./lair.CUAlONUf.js`).then(e=>new e.Lair(f2,d2,i2)),__vite__mapDeps([7,1,8,2,3,4,9,10,11,12,13]))).then(e=>e.prepare()).catch(()=>r3=!1))}function a3(){r3&&!h4&&(r3=!1,n3?.then(e=>e.forget()).catch(()=>null))}function o3(){if(h4||!Q)return;h4=!0,Z.classList.add(`diving`),t3.show(!0),Z.classList.remove(`at-hatch`),d2.hatch(),i3();let e=!0,t=n3.then(async e=>(await e.prepare(),e)).catch(()=>n3=null);t.then(()=>e=!1);let n=e=>{if(e.down)r3=!1,c3();else{if(Q.rest(!1),Z.classList.remove(`diving`),h4=r3=!1,e.launch)return i6();if(e.to)return a4(e.to);Q.comeUp(),X(`climb-down`).focus({preventScroll:!0})}},r=async()=>{let e=await t;if(!e)return n({});await e.show(()=>Q.rest(!0),n)},i=!1;Q.goDown({ready:()=>!e,near(){i=!0,r()},done(e){if(!i){if(e)return void r();Z.classList.remove(`diving`),h4=!1,a3()}}})}document.getElementById(`climb-down`)?.addEventListener(`click`,o3);var s3=null;async function c3(){if(!Q)return;h4=!0,Z.classList.add(`diving`);let e=await(s3??=a(()=>import(`./blackbird.B7oLiYz-.js`).then(e=>new e.Blackbird(f2,d2)),__vite__mapDeps([14,1,12,15,16,17]))).catch(e=>(console.warn(`The hangar could not be opened.`,e),s3=null)),t=()=>{Q.rest(!1),Z.classList.remove(`diving`,`showing`),h4=!1,$===`secret-lair`&&Q.comeUp()};if(!e)return t();Q.rest(!0),await e.show({rest:e=>Q.rest(e),film:(e,t,n,r)=>void l3(e,t,n,r),stop:()=>Q.stopShow(!1),night:()=>Q.darkness,done:t})}async function l3(e,t,n,r){let[i,o,s]=[X(`delivery-step`),X(`delivery-end`),X(`show-stop`)],{buildRunway:c}=await a(async()=>{let{buildRunway:e}=await import(`./runway.Brmce4yT.js`);return{buildRunway:e}},__vite__mapDeps([18,1,11,17]));$&&a4(null,{focus:!1}),Z.classList.remove(`diving`),Z.classList.add(`showing`);let l=``,u=!1;Q.startRunway({build:c,home:e,plane:t,onTime(t,r){let a=e?t>r.words&&t<r.words+3?cp.home:``:t<r.scan?``:t<r.scan+3?cp.up:t<r.lock?``:t<r.go?cp.one:t<r.wait?cp.two:t<r.roll?cp.burn:t<r.roll+1.6?cp.go:``;a!==l&&(l=a,a&&(i.textContent=a),i.classList.toggle(`is-on`,!!a)),t>=r.clouds&&!u&&(u=!0,n())},onEnd(){[i,o].forEach(e=>e.classList.remove(`is-on`)),Z.classList.remove(`showing`),Z.classList.add(`diving`),r()}}),s.focus({preventScroll:!0})}var u3=null,d3=()=>{try{return localStorage.getItem(`night-eye`)!==null}catch{return!1}},f3=()=>X(`spy-free`).hidden=!d3();f3();async function p3(){h4=!0,Z.classList.add(`diving`);let e=e=>{if(Q.rest(!1),Z.classList.remove(`diving`),h4=!1,f3(),e===`letterbox`)a4(`home`,{outside:!0}),c6(`letterbox`),u3?.then(e=>e?.letter&&_6.begin(e.letter.name,e.letter.words));else{if(e)return e===`secret-lair`&&Q.setTime(`night`),a4(e);$===`signal-tower`&&(Q.outOfSignal(n4()),X(d3()?`spy-free`:`spy-start`).focus({preventScroll:!0}))}},t=await(u3??=a(()=>import(`./mission.C0qY6pQc.js`).then(e=>new e.Mission(f2,d2,Q)),__vite__mapDeps([19,13,1,20,6,3,9,4,15,16,8,2,21,12]))).catch(e=>(console.warn(`The satellite could not start.`,e),u3=null));return t||e(),{mission:t,back:e}}async function m3(){if(h4||!Q)return;let[e,t]=[!0,!1],{mission:n,back:r}=await p3();if(!n)return;n.prepare().then(()=>e=!1).catch(e=>{console.warn(`The mission could not start.`,e),t=!0,r()});let i=()=>{t=!0,n.show(()=>Q.rest(!0),r)};Q.enterSignal({ready:()=>!e,near:i,done(r){if(!t){if(r)return void(function t(){e?setTimeout(t,60):i()})();n.leave(),Z.classList.remove(`diving`),h4=!1}}})}async function h3(e=null){if(h4||!Q)return;let{mission:t,back:n}=await p3();if(t)try{await t.prepare(!1),await t.use(()=>Q.rest(!0),n,e)}catch(e){console.warn(`The satellite could not start.`,e),t.leave(),n()}}document.getElementById(`spy-free`)?.addEventListener(`click`,()=>void h3());function g3(e){let t=mv(location.hash);addEventListener(`hashchange`,()=>t=mv(location.hash)??t),setInterval(()=>{if(!t||h4||!e()||!Z.classList.contains(`arrived`)||document.hidden)return;let n=t;t=null,Z.classList.remove(`greeted`),h3(n)},500)}document.getElementById(`ship-out`)?.addEventListener(`click`,()=>X(`ship-news`).textContent=Q?.sendShip()??``),document.getElementById(`spy-start`)?.addEventListener(`click`,()=>void m3());var _3=function(e){if(!document.getElementById(`ticket`))return null;let t=document.documentElement,n=JSON.parse(J(`films-data`).textContent);for(let e of n)e.stills=[...document.querySelectorAll(`[data-exhibit="${e.project}"] .show-main img`)].map(e=>({src:e.dataset.src,words:e.alt}));let r=new Map(n.map(e=>[e.id,e])),i=J(`ticket`),o=J(`showings`),s=J(`shelf`),c=J(`trailer`),l=!1;c.addEventListener(`close`,()=>{J(`trailer-player`).replaceChildren(),l&&!e.sound.on&&J(`sound`).click(),l=!1});let u=null,d=null,f=null,p=!1,m=!1,h=()=>(e.sound.on&&(f??=new ly).wake(),e.sound.on?f:null),g=()=>d??=a(()=>import(`./cinema.CXg0xUWZ.js`).then(t=>{let n=new t.Cinema(e.still,e.sound,h,{showing:t=>e.address(t)});return document.querySelectorAll(`#hall-next [data-film]`).forEach(e=>e.addEventListener(`click`,()=>n.play(r.get(e.dataset.film)))),n}),__vite__mapDeps([22,1]));function _(n,a=!0){let o=n?r.get(n)??null:null;if(p||o===u)return;let s=u;u=o,a&&e.address(o?.id??null),t.classList.toggle(`at-booth`,!!o),i.classList.remove(`is-torn`,`is-out`),i.hidden=!o,o?(J(`ticket-title`).textContent=o.title,gh().then(()=>ng(J(`ticket-poster`),o)),J(`ticket-line`).textContent=o.file?o.line:`${o.line}. The film is on its way, and stills are showing until then.`,J(`ticket-when`).textContent=`${a_().text} in Sri Lanka`,i.offsetWidth,i.classList.add(`is-out`),h()?.print(),e.city()?.buyTicket(o.id,e.inset()),J(`ticket-in`).focus({preventScroll:!0}),setTimeout(()=>u===o&&!p&&void g().then(e=>e.prepare(o)).catch(e=>console.warn(`The hall could not be prepared.`,e)),1900)):(m&&e.city()?.buyTicket(null,e.inset()),d?.then(e=>e.forget()).catch(()=>null),s&&document.querySelector(`[data-book="${s.id}"]`)?.focus({preventScroll:!0}))}function v(){let[n,r]=[e.city(),u];if(!n||!r||p)return;p=!0,i.classList.add(`is-torn`),h()?.tear(),t.classList.add(`diving`);let a=!1,o=g().then(async e=>(await e.prepare(r),e)).catch(e=>(console.warn(`The hall could not open.`,e),d=null));o.then(()=>a=!0);let s=a=>{if(n.rest(!1),t.classList.remove(`diving`,`at-booth`),i.hidden=!0,u=null,p=!1,f?.close(),f=null,e.address(null),a?.letter)return e.letter();n.outOfCinema(e.inset()),document.querySelector(`[data-book="${r.id}"]`)?.focus({preventScroll:!0})},c=!1,l=async()=>{if(c)return;c=!0;let e=await o;if(!e)return s(null);await e.show(r,()=>(n.rest(!0),i.hidden=!0),s)};setTimeout(()=>i.hidden=!0,1100),n.enterCinema({ready:()=>a,near:()=>void l(),done(e){if(!c){if(e)return void l();t.classList.remove(`diving`,`at-booth`),u=null,p=!1,d?.then(e=>e.forget()).catch(()=>null)}}})}document.querySelectorAll(`[data-book]`).forEach(e=>e.addEventListener(`click`,()=>_(e.dataset.book))),J(`ticket-in`).addEventListener(`click`,v),J(`ticket-paper`).addEventListener(`click`,v),J(`ticket-back`).addEventListener(`click`,()=>_(null)),J(`hall-copy`).addEventListener(`click`,async e=>{let t=e.currentTarget,r=J(`hall-title`).textContent,i=n.find(e=>e.title===r).id,a=`${document.body.dataset.site}/cinema/${i}/`;try{await navigator.clipboard.writeText(a),t.textContent=`Copied`}catch{J(`hall-made`).textContent=a,getSelection()?.selectAllChildren(J(`hall-made`))}setTimeout(()=>t.textContent=`Copy the link to this film`,2400)}),gh().then(()=>n.forEach(e=>document.querySelectorAll(`canvas[data-poster="${e.id}"]`).forEach(t=>ng(t,e))));let y=gm,b=t=>{J(`trailer-title`).textContent=t.title;let n=Object.assign(document.createElement(`iframe`),{src:`https://www.youtube-nocookie.com/embed/${t.trailer}?autoplay=1&rel=0&playsinline=1`,title:`Trailer of ${t.title}`,allow:`autoplay; encrypted-media; fullscreen; picture-in-picture`,referrerPolicy:`strict-origin-when-cross-origin`});J(`trailer-player`).replaceChildren(n),J(`trailer-out`).href=`https://www.youtube.com/watch?v=${t.trailer}`,e.sound.on&&(J(`sound`).click(),l=!0),c.showModal()},x=()=>{[`now`,`soon`].forEach((e,t)=>{J(`showings-${e}`).replaceChildren(...y[e].slice(0,6).map((n,r)=>{let i=document.createElement(`li`),a=document.createElement(n.href?`a`:`div`);a instanceof HTMLAnchorElement&&Object.assign(a,{href:n.href,target:`_blank`,rel:`noopener`});let o;n.poster?o=Object.assign(new Image,{src:n.poster,alt:``,loading:`lazy`}):(o=document.createElement(`canvas`),gh().then(()=>ig(o,n,t*4+r)));let s=document.createElement(`b`);s.textContent=n.title;let c=document.createElement(`span`);if(c.textContent=n.date?e===`now`?`Since ${ag(n.date,`short`)}`:ag(n.date,`short`):`In cinemas`,a.append(o,s,c),i.append(a),n.trailer){let e=Object.assign(document.createElement(`button`),{type:`button`,className:`button`,textContent:`Trailer`});e.setAttribute(`aria-label`,`Trailer of ${n.title}`),e.addEventListener(`click`,()=>b(n)),i.append(e)}return i}))}),J(`showings`).style.setProperty(`--films`,String(Math.min(6,Math.max(4,y.now.length,y.soon.length)))),J(`showings-tmdb`).hidden=y.from!==`tmdb`,J(`showings-hand`).hidden=y.from===`tmdb`},S=!1,C=async()=>{if(!S){S=!0;try{let t=await fetch(hm,{signal:AbortSignal.timeout(9e3)});if(!t.ok)return;let n=await t.json();if(!n.now?.length&&!n.soon?.length)return;y={from:n.from,now:n.now?.length?n.now:gm.now,soon:n.soon?.length?n.soon:gm.soon},e.city()?.hangPosters(y),o.open&&x()}catch{}}};im||setTimeout(()=>void C(),14e3);let w=()=>{x(),o.showModal()};for(let e of[o,s,c])e.addEventListener(`click`,t=>(t.target===e||t.target.closest(`.wish-close`))&&e.close());return J(`showings-open`).addEventListener(`click`,w),J(`shelf-open`).addEventListener(`click`,()=>s.showModal()),addEventListener(`keydown`,e=>{if(e.key!==`Escape`||p)return;let t=[c,o,s].find(e=>e.open);if(t)t.close();else if(u)_(null);else return;e.preventDefault(),e.stopImmediatePropagation()},!0),{click(e){if(!p){if(e===`boards`)return w();if(e===`shelf`)return s.showModal();if(e===`booth`)return u?v():_(n[0].id);if(u?.id===e.film)return v();_(e.film)}},at(e){if(m=e,e)return void C();u&&!p&&(u=null,i.hidden=!0,t.classList.remove(`at-booth`),d?.then(e=>e.forget()).catch(()=>null))},ready:()=>y!==gm&&e.city()?.hangPosters(y),book:_,inset(){if(!u||p)return null;let e=i.getBoundingClientRect();return innerWidth<=760?{left:0,right:0,bottom:innerHeight-e.top}:{left:0,right:innerWidth-e.left,bottom:0}},get booked(){return u?.id??null}}}({city:()=>Q,sound:d2,still:f2,inset:n4,address(e){let t=e&&document.querySelector(`#hall-next [data-film="${e}"] span`)?.textContent;document.title=`${t||`Cinema`} · ${p2}`;let n=e?`/cinema/${e}/`:g2(`cinema`);location.pathname!==n&&history.pushState(null,``,n)},letter(){a4(`home`,{outside:!0}),c6(`letterbox`)}}),e6=function(e){if(!document.getElementById(`shop-bar`))return null;let t=document.documentElement,n=Y(`shop-bar`),r=Y(`receipt`),i=Y(`receipt-form`),a=Y(`receipt-send`),s=Y(`receipt-note`),c=new Map([...document.querySelectorAll(`[data-product], [data-panel]`)].map(e=>[e.dataset.product??e.dataset.panel,e])),l=new Map([...i.querySelectorAll(`[data-line]`)].map(e=>[e.dataset.line,e])),[u,d,f]=[Y(`shop-name`),Y(`demo-name`),Y(`receipt-business`)],p=null,[m,h,g,_]=[Y(`wall-site`),Y(`full-site`),Y(`full-stage`),Y(`sample-site`)],v=[...document.querySelectorAll(`[name="kind"]`)],y=Y(`full-kind`),b=null,x=!1,S=!1,C=null,w=()=>r.hidden?C?c.get(C):null:r;function T(){(b??=fy(_,matchMedia(`(prefers-reduced-motion: reduce)`).matches)).name(u.value),b.show(v.find(e=>e.checked).value)}function ee(){T(),y.value=v.find(e=>e.checked).value,g.append(_),h.showModal(),e.city()?.rest(!0)}function E(){return h.open?(h.close(),m.prepend(_),e.city()?.rest(!1),Y(`demo-open`).focus({preventScroll:!0}),!0):!1}function D(t){let n=v.find(e=>e.value===t);n.checked=!0,p=n.dataset.name,b?.show(t),e.city()?.sampleSite(t)}function O(i,a=!0){let o=typeof i==`object`?i.product:hy(i)?i:null,s=C;C=o,c.forEach((e,t)=>e.hidden=t!==o),r.hidden=i!==`receipt`,i!==`demo`&&(m.hidden=!0),n.hidden=i!==`shelf`,t.classList.toggle(`holding`,i!==`shelf`),t.classList.remove(`entering`);let l=e.city();l?.suggestProduct(null),hy(i)?l?.readPanel(i,e.inset()):l?.holdProduct(i===`receipt`?py:o,e.inset()),a&&(o?document.getElementById(`tag-${o}`).focus({preventScroll:!0}):i===`receipt`?Y(`receipt-title`).focus({preventScroll:!0}):document.querySelector(`#things [data-goods="${s??`bell`}"]`)?.focus({preventScroll:!0}))}function k(i=null){let a=e.city();x&&!S&&a&&(S=!0,n.hidden=!1,t.classList.add(`in-shop`,`entering`),a.enterShop(e.inset(),e=>{t.classList.remove(`entering`),e&&(a.suggestProduct(i),setTimeout(()=>S&&!C&&r.hidden&&document.activeElement!==u&&document.querySelector(`#things [data-goods="${i??my().products[0].id}"]`)?.focus({preventScroll:!0}),350))}))}function te(){E(),m.hidden=!0,S=!1,C=null,c.forEach(e=>e.hidden=!0),r.hidden=n.hidden=!0,t.classList.remove(`in-shop`,`holding`,`entering`)}function A(){te(),e.city()?.leaveShop(e.inset()),Y(`shop-enter`).focus({preventScroll:!0})}let j=(e,t)=>{l.get(e).checked=t,document.querySelector(`[data-pick="${e}"]`)?.setAttribute(`aria-pressed`,String(t));let n=[...l.values()].filter(e=>e.checked).length;Y(`shop-ask`).textContent=n?`Ask for a quote (${n})`:`Ask for a quote`};function M(){if(!S||(e.sound.counterBell(),r.hidden===!1))return;i.hidden&&(i.hidden=!1,Y(`receipt-sent`).hidden=!0),f.value=u.value.trim();let t=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Colombo`,day:`numeric`,month:`long`,year:`numeric`}).format(new Date);Y(`receipt-when`).textContent=`${t}, ${a_().text} in Sri Lanka`,N(``),O(`receipt`),r.scrollTop=0,e.sound.receipt(1.3)}function N(e,t){s.textContent=e,i.querySelectorAll(`[aria-invalid]`).forEach(e=>e.removeAttribute(`aria-invalid`));let n=t&&i.querySelector(`[name="${t}"]`);n&&(t!==`service`&&n.setAttribute(`aria-invalid`,`true`),n.focus())}i.addEventListener(`input`,e=>e.target.hasAttribute(`aria-invalid`)&&N(``)),i.addEventListener(`submit`,async t=>{if(t.preventDefault(),a.disabled)return;let n=new FormData(i),s=e=>String(n.get(e)??``).trim(),c=n.getAll(`service`).join(`, `);if(!c)return N(`Tick at least one thing you would like.`,`service`);if(s(`fullName`).length<2)return N(`Please add your name.`,`fullName`);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s(`email`)))return N(`Please check your email address, so I can write back.`,`email`);let u=[`Quote for: ${c}`,...s(`business`)?[`Business: ${s(`business`)}`]:[],...p?[`Kind of business: ${p}`]:[],...s(`budget`)?[`Budget: ${s(`budget`)}`]:[],`Needed: ${s(`deadline`)}`,...s(`message`)?[``,s(`message`)]:[]].join(`
`),d={fullName:s(`fullName`),email:s(`email`),category:`A project`,message:u,website:s(`website`)},f=t=>{i.reset(),l.forEach((e,t)=>j(t,!1)),i.hidden=!0,Y(`receipt-thanks`).textContent=t,Y(`receipt-sent`).hidden=!1,Y(`receipt-sent`).focus({preventScroll:!0}),r.scrollTop=0,e.sound.chime()};a.disabled=!0,a.textContent=`Sending…`,N(``);let m=`Your message couldn’t be sent. Please email ${o} instead.`;try{let e=await fetch(`/api/contact`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(d),signal:AbortSignal.timeout(15e3)}),t=await e.json().catch(()=>null);e.ok&&t?.accepted===!0?f(`Thank you. I’ll write back to the email you gave me.`):N(e.status===429?`That was a lot of messages at once. Please wait a minute and try again.`:e.status===400?`Something looks wrong. Please check your name and email address.`:m)}catch{N(m)}a.disabled=!1,a.textContent=`Send it to Sahan`}),document.querySelectorAll(`[data-need]`).forEach(e=>e.addEventListener(`click`,()=>k(e.dataset.need))),Y(`shop-enter`).addEventListener(`click`,()=>k()),Y(`shop-leave`).addEventListener(`click`,A),Y(`shop-ask`).addEventListener(`click`,M),Y(`receipt-close`).addEventListener(`click`,()=>O(`shelf`)),document.querySelectorAll(`[data-back]`).forEach(e=>e.addEventListener(`click`,()=>O(`shelf`))),document.querySelectorAll(`[data-pick]`).forEach(e=>e.addEventListener(`click`,()=>j(e.dataset.pick,e.getAttribute(`aria-pressed`)!==`true`))),document.querySelectorAll(`[data-ask]`).forEach(e=>e.addEventListener(`click`,()=>{e.dataset.ask&&j(e.dataset.ask,!0),M()})),l.forEach((e,t)=>e.addEventListener(`change`,()=>j(t,e.checked)));for(let t of[u,d])t.addEventListener(`input`,()=>{u.value=d.value=t.value,b?.name(t.value),e.city()?.nameOnProducts(t.value)}),t.addEventListener(`keydown`,e=>e.key===`Enter`&&t.blur());return v.forEach(e=>e.addEventListener(`change`,()=>D(e.value))),y.addEventListener(`change`,()=>D(y.value)),[Y(`demo-open`),Y(`wall-open`)].forEach(e=>e.addEventListener(`click`,ee)),Y(`full-close`).addEventListener(`click`,E),h.addEventListener(`cancel`,e=>{e.preventDefault(),E()}),document.querySelectorAll(`[data-screen]`).forEach(e=>e.addEventListener(`click`,()=>{g.classList.toggle(`is-phone`,e.dataset.screen===`phone`),document.querySelectorAll(`[data-screen]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e)))})),document.querySelectorAll(`[data-demo-ask]`).forEach(e=>e.addEventListener(`click`,()=>{E(),p=v.find(e=>e.checked).dataset.name,j(`business-websites`,!0),M()})),document.querySelectorAll(`[data-read]`).forEach(e=>e.addEventListener(`click`,()=>O(e.dataset.read))),{click(e){if(!S)return e===`needs`?document.querySelector(`[data-need]`)?.focus():k();let t=e&&typeof e==`object`?e.product:hy(e)?e:null;C||!r.hidden?t!==(C??py)&&O(`shelf`):e===`bell`?M():hy(e)?O(e):t&&O({product:t})},at(e){x!==e&&(x=e,e||te())},back(){return S?(C||!r.hidden?O(`shelf`):A(),!0):!1},screen:function(e){e&&C===`demo`?(T(),m.style.cssText=`width:1280px;height:800px;transform:translate(${e.x}px,${e.y}px) scale(${e.w/1280})`,m.hidden=!1):m.hidden=!0},close:E,inset:function(){if(!x||!S)return null;let e=w();return e&&innerWidth>760?{left:0,right:innerWidth-e.offsetLeft,bottom:0}:e?{left:0,right:0,bottom:Math.max(0,innerHeight-e.offsetTop)}:{left:0,right:0,bottom:innerHeight-n.getBoundingClientRect().top}}}}({city:()=>Q,sound:d2,inset:n4}),t6=t3?function(){let e=gv(`dream`),[t,n,r]=[gv(`dream-words`),gv(`dream-from`),gv(`dream-note`)],i=null,a=t=>{let n=i;i=null,e.open&&e.close(),n?.(t)};return gv(`dream-form`).addEventListener(`submit`,e=>{e.preventDefault();let i={words:_v(t.value),from:r0(n.value)};if(i.words)return a(i);r.textContent=`Write a few words first, or launch without them.`,r.classList.add(`is-said`),t.setAttribute(`aria-invalid`,`true`),t.focus()}),t.addEventListener(`input`,()=>{r.textContent=``,t.removeAttribute(`aria-invalid`)}),gv(`dream-skip`).addEventListener(`click`,()=>a(null)),e.addEventListener(`close`,()=>a(null)),{ask:()=>new Promise(n=>{i=n,r.textContent=``,e.showModal(),t.focus()}),drop(){i=null,e.open&&e.close()}}}():null,n6=`dream`,r6=()=>{try{let e=localStorage.getItem(n6);return e===null?void 0:JSON.parse(e)}catch{}};function i6(e=null){let[t,n,r,i,o]=[X(`count`),X(`step`),X(`mission-end`),X(`show-stop`),X(`mission-copy`)],s=X(`orbit`),c=e,l=null,u=``,d=!1;a4(null),d2.hush(!0),Z.classList.add(`showing`,`launching`),o.textContent=`Copy the link to your star`;let f=()=>{X(`mission-dream`).textContent=c?`“${c.words}”${c.from?` From ${c.from}`:``}`:``,X(`orbit-dream`).textContent=c?`“${c.words}”${c.from?` From ${c.from}`:``}`:``,o.hidden=!c,o.dataset.link=c?ey(c,document.body.dataset.site):``};f(),Q.startLaunch({name:d1.name,onTime(e){let a=e>=-13&&e<0?Math.ceil(-e/t_):0,o=a?String(a):``;if(o!==u){u=o,t.textContent=o,t.getAnimations().forEach(e=>e.cancel());let[e,r]=a?f1[10-a]:[``,``];n.querySelector(`b`).textContent=e,n.querySelector(`span`).textContent=r,[...n.querySelectorAll(`i`)].forEach((e,t)=>e.classList.toggle(`is-lit`,!!a&&t<=10-a)),o&&!f2&&t.animate([{opacity:0,scale:1.25},{opacity:1,scale:1,offset:.18},{opacity:1,scale:1,offset:.86},{opacity:0,scale:.92}],{duration:t_*1e3,easing:`ease-out`,fill:`forwards`})}if(n.classList.toggle(`is-on`,a>0),e>=n_.greeting&&!r.classList.contains(`is-on`)){r.classList.add(`is-on`),i.textContent=`Back to the city`;try{localStorage.setItem(n6,JSON.stringify(c))}catch{}}},async onHold(){e||(c=await t6.ask()),d||(f(),Q.showStars(!!c,!1),Q.carryOn(),i.focus({preventScroll:!0}))},async onSpace(){Z.classList.add(`orbiting`);try{let{Orbit:e}=await a(async()=>{let{Orbit:e}=await import(`./orbit.BbLnOPAX.js`);return{Orbit:e}},__vite__mapDeps([23,1,10,20,6,3,9,4,15]));if(d)return;let t=a_();l=new e({layer:s,sound:d2,dark:s_(t.hour),time:``}),await new Promise(e=>setTimeout(e,650)),Q.rest(!0),await l.play()}catch(e){console.warn(`The flight into space could not play.`,e)}if(d)return;Q.rest(!1),Z.classList.replace(`orbiting`,`orbited`);let e=l;l=null,setTimeout(()=>{Z.classList.remove(`orbited`),e?.clear()},1300)},onEnd(){d=!0,t6.drop(),l?.clear(),Q.rest(!1),t.getAnimations().forEach(e=>e.cancel()),t.textContent=``,[n,r].forEach(e=>e.classList.remove(`is-on`)),Z.classList.remove(`showing`,`launching`,`orbiting`),i.textContent=`Skip`,d2.hush(!1),Q.showStars(!!r6(),r6()!==void 0)}}),i.focus({preventScroll:!0}),X(`orbit-skip`).onclick=()=>l?.end()}t3&&(addEventListener(`keydown`,e=>{e.key===`Escape`&&Z.classList.contains(`launching`)&&!X(`dream`).open&&(Z.classList.contains(`orbiting`)?X(`orbit-skip`).click():Q?.stopShow())}),X(`mission-join`).addEventListener(`click`,()=>Q?.stopShow(!1),!0),X(`mission-copy`).addEventListener(`click`,async e=>{let t=e.currentTarget;try{await navigator.clipboard.writeText(t.dataset.link),t.textContent=`Copied`}catch{X(`mission-dream`).textContent=t.dataset.link,getSelection()?.selectAllChildren(X(`mission-dream`))}}));function a6(e){if(!t3)return;let t=ty(location.hash);addEventListener(`hashchange`,()=>t=ty(location.hash)??t),setInterval(()=>{if(!t||!e()||!Z.classList.contains(`arrived`)||document.hidden)return;let n=t;t=null,i6(n)},700),r6()!==void 0&&Q.showStars(!!r6(),!0)}function o6(e){Z.classList.add(`reading`),c4=e;let t=[...s2.querySelectorAll(`#things button`)].find(e=>e===document.activeElement),n=()=>{c4===e&&(Q?.rest(!0),cv(),u2.showModal(),X(`desk-title`).focus({preventScroll:!0}))};u2.onclose=()=>{sv(),c4=null,Z.classList.remove(`reading`),Q?.rest(!1),Q?.focusThing(null),t?.focus({preventScroll:!0})},Q?.lookThrough(e,n)||n()}X(`desk-close`).addEventListener(`click`,()=>u2.close());var s6=!1;function c6(e,t){let n=o2.get($)?.things.find(t=>t.id===e)?.view;if(n===`photos`||t)return u6(e,t);if(l6&&p6(),n===`letter`)return c4===e?g6():h6(e);if(n)return void(c4===e||(n===`sky`?p4:o6)(e));let r=Q?.press(e,c4!==e);if(c4===e)return r?m6():g6();h6(e)}var l6=null;function u6(e,t){let{pictures:n}=o2.get($),r=Object.keys(n).filter(t=>n[t].thing===e);if(!r.length)return c4===e?g6():h6(e);if(l6&&(!t||l6.list[l6.at]===t))return g6();l2.hidden=!0,c4=e,l6={list:r,at:t?r.indexOf(t):0},X(`photo`).hidden=!1,Z.classList.add(`reading`,`viewing`),d6(),X(`photo-words`).focus({preventScroll:!0})}function d6(){let{list:e,at:t}=l6,{caption:n}=o2.get($).pictures[e[t]],r=e.length<2;X(`photo-caption`).textContent=n,X(`photo-count`).textContent=r?``:`${t+1} of ${e.length}`,X(`photo-count`).hidden=X(`photo-previous`).hidden=X(`photo-next`).hidden=r,Q?.focusThing(c4,n4(),e[t])}function f6(e){!l6||l6.list.length<2||(l6.at=(l6.at+e+l6.list.length)%l6.list.length,d6())}function p6(){c4=l6=null,X(`photo`).hidden=!0,Z.classList.remove(`viewing`)}X(`photo-close`).addEventListener(`click`,()=>g6()),X(`photo-previous`).addEventListener(`click`,()=>f6(-1)),X(`photo-next`).addEventListener(`click`,()=>f6(1));function m6(){let e=c4?Q?.offers(c4):void 0;X(`card-do`).hidden=!e,X(`card-do`).textContent=e??``}X(`card-do`).addEventListener(`click`,()=>c4&&Q?.press(c4)&&m6());function h6(e){let t=s2.querySelector(`[data-article="${$}"] [data-thing="${e}"]`);if(!t)return;c4=e,X(`card-title`).textContent=t.querySelector(`summary`).textContent;let n=o2.get($).things.find(t=>t.id===e)?.view===`letter`;l2.classList.toggle(`is-letter`,n),X(`letter-box`).hidden=!n,n&&_6.open(),X(`card-body`).replaceChildren(...[...t.querySelectorAll(`:scope > :is(p, ol, .shots)`)].slice(0,n?1:void 0).map(e=>e.cloneNode(!0))),l2.classList.toggle(`has-shots`,!!X(`card-body`).querySelector(`.shots`)),m6(),l2.scrollTop=0,l2.hidden=!1,Z.classList.add(`reading`),iy(X(`card-body`)),Q?.focusThing(e,n4()),l2.focus({preventScroll:!0})}function g6(e=!0){if(!c4)return;let t=s2.querySelector(`#things [aria-expanded="true"]`);l6&&p6(),c4=null,l2.hidden=!0,Z.classList.remove(`reading`),e&&(Q?.focusThing(null,n4()),t?.focus({preventScroll:!0}))}X(`card-close`).addEventListener(`click`,()=>g6());var _6=function(e){let t=ny(`letter`),n=ny(`letter-send`),r=ny(`letter-note`),i=!1,a=(e,n)=>{r.textContent=e,r.classList.remove(`is-news`),t.querySelector(`[aria-invalid]`)?.removeAttribute(`aria-invalid`);let i=n&&t.querySelector(`[name="${n}"]`);i&&(i.setAttribute(`aria-invalid`,`true`),i.focus())},s=()=>{let e=new FormData(t),n=t=>String(e.get(t)??``).trim();return{fullName:n(`fullName`),email:n(`email`),category:n(`category`),message:n(`message`),website:n(`website`)}};function c(){t.hidden=!1,ny(`letter-sent`).hidden=!0,a(``)}function l(e){let t=`${e.message}

${e.fullName}
${e.email}`;location.href=`mailto:${o}?subject=${encodeURIComponent(e.category)}&body=${encodeURIComponent(t)}`,a(`Your email app should open with the letter ready to send.`),r.classList.add(`is-news`)}return t.addEventListener(`input`,e=>e.target.hasAttribute(`aria-invalid`)&&a(``)),t.addEventListener(`submit`,async r=>{if(r.preventDefault(),i)return;let o=s();if(o.message.length<10)return a(`Please write a little more, at least 10 letters.`,`message`);if(o.fullName.length<2)return a(`Please add your name.`,`fullName`);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.email))return a(`Please check your email address, so I can write back.`,`email`);let c=()=>{t.reset(),t.hidden=!0,ny(`letter-sent`).hidden=!1,ny(`letter-sent`).focus({preventScroll:!0}),e(o.fullName)};i=n.disabled=!0,n.textContent=`Posting…`,a(``);try{let e=await fetch(`/api/contact`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(o),signal:AbortSignal.timeout(15e3)}),t=await e.json().catch(()=>null);e.ok&&t?.accepted===!0?c():[404,405,503].includes(e.status)?l(o):a(ry[e.status]??`Your letter couldn't be sent. Please use the email address below.`)}catch{a(`Your letter couldn't be sent. Please use the email address below.`)}i=n.disabled=!1,n.textContent=`Post the letter`}),ny(`letter-again`).addEventListener(`click`,c),{open:c,begin:function(e,n){c();let r=e=>t.querySelector(`[name="${e}"]`);t.querySelector(`select`).value=`Just saying hello`,r(`message`).value=n,e&&(r(`fullName`).value=e)}}}(e=>{c4&&Q&&(Q.press(c4),f2||setTimeout(()=>Q&&!Z.classList.contains(`showing`)&&tb(e),1100))}),eb=!1;function tb(e){let[t,n,r]=[X(`delivery-step`),X(`delivery-end`),X(`show-stop`)],i=eb;eb=!0;let a=``;a4(null,{focus:!1}),d2.hush(!0),Z.classList.add(`showing`);let o=e.trim().split(/\s+/)[0]??``;n.querySelector(`span`).textContent=o?`Thank you, ${o}.`:`Thank you.`,Q.startDelivery({short:i,onTime(e,i){let o=e<i.scan+.9?``:e<i.lock-.3?`Scanning the letter`:e<i.go+1?`Capsule locked`:e<i.wait?``:e<i.drop+1.4?`The plane is waiting`:e<i.shut?``:e<i.up-.2?`Letter on board`:e<i.up+2.6?`Taking off`:``;o!==a&&(a=o,o&&(t.textContent=o),t.classList.toggle(`is-on`,!!o)),e>=i.words&&!n.classList.contains(`is-on`)&&(n.classList.add(`is-on`),r.textContent=`Back to the city`)},onEnd(){[t,n].forEach(e=>e.classList.remove(`is-on`)),Z.classList.remove(`showing`),r.textContent=`Skip`,d2.hush(!1)}}),r.focus({preventScroll:!0})}function nb(e){let{offsetWidth:t,offsetHeight:n}=l2,r=Math.max(20,Math.min(e.right+16,innerWidth-t-20)),i=Math.max(84,Math.min(e.top,innerHeight-n-110));l2.style.transform=`translate(${Math.round(r)}px, ${Math.round(i)}px)`}document.addEventListener(`click`,t=>{if(t.defaultPrevented||t.button!==0||t.ctrlKey||t.metaKey||t.shiftKey||t.altKey)return;let n=t.target.closest(`a[data-place], a[data-home], a[data-letter]`);if(!n||n.dataset.letter&&!Q||e()!==`good`)return;if(t.preventDefault(),c2.open&&c2.close(),u2.open&&u2.close(),n.dataset.letter)return a4(n.dataset.letter,{outside:!0}),c6(`letterbox`);if(h2&&n.dataset.room)return s4(n.dataset.room);if(h2&&n.id===`leave`)return s4(null);let r=n.dataset.place??null;r===$&&h2?s4(null):(r!==$||r===null)&&a4(r)}),X(`city`).addEventListener(`pointerdown`,u4),X(`hint`).addEventListener(`animationend`,u4),addEventListener(`popstate`,()=>{let e=t4();e!==$&&a4(e,{push:!1}),e===`cinema`&&_3?.book(e4(),!1)}),addEventListener(`keydown`,e=>{if(!h2||c2.open||u2.open||s6||c4&&!l6||e.ctrlKey||e.metaKey||e.altKey)return;let t={ArrowRight:1,ArrowLeft:-1}[e.key];t&&l6?f6(t):t&&X(e.key===`ArrowRight`?`next`:`previous`).click()}),addEventListener(`keydown`,e=>{if(e.key===`Escape`&&e6?.close())return e.preventDefault();e.key!==`Escape`||m2?.playing||c2.open||u2.open||!$||s6||(c4?g6():e6?.back()||(h2?s4(null):a4(null)))}),t(()=>Q?.rest(!0)),c2.addEventListener(`close`,()=>Z.classList.contains(`opening`)||Q?.rest(!1));var rb=null,ib=`live`;function ab(e){ib=e,document.querySelectorAll(`[data-time]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.time===e))),Q?.setTime(e)}var ob=X(`sound-ask`),sb=[X(`sound`),...document.querySelectorAll(`[data-sound]`)];function cb(){ob.hidden=!0,lb.forEach(e=>removeEventListener(e,ub,!0)),d2.turn(!d2.on),sb.forEach(e=>{e.setAttribute(`aria-pressed`,String(d2.on)),e.setAttribute(`aria-label`,`Sound`),e.title=d2.on?`Turn sound off`:`Turn sound on`})}X(`sound`).addEventListener(`click`,e=>{cb(),e.isTrusted&&dh(d2.on)}),document.querySelectorAll(`[data-sound]`).forEach(e=>e.addEventListener(`click`,()=>{cb(),dh(d2.on)}));var lb=[`pointerup`,`click`,`keydown`];function ub(e){e instanceof KeyboardEvent&&[`Tab`,`Escape`,`Shift`,`Control`,`Alt`,`Meta`].includes(e.key)||!e.isTrusted||sb.some(t=>t.contains(e.target))||navigator.userActivation&&!navigator.userActivation.hasBeenActive||d2.on||cb()}Z.classList.toggle(`in-christmas`,i()),function(){try{return localStorage.getItem(`sound`)!==`off`}catch{return!0}}()&&(ob.hidden=!1,X(`sound`).setAttribute(`aria-label`,ob.textContent),lb.forEach(e=>addEventListener(e,ub,!0)),async function(){if(document.hidden)return!1;let e=new AudioContext;e.state!==`running`&&await Promise.race([new Promise(t=>e.onstatechange=t),new Promise(e=>setTimeout(e,500))]);let t=e.state===`running`;return e.close(),t}().then(e=>e&&!ob.hidden&&cb(),()=>null));var db=X(`opening`),fb=null,pb=0,mb=()=>[s0,t2,ty,mv].some(e=>e(location.hash));async function hb(){let e=++pb;Z.classList.remove(`arrived`,`landed`),Z.classList.add(`opening`);let t=a_(),n=s_(t.hour);db.style.setProperty(`--cloud`,n?`#1b2533`:`#dfe8ee`),Q.warm(),Q.rest(!0);try{let{Opening:r}=await a(async()=>{let{Opening:e}=await import(`./opening.CQUyRLEA.js`).then(e=>e.l);return{Opening:e}},__vite__mapDeps([20,6,1,3,9,4,15]));if(e!==pb)return;fb=new r({layer:db,sound:d2,dark:n,time:t.text}),Q.prepare(),await fb.play(),e===pb&&await fb.cover()}catch(e){console.warn(`The flight from space could not play.`,e)}e===pb&&(Q.rest(!1),await gb())}async function gb(){let e=pb,t=fb;fb=null,Q.playIntro(n4()),Q.warm(),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),setTimeout(()=>t?.clear(),4200),e===pb&&(Z.classList.add(`landed`),setTimeout(()=>e===pb&&Z.classList.remove(`opening`,`landed`),3600))}X(`skip`).addEventListener(`click`,()=>fb?.end()),X(`replay`).addEventListener(`click`,()=>{Q&&!fb&&(c2.close(),$&&a4(null),hb(),X(`skip`).focus({preventScroll:!0}))}),addEventListener(`keydown`,e=>e.key===`Escape`&&fb?.end());var _b=function(e){let t=cy(`board`),n=cy(`pass-name`),r=cy(`pass`),i=matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=0,o=!1,s=()=>{let[e,t]=a_().text.match(/\d+/g).map(Number),n=(((e+(/pm/i.test(a_().text)&&e<12?12:/am/i.test(a_().text)&&e===12?-12:0))*60+t)%1440+1440)%1440;return`${String(Math.floor(n/60)).padStart(2,`0`)}:${String(n%60).padStart(2,`0`)}`};function c(){cancelAnimationFrame(a);let e=[...t.querySelectorAll(`[data-flap]`)].map((e,t)=>({el:e,i:t,text:e.dataset.flap}));if(i)return e.forEach(({el:e,text:t})=>e.textContent=t);let n=performance.now(),r=i=>{let o=!0;e.forEach(({el:e,i:t,text:r})=>{let a=(i-n-t*22)/34;a<r.length&&(o=!1),e.textContent=[...r].map((e,t)=>t<a||e===` `?e:t<a+5?`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`[Math.floor(Math.random()*36)]:`\xA0`).join(``)}),!o&&t.open?a=requestAnimationFrame(r):e.forEach(({el:e,text:t})=>e.textContent=t)};a=requestAnimationFrame(r)}async function l(){await Promise.all([`700 40px`,`500 24px`].map(e=>document.fonts.load(`${e} "Hanken Grotesk Variable"`))).catch(()=>null);let e=r.getContext(`2d`),[t,i]=[1600,640];r.width=t,r.height=i;let a=(t,n=700)=>e.font=`${n} ${t}px "Hanken Grotesk Variable", sans-serif`,s=(t,n,r,i,o,s=700,c=900)=>{for(a(i,s);e.measureText(t).width>c&&i>14;)a(i-=2,s);e.fillStyle=o,e.fillText(t,n,r)},[c,l,u]=[`#1c2a30`,`#6a7478`,`#0f5a63`];e.clearRect(0,0,t,i),e.save(),e.beginPath(),e.roundRect(0,0,t,i,44),e.clip(),e.fillStyle=`#fbf6ea`,e.fillRect(0,0,t,i),e.fillStyle=u,e.fillRect(0,0,t,128),e.fillStyle=`rgb(15 90 99 / 0.09)`;for(let t=0;t<26;t++){let n=50+t*73%150;e.fillRect(t*44,i-n,36,n),t%5==2&&(e.beginPath(),e.moveTo(t*44-4,i-n),e.lineTo(t*44+18,i-n-44),e.lineTo(t*44+40,i-n),e.fill())}e.restore(),s(`SAHAN AIR`,60,84,52,`#fffaf0`),s(`Boarding pass`,830,82,34,`#e8c67f`,500),s(`Boarding pass`,1230,82,34,`#e8c67f`,500);let d=o?`Sahan Pramuditha`:n.value.trim()||`A welcome visitor`,[f,p]=o?[`Internship`,`Full-time role`]:[`Space`,`Sahan’s city`],m=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Colombo`,day:`numeric`,month:`short`,year:`numeric`}).format(new Date),h=(e,t,n)=>s(e,t,n,25,l,500);h(`Passenger`,60,194),s(d,60,248,48,c,700,1010),h(`From`,60,326),s(f,60,392,66,u,700,o?330:240),h(`To`,560,326),s(p,560,392,66,u,700,540),e.strokeStyle=`#c9a860`,e.lineWidth=4,e.setLineDash([3,13]),e.lineCap=`round`,e.beginPath(),e.moveTo(o?412:300,372),e.quadraticCurveTo(o?470:405,o?340:316,o?528:510,372),e.stroke(),e.setLineDash([]),e.save(),e.translate(o?470:405,o?354:344),e.scale(o?1.6:1.9,o?1.6:1.9),e.fillStyle=`#b8873a`,e.fill(new Path2D(`M20 0c0-1.700-1.800-2.600-4-2.600H7.500L-1.500-15h-4.200l4.600 12.400h-8.400l-3.600-4.700h-3L-13.800 0l-2.300 7.300h3l3.600-4.700h8.400L-5.700 15h4.200L7.500 2.600H16c2.200 0 4-.9 4-2.600z`)),e.restore();let g=o?`SP 101`:`SP ${String(new Date().getFullYear())}`;(o?[[`Now`,`Software engineering intern`,60],[`Studying`,`ICT degree, third year`,610]]:[[`Flight`,g,60],[`Date`,m,300],[`Gate`,`1`,610],[`Seat`,`1A, window`,740]]).forEach(([e,t,n])=>{h(e,n,474),s(t,n,518,36,c)}),s(o?`hello@sahanpramuditha.com · sahanpramuditha.com`:`sahanpramuditha.com`,60,594,28,u,500),e.strokeStyle=`#cdbf9f`,e.lineWidth=3,e.setLineDash([10,12]),e.beginPath(),e.moveTo(1160,128),e.lineTo(1160,i),e.stroke(),e.setLineDash([]),e.globalCompositeOperation=`destination-out`;for(let t of[0,i])e.beginPath(),e.arc(1160,t,26,0,Math.PI*2),e.fill();e.globalCompositeOperation=`source-over`,s(d,1230,210,36,c,700,320),s(o?`Now boarding`:`Space to Sahan’s city`,1230,258,27,l,500,320),s(o?`Seat for one, please`:m,1230,302,27,l,500),oy(e,1230,330,224,c),s(`Scan to`,1476,424,24,l,500,100),s(`visit me`,1476,456,24,l,500,100),s(o?g:`${g} · 1A`,1230,594,27,l,500),r.setAttribute(`aria-label`,`Boarding pass for ${d}, from ${f.toLowerCase()} to ${p}, with a QR code for sahanpramuditha.com`)}async function u(){let e=await dg();cy(`board-weather`).textContent=e.warm===void 0?`Sri Lanka time`:`${e.words} in Sri Lanka, ${Math.round(e.warm)}°, wind from the ${lg(e.from)}`,cy(`board-source`).hidden=e.warm===void 0}n.addEventListener(`input`,()=>void l()),cy(`board-close`).addEventListener(`click`,()=>t.close()),t.addEventListener(`click`,e=>e.target===t&&t.close());let d=cy(`postcard-link`);d.addEventListener(`click`,n=>{let r=/^\/([\w-]+)\/$/.exec(d.getAttribute(`href`))?.[1];r&&(n.preventDefault(),t.close(),e(r))});let f=(e,t)=>{let n=Object.assign(document.createElement(`a`),{href:URL.createObjectURL(e),download:`${o?`sahan-pramuditha-full-time-role`:`boarding-pass-sahans-city`}.${t}`});n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)};cy(`pass-image`).addEventListener(`click`,()=>r.toBlob(e=>e&&f(e,`png`))),cy(`pass-pdf`).addEventListener(`click`,()=>f(sy(r),`pdf`));let p=cy(`postcard`),m=null,h=e=>{if(p.hidden=!e,t.classList.toggle(`is-reading`,!!e),cy(`board-body`).scrollTop=0,o=e?.dataset.hiring!==void 0,t.classList.toggle(`is-hiring`,o),cy(`postcard-hire`).hidden=!o,l(),e){let t=e.dataset.to,n=e.dataset.trip!==void 0,r=cy(`postcard-photo`);if(e.dataset.photo?r.src=e.dataset.photo:r.removeAttribute(`src`),r.alt=e.dataset.photo?t:``,cy(`postcard-to`).textContent=n?t:``,cy(`postcard-title`).textContent=n?``:t,cy(`postcard-note`).textContent=e.dataset.card,cy(`postcard-from`).textContent=e.dataset.from,d.hidden=!e.dataset.link,e.dataset.link){d.href=e.dataset.link,d.textContent=e.dataset.linkSays;let t=e.dataset.link.startsWith(`https:`);d.target=t?`_blank`:``,d.rel=t?`noopener`:``}cy(`postcard-back`).focus()}else m?.focus();m=e};t.querySelectorAll(`[data-card]`).forEach(e=>e.addEventListener(`click`,()=>h(e))),cy(`postcard-back`).addEventListener(`click`,()=>h(null));let g=cy(`next-form`);return g.addEventListener(`submit`,e=>{e.preventDefault();let t=cy(`next-place`).value.trim();if(t.length<2)return void(cy(`next-note`).textContent=`Please write a place first.`);location.href=`mailto:${g.dataset.mail}?subject=Where%20to%20go%20next&body=${encodeURIComponent(`You should go to ${t}, because `)}`,cy(`next-note`).textContent=`Your email app should open. Tell me why I should go!`}),{news:e=>void(cy(`board-news`).textContent=e),open(){t.open||(h(null),cy(`next-note`).textContent=``,cy(`board-now`).textContent=s(),t.showModal(),cy(`board-body`).scrollTop=0,c(),u())}}}(e=>a4(e));X(`board-open`)?.addEventListener(`click`,()=>_b.open()),$=t4(),s2.querySelectorAll(`article a[href^="/"]`).forEach(e=>{let t=e.getAttribute(`href`).replace(/\//g,``);o2.has(t)&&(e.dataset.place=t)}),a4($,{push:!1,focus:!1});function e8(){Z.classList.remove(`opening`,`greeted`),Z.classList.add(`no3d`,`arrived`)}e()===`slow`?(e8(),r()):async function(){let{City:e}=await a(async()=>{let{City:e}=await import(`./city.DL2UbyuE.js`);return{City:e}},__vite__mapDeps([24,1,6,2,3,4,21,8,9,11,10]));Q=new e({canvas:X(`city`),labels:X(`tags`),things:X(`things`),places:i2,goods:my(),sound:d2,reducedMotion:f2,onPlace:e=>a4(e),onThing:(e,t)=>e?c6(e,t):g6(),onSwipe:f6,onRoom:s4,onChangeTime:ab,onAnchor:nb,onTime:({text:e,dark:t,live:n})=>{X(`now`).textContent=e,document.querySelectorAll(`.here-now`).forEach(t=>{t.hidden=!n,t.textContent=`${e} in Sri Lanka`}),c4&&m6(),Z.dataset.sky=t?`dark`:`light`},onArrive:()=>Z.classList.add(`arrived`),onSanta(){d2.hoHoHo();let e=X(`ho`),{x:t,y:n}=Q.santaOnScreen();e.style.transform=`translate(${Math.round(Math.max(70,Math.min(innerWidth-70,t)))}px, ${Math.round(Math.max(110,n-40))}px) translate(-50%, -100%)`,e.animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.75},{opacity:0}],2400)},onCrib:()=>m2?.sing(),onGift:()=>m2?.unwrap(),onSubmarine:()=>void g4(),onCinema:e=>_3?.click(e),onShop:e=>e6?.click(e),onShopScreen:e=>e6?.screen(e),onSignal:()=>X(`spy-start`).click(),onAirport(e,t){if(e===`board`)return _b.open();e===`call`&&_b.news(t);let n=X(`tower-says`);n.textContent=t??``;let{x:r,y:i}=Q.towerOnScreen(),a=n.offsetWidth/2+12;n.style.transform=`translate(${Math.round(Math.max(a,Math.min(innerWidth-a,r)))}px, ${Math.round(Math.max(120,i-24))}px) translate(-50%, -100%)`,n.getAnimations().forEach(e=>e.cancel()),n.animate([{opacity:0},{opacity:1,offset:.08},{opacity:1,offset:.85},{opacity:0}],e===`call`?4600:3200)}});for(let e of[`pointermove`,`pointerdown`,`wheel`,`keydown`])addEventListener(e,()=>Q.wake(),{passive:!0});document.querySelectorAll(`[data-time]`).forEach(e=>e.addEventListener(`click`,()=>ab(rb=e.dataset.time)));let t=0;if(addEventListener(`resize`,()=>{clearTimeout(t),t=window.setTimeout(()=>Q.refit(n4()),120)}),Z.classList.add(`ready`),_3?.ready(),$===`secret-lair`&&(t3?.show(!0),Z.classList.toggle(`at-hatch`,!!t3&&!t3.box.hidden)),$){Z.classList.add(`arrived`),Q.showPlace($,n4());let e=e4();e&&setTimeout(()=>$===`cinema`&&_3?.book(e,!1),f2?0:3200)}else if(mb()){Q.playIntro(n4(),!0);let e=new MutationObserver(()=>Z.classList.contains(`showing`)&&t()),t=()=>{e.disconnect(),Z.classList.remove(`greeted`)};e.observe(Z,{attributeFilter:[`class`]}),setTimeout(t,2e4)}else Z.classList.remove(`greeted`),f2?Q.playIntro(n4()):hb();Object.assign(window,{__city:Q}),dg().then(e=>Q.setWeather(e));let n=null,r=()=>!$&&!c2.open&&!u2.open&&[`wish`,`board`,`message`].every(e=>!X(e).open)&&!Z.classList.contains(`opening`)&&!Z.classList.contains(`showing`);a6(r),g3(r),n2({city:Q,sound:d2,free:r,clear(){c2.open&&c2.close(),u2.open&&u2.close(),X(`board`).open&&X(`board`).close(),$&&a4(null)}}),m2=p0({city:Q,sound:d2,free:r,clear(e=!0){c2.open&&c2.close(),u2.open&&u2.close(),X(`board`).open&&X(`board`).close(),$&&a4(null),e&&(n??=ib,s_(a_().hour)&&ib===`live`||ab(`night`))},restore(){n&&ab(n),n=null}})}().catch(async e=>{let t=performance.getEntriesByType(`resource`).filter(e=>/\/_astro\/.*\.js$/.test(e.name)&&(e.responseStatus??0)>=400);if(t.length&&!/[?&]again/.test(location.search)&&(await Promise.all(t.map(e=>fetch(e.name,{cache:`reload`}).then(e=>e.ok,()=>!1)))).every(Boolean))return location.replace(`${location.pathname}?again${location.hash}`);console.warn(`The 3D city could not start.`,e),e8()});export{dh as A,dp as B,gg as C,ng as D,_h as E,fm as F,up as G,fp as H,um as I,pr as J,ca as K,dm as L,pm as M,gm as N,ig as O,im as P,am as R,e_ as S,hh as T,op as U,lp as V,sp as W,o_ as _,pv as a,t_ as b,l1 as c,r1 as d,f_ as f,a_ as g,h_ as h,hv as i,mm as j,og as k,u1 as l,u_ as m,sy as n,i0 as o,g_ as p,ap as q,oy as r,d1 as s,r2 as t,s1 as u,s_ as v,fg as w,n_ as x,c_ as y,nm as z};