const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/opening.Da1J1Gop.js","_astro/RoomEnvironment.LOnMzA4e.js","_astro/BufferGeometryUtils.BnF2XjQJ.js","_astro/city.BUf3jn_6.js"])))=>i.map(i=>d[i]);
import{A as e,Ar as t,At as n,Bt as r,C as i,Cr as a,Ct as o,D as s,Dn as c,Dr as l,E as u,Er as d,F as f,Fn as p,Fr as m,Ft as h,G as g,Gn as _,H as v,Hn as y,I as b,Ir as x,It as S,Kt as C,Lt as ee,M as w,Mr as T,Mt as E,N as D,Nn as te,Nr as O,O as k,On as ne,Or as A,Ot as j,P as M,Pn as re,Pr as ie,Pt as ae,R as oe,Rt as se,S as ce,Sr as le,St as N,T as P,Tr as ue,Tt as de,Ut as fe,V as pe,Vn as me,W as he,Wn as ge,X as _e,Xt as et,Zn as tt,Zt as nt,_ as F,_r as rt,ar as it,br as at,bt as I,cr as ot,d as st,dt as ct,er as lt,fr as ut,ft as dt,g as ft,gr as pt,hr as mt,it as ht,jr as gt,jt as _t,k as en,kn as tn,kr as nn,kt as rn,l as an,lr as on,lt as sn,m as L,mr as cn,mt as ln,n as un,o as dn,or as R,ot as fn,p as z,pt as B,q as pn,rr as mn,rt as hn,sr as gn,st as _n,t as er,tr,u as nr,ur as rr,ut as ir,v as ar,vr as or,w as sr,wr as cr,wt as lr,x as ur,xt as dr,yr as V,yt as H,z as fr}from"./BufferGeometryUtils.BnF2XjQJ.js";function pr(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function mr(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var U={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},hr=class extends a{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new i(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new an(5,5,5),i=new ge({name:`CubemapFromEquirect`,uniforms:ue(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new N(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ir),new ur(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gr=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ur(1,10,null),this._boxMesh=new N(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ni(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ti(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ni(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ti(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _r(e,t,n){return new hr(e,{minFilter:ct,generateMipmaps:t,type:g,colorSpace:B,depthBuffer:n})}function ei(e,t,n){return new ge({name:e,uniforms:t,vertexShader:U.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ti(e){return ei(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ni(e){return ei(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ri=256,ii=256,ai=512,oi=class{constructor(e){this._cubeMapGenerator=new gr(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(nn(6/i),16),ri),o=Math.min(2*a,ii),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_r(a,!1,!1),n.texture.minFilter=ir);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=si());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nn(n),ii),ai);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_r(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function si(){return ei(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var W={common:{diffuse:{value:new F(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new I}},envmap:{envMap:{value:null},envMapRotation:{value:new I},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new I}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new I}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new I},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new I},normalScale:{value:new or(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new I},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new I}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new I}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new I}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new F(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new F(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0},uvTransform:{value:new I}},sprite:{diffuse:{value:new F(0xffffff)},opacity:{value:1},center:{value:new or(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}}},ci={basic:{uniforms:O([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:O([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new F(0)},envMapIntensity:{value:1}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:O([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new F(0)},specular:{value:new F(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:O([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new F(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:O([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new F(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:O([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:O([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:O([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:O([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:O([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:O([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new I},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new I}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distance:{uniforms:O([W.common,W.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distance_vert,fragmentShader:U.distance_frag},shadow:{uniforms:O([W.lights,W.fog,{color:{value:new F(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};ci.physical={uniforms:O([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new I},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new I},clearcoatNormalScale:{value:new or(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new I},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new I},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new I},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new I},sheen:{value:0},sheenColor:{value:new F(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new I},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new I},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new I},transmissionSamplerSize:{value:new or},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new I},attenuationDistance:{value:0},attenuationColor:{value:new F(0)},specularColor:{value:new F(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new I},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new I},anisotropyVector:{value:new or},anisotropyMap:{value:null},anisotropyMapTransform:{value:new I}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var li={r:0,b:0,g:0},ui=new dr,di=new I;di.set(-1,0,0,0,1,0,0,0,1);function fi(e,t,n,r,i,a){let o=new F(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new oi(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(li,gt(e)),n.buffers.color.setClear(li.r,li.g,li.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new N(new an(1,1,1),new ge({name:`BackgroundCubeMaterial`,uniforms:ue(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ui.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(di),l.material.toneMapped=ar.getTransfer(i.colorSpace)!==y,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new N(new se(2,2),new ge({name:`BackgroundMaterial`,uniforms:ue(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ar.getTransfer(i.colorSpace)!==y,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function pi(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function mi(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function hi(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(m(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&m(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&m(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,maxSamples:y,samples:b}}function gi(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ee,s=new I,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var _i=256,ea=3,ta=20,na=256,ra=16,ia=3,aa=new V,oa=new F,sa=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gr(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=aa}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(oa));let h=new ur(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_i,nn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_i:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_r(e,!1,!1),n=Math.log2(e)-ea;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_r(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ca(),this._integrationMaterial=la());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ra);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ia)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(na*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ua());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ca(){return ei(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${na}u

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
	`)}function la(){return ei(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ra}},`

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
	`)}function ua(){return ei(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ta}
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
	`)}function da(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new hr(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new sa(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new sa(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function fa(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&x(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pa(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ot:gn)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ma(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ha(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:A(`WebGLInfo: Unknown draw mode:`,r)}}}}function ga(e,t,n){let r=new WeakMap,i=new at;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new u(g,m,h,d);_.type=fr,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new or(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function _a(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var eo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function to(t,n,r,i,o,s){let c=new a(n,r,{type:t,depthBuffer:o,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,d=null,f=new st;f.setAttribute(`position`,new oe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new oe([0,2,0,0,2,0],2));let p=new tn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new N(f,p),_=new h(-1,1,1,-1,0,1),v=null,y=null,b=!1,x,S=null,C=[],ee=!1,w=performance.now();this.setSize=function(e,t){c.setSize(e,t),l!==null&&l.setSize(e,t),u!==null&&u.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(t){C=t,ee=C.length>0&&C[0].isRenderPass===!0;let n=c.width,r=c.height;C.length>0&&l===null&&(l=new a(n,r,{type:g,depthBuffer:!1,stencilBuffer:!1}),u=new a(n,r,{type:g,depthBuffer:!1,stencilBuffer:!1}));let i=o===!0&&C.some(e=>e.needsDepthTexture===!0);i!==(c.depthTexture!==null)&&(i===!0&&d===null&&(d=new e(n,r),s===!0&&(d.format=en,d.type=ut)),c.dispose(),c.depthTexture=i?d:null,c.resolveDepthBuffer=i,c.storeMultisampledDepthBuffer=i);for(let e=0;e<C.length;e++){let t=C[e];t.setSize&&t.setSize(n,r),i&&t.needsDepthTexture===!0&&t.setDepthTexture&&t.setDepthTexture(d)}},this.begin=function(e,t){if(b||e.toneMapping===0&&C.length===0)return!1;if(S=t,t!==null){let e=t.width,n=t.height;(c.width!==e||c.height!==n)&&this.setSize(e,n)}return ee===!1&&e.setRenderTarget(c),x=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return ee},this.end=function(e){e.toneMapping=x,b=!0;let t=performance.now(),n=(t-w)/1e3;w=t;let r=c,i=l;for(let t=0;t<C.length;t++){let a=C[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===l?u:l))}if(v!==e.outputColorSpace||y!==e.toneMapping){v=e.outputColorSpace,y=e.toneMapping,p.defines={},ar.getTransfer(v)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=eo[y];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(S),e.render(m,_),S=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f.dispose(),p.dispose()}}var no=new mn,ro=new e(1,1),io=new ce(1),ao=new u,oo=new P,so=new i,co=[],lo=[],uo=new Float32Array(16),fo=new Float32Array(9),po=new Float32Array(4);function mo(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=co[i];if(a===void 0&&(a=new Float32Array(i),co[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ho(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function go(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function _o(e,t){let n=lo[t];n===void 0&&(n=new Int32Array(t),lo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function es(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ts(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ho(n,t))return;e.uniform2fv(this.addr,t),go(n,t)}}function ns(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ho(n,t))return;e.uniform3fv(this.addr,t),go(n,t)}}function rs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ho(n,t))return;e.uniform4fv(this.addr,t),go(n,t)}}function is(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ho(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),go(n,t)}else{if(ho(n,r))return;po.set(r),e.uniformMatrix2fv(this.addr,!1,po),go(n,r)}}function as(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ho(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),go(n,t)}else{if(ho(n,r))return;fo.set(r),e.uniformMatrix3fv(this.addr,!1,fo),go(n,r)}}function os(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ho(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),go(n,t)}else{if(ho(n,r))return;uo.set(r),e.uniformMatrix4fv(this.addr,!1,uo),go(n,r)}}function ss(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function cs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ho(n,t))return;e.uniform2iv(this.addr,t),go(n,t)}}function ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ho(n,t))return;e.uniform3iv(this.addr,t),go(n,t)}}function us(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ho(n,t))return;e.uniform4iv(this.addr,t),go(n,t)}}function ds(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function fs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ho(n,t))return;e.uniform2uiv(this.addr,t),go(n,t)}}function ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ho(n,t))return;e.uniform3uiv(this.addr,t),go(n,t)}}function ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ho(n,t))return;e.uniform4uiv(this.addr,t),go(n,t)}}function hs(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function gs(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?hs(ro):no,n.setTexture2D(t||a,i)}function _s(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||oo,i)}function ec(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?hs(io):so,n.setTextureCube(t||a,i)}function tc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ao,i)}function nc(e){switch(e){case 5126:return es;case 35664:return ts;case 35665:return ns;case 35666:return rs;case 35674:return is;case 35675:return as;case 35676:return os;case 5124:case 35670:return ss;case 35667:case 35671:return cs;case 35668:case 35672:return ls;case 35669:case 35673:return us;case 5125:return ds;case 36294:return fs;case 36295:return ps;case 36296:return ms;case 35678:case 36198:case 36298:case 36306:case 35682:return gs;case 35679:case 36299:case 36307:return _s;case 35680:case 36300:case 36308:case 36293:return ec;case 36289:case 36303:case 36311:case 36292:return tc}}function rc(e,t){e.uniform1fv(this.addr,t)}function ic(e,t){let n=mo(t,this.size,2);e.uniform2fv(this.addr,n)}function ac(e,t){let n=mo(t,this.size,3);e.uniform3fv(this.addr,n)}function oc(e,t){let n=mo(t,this.size,4);e.uniform4fv(this.addr,n)}function sc(e,t){let n=mo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function cc(e,t){let n=mo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function lc(e,t){let n=mo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function uc(e,t){e.uniform1iv(this.addr,t)}function dc(e,t){e.uniform2iv(this.addr,t)}function fc(e,t){e.uniform3iv(this.addr,t)}function pc(e,t){e.uniform4iv(this.addr,t)}function mc(e,t){e.uniform1uiv(this.addr,t)}function hc(e,t){e.uniform2uiv(this.addr,t)}function gc(e,t){e.uniform3uiv(this.addr,t)}function _c(e,t){e.uniform4uiv(this.addr,t)}function el(e,t,n){let r=this.cache,i=t.length,a=_o(n,i),o;ho(r,a)||(e.uniform1iv(this.addr,a),go(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?hs(ro):no;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function tl(e,t,n){let r=this.cache,i=t.length,a=_o(n,i);ho(r,a)||(e.uniform1iv(this.addr,a),go(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||oo,a[e])}function nl(e,t,n){let r=this.cache,i=t.length,a=_o(n,i),o;ho(r,a)||(e.uniform1iv(this.addr,a),go(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?hs(io):so;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function rl(e,t,n){let r=this.cache,i=t.length,a=_o(n,i);ho(r,a)||(e.uniform1iv(this.addr,a),go(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ao,a[e])}function il(e){switch(e){case 5126:return rc;case 35664:return ic;case 35665:return ac;case 35666:return oc;case 35674:return sc;case 35675:return cc;case 35676:return lc;case 5124:case 35670:return uc;case 35667:case 35671:return dc;case 35668:case 35672:return fc;case 35669:case 35673:return pc;case 5125:return mc;case 36294:return hc;case 36295:return gc;case 36296:return _c;case 35678:case 36198:case 36298:case 36306:case 35682:return el;case 35679:case 36299:case 36307:return tl;case 35680:case 36300:case 36308:case 36293:return nl;case 36289:case 36303:case 36311:case 36292:return rl}}var al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nc(t.type)}},ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=il(t.type)}},sl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},cl=/(\w+)(\])?(\[|\.)?/g;function ll(e,t){e.seq.push(t),e.map[t.id]=t}function ul(e,t,n){let r=e.name,i=r.length;for(cl.lastIndex=0;;){let a=cl.exec(r),o=cl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ll(n,l===void 0?new al(s,e,t):new ol(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new sl(s),ll(n,e)),n=e}}}var dl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ul(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var pl=37297,ml=0;function hl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var gl=new I;function _l(e){ar._getMatrix(gl,ar.workingColorSpace,e);let t=`mat3( ${gl.elements.map(e=>e.toFixed(4))} )`;switch(ar.getTransfer(e)){case ln:return[t,`LinearTransferOETF`];case y:return[t,`sRGBTransferOETF`];default:return m(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function eu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+hl(e.getShaderSource(t),r)}return i}var tu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},nu=new V;function ru(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function iu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function au(e){return e!==``}function ou(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function su(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cu=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(e){return e.replace(cu,uu)}function uu(e,t){let n=U[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return lu(n)}var du=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fu(e){return e.replace(du,pu)}function pu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function mu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var hu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},gu={302:`ENVMAP_MODE_REFRACTION`},_u={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ed(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return hu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=function(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:gu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}(n),d=function(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:_u[e.combine]||`ENVMAP_BLENDING_NONE`}(n),f=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(au).join(`
`)}(n),p=ru(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(au).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(au).join(`
`)).length>0&&(_+=`
`)):(g=[mu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(au).join(`
`),_=[mu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=tu[t];return n===void 0?(m(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,function(e,t){let n=_l(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ar.getLuminanceCoefficients(nu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${nu.x.toFixed(4)}, ${nu.y.toFixed(4)}, ${nu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(au).join(`
`)),o=lu(o),o=ou(o,n),o=su(o,n),s=lu(s),s=ou(s,n),s=su(s,n),o=fu(o),s=fu(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=fl(i,i.VERTEX_SHADER,y),S=fl(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=eu(i,x,`vertex`),n=eu(i,S,`fragment`);A(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):m(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),ee=new dl(i,h),w=iu(i,h)}let ee;this.getUniforms=function(){return ee===void 0&&C(this),ee};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(h,pl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ml++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var td=0,nd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rd(e),t.set(e,n)),n}},rd=class{constructor(e){this.id=td++,this.code=e,this.usedTimes=0}};function id(e,t,n,r,i,a){let o=new ht,s=new nd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function g(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&m(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let ee=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,w=ee===void 0?0:ee.length,T=0,E,D,te,O;if(v.morphAttributes.position!==void 0&&(T=1),v.morphAttributes.normal!==void 0&&(T=2),v.morphAttributes.color!==void 0&&(T=3),S){let e=ci[S];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),te=e.id,O=t.id}let k=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=h.isInstancedMesh===!0,j=h.isBatchedMesh===!0,M=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,N=!!i.displacementMap,P=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,et=i.sheen>0,tt=i.transmission>0,nt=fe&&!!i.anisotropyMap,F=pe&&!!i.clearcoatMap,rt=pe&&!!i.clearcoatNormalMap,it=pe&&!!i.clearcoatRoughnessMap,at=me&&!!i.diffuseRoughnessMap,I=_e&&!!i.iridescenceMap,ot=_e&&!!i.iridescenceThicknessMap,st=et&&!!i.sheenColorMap,ct=et&&!!i.sheenRoughnessMap,lt=!!i.specularMap,ut=!!i.specularColorMap,dt=!!i.specularIntensityMap,ft=tt&&!!i.transmissionMap,pt=tt&&!!i.thicknessMap,mt=!!i.gradientMap,ht=!!i.alphaMap,gt=i.alphaTest>0,_t=!!i.alphaHash,en=!!i.extensions,tn=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(tn=e.toneMapping);let nn=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,rn={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:te,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&h._colorsTexture!==null,instancing:A,instancingColor:A&&h.instanceColor!==null,instancingMorph:A&&h.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ar.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?nn.length-1:null,envMapSize:ae?nn[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:N,emissiveMap:P,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&function(e){return e===1030||e===37490||e===36285}(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:nt,clearcoat:pe,clearcoatMap:F,clearcoatNormalMap:rt,clearcoatRoughnessMap:it,diffuseRoughness:me,diffuseRoughnessMap:at,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:I,iridescenceThicknessMap:ot,sheen:et,sheenColorMap:st,sheenRoughnessMap:ct,specularMap:lt,specularColorMap:ut,specularIntensityMap:dt,transmission:tt,transmissionMap:ft,thicknessMap:pt,gradientMap:mt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ht,alphaTest:gt,alphaHash:_t,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:N&&p(i.displacementMap.channel),emissiveMapUv:P&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:nt&&p(i.anisotropyMap.channel),clearcoatMapUv:F&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:rt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:I&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:st&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ct&&p(i.sheenRoughnessMap.channel),specularMapUv:lt&&p(i.specularMap.channel),specularColorMapUv:ut&&p(i.specularColorMap.channel),specularIntensityMapUv:dt&&p(i.specularIntensityMap.channel),transmissionMapUv:ft&&p(i.transmissionMap.channel),thicknessMapUv:pt&&p(i.thicknessMap.channel),alphaMapUv:ht&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(M||ht),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:tn,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&ar.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:P&&i.emissiveMap.isVideoTexture===!0&&ar.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:en&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(en&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return rn.vertexUv1s=c.has(1),rn.vertexUv2s=c.has(2),rn.vertexUv3s=c.has(3),c.clear(),rn},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(h(t,e),g(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ci[t];n=on.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ed(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ad(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function od(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cd(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||od),r.length>1&&r.sort(t||sd),i.length>1&&i.sort(t||sd)}}}function ld(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new cd,e.set(t,[i])):n>=r.length?(i=new cd,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ud(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new F};break;case`SpotLight`:n={position:new V,direction:new V,color:new F,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new F,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new F,groundColor:new F};break;case`RectAreaLight`:n={color:new F,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function dd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new or};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new or,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var fd=0;function pd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function md(e){let t=new ud,n=dd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new dr,o=new dr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(pd);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,ee=x.distance,w=null;if(x.shadow&&x.shadow.map&&(w=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=w;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=w,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=ee,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=w,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=w,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=fd++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hd(e){let t=new md(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function gd(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hd(e),t.set(n,[a])):r>=i.length?(a=new hd(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _d=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ef=`uniform sampler2D shadow_pass;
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
}`,tf=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],nf=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],rf=new dr,af=new V,of=new V;function sf(t,r,i){let o=new pe,s=new or,l=new or,u=new at,d=new lr,f=new de,p={},h=i.maxTextureSize,_={0:1,1:0,2:2},v=new ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new or},radius:{value:4}},vertexShader:_d,fragmentShader:ef}),y=v.clone();y.defines.HORIZONTAL_PASS=1;let b=new st;b.setAttribute(`position`,new nr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new N(b,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let C=this.type;this.render=function(r,i,d){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||r.length===0)return;this.type===2&&(m(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let f=t.getRenderTarget(),p=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),v=t.state;v.setBlending(0),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let y=C!==this.type;y&&i.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let f=0,p=r.length;f<p;f++){let p=r[f],_=p.shadow;if(_===void 0){m(`WebGLShadowMap:`,p,`has no shadow.`);continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;s.copy(_.mapSize);let b=_.getFrameExtents();s.multiply(b),l.copy(_.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(l.x=Math.floor(h/b.x),s.x=l.x*b.x,_.mapSize.x=l.x),s.y>h&&(l.y=Math.floor(h/b.y),s.y=l.y*b.y,_.mapSize.y=l.y));let x=t.state.buffers.depth.getReversed();if(_.camera._reversedDepth=x,_.map===null||y===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===3){if(p.isPointLight){m(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}_.map=new a(s.x,s.y,{format:c,type:g,minFilter:ir,magFilter:ir,generateMipmaps:!1}),_.map.texture.name=p.name+`.shadowMap`,_.map.depthTexture=new e(s.x,s.y,fr),_.map.depthTexture.name=p.name+`.shadowMapDepth`,_.map.depthTexture.format=k,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=n,_.map.depthTexture.magFilter=n}else p.isPointLight?(_.map=new hr(s.x),_.map.depthTexture=new ce(s.x,cn)):(_.map=new a(s.x,s.y),_.map.depthTexture=new e(s.x,s.y,cn)),_.map.depthTexture.name=p.name+`.shadowMap`,_.map.depthTexture.format=k,this.type===1?(_.map.depthTexture.compareFunction=x?518:515,_.map.depthTexture.minFilter=ir,_.map.depthTexture.magFilter=ir):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=n,_.map.depthTexture.magFilter=n);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==s.x||_.map.height!==s.y)&&_.map.setSize(s.x,s.y);let S=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();p.isPointLight!==!0&&_.updateMatrices(p,d);let C=_.camera.layers.mask&0xfffffffe?_.camera.layers:d.layers;for(let e=0;e<S;e++){let n=_.getCamera(e);if(p.isPointLight){let t=_.camera,n=_.matrix,r=p.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),af.setFromMatrixPosition(p.matrixWorld),t.position.copy(af),of.copy(t.position),of.add(tf[e]),t.up.copy(nf[e]),t.lookAt(of),t.updateMatrixWorld(),n.makeTranslation(-af.x,-af.y,-af.z),rf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),_._frustum.setFromProjectionMatrix(rf,t.coordinateSystem,t.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)t.setRenderTarget(_.map,e),t.clear();else{e===0&&(t.setRenderTarget(_.map),t.clear());let n=_.getViewport(e);u.set(l.x*n.x,l.y*n.y,l.x*n.z,l.y*n.w),v.viewport(u)}o=_.getFrustum(e),T(i,d,n,p,C,this.type)}_.isPointLightShadow!==!0&&this.type===3&&ee(_,d),_.needsUpdate=!1}C=this.type,S.needsUpdate=!1,t.setRenderTarget(f,p,_)};function ee(e,n){let i=r.update(x);v.defines.VSM_SAMPLES!==e.blurSamples&&(v.defines.VSM_SAMPLES=e.blurSamples,y.defines.VSM_SAMPLES=e.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),e.mapPass===null?e.mapPass=new a(s.x,s.y,{format:c,type:g}):(e.mapPass.width!==e.map.width||e.mapPass.height!==e.map.height)&&e.mapPass.setSize(e.map.width,e.map.height),v.uniforms.shadow_pass.value=e.map.depthTexture,v.uniforms.resolution.value.set(e.map.width,e.map.height),v.uniforms.radius.value=e.radius,t.setRenderTarget(e.mapPass),t.clear(),t.renderBufferDirect(n,null,i,v,x,null),y.uniforms.shadow_pass.value=e.mapPass.texture,y.uniforms.resolution.value.set(e.map.width,e.map.height),y.uniforms.radius.value=e.radius,t.setRenderTarget(e.map),t.clear(),t.renderBufferDirect(n,null,i,y,x,null)}function w(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?f:d,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=p[e];r===void 0&&(r={},p[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?_[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function T(e,n,i,a,s,c){if(e.visible===!1)return;if(e.layers.test(s)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&c===3)&&(!e.frustumCulled||e.intersectsFrustum(o))){e.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,e.matrixWorld);let o=r.update(e),s=e.material;if(Array.isArray(s)){let r=o.groups;for(let l=0,u=r.length;l<u;l++){let u=r[l],d=s[u.materialIndex];if(d&&d.visible){let r=w(e,d,a,c);e.onBeforeShadow(t,e,n,i,o,r,u),t.renderBufferDirect(i,null,o,r,e,u),e.onAfterShadow(t,e,n,i,o,r,u)}}}else if(s.visible){let r=w(e,s,a,c);e.onBeforeShadow(t,e,n,i,o,r,null),t.renderBufferDirect(i,null,o,r,e,null),e.onAfterShadow(t,e,n,i,o,r,null)}}let l=e.children;for(let e=0,t=l.length;e<t;e++)T(l[e],n,i,a,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in p){let n=p[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function cf(e,t){let n=new function(){let t=!1,n=new at,r=null,i=new at(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):P(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=p[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):P(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new F(0,0,0),C=0,ee=!1,w=null,T=null,E=null,D=null,te=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ne=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=ne>=1);let M=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new at().fromArray(ie),se=new at().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),N(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),N(e.CULL_FACE),fe(0);function N(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function P(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(P(e.BLEND),m=!1);else if(m===!1&&(N(e.BLEND),m=!0),t!==5){if(t!==h||u!==ee){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:A(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:A(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:A(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:A(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,ee=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(ue[n],ue[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=t,ee=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?P(e.CULL_FACE):(N(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(N(e.POLYGON_OFFSET_FILL),(D!==n||te!==i)&&(D=n,te=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):P(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:N,disable:P,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?P(e.CULL_FACE):N(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):P(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?N(e.SCISSOR_TEST):P(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+O-1:M);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=re[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){A(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){A(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){A(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){A(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){A(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){A(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){A(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){A(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){A(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){A(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,re={},l={},a={},u=new WeakMap,d=[],f=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new F(0,0,0),C=0,ee=!1,w=null,T=null,E=null,D=null,te=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function lf(e,r,i,a,o,s,c){let u=r.has(`WEBGL_multisampled_render_to_texture`)?r.get(`WEBGL_multisampled_render_to_texture`):null,d=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),f=new or,p=new WeakMap,h=new Set,g,_=new WeakMap,v=new Set,y=new FinalizationRegistry(e=>v.delete(e)),b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return b?new OffscreenCanvas(e,t):l(`canvas`)}function C(e,t,n){let r=1,i=lt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);g===void 0&&(g=S(n,a));let o=t?S(n,a):g;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),m(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&m(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function ee(e){return e.type===1015&&(r.has(`OES_texture_float_linear`)===!1||r.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(t,n,i,a,o,s=!1){if(t!==null){if(e[t]!==void 0)return e[t];m(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let c;a&&((c=r.get(`EXT_texture_norm16`))||m(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=n;if(n===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),n===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),n===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),n===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),n===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),n===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),n===e.RGBA){let t=s?ln:ar.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&r.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,m(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return ee(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);a.get(e).__ref=t,v.add(t),y.register(e,t,t)}function ne(e){let t=a.get(e).__ref;t!==void 0&&(v.delete(t),y.unregister(t))}function j(e){ie(e.target)}function M(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,j),ne(e),oe(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&h.delete(e)}function ae(e){e.removeEventListener(`dispose`,M),ne(e),ce(e)}function oe(e){let t=a.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=_.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&_.delete(n)}a.remove(e)}function se(t){let n=a.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=_.get(r);delete i[n.__cacheKey],c.memory.textures--}function ce(t){let n=a.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ie(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=a.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),a.remove(i[t])}a.remove(t)}let le=0;function N(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function P(t,n){let r=a.get(t);if(t.isVideoTexture&&function(e){let t=c.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)m(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)m(`WebGLRenderer: Texture marked for update but image is incomplete`);else{et(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function ue(t,n){let r=a.get(t);t.version>0&&r.__version!==t.version?tt(r,t,n):i.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let de={[re]:e.REPEAT,[ft]:e.CLAMP_TO_EDGE,[rn]:e.MIRRORED_REPEAT},fe={[n]:e.NEAREST,[E]:e.NEAREST_MIPMAP_NEAREST,[_t]:e.NEAREST_MIPMAP_LINEAR,[ir]:e.LINEAR,[dt]:e.LINEAR_MIPMAP_NEAREST,[ct]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(t,i){let s=i.magFilter,c=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&r.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&x(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=n,c=c!==1003&&c!==1006&&i.mipmaps.length>0?E:n),e.texParameteri(t,e.TEXTURE_WRAP_S,de[i.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,de[i.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,de[i.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,fe[s]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,fe[c]),i.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,pe[i.compareFunction])),r.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&r.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||a.get(i).__currentAnisotropy){let n=r.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,o.getMaxAnisotropy())),a.get(i).__currentAnisotropy=i.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),k(n));let i=n.source,a=_.get(i);a===void 0&&(a={},_.set(i,a));let o=N(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,n,r,a){let o=t.updateRanges;if(o.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=ge(r.start,n.width,4),c=ge(t.start,n.width,4);r.start<=i+1&&a===c&&ge(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=i.getParameter(e.UNPACK_ROW_LENGTH),l=i.getParameter(e.UNPACK_SKIP_PIXELS),u=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;i.pixelStorei(e.UNPACK_SKIP_PIXELS,u),i.pixelStorei(e.UNPACK_SKIP_ROWS,d),i.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,r,a,n.data)}t.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,c),i.pixelStorei(e.UNPACK_SKIP_PIXELS,l),i.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function et(n,r,c){let l=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(l=e.TEXTURE_3D);let u=he(n,r),d=r.source;i.bindTexture(l,n.__webglTexture,e.TEXTURE0+c);let f=a.get(d);if(d.version!==f.__version||u===!0){if(i.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=ar.getPrimaries(ar.workingColorSpace),n=r.colorSpace===``?null:ar.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===n?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}i.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let a=C(r.image,!1,o.maxTextureSize);a=st(r,a);let p=s.convert(r.format,r.colorSpace),g=s.convert(r.type),_=D(r.internalFormat,p,g,r.normalized,r.colorSpace,r.isVideoTexture);me(l,r);let v,y=r.mipmaps,b=r.isVideoTexture!==!0,x=f.__version===void 0||u===!0,S=d.dataReady,T=O(r,a);if(r.isDepthTexture)_=te(r.format===en,r.type),x&&(b?i.texStorage2D(e.TEXTURE_2D,1,_,a.width,a.height):i.texImage2D(e.TEXTURE_2D,0,_,a.width,a.height,0,p,g,null));else if(r.isDataTexture){if(y.length>0){b&&x&&i.texStorage2D(e.TEXTURE_2D,T,_,y[0].width,y[0].height);for(let t=0,n=y.length;t<n;t++)v=y[t],b?S&&i.texSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,p,g,v.data):i.texImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,p,g,v.data);r.generateMipmaps=!1}else b?(x&&i.texStorage2D(e.TEXTURE_2D,T,_,a.width,a.height),S&&_e(r,a,p,g)):i.texImage2D(e.TEXTURE_2D,0,_,a.width,a.height,0,p,g,a.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){b&&x&&i.texStorage3D(e.TEXTURE_2D_ARRAY,T,_,y[0].width,y[0].height,a.depth);for(let n=0,o=y.length;n<o;n++)if(v=y[n],r.format!==1023){if(p!==null){if(b){if(S){if(r.layerUpdates.size>0){let a=t(v.width,v.height,r.format,r.type);for(let t of r.layerUpdates){let r=v.data.subarray(t*a/v.data.BYTES_PER_ELEMENT,(t+1)*a/v.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,n,0,0,t,v.width,v.height,1,p,r)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,n,0,0,0,v.width,v.height,a.depth,p,v.data)}}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,n,_,v.width,v.height,a.depth,0,v.data,0,0)}else m(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else b?S&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,n,0,0,0,v.width,v.height,a.depth,p,g,v.data):i.texImage3D(e.TEXTURE_2D_ARRAY,n,_,v.width,v.height,a.depth,0,p,g,v.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{b&&x&&i.texStorage2D(e.TEXTURE_2D,T,_,y[0].width,y[0].height);for(let t=0,n=y.length;t<n;t++)v=y[t],r.format===1023?b?S&&i.texSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,p,g,v.data):i.texImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,p,g,v.data):p===null?m(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?S&&i.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,p,v.data):i.compressedTexImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,v.data)}}else if(r.isDataArrayTexture){if(b){if(x&&i.texStorage3D(e.TEXTURE_2D_ARRAY,T,_,a.width,a.height,a.depth),S){if(r.layerUpdates.size>0){let n=t(a.width,a.height,r.format,r.type);for(let t of r.layerUpdates){let r=a.data.subarray(t*n/a.data.BYTES_PER_ELEMENT,(t+1)*n/a.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,t,a.width,a.height,1,p,g,r)}r.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,a.width,a.height,a.depth,p,g,a.data)}}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,_,a.width,a.height,a.depth,0,p,g,a.data)}else if(r.isData3DTexture)b?(x&&i.texStorage3D(e.TEXTURE_3D,T,_,a.width,a.height,a.depth),S&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,a.width,a.height,a.depth,p,g,a.data)):i.texImage3D(e.TEXTURE_3D,0,_,a.width,a.height,a.depth,0,p,g,a.data);else if(r.isFramebufferTexture){if(x){if(b)i.texStorage2D(e.TEXTURE_2D,T,_,a.width,a.height);else{let t=a.width,n=a.height;for(let r=0;r<T;r++)i.texImage2D(e.TEXTURE_2D,r,_,t,n,0,p,g,null),t>>=1,n>>=1}}}else if(r.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let t=e.canvas,o;if(t.getAttribute(`content`)!==`drawable`&&t.setAttribute(`content`,`drawable`),a.hasAttribute(`drawable`)||a.setAttribute(`drawable`,``),a.parentNode!==t){t.appendChild(a),h.add(r),t.onpaint=e=>{let t=e.changedElements;for(let e of h)t.includes(e.image)&&(e.needsUpdate=!0)},t.requestPaint();return}try{o=t.getElementImageDefaultSize(a)}catch(e){if(e.name!==`InvalidStateError`)throw e;t.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(x||n.__width!==s||n.__height!==c)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),n.__width=s,n.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,a,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(b&&x){let t=lt(y[0]);i.texStorage2D(e.TEXTURE_2D,T,_,t.width,t.height)}for(let t=0,n=y.length;t<n;t++)v=y[t],b?S&&i.texSubImage2D(e.TEXTURE_2D,t,0,0,p,g,v):i.texImage2D(e.TEXTURE_2D,t,_,p,g,v);r.generateMipmaps=!1}else if(b){if(x){let t=lt(a);i.texStorage2D(e.TEXTURE_2D,T,_,t.width,t.height)}S&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,p,g,a)}else i.texImage2D(e.TEXTURE_2D,0,_,p,g,a);ee(r)&&r.mipmapsAutoUpdate===!0&&w(l),f.__version=d.version,r.onUpdate&&r.onUpdate(r)}n.__version=r.version}function tt(t,n,r){if(n.image.length!==6)return;let c=he(t,n),l=n.source;i.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let u=a.get(l);if(l.version!==u.__version||c===!0){i.activeTexture(e.TEXTURE0+r);let t=ar.getPrimaries(ar.workingColorSpace),a=n.colorSpace===``?null:ar.getPrimaries(n.colorSpace),d=n.colorSpace===``||t===a?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!f&&!p?h[e]=C(n.image[e],!0,o.maxCubemapSize):h[e]=p?n.image[e].image:n.image[e],h[e]=st(n,h[e]);let g=h[0],_=s.convert(n.format,n.colorSpace),v=s.convert(n.type),y=D(n.internalFormat,_,v,n.normalized,n.colorSpace),b=n.isVideoTexture!==!0,x=u.__version===void 0||c===!0,S=l.dataReady,T=O(n,g),E;if(me(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(y=te(n.format===en,n.type),x){if(b)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(f){b&&x&&i.texStorage2D(e.TEXTURE_CUBE_MAP,T,y,g.width,g.height);for(let t=0;t<6;t++){E=h[t].mipmaps;for(let r=0;r<E.length;r++){let a=E[r];n.format===1023?b?S&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,v,a.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,_,v,a.data):_===null?m(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,a.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,a.data)}}}else{if(E=n.mipmaps,b&&x){E.length>0&&T++;let t=lt(h[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,T,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?S&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let n=0;n<E.length;n++){let r=E[n].image[t].image;b?S&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,_,v,r.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,r.width,r.height,0,_,v,r.data)}}else{b?S&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let n=0;n<E.length;n++){let r=E[n];b?S&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,_,v,r.image[t]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,_,v,r.image[t])}}}ee(n)&&n.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),u.__version=l.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function nt(t,n,r,o,c,l){let d=s.convert(r.format,r.colorSpace),f=s.convert(r.type),p=D(r.internalFormat,d,f,r.normalized,r.colorSpace),m=a.get(n),h=a.get(r);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>l),r=Math.max(1,n.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?i.texImage3D(c,l,p,t,r,n.depth,0,d,f,null):i.texImage2D(c,l,p,t,r,0,d,f,null)}i.bindFramebuffer(e.FRAMEBUFFER,t),ot(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,c,h.__webglTexture,0,I(n)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,c,h.__webglTexture,l),i.bindFramebuffer(e.FRAMEBUFFER,null)}function F(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ot(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,I(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,I(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),l=D(a.internalFormat,o,c,a.normalized,a.colorSpace);ot(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,I(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,I(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function rt(t,n,r){let o=n.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=a.get(n.depthTexture);s.__renderTarget=n;let c=o?n.depthTexture.image[0]:n.depthTexture.image;s.__webglTexture&&c.width===n.width&&c.height===n.height||(c.width=n.width,c.height=n.height,n.depthTexture.needsUpdate=!0),o?ue(n.depthTexture,0):P(n.depthTexture,0);let l=s.__webglTexture,d=I(n),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)ot(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else if(n.depthTexture.format===1027)ot(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function it(t){let n=a.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)rt(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?rt(n.__webglFramebuffer[0],t,0):rt(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(i.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),F(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),F(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}i.bindFramebuffer(e.FRAMEBUFFER,null)}let at=[];function I(e){return Math.min(o.maxSamples,e.samples)}function ot(e){let t=a.get(e);return e.samples>0&&r.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function st(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ar.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&m(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):A(`WebGLTextures: Unsupported texture color space:`,n)),t}function lt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(f.width=e.naturalWidth||e.width,f.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(f.width=e.displayWidth,f.height=e.displayHeight):(f.width=e.width,f.height=e.height),f}this.allocateTextureUnit=function(){let e=le;return e>=o.maxTextures&&m(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+o.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=P,this.setTexture2DArray=function(t,n){let r=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?et(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),i.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?et(r,t,n):i.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=ue,this.rebindTextures=function(t,n,r){let i=a.get(t);n!==void 0&&nt(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&it(t)},this.setupRenderTarget=function(t){let n=t.texture,r=a.get(t),o=a.get(n);t.addEventListener(`dispose`,M),k(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=n.version,c.memory.textures++),u){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=a.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&ot(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let i=l[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let a=s.convert(i.format,i.colorSpace),o=s.convert(i.type),c=D(i.internalFormat,a,o,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),u=I(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),F(r.__webglDepthRenderbuffer,t,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){i.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),me(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)nt(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else nt(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);ee(n)?w(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),i.unbindTexture()}else if(d){for(let n=0,o=l.length;n<o;n++){let o=l[n],s=a.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(c,s.__webglTexture),me(c,o),nt(r.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,c,0),ee(o)&&w(c)}i.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(a,o.__webglTexture),me(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)nt(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else nt(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);ee(n)?w(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),i.unbindTexture()}t.depthBuffer&&it(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(ee(r)&&r.mipmapsAutoUpdate===!0){let t=T(e),n=a.get(r).__webglTexture;i.bindTexture(t,n),w(t),i.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ot(t)===!1){let n=t.textures,r=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=a.get(t),u=n.length>1;if(u)for(let t=0;t<n.length;t++)i.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let i=0;i<n.length;i++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[i]);let t=a.get(n[i]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,o,0,0,r,o,s,e.NEAREST),d===!0&&(at.length=0,at.push(e.COLOR_ATTACHMENT0+i),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&at.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,at))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<n.length;t++){i.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let r=a.get(n[t]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&d){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=ot,this.dispose=function(){for(let e of v){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}v.clear(),h.clear()}}function uf(e,t){return{convert:function(n,r=``){let i,a=ar.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var df=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ff=`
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

}`,pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new f(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ge({vertexShader:df,fragmentShader:ff,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new N(new se(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mf=class extends M{constructor(t,n){super();let r=this,i=null,o=1,s=null,c=`local-floor`,l=1,u=null,d=null,p=null,h=null,g=null,_=null,v=typeof XRWebGLBinding<`u`,y=new pf,b={},x=n.getContextAttributes(),ee=null,w=null,T=[],E=[],D=new or,te=null,O=null,ne=new S;ne.viewport=new at;let A=new S;A.viewport=new at;let j=[ne,A],M=new dn,re=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=T[e];return t===void 0&&(t=new cr,T[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=T[e];return t===void 0&&(t=new cr,T[e]=t),t.getGripSpace()},this.getHand=function(e){let t=T[e];return t===void 0&&(t=new cr,T[e]=t),t.getHandSpace()};function ae(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=T[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){i.removeEventListener(`select`,ae),i.removeEventListener(`selectstart`,ae),i.removeEventListener(`selectend`,ae),i.removeEventListener(`squeeze`,ae),i.removeEventListener(`squeezestart`,ae),i.removeEventListener(`squeezeend`,ae),i.removeEventListener(`end`,oe),i.removeEventListener(`inputsourceschange`,se);for(let e=0;e<T.length;e++){let t=E[e];t!==null&&(E[e]=null,T[e].disconnect(t))}re=null,ie=null,y.reset();for(let e in b)delete b[e];if(t.setRenderTarget(ee),g=null,h=null,p=null,i=null,w=null,P.stop(),r.isPresenting=!1,t.setPixelRatio(te),t.setSize(D.width,D.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){o=e,r.isPresenting===!0&&m(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,r.isPresenting===!0&&m(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return h===null?g:h},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(i,n)),p},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(d){if((i=d)!==null){if(ee=t.getRenderTarget(),i.addEventListener(`select`,ae),i.addEventListener(`selectstart`,ae),i.addEventListener(`selectend`,ae),i.addEventListener(`squeeze`,ae),i.addEventListener(`squeezestart`,ae),i.addEventListener(`squeezeend`,ae),i.addEventListener(`end`,oe),i.addEventListener(`inputsourceschange`,se),x.xrCompatible!==!0&&await n.makeXRCompatible(),te=t.getPixelRatio(),t.getSize(D),v&&`createProjectionLayer`in XRWebGLBinding.prototype){let r=null,s=null,c=null;x.depth&&(c=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,r=x.stencil?en:k,s=x.stencil?ut:cn);let l={colorFormat:n.RGBA8,depthFormat:c,scaleFactor:o};p=this.getBinding(),h=p.createProjectionLayer(l),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),w=new a(h.textureWidth,h.textureHeight,{format:et,type:rr,depthTexture:new e(h.textureWidth,h.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,r),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let e={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(i,n,e),i.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new a(g.framebufferWidth,g.framebufferHeight,{format:et,type:rr,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),u=null,s=await i.requestReferenceSpace(c),P.setContext(i),P.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,T[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<T.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=T[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;y.texture!==null&&(y.depthNear>0&&(t=y.depthNear),y.depthFar>0&&(n=y.depthFar)),M.near=A.near=ne.near=t,M.far=A.far=ne.far=n,(re!==M.near||ie!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),re=M.near,ie=M.far),M.layers.mask=e.layers.mask|6,ne.layers.mask=M.layers.mask&-5,A.layers.mask=M.layers.mask&-3;let r=e.parent,a=M.cameras;ce(M,r);for(let e=0;e<a.length;e++)ce(a[e],r);M.projectionMatrix.copy(ne.projectionMatrix),M.projectionMatrixInverse.copy(ne.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),le(e,M,r)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=C*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(h!==null||g!==null)return l},this.setFoveation=function(e){l=e,h!==null&&(h.fixedFoveation=e),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=e)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)},this.getCameraTexture=function(e){return b[e]};let N=null,P=new pr;P.setAnimationLoop(function(e,n){if(d=n.getViewerPose(u||s),_=n,d!==null){let e=d.views;g!==null&&(t.setRenderTargetFramebuffer(w,g.framebuffer),t.setRenderTarget(w));let n=!1;e.length!==M.cameras.length&&(M.cameras.length=0,n=!0);for(let r=0;r<e.length;r++){let i=e[r],a=null;if(g!==null)a=g.getViewport(i);else{let e=p.getViewSubImage(h,i);a=e.viewport,r===0&&(t.setRenderTargetTextures(w,e.colorTexture,e.depthStencilTexture),t.setRenderTarget(w))}let o=j[r];o===void 0&&(o=new S,o.layers.enable(r),o.viewport=new at,j[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),n===!0&&M.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&v){p=r.getBinding();let t=p.getDepthInformation(e[0]);t&&t.isValid&&t.texture&&y.init(t,i.renderState)}if(a&&a.includes(`camera-access`)&&v){t.state.unbindTexture(),p=r.getBinding();for(let t=0;t<e.length;t++){let n=e[t].camera;if(n){let e=b[n];e||(e=new f,b[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<T.length;e++){let t=E[e],r=T[e];t!==null&&r!==void 0&&r.update(t,n,u||s)}N&&N(e,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),_=null}),this.setAnimationLoop=function(e){N=e},this.dispose=function(){}}},hf=new dr,gf=new I;gf.set(-1,0,0,0,1,0,0,0,1);function _f(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(hf.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(gf),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gt(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function ep(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?m(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):m(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var tp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),np=null;function rp(){return np===null&&(np=new s(tp,16,16,c,g),np.name=`DFG_LUT`,np.minFilter=ir,np.magFilter=ir,np.wrapS=ft,np.wrapT=ft,np.generateMipmaps=!1,np.needsUpdate=!0),np}var ip=class{constructor(e={}){let{canvas:t=d(),context:n=null,depth:r=!0,stencil:i=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=rr}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=o;let y=h,b=new Set([nt,ne,te]),x=new Set([rr,cn,rt,ut,mt,pt]),S=new Uint32Array(4),C=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,E=null,D=[],O=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,M=!1,re=null,ae=null,oe=null,se=null;this._outputColorSpace=me;let ce=0,N=0,P=null,ue=-1,de=null,fe=new at,he=new at,ge=null,_e=new F(0),et=0,tt=t.width,it=t.height,I=1,ot=null,st=null,lt=new at(0,0,tt,it),dt=new at(0,0,tt,it),ft=!1,ht=new pe,gt=new v,_t=!1,en=!1,tn=new dr,nn=new V,rn=new at,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},on=!1;function sn(){return P===null?I:1}let L=n;function ln(e,n){return t.getContext(e,n)}let un,dn,R,fn,z,B,pn,mn,hn,gn,_n,er,tr,nr,ir,or,sr,cr,lr,ur,H,fr,U;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,_r,!1),t.addEventListener(`webglcontextrestored`,ei,!1),t.addEventListener(`webglcontextcreationerror`,ti,!1),L===null){let t=`webgl2`;if((L=ln(t,e))===null)throw ln(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}hr()}catch(e){throw t.removeEventListener(`webglcontextlost`,_r,!1),t.removeEventListener(`webglcontextrestored`,ei,!1),t.removeEventListener(`webglcontextcreationerror`,ti,!1),A(`WebGLRenderer: `+e.message),e}function hr(){un=new fa(L),un.init(),H=new uf(L,un),dn=new hi(L,un,e,H),R=new cf(L,un),dn.reversedDepthBuffer&&p&&R.buffers.depth.setReversed(!0),ae=L.createFramebuffer(),oe=L.createFramebuffer(),se=L.createFramebuffer(),fn=new ha(L),z=new ad,B=new lf(L,un,R,z,dn,H,fn),pn=new da(j),mn=new mr(L),fr=new pi(L,mn),hn=new pa(L,mn,fn,fr),gn=new _a(L,hn,mn,fr,fn),cr=new ga(L,dn,B),ir=new gi(z),_n=new id(j,pn,un,dn,fr,ir),er=new _f(j,z),tr=new ld,nr=new gd(un),sr=new fi(j,pn,R,gn,_,c),or=new sf(j,gn,dn),U=new ep(L,fn,dn,R),lr=new mi(L,un,fn),ur=new ma(L,un,fn),fn.programs=_n.programs,j.capabilities=dn,j.extensions=un,j.properties=z,j.renderLists=tr,j.shadowMap=or,j.state=R,j.info=fn}y!==1009&&(k=new to(y,t.width,t.height,s,r,i));let gr=new mf(j,L);this.xr=gr,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=un.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=un.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&e!==I&&(I=e,this.setSize(tt,it,!1))},this.getSize=function(e){return e.set(tt,it)},this.setSize=function(e,n,r=!0){gr.isPresenting?m(`WebGLRenderer: Can't change size while VR device is presenting.`):(tt=e,it=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(tt*I,it*I).floor()},this.setDrawingBufferSize=function(e,n,r){tt=e,it=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009)A(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){m(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(lt)},this.setViewport=function(e,t,n,r){e.isVector4?lt.set(e.x,e.y,e.z,e.w):lt.set(e,t,n,r),R.viewport(fe.copy(lt).multiplyScalar(sn()).round())},this.getScissor=function(e){return e.copy(dt)},this.setScissor=function(e,t,n,r){e.isVector4?dt.set(e.x,e.y,e.z,e.w):dt.set(e,t,n,r),R.scissor(he.copy(dt).multiplyScalar(sn()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(e){R.setScissorTest(ft=e)},this.setOpaqueSort=function(e){ot=e},this.setTransparentSort=function(e){st=e},this.getClearColor=function(e){return e.copy(sr.getClearColor())},this.setClearColor=function(){sr.setClearColor(...arguments)},this.getClearAlpha=function(){return sr.getClearAlpha()},this.setClearAlpha=function(){sr.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=b.has(t)}if(e){let e=P.texture.type,t=x.has(e),n=sr.getClearColor(),r=sr.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,L.clearBufferuiv(L.COLOR,0,S)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,L.clearBufferiv(L.COLOR,0,C))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,_r,!1),t.removeEventListener(`webglcontextrestored`,ei,!1),t.removeEventListener(`webglcontextcreationerror`,ti,!1),k!==null&&k.dispose(),sr.dispose(),tr.dispose(),nr.dispose(),B.dispose(),z.dispose(),pn.dispose(),gn.dispose(),hn.dispose(),fr.dispose(),U.dispose(),_n.dispose(),gr.dispose(),gr.removeEventListener(`sessionstart`,ai),gr.removeEventListener(`sessionend`,oi),si.stop()};function _r(e){e.preventDefault(),T(`WebGLRenderer: Context Lost.`),M=!0}function ei(){T(`WebGLRenderer: Context Restored.`),M=!1;let e=fn.autoReset,t=or.enabled,n=or.autoUpdate,r=or.needsUpdate,i=or.type;hr(),fn.autoReset=e,or.enabled=t,or.autoUpdate=n,or.needsUpdate=r,or.type=i}function ti(e){A(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ni(e){let t=e.target;t.removeEventListener(`dispose`,ni),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){_n.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_n.releaseShaderCache(e)})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=an);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ia(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=hn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;fr.setup(i,r,s,n,c);let h,g=lr;if(c!==null&&(h=mn.get(c),(g=ur).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*sn()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*sn()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(un.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mn.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ri(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),_t===!0&&ir.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ea(e,t,r),e.side=0,e.needsUpdate=!0,ea(e,t,r),e.side=2):ea(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),E=nr.get(n),E.init(t),O.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),re!==null&&re.updateLights(E.state.lightsArray),en=this.localClippingEnabled,(_t=ir.init(this.clippingPlanes,en))===!0&&ir.setGlobalState(this.clippingPlanes,t),re!==null&&or.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ri(o,n,t,e),r.add(o)}else ri(i,n,t,e),r.add(i)}}),E=O.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}un.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ii=null;function ai(){si.stop()}function oi(){si.start()}let si=new pr;si.setAnimationLoop(function(e){ii&&ii(e)}),typeof self<`u`&&si.setContext(self),this.setAnimationLoop=function(e){ii=e,gr.setAnimationLoop(e),e===null?si.stop():si.start()},gr.addEventListener(`sessionstart`,ai),gr.addEventListener(`sessionend`,oi),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){A(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(M===!0)return;re!==null&&re.renderStart(e,t);let n=gr.enabled===!0&&gr.isPresenting===!0,r=k!==null&&(P===null||n)&&k.begin(j,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),gr.enabled===!0&&gr.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(gr.cameraAutoUpdate===!0&&gr.updateCamera(t),t=gr.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,P),E=nr.get(e,O.length),E.init(t),E.state.textureUnits=B.getTextureUnits(),O.push(E),tn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?gt.setFromArrayCamera(t):ht.setFromProjectionMatrix(tn,le,t.reversedDepth),en=this.localClippingEnabled,_t=ir.init(this.clippingPlanes,en),w=tr.get(e,D.length),w.init(),D.push(w),this.info.render.frame++,gr.enabled===!0&&gr.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&W(e,t,-1/0,j.sortObjects)}W(e,t,0,j.sortObjects),w.finish(),re!==null&&re.updateLights(E.state.lightsArray),j.sortObjects===!0&&w.sort(ot,st),(on=gr.enabled===!1||gr.isPresenting===!1||gr.hasDepthSensing()===!1)&&sr.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),_t===!0&&ir.beginShadows();let i=E.state.shadowsArray;if(or.render(i,e,t),_t===!0&&ir.endShadows(),(r&&k.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)li(n,r,e,i[t]);on&&sr.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ci(w,e,n,n.viewport)}}else r.length>0&&li(n,r,e,t),on&&sr.render(e),ci(w,e,t)}P!==null&&N===0&&(B.updateMultisampleRenderTarget(P),B.updateRenderTargetMipmap(P)),r&&k.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),fr.resetDefaultState(),ue=-1,de=null,O.pop(),O.length>0?(E=O[O.length-1],B.setTextureUnits(E.state.textureUnits),_t===!0&&ir.setGlobalState(j.clippingPlanes,E.state.camera)):E=null,D.pop(),w=D.length>0?D[D.length-1]:null,re!==null&&re.renderEnd()};function W(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?gt:ht;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rn.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tn);let i=gn.update(e),a=e.material;a.visible&&w.push(e,i,a,n,rn.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?gt:ht;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rn.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rn.copy(e.boundingSphere.center)),rn.applyMatrix4(e.matrixWorld).applyMatrix4(tn)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,rn.z,s,t)}}else a.visible&&w.push(e,i,a,n,rn.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)W(i[e],t,n,r)}function ci(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),_t===!0&&ir.setGlobalState(j.clippingPlanes,n),r&&R.viewport(fe.copy(r)),i.length>0&&ui(i,t,n),a.length>0&&ui(a,t,n),o.length>0&&ui(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function li(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=un.has(`EXT_color_buffer_half_float`)||un.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new a(1,1,{generateMipmaps:!0,type:e?g:rr,minFilter:ct,samples:Math.max(4,dn.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ar.workingColorSpace})}let o=E.state.transmissionRenderTarget[r.id],s=r.viewport||fe;o.setSize(s.z*j.transmissionResolutionScale,s.w*j.transmissionResolutionScale);let c=j.getRenderTarget(),l=j.getActiveCubeFace(),u=j.getActiveMipmapLevel();j.setRenderTarget(o),j.getClearColor(_e),(et=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),on&&sr.render(n);let d=j.toneMapping;j.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),_t===!0&&ir.setGlobalState(j.clippingPlanes,r),ui(e,n,r),B.updateMultisampleRenderTarget(o),B.updateRenderTargetMipmap(o),un.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,di(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(o),B.updateRenderTargetMipmap(o))}j.setRenderTarget(c,l,u),j.setClearColor(_e,et),f!==void 0&&(r.viewport=f),j.toneMapping=d}function ui(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&di(o,t,n,s,l,c)}}function di(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function _i(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ea(e,t,n){t.isScene!==!0&&(t=an);let r=z.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=_n.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=_n.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ni),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ra(e,s),d}else s.uniforms=_n.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,j),d=_n.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ir.uniform),ra(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=_i(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ta(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ea(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function na(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=dl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ra(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ia(e,t,n,r,i){t.isScene!==!0&&(t=an),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?j.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ar.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=E.state.lights;if(_t===!0&&(en===!0||e!==de)){let t=e===de&&r.id===ue;ir.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ir.numPlanes||v.numIntersection!==ir.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===_i(E.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?ta(r,t,i,s,h):ea(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,D=S.getUniforms(),te=v.uniforms;if(R.useProgram(S.program)&&(T=w=C=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(L,`projectionMatrix`,e.projectionMatrix),D.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(L,nn.setFromMatrixPosition(e.matrixWorld)),dn.logarithmicDepthBuffer&&D.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(L,`sunShadowMap`,y.state.sunShadowMap,B),y.state.directionalShadowMap.length>0&&D.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,B),y.state.spotShadowMap.length>0&&D.setValue(L,`spotShadowMap`,y.state.spotShadowMap,B),y.state.pointShadowMap.length>0&&D.setValue(L,`pointShadowMap`,y.state.pointShadowMap,B)),i.isSkinnedMesh){D.setOptional(L,i,`bindMatrix`),D.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(D.setOptional(L,i,`batchingTexture`),D.setValue(L,`batchingTexture`,i._matricesTexture,B),D.setOptional(L,i,`batchingIdTexture`),D.setValue(L,`batchingIdTexture`,i._indirectTexture,B),D.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&cr.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(te.envMapIntensity.value=t.environmentIntensity),te.dfgLUT!==void 0&&(te.dfgLUT.value=rp()),w){if(D.setValue(L,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&aa(te,T),a&&r.fog===!0&&er.refreshFogUniforms(te,a),er.refreshMaterialUniforms(te,r,I,it,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=ee,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;te.probesSH.value=e.textures,te.probesMin.value=e.min,te.probesMax.value=e.max,te.probesResolution.value=e.resolution,te.probesIntensity.value=e.intensity}dl.upload(L,na(v),te,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(dl.upload(L,na(v),te,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(L,`center`,i.center),D.setValue(L,`modelViewMatrix`,i.modelViewMatrix),D.setValue(L,`normalMatrix`,i.normalMatrix),D.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];U.update(n,S),U.bind(n,S)}}return S}function aa(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,N=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,R.viewport(fe),R.scissor(he),R.setScissorTest(ge),ue=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else fe.copy(lt).multiplyScalar(I).round(),he.copy(dt).multiplyScalar(I).round(),ge=ft;if(n!==0&&(r=ae),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(fe),R.scissor(he),R.setScissorTest(ge),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function oa(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dn.textureFormatReadable(e.format),t.__typeReadable=dn.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){A(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=oa(o);if(u.__formatReadable===!1){A(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){A(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,H.convert(c),H.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=oa(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,H.convert(u),H.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ie(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=H.convert(t.format),_=H.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let ee=e.isDataArrayTexture||e.isData3DTexture,w=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)ee&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,oe),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)ee?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),w?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?w?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else w?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ce=0,N=0,P=null,R.reset(),fr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return le}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ar._getDrawingBufferColorSpace(e),t.unpackColorSpace=ar._getUnpackColorSpace()}},ap=`#f6efe0`,op=`#eab65a`,sp=`#c4552f`,cp=`#efe6d3`,G=`#9a6236`,K=`#623d24`,lp=`#5f8f3c`,up=`#7fae4c`,dp=`#c3b9a6`,fp=`#2f7f7c`,pp=`#26384f`,mp=`#c23a2c`,hp=`#d8487f`,q=`#dca83f`,J=`#2b2f36`,Y=`#f7f1e2`,X=`#aab2b7`,gp=`#b5623d`,_p=`#7fa353`,em={bevel:.035,colours:{[G]:`wood`,[K]:`wood`,[ap]:`plaster`,[op]:`plaster`,[cp]:`plaster`,[sp]:`tiles`,[dp]:`stone`,[lp]:`leaf`,[up]:`leaf`,[X]:`metal`,[gp]:`stone`,[_p]:`grass`}},tm=(e,t,n,r,i,a=gp)=>e.of(`stone`).turned([[0,0],[.2,0],[.23,.05],[.31,.42],[.36,.42],[.37,.52],[.32,.53],[.3,.46]].map(([e,t])=>[e*i,t*i]),t,n,r,a).cylinder(.3*i,.3*i,.02*i,t,n+.46*i,r,`#4a3524`,16).turned([[0,0],[.33,0],[.38,.05]].map(([e,t])=>[e*i,t*i]),t,n-.005,r,a).of(),nm=(e,t,n,r,i=1,a)=>{tm(e,t,n,r,i),e.of(`leaf`).rod([t,n+.45*i,r],[t+.03,n+.75*i,r],.04*i,K).bush(.45*i,t,n+.92*i,r,lp,190,a).bush(.28*i,t+.24*i,n+1.2*i,r+.08,up,100,a).of()},rm=(e,t,n,r,i=1,a=16)=>{tm(e,t,n,r,i,`#e9e2d2`),im(e,t,n+.45*i,r,i,a)},im=(e,t,n,r,i=1,a=16)=>e.of(`leaf`).fronds(a,1.7*i,.2*i,t,n,r,lp).fronds(Math.round(a/2),1.2*i,.17*i,t,n,r,up,1.25).of(),am=(e,t,n,r,i=fp,a=0)=>e.at(t,n,r,a,e=>{for(let t of[-1,1])e.rod([t*.33,0,.32],[t*.31,.66,.3],.032,G,.045).rod([t*.33,0,-.38],[t*.31,.66,-.31],.032,G,.042).rod([t*.31,.62,-.31],[t*.29,1.5,-.46],.042,G,.03),e.rod([t*.32,.26,.3],[t*.32,.26,-.34],.02,G);e.box(.76,.07,.74,0,.64,0,G).tilted(.62,.17,.05,0,1.4,-.445,-.16,G).tilted(.58,.1,.035,0,1.13,-.4,-.16,G).tilted(.58,.1,.035,0,.93,-.365,-.16,G),e.of(`fabric`).pillow(.68,.13,.64,0,.76,.02,i).of()}),om=[`#a63a30`,`#2f6f6d`,`#c9973a`,`#2f4258`,`#c27a55`,`#e6dcc5`,`#5f7f45`,`#6d5380`,`#3f5f86`,`#8a4a3a`];function sm(e,t,n,r,i,a=.56){let o=t;for(;o<n-.12;){let t=.07+e.random()*.075,n=a*(.66+e.random()*.34),s=.3+e.random()*.09,c=om[Math.floor(e.random()*om.length)],l=i+.19;e.of(`fabric`).box(t,n,s,o+t/2,r,l-s/2,c).of(`paint`).box(t*.72,n-.035,s-.02,o+t/2,r+.025,l-s/2-.018,Y);let u=e.random()>.5?`#e3c272`:Y;e.box(t*.7,.025,.006,o+t/2,r+n*.78,l+.002,u).box(t*.7,.012,.006,o+t/2,r+n*.16,l+.002,u).of(),o+=t+.006}}function cm(e,t,n,r){e.box(t,n,.04,0,0,-.28,K);for(let r of[-1,1])e.box(.07,n,.58,r*(t-.07)/2,0,0,G);let i=(n-.13)/(r-1);for(let n=0;n<r;n++)e.box(t-.14,.055,.55,0,.07+n*i,0,G);return e.box(t-.14,.07,.03,0,0,.2,K).box(t+.08,.05,.64,0,n,0,G),e=>.125+e*i}var lm=(e,t,n,r,i,a,o=K,s=.09)=>e.of(`wood`).box(t,s,.08,r,i,a,o).box(t,s,.08,r,i+n-s,a,o).box(s,n-s*1.6,.08,r-t/2+s/2,i+s*.8,a,o).box(s,n-s*1.6,.08,r+t/2-s/2,i+s*.8,a,o).of(`paint`).box(t-s,n-s,.03,r,i+s/2,a-.01,Y).of(),um=(e,t,n,r,i=Y,a=i,o=1)=>{e.of(`gloss`),a&&e.turned([[0,0],[.08,0],[.17,.025],[.18,.035],[.1,.015]],t,n,r,a);let s=a?.02:0;e.turned([[.05,0],[.065,.01],[.1,.07],[.11,.15],[.1,.15],[.09,.075],[0,.03]],t,n+s,r,i).tube([[t+o*.1,n+s+.125,r],[t+o*.17,n+s+.115,r],[t+o*.165,n+s+.055,r],[t+o*.085,n+s+.045,r]],.013,i).cylinder(.097,.097,.004,t,n+s+.125,r,`#7d4320`,16).of()},dm=(e,t,n,r,i=.27)=>{e.of(`paint`).globe(i,t,n,r,`#f2efe6`);let a=(1+Math.sqrt(5))/2,o=Math.hypot(1,a);for(let s of[-1,1])for(let c of[-a,a])for(let[a,l,u]of[[0,s,c],[s,c,0],[c,0,s]])e.globe(i*.34,t+a/o*i*.71,n+l/o*i*.71,r+u/o*i*.71,J);e.of()},fm=new V;function pm(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;fm.copy(t),fm[r]=0,fm.normalize();let l=.5*o/(o+s),u=1-fm.angleTo(e)/c;return Math.sign(fm[n])===1?u*l:s/(o+s)+l+l*(1-u)}var mm=class e extends an{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new V,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=pm(m,c,`z`,`y`,i,n),f[a+1]=1-pm(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-pm(m,c,`z`,`y`,i,n),f[a+1]=1-pm(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-pm(m,c,`x`,`z`,i,e),f[a+1]=pm(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-pm(m,c,`x`,`z`,i,e),f[a+1]=1-pm(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-pm(m,c,`x`,`y`,i,e),f[a+1]=1-pm(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=pm(m,c,`x`,`y`,i,e),f[a+1]=1-pm(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},hm=U.lights_fragment_begin.replace(`getPointLightInfo( pointLight, geometryPosition, directLight );`,`$& directLight.color *= smoothstep( 0.0, 0.08, dot( directLight.direction, nonPerturbedNormal ) );`),gm=[`paint`,`wood`,`fabric`,`plaster`,`tiles`,`stone`,`grass`,`leaf`,`gloss`,`metal`],_m=`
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
`,eh=`
  if (uCorners > 0.5) {
    vec3 open = 1.0 - abs(normalize(vRoomFace));
    vec3 edge = vec3(4.0 - abs(vInRoom.x), min(vInRoom.y, 4.5 - vInRoom.y), vInRoom.z + 4.0);
    vec3 dim = 1.0 - 0.42 * open * exp(-max(edge, 0.0) * 2.1);
    diffuseColor.rgb *= dim.x * dim.y * dim.z;
  }
`;function th(e,t){return e.onBeforeCompile=e=>{e.uniforms.uInRoom={value:t??new dr},e.uniforms.uCorners={value:+!!t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
${_m}`).replace(`#include <color_fragment>`,`#include <color_fragment>
vec3 made = surfaceAt(vSpot, normalize(vFace));
diffuseColor.rgb *= made.x;
${eh}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = made.z;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = is(9.0) ? 0.55 : 0.0;`).replace(`#include <lights_fragment_begin>`,hm).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec3 dx = dFdx(-vViewPosition); vec3 dy = dFdy(-vViewPosition);
          vec3 r1 = cross(dy, normal); vec3 r2 = cross(normal, dx);
          float det = dot(dx, r1);
          // A step between two tiles is no steeper than this, or single dots would sparkle
          vec2 rise = clamp(vec2(dFdx(made.y), dFdy(made.y)), vec2(-0.7 * length(dx), -0.7 * length(dy)), vec2(0.7 * length(dx), 0.7 * length(dy)));
          vec3 slope = sign(det) * (rise.x * r1 + rise.y * r2);
          normal = normalize(max(abs(det), 1e-9) * normal - slope);
        }`)},e.customProgramCacheKey=()=>`finished`,e}function nh(e){let t=e.index?e.toNonIndexed():e,n=t.clone();for(let e of Object.keys(n.attributes)){let t=n.attributes[e],r=e===`normal`?-1:1;for(let e=0;e<t.count;e+=3){let[n,r]=[e+1,e+2],[i,a,o]=[t.getX(n),t.getY(n),t.getZ(n)];t.setXYZ(n,t.getX(r),t.getY(r),t.getZ(r)),t.setXYZ(r,i,a,o)}if(r<0)for(let e=0;e<t.count;e++)t.setXYZ(e,-t.getX(e),-t.getY(e),-t.getZ(e))}return er([t,n])}var rh=class{finish;body=[];glass=[];height=0;roofing=.62;frame=new dr;made=null;dice=7;constructor(e){this.finish=e}random(){return this.dice=this.dice*16807%0x7fffffff,this.dice/0x7fffffff}of(e=null){return this.made=e,this}at(e,t,n,r,i){let a=this.frame.clone();return this.frame.multiply(new dr().makeRotationY(H.degToRad(r)).setPosition(e,t,n)),i(this),this.frame.copy(a),this}add(e,t,n,r,i,a=!1){let o=e.index?e.toNonIndexed():e;o.deleteAttribute(`uv`),o.translate(t,n,r),this.finish&&!a&&this.describe(o,i),o.applyMatrix4(this.frame);let s=o.attributes.position.count;return o.attributes.color||this.paint(o,s,i),(a?this.glass:this.body).push(o),o.computeBoundingBox(),this.height=Math.max(this.height,o.boundingBox.max.y),this}describe(e,t){e.computeBoundingBox();let n=e.boundingBox.getSize(new V),r=n.x>=n.y&&n.x>=n.z?0:n.y>=n.z?1:2,i=gm.indexOf(this.made??this.finish.colours[t]??`paint`),a=Math.floor(this.random()*90),o=e.attributes.position.count,s=new Float32Array(o*3);for(let e=0;e<o;e++)s.set([i,r,a],e*3);e.setAttribute(`surface`,new nr(s,3))}paint(e,t,n){let{r,g:i,b:a}=typeof n==`number`?new F().setRGB(n,n,n,B):new F(n),o=new Float32Array(t*3);for(let e=0;e<t;e++)o.set([r,i,a],e*3);e.setAttribute(`color`,new nr(o,3))}block(e,t,n){let r=Math.min(e,t,n),i=Math.min(this.finish?.bevel??0,r*.3);return i<.012||r<(this.finish?.plain??0)||Math.max(e,t,n)>4.3&&r<.2?new an(e,t,n):new mm(e,t,n,1,i)}scaled(e,t){let n=this.frame.clone();return this.frame.scale(new V(e,e,e)),t(this),this.frame.copy(n),this}box(e,t,n,r=0,i=0,a=0,o=.8){return this.add(this.block(e,t,n),r,i+t/2,a,o)}tilted(e,t,n,r,i,a,o,s){return this.add(this.block(e,t,n).rotateX(o),r,i,a,s)}cylinder(e,t,n,r=0,i=0,a=0,o=.8,s=24){return this.add(new sr(e,t,n,s),r,i+n/2,a,o)}dome(e,t=0,n=0,r=0,i=.8){return this.add(new tt(e,24,10,0,Math.PI*2,0,Math.PI/2),t,n,r,i)}ball(e,t=0,n=0,r=0,i=.8){return this.add(new tt(e,14,10),t,n,r,i)}globe(e,t,n,r,i){return this.add(new tt(e,24,18),t,n,r,i)}roof(e,t,n,r=0,i=0,a=0,o=this.roofing){let s=new sr(1,1,1,3,1);s.rotateZ(Math.PI/2).rotateX(-Math.PI/2),s.computeBoundingBox();let c=s.boundingBox.getSize(new V);s.translate(0,-s.boundingBox.min.y,0).scale(e/c.x,t/c.y,n/c.z);let l=s.toNonIndexed();return l.computeVertexNormals(),this.add(l,r,i,a,o)}soft(e,t,n,r,i,a,o,s=.45){return this.add(new mm(e,t,n,3,Math.min(e,t,n)*s),r,i+t/2,a,o)}pillow(e,t,n,r,i,a,o,s=0,c=.5){let l=new tt(1,20,14);l.deleteAttribute(`uv`),l.deleteAttribute(`normal`);let u=l.attributes.position,d=(e,t)=>Math.sign(e)*Math.abs(e)**t,f=t<=n&&t<=e?1:n<=e?2:0;for(let r=0;r<u.count;r++){let i=[u.getX(r),u.getY(r),u.getZ(r)].map((e,t)=>d(e,t===f?.9:c));u.setXYZ(r,i[0]*e/2,i[1]*t/2,i[2]*n/2)}let p=un(l,1e-4);return p.computeVertexNormals(),this.add(p.rotateX(s),r,i,a,o)}turned(e,t,n,r,i,a=22){return this.add(new hn(e.map(([e,t])=>new or(e,t)),a),t,n,r,i)}rod(e,t,n,r,i=n,a=10){let[o,s]=[new V(...e),new V(...t)],c=new sr(i,n,o.distanceTo(s),a);c.applyQuaternion(new fe().setFromUnitVectors(new V(0,1,0),s.clone().sub(o).normalize()));let l=o.add(s).multiplyScalar(.5);return this.add(c,l.x,l.y,l.z,r)}tube(e,t,n,r=e.length*5){return this.add(new R(new L(e.map(e=>new V(...e))),r,t,7),0,0,0,n)}hanging(e,t,n,r,i,a,o=4,s=.05){let c=new se(e,t,Math.max(10,o*8),8),l=c.attributes.position;for(let n=0;n<l.count;n++){let[r,i]=[l.getX(n)/e+.5,.5-l.getY(n)/t];l.setXYZ(n,l.getX(n)*(1-.06*Math.sin(i*Math.PI)),l.getY(n)+.015*Math.sin(r*9)*i,Math.sin(r*o*Math.PI*2+i*.7)*s*(.55+.45*i)+Math.sin(r*5+i*4)*s*.4*i)}return c.computeVertexNormals(),this.add(nh(c),n,r-t/2,i,a)}draped(e,t,n,r,i,a,o,s=.03,c=!0){let[l,u]=[30,30],d=t+n*(c?2:1),f=new se(1,1,l,u).rotateX(-Math.PI/2),p=f.attributes.position;for(let r=0;r<p.count;r++){let i=p.getX(r)*(e+n*2),a=p.getZ(r)*d+(c?0:n/2),o=[Math.max(0,Math.abs(i)-e/2),Math.max(0,a>0?a-t/2:c?-a-t/2:0)],l=Math.max(...o),u=Math.sin(i*2.1+a*1.3)*.5+Math.sin(i*4.7-a*3.1+1)*.3+Math.sin(a*6.3+i*1.7)*.2,f=l>0?.03+Math.min(1,l*3)*.035*(1+Math.sin((o[0]>o[1]?a:i)*9)):0;p.setXYZ(r,H.clamp(i,-e/2,e/2)+(o[0]?Math.sign(i)*f:0),.015+(l?-l:s*(.6+u)),H.clamp(a,-t/2,t/2)+(o[1]?Math.sign(a)*f:0))}return f.computeVertexNormals(),this.add(nh(f),r,i,a,o)}sling(e,t,n,r){let i=new L(e.map(([e,t])=>new V(0,t,e))),a=new se(1,1,1,24),o=a.attributes.position;for(let e=0;e<o.count;e++){let n=i.getPoint(.5-o.getY(e));o.setXYZ(e,o.getX(e)*t,n.y,n.z)}return a.computeVertexNormals(),this.add(nh(a),n,0,0,r)}board(e,t,n,r){let i=new b(new _(e.map(([e,t])=>new or(e,t))),{depth:t,bevelEnabled:!1});return this.add(i.rotateY(-Math.PI/2),n+t/2,0,0,r)}bush(e,t,n,r,i,a=110,o,s=1,c=2){let l=this.made;this.made=`leaf`;let u=typeof i==`number`?new F().setRGB(i,i,i,B):new F(i),d=o?new F(o):u,f=new pn(e*.78,c),p=f.attributes.position,m=new V;for(let n=0;n<p.count;n++)m.fromBufferAttribute(p,n),m.multiplyScalar(1+.16*Math.sin(m.x/e*5+t*3)*Math.cos(m.z/e*4+r)+.08*Math.sin(m.y/e*7)),p.setXYZ(n,m.x,m.y*s,m.z);f.computeVertexNormals(),this.add(f,t,n,r,`#${u.clone().multiplyScalar(.62).getHexString()}`);let h=[],g=[],_=[],[v,y,b,x]=[new V,new V,new V,new F];for(let t=0;t<a;t++){let n=1-2*(t+.5)/a,r=t*2.39996+this.random()*.5,i=Math.sqrt(1-n*n);v.set(Math.cos(r)*i,n,Math.sin(r)*i);let c=!!o&&this.random()<.55,l=e*(c?2:3)*Math.max(.055,Math.min(.12,1/Math.sqrt(a)))*(.7+this.random()*.6);b.set(this.random()-.5,this.random()*.7-.45,this.random()-.5).multiplyScalar(1.5).add(v).normalize(),y.crossVectors(b,v).normalize().multiplyScalar(l*(c?.55:.34)),y.lengthSq()<1e-8&&y.set(l*.3,0,0);let f=v.clone().multiplyScalar(e*(.72+this.random()*.2)),p=f.clone().addScaledVector(b,l*1.5),m=f.clone().addScaledVector(b,l*.65).addScaledVector(v,l*.12),[S,C]=[m.clone().add(y),m.clone().sub(y)];x.copy(c?d:u).multiplyScalar(.78+this.random()*.5);for(let e of[f,S,p,f,p,C,f,p,S,f,C,p])h.push(e.x,e.y*s,e.z),g.push(v.x,v.y*.8+.25,v.z),_.push(x.r,x.g,x.b)}let S=new st;return S.setAttribute(`position`,new oe(h,3)),S.setAttribute(`normal`,new oe(g,3)),S.setAttribute(`color`,new oe(_,3)),this.add(S,t,n,r,i),this.made=l,this}fronds(e,t,n,r,i,a,o,s=1){for(let c=0;c<e;c++){let e=c*2.39996,l=.35+.65*(c*.618%1),u=t*(.75+this.random()*.35),d=new se(1,1,2,7),f=d.attributes.position;for(let e=0;e<f.count;e++){let t=f.getY(e)+.5,r=Math.sin(Math.min(1,t*.92+.08)*Math.PI)**.7*n,i=Math.abs(f.getX(e))*r*.5;f.setXYZ(e,f.getX(e)*r,u*s*(t*1.15-t*t*l*.95)+i,u*l*t*.95)}d.computeVertexNormals(),this.add(nh(d).rotateY(e),r,i,a,o)}return this}footprints(){return this.body.map(e=>e.boundingBox).filter(e=>e.min.y<.32&&e.max.y-e.min.y>.12&&e.max.x-e.min.x<6&&e.max.z-e.min.z<6)}leaf(e,t,n=.66){let r=new an(.42,.07,1.7).translate(0,0,.8).rotateX(.42).rotateY(e);return this.add(r,0,t,0,n)}window(e,t,n,r,i,a=`front`){let o=a===`front`?new an(e,t,.12):new an(.12,t,e);return this.add(o,n,r+t/2,i,1,!0)}windows(e,t,n,r,i=1,a=0,o=2.2){for(let s=0;s<t;s++)for(let t=0;t<e;t++){let c=n/e;this.window(c*.55,1.1,a-n/2+c*(t+.5),i+s*o,r)}return this}build(e,t){let n=new he;for(let[r,i]of[[this.body,e],[this.glass,t]]){if(!r.length)continue;let t=new N(er(r),i);t.castShadow=i===e,t.receiveShadow=!0,n.add(t),r.forEach(e=>e.dispose())}return n}},ih=`#ecd9b4`,ah=`#cdb48a`,oh=`#b2946a`,sh=`#a8482f`,ch=`#5f3a26`,lh=`#d9a441`,uh=`#3a3f46`,dh={bevel:.05,plain:.12,colours:{[ih]:`plaster`,[ah]:`stone`,[oh]:`stone`,[sh]:`tiles`,[ch]:`wood`,[lh]:`metal`,[uh]:`metal`}},fh={y:13.75,out:1.84,r:1.34},ph=18.25;function mh(e,t,n,r,i){let a=t/2;e.box(t+.34,.16,.3,0,r-.16,i,ah);for(let t of[-a-.09,a+.09])e.box(.18,n,.2,t,r,i,ah);for(let t=0;t<7;t++){let o=Math.PI*(t+.5)/7;e.at(Math.cos(o)*(a+.09),r+n+Math.sin(o)*(a+.09),0,0,e=>e.box(.24,.24,.2+(t===3?.08:0),0,-.12,i,ah))}e.window(t,n,0,r,i+.02).window(t*.72,a*.72,0,r+n,i+.02),e.box(.05,n+a*.6,.06,0,r,i+.06,uh).box(t,.05,.06,0,r+n*.55,i+.06,uh)}function hh(){let e=new he,t=new j({color:0xd9a441,metalness:.35,roughness:.4,emissive:0xffa53d,emissiveIntensity:0,side:2}),n=[[0,0],[.24,-.02],[.36,-.14],[.42,-.5],[.5,-.82],[.68,-1.04],[.64,-1.06]].map(([e,t])=>new or(e,t)),r=new N(new hn(n,28),t),i=new N(new tt(.13,12,8),t);return i.position.y=-1.08,e.add(r,i),e.position.y=ph,{bell:e,brass:t}}var gh=()=>new it(fh.r+.07,.11,10,72);function _h(){let e=1024,t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`),r=n.createRadialGradient(512,512,60,512,512,512);r.addColorStop(0,`#fff6dd`),r.addColorStop(.75,`#fbe6b8`),r.addColorStop(1,`#eccb8a`),n.fillStyle=r,n.fillRect(0,0,e,e),n.strokeStyle=n.fillStyle=`#2b211a`;let i=(e,t)=>{n.lineWidth=t,n.beginPath(),n.arc(512,512,e,0,Math.PI*2),n.stroke()};i(486,12),i(436,5),i(286,5);for(let e=0;e<60;e++)n.save(),n.translate(512,512),n.rotate(e*Math.PI/30),n.fillRect(e%5?-3:-9,-482,e%5?6:18,44),n.restore();n.textAlign=`center`,n.textBaseline=`middle`,n.font=`700 116px Georgia, "Times New Roman", serif`,[`XII`,`I`,`II`,`III`,`IIII`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`].forEach((e,t)=>{n.save(),n.translate(512,512),n.rotate(t*Math.PI/6),n.translate(0,-360),n.scale(e.length>3?.72:.9,1),n.fillText(e,0,4),n.restore()}),n.fillStyle=`#c98f35`;for(let e=0;e<16;e++)n.save(),n.translate(512,512),n.rotate(e*Math.PI/8),n.beginPath(),n.moveTo(-16,-70),n.lineTo(0,e%2?-150:-200),n.lineTo(16,-70),n.fill(),n.restore();n.beginPath(),n.arc(512,512,82,0,Math.PI*2),n.fill();let a=new z(t);return a.colorSpace=me,a.anisotropy=8,new j({map:a,emissiveMap:a,emissive:0xffffff,emissiveIntensity:0,roughness:.5})}function eg(e,t){let n=new _;return n.moveTo(-t*.35,-e*.22),n.lineTo(-t*.3,e*.55),n.lineTo(-t,e*.72),n.lineTo(0,e),n.lineTo(t,e*.72),n.lineTo(t*.3,e*.55),n.lineTo(t*.35,-e*.22),new b(n,{depth:.04,bevelEnabled:!1})}var tg=(e={})=>new o({vertexColors:!0,...e}),ng=e=>(e.children.forEach(e=>e.castShadow=e.receiveShadow=!1),e),rg=null;function ig(){if(rg)return rg;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,0.85)`),n.addColorStop(.5,`rgba(255,255,255,0.3)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),rg=new z(e)}var ag={build(e){e.soft(.66,.38,.28,0,0,0,`#8a5430`,.16).of(`fabric`).box(.32,.25,.01,-.15,.06,.143,`#d9b878`);for(let t=0;t<6;t++)e.box(.3,.008,.008,-.15,.09+t*.036,.15,`#a9854a`);e.of(`metal`);for(let t of[.12,.23])e.rod([t,.12,.14],[t,.12,.18],.035,q,.032,18);e.rod([.27,.37,-.07],[.47,.9,-.1],.008,X).of()},alive({part:e,every:t,sound:n}){let r=tg(),i=new F(0xbdb196),a=new F(0xffffff);r.color.copy(i),ng(e([.17,.23,.143],e=>e.box(.2,.07,.01,0,0,0,`#ffe3a0`).box(.16,.005,.004,0,.018,.006,J),r));let o=ng(e([.15,.235,.152],e=>e.box(.007,.06,.006,0,0,0,mp),tg())),s=tg({transparent:!0}),c=[0,1,2].map(t=>{let n=ng(e([0,.5,.1],e=>e.pillow(.075,.055,.02,0,0,0,t%2?`#fff4d6`:q,0,.9).box(.011,.16,.012,.03,0,0,t%2?`#fff4d6`:q).box(.055,.018,.012,.055,.145,0,t%2?`#fff4d6`:q),s));return n.scale.setScalar(.001),n});return t(e=>{r.color.copy(n.playing?a:i),o.position.x=.15+(n.playing?.004*Math.sin(e*5):0),c.forEach((t,r)=>{let i=(e*.28+r/3)%1;t.position.set(-.15+r*.16+.08*Math.sin(e*1.5+r*2),.42+i*.75,.12),t.rotation.z=.25*Math.sin(e*1.9+r),t.scale.setScalar(n.playing?Math.max(.001,Math.sin(i*Math.PI)*1.15):.001)})}),{press:()=>n.play(!n.playing),say:()=>n.playing?`Turn it off`:`Turn it on`}}},og=`#d58a42`,sg=`#a95f28`,cg=`#f3dfbd`,lg={build(e){e.of(`fabric`).pillow(.13,.075,.2,.1,.045,.22,cg,0,.8).pillow(.13,.075,.2,.25,.045,.2,cg,0,.8).of()},alive({part:e,every:t,sound:n}){let r=e([0,0,0],e=>{e.of(`fabric`).pillow(.68,.36,.46,-.02,.17,0,og,0,.82).pillow(.36,.33,.4,-.22,.17,.07,og,0,.88).pillow(.3,.12,.13,-.12,.06,.27,og,0,.85);for(let[t,n]of[[-.27,.165],[-.15,.18],[-.03,.18],[.09,.17]])e.tube(Array.from({length:7},(e,r)=>{let i=.45+r*.37;return[t+.02*Math.sin(r),.17+Math.sin(i)*n*1.02,Math.cos(i)*n*1.27]}),.016,sg,16);e.of()}),i=e([-.33,.07,-.05],e=>e.of(`fabric`).tube([[0,0,0],[-.1,-.01,.12],[-.06,-.015,.29],[.1,-.02,.38],[.26,-.02,.4]],.043,og,26).globe(.046,.26,-.02,.4,cg).of()),a=e([.2,.16,.14],e=>{e.of(`fabric`).pillow(.3,.25,.25,0,0,0,og,0,.95).pillow(.16,.1,.08,0,-.045,.105,cg,0,.95).pillow(.036,.024,.02,0,-.012,.146,`#c9606a`,0,.9);for(let t of[-1,1]){e.rod([t*.09,.08,-.01],[t*.115,.19,-.015],.055,og,.006,12).rod([t*.09,.085,.014],[t*.112,.168,.006],.034,`#e8a99a`,.004,10);for(let n of[-.045,-.06])e.rod([t*.05,n,.13],[t*.2,n*1.4+.02,.1],.0025,Y,.001,5)}for(let t of[-.035,0,.035])e.tube([[t,.07,.108],[t*1.1,.115,.06],[t*1.1,.126,0]],.009,sg,8);e.of()}),o=t=>{let n=ng(e([0,0,0],e=>{for(let n of[-1,1])t?e.pillow(.058,.052,.02,n*.066,.022,.118,`#9fc25a`,0,.95).pillow(.017,.044,.02,n*.066,.022,.125,J,0,.95):e.tube([[n*.04,.02,.123],[n*.066,.008,.124],[n*.092,.022,.112]],.006,`#4a2c16`,8)},tg()));return a.add(n),n},[s,c]=[o(!1),o(!0)];c.visible=!1;let l=e=>{a.position.y=.16+.13*e,a.rotation.set(.24-.3*e,.2-.25*e,-.2*(1-e)),s.visible=e<.5,c.visible=e>=.5};l(0);let u=0;return t(e=>{let t=Math.sin(e*1.5);r.scale.set(1+.006*t,1+.028*t,1+.012*t),i.rotation.y=u?.14*Math.sin(e*3.2):.03*Math.sin(e*.5)}),{press(){return n.purr(),e=>{let t=H.smoothstep(e,.1,.8)*(1-H.smoothstep(e,5.2,6.6));return u=t,l(t),e>2.3&&e<2.6&&([s.visible,c.visible]=[!0,!1]),a.rotation.y+=t*.3*Math.sin(e*1.3),e<6.7}},say:()=>`Stroke it again`}}},ug=1.8,dg={z:-1.68,w:1.09,h:2.15};function fg(e,t,n,r,i){e.window(1.2,1.2,t-i*.01,n,r,`side`).of(`paint`);for(let a of[-.64,.64])e.box(.16,1.4,.1,t+i*.03,n-.08,r+a,ap);e.box(.16,.1,1.38,t+i*.03,n+1.2,r,ap).box(.24,.08,1.5,t+i*.06,n-.1,r,ap).box(.05,1.2,.05,t+i*.06,n,r,ap).box(.05,.05,1.2,t+i*.06,n+.72,r,ap).of()}function pg(e,t,n){e.window(1.1,1.32,t,n,.05).of(`paint`);for(let r of[-1,1]){e.box(.09,1.5,.14,t+r*.58,n-.08,.12,ap);let i=t+r*.86;e.box(.06,1.46,.06,i-.19,n-.05,.13,fp).box(.06,1.46,.06,i+.19,n-.05,.13,fp);for(let t of[0,.7,1.39])e.box(.36,.07,.05,i,n-.05+t,.13,fp);for(let t=0;t<18;t++)t!==8&&t!==9&&e.tilted(.33,.012,.055,i,n+.05+t*.073,.125,.7,`#3a918d`)}e.box(1.25,.1,.14,t,n+1.31,.12,ap).box(1.4,.08,.28,t,n-.12,.17,ap).box(.05,1.32,.05,t,n,.13,ap).box(1.1,.045,.05,t,n+.86,.13,ap).of()}var mg=[{at:[-5.4,0,ug],build(e){e.box(5.4,6,.16,2.6,.35,0,ap).box(5.1,2.8,.04,2.6,3.4,-.1,`#4a6a86`).box(5.1,2.8,.04,2.6,.4,-.1,`#8dbcb0`).box(5.42,.55,.18,2.6,.35,.01,fp).box(5.44,.16,.2,2.6,3.25,.01,cp);for(let t of[1.3,3.9])for(let n of[1.25,4.35])pg(e,t,n);for(let t of[1.3,3.9])for(let n of[1.25,4.35])e.box(1.35,1.55,.04,t,n-.1,-.13,ap).box(1.15,1.35,.04,t,n,-.15,`#a9c4d4`).box(.06,1.35,.04,t,n,-.17,ap);for(let t of[1.3,3.9]){e.box(1.4,.24,.3,t,3.93,.32,G);for(let n=0;n<5;n++)e.bush(.18,t-.52+n*.26,4.24+n%2*.05,.34,n%2?up:lp,48,n%2?hp:`#f0e3c4`);for(let n=0;n<4;n++)e.of(`leaf`).fronds(3,.42,.06,t-.45+n*.3,4.12,.44,lp,.35).of()}}},{at:[5.4,0,ug],build(e){for(let[t,n]of[[1.48,-4.66],[2.68,-1.34]])e.box(t,2.9,.16,n,.35,0,op).box(t+.01,.55,.18,n,.35,.01,fp).box(t-.1,2.8,.04,n,.4,-.1,`#e9c98b`);e.box(1.24,.65,.16,-3.3,2.6,0,op).box(1.44,.12,.24,-3.3,2.56,0,ap).box(.1,2.25,.24,-3.95,.35,0,ap).box(.1,2.25,.24,-2.65,.35,0,ap),e.box(5.6,.3,1.9,-2.7,0,1,dp).box(1.6,.15,.5,-3.3,0,2.15,dp).tilted(6,.14,2.3,-2.7,2.85,1.05,.24,sp);for(let t of[-5.2,-2,-.2])e.of(`stone`).box(.32,.22,.32,t,.3,1.75,dp).of(`wood`).turned([[.12,0],[.12,.12],[.085,.2],[.105,.6],[.085,1.5],[.12,1.62],[.12,1.9],[.15,2]],t,.52,1.75,G,16).of();e.box(5.4,.13,.13,-2.7,2.5,1.75,G);for(let t=0;t<9;t++)e.tilted(.07,.09,2.2,-5.2+t*.63,2.74,1.05,.24,K);e.of(`metal`).rod([-5.7,2.6,2.22],[.3,2.6,2.22],.06,`#8d969b`).of(),pg(e,-1.1,1.25),am(e,-.95,.3,.75,mp,-14),e.of(`wood`).cylinder(.26,.26,.04,-1.72,.86,.8,G,24).rod([-1.72,.3,.8],[-1.72,.86,.8],.03,K,.03).cylinder(.12,.17,.05,-1.72,.3,.8,K,18).of(),um(e,-1.72,.9,.82,Y,fp),e.of(`metal`).box(.1,.16,.04,-2.36,2.05,.1,J).tube([[-2.36,2.13,.12],[-2.36,2.26,.2],[-2.36,2.2,.28]],.014,J).turned([[.03,.12],[.12,.02],[.11,.02],[.03,.1]],-2.36,2.09,.28,J,18).of(),e.window(.1,.12,-2.36,1.99,.28),e.of(`fabric`).box(1.05,.03,.55,-3.3,.3,.55,`#8a6a45`).box(.92,.035,.42,-3.3,.3,.55,`#a8855a`).of(`stone`).turned([[0,0],[.12,0],[.14,.45],[.12,.45],[.1,.03]],-2.35,.3,.32,`#3f86a0`,20).of(`fabric`).rod([-2.37,.34,.32],[-2.31,1.05,.26],.045,mp,.02).of(`wood`).tube([[-2.31,1.03,.26],[-2.3,1.16,.25],[-2.24,1.2,.25],[-2.21,1.13,.25]],.014,K).of(),nm(e,-4.65,.3,.8,.8,q),rm(e,-.35,.3,.55,.6,12),e.of(`wood`).tube([[-5.45,0,1.95],[-5.3,.9,1.88],[-5.42,1.7,1.92],[-5.2,2.6,1.95],[-4.7,2.85,1.7]],.045,K).of();for(let[t,n,r,i]of[[-5.35,2.55,1.95,.42],[-4.9,2.82,1.8,.38],[-5.42,1.95,1.92,.32],[-4.4,2.88,1.62,.3],[-5.3,3.02,1.4,.36],[-5.5,1.4,1.92,.22],[-3.95,2.92,1.5,.2]])e.bush(i,t,n,r,lp,170,hp,.9)}},{at:[-3.9,.35,.03],swing:104,door:{on:1},build(e){e.of(`paint`).box(1.2,2.2,.07,.6,0,0,fp);for(let t of[.34,.86])for(let[n,r]of[[.16,.62],[.96,.72],[1.8,.28]])e.box(.38,r,.11,t,n,0,`#276a68`).box(.29,r-.1,.135,t,n+.05,0,`#348a86`);e.of(`metal`).rod([1.09,1.04,-.12],[1.09,1.04,.12],.025,q).globe(.055,1.09,1.04,.13,q).globe(.055,1.09,1.04,-.13,q).box(.1,.24,.085,1.09,.92,0,q).box(.26,.06,.09,.6,.85,0,q).tube([[.54,1.5,.06],[.55,1.4,.075],[.6,1.37,.08],[.65,1.4,.075],[.66,1.5,.06]],.014,q).of()}},{at:[0,0,0],build(e){for(let[t,n]of[[7.2,-2.7],[3,4.8]])e.box(t,.85,.24,n,0,6.15,ap).box(t,.2,.3,n,0,6.15,dp).of(`tiles`).tilted(t,.05,.26,n,.9,6.26,.45,sp).tilted(t,.05,.26,n,.9,6.04,-.45,sp).of();for(let t of[-6.15,6.15])e.box(.24,.85,12.3,t,0,0,ap).box(.3,.2,12.3,t,0,0,dp).of(`stone`).box(.4,.09,12.3,t,.85,0,`#b5532f`).of();for(let t of[1.05,3.15])e.box(.45,1.35,.45,t,0,6.15,ap).box(.52,.22,.52,t,0,6.15,dp).box(.58,.09,.58,t,1.35,6.15,ap).of(`stone`).globe(.17,t,1.58,6.15,`#b5532f`).of();for(let[t,n]of[[1.27,82],[2.93,98]])e.at(t,.12,6.1,n,e=>{e.of(`metal`).box(.8,.035,.035,.4,.08,0,J).box(.8,.035,.035,.4,.78,0,J);for(let t=0;t<8;t++)e.rod([.02+t*.109,0,0],[.02+t*.109,.88+Math.sin(t/7*Math.PI)*.16,0],.012,J).globe(.024,.02+t*.109,.9+Math.sin(t/7*Math.PI)*.16,0,q);e.of()});e.of(`gloss`).cylinder(.27,.29,.14,4.1,.08,5.4,J,26).cylinder(.235,.235,.95,4.1,.22,5.4,mp,28).turned([[.235,0],[.29,.02],[.29,.07],[.24,.12],[.13,.2],[0,.23]],4.1,1.17,5.4,mp,28).cylinder(.25,.25,.03,4.1,.3,5.4,`#a52e22`,28).box(.24,.03,.03,4.1,1.03,5.63,J).box(.16,.12,.012,4.1,.8,5.636,Y).box(.11,.012,.004,4.1,.87,5.644,J).box(.08,.012,.004,4.1,.84,5.644,J).of(),e.of(`wood`).tube([[-4.75,0,4.7],[-4.6,.7,4.6],[-4.66,1.5,4.55],[-4.55,2.5,4.6]],.2,K,14).tube([[-4.62,1.4,4.56],[-4.2,2,4.8],[-3.85,2.6,4.9]],.1,K).tube([[-4.64,1.5,4.56],[-4.95,2.3,4.35],[-5.1,3.2,4.2]],.1,K);for(let[t,n]of[[-5.15,4.85],[-4.4,5.05],[-4.55,4.25]])e.tube([[-4.7,.35,4.65],[(t-4.7)/2,.16,(n+4.65)/2],[t,.08,n]],.07,K);e.of();for(let[t,n,r,i,a]of[[-4.6,3.05,4.6,1.1,lp],[-3.75,2.75,4.95,.78,up],[-5.2,3.55,4.2,.78,up],[-5.35,2.7,4.8,.62,lp],[-4.3,3.75,4.5,.7,lp]])e.bush(i,t,n,r,a,300,void 0,.88);for(let[t,n,r]of[[-3.55,2.3,5.55],[-4.7,2.5,5.55],[-5.35,3.1,5],[-4.05,3.35,5.45],[-3.15,2.9,5.35],[-4.95,3.5,5],[-4.3,2.85,5.6]])e.of(`leaf`).globe(.12,t,n,r,`#e59a2e`).of();e.of(`stone`).box(6.4,.08,.6,-2.9,.1,5.62,`#5a4030`).of();for(let t=0;t<14;t++)e.bush(.24+t%3*.05,-5.8+t*.45,.36,5.6+t%2*.1,t%2?lp:up,70,[hp,`#f0e3c4`,q,void 0][t%4],.9)}}],hg=[{rooms:[`living-room`,`kitchen`],names:[`To the kitchen`,`To the living room`],gap:{at:[-.07,1.4,dg.z],size:[.7,2.1,dg.w]},path:[[1.5,1.85,-1.3,75,-65],[-.07,1.85,dg.z,90,-90],[-1.4,1.85,-1.75,80,-80]]},{rooms:[`kitchen`,`my-room`],names:[`Upstairs to my room`,`Down to the kitchen`],gap:{at:[-4.87,1.5,-.9],size:[.85,2,2.8]},back:{at:[-4.87,3.8,.45],size:[.95,1.1,1.9]},path:[[-3.45,1.85,-1.9,55,-125],[-4.08,1.85,-2.6,70,-110],[-4.76,1.88,-2.85,140,-50],[-4.87,2.02,-2.2,180,0],[-4.87,2.35,-1.6,180,0],[-4.87,3.1,-.4,180,0],[-4.87,4.35,.85,195,0],[-4.45,4.86,1.3,260,25],[-3.5,4.86,1.1,320,45]]},{rooms:[`my-room`,`terrace`],names:[`To the terrace`,`To my room`],gap:{at:[-.07,4.5,dg.z],size:[.7,2.1,dg.w]},path:[[-1.6,4.86,-1.6,-75,75],[-.07,4.9,dg.z,-90,90],[1.1,4.96,-1.6,-70,80]]}],gg=.64,_g=4.5;function e_(e,t,n,r,i){let a=i===`left`?-1:1;e.of(`plaster`).box(8,_g,.1,0,0,-4,t).box(.1,_g,8,-3.98*a,0,0,n),e.box(.1,_g,1.85,3.98*a,0,-3.075,n).box(.1,_g,4.45,3.98*a,0,1.775,n).box(.1,1.1400000000000001,1.7,3.98*a,3.36,-1.3,n),e.of(`paint`).box(7.9,.24,.05,0,0,-3.93,r).box(7.9,.04,.08,0,.22,-3.92,r).box(.05,.24,7.9,-3.91*a,0,0,r).box(.05,.24,1.75,3.91*a,0,-3.025,r).box(.05,.24,4.35,3.91*a,0,1.725,r),e.box(7.9,.1,.1,0,4.4,-3.92,r).box(7.9,.05,.16,0,4.45,-3.9,r).box(.1,.1,7.9,-3.9*a,4.4,0,r),e.of(`gloss`).box(.03,.22,.16,3.92*a,2,-.12,`#fbf8ef`).box(.03,.09,.06,3.9*a,2.07,-.12,`#e6dfce`).box(.2,.14,.03,.2*a,.42,-3.93,`#fbf8ef`).of()}function t_(e){let[t,n,r]=[.427,.511,-2.05],i=t/n,a=e=>t+(e-r+.3)*i,[o,s,c]=[-2.42,3.4,4.68],l=e=>r-.3+(e-t)/i;for(let i=0;i<11;i++){let[a,o]=[(i+1)*t,r+i*n];e.of(`wood`).box(1.2,.07,.62,-3.31,a-.07,o,G).of(`paint`).box(1.2,.37,.04,-3.31,a-t,o-.23,Y),e.of(`fabric`).box(.72,.014,.6,-3.31,a,o,`#e9d7b0`).box(.6,.018,.61,-3.31,a,o,fp).box(.72,.36,.014,-3.31,a-t,o-.257,`#e9d7b0`).box(.6,.36,.018,-3.31,a-t,o-.26,fp).of()}let[u,d]=[.1,-.56],f=[[o,0],[o,a(o)+u],[l(c-u),c],[s,c],[s,a(s)+d],[l(-d),0]];e.of(`paint`).board(f,.08,-3.94,Y).board(f,.09,-2.68,Y),e.board([[l(-d),0],[s,a(s)+d],[s,0]],.05,-2.7,`#d9e6dc`),e.box(.05,.16,s-l(-d)-.35,-2.66,.06,(s+l(-d)+.35)/2,Y),e.box(1.3,4.5,.05,-3.31,0,s,`#d9e6dc`).box(1.3,.16,.05,-3.31,.06,s+.03,Y),e.box(.05,2.16,1.16,-2.665,.06,1.95,Y).box(.05,2.04,.98,-2.64,.08,1.95,`#8dbcb0`);for(let[t,n]of[[.24,.78],[1.16,.8]])e.box(.03,n,.72,-2.615,t,1.95,`#7fafa3`).box(.03,n-.1,.62,-2.608,t+.05,1.95,`#9ac7bb`);e.of(`metal`).globe(.045,-2.57,1.08,1.55,q).of(`wood`);let p=(t,n,r,o,s)=>e.tilted(o,s,Math.hypot(n-t,(n-t)*i),-2.68,a((t+n)/2)+r,(t+n)/2,-Math.atan(i),G),m=1.52;p(o,l(c-u),u+.02,.15,.05),p(o,m,1.08,.11,.09);for(let t=1;t<16;t++){let n=o+(m-o)*t/16;e.of(`paint`).rod([-2.68,a(n)+u,n],[-2.68,a(n)+1.06,n],.026,Y).globe(.042,-2.68,a(n)+.58,n,Y)}e.of(`wood`).box(.18,1.62,.18,-2.68,0,o-.04,G).box(.24,.06,.24,-2.68,1.62,o-.04,K).box(.22,.2,.22,-2.68,0,o-.04,K).globe(.11,-2.68,1.78,o-.04,G),e.box(.15,1.25,.15,-2.68,a(m)+u-.1,1.57,G).of()}var n_=(e,t,n=!1)=>{e.of(`wood`);for(let r=0;r<24;r++){let i=-3.83+r*.333,a=n&&i>.66&&i<3.32?-2.55:-4,o=r;for(;a<4;){let n=Math.min(4-a,o===r?.9+r*5%7*.3:2.6);e.box(n-.012,.06,.322,a+n/2,0,i,t[(o*7+r)%t.length]),a+=n,o++}}e.of()},r_=(e,t,n,r)=>Array.from({length:n},(i,a)=>{let o=a/(n-1),s=n=>e[n]+(t[n]-e[n])*o;return[s(0),s(1)-4*o*(1-o)*r,s(2)]}),i_=e=>[e,4.12,-3.8],a_=[r_(i_(-3.6),i_(-1.2),7,.24),r_(i_(-1.2),i_(1.2),7,.24),r_(i_(1.2),i_(3.6),7,.24)],[o_,s_,c_]=[[-4.18,4.1,-5.85],[4.02,4.3,-6.02],[4.02,4.3,3.7]],l_=[r_(o_,s_,15,.42),r_(s_,c_,17,.5)],u_=(e,t,n)=>{for(let r of t){e.of().tube(r,.013*n,J,60);for(let[t,i,a]of r.slice(1,-1))e.of(`metal`).cylinder(.022*n,.026*n,.07*n,t,i-.075*n,a,J,12)}e.of()},d_=(e,t,n)=>{let r=[[0,0],[.03,.008],[.052,.035],[.056,.065],[.044,.1],[.024,.13],[.022,.145]].map(([e,t])=>[e*n,t*n]);for(let i of t)for(let[t,a,o]of i.slice(1,-1))e.turned(r,t,a-.215*n,o,`#ffffff`,16)},f_=.075,p_=[{name:`wall-1`,x:-.25,y:0,w:1.12,h:1.4933,wood:G,colours:[`#9ccbd6`,`#5f8f7a`,`#f7e2a0`]},{name:`wall-2`,x:-1.49,y:.8667,w:.8356,h:.6267,wood:q,colours:[`#e6d3a8`,`#4f8f8b`,`#e08a4f`]},{name:`wall-3`,x:-1.49,y:0,w:.8356,h:.6267,wood:G,colours:[`#f0c79a`,`#8a4a3a`,`#cf5c48`]},{name:`wall-4`,x:.8883,y:.8667,w:.6267,h:.6267,wood:q,colours:[`#cfe0dc`,`#3c5d8a`,`#e6dcc5`]},{name:`wall-5`,x:1.255,y:0,w:1.36,h:.6267,wood:G,colours:[`#f3b98a`,`#2f6f7d`,`#fff0c4`]},{name:`wall-6`,x:1.6883,y:.8667,w:.4933,h:.6267,wood:K,colours:[`#e8dcc0`,`#5c7f4c`,`#d98b4a`]}],m_=e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e),h_={wall:`#ffffff`,finish:em,ways:hg,entry:{gate:{at:[4.2,3.4,17],look:[1.6,2.4,1.8]},in:{at:[2.1,1.85,1.5],look:[2.3,1.55,-3.5]},out:[[2.4,1.85,-.5,100],[2.1,1.85,.7,178],[2.1,1.85,2.4,180],[2.4,1.95,5.4,190],[3.8,2.8,9,290]],front:1.45,door:[2.1,2.5,2],view:{target:[0,4.1,0],size:[15.5,11.5],from:[.24,.24,1]}},yard:{letterbox:{at:[4.1,.75,5.4],size:[.75,1.45,.75],alive({part:e,sound:t}){let n=e([0,0,0],e=>e.box(.21,.14,.008,0,-.07,0,Y).tilted(.004,.12,.004,0,0,.006,0,`#cbb98c`).box(.036,.036,.004,0,-.018,.006,mp));return n.visible=!1,{press(){return t.post(),e=>{let t=m_(e/1.1),r=m_((e-1.25)/.45);return n.visible=e<1.7,n.position.set(.5*(1-t),.295+.55*(1-t)+.04*Math.sin(t*Math.PI*2),.27+.75*(1-t)-.24*r),n.rotation.set(-1.45*t,.5*(1-t),-.35*(1-t)),e<1.7}}}}}},rooms:[{id:`my-room`,at:[-2.76,3.36,-.85],scale:gg,sun:[{at:[-2.6,2.12,-3.82],size:[1.65,1.5],reach:[1.9,-2.1,3.6]}],shell(e){e_(e,`#35506b`,`#4a6a86`,Y,`right`),n_(e,[`#b98553`,`#ad7a4a`,`#c08d5c`],!0);for(let t=0;t<9;t++)e.rod([-2.48,0,.62+t*.32],[-2.48,1.12,.62+t*.32],.028,Y);for(let t=1;t<5;t++)e.rod([-2.48-t*.3,0,.62],[-2.48-t*.3,1.12,.62],.028,Y);for(let t of[.62,3.24])e.box(.14,1.24,.14,-2.48,0,t,G).globe(.09,-2.48,1.3,t,G);e.box(.13,.08,2.7,-2.48,1.12,1.93,G).box(1.42,.08,.13,-3.2,1.12,.62,G),e.of(`plaster`).box(3.1,2.9,.04,-2.35,.26,-3.93,`#e08a4f`).of();for(let t of[-3.72,-1.48])e.box(.12,.34,4,t,.3,-1.75,G).box(.15,.36,.15,t,0,.2,G).box(.15,1.85,.13,t,0,-3.78,G);e.box(2.3,.34,.12,-2.6,.3,.22,G).box(2.36,.12,.17,-2.6,1.8,-3.78,G).box(2.2,.1,.09,-2.6,.95,-3.78,G);for(let t=0;t<9;t++)e.box(.09,.78,.05,-3.48+t*.22,1.03,-3.78,G);e.of(`fabric`).soft(2.16,.46,3.9,-2.6,.52,-1.75,Y,.3),e.draped(2.2,2.55,.42,-2.6,.99,-1.08,fp,.055,!1).soft(2.34,.13,.5,-2.6,.99,-2.25,`#f0d9a6`,.5),e.draped(2.3,.7,.36,-2.6,1.07,-.35,`#8fc0b8`,.02).draped(2.32,.1,.05,-2.6,1.1,-.35,`#f0d9a6`,.01);for(let[t,n]of[[-3.12,.42],[-2.08,.36]])e.pillow(.96,.62,.3,t,1.24,-3.3,`#fbf6ea`,-n-.55);e.pillow(.62,.5,.24,-2.56,1.22,-2.92,`#e08a4f`,-.85).of();for(let t of[-1.24,-.66])for(let n of[-3.76,-3.24])e.rod([t,0,n],[t,.4,n],.03,K,.045);e.box(.76,.52,.72,-.95,.36,-3.5,G).box(.64,.19,.03,-.95,.63,-3.13,`#a86d3f`).box(.64,.19,.03,-.95,.4,-3.13,`#a86d3f`).globe(.032,-.95,.73,-3.1,q).globe(.032,-.95,.5,-3.1,q),e.of(`gloss`).at(-1.08,.88,-3.42,14,e=>e.cylinder(.13,.13,.1,0,0,0,mp,6).at(0,.17,0,0,e=>e.rod([0,0,-.05],[0,0,.05],.15,mp,.15,24).rod([0,0,.045],[0,0,.06],.125,Y,.125,24).box(.015,.09,.01,0,0,.062,J).box(.06,.015,.01,.03,0,.062,J).globe(.05,-.1,.15,0,X).globe(.05,.1,.15,0,X))),e.turned([[0,0],[.055,0],[.07,.2],[.062,.2],[.05,.02]],-.72,.88,-3.32,`#bfdbe2`).of(),e.of(`fabric`);for(let[t,n,r]of[[1.75,.02,`#e9d7b0`],[1.42,.026,`#c9633f`],[1.36,.028,`#d8724c`],[.98,.034,`#e9d7b0`],[.54,.04,fp],[.3,.044,`#3f938f`]])e.cylinder(t,t,n,.7,.06,.6,r,48);for(let t=0;t<72;t++)e.box(.022,.012,.13,.7+Math.cos(t*.08727)*1.79,.06,.6+Math.sin(t*.08727)*1.79,`#d9c69c`);for(let[t,n,r]of[[-1.12,-.35,8],[-.84,-.22,-14]])e.at(t,.06,n,r,e=>e.pillow(.21,.05,.5,0,.03,0,`#8d2f26`).sling([[.02,.05],[.08,.15],[.2,.16],[.25,.05]],.2,0,mp));e.at(2.62,.05,.05,0,e=>e.turned([[0,0],[.42,0],[.62,.1],[.68,.3],[.6,.52],[.44,.74],[.3,.94],[.17,1.06],[.07,1.1],[0,1.1]],0,0,0,`#d99a2b`,30).pillow(.86,.2,.7,0,.62,.3,`#e0a437`,.75,.9).tube([[-.05,1.08,0],[-.05,1.2,0],[.05,1.2,0],[.05,1.08,0]],.018,`#b87f1f`)).of(),e.of(`fabric`).at(-1.08,.06,.78,8,e=>{e.soft(.72,.92,.36,0,0,0,`#3c5d8a`,.42).soft(.54,.42,.2,0,.08,.2,`#34517a`,.45).pillow(.66,.16,.34,0,.84,.03,`#2d476b`).tube([[-.1,.9,-.05],[-.07,1.04,-.04],[.07,1.04,-.04],[.1,.9,-.05]],.022,J);for(let t of[-.2,.2])e.box(.05,.4,.03,t,.5,.19,J);e.of(`metal`).box(.36,.02,.02,0,.42,.3,q).box(.03,.07,.02,.15,.36,.305,q).of(`fabric`)}).of(),dm(e,-1.75,.33,1.7),e.at(.72,.06,-1.82,24,e=>{for(let t=0;t<5;t++){let[n,r]=[Math.sin(t*1.2566)*.48,Math.cos(t*1.2566)*.48];e.of(`metal`).rod([0,.16,0],[n,.1,r],.045,`#3a4048`,.028).of(`gloss`).globe(.055,n,.055,r,J)}e.of(`metal`).rod([0,.12,0],[0,.66,0],.045,X).of(`fabric`).pillow(.92,.2,.88,0,.74,0,`#30363f`,0,.55).pillow(.86,.98,.17,0,1.42,.42,`#30363f`,.14,.55).pillow(.56,.32,.14,0,1.18,.35,mp,.12),e.of(`gloss`).tube([[0,.68,.2],[0,.72,.46],[0,1.05,.5]],.035,J);for(let t of[-.5,.5])e.tube([[t*.8,.7,.05],[t,.78,.05],[t,1.02,.05],[t,1.06,-.2]],.026,J).soft(.1,.05,.42,t,1.05,-.06,J);e.of()}),u_(e,a_,.85),e.at(3.72,.06,-2.28,-76,e=>{e.of(`wood`).at(0,.02,0,0,e=>e.pillow(.72,.68,.2,0,.36,0,`#c98440`,-.13,.85).pillow(.54,.52,.19,0,.82,-.06,`#c98440`,-.13,.9).rod([0,.62,.075],[0,.625,.085],.11,J,.11,20).tilted(.09,1.15,.05,0,1.45,-.11,-.13,K).tilted(.15,.26,.05,0,2.12,-.2,-.13,K).tilted(.24,.05,.03,0,.3,.115,-.13,K)),e.of()})},lights(e){d_(e,a_,.85),e.box(2.9,.025,.03,2.1,1.22,-2.54,`#ffffff`)},things:{window:{at:[-2.6,2,-3.9],changesTime:!0,build(e){e.window(1.65,1.5,0,.12,0);for(let t of[-.9,.9])e.box(.13,1.72,.14,t,0,.03,Y);e.box(1.93,.13,.14,0,1.62,.03,Y).box(1.93,.12,.14,0,0,.03,Y).box(.07,1.5,.08,0,.12,.05,Y).box(1.7,.05,.07,0,.85,.05,Y).box(2.15,.07,.34,0,-.06,.13,Y),e.of(`metal`).rod([-1.45,1.98,.2],[1.45,1.98,.2],.03,q).globe(.06,-1.47,1.98,.2,q).globe(.06,1.47,1.98,.2,q);for(let t of[-1,1])for(let n=0;n<6;n++)e.rod([t*(.85+n*.1),1.98,.18],[t*(.85+n*.1),1.98,.22],.045,q);e.of(),nm(e,.6,.02,.18,.3)},alive({part:e,every:t}){for(let n of[-1,1]){let r=e([n*1.1,1.95,.2],e=>e.of(`fabric`).hanging(.62,2.12,0,0,0,`#e3ad38`,5,.06).soft(.6,.09,.2,n*.02,-1.29,0,`#c98f22`).of());t(e=>{let t=.5+.5*Math.sin(e*.23);r.rotation.x=-(.02+.055*t*(.5+.5*Math.sin(e*1.1+n))),r.rotation.z=.012*Math.sin(e*.8+n*2)})}}},poster:{at:[-.05,2.15,-3.9],pictures:{poster:{at:[0,.8,.04],size:[1.2,1.2]}},build(e,t){if(t(`poster`))return void lm(e,1.36,1.36,0,.12,.02,J,.05);e.box(1.13,1.58,.02,0,.06,.02,`#12172a`),e.of(`wood`).box(1.25,.06,.07,0,0,.02,J).box(1.25,.06,.07,0,1.64,.02,J).box(.06,1.68,.07,-.6,.01,.02,J).box(.06,1.68,.07,.6,.01,.02,J).of();let n=(t,n,r)=>e.rod([0,.94,n],[0,.94,n+.004],t,r,t,40);n(.33,.032,`#8a4a22`),n(.29,.036,`#e39a3c`),n(.255,.04,`#f6d58c`),n(.225,.044,`#07090f`);for(let[t,n,r,i]of[[.98,.022,.905,`#8a4a22`],[.92,.03,.92,`#e39a3c`],[.8,.018,.93,`#fbe6b0`]])e.pillow(t,n,.006,0,r,.052,i,0,.9);for(let t=0;t<34;t++){let[t,n]=[(e.random()-.5)*1.05,.12+e.random()*1.46];Math.hypot(t,n-.94)>.4&&e.globe(.005+e.random()*.007,t,n,.032,Y)}e.box(.6,.045,.006,0,.24,.032,Y).box(.36,.02,.006,0,.17,.032,`#e39a3c`)}},computer:{at:[2.1,.06,-3.2],build(e){e.box(3.35,.09,1.42,0,1.23,0,G);for(let t of[-.6,.6])e.rod([-1.55,0,t],[-1.5,1.23,t*.95],.04,K,.06);e.box(.72,1.1,1.24,1.25,.1,0,G).box(.8,.1,1.2,1.25,0,0,K);for(let[t,n]of[[-.55,1.5],[.95,1.05]])e.of(`gloss`).box(n,.93,.045,t,1.56,-.235,J).soft(n*.6,.5,.09,t,1.72,-.28,J).of(`metal`).rod([t,1.33,-.34],[t,1.8,-.31],.035,X).soft(.5,.025,.3,t,1.32,-.3,X,.5).of(),e.window(n-.08,.82,t,1.61,-.27);e.of(`fabric`).box(1.75,.012,.52,-.38,1.32,.36,`#3a424e`).of(`gloss`).box(1.08,.035,.34,-.55,1.33,.35,`#e8e2d3`);for(let t=0;t<4;t++)for(let n=0;n<13;n++)e.box(.064,.022,.06,-1.02+n*.078,1.363,.235+t*.072,n===12&&t===2?`#e08a4f`:n===0&&t===0?fp:`#fbf8ef`);e.box(.42,.022,.05,-.58,1.363,.508,`#fbf8ef`).pillow(.13,.08,.21,.27,1.36,.37,`#fbf8ef`,0,.8).box(.012,.02,.05,.27,1.392,.32,J),e.tube([[1.03,1.42,.42],[1.02,1.42,.2],[1.18,1.42,.06],[1.36,1.42,.18],[1.36,1.42,.42]],.022,J).pillow(.09,.2,.2,1.04,1.42,.46,mp,0,.8).pillow(.09,.2,.2,1.35,1.42,.46,mp,0,.8).of(),um(e,.62,1.32,.38,fp,null),e.at(-1.36,1.32,.34,12,e=>e.of(`fabric`).box(.34,.03,.46,0,0,0,`#8a3a2f`).of(`paint`).box(.31,.012,.43,0,.03,0,Y).rod([-.08,.055,.14],[.1,.055,-.12],.012,pp)),e.of(`metal`).cylinder(.13,.15,.035,-1.4,1.32,-.42,`#e0a437`,20).rod([-1.4,1.34,-.42],[-1.55,1.85,-.42],.018,`#e0a437`).rod([-1.55,1.85,-.42],[-1.22,2.18,-.3],.018,`#e0a437`).at(-1.14,2.06,-.26,0,e=>e.turned([[.04,.16],[.06,.14],[.15,0],[.14,0],[.05,.13]],0,0,0,`#e0a437`)).of(),e.of(`gloss`).box(.42,.86,.9,.62,.04,-.05,J).box(.34,.74,.01,.62,.1,.405,`#1a1e26`).of();for(let[t,n]of[[.26,`#58d0c8`],[.52,hp]])e.tube(Array.from({length:9},(e,n)=>[.62+Math.cos(n*.7854)*.1,t+Math.sin(n*.7854)*.1,.415]),.012,n);e.tube([[-.55,1.4,-.4],[-.5,1.1,-.62],[.1,.85,-.6],[.6,.8,-.52]],.014,J).tube([[.95,1.4,-.4],[.9,1.1,-.64],[.7,.8,-.52]],.014,J)},eyepiece:[[-.55,2.03,1.25],[-.55,2.03,-.2]],alive:function({part:e,every:t}){let n=tg();ng(e([0,0,0],e=>{e.box(1.42,.82,.01,-.55,1.61,-.19,`#1b2230`).box(.97,.82,.01,.95,1.61,-.19,`#3f86a0`),e.box(.62,.42,.01,.95,1.8,-.18,`#e2cf9f`).box(.52,.32,.01,.95,1.85,-.17,lp).box(.08,.2,.01,.85,1.95,-.16,Y).box(.08,.12,.01,1.05,1.95,-.16,mp)},n));let r=[`#58d0c8`,`#f2c14e`,`#d8487f`,`#c9d3df`],i=[[0,.5],[.1,.7],[.1,.4],[.2,.8],[.2,.55],[.1,.3],[0,.45]].map(([t,i],a)=>ng(e([-1.15+t,2.31-a*.1,-.18],e=>e.box(i,.045,.01,i/2,0,0,r[a%4]),n)));t(e=>{let t=e*.7%(i.length+5);i.forEach((e,n)=>e.scale.x=H.clamp(t-n,.001,1))})}},notes:{at:[2.1,2.78,-3.9],build(e){e.of(`stone`).box(2.16,1,.03,0,.075,.01,`#c4925c`).of(`wood`).box(2.3,.08,.08,0,0,.02,G).box(2.3,.08,.08,0,1.07,.02,G).box(.08,1.1,.08,-1.11,.02,.02,G).box(.08,1.1,.08,1.11,.02,.02,G).of(),[[-.8,.86,`#f2c14e`,.05],[-.34,.9,Y,-.03],[.12,.84,`#f0a3b8`,.04],[.64,.88,`#9fd0c8`,-.05],[-.7,.42,Y,-.04],[-.2,.4,`#9fd0c8`,.03],[.35,.42,`#f2c14e`,-.03],[.84,.43,Y,.05]].forEach(([t,n,r,i],a)=>{e.sling([[.035,n],[.04,n-.16],[.075+a%3*.012,n-.34]],.34+i,t,r).globe(.028,t,n-.02,.06,a%2?mp:pp);for(let r=0;r<3;r++)e.box(.22-r*.05,.012,.006,t-r*.02,n-.12-r*.055,.05,`#6c6a66`)}),e.tube([[-.78,.86,.07],[-.3,.72,.09],[.12,.82,.07],[.4,.62,.09],[.84,.41,.07]],.007,mp,40)}},shelf:{at:[3.6,.06,1.65],turn:-86,look:-62,build(e){let t=cm(e,1.8,3,5);sm(e,-.8,.12,t(0),0),sm(e,-.8,-.05,t(1),0),sm(e,.05,.8,t(2),0,.5),e.at(.45,t(0),.05,-14,e=>e.box(.34,.24,.28,0,0,0,Y).roof(.42,.18,.38,0,.24,0,`#b8492a`).box(.07,.13,.02,.05,0,.14,fp).box(.06,.06,.02,-.08,.09,.14,pp).box(.05,.14,.05,.1,.3,-.04,`#a8664a`)),e.at(.37,t(1),.06,82,e=>{let[t,n]=[`#7d8a94`,`#3f474f`];e.of(`wood`).box(.1,.035,.07,0,0,-.17,K).box(.1,.035,.07,0,0,.17,K).of(`paint`),e.board([[-.3,.035],[.22,.035],[.31,.13],[-.32,.13]],.11,0,t).box(.19,.014,.66,0,.13,0,n).at(-.04,.131,.02,9,e=>e.box(.14,.014,.42,0,0,0,n).box(.006,.003,.38,0,.014,0,Y)),e.box(.045,.075,.13,.068,.144,-.03,t).box(.05,.02,.07,.066,.219,-.02,Y).of(`metal`).rod([.068,.235,-.03],[.068,.34,-.03],.006,X).rod([.04,.3,-.03],[.096,.3,-.03],.004,X).of(`paint`);for(let[t,n,r]of[[-.02,.24,0],[.05,.14,-30],[.05,-.2,-35],[-.05,-.24,10]])e.at(t,.147,n,r,e=>e.box(.014,.014,.07,0,0,0,X).box(.06,.005,.022,0,.006,-.008,X).box(.005,.02,.014,0,.012,-.028,X))}),e.of(`gloss`),e.globe(.19,-.42,t(2)+.29,.02,`#3f86a0`).of(`leaf`).pillow(.2,.17,.05,-.46,t(2)+.33,.19,lp,-.2).pillow(.12,.13,.04,-.31,t(2)+.21,.17,lp,.2).of(`metal`).cylinder(.1,.13,.04,-.42,t(2),.02,q,18).rod([-.42,t(2)+.03,.02],[-.42,t(2)+.12,.02],.016,q).tube([[-.42,t(2)+.08,.02],[-.2,t(2)+.2,.02],[-.21,t(2)+.4,.02],[-.42,t(2)+.5,.02]],.012,q),e.turned([[.09,.05],[.03,.08],[.02,.15],[.07,.2],[.13,.28],[.15,.42],[.135,.42],[.11,.28],[0,.22]],-.5,t(3),.05,q).tube([[-.36,t(3)+.4,.05],[-.28,t(3)+.38,.05],[-.3,t(3)+.28,.05],[-.39,t(3)+.25,.05]],.013,q).tube([[-.64,t(3)+.4,.05],[-.72,t(3)+.38,.05],[-.7,t(3)+.28,.05],[-.61,t(3)+.25,.05]],.013,q).of(`wood`).box(.2,.06,.2,-.5,t(3),.05,J).of(),sm(e,-.15,.3,t(3),0,.46),nm(e,.56,t(3),.02,.36)}}}},{id:`living-room`,at:[2.66,.35,-.85],scale:gg,shell(e){e_(e,`#e9c98b`,`#dcb873`,Y,`left`),n_(e,[`#9a5f36`,`#8d552f`,`#a4683d`]),e.of(`fabric`).box(4.6,.02,3.2,.2,.06,.9,`#a03a2f`).box(4.3,.024,2.9,.2,.06,.9,`#e0b070`).box(4.1,.028,2.7,.2,.06,.9,`#a84436`).box(3.5,.032,2.1,.2,.06,.9,`#2f6f6d`);for(let t=0;t<5;t++)e.at(-1.1+t*.65,.06,.9,45,e=>e.box(.62,.036,.62,0,0,0,`#e0b070`).box(.44,.04,.44,0,0,0,`#a84436`).box(.2,.044,.2,0,0,0,`#2f6f6d`));for(let t=0;t<46;t++)for(let n of[-2.18,2.58])e.box(.15,.012,.022,n,.06,-.66+t*.0694,`#dccba6`);for(let t of[-1.3,1.9])for(let n of[-3.15,-2.2])e.rod([t,0,n],[t,.24,n],.04,K,.06);e.of(`fabric`).soft(3.3,.36,1.2,.3,.2,-2.7,`#2b7472`,.25).soft(3.2,1.12,.4,.3,.3,-3.22,`#2b7472`,.4);for(let t of[-1.42,2.02])e.soft(.36,.86,1.28,t,.2,-2.68,`#2b7472`,.48);for(let t of[-.46,1.06])e.pillow(1.52,.36,1.06,t,.7,-2.6,`#36908c`,0,.36).pillow(1.48,.78,.34,t,1.16,-3,`#36908c`,-.16,.42);for(let[t,n,r,i]of[[-.98,q,.34,14],[.34,mp,.42,-6],[1.56,`#f0d9a6`,.36,-16]])e.at(t,1.12,-2.68,i,e=>e.pillow(.6,.58,.24,0,0,0,n,-r,.55));e.draped(.4,.5,.5,2.02,1.06,-2.55,`#efe3c8`,.01).of(),e.of(`fabric`).sling([[2.18,.86],[1.8,.78],[1.3,.62],[.95,.66],[.5,1.2],[.12,1.85]],.98,-2.6,`#e2c78d`).of();for(let t of[-3.16,-2.04])e.rod([t,.06,2.3],[t,.94,2.16],.035,G,.05).rod([t,.06,.55],[t,1.08,.85],.035,G,.05).tube([[t,.84,2.2],[t,.66,1.35],[t,.68,.95],[t,1.25,.48],[t,1.92,.08]],.045,G,24),e.at(t,1.05,1.5,0,e=>e.box(.17,.055,1.95,0,0,0,G));for(let[t,n]of[[.86,2.2],[1.9,.1],[.56,1.25]])e.rod([-3.16,t,n],[-2.04,t,n],.035,G);e.of(`fabric`).pillow(.78,.34,.2,-2.6,1.68,.36,`#c9633f`,-.6).of(),i4()?e.at(3.15,.06,-3.1,0,e=>{e.of(`fabric`).cylinder(.5,.56,.05,0,0,0,mp,20).of(),p4(e,3.1,.86,9),e.of(`gloss`).globe(.13,0,3.2,0,q).of(`paint`).box(.42,.3,.34,-.62,0,.62,`#2f7a4b`).box(.07,.31,.35,-.62,0,.62,Y).box(.3,.36,.3,-.1,0,.86,mp).box(.06,.37,.31,-.1,0,.86,q).of()}):tm(e,3.25,.06,-3.2,1.15,`#e9e2d2`),e.of(`gloss`).cylinder(.1,.14,.1,.2,4.4,.4,Y).cylinder(.03,.03,.4,.2,4.05,.4,Y,10).turned([[0,0],[.12,.01],[.17,.07],[.16,.15],[.05,.19]],.2,3.9,.4,Y).of(),e.at(1.05,.1,1.55,24,e=>e.box(.62,.018,.44,0,0,0,`#ece7da`).box(.5,.004,.05,0,.018,-.15,J).box(.22,.004,.2,-.14,.018,.04,`#8f9296`).box(.2,.004,.012,.13,.018,-.04,`#9a9a96`).box(.2,.004,.012,.13,.018,.01,`#9a9a96`).box(.2,.004,.012,.13,.018,.06,`#9a9a96`).box(.2,.004,.012,.13,.018,.11,`#9a9a96`));for(let[t,n]of[[-.12,82],[.14,96]])e.at(-3.62,.06,t,n,e=>e.of(`fabric`).pillow(.2,.05,.5,0,.03,0,`#7a4a2b`).sling([[.03,.05],[.1,.13],[.18,.05]],.19,0,K).of())},alive({part:e,every:t}){let n=e([.2,3.98,.4],e=>{for(let t=0;t<4;t++)e.at(0,0,0,22+t*90,e=>e.of(`metal`).box(.05,.02,.3,0,0,.25,q).of().box(.24,.02,1.05,0,.01,.88,G))});if(t(e=>n.rotation.y=-e*1.9),i4())return;let r=e([3.25,.5775,-3.2],e=>im(e,0,0,0,1.15,18));t(e=>r.rotation.set(.018*Math.sin(e*.9),.02*Math.sin(e*.5),.014*Math.sin(e*1.2+1)))},things:{photo:{at:[0,2.12,-3.9],pictures:Object.fromEntries(p_.map(({name:e,x:t,y:n,w:r,h:i})=>[e,{at:[t,n+f_+i/2,.038],size:[r,i]}])),build(e,t){for(let{name:n,x:r,y:i,w:a,h:o,wood:s,colours:[c,l,u]}of p_){if(lm(e,a+f_*2,o+f_*2,r,i,.02,s,.05),t(n))continue;let d=i+f_;e.box(a,o,.006,r,d,.028,c).rod([r+a*.2,d+o*.66,.034],[r+a*.2,d+o*.66,.037],o*.11,u,o*.11,24),e.box(a,o*.24,.006,r,d,.036,l).pillow(a*.62,o*.36,.006,r-a*.17,d+o*.24,.036,l,0,.9)}}},books:{at:[-2.95,.06,-3.45],build(e){let t=cm(e,1.6,3,5);sm(e,-.7,.68,t(0),0),sm(e,-.7,.3,t(1),0),sm(e,-.25,.68,t(2),0),sm(e,-.7,.15,t(3),0,.5),e.of(`gloss`).turned([[0,0],[.09,0],[.13,.12],[.1,.27],[.05,.34],[.07,.4],[.055,.4],[.03,.33]],.5,t(1),.05,`#3f86a0`).of();for(let[n,r]of[`#8a4a3a`,`#e6dcc5`,`#3f5f86`].entries())e.of(`fabric`).at(-.48,t(2)+n*.075,0,n*9-8,e=>e.box(.42,.07,.3,0,0,0,r));e.of(`wood`).pillow(.32,.2,.16,.44,t(3)+.2,.05,K,0,.8).globe(.09,.27,t(3)+.25,.05,K).tube([[.2,t(3)+.25,.05],[.15,t(3)+.16,.05],[.16,t(3)+.05,.05],[.12,t(3)+.03,.05]],.026,K);for(let n of[.35,.53])for(let r of[0,.1])e.rod([n,t(3),r],[n,t(3)+.16,r],.033,K)}},radio:{at:[-2.8,3.11,-3.43],...ag},cat:{at:[-.34,.86,-2.36],turn:-8,...lg},model:{at:[2.75,.06,.3],build(e){e.of(`wood`).turned([[0,.8],[.83,.8],[.86,.83],[.85,.87],[0,.88]],0,0,0,G,40).turned([[.42,0],[.4,.05],[.12,.12],[.07,.22],[.1,.4],[.06,.62],[.12,.78],[.3,.8]],0,0,0,K,24).of(),e.of(`stone`).box(1.05,.04,.75,0,.88,0,`#9c8a6a`).of(`plaster`).box(.42,.46,.48,-.2,.92,0,`#d8b98a`).of(`tiles`).roof(.5,.2,.58,-.2,1.38,0,sp).of(`plaster`).box(.42,.24,.48,.23,.92,0,`#d8b98a`).of();for(let t of[1,1.21])for(let n of[-.31,-.1])e.box(.08,.1,.012,n,t,.243,pp);e.of(`metal`);for(let t of[.04,.23,.42])e.rod([t,.92,.3],[t,1.34,.3],.009,X);for(let t of[1.06,1.2,1.32])e.rod([.02,t,.3],[.44,t,.3],.008,X);let t=`#e0a92e`;for(let n of[.42,.47])for(let r of[-.32,-.27])e.rod([n,.92,r],[n,1.86,r],.007,t);for(let n=0;n<8;n++)e.rod([.42,.95+n*.11,-.27],[.47,1.06+n*.11,-.27],.005,t);for(let[n,r]of[[1.86,-.295],[1.93,-.295]])e.rod([-.3,n,r],[.62,n,r],.008,t);for(let n=0;n<11;n++)e.rod([-.3+n*.084,1.86,-.295],[-.258+n*.084,1.93,-.295],.005,t);e.box(.09,.09,.07,.58,1.78,-.295,`#777b80`).rod([-.12,1.86,-.295],[-.12,1.58,-.295],.004,J).box(.1,.03,.05,-.12,1.55,-.295,`#b8653c`).of();for(let[t,n]of[[-.45,.28],[.45,.32],[-.42,-.3]])e.of(`leaf`).bush(.055,t,.97,n,lp,24).of()}},lamp:{at:[2.75,.06,-2.3],light:[0,2.6,0],build(e){e.of(`wood`).turned([[0,0],[.34,0],[.35,.04],[.3,.07],[.08,.1],[.05,.16]],0,0,0,K,28).of(`metal`).rod([0,.1,0],[0,2.5,0],.028,q).globe(.055,0,1.25,0,q).tube([[.02,2.24,.12],[.03,2,.14],[.02,1.85,.14]],.006,q).globe(.02,.02,1.84,.14,q).of(`fabric`).tube([[0,.02,-.3],[-.2,.012,-.6],[.05,.012,-.9],[.1,.3,-1.56]],.012,J).of()},glow(e){e.turned([[.54,0],[.545,.02],[.31,.66],[.3,.66]],0,2.25,0,`#ffffff`,32)}}}},{id:`kitchen`,at:[-2.76,.35,-.85],scale:gg,sun:[{at:[-2.9,2.62,-3.82],size:[1.3,1.1],reach:[1.7,-2.2,3.4]}],shell(e){e_(e,`#9fcabf`,`#8dbcb0`,Y,`right`),t_(e);for(let t=0;t<8;t++)for(let n=0;n<8;n++)e.of(`gloss`).box(.985,.06,.985,-3.5+t,0,-3.5+n,(t+n)%2?`#e9ddc3`:`#bd6245`);e.of(`stone`).box(8,.045,8,0,0,0,`#a89a82`).of(),e.of(`paint`).box(3.84,1.12,1,.44,.18,-3.4,op).box(3.84,.14,.86,.44,.06,-3.44,`#6b4a2c`),e.of(`stone`).box(3.94,.09,1.12,.44,1.33,-3.35,`#d9d2c4`).box(3.94,.1,.03,.44,1.42,-3.9,`#d9d2c4`).of(`paint`);for(let t=0;t<4;t++){let n=-.98+t*.947;e.box(.87,.98,.04,n,.24,-2.88,`#e8b458`).box(.63,.7,.02,n,.38,-2.862,`#d9a248`).box(.55,.62,.02,n,.42,-2.852,`#eec072`),e.of(`metal`).rod([n+.36,.72,-2.8],[n+.36,.92,-2.8],.018,X).rod([n+.36,.74,-2.86],[n+.36,.74,-2.8],.013,X).rod([n+.36,.9,-2.86],[n+.36,.9,-2.8],.013,X).of(`paint`)}e.of(`gloss`);for(let t=0;t<20;t++)for(let n=0;n<4;n++)e.box(.192,.192,.02,-1.43+t*.2,1.53+n*.2,-3.935,(t*7+n*5)%9==0?`#3f86a0`:(t*3+n*11)%13==0?`#7fb3b5`:`#f4eddc`);e.of(`metal`).at(-.96,0,0,0,e=>e.box(.94,.03,.66,0,1.41,-3.35,X).box(.78,.012,.5,0,1.436,-3.35,`#6d757a`).tube([[0,1.42,-3.74],[0,1.78,-3.74],[0,1.92,-3.64],[0,1.86,-3.5],[0,1.76,-3.48]],.028,X).rod([.16,1.42,-3.74],[.16,1.54,-3.74],.025,X).rod([.16,1.53,-3.74],[.28,1.56,-3.7],.014,X)).of(),e.of(`fabric`).box(1.15,.02,.95,-3.1,.06,-3.15,`#e9d7b0`).box(1,.024,.8,-3.1,.06,-3.15,fp).box(.8,.028,.6,-3.1,.06,-3.15,`#e9d7b0`).of(),e.window(1.3,1.15,-2.9,2.6,-3.95);for(let t of[-3.6,-2.2])e.box(.1,1.35,.12,t,2.5,-3.9,Y);e.box(1.5,.1,.12,-2.9,3.75,-3.9,Y).box(1.7,.07,.26,-2.9,2.46,-3.84,Y).box(.05,1.2,.07,-2.9,2.58,-3.89,Y).box(1.32,.04,.06,-2.9,3.15,-3.89,Y),e.of(`fabric`).hanging(1.6,.36,-2.9,3.86,-3.78,`#e08a4f`,9,.03).of();for(let[t,n]of[[-3.3,.24],[-3,.2]])nm(e,t,2.53,-3.82,n);e.box(2.9,.07,.42,.5,3.3,-3.72,G);for(let t of[-.7,1.7])e.of(`metal`).tube([[t,3.3,-3.55],[t,3.15,-3.72],[t,3.02,-3.9]],.016,J).of();[`#a8341f`,`#d9a02f`,`#7a4d24`,`#6f8f3a`,`#c9662a`,`#efe6d0`,`#5d2418`].forEach((t,n)=>e.of(`gloss`).turned([[0,0],[.12,0],[.13,.03],[.13,.24],[.1,.29]],-.75+n*.41,3.37,-3.7,t,18).of(`wood`).cylinder(.105,.105,.07,-.75+n*.41,3.65,-3.7,K,18).of(`paint`).box(.13,.09,.012,-.75+n*.41,3.46,-3.565,Y).of()),e.of(`metal`);for(let[t,n]of[[-.35,.25],[.4,.31],[1.15,.22]])e.rod([t,3.24,-3.8],[t,2.55+n,-3.82],.02,J).rod([t,2.55,-3.86],[t,2.55,-3.78],n*.88,`#b9683a`,n,28).rod([t,2.55,-3.785],[t,2.55,-3.775],n*.9,`#8f4a26`,n*.9,28);e.of(),e.of(`stone`).turned([[0,0],[.16,.01],[.3,.14],[.31,.24],[.24,.33],[.29,.38],[.27,.38],[.2,.32]],-.2,1.42,-3.35,`#9c4728`,26).turned([[.27,0],[.12,.08],[.05,.1],[.05,.14],[0,.15]],-.2,1.79,-3.35,`#87391f`,26).of(),e.of(`wood`).at(1.85,1.42,-3.2,-8,e=>e.soft(.74,.045,.46,0,0,0,`#b67d49`,.4)).of(`gloss`).globe(.1,1.68,1.55,-3.24,mp).globe(.09,1.85,1.545,-3.3,`#d8512f`).of(`metal`).at(1.97,1.47,-3.12,24,e=>e.box(.05,.008,.3,0,0,-.08,X)).of();for(let t=0;t<4;t++)e.of(`leaf`).tube([[1.98+t*.05,1.62,-3.7],[1.92+t*.08,1.5,-3.66],[1.9+t*.09,1.47,-3.56],[1.92+t*.09,1.53,-3.48]],.045,`#e6bd3a`).of();e.of(`fabric`).rod([.3,3.7,.8],[.3,4.5,.8],.012,J).of(`gloss`).turned([[.06,.4],[.12,.36],[.44,.02],[.45,0],[.42,.01],[.1,.34]],.3,3.34,.8,fp,30).of()},lights(e){e.globe(.12,.3,3.42,.8,`#ffffff`)},things:{kettle:{at:[.82,1.42,-3.3],build(e){e.of(`gloss`).soft(1.35,.12,.78,0,0,0,`#23272d`,.25).of(`metal`);for(let t of[-.34,.34]){e.cylinder(.1,.12,.04,t,.12,0,`#777b80`,18);for(let n=0;n<4;n++)e.at(t,.17,0,n*45,e=>e.box(.52,.018,.02,0,0,0,J));e.rod([t,.06,.37],[t,.06,.43],.05,X,.045,18)}e.of(`gloss`).turned([[0,0],[.3,0],[.34,.05],[.33,.16],[.24,.32],[.13,.38],[.12,.4],[.05,.43],[0,.435]],-.34,.19,0,mp,30).rod([-.34,.32,.26],[-.34,.52,.52],.06,mp,.03).tube([[-.34,.5,-.24],[-.34,.76,-.22],[-.34,.86,0],[-.34,.76,.2],[-.34,.5,.22]],.024,J).globe(.045,-.34,.66,0,J),e.of(`metal`).turned([[0,0],[.28,0],[.3,.03],[.3,.27],[.32,.29]],.34,.19,0,X,30).turned([[.31,0],[.24,.05],[.05,.085],[0,.085]],.34,.48,0,`#c3cace`,30).of(`gloss`).globe(.04,.34,.6,0,J);for(let t of[.02,.66])e.tube([[t,.4,-.08],[t+(t>.3?.07:-.07),.4,-.05],[t+(t>.3?.07:-.07),.4,.05],[t,.4,.08]],.018,J);e.of()},alive:function({part:e,every:t,sound:n}){let r=ng(e([-.34,.15,0],e=>{for(let t=0;t<14;t++)e.at(0,0,0,t*25.7,e=>e.cylinder(.004,.017,.06,.17,0,0,`#5aa9ff`,6))},tg({transparent:!0,opacity:.9})));r.visible=!1;let i=e([-.34,.54,.54],()=>{}),a=Array.from({length:16},()=>{let e=new lt(new tr({map:ig(),color:0xffffff,transparent:!0,opacity:0,depthWrite:!1}));return e.scale.setScalar(.001),i.add(e),e}),o=!1,s=0,c=0;return t(e=>{let t=Math.min(.5,Math.max(0,e-c));c=e,s=H.clamp(s+(o?t/2.2:-t/2.5),0,1),r.scale.y=.85+.3*Math.abs(Math.sin(e*17)),a.forEach((t,n)=>{let r=(e*.42+n/a.length)%1;t.position.set(.07*Math.sin(e*1.1+n*2)*r+.1*r,r*1.15,.12*r+.03),t.scale.setScalar(.12+r*.55),t.material.opacity=s*.85*Math.sin(Math.min(1,r*1.15)*Math.PI)**1.2})}),{press(){o=!o,r.visible=o,n.bubble(o)},say:()=>o?`Turn it off`:`Put the kettle on`}}},fridge:{at:[3.17,.06,-3.2],pictures:{fridge:{at:[.3,2.42,.632],size:[.36,.48]}},build(e,t){let n=`#cfe6e0`;e.of(`gloss`).soft(1.4,.98,1.24,0,2.02,0,n,.09).soft(1.4,1.92,1.24,0,.08,0,n,.05).box(1.3,.08,1.1,0,0,0,J).box(1.34,.03,1.2,0,1.995,0,`#5f7d77`).of(`metal`);for(let[t,n]of[[1.2,.62],[2.2,.4]])e.tube([[-.52,t,.62],[-.52,t+.02,.7],[-.52,t+n/2,.71],[-.52,t+n-.02,.7],[-.52,t+n,.62]],.026,X);e.box(.26,.06,.012,.42,2.78,.625,X).of(),[[.1,1.82,Y,.3],[.44,1.5,`#f2c14e`,.28],[.02,1.36,`#f0a3b8`,.28]].forEach(([t,n,r,i],a)=>{e.sling([[.632,n],[.637,n-.18],[.66,n-.36]],i,t,r).globe(.035,t,n-.05,.645,[mp,fp,q][a]);for(let r=0;r<3;r++)e.box(i*.65-r*.03,.012,.004,t,n-.14-r*.055,.65,`#6c6a66`)}),t(`fridge`)||e.box(.36,.28,.006,.3,2.28,.628,Y).box(.12,.09,.006,.26,2.33,.634,`#e08a4f`).rod([.4,2.48,.63],[.4,2.48,.638],.035,q,.035,14),e.of(`fabric`).hanging(.3,.62,-.5,1.72,.76,`#e8dcc0`,2,.02).box(.29,.03,.012,-.5,1.2,.78,mp);for(let t=0;t<5;t++)e.tube(Array.from({length:13},(e,n)=>[Math.cos(n*.5236)*(.3+t*.022),3.03+t*.05,Math.sin(n*.5236)*(.3+t*.022)]),.032,t%2?`#c08a50`:`#d3a066`,26);e.of(`leaf`).globe(.15,-.14,3.32,.06,`#e0962c`).globe(.14,.15,3.32,.1,`#c8402c`).globe(.14,.03,3.33,-.16,`#8fae3c`).pillow(.34,.2,.18,.04,3.46,0,`#e8b23a`,0,.9).of()}},table:{at:[.3,.06,.9],build(e){e.soft(3,.09,1.6,0,1.13,0,G,.3).box(2.7,.12,.05,0,1.02,.68,K).box(2.7,.12,.05,0,1.02,-.68,K);for(let t of[-1.34,1.34])for(let n of[-.65,.65])e.rod([t*1.03,0,n*1.04],[t,1.14,n],.045,K,.075);e.of(`fabric`).draped(.86,1.6,.34,0,1.225,0,`#b8452f`,.004).of(`leaf`).pillow(1.05,.02,.6,0,1.25,.12,`#4f8a3a`,0,.8).box(1,.008,.02,0,1.26,.12,`#86b257`),e.of(`gloss`).turned([[0,0],[.18,0],[.31,.035],[.32,.045],[.18,.015],[0,.012]],0,1.26,.12,Y,32).of(`stone`).pillow(.36,.2,.34,0,1.31,.12,`#fbf8ee`,0,.95);for(let t=0;t<40;t++)e.pillow(.028,.012,.012,(e.random()-.5)*.32,1.33+e.random()*.06,.12+(e.random()-.5)*.3,`#ffffff`,0,1);e.of(`stone`).pillow(.15,.05,.12,.2,1.3,.2,`#c77a24`,0,.9).pillow(.13,.05,.11,-.2,1.3,.2,`#6b8f34`,0,.9).pillow(.12,.04,.1,0,1.3,.33,`#a8341f`,0,.9);for(let[t,n,r]of[[-.75,.28,`#c9662a`],[-.88,-.3,`#d9a02f`],[.78,.28,`#6e2718`],[.88,-.32,`#5f7f35`],[0,-.46,`#b5371f`]]){e.of(`stone`).turned([[0,0],[.09,0],[.18,.07],[.195,.14],[.18,.14],[.16,.075],[0,.03]],t,1.22,n,`#9c4728`,24).turned([[.172,0],[.1,.018],[0,.022]],t,1.325,n,r,20);for(let i=0;i<5;i++)e.pillow(.05,.035,.04,t+(e.random()-.5)*.2,1.345,n+(e.random()-.5)*.2,r,0,.9)}e.of(`gloss`).turned([[0,0],[.1,0],[.13,.12],[.09,.3],[.11,.38],[.1,.38],[.08,.3]],.42,1.22,-.42,`#bcd9de`,24).tube([[.52,1.56,-.42],[.62,1.52,-.42],[.6,1.36,-.42],[.54,1.33,-.42]],.016,`#bcd9de`);for(let[t,n]of[[-.5,.42],[.52,.45]])e.turned([[0,0],[.05,0],[.065,.17],[.058,.17],[.045,.02]],t,1.22,n,`#cfe4e8`,18);e.of();for(let[t,n]of[[-.85,10],[.85,-20]])e.at(t,0,1.5,n,e=>{for(let t=0;t<4;t++)e.at(0,0,0,45+t*90,e=>e.rod([0,0,.34],[0,.74,.2],.03,K,.045).rod([-.19,.26,.22],[.19,.26,.22],.018,K));e.of(`wood`).cylinder(.33,.31,.06,0,.73,0,G,28).of(`fabric`).pillow(.66,.14,.66,0,.83,0,fp,0,.95).of()})}}}},{id:`terrace`,at:[2.66,3.46,-.85],scale:gg,shell(e){e.of(`fabric`).box(3.4,.02,2.6,-.6,0,.6,`#c97a52`).box(3.1,.024,2.3,-.6,0,.6,Y).box(2.9,.028,2.1,-.6,0,.6,fp);for(let t=0;t<7;t++)e.box(2.9,.032,.05,-.6,0,-.3+t*.3,t%2?`#3f938f`:`#e0c890`);for(let t=0;t<38;t++)for(let n of[-2.36,1.16])e.box(.13,.012,.02,n,0,-.67+t*.0686,`#dccba6`);u_(e,l_,1.25);for(let[t,n,r]of[s_,c_])e.of(`wood`).rod([t,0,r],[t,n+.1,r],.06,G).of(`metal`).globe(.085,t,n+.14,r,q);e.of(`metal`).rod([o_[0]-.1,o_[1],o_[2]],o_,.03,J).of(),e.of(`metal`).at(-3.3,0,1.6,30,e=>e.turned([[0,0],[.2,0],[.21,.02],[.19,.36],[.14,.4]],0,0,0,`#5f8f8a`,24).rod([.16,.12,0],[.52,.46,0],.04,`#5f8f8a`,.028).cylinder(.09,.04,.06,.55,.46,0,`#5f8f8a`,16).tube([[-.18,.1,0],[-.36,.22,0],[-.3,.44,0],[-.1,.4,0]],.02,`#5f8f8a`)).of(),e.box(1.5,.32,.4,.9,0,-2.9,G)},alive({part:e,every:t}){[lp,up,lp,up].forEach((n,r)=>{let i=e([.4+r*.35,.3,-2.9],e=>e.bush(.21,0,.15,0,n,50));t(e=>i.rotation.set(.05*Math.sin(e*1.3+r),0,.07*Math.sin(e*1.6+r*1.7)))})},lights(e){d_(e,l_,1.25)},things:{telescope:{at:[2.4,0,.4],turn:-24,eyepiece:[[0,1.42,.92],[0,2.32,-.72]],build(e){for(let t=0;t<3;t++)e.at(0,0,0,60+t*120,e=>e.rod([0,0,.52],[0,1.45,.07],.032,G,.045).of(`metal`).rod([0,.5,0],[0,.52,.35],.012,q).globe(.035,0,.02,.52,J).of());e.of(`metal`).cylinder(.11,.14,.14,0,1.42,0,J,18).tube([[-.13,1.55,0],[-.17,1.75,0],[-.13,1.92,0]],.03,J).tube([[.13,1.55,0],[.17,1.75,0],[.13,1.92,0]],.03,J),e.of(`gloss`).rod([0,1.5,.75],[0,2.32,-.72],.13,`#f3ecdb`,.15,28).of(`metal`).rod([0,2.3,-.68],[0,2.44,-.93],.175,q,.18,28).rod([0,2.436,-.925],[0,2.442,-.935],.15,`#24344a`,.15,28).rod([0,1.53,.7],[0,1.42,.9],.085,q,.075,20).rod([0,1.42,.9],[0,1.36,1],.05,J,.06,18).rod([0,1.86,.1],[0,1.91,.02],.155,q,.155,28),e.rod([.17,1.95,.32],[.17,2.2,-.14],.03,J,.035,14).rod([.16,1.72,.25],[.24,1.72,.25],.035,q,.035,14).of()}},tea:{at:[-.7,.04,.5],build(e){e.of(`wood`).turned([[0,.94],[.84,.94],[.87,.97],[.86,1.01],[0,1.02]],0,0,0,G,40).turned([[.4,0],[.38,.05],[.1,.12],[.07,.3],[.1,.5],[.06,.7],[.12,.9],[.3,.94]],0,0,0,K,24).of(),am(e,-1.45,0,-.05,q,74),am(e,1.45,0,-.1,q,-68),e.of(`fabric`).cylinder(.5,.5,.008,0,1.02,0,`#f4ecd8`,36).of(`gloss`),e.turned([[0,0],[.12,0],[.2,.07],[.215,.15],[.17,.25],[.1,.285],[.1,.3],[.03,.33],[0,.33]],0,1.03,-.12,`#f4ecd8`,30).globe(.032,0,1.38,-.12,fp).tube([[.18,1.12,-.12],[.28,1.16,-.12],[.31,1.27,-.12],[.37,1.32,-.12]],.032,`#f4ecd8`).tube([[-.17,1.24,-.12],[-.31,1.27,-.12],[-.31,1.12,-.12],[-.19,1.1,-.12]],.02,`#f4ecd8`);for(let t=0;t<9;t++)e.globe(.022,Math.cos(t*.698)*.208,1.18,-.12+Math.sin(t*.698)*.208,fp);e.of(),um(e,-.46,1.025,.14,`#f4ecd8`,fp,1),um(e,.46,1.025,.12,`#f4ecd8`,fp,-1),e.of(`gloss`).turned([[0,0],[.12,0],[.21,.03],[.2,.035],[.11,.01]],0,1.03,.42,Y,28).of(`stone`);for(let[t,n,r]of[[-.07,.4,0],[.06,.38,0],[.02,.48,0],[0,.42,.028]])e.cylinder(.065,.065,.025,t,1.045+r,n,`#c98f4d`,16);e.of(`metal`).pillow(.05,.012,.07,.28,1.04,.32,X,0,1).rod([.28,1.04,.32],[.38,1.04,.5],.007,X).of()}}}}]},g_=`#e79a56`,__=`#7f3527`,Z=`#f4ead4`,e1=`#ecdcb9`,t1=`#cf8f63`,n1=`#a5563a`,r1=`#9c3b36`,i1=`#c99b69`,a1=`#85837e`,o1=`#9c4a3a`,s1=`#7a2238`,c1=`#eef0ea`,l1=`#8d969b`,u1=`#4f8274`,d1={bevel:.035,plain:.09,colours:{[G]:`wood`,[K]:`wood`,[g_]:`plaster`,[Z]:`plaster`,[e1]:`plaster`,[n1]:`tiles`,[i1]:`stone`,[a1]:`stone`,[dp]:`stone`,[o1]:`gloss`,[lp]:`leaf`,[up]:`leaf`,[X]:`metal`,[l1]:`metal`}},f1={classroom:-7.9,hall:-2.7,workshop:2.5,computers:7.7},p1=-7.3,m1=-4.7,h1=.35,g1=.64,_1=4.5,e0={z:-8.13,w:1.09,h:2.15};function t0(e,t,n,r,i=0){e.at(t,.1,n,t*37,e=>{e.of(`wood`).tube([[0,0,0],[.06,+r,.04],[-.05,2.1*r,0],[.08,3.3*r,0]],.3*r,K,16);for(let[t,n,i]of[[1.35,3.1,.5],[-1.4,3,.35],[.3,3.2,-1.3],[-.3,3.05,1.3]])e.tube([[0,1.5*r,0],[t*.45*r,2.3*r,i*.45*r],[t*r,n*r,i*r]],.13*r,K);for(let t=0;t<6;t++)e.tube([[0,.55*r,0],[Math.cos(t*1.05)*.38*r,.14,Math.sin(t*1.05)*.38*r],[Math.cos(t*1.05)*.8*r,-.02,Math.sin(t*1.05)*.8*r]],.1*r,K);for(let t=0;t<i;t++){let[n,i]=[t*2.4,(.45+t%5*.1)*r];e.tube([[Math.cos(n)*i,2.9*r,Math.sin(n)*i],[Math.cos(n)*i*1.05,1.6*r,Math.sin(n)*i*1.05],[Math.cos(n)*i,t%3?.8*r:0,Math.sin(n)*i]],.022+t%3*.012,`#7a5a3e`,8)}e.of();for(let[t,n,i,a,o]of[[0,4,0,1.45,lp],[1.5,3.5,.5,1.1,up],[-1.5,3.45,.4,1.15,lp],[.3,3.55,-1.4,1.1,lp],[-.3,3.4,1.4,1.05,up],[.8,4.4,-.6,.9,up]])e.bush(a*r,t*r,n*r,i*r,o,230,void 0,.78)})}function n0(e,t,n,r,i,a=.045){let o=[];for(let e=0;e<=14;e++)o.push([Math.cos(e/14*Math.PI)*r,i+Math.sin(e/14*Math.PI)*r]);for(let e=0;e<=14;e++)o.push([-Math.cos(e/14*Math.PI)*r,-i-Math.sin(e/14*Math.PI)*r]);o.forEach(([r,i],s)=>{let[c,l]=o[(s+1)%o.length],u=Math.hypot(c-r,l-i);e.at(t+(r+c)/2,.15,n+(i+l)/2,H.radToDeg(Math.atan2(c-r,l-i)),e=>e.of(`paint`).box(a,.012,u+.03,0,0,0,Z))})}function r0(e){e.box(21.2,h1,5.5,-.1,0,-7.35,dp).box(21,2.9,.16,-.1,h1,-9.95,g_);for(let t of[-10.55,10.35])e.box(.16,2.9,5.2,t,h1,p1,g_).box(.18,.5,5.22,t,h1,p1,__);let[t,n]=[e0.z+e0.w/2,e0.z-e0.w/2];for(let r of[-5.3,-.1,5.1]){e.box(.07,2.9,n+9.9,r,h1,(n-9.9)/2,Z).box(.07,2.9,m1-t,r,h1,(m1+t)/2,Z).box(.07,2.9-e0.h,e0.w,r,h1+e0.h,e0.z,Z),e.box(.4,.1,e0.w+.2,r,h1+e0.h-.02,e0.z,G).box(.34,.03,e0.w,r,h1,e0.z,K);for(let i of[t+.04,n-.04])e.box(.38,e0.h-.02,.09,r,h1,i,G)}e.box(21,.1,5.3,-.1,3.25,-7.32,Z);let r=(t,n,r,i,a,o)=>{e.roof(t,i,6.1,n,r,p1,a).of(`paint`).box(t,.16,.06,n,r-.1,-4.279999999999999,Z).box(t,.16,.06,n,r-.1,-10.32,Z);for(let a=0;a<Math.round(t/.42);a++)e.of(`stone`).rod([n-t/2+a*.42,r+i-.02,p1],[n-t/2+.38+a*.42,r+i,p1],.11,o,.125,12);e.of()};r(16.1,-2.95,3.34,1.45,n1,`#8f4830`),r(6,7.75,3.62,1.6,r1,`#8a322e`),e.box(5.5,.4,5.3,7.7,3.3,p1,g_);for(let t of[-10.65,10.45])for(let n of[-8.6,-6.4])e.window(1,1.2,t,1.35,n,`side`).of(`paint`).box(.2,.07,1.2,t,1.24,n,Z).box(.2,.07,1.2,t,2.56,n,Z).of();for(let t=0;t<8;t++)e.window(1.1,1,-9.2+t*2.6,1.5,-10.05)}function i0(e){let[t,n,r]=[8.75,3.5,11.6];e.box(3.7,.3,r+.3,t,0,n,dp).box(3.3,7.1,r,t,.3,n,e1).box(3.32,.5,r+.02,t,.3,n,__);for(let[i,a]of[.3,2.65,5].entries()){for(let i of[-1,1])e.at(t+i*1.95,a+2.2,n,i*90,e=>{e.of(`paint`).tilted(r+.2,.07,.85,0,0,0,.42,t1);for(let t=0;t<9;t++)e.of(`plaster`).box(.1,.36,.5,-r/2+.1+t*((r-.2)/8),-.24,-.15,e1);e.of()});e.box(3.44,.12,r+.1,t,a+2.26,n,Z);for(let i=0;i<8;i++){let o=n-r/2+.75+i*1.44;for(let n of[-1,1]){e.window(1.16,1,t+n*1.64,a+.92,o,`side`).of(`paint`).box(.1,.06,1.28,t+n*1.7,a+.86,o,Z);for(let r of[-.29,0,.29])e.box(.05,1,.035,t+n*1.72,a+.92,o+r,`#5b4a40`);e.box(.05,.035,1.16,t+n*1.72,a+1.55,o,`#5b4a40`).of()}}e.box(1.1,1.5,.05,t,a+.6,n+r/2+.005,`#4a3a34`);for(let o=0;o<5;o++)for(let s=0;s<6;s++)e.of(`plaster`).box(.13,.16,.08,t-.44+o*.22,a+.66+s*.24,n+r/2+.03,i%2?t1:Z).of()}e.at(t,7.45,n,90,e=>e.of(`metal`).roof(r+.9,.95,4.6,0,0,0,`#c8b89a`).of())}function a0(e){e.box(3.1,.25,6.5,-9.05,0,1.2,dp).box(2.8,3,6.2,-9.05,.25,1.2,`#8fc0c4`).box(2.82,.45,6.22,-9.05,.25,1.2,`#4f7f8c`),e.at(-9.05,3.25,1.2,90,e=>{e.of(`metal`).roof(6.8,.85,3.6,0,0,0,`#9aa3a6`);for(let t=0;t<23;t++)for(let n of[-1,1])e.tilted(.04,.03,1.98,-3.3+t*.3,.44,n*.9,n*.44,`#b4bcbe`);e.of()});for(let t=0;t<4;t++){let n=-1.1+t*1.5;e.window(.85,1.1,-7.63,1.3,n,`side`).of(`paint`).box(.08,.07,1.05,-7.58,1.22,n,Z).box(.05,1.1,.04,-7.55,1.3,n,Z).of()}e.box(2.2,2.5,.14,-9.2,.25,4.42,`#d98aa6`);for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.of(`paint`).box(.2,.2,.05,-9.95+t*.5,.75+n*.5,4.49,`#7f4a60`).of();let[t,n]=[-6.45,1.2];e.of(`stone`).box(1.95,.035,5.2,t,.12,n,`#74807d`).of(`paint`);for(let r of[-1,1])e.box(.05,.01,4.9,t+r*.88,.156,n,Z).box(1.8,.01,.05,t,.156,n+r*2.45,Z).box(.62,.012,.9,t,.154,n+r*2,`#b4553c`);e.box(1.76,.01,.05,t,.156,n,Z).of();for(let r of[-1,1])e.at(t,.12,n+r*2.6,r>0?180:0,e=>{e.of(`metal`).rod([0,0,-.1],[0,1.75,-.1],.045,l1).rod([0,1.7,-.1],[0,1.85,.25],.03,l1).of(`paint`).box(.95,.6,.04,0,1.68,.28,Z).box(.32,.03,.015,0,1.95,.305,mp).box(.32,.03,.015,0,1.78,.305,mp),e.of(`metal`).tube(Array.from({length:13},(e,t)=>[Math.cos(t*.5236)*.15,1.78,.46+Math.sin(t*.5236)*.15]),.013,`#e0702c`,28);for(let t=0;t<8;t++)e.of(`fabric`).rod([Math.cos(t*.785)*.145,1.77,.46+Math.sin(t*.785)*.145],[Math.cos(t*.785+.3)*.09,1.52,.46+Math.sin(t*.785+.3)*.09],.006,Y,.006,4);e.of()})}function o0(e){e.at(-6.5,.1,6.3,48,e=>{e.box(2.6,.3,.4,0,0,0,__).of(`wood`).box(2.4,1.6,.1,0,.42,0,J).box(2.56,.1,.16,0,1.98,0,G).box(2.56,.1,.16,0,.34,0,G);for(let t of[-1.24,1.24])e.box(.1,2.05,.16,t,0,0,G);e.of(`paint`);for(let[t,n]of[.62,.78,.6].entries()){e.box(n,.09,.02,-1.06+n/2,1.56-t*.42,.055,Z);for(let n=0;n<3;n++)(n||t!==1)&&e.box(.24,.32,.03,.2+n*.32,1.44-t*.42,.055,`#e9e2d0`).box(.05,.2,.012,.2+n*.32+(n-1)*.03,1.5-t*.42,.074,J)}e.of()})}function s0(e){e.at(1.9,.1,-2.75,0,e=>{for(let[t,n]of[`#f2f4f3`,`#5fb7d4`].entries())e.of(`plaster`).box(2.5,.2-t*.12,.16+t*.05,0,t*.2,.85,n).box(.16+t*.05,.2-t*.12,1.3,-1.2,t*.2,.2,n).box(.16+t*.05,.2-t*.12,1.3,1.2,t*.2,.2,n);e.of(`stone`);for(let t=0;t<26;t++){let n=t/25*Math.PI;e.pillow(.44+e.random()*.2,.36,.55,Math.cos(n)*.52,.2+Math.sin(n)*1.35,-.2+e.random()*.14,t%2?`#4a4744`:`#5a5651`,0,.75)}e.box(.9,1.2,.16,0,.1,-.4,`#35322f`).pillow(.6,.4,.5,0,.18,-.1,`#5a5651`,0,.75),e.of(`plaster`).turned([[0,0],[.13,0],[.1,.25],[.075,.42],[.09,.52],[.03,.6]],0,.36,-.06,`#f7f6f0`,18).globe(.055,0,1,-.06,`#e9c9a6`).turned([[.13,0],[.105,.3],[.085,.55],[.07,.66],[0,.71]],0,.38,-.09,`#6fb6dc`,18).of();for(let[t,n]of[[-.85,hp],[.85,q],[-.45,`#f0e3c4`],[.45,hp]])e.bush(.2,t,.16,.45,lp,60,n);e.of(`leaf`).fronds(9,.95,.09,-.85,.1,-.25,lp).fronds(9,.95,.09,.85,.1,-.25,up).of()})}var c0=[[-.95,`#2f5f9a`,Y,4.3],[0,s1,q,5],[.95,`#2f7a4c`,Y,4.3]],l0=[-2.7,.1,.75];function u0(e){e.at(...l0,0,e=>{e.of(`paint`).box(2.9,.16,1.1,0,0,0,`#a82f2a`).box(2.5,.2,.8,0,.16,0,`#c43a33`).box(1.1,.5,.5,0,.36,0,`#c43a33`).box(1.16,.06,.56,0,.86,0,Z);for(let[t,,,n]of c0)e.of(`metal`).rod([t,.3,0],[t,n,0],.04,`#dfe3e4`,.028,12).globe(.07,t,n+.04,0,q).rod([t+.05,.7,.03],[t+.03,n-.05,.03],.006,Y,.006,4);e.of()})}function d0(e){let t=10.6;for(let[n,r]of[[14.6,-3.35],[3.2,8.95]]){e.of(`stone`).box(n,1.05,.3,r,0,t,`#8f8a80`);for(let t=0;t<n*13;t++)e.pillow(.3+e.random()*.16,.2+e.random()*.1,.1,r-n/2+.2+e.random()*(n-.4),.14+e.random()*.78,10.74,[`#6f6b64`,`#a49c8d`,`#857a69`,`#5f5d59`][t%4],0,.7);e.of(`tiles`).tilted(n+.1,.05,.34,r,1.12,10.73,.4,n1).tilted(n+.1,.05,.34,r,1.12,10.469999999999999,-.4,n1).of()}for(let t of[-10.75,10.75])e.box(.2,.95,21.3,t,0,0,Z).box(.28,.08,21.3,t,.95,0,__);e.box(21.5,.95,.2,0,0,-10.75,Z).box(21.5,.08,.28,0,.95,-10.75,__);for(let n of[4.1,6.95]){e.of(`stone`).box(.6,1.95,.6,n,0,t,`#8f8a80`).box(.74,.12,.74,n,1.95,t,dp);for(let t=0;t<16;t++)e.pillow(.26,.2,.08,n-.17+t%2*.34,.2+Math.floor(t/2)*.225,10.91,[`#6f6b64`,`#a49c8d`,`#857a69`][t%3],0,.7);e.of(`metal`).rod([n,2.05,t],[n,3.05,t],.04,J).of()}let n=e=>Array.from({length:9},(n,r)=>[4.1+r*.356,e+Math.sin(r/8*Math.PI)*.34,t]);e.of(`metal`).tube(n(3),.035,J,30).tube(n(2.4),.03,J,30).of(`paint`);for(let t=1;t<60;t++)e.box(.052,.46,.05,4.1+t/60*2.85,2.46+Math.sin(t/60*Math.PI)*.34,10.61,s1);e.of(`metal`).tube(n(2.94).map(([e,t])=>[e,t,10.65]),.014,q,30).tube(n(2.5).map(([e,t])=>[e,t,10.65]),.014,q,30);for(let[t,n]of[[4.42,80],[6.63,100]])e.at(t,.14,10.5,n,e=>{e.of(`metal`).box(1.1,.05,.05,.55,.06,0,pp).box(1.1,.05,.05,.55,.8,0,pp).box(1.1,.7,.025,.55,.08,0,`#35506e`).box(.05,1.5,.05,.02,0,0,pp).box(.05,1.72,.05,1.08,0,0,pp);for(let t=1;t<8;t++)e.rod([.02+t*.133,.8,0],[.02+t*.133,1.45+t*.03,0],.014,pp).globe(.026,.02+t*.133,1.47+t*.03,0,q);e.of()})}function f0(e,t){let[n,r]={classroom:[-10.7,-5.3],hall:[-5.3,-.1],workshop:[-.1,5.1],computers:[5.1,10.5]}[t],[i,a]=[r-n+.06,(n+r)/2],o=f1.hall;e.box(i,.3,1.5,a,0,.75,dp).of(`gloss`).box(i,.04,1.42,a,.3,.74,o1).of();let s=(t,n)=>e.box(n-t+.08,2.9,.16,(t+n)/2,h1,0,g_).box(n-t+.08,.6,.18,(t+n)/2,h1,.01,__).box(n-t,2.8,.03,(t+n)/2,h1,-.1,Z);if(t===`hall`){let t=1.5;s(n,o-t/2),s(o+t/2,r),e.box(t,.54,.16,o,2.71,0,g_).box(1.76,.12,.26,o,2.69,0,G);for(let t of[-1,1])e.box(.12,2.36,.26,o+t*.8,h1,0,G);g0(e,o)}else{s(n,r);for(let n of[-1.25,1.25]){let r=f1[t]+n;e.window(1.3,1.15,r,1.35,.06).box(1.5,.08,.22,r,1.26,.1,Z).box(1.5,.08,.16,r,2.5,.1,Z).box(1.4,1.2,.03,r,1.32,-.13,`#a9c4d4`);for(let t=0;t<7;t++)e.of(`metal`).rod([r-.57+t*.19,1.35,.15],[r-.57+t*.19,2.5,.15],.012,J);for(let t of[-1,1]){e.of(`paint`).box(.36,1.2,.05,r+t*.86,1.32,.11,`#3f7f78`);for(let n=0;n<9;n++)e.tilted(.3,.012,.06,r+t*.86,1.4+n*.13,.15,.7,`#4f938b`)}e.of()}for(let[n,r]of[[-1.2,hp],[1.45,t===`workshop`?q:`#f0e3c4`]])nm(e,f1[t]+n,.33,1.02,.5,r)}for(let t=0;t<9;t++){let i=-10.4+t*2.6;i<n||i>=r||Math.abs(i-o)<1.2||e.box(.24,2.3,.24,i,.3,1.4,g_).box(.3,.5,.3,i,.3,1.4,__).box(.32,.1,.32,i,2.5,1.4,Z)}for(let[i,a]of t===`hall`?[[n,o-1.75],[o+1.75,r]]:t===`workshop`?[[n,1.45],[3.2,r]]:[[n,r]])e.box(a-i,.42,.13,(i+a)/2,.3,1.4,g_).of(`gloss`).box(a-i,.06,.24,(i+a)/2,.72,1.4,o1).of();e.box(i,.14,.14,a,2.6,1.4,K).tilted(i,.09,2.1,a,2.93,.86,.29,n1);for(let t=0;t<7;t++)e.tilted(.06,.08,1.95,n+.38+t*.74,2.85,.82,.29,K);t===`classroom`&&e.of(`wood`).box(1.5,.06,.34,a,.72,.36,G).box(.07,.4,.3,a-.62,.33,.36,K).box(.07,.4,.3,a+.62,.33,.36,K).of()}var p0=[...[`hall`,`classroom`,`workshop`,`computers`].map(e=>({at:[0,0,m1],room:e,build:t=>f0(t,e)})),...[-1,1].map(e=>({at:[f1.hall+e*1.5/2,h1,.03],swing:e<0?100:-100,door:{on:0},build(t){t.box(.74,2.32,.07,-e*.375,0,0,`#7a4326`);for(let[n,r]of[[.12,.6],[.84,.5]])t.box(.54,r,.1,-e*.375,n,0,`#8d5230`).box(.42,r-.12,.125,-e*.375,n+.06,0,`#9a5d38`);t.window(.44,.7,-e*.375,1.46,0).box(.04,.7,.13,-e*.375,1.46,0,`#7a4326`).box(.46,.04,.13,-e*.375,1.79,0,`#7a4326`),t.of(`metal`).rod([-e*.66,.95,.09],[-e*.66,1.3,.09],.02,q).rod([-e*.66,.95,-.09],[-e*.66,1.3,-.09],.02,q).of()}})),{at:[0,0,0],build:function(e){i0(e),a0(e),t0(e,3.45,2.2,.98,16),t0(e,3.5,5.6,.9),t0(e,3.4,8.6,.82,8),t0(e,-9.2,-3.1,.62);for(let t of[2.2,8.6])e.of(`stone`).cylinder(.72,.76,.32,3.45,.12,t,dp,24).of(`gloss`).cylinder(.78,.78,.07,3.45,.42,t,o1,24).of();o0(e),s0(e),u0(e),e.box(3.9,1.7,1.9,-8.5,.1,9.2,g_).box(3.92,.3,1.92,-8.5,.1,9.2,__).roof(4.5,.75,2.7,-8.5,1.8,9.2,n1),e.of(`wood`).box(1.5,.09,.4,-9,.95,8.1,G).of(`paint`).box(1.4,.62,.06,-9,1.04,8.24,`#3d2a22`).box(.62,1.35,.06,-7.35,.1,8.23,fp).of();for(let[t,n]of[[-9.4,q],[-9.1,mp],[-8.8,lp]])e.of(`gloss`).turned([[0,0],[.07,0],[.075,.13],[.04,.17]],t,1.04,8.06,n,14).of()}}],m0=`CHRIST KING COLLEGE`,h0=[{text:m0,at:[5.525,2.86,10.66],size:[2.6,.62],colour:`#f7ecc9`,arch:.3},{text:m0,at:[f1.hall,3.19,2.972],size:[2.02,.22],colour:`#f7ecc9`,on:0}];function g0(e,t){e.at(t,0,0,0,e=>{e.box(3.7,.32,1.5,0,0,2.1,dp).of(`gloss`).box(3.6,.04,2.8,0,.32,1.45,o1);for(let t=0;t<3;t++)e.box(3.2+t*.3,.12,.34,0,.22-t*.1,3+t*.3,t%2?`#a33a30`:`#8c3028`);e.of();for(let t of[-1.6,-.86,.86,1.6])for(let n of[1.6,2.6])e.box(.22,2.35,.22,t,.34,n,`#f8f3e6`).box(.3,.2,.3,t,.34,n,__).box(.3,.1,.3,t,2.6,n,Z);e.box(3.7,.26,.24,0,2.7,2.6,`#f8f3e6`).box(.24,.26,2.5,-1.73,2.7,1.4,`#f8f3e6`).box(.24,.26,2.5,1.73,2.7,1.4,`#f8f3e6`);for(let t of[-1,1]){for(let n=0;n<4;n++)e.box(.03,.75,.04,t*(.98+n*.17),.36,2.6,`#f8f3e6`);e.box(.56,.06,.08,t*1.23,1.1,2.6,o1)}e.at(0,2.94,1.32,90,e=>e.roof(3.1,1.15,4.3,0,0,0,n1)),e.at(0,2.95,2.8,90,e=>e.of(`paint`).roof(.2,1.12,4.16,0,0,0,`#f8f3e6`).of());for(let t of[-1,1])e.of(`paint`).rod([t*2.12,2.98,2.92],[0,4.13,2.92],.055,`#f8f3e6`,.055,4).of();e.box(2.3,.34,.08,0,3.02,2.9,`#f8f3e6`).box(2.1,.24,.03,0,3.07,2.95,s1).of(`metal`).cylinder(.17,.17,.05,0,3.55,2.9,q,24).of(),e.of(`metal`).rod([0,2.95,1.6],[0,2.6,1.6],.012,J).turned([[.02,.16],[.13,.02],[.12,0],[.02,.14]],0,2.42,1.6,J,18).of(),e.window(.09,.09,0,2.38,1.6);for(let t of[-1,1])nm(e,t*2.15,.1,3.1,.62,t>0?hp:q)})}var _0=1.85,ev=(e,t,n)=>({rooms:[n[0],t[0]],names:[t[1],n[1]],gap:{at:[e,1.4,e0.z],size:[.6,2.1,e0.w]},path:[[e+1.4,_0,-7.6,80,-75],[e,_0,e0.z,90,-90],[e-1.4,_0,-7.6,75,-80]]}),tv=[ev(-5.3,[`classroom`,`To my classroom`],[`hall`,`To the entrance`]),ev(-.1,[`hall`,`To the entrance`],[`workshop`,`To the workshop`]),ev(5.1,[`workshop`,`To the workshop`],[`computers`,`To the computer room`])];function nv(e,t,n,r,i){e.of(`plaster`).box(8,_1,.1,0,0,-4,t).of(`paint`).box(7.9,1.45,.02,0,.06,-3.94,n).box(7.9,.06,.05,0,1.5,-3.93,r).box(7.9,.2,.05,0,0,-3.92,r).box(7.9,.1,.1,0,4.4,-3.92,r);for(let[a,o]of[[`left`,-1],[`right`,1]]){let s=i.includes(a)?[[1.85,-3.075],[4.45,1.775]]:[[8,0]];for(let[i,a]of s)e.of(`plaster`).box(.1,_1,i,o*3.98,0,a,t).of(`paint`).box(.02,1.45,i-.1,o*3.92,.06,a,n).box(.05,.06,i-.1,o*3.91,1.5,a,r).box(.05,.2,i-.1,o*3.9,0,a,r);i.includes(a)&&e.of(`plaster`).box(.1,1.1400000000000001,1.7,o*3.98,3.36,-1.3,t),e.of(`paint`).box(.1,.1,7.9,o*3.9,4.4,0,r)}e.of(`gloss`).box(.16,.22,.03,3.4,2.1,-3.93,`#fbf8ef`).box(.05,.09,.03,3.4,2.16,-3.91,`#e6dfce`).of()}var rv=(e,t,n,r=8)=>{let i=8/r;for(let a=0;a<r;a++)for(let o=0;o<r;o++)e.of(`gloss`).box(i-.015,.06,i-.015,-4+i*(a+.5),0,-4+i*(o+.5),(a+o)%2?t:n);e.of(`stone`).box(8,.045,8,0,0,0,`#a89a82`).of()};function iv(e,t,n=1.9,r=1.4,i=1.45){e.window(r,i,t,n,-3.95).of(`paint`).box(r+.2,.08,.2,t,n-.08,-3.86,Z).box(r+.2,.09,.12,t,n+i,-3.89,Z);for(let a of[-1,1])e.box(.09,i,.12,t+a*(r/2+.04),n,-3.89,Z);for(let a=1;a<6;a++)e.of(`metal`).rod([t-r/2+r*a/6,n,-3.87],[t-r/2+r*a/6,n+i,-3.87],.014,J);e.of(`metal`).rod([t-r/2,n+i/2,-3.87],[t+r/2,n+i/2,-3.87],.012,J).of()}function av({part:e,every:t},n=0,r=.4){e([n,0,r],e=>e.of(`metal`).rod([0,4.05,0],[0,4.5,0],.025,Z).turned([[0,0],[.16,.02],[.19,.09],[.14,.17],[0,.18]],0,3.94,0,Z,24).of());let i=e([n,4,r],e=>{for(let t=0;t<3;t++)e.at(0,0,0,t*120,e=>e.of(`metal`).box(.36,.015,.07,.3,0,0,l1).of(`paint`).box(1.05,.014,.2,.92,.004,0,Z));e.of()});t(e=>i.rotation.y=-e*3.4)}var ov=(e,t,n)=>{e.of(`wood`).rod([t,n,-3.95],[t,n,-3.86],.36,K,.36,32).of(`paint`).rod([t,n,-3.86],[t,n,-3.85],.31,Y,.31,32);for(let r=0;r<12;r++)e.box(.022,.05,.01,t+Math.sin(r*.5236)*.265,n-.025+Math.cos(r*.5236)*.265,-3.845,J);e.of(`metal`).rod([t,n,-3.84],[t-.13,n+.09,-3.84],.013,J).rod([t,n,-3.835],[t+.18,n+.12,-3.835],.009,J).of()},sv=(e,t,n,r=0)=>e.at(t,.06,n,r,e=>{e.of(`wood`).tilted(1.7,.055,.72,0,1.08,0,.12,G).box(1.7,.05,.16,0,1.105,-.42,G).box(1.55,.04,.5,0,.78,-.05,K).box(1.55,.3,.03,0,.72,-.44,K);for(let t of[-1,1])e.box(.06,1.06,.08,t*.76,0,-.4,K).box(.06,.98,.08,t*.76,0,.28,K).box(.06,.07,1.4,t*.76,.1,.25,K).box(.06,.62,.08,t*.76,0,.9,K);e.box(1.7,.05,.36,0,.62,.86,G);for(let t of[-1,1])e.of(`gloss`).cylinder(.045,.045,.012,t*.5,1.152,-.42,J,14).of(`wood`);e.of()}),cv=(e,t,n,r,i,a,o,s)=>e.at(t,n,r,o,e=>e.of(`paint`).box(i,.012,a,0,0,0,s).box(i-.02,.04,a-.02,.005,.012,0,Y).box(i,.012,a,0,.05,0,s).of()),lv=(e,t,n,r)=>{e.of(`metal`).rod([0,0,-.05],[0,0,.05],t,r,t,40).rod([0,0,-.07],[0,0,.09],t*.24,q,t*.24,20);for(let i=0;i<n;i++){let a=i/n*Math.PI*2;e.rod([Math.cos(a)*t*.98,Math.sin(a)*t*.98,0],[Math.cos(a)*(t+.085),Math.sin(a)*(t+.085),0],.05,r,.034,4)}for(let n=0;n<5;n++)e.rod([Math.cos(n*1.2566)*t*.6,Math.sin(n*1.2566)*t*.6,.045],[Math.cos(n*1.2566)*t*.6,Math.sin(n*1.2566)*t*.6,.056],t*.17,J,t*.17,16);e.of()},uv=(e,t,n,r=0)=>e.at(t,1.18,n,r,e=>{e.of(`gloss`).box(.86,.54,.05,0,.2,-.12,`#22262c`).box(.78,.46,.012,0,.245,-.09,`#101722`).of(`metal`).box(.08,.22,.05,0,0,-.16,`#3b4149`).box(.34,.02,.2,0,0,-.14,`#3b4149`),e.of(`paint`).box(.62,.025,.2,-.02,0,.2,`#2f343b`);for(let t=0;t<4;t++)for(let n=0;n<11;n++)e.box(.04,.012,.03,-.29+n*.054,.025,.13+t*.043,`#59616b`);e.of(`gloss`).pillow(.07,.04,.12,.42,.02,.2,`#2f343b`,0,.9).of()}),dv=(e,t,n,r)=>{e.of(`metal`);for(let r=0;r<4;r++)e.at(t,.06,n,45+r*90,e=>e.rod([0,0,.27],[0,.66,.18],.022,l1));e.of(`fabric`).cylinder(.25,.25,.07,t,.7,n,r,26).of()},fv=(e={})=>new o({vertexColors:!0,...e}),pv=e=>(e.children.forEach(e=>e.castShadow=e.receiveShadow=!1),e),mv=e=>({id:e,at:[f1[e],h1,p1],scale:g1}),hv={wall:`#ffffff`,finish:d1,ways:tv,entry:{gate:{at:[6.6,3.4,18.4],look:[5.3,1.9,6],over:[-22,26]},in:[[5.45,2.1,12.4,4],[5.45,2,6.5,4],[5.3,1.95,1.6,12],[4.1,1.9,-.55,50],[1.6,1.9,-1,66],[-.9,2,-.95,42],[-2.5,2.1,-2.1,6],[-2.7,1.95,-4.3,0],[-2.7,_0,-5.7,0]],out:[[-2.4,_0,-6.4,100],[-2.7,_0,-5.6,178],[-2.7,2,-3.4,180],[-2.4,2.1,-1.1,205],[-.2,2.5,1.6,215],[-1.6,5,9,330]],front:-4.95,door:[-2.7,2.6,-1.7],view:{target:[1.1,.6,.4],size:[25.5,18],from:[-.36,.62,1],room:[4.2,2.6]}},yard:{flags:{at:[l0[0],2.4,l0[2]],size:[3.4,5.2,1.2],alive:function({part:e,every:t,sound:n}){let r=c0.map(([t,n,r,i])=>{let a=Array.from({length:7},(t,i)=>e([0,0,0],e=>e.of(`fabric`).box(.17,.66,.012,.08,0,0,n).box(.17,.07,.016,.08,0,0,r).box(.17,.07,.016,.08,.59,0,r).box(i===6?.06:.001,.66,.016,.135,0,0,r).of()));return{x:t,high:i-.78,pieces:a,up:1}}),i=e=>r.forEach((t,n)=>{let[r,i]=[t.x+.04,0];t.pieces.forEach((a,o)=>{let s=Math.sin(e*2.6-o*.85+n*1.3)*(.12+o*.075);a.position.set(r,-1.4+(t.high-.9)*t.up-o*.012,i),a.rotation.y=s,r+=Math.cos(s)*.158,i-=Math.sin(s)*.158})});return i(.6),t(i),{press(){return n.ping(),e=>(r.forEach((t,n)=>t.up=e===1/0?1:1-H.smoothstep(e,0,1.4)+H.smoothstep(e,1.8+n*.5,4.6+n*.5)),e<5.8)},say:()=>`Raise them again`}}}},rooms:[{...mv(`hall`),shell(e){nv(e,`#f6e7c8`,`#d98d57`,s1,[`left`,`right`]),rv(e,`#eadfc8`,`#8c3a3c`),e.of(`wood`).box(2.7,.75,.62,-1.55,.06,-3.58,G).box(2.8,.07,.7,-1.55,.81,-3.56,K).box(2.7,2,.05,-1.55,.88,-3.88,`#7f2c3c`).box(2.8,.09,.7,-1.55,2.88,-3.56,K);for(let t of[-2.87,-1.55,-.23])e.box(.07,2,.07,t,.88,-3.28,G);for(let t of[-2.2,-.9])for(let n of[.18])e.box(1.18,.5,.03,t,n,-3.26,`#a8703f`).of(`metal`).globe(.03,t+.45,.45,-3.22,q).of(`wood`);e.box(2.62,.05,.5,-1.55,1.86,-3.6,G);for(let[t,n]of[-2.6,-2.05,-1.55,-1,-.5].entries())for(let r of[.88,1.91]){let i=.62+(t*7+(r>1?3:0))%4*.13,a=(t+ +(r>1))%3?q:X;e.of(`wood`).cylinder(.13*i,.16*i,.13*i,n,r,-3.6,J,20).of(`metal`).turned([[.1,0],[.05,.05],[.028,.2],[.06,.28],[.15,.42],[.2,.72],[.19,.72],[.13,.42],[0,.32]].map(([e,t])=>[e*i,t*i]),n,r+.13*i,-3.6,a,26);for(let t of[-1,1])e.tube([[n+t*.17*i,r+.76*i,-3.6],[n+t*.31*i,r+.72*i,-3.6],[n+t*.27*i,r+.56*i,-3.6],[n+t*.13*i,r+.52*i,-3.6]],.016*i,a)}e.of(),ov(e,.45,3.4),e.of(`wood`).box(.5,.07,2.4,-3.45,.72,2,G);for(let t of[1,3])e.box(.44,.68,.08,-3.45,.06,t,K);e.box(.06,.12,2.4,-3.72,1.15,2,G).of(),nm(e,3.4,.06,2.9,1.05),e.of(`fabric`).box(1.9,.03,.8,0,.06,2.7,`#6b4630`).box(1.7,.036,.6,0,.06,2.7,`#a8855a`).of();for(let t=0;t<3;t++){e.of(`wood`).box(.86,.62,.05,-2.6+t*1.02,3.12,-3.92,K).of(`paint`).box(.74,.5,.02,-2.6+t*1.02,3.18,-3.89,`#dcd3bd`).box(.66,.2,.01,-2.6+t*1.02,3.42,-3.875,`#a9c4cc`).box(.66,.12,.01,-2.6+t*1.02,3.2,-3.875,`#9a8a62`);for(let n=0;n<7;n++)e.box(.055,.13,.01,-2.86+t*1.02+n*.087,3.2800000000000002,-3.87,Z).globe(.022,-2.86+t*1.02+n*.087,3.44,-3.87,`#8a5b3e`);e.of()}},alive:e=>av(e),things:{notices:{at:[2.15,1.6,-3.9],build(e){e.of(`wood`).box(2.2,1.5,.06,0,0,0,K).of(`fabric`).box(2.04,1.34,.03,0,.08,.03,`#3f6b52`).of(`paint`),[[-.72,.72,.46,.58,Y,-2],[-.14,.62,.5,.66,`#f2dd9a`,1],[.46,.76,.42,.5,`#cfe3ea`,2],[.82,.24,.32,.42,Y,-3],[-.62,.18,.56,.38,`#f0c3c9`,2],[.24,.16,.62,.4,Y,-1]].forEach(([t,n,r,i,a,o],s)=>{e.box(r,i,.008,t,n,.066+s*.001,a).of(`gloss`).globe(.03,t+o*.01,n+i-.05,.085,[mp,fp,q][s%3]).of(`paint`).box(r*.7,.03,.004,t,n+i-.15,.074+s*.001,s1);for(let a=0;a<Math.floor((i-.2)/.06);a++)e.box(r*(a%3==2?.5:.78),.012,.004,t-(a%3==2?r*.14:0),n+i-.22-a*.055,.074+s*.001,`#8a877e`)}),e.of()}},bell:{at:[2.95,.06,.55],build(e){for(let t of[-.55,.55])e.of(`wood`).box(.13,2.5,.13,t,0,0,K).box(.16,.12,.9,t,0,0,K).tilted(.08,.75,.08,t,.36,.24,-.62,G).tilted(.08,.75,.08,t,.36,-.24,.62,G);e.box(1.4,.15,.17,0,2.5,0,G).of(`metal`).box(.18,.1,.22,0,2.42,0,J).of()},swing:{at:[0,2.44,0],build(e){e.cylinder(.035,.035,.22,0,-.22,0,J,12).turned([[.44,0],[.46,.03],[.36,.16],[.29,.4],[.27,.55],[.17,.66],[0,.69]],0,-.88,0,`#c08a2e`,36).turned([[.375,0],[.38,.02],[.35,.05]],0,-.72,0,`#e3b04a`,36).globe(.09,0,-.9,0,J).rod([0,-.9,0],[.02,-1.55,.02],.016,`#e9dcc0`).globe(.045,.02,-1.56,.02,mp)}}},bat:{at:[-3.45,.06,.1],turn:70,look:40,build(e){e.at(0,0,0,0,e=>{e.of(`wood`).tilted(.3,1.12,.09,0,.6,0,-.17,`#e0c48f`).tilted(.05,1.05,.05,0,.62,-.055,-.17,`#d2b27a`).of(`fabric`).rod([0,1.13,-.09],[0,1.68,-.185],.036,`#2f5f9a`,.034,14);for(let t=0;t<9;t++)e.rod([0,1.18+t*.055,-.098-t*.0095],[0,1.195+t*.055,-.1-t*.0095],.041,`#264d7d`,.041,14);e.of(`paint`).tilted(.2,.26,.004,0,.82,.015,-.17,mp);for(let t of[.36,.5,.64])e.of(`wood`).rod([t,0,-.1],[t,1.42,-.16],.03,`#d9b67c`,.026,14);e.rod([.36,1.44,-.16],[.49,1.44,-.16],.018,G).rod([.51,1.44,-.16],[.64,1.44,-.16],.018,G),e.of(`gloss`).globe(.1,-.32,.1,.22,`#a32a26`).of(`fabric`).tube(Array.from({length:13},(e,t)=>[-.32+Math.cos(t*.5236)*.101,.1+Math.sin(t*.5236)*.101,.22]),.006,Y,30).of()})}}}},{...mv(`classroom`),shell(e){nv(e,`#f3ecd8`,`#8fb3a6`,`#4f7f74`,[`right`]),rv(e,`#9c4a3a`,`#a4513f`,4);for(let t of[-3,3.02])t<0&&iv(e,t,1.9,1.15);e.of(`wood`).box(1.7,.07,.86,2.45,1.16,-2.75,G).box(1.55,.6,.05,2.45,.56,-2.4,K);for(let t of[1.7,3.2])for(let n of[-3.08,-2.42])e.box(.09,1.1,.09,t,.06,n,K);[`#b8322a`,`#4f7472`,`#d9a441`,`#3a5a80`,`#7a2238`].forEach((t,n)=>cv(e,2.95+n%2*.03,1.23+n*.062,-2.85,.4,.52,n*4-8,t)),um(e,1.92,1.23,-2.6,Y,null);for(let t=0;t<4;t++)e.of(`wood`).rod([1.92+(t-1.5)*.03,1.25,-2.6],[1.9+(t-1.5)*.07,1.6,-2.62],.012,[mp,q,pp,fp][t]).of();for(let[t,n]of[[-2.35,0],[-2.35,2.3],[.1,0],[2.5,2.3]])sv(e,t,n);cv(e,-2.7,1.2,0,.36,.48,6,`#3a5a80`),cv(e,.4,1.2,0,.36,.48,-5,`#4f7472`),cv(e,-2,1.2,2.3,.36,.48,4,s1),cv(e,2.7,1.2,2.32,.36,.48,-8,`#d9a441`),ov(e,2.9,3.75);for(let t=0;t<12;t++)e.of(`paint`).box(.26,.3,.01,-2.05+t*.33,3.86,-3.93,[`#f2dd9a`,`#cfe3ea`,`#f0c3c9`,`#d5e4c3`][t%4]).box(.13,.03,.006,-2.05+t*.33,3.9+t%3*.07,-3.92,pp).box(.03,.17,.006,-2.09+t*.33+t%4*.025,3.92,-3.92,pp).of();e.of(`paint`).box(.02,1.25,1.7,-3.9,2.1,.6,Y).of(`wood`).rod([-3.88,3.36,-.3],[-3.88,3.36,1.5],.03,K).rod([-3.88,2.08,-.3],[-3.88,2.08,1.5],.03,K).of(`paint`),e.box(.01,1.1,1.55,-3.885,2.18,.6,`#9fcfe0`).pillow(.02,.62,.36,-3.88,2.7,.62,`#9dc27a`,0,.95).pillow(.024,.26,.2,-3.876,2.58,.62,`#d9b86a`,0,.95).of(),e.of(`wood`).box(.5,.06,1.7,-3.66,.62,3.05,G).box(.5,.06,1.7,-3.66,1.16,3.05,G).box(.5,1.2,.06,-3.66,.06,2.2,G).box(.5,1.2,.06,-3.66,.06,3.9,G).of();for(let t=0;t<9;t++)e.of(`paint`).box(.34,.3+t%3*.05,.1,-3.64,.68,2.36+t*.13,[`#3a5a80`,`#b8322a`,`#4f7472`,`#d9a441`][t%4]).of()},alive:e=>av(e,0,.8),sun:[{at:[-3,1.9,-3.82],size:[1.15,1.45],reach:[1.7,-2.2,3.4]}],things:{board:{at:[-.2,1.75,-3.9],build(e){e.of(`wood`).box(3.9,1.95,.07,0,0,0,G).of(`paint`).box(3.7,1.75,.03,0,.1,.035,`#2c473e`).of(`wood`).box(3.8,.06,.2,0,-.05,.1,G).of(),e.of(`fabric`).box(.32,.1,.12,1.45,.01,.12,`#c9bda4`).of(`paint`);for(let[t,n]of[[-1.2,c1],[-.95,`#f2dd9a`],[-.74,`#f0c3c9`]])e.rod([t,.03,.12],[t+.14,.03,.13],.018,n,.018,10);for(let t=0;t<4;t++)e.box(.75-t%3*.16,.022,.006,-1.35-t%3*.08,1.62-t*.13,.067,`#8fa89d`);e.of()},sketch(e){let t=(t,n,r,i,a=c1)=>e.box(r,i,.008,t,n,.07,a);t(.1,.4,3.2,.028);for(let[e,n,r]of[[-1.05,.46,.38],[-.38,.34,.78],[.12,.38,.5],[.72,.46,.3]]){t(e-n/2,.4,.024,r),t(e+n/2,.4,.024,r),t(e,.4+r,n+.024,.024);for(let i=0;i<Math.floor(r/.2);i++)for(let r of[-1,1])t(e+r*n*.22,.47+i*.18,.07,.08,`#f2dd9a`)}t(1.4,.4,.024,.85),t(1.52,.4,.024,.85),t(1.46,1.25,.2,.12,`#f2dd9a`);for(let e=0;e<5;e++)t(-1.2+e*.64,.22+e%2*.06,.36,.02,`#8fc3cf`);e.rod([.72,1.5,.066],[.72,1.5,.076],.13,`#f2dd9a`,.13,20);for(let t=0;t<8;t++)e.rod([.72+Math.cos(t*.785)*.18,1.5+Math.sin(t*.785)*.18,.072],[.72+Math.cos(t*.785)*.25,1.5+Math.sin(t*.785)*.25,.072],.01,`#f2dd9a`,.01,4)}},desk:{at:[.1,0,2.3],build(e){sv(e,0,0),e.at(-.35,1.2,0,4,e=>{for(let t of[-1,1])e.of(`paint`).pillow(.34,.05,.46,t*.165,0,0,Y,.12,.35);for(let t=0;t<6;t++)for(let n of[-1,1])e.box(.22,.004,.012,n*.17,.028-(t-2.5)*.007,-.15+t*.055,`#8a94a5`);e.of(`wood`).rod([.2,.05,-.1],[.34,.04,.16],.012,q).of()}),e.of(`metal`).soft(.42,.06,.16,.38,1.18,-.2,`#3f86a0`,.3).of(`paint`).tilted(.3,.012,.03,.4,1.165,.1,.12,`#e08a4f`).tilted(.03,.012,.24,.27,1.165,0,.12,`#e08a4f`).of(),e.of(`fabric`).soft(.56,.68,.32,.42,.72,.86,`#2d5378`,.35).soft(.44,.3,.13,.42,.76,1.06,`#254563`,.35).tube([[.3,1.36,.86],[.36,1.48,.86],[.48,1.48,.86],[.54,1.36,.86]],.022,J).of(`metal`).box(.05,.05,.02,.42,.96,1.13,q).of()}},globe:{at:[2.2,1.23,-2.95],build(e){e.of(`wood`).turned([[0,0],[.17,0],[.18,.03],[.05,.06],[.03,.12]],0,0,0,K,24).of(`metal`).tube(Array.from({length:11},(e,t)=>[Math.sin(.41+t*.314)*.31,.44+Math.cos(.41+t*.314)*.31,0]),.014,q,30).of()},alive({part:e,every:t}){let n=e([0,.44,0],e=>{e.of(`gloss`).globe(.27,0,0,0,`#4f93ad`).of(`paint`);for(let[t,n,r,i,a]of[[.3,.45,.24,.2,`#8aa858`],[1,.05,.2,.28,`#c2a35c`],[1.5,.75,.42,.2,`#8aa858`],[2.25,.2,.17,.17,`#a9b463`],[2.9,-.45,.2,.13,`#c98a4f`],[4.2,.6,.3,.22,`#8aa858`],[4.75,-.3,.2,.3,`#7f9f50`],[0,1.4,.2,.2,Y],[0,-1.45,.26,.26,Y]])e.pillow(r,i,r*.7,Math.cos(t)*Math.cos(n)*.205,Math.sin(n)*.215,Math.sin(t)*Math.cos(n)*.205,a,0,.95);e.of()});n.rotation.z=-.41;let r=0,i=0,a=0;return t(e=>{let t=Math.min(.1,Math.max(0,e-a));a=e,i*=Math.exp(-t*.7),r+=t*(.15+i),n.rotation.y=r}),{press:()=>{i=7},say:()=>`Spin it again`}}}}},{...mv(`workshop`),shell(e){nv(e,`#e7ecea`,`#6f97a8`,`#33566a`,[`left`,`right`]),rv(e,`#8d9290`,`#959a97`,4),e.of(`paint`).box(2.7,.012,.08,2.4,.06,-1.35,`#e8b52c`).box(.08,.012,2.5,1.05,.06,-2.6,`#e8b52c`),iv(e,.35,2.3,1.1,1.2),e.of(`wood`).box(3.1,.14,1.3,-1.3,1.08,1.5,G).box(2.9,.08,1.05,-1.3,.32,1.5,K);for(let t of[-2.7,.1])for(let n of[.98,2.02])e.box(.15,1.05,.15,t,.06,n,K);e.of(`metal`).box(.3,.16,.34,-2.45,1.22,1.75,u1).box(.34,.24,.1,-2.45,1.32,1.92,u1).box(.34,.24,.1,-2.45,1.32,2.12,u1).rod([-2.45,1.38,2.1],[-2.45,1.38,2.36],.03,X).rod([-2.6,1.38,2.34],[-2.3,1.38,2.34],.014,X),e.of(`wood`);for(let t of[1.25,1.6]){e.box(1.35,.035,.035,-.8,1.25,t,`#d9b67c`).box(1,.035,.035,-.8,1.6,t,`#d9b67c`);for(let n=0;n<6;n++)e.rod([-1.45+n*.26,n%2?1.6:1.26,t],[-1.19+n*.26,n%2?1.26:1.6,t],.014,`#cfa669`)}for(let t=0;t<7;t++)e.box(.05,.02,.38,-1.4+t*.2,1.285,1.425,`#e2c48d`);e.soft(.42,.1,.12,-1.75,1.22,1.25,`#8a5430`,.3).of(`metal`).box(.4,.02,.11,-1.75,1.22,1.25,X).of(`wood`);for(let t=0;t<12;t++)e.tube([[0,0,0],[.03,.03,.01],[.05,.01,.03],[.03,0,.05]].map(([e,n,r])=>[-2.1+t%4*.13+e,1.225+n,1.08+t%3*.13+r]),.006,`#e6cf9f`,8);e.of(),dv(e,-.6,2.75,mp),dv(e,-2,2.8,pp);for(let[t,n]of[[-.75,`#2f6fae`],[-.4,`#e8b52c`]])e.of(`paint`).rod([t,3.55,-3.94],[t,3.55,-3.92],.15,n,.15,28).box(.13,.05,.01,t,3.52,-3.915,Y).of();for(let[t,n]of[[1.3,`#e8b52c`],[1.85,Y],[2.4,`#e8b52c`]])e.of(`metal`).rod([3.93,2.7,t],[3.78,2.7,t],.014,J).of(`gloss`).turned([[.24,0],[.2,.02],[.18,.12],[.1,.2],[0,.22]],3.72,2.46,t,n,24).of();e.of(`gloss`).cylinder(.13,.13,.62,3.6,.5,3.1,mp,22).turned([[.13,0],[.09,.08],[.04,.12]],3.6,1.12,3.1,mp,22).of(`metal`).box(.05,.08,.2,3.6,1.24,3.1,J).tube([[3.6,1.26,3.18],[3.6,1.2,3.34],[3.6,.8,3.32]],.018,J).box(.3,.44,.3,3.6,.06,3.1,`#59616b`).of(),e.at(-3.35,.06,2.6,65,e=>{e.of(`wood`).tilted(1.3,.9,.04,0,1.55,0,-.35,`#d9b67c`).of(`paint`).tilted(1.12,.74,.006,0,1.558,.026,-.35,`#2e5f91`).of(`wood`);for(let t of[-1,1])e.rod([t*.5,0,.3],[t*.45,1.5,0],.03,K).rod([t*.5,0,-.4],[t*.45,1.5,-.02],.03,K);e.of(`paint`).tilted(.7,.012,.004,-.05,1.66,-.006,-.35,Y).tilted(.7,.012,.004,-.05,1.46,.067,-.35,Y).tilted(.012,.21,.004,-.4,1.56,.03,-.35,Y).tilted(.012,.21,.004,.3,1.56,.03,-.35,Y).of()})},alive:e=>av(e,0,.8),things:{wheels:{at:[-2.35,0,-3.84],build(e){e.of(`wood`).box(2.6,2,.07,0,1.35,0,`#b98a55`).box(2.7,.07,.12,0,1.3,.02,K).box(2.7,.07,.12,0,3.35,.02,K).of(`metal`);for(let[t,n]of[[-.4,2.35],[.58,2.67],[.22,1.63]])e.rod([t,n,0],[t,n,.1],.06,J,.06,16);for(let t=0;t<4;t++)e.rod([-1.12+t*.13,1.55,.06],[-1.12+t*.13,1.8+t*.04,.06],.02,X).rod([-1.12+t*.13,1.83+t*.04,.045],[-1.12+t*.13,1.83+t*.04,.075],.05,X,.05,6);e.of()},alive:function({part:e,every:t,sound:n}){let r=[[0,0,.52,16,X],[.98,.32,.35,11,`#c98a3a`],[.62,-.72,.3,9,`#7f9aa6`]].map(([t,n,r,i,a])=>({g:e([t-.4,n+2.35,.14],e=>lv(e,r,i,a)),teeth:i})),i=!0,a=.4,o=0,s=0;return t(e=>{let t=Math.min(.1,Math.max(0,e-s));s=e,a+=(+!!i-a)*Math.min(1,t*1.6),o+=a*t*.8,r.forEach(({g:e,teeth:t},n)=>e.rotation.z=(n?-1:1)*o*16/t+n*.17)}),{press:()=>{i=!i,n.step()},say:()=>i?`Stop the wheels`:`Set them turning`}}},drill:{at:[2.3,.06,-3],build(e){e.of(`metal`).box(1.1,.7,.8,0,0,0,`#59616b`).box(1.2,.07,.9,0,.7,0,l1).box(.62,.07,.62,0,.77,.08,u1).rod([0,.8,-.18],[0,2.3,-.18],.075,X,.075,22).box(.5,.05,.42,0,1.18,.16,u1).rod([0,1.2,-.18],[0,1.3,-.18],.13,u1,.13,20),e.of(`gloss`).soft(.44,.42,.78,0,1.84,.02,u1,.25).soft(.5,.17,.86,0,2.24,0,`#3f6a5f`,.3).of(`metal`).cylinder(.16,.16,.34,0,2.02,-.52,l1,20),e.of(`gloss`).rod([.12,1.98,.41],[.12,1.98,.44],.035,`#3fae5a`,.035,14).rod([-.12,1.98,.41],[-.12,1.98,.45],.045,mp,.045,16),e.of(`wood`).box(.34,.09,.2,0,1.23,.2,`#d9b67c`).of()},alive:function({part:e,every:t,sound:n}){let r=e([0,1.74,.22],e=>{e.of(`metal`).rod([0,.18,0],[0,-.02,0],.05,X).rod([0,0,0],[0,-.14,0],.075,l1,.045,18).rod([0,-.13,0],[0,-.42,0],.017,X,.012);for(let t=0;t<6;t++)e.box(.04,.012,.018,0,-.38+t*.045,0,J);e.of()}),i=e([.24,1.86,.12],e=>{for(let t=0;t<3;t++)e.of(`metal`).rod([0,0,0],[.05,Math.cos(t*2.094)*.3,Math.sin(t*2.094)*.3],.014,X).of(`gloss`).globe(.035,.05,Math.cos(t*2.094)*.3,Math.sin(t*2.094)*.3,J);e.of()}),a=0,o=0;return t(e=>{r.rotation.y+=a*Math.min(.1,Math.max(0,e-o))*30,o=e}),{press(){return n.purr(),e=>{let t=H.smoothstep(e,.4,1.5)*(1-H.smoothstep(e,2.4,3.4));return a=e<3.6?H.smoothstep(e,0,.5)*(1-H.smoothstep(e,3,3.6)):0,r.position.y=1.74-.24*t,i.rotation.x=t*1.9,e<3.7}},say:()=>`Drill again`}}},tools:{at:[3.86,1.75,1.75],turn:-90,look:-60,build(e){e.of(`wood`).box(.001,.001,.001,0,0,0,G),e.box(1.9,.62,.34,0,-1.1,.12,mp).of(`metal`);for(let t=0;t<3;t++)e.box(1.8,.16,.02,0,-1.07+t*.2,.3,`#a82f2a`).box(.5,.025,.04,0,-.95+t*.2,.32,X);e.of(`gloss`).rod([-.5,-.26,.12],[.16,-.26,.12],.2,`#3f6a8a`,.2,28).of(`metal`);for(let t=0;t<9;t++)e.rod([-.46+t*.07,-.26,.12],[-.43+t*.07,-.26,.12],.215,`#355c79`,.215,28);e.rod([.16,-.26,.12],[.3,-.26,.12],.15,`#c0703a`,.13,24).rod([.28,-.26,.12],[.56,-.26,.12],.035,X,.035,16).box(.6,.06,.3,-.17,-.48,.12,J).of()}}}},{...mv(`computers`),shell(e){nv(e,`#eef3f4`,`#9db9d3`,`#3f5f86`,[`left`]),rv(e,`#dfe3e2`,`#cfd6d8`),iv(e,2.95,2.1,1.2,1.3);let t=(t,n,r,i)=>{e.of(`wood`).box(r,.06,i,t,1.12,n,`#c99a62`).of(`metal`);for(let a of[-1,1])for(let o of[-1,1])e.box(.06,1.08,.06,t+a*(r/2-.08),.06,n+o*(i/2-.08),`#59616b`);e.of(`paint`).box(r-.2,.3,.02,t,.8,n-i/2+.06,`#8fa3b3`).of()};t(1.4,-3.3,4.6,.95),t(-1.1,1.5,3.4,.95);for(let t of[1.5,2.9])uv(e,t,-3.35);for(let t of[-1.95,-.3])uv(e,t,1.45);for(let[t,n,r]of[[.2,-2.35,pp],[1.5,-2.3,fp],[2.9,-2.35,pp],[-1.95,2.55,fp],[-.3,2.5,pp]])dv(e,t,n,r);e.of(`metal`).box(2,1.25,.05,-2.4,1.95,-3.92,X).of(`gloss`).box(1.88,1.13,.02,-2.4,2.01,-3.885,`#fbfcfa`).of(`paint`);for(let[t,n,r,i,a]of[[-2.4,2.84,.46,.18,`#2f6fae`],[-2.4,2.46,.5,.2,`#c43a33`],[-2.95,2.12,.4,.18,`#2f7a4c`],[-1.85,2.12,.4,.18,`#2f7a4c`]])e.box(r,.02,.006,t,n,-3.87,a).box(r,.02,.006,t,n+i,-3.87,a).box(.02,i,.006,t-r/2,n,-3.87,a).box(.02,i,.006,t+r/2,n,-3.87,a).box(r*.5,.02,.006,t,n+i/2,-3.87,J);e.box(.018,.18,.006,-2.4,2.66,-3.87,J);for(let t of[-1,1])e.box(.3,.018,.006,-2.4+t*.4,2.55,-3.87,J).box(.018,.25,.006,-2.4+t*.55,2.3,-3.87,J);for(let[t,n]of[J,mp,`#2f6fae`].entries())e.rod([-2.9+t*.2,1.97,-3.84],[-2.76+t*.2,1.97,-3.84],.018,n,.018,10);e.of(),e.of(`wood`).box(1.7,.05,.42,-2.4,1.1,-3.68,`#c99a62`).box(1.7,.05,.42,-2.4,.3,-3.68,`#c99a62`);for(let t of[-3.23,-1.57])e.box(.05,1.06,.42,t,.06,-3.68,`#c99a62`);e.of(),sm(e,-3.16,-1.64,.35,-3.72,.6),e.of(`gloss`).soft(1.5,.42,.34,.9,3.75,-3.76,`#f7f8f7`,.25).of(`paint`).box(1.3,.03,.02,.9,3.82,-3.585,`#b9c1c6`).box(.05,.02,.01,1.5,3.98,-3.585,`#6fe08a`).of(),ov(e,2.95,3.85),tm(e,3.4,.06,2.9,1,`#e9e2d2`),e.of(`leaf`).fronds(14,1.5,.18,3.4,.5,2.9,lp).of()},alive(e){av(e,0,1);let{part:t}=e,n=fv();for(let[e,r,i]of[[1.5,-3.35,0],[2.9,-3.35,1],[-1.95,1.45,2],[-.3,1.45,3]])pv(t([e,1.18,r],e=>{if(e.box(.76,.44,.004,0,.255,-.078,[`#24507c`,`#1b2230`,`#2f6d5f`,`#24507c`][i]),i===1)for(let t=0;t<6;t++)e.box(.2+t*5%4*.08,.025,.004,-.3+t*5%4*.04+.1,.62-t*.055,-.074,[`#58d0c8`,`#f2c14e`,`#d8487f`][t%3]);else for(let t=0;t<4;t++)e.box(.12,.1,.004,-.25+t*.165,.32+t*i%3*.09,-.074,[`#f2c14e`,`#f7f1e2`,`#7fd0c4`,`#e08a4f`][t])},n))},sun:[{at:[2.95,2.1,-3.82],size:[1.2,1.3],reach:[-1.6,-2.3,3.4]}],things:{computer:{at:[.05,0,-3.4],build(e){e.of(`gloss`).soft(.92,.24,.72,0,1.18,0,`#d8d0bb`,.12).soft(.84,.7,.42,0,1.44,.06,`#e0d8c4`,.12).soft(.6,.5,.4,0,1.52,-.26,`#cdc5af`,.2).box(.68,.52,.02,0,1.55,.27,`#3a3f3c`).box(.62,.46,.012,0,1.6,.279,`#10231a`),e.of(`paint`).box(.26,.02,.012,.2,1.3,.362,J).box(.26,.06,.008,.2,1.24,.362,`#bdb49d`).box(.03,.03,.01,-.34,1.25,.363,`#6fe08a`).tilted(.86,.045,.28,0,1.2,.52,.1,`#d8d0bb`);for(let t=0;t<4;t++)for(let n=0;n<13;n++)e.box(.046,.022,.044,-.36+n*.06,1.222-t*.006,.42+t*.06,n*t%5==4?`#b9b09a`:`#f3edde`);e.of()},alive:function({part:e,every:t}){let n=[`#7ee29a`,`#cfe8d6`,`#f2c14e`,`#7ee29a`,`#cfe8d6`],r=[[0,.36],[.05,.44],[.1,.3],[.05,.4],[0,.2]].map(([t,r],i)=>pv(e([-.3+t,2.02-i*.085,.292],e=>e.box(r,.03,.006,r/2,0,0,n[i]),fv())));t(e=>{let t=e*.8%(r.length+4);r.forEach((e,n)=>e.scale.x=H.clamp(t-n,.001,1))})}},network:{at:[3.55,.06,.4],turn:-90,look:-55,build(e){e.of(`metal`).box(1,1.9,.5,0,0,0,`#2b3036`).box(.88,1.74,.03,0,.08,.24,`#3b4149`);for(let t=0;t<4;t++)e.box(.84,.24,.03,0,.2+t*.42,.25,`#1d2126`).box(.3,.02,.01,.2,.4+t*.42,.268,l1);for(let t=0;t<6;t++)e.of(`fabric`).tube([[-.36+t*.13,1.08,.27],[-.32+t*.13,.98,.38],[-.3+t*.12,.8,.36],[-.36+t*.13,.68,.27]],.016,[mp,`#2f6fae`,q,`#2f7a4c`,mp,`#2f6fae`][t],16).of(`metal`);e.of()},alive:function({part:e,every:t}){let n=Array.from({length:12},(t,n)=>pv(e([-.36+n%6*.13,1.13+Math.floor(n/6)*.42,.262],e=>e.box(.045,.03,.012,0,0,0,n%5?`#6fe08a`:`#ffc14d`),fv())));t(e=>n.forEach((t,n)=>t.visible=Math.sin(e*(3.1+n%4*1.7)+n*2.3)>-.25))}}}}]},gv={home:function(e){e.box(12.6,.12,12.6,0,0,0,_p);for(let[t,n]of[5.6,4.78,3.95].entries())e.at(2.1+(t%2?.1:-.06),.09,n,[4,-7,3][t],e=>e.of(`stone`).soft(1.3-t*.07,.09,.66,0,0,0,dp,.5).of());for(let t=0;t<46;t++){let[n,r]=[(e.random()-.5)*11.6,3.4+e.random()*2.4];Math.abs(n-2.1)>.95&&e.of(`leaf`).fronds(5,.2+e.random()*.14,.03,n,.1,r,t%3?`#6d9443`:`#8aae54`,1.3).of()}e.box(5.6,.35,7,-2.8,0,-1.6,dp).box(5.4,6,.16,-2.8,.35,-4.95,ap).box(.16,6,6.7,-5.4,.35,-1.55,ap);let[t,n]=[dg.z+dg.w/2,dg.z-dg.w/2];e.box(.16,6,n+4.9,-.12,.35,(n-4.9)/2,ap).box(.16,6,ug-t,-.12,.35,(ug+t)/2,ap);for(let[r,i]of[[.35,3.44],[3.44,6.35]]){e.box(.16,i-r-dg.h,dg.w,-.12,r+dg.h,dg.z,ap).box(.49,.12,dg.w+.22,-.07,r+dg.h-.02,dg.z,G).box(.42,.03,dg.w,-.07,r,dg.z,K);for(let i of[t+.04,n-.04])e.box(.47,dg.h-.02,.1,-.065,r,i,G)}e.box(5.4,.12,4.47,-2.8,3.23,-2.665,cp).box(5.4,.12,.525,-2.8,3.23,1.54,cp).box(4.29,.12,1.705,-2.245,3.23,.4225,cp),e.box(5.4,.12,6.7,-2.8,6.25,-1.55,cp),e.roof(6.4,2.3,8.4,-2.8,6.35,-1.6,sp);let r=Math.atan2(2.3,4.2);for(let t=0;t<17;t++)e.of(`stone`).rod([-5.98+t*.385,8.6,-1.6],[-5.62+t*.385,8.62,-1.6],.15,`#a94726`,.165,14).of();for(let t of[2.56,-5.76])e.of(`paint`).box(6.4,.2,.06,-2.8,6.2,t,Y).of(`metal`).rod([-6.02,6.3,t+Math.sign(t)*.09],[.42,6.3,t+Math.sign(t)*.09],.075,`#8d969b`).of();for(let t of[-6.01,.41])for(let n of[-1,1])e.of(`paint`).tilted(.06,.2,4.72,t,7.42,-1.6+n*2.1,n*r,Y).of();e.of(`metal`).tube([[.3,6.25,-5.8],[.3,6.05,-5.5],[.02,5.9,-5.1],[.02,5.6,-5.08],[.02,.3,-5.08]],.05,`#8d969b`,40).of();for(let t of[.3,.62]){let[n,i]=[8.65-2.3*(1-t),-1.6+4.2*(1-t)];for(let t of[-.3,.3])e.of(`metal`).rod([-5.2,n+.02-t*.548,i+t],[-.45,n+.02-t*.548,i+t],.02,X).of();for(let t=0;t<3;t++){let a=-4.4+t*1.6;e.of(`metal`).tilted(1.47,.05,1.07,a,n+.08,i,r,`#b9c1c6`).of(`gloss`).tilted(1.4,.02,1,a,n+.108,i+.015,r,`#1c2d49`);for(let t=1;t<6;t++)e.tilted(.012,.004,1,a-.7+t*.2333,n+.121,i+.021,r,`#7d8ea3`);for(let t=1;t<4;t++)e.tilted(1.4,.004,.012,a,n+.121-(t-2)*.13,i+.021+(t-2)*.238,r,`#7d8ea3`);e.of()}}fg(e,-5.48,1.3,-2,-1),fg(e,-.04,4.5,-3,1),e.box(5.6,.35,7,2.7,0,-1.6,dp).box(5.4,2.9,.16,2.7,.35,-4.95,op).box(.16,2.9,6.7,5.4,.35,-1.55,op).box(5.7,.2,7.1,2.7,3.25,-1.6,`#d59a68`);for(let t=0;t<6;t++)e.box(5.4,.01,.04,2.7,3.45,-4.6+t*1.1,`#b87f50`);let i=(t,n)=>e.of(`paint`).turned([[.045,0],[.045,.05],[.026,.08],[.05,.22],[.05,.3],[.024,.44],[.026,.53],[.045,.56],[.045,.62]],t,3.47,n,ap,10).of();for(let e=.3;e<=5.2;e+=.27)i(e,1.85);for(let e=-4.8;e<=1.7;e+=.27)i(5.4,e);for(let[t,n]of[[.05,1.85],[5.4,1.85],[5.4,-4.95]])e.of(`plaster`).box(.22,.86,.22,t,3.45,n,ap).box(.3,.06,.3,t,4.31,n,ap).globe(.11,t,4.46,n,ap).of();e.box(5.3,.08,.16,2.72,4.09,1.85,G).box(.16,.08,6.7,5.4,4.09,-1.55,G),nm(e,4.8,3.45,1.1,.9,hp),nm(e,.6,3.45,1.1,.75,q),nm(e,4.8,3.45,-4.4,1.2);for(let t of[.7,4])e.rod([t,3.45,-4.2],[t,5.15,-4.2],.045,G).box(.06,.05,.5,t,5.06,-4.2,G);e.of(`fabric`).tube([[.7,5.1,-4.2],[1.8,5,-4.2],[2.9,5,-4.2],[4,5.1,-4.2]],.01,Y),[[1.2,.56,.84,`#b5372a`,2],[1.92,.62,.62,Y,3],[2.66,.52,.92,fp,2],[3.38,.62,.68,q,3]].forEach(([t,n,r,i,a])=>{e.hanging(n,r,t,5.03,-4.18,i,a,.035);for(let r of[-1,1])e.of(`wood`).box(.025,.1,.05,t+r*n*.36,4.98,-4.18,`#d8b483`).of(`fabric`)}),e.of();for(let t of[-3.6,-.6])fg(e,5.46,1.25,t,1)},school:function(e){e.box(21.8,.12,21.8,0,0,0,`#93a35e`),e.box(10.2,.03,13.6,-1.2,.115,3.3,i1).box(16,.028,2.2,-2.7,.115,-3.3,i1).box(2.2,.05,13.2,5.4,.115,4.2,a1);for(let t of[2.05,2.35,2.65,2.95])n0(e,-1.2,5.1,t,1.5);for(let t=0;t<5;t++)e.of(`paint`).box(.05,.012,1.5,-4.15+t*.3,.151,5.1,Z);for(let t=0;t<10;t++)for(let n of[4.22,6.58])e.of(`plaster`).cylinder(.07,.085,.32,n,.12,-1.6+t*1.24,Z,10).of(`paint`).cylinder(.075,.075,.06,n,.3,-1.6+t*1.24,J,10);for(let t=0;t<7;t++)e.box(.08,.01,.7,5.4,.166,-1.2+t*1.7,Z);e.of();for(let t=0;t<90;t++){let[n,r]=[(e.random()-.5)*21,(e.random()-.5)*21];n>-6.4&&n<10.4&&r>-4.4||r<-4.4||n<-4.6&&r<4||e.of(`leaf`).fronds(4,.2+e.random()*.12,.03,n,.12,r,t%3?`#6d9443`:`#8aae54`,1.3).of()}r0(e),d0(e)},university:e=>{e.box(12,.8,9,0,0,0,.7).box(11,6,6,0,.8,-1).roof(12,2.4,8.6,0,6.8,.2).box(12,.5,8.6,0,6.5,.2,.7);for(let t=0;t<6;t++)e.cylinder(.35,.4,5.7,-5+t*2,.8,3.6,.9,14);e.windows(5,2,10,2.02,1.8)},offices:e=>e.box(6,15,6,-2.6,0,-1.5).box(5,9.5,5.5,3.4,0,.4,.72).box(1,2.4,1,-3.6,15,-2,.6).windows(3,6,5,1.52,1.2,-2.6,2.3).windows(3,4,4.2,3.17,1.2,3.4,2.1),lab:e=>e.box(11,3.6,8).dome(3.4,-2.2,3.6,0,.88).cylinder(.7,.9,6.5,4,0,-2,.66).cylinder(.7,.9,5,4,0,.4,.66).windows(4,1,9.5,4.02,1.3),"tea-shop":e=>e.box(6,2.8,4,0,0,-1).roof(7.4,1.5,6,0,2.8,-.4,.56).box(5.6,1,.6,0,0,1.4,.6).cylinder(.1,.1,2.8,-3.2,0,2.2,.5,8).cylinder(.1,.1,2.8,3.2,0,2.2,.5,8).cylinder(.7,.7,.8,-4.6,0,4,.7,14).cylinder(.7,.7,.8,4.4,0,4.4,.7,14).window(4.4,1.2,0,1.2,1.02),station:e=>e.box(12,.7,4,0,0,3,.7).box(11,3.8,4,0,0,-1.6).roof(12.6,1.8,7.6,0,4,.2,.58).cylinder(.14,.14,3.4,-5,.7,3.4,.5,8).cylinder(.14,.14,3.4,5,.7,3.4,.5,8).cylinder(.14,.14,3.4,0,.7,3.4,.5,8).windows(5,1,10,.42,1.3),"secret-lair":e=>e.cylinder(2.2,2.4,.5,0,0,0,.35,8).box(2.2,.2,.5,0,.5,0,.6).cylinder(1.6,1.6,.16,0,.5,0,.45,8).window(4.6,.12,0,.06,2.4).window(4.6,.12,0,.06,-2.4),"clock-tower":function(e){for(let[t,n]of[[6,0],[5.4,.22],[4.8,.44]])e.box(t,.22,t,0,n,0,ah);e.box(3.7,3,3.7,0,.66,0,oh);for(let t=0;t<6;t++)e.box(3.96,.42,3.96,0,.7+t*.49,0,t%2?ih:ah);e.box(4.3,.24,4.3,0,3.64,0,ah).box(4,.18,4,0,3.88,0,ih),e.box(1.5,2.05,.2,0,.66,2,oh).box(1.16,1.8,.16,0,.66,2.1,ch).box(.04,1.8,.04,0,.66,2.19,uh).ball(.05,.14,1.5,2.22,lh).ball(.05,-.14,1.5,2.22,lh),e.box(1.8,.2,.42,0,2.7,2.06,ah);for(let t of[-1.25,1.25])e.rod([t,2.15,1.98],[t,2.25,2.3],.03,uh).box(.2,.3,.2,t,1.92,2.3,uh).window(.14,.2,t,1.97,2.41);e.box(2.9,7,2.9,0,4,0,ih);for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])for(let r=0;r<14;r++)e.box(r%2?.62:.44,.44,r%2?.44:.62,t*(r%2?1.2:1.29),4.06+r*.49,n*(r%2?1.29:1.2),ah);e.box(3.2,.2,3.2,0,7.3,0,ah);for(let t of[0,90,180,270])e.at(0,0,0,t,e=>{mh(e,.72,1.45,4.85,1.46),mh(e,.72,1.45,8.2,1.46);for(let t of[-1.35,-.45,.45,1.35])e.box(.24,.34,.62,t,10.66,1.72,ah).box(.24,.3,.34,t,10.38,1.58,ah);for(let t=-1.95;t<=1.96;t+=.3)e.turned([[.05,0],[.09,.14],[.05,.3],[.05,.46]],t,11.28,2.12,ih,8);e.box(4.4,.12,.24,0,11.74,2.12,ah),e.box(.34,.76,.34,2.12,11.24,2.12,ah).ball(.17,2.12,12.12,2.12,ah),e.box(.42,3.9,.42,1.62,11.24,1.62,ah),e.box(.5,2.5,.5,1.3,16,1.3,ih).box(.62,.16,.62,1.3,17.7,1.3,ah);let t=Array.from({length:19},(e,t)=>[Math.cos(t*Math.PI/18)*1.04,17.34+Math.sin(t*Math.PI/18)*.92]);e.board([[1.1,17.34],[1.1,18.4],[-1.1,18.4],[-1.1,17.34],...[...t].reverse()],.4,1.3,ih),e.box(.3,.42,.52,0,18.05,1.32,ah),e.box(2.2,.1,.12,0,16.55,1.3,uh);for(let t=-.9;t<=.91;t+=.3)e.box(.05,.55,.05,t,16,1.3,uh);e.turned([[.16,0],[.2,.2],[.08,.4],[.14,.56],[0,.95]],1.75,15.7,1.75,ah,10)});e.box(4.6,.26,4.6,0,11,0,ah),e.box(3.5,3.9,3.5,0,11.24,0,ih),e.box(3.9,.2,3.9,0,15.1,0,ah).box(4.3,.24,4.3,0,15.3,0,ih).box(4,.18,4,0,15.54,0,ah).box(3.2,.3,3.2,0,15.72,0,ih),e.box(3.3,.2,3.3,0,18.4,0,ih).box(3.7,.18,3.7,0,18.6,0,ah),e.at(0,0,0,45,e=>e.cylinder(2,2.75,.55,0,18.78,0,sh,4).cylinder(.14,2,2.9,0,19.33,0,sh,4)),e.turned([[.2,0],[.24,.12],[.1,.3],[.2,.5],[.06,.72]],0,22.1,0,lh,12).rod([0,22.7,0],[0,24,0],.04,lh),e.rod([-.55,23.4,0],[.55,23.4,0],.03,lh).rod([.5,23.4,0],[.8,23.4,0],.13,lh,.01,8).box(.34,.3,.03,-.6,23.25,0,lh).ball(.1,0,24,0,lh)},cinema:e=>e.box(10,6.5,8,0,0,-1).box(8,1.4,2,0,2.8,3.4,.9).box(1.2,8.8,1,-3.8,0,3.4,.62).window(7,.8,0,3.1,4.42).windows(4,1,7,3.02,.6),arcade:e=>e.box(9,4,7,0,0,-1).box(9.6,.6,7.6,0,4,-1,.62).box(5,2,.6,0,4.6,1.8,.88).window(4.4,1.3,0,4.95,2.12).windows(3,1,8,2.52,1),"cricket-ground":e=>{e.cylinder(6.6,6.6,.16,0,0,0,.66,40).box(1.4,.06,7,0,.16,0,.92).box(6,2.2,1.8,0,0,-6,.75).box(6.6,.3,2.8,0,3.4,-5.8,.58);for(let t of[-3.2,3.2])for(let n of[-.22,0,.22])e.cylinder(.05,.05,1,n,.2,t,.95,6);for(let[t,n]of[[-6,-4.6],[6,-4.6]])e.cylinder(.12,.16,8.5,t,0,n,.55,8).window(1.6,.9,t,8.3,n)},"banyan-park":e=>{e.cylinder(6.4,6.4,.2,0,0,0,.62,36).cylinder(.8,1.4,5,0,.2,0,.5,9);for(let[t,n,r,i]of[[0,7,0,3.4],[-3,6,1,2.5],[3,6.2,-.6,2.6],[.6,6,2.9,2.2],[-.8,6.2,-2.8,2.3]])e.ball(i,t,n,r,.7);for(let[t,n]of[[-2.8,1],[2.9,-.6],[.6,2.8]])e.cylinder(.12,.2,5,t,.2,n,.5,6);e.box(2.4,.4,.7,3.6,.5,3.6,.85)},museum:e=>{e.box(12,.6,9,0,0,0,.7).box(10.5,5,7,0,.6,-.6).box(11.4,.6,8.2,0,5.6,-.2,.68).dome(2.6,0,6.2,-.6,.86);for(let t of[-4.4,-2.2,2.2,4.4])e.box(.7,5,.7,t,.6,3.4,.9);e.window(2.2,3,0,.7,2.94)},"project-hospital":e=>e.box(11,6.5,6,0,0,-1.4).box(4,3,4,0,0,3,.72).box(.8,2.6,.4,0,7,0,.95).box(2.6,.8,.4,0,7.9,0,.95).windows(2,2,3.2,1.62,1.1,-3.8,2.7).windows(2,2,3.2,1.62,1.1,3.8,2.7).window(2.2,1.8,0,.3,5.02),"repair-shop":e=>e.box(9,4,7,0,0,-.8).box(9.6,.5,8,0,4,-.6,.6).box(3,.7,.4,0,4.7,3,.9).box(3.2,1.3,1.8,-3,.3,5,.7).window(3,2.6,2,0,2.72).window(3,2.6,-2,0,2.72),"signal-tower":e=>{e.box(4,2.4,4,0,0,0,.72).cylinder(.16,.9,19,0,2.4,0,.8,6);for(let t of[8,12,16])e.cylinder(1.6-t*.05,1.6-t*.05,.25,0,t,0,.6,12);e.window(.6,.6,0,21.4,0).window(1.6,1,0,.8,2.02)},"weather-station":e=>e.box(6,3,5,-1.4,0,0).cylinder(.12,.16,8,3.8,0,0,.6,8).ball(1.5,-1.4,4.4,0,.92).box(2.6,.12,.12,3.8,7.4,0,.7).box(.12,.12,2.6,3.8,7,0,.7).windows(2,1,5,2.52,1,-1.4),harbour:e=>e.box(4,1,15,5,-.6,0,.66).box(1.4,7,1.4,5,.4,-4,.6).box(7,.7,.8,2.6,7.2,-4,.6).box(3,1.6,12,-1,-.8,0,.55).cylinder(.1,1.5,3,-1,-.8,0,.55,4).box(2.2,2.2,3,-1,.8,1.4,.78).box(1.4,2.8,1.4,-1,.8,-1.6,.72).box(.24,3,.24,-1,3,1.4,.7).window(1.7,.5,-1,2,2.92),lighthouse:e=>e.cylinder(5,6,1.4,0,-.8,0,.5,9).cylinder(1.2,2,11,0,.6,0,.92).cylinder(1.8,1.8,.3,0,11.6,0,.6).cylinder(.3,1.6,1.4,0,13.7,0,.55).box(3,2.2,2.6,2.6,.6,.6,.8).window(1.5,1.7,0,11.95,0).window(1.5,1.7,0,11.95,0,`side`),airport:e=>{e.box(54,.1,5,0,0,3.4,.4);for(let t=-24;t<=24;t+=6)e.box(2.6,.04,.3,t,.1,3.4,.95);e.box(16,3.2,4,-10,0,-3).cylinder(1,.8,6.5,2,0,-3,.76,12).cylinder(1.7,1.3,1.5,2,6.5,-3,.9,8).box(6,.9,.9,13,.6,3.2,.92).box(1.3,.14,7,13.2,1,3.2,.86).box(.9,1.5,.14,10.4,1.3,3.2,.86).windows(7,1,15,-.98,1.2,-10)},"night-market":e=>{for(let[t,n]of[[-4.2,-3.6],[0,-3.6],[4.2,-3.6],[-4.2,2.6],[0,2.6],[4.2,2.6]])e.box(3,1.2,2,t,0,n,.7).box(3.4,.24,2.8,t,2.7,n,.56).cylinder(.07,.07,2.7,t-1.4,0,n+1.1,.5,6).cylinder(.07,.07,2.7,t+1.4,0,n+1.1,.5,6).window(2.4,.24,t,2.3,n+1.2)}},_v={university:{wall:`#f0e2c4`,roof:`#b5533a`},offices:{wall:`#a9c4d4`},lab:{wall:`#cfe3dc`},"tea-shop":{wall:`#f2c572`,roof:`#2f7f7c`},station:{wall:`#e9d3b0`,roof:`#8f3f34`},"secret-lair":{wall:`#8b93a3`},"clock-tower":{wall:`#ffffff`},cinema:{wall:`#d8706a`},arcade:{wall:`#a48fd0`},"cricket-ground":{wall:`#a9cf7c`},"banyan-park":{wall:`#9dc074`},museum:{wall:`#f1e3cc`},"project-hospital":{wall:`#e6f1f0`},"repair-shop":{wall:`#e39a55`},"signal-tower":{wall:`#e2685c`},"weather-station":{wall:`#c9dfee`},harbour:{wall:`#d99a63`},lighthouse:{wall:`#f7ece0`},airport:{wall:`#d6dee4`},"night-market":{wall:`#ec8a5c`}},ey={home:em,school:d1,"clock-tower":dh},ty=e=>e===`clock-tower`,ny=e=>({home:mg,school:p0})[e]??[],ry=e=>e===`school`?h0:[],iy=e=>e===`school`?21.4:13;function ay(e,t){let n=new rh(ey[e]);if(n.roofing=_v[e]?.roof??.62,(gv[e]??(e=>e.box(8,5,8)))(n),t){let e=n.height+.6;for(let t of[-6.4,-2.1,2.1,6.4])n.cylinder(.09,.09,e,t,0,5.6,.45,6);for(let t=2.4;t<e;t+=2.4)n.box(13.2,.12,.9,0,t,5.4,.55)}return n}var oy=0xffa850,sy=210,cy=[5,0],ly=[0xff5f7e,0xffc24a,5234881,5941759,0xd077ff,0xff8c42],uy={uLamps:{value:null},uNight:{value:0},uLit:{value:1e3},uHome:{value:new or},uSnow:{value:0},uDark:{value:0},uTree:{value:1e3},uTreeA:{value:new F(1,1,1)},uTreeB:{value:new F(1,1,1)},uTreeOwn:{value:1},uWasA:{value:new F(1,1,1)},uWasB:{value:new F(1,1,1)},uWasOwn:{value:1},uSwap:{value:100},uFlash:{value:new F(0,0,0)}};function dy(e,t=1,n=0){let r=e.onBeforeCompile,i=Object.hasOwn(e,`customProgramCacheKey`)?e.customProgramCacheKey():`plain`;return e.onBeforeCompile=(i,a)=>{r.call(e,i,a),Object.assign(i.uniforms,uy,{uKeeps:{value:t},uOwn:{value:n}}),i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vInCity;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        {
          vec4 inCity = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            inCity = instanceMatrix * inCity;
          #endif
          vInCity = (modelMatrix * inCity).xyz;
        }`),i.fragmentShader=i.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vInCity;
uniform sampler2D uLamps;
uniform float uNight;
uniform float uLit;
uniform vec2 uHome;
uniform float uSnow;
uniform vec3 uFlash;
uniform float uKeeps;
uniform float uOwn;
uniform float uDark;
float flake(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float drift(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(flake(i), flake(i + vec2(1.0, 0.0)), f.x), mix(flake(i + vec2(0.0, 1.0)), flake(i + 1.0), f.x), f.y); }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        float up = inverseTransformDirection(normal, viewMatrix).y;
        float white = 0.0;
        if (uSnow * uKeeps > 0.0) {
          // Snow settles on what faces the sky, in drifts with a soft edge
          float deep = drift(vInCity.xz * 0.16) * 0.6 + drift(vInCity.xz * 0.7) * 0.28 + drift(vInCity.xz * 3.1) * 0.12;
          white = uSnow * uKeeps * smoothstep(0.35, 0.75, up) * smoothstep(0.42, 0.62, deep + (uKeeps - 1.0) * 0.4 + smoothstep(0.5, 3.0, vInCity.y) * 0.3);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.83, 0.88, 0.95), white * 0.92);
        }
        totalEmissiveRadiance += diffuseColor.rgb * uOwn * uDark;
        totalEmissiveRadiance += diffuseColor.rgb * uFlash * (0.3 + 0.7 * smoothstep(-0.2, 0.9, up));
        if (uNight > 0.0) {
          vec3 lamps = texture2D(uLamps, (vInCity.xz - vec2(${cy[0]}.0, ${cy[1]}.0)) / ${sy}.0 + 0.5).rgb;
          // The lamps are lower than the roofs, so walls catch the light and roofs stay dark
          float reaches = exp(-max(vInCity.y, 0.0) / 7.5) * (1.0 - 0.85 * smoothstep(0.2, 0.7, up) * smoothstep(2.2, 4.5, vInCity.y));
          float on = 1.0 - smoothstep(uLit - 9.0, uLit, distance(vInCity.xz, uHome));
          totalEmissiveRadiance += diffuseColor.rgb * lamps * reaches * on * uNight * mix(2.6, 1.25, white);
        }`)},e.customProgramCacheKey=()=>`${i}, under lamps`,e}var fy={home:[[-3,7,8,oy,.55],[5,6,7,0xffcf8a,.4],[7,-4,7,0xff9a5c,.35]],school:[[0,9,11,oy,.75],[-7,1,11,0xffb96a,.65],[4,-7,10,0xff9a4c,.55],[9,4,9,0xffc26b,.6]],university:[[-4,6,9,0xffc460,.8],[4,6,9,0xffc460,.8],[0,-6,9,8359423,.6],[7,0,7,0xff9d4d,.5],[-7,0,7,0xff9d4d,.5]],offices:[[-3,3,8,5086719,.9],[4,5,8,5625599,.8],[-7,-2,7,7041791,.7],[7,-2,7,5086719,.6]],lab:[[-3,6,9,4452532,.8],[5,5,8,4966655,.8],[-7,-1,7,4186252,.6],[7,-2,7,8031487,.6]],"tea-shop":[[0,4,9,0xffa03c,.95],[-5,3,6,0xff6b57,.6],[5,3,6,0xffcf57,.6]],station:[[-4,5,8,0xffc983,.8],[4,5,8,0xffc983,.8],[0,-4,9,0xff8f5a,.5]],"secret-lair":[[0,0,7,0x9a4dff,.8]],"clock-tower":[[0,0,11,0xffb347,.95],[5,5,6,0xff6f91,.5],[-5,5,6,5232352,.5],[5,-5,6,0xb57bff,.5],[-5,-5,6,0xffd24f,.5]],cinema:[[0,6,9,0xff3f8e,1],[-6,2,7,0xb04dff,.8],[6,2,7,0xff5a4f,.8],[0,-6,8,8215551,.5]],arcade:[[-3,5,8,2611711,.95],[4,5,8,0xff3fd0,.95],[-6,-2,7,9129471,.8],[6,-3,7,4194242,.6]],"cricket-ground":[[0,0,9,0xe9f4ff,.95],[0,3,7,0xcfe6ff,.5]],"banyan-park":[[0,0,9,9305968,.55],[4,4,6,0xffc65c,.6],[-4,3,6,4646576,.5]],museum:[[-4,6,8,0xffd58a,.9],[4,6,8,0xffd58a,.9],[-7,-2,7,0xc77dff,.6],[7,-2,7,0xff8f6b,.6]],"project-hospital":[[0,6,9,4187864,.95],[-6,3,7,4962559,.7],[6,3,7,4962559,.7]],"repair-shop":[[0,5,9,0xff8a2e,1],[-6,1,7,0xffc93f,.6],[6,0,7,0xff5b3c,.6]],"signal-tower":[[0,1,8,0xff5247,.85],[-3,4,6,0xff9b4a,.5]],"weather-station":[[-2,4,8,0x9b8cff,.9],[4,1,7,4966655,.7]],harbour:[[4,6,8,0xffa24a,.8],[-1,0,8,5233151,.6],[4,-5,7,0xff7a4a,.7]],lighthouse:[[0,2,9,0xffd890,.9],[-4,-3,7,5945599,.5]],airport:[[-15,-1,9,0xffb35c,1.1],[-6,-1,9,0xffb35c,1.1],[3,0,7,6534911,.8],[13,3.4,8,0xdcefff,.6],[-22,3.4,7,6004223,.4],[23,3.4,7,6004223,.4]],"night-market":[[-4,4,6,0xff5f7e,.9],[0,4,6,0xffb63f,.9],[4,4,6,5234881,.8],[-4,-2,6,0xd077ff,.8],[0,-2,6,0xff8c42,.8],[4,-2,6,5941759,.8]]},py=(e,t)=>`rgba(${e>>16&255},${e>>8&255},${e&255},${t})`;function my(e){let t=1024,n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`);r.fillStyle=`#000`,r.fillRect(0,0,t,t),r.globalCompositeOperation=`lighter`;let i=t/sy;for(let[t,n,a,o,s]of e){let[e,c,l]=[(t-cy[0]+sy/2)*i,(n-cy[1]+sy/2)*i,a*i],u=r.createRadialGradient(e,c,0,e,c,l);for(let e of[0,.15,.3,.45,.6,.75,.9,1])u.addColorStop(e,py(o,s*(1-e)**1.5*(1+.4*e)/1.05));r.fillStyle=u,r.fillRect(e-l,c-l,l*2,l*2)}let a=new z(n);return a.flipY=!1,a.colorSpace=me,a}function hy(e){let t=new st,n=new F;t.setAttribute(`position`,new oe(e.flatMap(([e,t,n])=>[e,t,n]),3)),t.setAttribute(`tint`,new oe(e.flatMap(([,,,,e])=>n.set(e).convertLinearToSRGB().toArray()),3)),t.setAttribute(`kind`,new oe(e.flatMap(([,,,e,,t=0],n)=>[e,t,n*.618%1]),3));let i={value:1},a={value:0},o=new ge({uniforms:{...uy,uHeight:i,uTime:a},vertexShader:`
      attribute vec3 tint; attribute vec3 kind;
      uniform float uHeight, uTime, uNight, uLit, uDark, uTree, uTreeOwn, uWasOwn, uSwap; uniform vec3 uTreeA, uTreeB, uWasA, uWasB; uniform vec2 uHome;
      varying vec3 vTint;
      void main() {
        vec3 p = position;
        float t = uTime + kind.z * 40.0;
        float shine = 1.0;
        float lamps = uNight;
        vec3 own = tint;
        float grow = 1.0;
        if (kind.y > 3.5) { shine = (0.72 + 0.28 * sin(t * 1.7)) * smoothstep(uTree + 0.1, uTree - 0.5, p.y) * (1.0 + 1.6 * smoothstep(uTree - 2.2, uTree - 0.3, p.y) * step(uTree, 100.0)); lamps = uDark;
          // The star on top keeps its gold
          if (kind.x < 4.0) {
            float turn = step(0.5, fract(kind.z * 1.618));
            vec3 next = mix(mix(uTreeA, uTreeB, turn), tint, uTreeOwn);
            vec3 before = mix(mix(uWasA, uWasB, turn), tint, uWasOwn);
            float fresh = smoothstep(p.y - 0.4, p.y + 0.4, uSwap);
            own = mix(before, next, fresh);
            // Two colours alone have to outshine the baubles
            grow = 1.0 + 0.9 * (1.0 - mix(uWasOwn, uTreeOwn, fresh));
            shine *= 1.0 + 1.5 * exp(-pow((uSwap - p.y) * 1.2, 2.0));
          }
        }
        else if (kind.y > 2.5) { p += vec3(sin(t * 0.31), sin(t * 0.47) * 0.6, cos(t * 0.27)) * 1.3; shine = smoothstep(-0.1, 0.9, sin(t * 0.9)); }
        else if (kind.y > 1.5) shine = 0.15 + 0.85 * smoothstep(-0.2, 0.3, sin(uTime * 2.0));
        else if (kind.y > 0.5) shine = 0.72 + 0.28 * sin(t * 1.7);
        vec4 at = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * at;
        gl_PointSize = clamp(kind.x * grow * projectionMatrix[1][1] * uHeight * 0.5 / max(-at.z, 0.1), 2.0, uHeight * 0.16);
        // Up close a halo would hide what it hangs in front of
        shine *= smoothstep(1.0, 9.0, -at.z);
        vTint = own * shine * lamps * (1.0 - smoothstep(uLit - 6.0, uLit, distance(p.xz, uHome)));
      }`,fragmentShader:`
      varying vec3 vTint;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float soft = max(0.0, 1.0 - d);
        float core = smoothstep(0.24, 0.08, d);
        gl_FragColor = vec4(vTint * (0.42 * soft * soft + 0.75 * core) + core * 0.3 * dot(vTint, vec3(0.33)), 1.0);
      }`,blending:2,transparent:!0,depthWrite:!1}),s=new r(t,o);s.frustumCulled=!1,s.renderOrder=5;let c=new or;return s.onBeforeRender=e=>{i.value=e.getDrawingBufferSize(c).y},{points:s,move:e=>a.value=e}}var gy=[null,[0xff9a2a,0xffb648],[2059263,8376575],[0xff2a1f,0xffb02a],[0xa03cff,0xff4fb4]];function _y(e,t,n){let r=new he,i=[...n?.spots??[]],a=[...n?.sparks??[]];uy.uSnow.value=+!!n;let s=11,c=()=>(s=s*16807%0x7fffffff)/0x7fffffff,l=e=>{let t=H.degToRad(e.turn);return(n,r)=>[e.position[0]+n*Math.cos(t)+r*Math.sin(t),e.position[1]-n*Math.sin(t)+r*Math.cos(t)]},u=[],d=new ae,f=t.rail.getSpacedPoints(300),p=(t,n)=>!f.some(e=>Math.hypot(e.x-t,e.z-n)<2)&&!u.some(e=>Math.hypot(e.elements[12]-t,e.elements[14]-n)<5.5)&&!e.some(e=>{let[r,i]=[t-e.position[0],n-e.position[1]];return e.id===`airport`?Math.abs(r)<28&&Math.abs(i)<7:Math.hypot(r,i)<(iy(e.id)>13?14:8)}),m=(e,t,n,r)=>{let o=Math.floor(e.getLength()/n);for(let n=0;n<o;n++){let s=(n+.5)/o,c=e.getPointAt(s),l=e.getTangentAt(s),f=r&&n%2?-1:1,[m,h]=[c.x+l.z*t*f,c.z-l.x*t*f];if(!p(m,h))continue;d.position.set(m,0,h),d.rotation.set(0,Math.atan2(c.x-m,c.z-h),0),d.updateMatrix(),u.push(d.matrix.clone());let[g,_]=[H.lerp(m,c.x,.42),H.lerp(h,c.z,.42)];i.push([g,_,8.5,oy,1.05]),a.push([g,3.62,_,3.1,0xffbd6e])}};m(t.ring,2.75,7.5,!0),t.streets.forEach(e=>m(e,1.95,7,!0));let h=er([new sr(.07,.11,3.7,6).translate(0,1.85,0),new sr(.2,.24,.3,8).translate(0,.15,0),new an(.08,.08,1.15).translate(0,3.7,.5),new an(.34,.08,.6).translate(0,3.74,1.05)]),g=new _e(h,dy(new j({color:4015696,roughness:.6})),u.length);u.forEach((e,t)=>g.setMatrixAt(t,e)),g.frustumCulled=!1,g.castShadow=!0;let _=new o,v=new _e(new an(.28,.08,.52).translate(0,3.66,1.05),_,u.length);u.forEach((e,t)=>v.setMatrixAt(t,e)),v.frustumCulled=!1,r.add(g,v),t.shore.forEach(([e,t,n,r],o)=>{o%5==0&&i.push([n,r,8,2082761,.4]),o%9==4&&p(e,t)&&(i.push([e,t,5,0xffa659,.6]),a.push([e,.7,t,1.5,0xffb56b]))});let y=[],b=[],x=(e,t,n,r=.9)=>{let i=Math.max(3,Math.round(e.distanceTo(t)/r)),o=e;for(let r=1;r<=i;r++){let s=e.clone().lerp(t,r/i);if(s.y-=Math.sin(r/i*Math.PI)*n,b.push(o.x,o.y,o.z,s.x,s.y,s.z),o=s,r===i)break;let c=ly[y.length%ly.length];y.push({at:s,colour:c}),a.push([s.x,s.y-.1,s.z,1.7,c,1])}};for(let t of e){let e=l(t),r=(t,n,r)=>{let[i,a]=e(t,r);return new V(i,n,a)},o=(e,t,n,i,o,s=0)=>{let c=r(e,t,n);a.push([c.x,c.y,c.z,i,o,s])};switch(t.nightOnly||(fy[t.id]??[]).forEach(([n,r,a,o,s])=>i.push([...e(n,r),a,o,s*(t.open?1:.8)])),t.id){case`clock-tower`:for(let e=0;e<8;e++){if(n&&(e<2||e===7))continue;let t=(e+.5)*Math.PI/4,i=r(Math.sin(t)*7.4,3.4,Math.cos(t)*7.4);x(r(Math.sin(t)*1.8,8.6,Math.cos(t)*1.8),i,.9),b.push(i.x,0,i.z,i.x,3.4,i.z)}o(0,17,0,3,0xffa53d);for(let[e,t]of[[2.12,2.12],[-2.12,2.12],[2.12,-2.12],[-2.12,-2.12]])o(e,12.4,t,1.5,0xffc56b);for(let e of[-1.25,1.25])o(e,2.05,2.5,1.6,0xffc56b);break;case`night-market`:for(let e of[-5.9,-2,2,5.9])x(r(e,3.1,-4.6),r(e,3.1,4),.5,.8);for(let e of[-4.8,-.5,4.2])x(r(-6,3.2,e),r(6,3.2,e),.4,.8);break;case`tea-shop`:x(r(-3.6,2.9,2.6),r(3.6,2.9,2.6),.35,.7),x(r(-3.6,2.9,2.6),r(-5.6,2.6,5.4),.3,.7),x(r(3.6,2.9,2.6),r(5.6,2.6,5.4),.3,.7);break;case`cinema`:for(let e=-4;e<=4;e+=.8)o(e,4.35,4.5,1,e%1.6?0xffd36b:0xff6fae,1);for(let e=1;e<9;e+=.9)o(-3.8,e,4,1,0xff4f9a,1);break;case`arcade`:for(let e=-2.5;e<=2.5;e+=.7)o(e,6.7,2.2,1.1,e<0?3531007:0xff4fd8,1);for(let e=-4.8;e<=4.8;e+=.96)o(e,4.3,2.9,.9,e>0?3531007:0xff4fd8,1);break;case`banyan-park`:for(let[e,t,n,r]of[[0,7,0,3.5],[-3,6,1,2.6],[3,6.2,-.6,2.7],[.6,6,2.9,2.3]])for(let i=0;i<9;i++){let[a,s]=[c()*6.3,c()*1.3-.45],l=Math.sqrt(1-s*s)*r;o(e+Math.cos(a)*l,t+s*r,n+Math.sin(a)*l,.9,i%3?0xffd27a:0x9dff8a,1)}break;case`cricket-ground`:for(let e of[-6,6])o(e,8.75,-4.5,5,0xe9f4ff);break;case`signal-tower`:o(0,21.8,0,3.6,0xff4338,2);for(let e of[8,12,16])o(0,e+.4,1,1.4,0xff6a50);break;case`offices`:for(let e of[-5.6,.4])o(e,15.2,1.5,1.5,0xff5247,2);break;case`project-hospital`:o(0,8.3,.4,3,5239004);break;case`harbour`:for(let e of[-6,0,6])o(6.6,1.6,e,1.7,0xffb35c);o(-1,6.2,1.4,1.6,0xff5247,2),o(5,7.8,-4,1.6,0xffd27a);break;case`airport`:for(let e=-26;e<=26;e+=4)for(let t of[.7,6.1])o(e,.35,t,1.15,Math.abs(e)>24?e<0?4849547:0xff5247:8373503);o(2,8.3,-3,2,0xff5247,2)}}for(let e=0;e<70;e++){let e=t.trees[Math.floor(c()*t.trees.length)];a.push([e.x+c()*2-1,e.y+2.6+c()*1.6,e.z+1.4,1.5,c()>.4?0xd9ff6b:0xffd86b,3])}let S=new _e(new tt(.15,7,5),new o({toneMapped:!1}),y.length);y.forEach(({at:e,colour:t},n)=>{S.setMatrixAt(n,new dr().makeTranslation(e.x,e.y-.1,e.z)),S.setColorAt(n,new F(t))}),S.frustumCulled=!1;let C=new sn(new st().setAttribute(`position`,new oe(b,3)),new _n({color:4869980,transparent:!0,opacity:.45})),ee=hy(a);r.add(S,C,ee.points);let w=e.find(e=>e.id===`home`),T=new or(...w?.position??[0,0]);uy.uHome.value.copy(T);let E=uy.uSnow.value;uy.uLamps.value=my(i);let D=1,te=[0,1],O=1/0,k=0,ne={group:r,dress(){k=(k+1)%gy.length,uy.uWasA.value.copy(uy.uTreeA.value),uy.uWasB.value.copy(uy.uTreeB.value),uy.uWasOwn.value=uy.uTreeOwn.value,uy.uSwap.value=-1;let e=gy[k];uy.uTreeOwn.value=+!e,e&&[uy.uTreeA,uy.uTreeB].forEach((t,n)=>t.value.set(e[n]).convertLinearToSRGB())},climb:e=>void(uy.uSwap.value=e),move:ee.move,thaw:e=>void(uy.uSnow.value=E*e),stage(e,t,n,r=1/0,i){i?uy.uHome.value.set(i.x,i.z):uy.uHome.value.copy(T),D=e,O=r,uy.uTree.value=t,uy.uFlash.value.copy(n),ne.set(...te)},set(e,t){te=[e,t],uy.uDark.value=e,uy.uNight.value=e*D,uy.uLit.value=O<1e3?O:t>=1?1e3:H.smoothstep(t,.25,1)*150,_.color.set(0x9aa0a4).lerp(new F(0xffd79a),e*D*(t<.6?0:1)),ee.points.visible=e>.02,S.visible=C.visible=t>.55}};return ne}var e2=`#8b5e3c`,t2=`#d42a2f`,n2=`#f4f7fb`,r2=[0,1,2].flatMap(e=>[-.52,.52].map(t=>({x:t,y:.3+e*.1,z:3+e*1.75,late:e*.9+(t>0?.55:0)}))),i2=[[-.12,.36,0],[.12,.36,.5],[-.12,-.34,2.9],[.12,-.34,3.4]];function a2(e=e=>e){let t=new he,n=e(th(new j({vertexColors:!0,roughness:.7,emissive:0xffffff,emissiveIntensity:0}))),r=e=>{let t=new rh(em);return e(t),t.build(n,n).children[0].geometry},i=new he;i.add(new N(r(e=>{e.of(`gloss`).soft(1.3,.55,2.2,0,.45,0,`#c4252b`,.4).soft(1.3,1,.3,0,.7,-.95,`#c4252b`,.4).box(1.36,.08,2.1,0,.98,.05,q);for(let t of[-.55,.55])e.of(`metal`).tube([[t,.12,-1.3],[t,.1,.9],[t,.3,1.45],[t,.7,1.45]],.05,q).rod([t,.12,-.6],[t,.5,-.6],.035,q).rod([t,.12,.6],[t,.5,.6],.035,q);e.of(`fabric`).globe(.55,0,1.25,-.55,`#8a5a34`).rod([0,1.6,-.55],[.05,1.95,-.6],.2,`#8a5a34`,.26).of(`paint`).box(.3,.3,.3,.38,1.35,-.6,`#2f7a4b`).box(.32,.06,.32,.38,1.47,-.6,q).box(.26,.34,.26,-.38,1.4,-.5,`#3f6fc0`).box(.28,.36,.06,-.38,1.4,-.5,n2)}),n));let a=new he;a.position.set(0,1,.3),a.add(new N(r(e=>{e.of(`fabric`).globe(.44,0,.22,0,t2).of(`paint`).cylinder(.45,.45,.09,0,.1,0,`#2b2f36`,18).box(.14,.11,.05,0,.09,.44,q),e.globe(.23,0,.8,.02,`#d9a07c`).globe(.045,0,.8,.25,`#c9705a`).of(`fabric`).globe(.2,0,.66,.13,n2).globe(.13,-.1,.74,.16,n2).globe(.13,.1,.74,.16,n2),e.of(`gloss`).globe(.026,-.08,.87,.23,`#2b2f36`).globe(.026,.08,.87,.23,`#2b2f36`),e.of(`fabric`).cylinder(.24,.25,.09,0,.92,0,n2,18).rod([0,.98,0],[.12,1.38,-.18],.22,t2,.03).globe(.08,.13,1.39,-.2,n2),e.rod([-.34,.42,.05],[-.28,.2,.5],.12,t2,.1).globe(.12,-.28,.19,.52,n2).globe(.09,-.27,.18,.6,`#2b2f36`)}),n));let s=new he;s.position.set(.34,.45,.02),s.add(new N(r(e=>e.of(`fabric`).rod([0,0,0],[.12,.5,.05],.12,t2,.1).globe(.12,.13,.52,.05,n2).globe(.1,.15,.62,.05,`#2b2f36`)),n)),a.add(s),i.add(a),t.add(i);let c=(e,r)=>{let i=new _e(e,n,r);return i.frustumCulled=!1,i.instanceMatrix.setUsage(w),t.add(i),i},l=c(r(e=>e.of(`fabric`).pillow(.36,.42,1,0,0,0,e2,0,.5).globe(.09,0,.12,-.5,n2).of(`gloss`).box(.4,.07,.12,0,.02,.2,`#b5262b`).globe(.05,0,-.18,.28,q)),6),u=c(r(e=>{e.of(`fabric`).rod([0,0,0],[0,.4,.2],.12,e2,.09).pillow(.2,.2,.42,0,.45,.34,e2,.2,.5).of(`gloss`).globe(.045,0,.42,.55,`#2b2f36`).globe(.024,-.09,.52,.34,`#1b1d20`).globe(.024,.09,.52,.34,`#1b1d20`);for(let t of[-1,1])e.of(`fabric`).rod([t*.08,.52,.2],[t*.24,.58,.14],.05,e2,.015,6).of(`wood`).tube([[t*.06,.55,.2],[t*.25,.8,.1],[t*.22,1.05,.2]],.025,`#d9c29a`).rod([t*.22,.77,.12],[t*.36,.92,.26],.02,`#d9c29a`).rod([t*.24,.92,.15],[t*.34,1.05,.05],.016,`#d9c29a`)}),6),d=c(r(e=>e.of(`fabric`).rod([0,.04,0],[0,-.34,0],.085,e2,.05,8)),24),f=c(r(e=>e.of(`fabric`).rod([0,.02,0],[0,-.3,0],.048,`#74492d`,.035,7).of(`gloss`).rod([0,-.29,0],[0,-.36,.02],.045,`#2b2f36`,.05,7)),24),p=new N(new tt(.08,10,8),new o({color:0xff3a30,toneMapped:!1}));t.add(p);let m=new Float32Array(168),h=new sn(new st().setAttribute(`position`,new nr(m,3)),new _n({color:7028002}));h.frustumCulled=!1,t.add(h);let[g,_,v,y]=[0,1,2,3].map(()=>new ae),b=(e,t,n,r)=>(e.updateMatrix(),t&&e.matrix.premultiply(t),n.setMatrixAt(r,e.matrix),e.matrix),x=new V,S=!1;return{group:t,carry(e){S=e,a.scale.x=e?-1:1},hand:e=>s.localToWorld(e.set(.15,.62,.05)),pose(e,t,n){let r=e*(4.2+t*3.6);r2.forEach(({x:n,y:i,z:a,late:o},s)=>{let c=r+o;g.position.set(n,i+.55+Math.sin(c)*.13*(.35+t*.65),a+Math.cos(c)*.05),g.rotation.set(Math.cos(c)*.17*(.3+t*.7),0,Math.sin(c*.5)*.03);let m=b(g,null,l,s);_.position.set(0,.12,.42),_.rotation.set(-Math.cos(c+.5)*.2*(.4+t*.6)+.06,Math.sin(e*.7+s)*.12,0);let h=b(_,m,u,s);s===5&&p.position.copy(x.set(0,.44,.6).applyMatrix4(h)),i2.forEach(([e,n,r],i)=>{let a=Math.sin(c+r);v.position.set(e,-.14,n),v.rotation.set(-a*(.3+.62*t)-(n>0?.25:-.2)*t,0,0);let o=b(v,m,d,s*4+i);y.position.set(0,-.33,0),y.rotation.set((n>0?1:.8)*Math.max(0,Math.cos(c+r))*(.5+.85*t)+.12,0,0),b(y,o,f,s*4+i)})});for(let e of[l,u,d,f])e.instanceMatrix.needsUpdate=!0;i.rotation.set(Math.sin(e*1.7)*.03,0,Math.sin(e*1.15)*.05),i.position.y=Math.sin(e*1.7+1)*.06,a.rotation.set(Math.sin(e*2.1)*.04,Math.sin(e*.6)*.2*n,Math.sin(e*1.3)*.05),S?s.rotation.set(.15,0,-.62+Math.sin(e*1.9)*.07):s.rotation.set(.5*(1-n),0,H.lerp(-1.5,-.25+Math.sin(e*8.5)*.42,n));let o=0;for(let t of[-1,1]){let n=(n,r)=>r===0?H.lerp(t*.18,t*.5,Math.min(1,n*1.6)):r===1?1.2+i.position.y*(1-n)-Math.sin(n*Math.PI)*(.16+.06*Math.sin(e*9))+Math.sin(n*13-e*11)*.03+n*.12:.9+n*5.9;for(let e=0;e<14;e++)for(let t of[e,e+1])for(let e=0;e<3;e++)m[o++]=n(t/14,e)}h.geometry.attributes.position.needsUpdate=!0}}}function o2(e=260,t=.7){let[n,i]=[new Float32Array(e*3),new Float32Array(e*2).fill(-100)],a=new st().setAttribute(`position`,new nr(n,3)).setAttribute(`born`,new nr(i,2)),o={uTime:{value:0},uHeight:{value:1},uSize:{value:t}},s=new r(a,new ge({uniforms:o,vertexShader:`
      attribute vec2 born; uniform float uTime, uHeight, uSize; varying vec3 vTint;
      void main() {
        float age = (uTime - born.x) / (1.6 + born.y * 1.8);
        vec3 p = position;
        p.y -= age * age * uSize * 2.2;
        vec4 at = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * at;
        float alive = step(0.0, age) * step(age, 1.0);
        float shine = alive * (1.0 - age) * (0.55 + 0.45 * sin(uTime * 14.0 + born.y * 60.0));
        gl_PointSize = alive * clamp(uSize * (0.5 + born.y) * projectionMatrix[1][1] * uHeight * 0.5 / max(-at.z, 0.05), 1.5, 26.0);
        vTint = mix(vec3(1.0, 0.5, 0.1), vec3(1.0, 0.78, 0.4), born.y) * shine;
      }`,fragmentShader:`
      varying vec3 vTint;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float soft = max(0.0, 1.0 - d);
        gl_FragColor = vec4(vTint * (soft * soft + smoothstep(0.3, 0.1, d)), 1.0);
      }`,blending:2,transparent:!0,depthWrite:!1}));s.frustumCulled=!1,s.renderOrder=7;let c=new or;s.onBeforeRender=e=>o.uHeight.value=e.getDrawingBufferSize(c).y;let l=0;return{points:s,drop(t,r,o){for(let e=0;e<3;e++)n[l*3+e]=t.getComponent(e)+(Math.random()-.5)*2*r;i[l*2]=o,i[l*2+1]=Math.random(),l=(l+1)%e,a.attributes.position.needsUpdate=a.attributes.born.needsUpdate=!0},move:e=>o.uTime.value=e}}var s2=.62,c2=2/1.62,l2=e=>{let t=2/1.62,n=H.clamp(e,0,1);return n<s2?t*n:t*(n-(n-s2)**2/.76)},u2=7.5,d2=5,f2=1.15,p2=class{stops;group=new he;hit;guest=null;sleigh;trail=o2();gift;round=0;began=0;legs;last=-1;bank=0;heading=0;looped=-10;now=0;dropped=!1;constructor(e,t){this.stops=e,this.sleigh=a2(t),this.sleigh.group.scale.setScalar(f2),this.hit=new N(new an(5,5,11),new o({visible:!1})),this.hit.position.set(0,1,2.6),this.hit.userData.santa=!0,this.sleigh.group.add(this.hit);let n=new rh(em).of(`paint`).box(.7,.6,.7,0,0,0,`#c62f36`).box(.12,.62,.72,0,0,0,q).box(.72,.62,.12,0,0,0,q).globe(.12,-.1,.68,0,q).globe(.12,.1,.68,0,q),r=t(th(new j({vertexColors:!0,roughness:.6})));this.gift=n.build(r,r),this.gift.visible=!1,this.group.add(this.sleigh.group,this.trail.points,this.gift),this.plan()}plan(){let e=this.stops[this.round*3%this.stops.length],t=(e,t,n)=>new V(e,t,n),n=t(8,31,-58),r=t(e.x,e.top+2.6,e.z),i=this.round%2?-1:1;this.legs={stop:e,down:new L([n,t(8-i*52,27,-36),t(8-i*62,24,8),t((e.x-i*40)/2,Math.max(19,e.top+8),Math.max(30,e.z+22)),t(e.x-i*7,e.top+5,e.z+5),r],!1,`centripetal`),off:new L([r,t(e.x+i*8,e.top+5,e.z-2),t((e.x+i*52)/1.6,22,e.z/2+6),t(8+i*60,27,-20),t(8+i*34,31,-52),n],!1,`centripetal`),downFor:0,offFor:0},this.legs.downFor=this.legs.down.getLength()/u2*c2,this.legs.offFor=this.legs.off.getLength()/u2*c2,this.dropped=!1}greet(){this.now-this.looped>3.4&&(this.looped=this.now)}again(){this.began=this.now,this.plan()}get position(){return this.sleigh.group.position}carry(e){this.sleigh.carry(e)}hand(e){return this.sleigh.group.updateMatrixWorld(),this.sleigh.hand(e)}move(e){let t=this.sleigh.group;this.began||=e-9;let n=Math.min(.1,Math.max(0,e-this.now));this.now=e;let r=new V,i=1,a=H.smoothstep(Math.sin(e*.45),.25,.6),{down:o,off:s,downFor:c,offFor:l,stop:u}=this.legs,d=e-this.began,f=this.guest?.(t.position,r)||0;if(t.scale.setScalar(f2*(f||1)),f)a=1;else if(d<c){let e=l2(d/c);o.getPointAt(e,t.position),o.getPointAt(Math.min(1,e+.004),r),e>.985&&r.copy(t.position).add(o.getTangentAt(1)),i=.45+.55*Math.min(1,(c-d)/4)}else if(d<c+d2){let n=(d-c)/d2;t.position.copy(o.getPointAt(1)),t.position.y+=Math.sin(n*Math.PI*2)*.35;let l=H.smootherstep(n,0,1);r.copy(o.getTangentAt(1)).lerp(s.getTangentAt(0),l).add(t.position),i=.4,a=1,this.deliver(n,u,e)}else{let n=1-l2(1-Math.min(1,(d-c-d2)/l));s.getPointAt(n,t.position),s.getPointAt(Math.min(1,n+.004),r),n<.004&&r.copy(t.position).add(s.getTangentAt(0)),i=.45+.55*Math.min(1,(d-c-d2)/3),this.gift.visible=!1,n>=1&&(r.copy(t.position).add(s.getTangentAt(1)),this.round++,this.began=e,this.plan())}let p=Math.atan2(r.x-t.position.x,r.z-t.position.z),m=Math.atan2(Math.sin(p-this.heading),Math.cos(p-this.heading));this.heading=p,n&&(this.bank+=(H.clamp(-m/n*.55,-.42,.42)-this.bank)*Math.min(1,n*2.5)),t.lookAt(r),t.rotateZ(this.bank);let h=(e-this.looped)/2.8;if(h<1){let e=H.smootherstep(h,0,1)*Math.PI*2,n=new V(0,0,1).applyQuaternion(t.quaternion);t.position.addScaledVector(n,Math.sin(e)*5.5).add(new V(0,(1-Math.cos(e))*5.5,0)),t.rotateX(-e),a=1}this.sleigh.pose(e,i,a);let g=1/(h<1?85:20+i*34);for(e-this.last>1&&(this.last=e);this.last<e;)this.last+=g,t.updateMatrixWorld(),this.trail.drop(new V((Math.random()-.5)*1.2,.1,-1.4+(Math.random()<.3?5*Math.random():0)).applyMatrix4(t.matrixWorld),.35,e);this.trail.move(e)}deliver(e,t,n){let r=(e-.3)/.34;if(this.gift.visible=r>0&&r<1,this.gift.visible&&(this.gift.position.set(t.x,H.lerp(t.top+2.7,t.top-.3,r**1.7),t.z),this.gift.rotation.set(r*1.3,r*5,0),this.gift.scale.setScalar(1.15-.45*Math.max(0,r-.7)/.3)),r>=1&&!this.dropped){this.dropped=!0;for(let e=0;e<46;e++)this.trail.drop(new V(t.x,t.top+.5,t.z),1.3,n+Math.random()*.25)}}},m2=[{h:0,sky:1385020,fog:1385020,sun:0x9db4ea,sunPower:1,fill:8360912,fillPower:1.05},{h:5,sky:2043207,fog:2043207,sun:0x9fb4e0,sunPower:1,fill:8820684,fillPower:1.05},{h:6.5,sky:0xd9b7a0,fog:0xd9b7a0,sun:0xffc793,sunPower:2.4,fill:0xd6cfd0,fillPower:1.3},{h:9,sky:0xc4d6de,fog:0xc4d6de,sun:0xfff3df,sunPower:3.1,fill:0xdfe9ee,fillPower:1.7},{h:15.5,sky:0xc4d6de,fog:0xc4d6de,sun:0xfff3df,sunPower:3.1,fill:0xdfe9ee,fillPower:1.7},{h:17.9,sky:9274516,fog:9274516,sun:0xffc08a,sunPower:2.7,fill:0xaebbd6,fillPower:1.75},{h:18.5,sky:4672095,fog:4672095,sun:0xffa877,sunPower:1.5,fill:9411773,fillPower:1.3},{h:19.2,sky:1779524,fog:1779524,sun:0x9db4ea,sunPower:1,fill:8623568,fillPower:1.05},{h:24,sky:1385020,fog:1385020,sun:0x9db4ea,sunPower:1,fill:8360912,fillPower:1.05}],h2=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Colombo`,hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`});function g2(e=new Date){let t=h2.format(e),[n,r]=t.split(`:`).map(Number);return{text:t,hour:n+r/60}}var _2=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Colombo`,day:`numeric`,month:`numeric`,year:`numeric`});function e4(e=new Date){let[t,n,r]=_2.format(e).split(`/`).map(Number);return{day:t,month:n,year:r}}function t4(e){return e===`live`?g2().hour:{evening:18.05,day:11,night:21.5}[e]}var n4=e=>e>=18.5||e<6;function r4(e){let t=m2.findIndex(t=>t.h>e),n=m2[t===-1?m2.length-1:t],r=m2[Math.max(0,(t===-1?m2.length:t)-1)],i=n.h===r.h?0:(e-r.h)/(n.h-r.h),a=(e,t)=>new F(e).lerp(new F(t),i),o=n4(e),s=H.clamp((e-6)/12.5,0,1),c=o?new V(-40,80,45):new V(Math.cos(s*Math.PI)*90,30+Math.sin(s*Math.PI)*70,48),l=H.smoothstep(e,16.6,18.2),u=1-H.smoothstep(e,5.6,7);return{sky:a(r.sky,n.sky),sun:a(r.sun,n.sun),sunPower:H.lerp(r.sunPower,n.sunPower,i),fill:a(r.fill,n.fill),fillPower:H.lerp(r.fillPower,n.fillPower,i),sunAt:c,glow:Math.max(l,u)}}function i4(e=new Date){let{month:t,day:n}=e4(e);return t===12||t===1&&n<=6}var a4=`#1f5f3c`,o4=`#2f7a4b`,s4=`#f4f7fb`,c4=`#dcb863`,l4=[`#d8322f`,`#e8b53a`,`#3f7fd0`,`#c9417f`,`#f1ede0`],u4=[0xff4f4f,0xffc24a,5628042,5941759,0xff7ac8],d4={x:-3.2,z:4,tall:9.4,wide:2.9},f4={x:3,z:4.9,size:1.45};function p4(e,t,n,r,i=!0){let a=t*.1;e.of(`wood`).cylinder(n*.08,n*.11,a*1.6,0,0,0,K,10).of(`leaf`);for(let i=0;i<r;i++){let o=i/r,s=a+(t-a)*o,c=n*(1-o)**.92,l=(t-a)/r*1.75;e.at(0,s,0,i*23,e=>{e.of(`leaf`).cylinder(c*.3,c*.9,Math.min(l,t-s),0,0,0,i%2?a4:`#1b5636`,13);let r=Math.round(9+13*(1-o));for(let t=0;t<r;t++){let i=t/r*Math.PI*2,[a,s]=[Math.cos(i),Math.sin(i)];e.rod([a*c*.62,l*.36,s*c*.62],[a*c*1.08,-l*.07,s*c*1.08],n*.085*(1-o*.5),t%2?o4:a4,.01,5)}})}if(i)for(let i=0;i<r*6;i++){let o=(i+.5)/(r*6),s=i*2.4,c=n*(1-o)**.92*.93+n*.03;e.of(`gloss`).globe(n*.055,Math.cos(s)*c,a+(t-a)*o+t*.02,Math.sin(s)*c,l4[i%l4.length])}e.of()}function m4(e,t,n,r,i,a){e.of(`gloss`);for(let o=0;o<5;o++){let s=Math.PI/2+o*Math.PI*2/5;e.rod([n,r,i],[n+Math.cos(s)*t,r+Math.sin(s)*t,i],t*.3,a,.01,6)}e.of()}function h4(e,t,n,r,i,a,o,s){e.at(t,0,n,s,e=>{e.of(`paint`).box(r,i,r,0,0,0,a).box(r*.16,i+.02,r+.02,0,0,0,o).box(r+.02,i+.02,r*.16,0,0,0,o);for(let t of[-1,1])e.globe(r*.13,t*r*.13,i+r*.1,0,o);e.of()})}function g4(e,t,n,r,i,a,o=0){e.at(t,o,n,i,e=>{let t=e=>e*r;e.of(`paint`).globe(t(.62),0,t(.5),0,s4).globe(t(.45),0,t(1.32),0,s4).globe(t(.32),0,t(1.95),0,s4);for(let n of[1.12,1.34,1.56])e.globe(t(.045),0,t(n),t(.44-Math.abs(n-1.32)*.28),J);for(let n of[-1,1])e.globe(t(.045),t(n*.11),t(2.03),t(.29),J),e.of(`wood`).rod([t(n*.36),t(1.45),0],[t(n*.95),t(1.85),t(.1)],t(.035),K,t(.02),6).rod([t(n*.78),t(1.74),t(.07)],[t(n*.8),t(1.98),t(.1)],t(.02),K,t(.012),5).of(`paint`);e.rod([0,t(1.94),t(.28)],[0,t(1.9),t(.62)],t(.06),`#e8792b`,.004,8),e.of(`fabric`).cylinder(t(.33),t(.35),t(.15),0,t(1.62),0,a,18).box(t(.15),t(.5),t(.07),t(.2),t(1.2),t(.38),a),e.of(`paint`).cylinder(t(.42),t(.42),t(.05),0,t(2.18),0,J,18).cylinder(t(.25),t(.27),t(.4),0,t(2.2),0,J,18).cylinder(t(.275),t(.275),t(.08),0,t(2.23),0,a,18).of()})}function _4(e,t,n,r,i,a,o,s=`hood`,c=0){e.at(t,c,n,r,e=>{let t=e=>e*i;if(e.of(`fabric`).turned([[0,0],[.24,0],[.22,.12],[.15,.5],[.16,.72],[.09,.8],[0,.82]].map(([e,n])=>[t(e),t(n)]),0,0,0,a,14),e.turned([[.25,.02],[.2,.35],[.185,.72],[.08,.81]].map(([e,n])=>[t(e),t(n)]),0,0,t(-.035),o,14),e.of(`paint`).globe(t(.105),0,t(.89),t(.01),`#c48a62`),(s===`veil`||s===`hood`)&&e.of(`fabric`).globe(t(.125),0,t(.915),t(-.035),o),s===`crown`&&e.of(`metal`).cylinder(t(.12),t(.1),t(.1),0,t(.96),0,q,10).of(`gloss`).box(t(.13),t(.11),t(.11),0,t(.5),t(.2),q),s===`angel`){for(let n of[-1,1])e.of(`paint`).pillow(t(.42),t(.62),t(.06),n*t(.27),t(.62),t(-.12),Y,0,.5);e.of(`metal`).cylinder(t(.13),t(.13),t(.02),0,t(1.05),0,q,16)}else for(let n of[-1,1])e.of(`fabric`).rod([n*t(.14),t(.68),0],[n*t(.05),t(.52),t(.19)],t(.045),a,t(.04),8);e.of()})}function e3(e,t,n,r,i,a,o){e.at(t,0,n,r,e=>{let t=e=>e*i;e.of(`fabric`).pillow(t(.46),t(.5),t(1),0,t(.62),0,a,0,.5);for(let n of[-1,1])for(let r of[-1,1])e.rod([n*t(.14),0,r*t(.32)],[n*t(.14),t(.45),r*t(.3)],t(.05),o===`sheep`?J:a,t(.07),7);e.rod([0,t(.75),t(.42)],[0,t(1),t(.62)],t(.15),a,t(.12),9).pillow(t(.25),t(.27),t(.44),0,t(1.02),t(.76),o===`sheep`?J:a,.25,.5);for(let n of[-1,1])o===`ox`?e.of(`paint`).rod([n*t(.1),t(1.13),t(.62)],[n*t(.27),t(1.3),t(.66)],t(.035),Y,.004,6).of(`fabric`):e.rod([n*t(.08),t(1.12),t(.6)],[n*t(o===`donkey`?.13:.2),t(o===`donkey`?1.42:1.08),t(.55)],t(.045),a,t(.015),6);e.of()})}function t3(e){e.of(`stone`).soft(4.7,.16,3.3,0,0,.25,`#b9a37c`,.3).of(`wood`);for(let t of[-1.75,1.75])for(let n of[-.95,.75])e.rod([t,.1,n],[t,1.75,n],.075,K);for(let t=0;t<9;t++)e.box(.36,1.62+t%2*.05,.05,-1.6+t*.4,.12,-.98,t%3?G:K);for(let t of[-1.75,1.75])for(let n=0;n<3;n++)e.box(.05,.3,1.6,t,.2+n*.36,-.1,n%2?G:K);e.box(3.7,.1,.1,0,1.72,.75,K);for(let t of[-1,1])for(let n=0;n<9;n++)e.of(`fabric`).tilted(.46,.1,1.42,-1.92+n*.48,2.12+n%2*.025,-.1+t*.6,t*.62,n%2?c4:`#c9a352`);e.of(`fabric`).rod([-2.15,2.52,-.1],[2.15,2.52,-.1],.09,`#b98f42`);for(let t=0;t<40;t++)e.of(`leaf`).fronds(3,.22,.025,(e.random()-.5)*3.4,.17,(e.random()-.35)*1.9,c4,.6);e.at(0,.16,.42,0,e=>{e.of(`wood`).tilted(.72,.28,.04,0,.36,.17,.4,G).tilted(.72,.28,.04,0,.36,-.17,-.4,G);for(let t of[-.3,.3])e.rod([t,0,-.2],[t,.4,.16],.03,K).rod([t,0,.2],[t,.4,-.16],.03,K);e.of(`fabric`).pillow(.7,.18,.34,0,.4,0,c4,0,.5).pillow(.42,.16,.2,.05,.52,0,`#ffffff`,0,.6).of(`paint`).globe(.085,-.2,.58,0,`#d39a72`).of()}),_4(e,-.62,.3,50,1.05,`#f3eee2`,`#3a73c4`,`veil`,.16),_4(e,.66,.22,-50,1.28,`#8a6a48`,`#6a4a30`,`hood`,.16),e3(e,-1.2,-.42,40,.8,`#8c5a38`,`ox`),e3(e,1.22,-.45,-40,.8,`#8f8d8c`,`donkey`),_4(e,-1.75,1.35,120,1.15,`#a9713f`,`#5f7f45`),e.of(`wood`).tube([[-1.5,.1,1.55],[-1.5,1.25,1.55],[-1.42,1.42,1.55],[-1.32,1.34,1.55]],.025,K).of(),e3(e,-.95,1.5,65,.55,Y,`sheep`),e3(e,-2.1,.5,60,.48,Y,`sheep`),_4(e,1.25,1.35,-130,1.2,`#b5322c`,`#7d2a78`,`crown`),_4(e,1.75,1.05,-115,1.2,`#2f7f6d`,`#c9973a`,`crown`),_4(e,2.15,.6,-100,1.2,`#35509a`,`#a8432f`,`crown`),_4(e,0,.45,0,.72,Y,`#f4e3b4`,`angel`,2.5),m4(e,.42,0,3.75,-.1,`#ffd35a`)}function n3(e,t){let n=new he;n.position.copy(e),n.rotation.y=H.degToRad(t+10);let r=dy(th(new j({vertexColors:!0,roughness:.6})),.2),i=e=>{let t=new rh(em).of(`paint`);return e(t),t.build(r,r)},a=i(e=>{e.box(1.12,.2,1.12,0,0,0,`#b3262d`).box(.18,.21,1.14,0,0,0,q).box(1.14,.21,.18,0,0,0,q);for(let t of[0,1,2,3])e.at(0,.2,0,t*90+45,e=>e.tube([[0,0,0],[.2,.2,0],[.4,.1,0],[.2,.02,0],[0,0,0]],.045,q))});n.add(i(e=>e.box(1,.75,1,0,0,0,`#c8323a`).box(.18,.76,1.02,0,0,0,q).box(1.02,.76,.18,0,0,0,q).box(.9,.02,.9,0,.75,0,`#ffe7a8`)),a);let o=o2(120,.42),s=new he;s.add(n,o.points);let c=0,l=-100;return{group:s,at:e.clone().setY(.6),open(){l=c;for(let t=0;t<70;t++)o.drop(e.clone().add(new V(0,.9+Math.random()*1.6,0)),.55,c+.15+Math.random()*.9)},move(e){c=e,o.move(e);let t=e-l,n=H.smootherstep(t,0,1.5),r=l<0||t<0?Math.max(0,Math.sin(e*1.3))**14*Math.sin(e*34)*.03:0;a.position.set(n*.92,.75+Math.sin(n*Math.PI)*1.5-n*.42,n*.1),a.rotation.set(0,n*5.4,r-n*1.05)}}}function r3(){let e=new Float32Array(5700),t=new rh;for(let n=0;n<e.length;n++)e[n]=t.random();let n=new st().setAttribute(`position`,new nr(e,3)),i={uTime:{value:0},uBox:{value:100},uMiddle:{value:new V},uHeight:{value:1},uShare:{value:1},uTone:{value:new F(1,1,1)}},a=new r(n,new ge({uniforms:i,vertexShader:`
      uniform float uTime, uBox, uHeight, uShare; uniform vec3 uMiddle; varying float vShow;
      void main() {
        float own = fract(position.x * 91.7);
        vec3 p = position;
        p.y = fract(p.y - uTime * (0.028 + own * 0.022));
        p.x = fract(p.x + uTime * 0.006) + sin(uTime * (0.4 + own * 0.5) + own * 40.0) * 0.012;
        p.z += cos(uTime * 0.37 + own * 60.0) * 0.012;
        vec3 at = uMiddle + (p - vec3(0.5, 0.06, 0.5)) * uBox * vec3(1.15, 0.6, 1.15);
        vec4 view = viewMatrix * vec4(at, 1.0);
        gl_Position = projectionMatrix * view;
        gl_PointSize = clamp(uBox * (0.002 + own * 0.0024) * projectionMatrix[1][1] * uHeight * 0.5 / max(-view.z, 0.1), 1.5, uHeight * 0.014);
        vShow = step(fract(position.z * 57.3), uShare) * smoothstep(0.0, 0.08, p.y) * (1.0 - smoothstep(0.9, 1.0, p.y)) * smoothstep(uBox * 0.03, uBox * 0.12, -view.z);
      }`,fragmentShader:`
      uniform vec3 uTone; varying float vShow;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(uTone, 0.85 * vShow * smoothstep(1.0, 0.35, d));
      }`,transparent:!0,depthWrite:!1}));a.frustumCulled=!1,a.renderOrder=6;let o=new or;return a.onBeforeRender=e=>i.uHeight.value=e.getDrawingBufferSize(o).y,{flakes:a,u:i}}function i3(e,t){let n=e.find(e=>e.id===`clock-tower`);if(!i4()||!n)return null;let r=new he,i=[],a=[],o=dy(th(new j({vertexColors:!0,roughness:.8})),.55),s=e=>{let t=new rh(em);return e(t),t.build(o,o)},c=(e,t)=>{let n=s(t);return n.position.set(e.position[0],.1,e.position[1]),n.rotation.y=H.degToRad(e.turn),r.add(n),n.updateMatrixWorld(),(e,t,r)=>new V(e,t,r).applyMatrix4(n.matrixWorld)},{x:l,z:u,tall:d,wide:f}=d4,p=c(n,e=>{e.at(l,0,u,0,e=>{e.of(`stone`).cylinder(1.5,1.6,.28,0,0,0,`#a8362e`,24).of(),p4(e,d,f,9),m4(e,.75,0,d+.5,0,`#ffcf4a`);for(let[t,n,r,i,a,o,s]of[[-1.5,2.2,.8,.6,`#c62f36`,q,12],[-.6,2.6,.6,.75,`#2f7a4b`,Y,-14],[.6,2.6,.85,.5,`#e8b53a`,`#c62f36`,24],[1.6,2.1,.7,.7,`#3f6fc0`,Y,-8],[2.4,1.2,.6,.45,`#c9417f`,q,30],[-2.4,1.3,.65,.5,Y,`#c62f36`,5]])h4(e,t,n,r,i,a,o,s)}),e.at(f4.x,0,f4.z,6,e=>{e.scaled(f4.size,t3)}),g4(e,-.45,6.9,.95,4,`#c62f36`),g4(e,-1.5,7.3,.62,16,`#2f7a4b`),g4(e,-6.7,1.6,1,-25,`#3f6fc0`)});for(let e=0;e<110;e++){let t=(e+.5)/110,n=f*(1-t)**.92+.12,r=t*Math.PI*2*8,i=p(l+Math.cos(r)*n,d*.1+d*.9*t+.1,u+Math.sin(r)*n);a.push([i.x,i.y,i.z,.85,u4[e%u4.length],4])}let m=p(l,d+.5,u+.1);a.push([m.x,m.y,m.z,4.5,0xffd35a,4]);let h=p(l,0,u+1.5);i.push([h.x,h.z,8,0xffb648,.5]);let g=p(f4.x,.1+3.75*f4.size,f4.z);a.push([g.x,g.y,g.z,2.6,0xffe08a]);let _=p(f4.x+.05,1.3,f4.z+.7);a.push([_.x,_.y,_.z,1.1,0xffb860]),i.push([_.x,_.z,5.5,0xffa23c,.5]);let v=n3(p(.55,.02,7.15),n.turn);r.add(v.group);let y=e.find(e=>e.id===`home`);if(y){let e=c(y,e=>g4(e,-1.1,4.7,.72,10,`#c62f36`,.1)),t=(t,n)=>{let r=Math.round(Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2])/.42);for(let i=0;i<=r;i++){let o=i/r,s=e(t[0]+(n[0]-t[0])*o,t[1]+(n[1]-t[1])*o-i%2*.12,t[2]+(n[2]-t[2])*o);a.push([s.x,s.y,s.z,.6,u4[i%u4.length],1])}};t([-6,6.12,2.74],[.4,6.12,2.74]),t([-6.06,6.2,2.6],[-6.06,8.55,-1.6]),t([.48,6.2,2.6],[.48,8.55,-1.6]),t([0,4,1.98],[5.4,4,1.98])}let b=new p2([`home`,`school`,`cinema`,`tea-shop`,`museum`,`lab`,`project-hospital`,`station`,`offices`,`arcade`,`university`,`repair-shop`].flatMap(n=>{let r=e.find(e=>e.id===n),i=r&&t(n);return r&&i?[{x:r.position[0],z:r.position[1],top:i}]:[]}),e=>dy(e,0,.55));r.add(b.group);let{flakes:x,u:S}=r3();return r.add(x),{group:r,spots:i,sparks:a,santa:b,gift:v,tree:new fn(p(l,0,u),p(l,d,u)),crib:p(f4.x,1.6,f4.z),move(e){S.uTime.value=e,v.move(e),b.move(e)},follow(e,t,n,r,i){S.uShare.value=i,x.visible=!n,S.uBox.value=H.clamp(e.distanceTo(t)*1.5,26,230),S.uMiddle.value.copy(t).setY(0),S.uTone.value.setRGB(1-r*.12,1-r*.08,1)}}}var a3=[`The tree is up. Everything after this counts as decorating.`,`Call someone you have been meaning to call. It takes five minutes and lasts all week.`,`A tip for December: hide one biscuit from yourself. You will be so pleased later.`,`Something small you made is worth more than something big you ordered.`,`If the lights are tangled, sit down first. Then blame last year.`,`Good things are often built after everyone else has gone to sleep. So is Christmas.`,`Say thank you to someone who fixes things. Nobody notices when it works.`,`Play one old song today, all the way to the end.`,`You are allowed to leave one thing unfinished. The city is, too.`,`Send a photo to someone who is in it.`,`The best present I know is an afternoon with no plan.`,`Halfway there. Go on, have the cake.`,`Every snowman here was put up by hand. None of them has complained about the heat.`,`Look up tonight. Some of those lights left home before you were born.`,`Wrap it badly. They will know it was you.`,`Ask someone older how they spent Christmas when they were small.`,`Save your work. Then close the laptop.`,`Leave a chair free. Somebody always turns up.`,`Kindness needs no charger.`,`Five days to go, and no, you have not forgotten anything important.`,`Share the last piece. Or eat it quietly in the kitchen. I won't tell.`,`If the year was hard, you still got here. That counts.`,`Tonight, turn off one screen and switch on one string of lights.`,`Nearly midnight. Stay up for this one.`,`Merry Christmas. Thank you for coming to my city.`];function o3(e,t,n,r,i){let a=document.createElement(`canvas`),o=a.getContext(`2d`,{willReadFrequently:!0}),s=`96px ${t}`;o.font=s,a.width=Math.ceil(o.measureText(e).width)+60,a.height=190,o.font=s,o.textBaseline=`middle`,o.fillText(e,30,95);let[c,l]=[a.width,a.height],{data:u}=o.getImageData(0,0,c,l),d=new Uint8Array(c*l),[f,p,m,h,g]=[c,0,l,0,0];for(let e=1;e<l-1;e++)for(let t=1;t<c-1;t++)u[(e*c+t)*4+3]>120&&(d[e*c+t]=1,g++,f=Math.min(f,t),p=Math.max(p,t),m=Math.min(m,e),h=Math.max(h,e));let _=Math.min(n/Math.max(1,p-f),r/Math.max(1,h-m)),[v,y]=[(f+p)/2,(m+h)/2],b=(e,t)=>({x:(e-v)*_,y:(y-t)*_}),x=c3(s3(d.slice(),c,l),c),S=Math.max(2.3,Math.sqrt(g/i)),C=[];for(let e=0,t=m;t<=h;t+=S*.87,e++)for(let n=f+e%2*S*.5;n<=p;n+=S){if(!d[Math.round(t)*c+Math.round(n)])continue;let[e,r]=[0,1/0];for(let i=0;i<x.length;i+=2){let a=(x[i].x-n)**2+(x[i].y-t)**2;a<r&&([r,e]=[a,i])}C.push({...b(n,t),at:e/Math.max(1,x.length-1)})}return{dots:C,path:x.map(e=>({...b(e.x,e.y),lift:e.lift})),gap:S*_}}function s3(e,t,n){let r=[-t,-t+1,1,t+1,t,t-1,-1,-t-1];for(let i=!0;i;){i=!1;for(let a of[0,1]){let o=[];for(let i=1;i<n-1;i++)for(let n=1;n<t-1;n++){let s=i*t+n;if(!e[s])continue;let c=r.map(t=>e[s+t]),l=c.reduce((e,t)=>e+t,0);if(l<2||l>6)continue;let u=0;for(let e=0;e<8;e++)!c[e]&&c[(e+1)%8]&&u++;u===1&&((a?c[0]*c[2]*c[6]||c[0]*c[4]*c[6]:c[0]*c[2]*c[4]||c[2]*c[4]*c[6])||o.push(s))}for(let t of o)e[t]=0;o.length&&(i=!0)}}return e}function c3(e,t){let n=new Set;e.forEach((e,t)=>e&&n.add(t));let r=e=>{let r=0;for(let i of[-1,0,1])for(let a of[-1,0,1])(a||i)&&n.has(e+i*t+a)&&r++;return r},i=[],a=-1,[o,s]=[1,0];for(;n.size;){let e=-1,c=1/0,[l,u]=[a%t,Math.floor(a/t)];if(a>=0)for(let r=-3;r<=3;r++)for(let i=-3;i<=3;i++){let l=a+r*t+i;if(!i&&!r||!n.has(l))continue;let u=Math.hypot(i,r),d=u-1.1*((i*o+r*s)/u);d<c&&([c,e]=[d,l])}let d=e<0;if(d){for(let i of n){let[n,o]=[i%t,Math.floor(i/t)],s=(a<0?n:Math.hypot(n-l,(o-u)*.6)+n*.8)+(r(i)===1?0:14);s<c&&([c,e]=[s,i])}[o,s]=[1,0]}n.delete(e);let[f,p]=[e%t,Math.floor(e/t)];if(!d){let e=Math.hypot(f-l,p-u)||1;[o,s]=[o*.72+(f-l)/e*.28,s*.72+(p-u)/e*.28]}i.push({x:f,y:p,lift:d}),a=e}return i.length?i:[{x:0,y:0,lift:!0}]}var l3=[1e6,1e6+1],u3=(e,t=`christmas`)=>t===`new-year`?d3(e):e?{start:-10,tree:[0,3.6],sky:[3.4,8.4],words:24,santa:[27,35],greeting:31.5,home:37,end:42}:{start:-2.5,tree:[0,2.6],sky:[2,6.4],words:12,santa:[14.5,21.5],greeting:19,home:24,end:28.5},d3=e=>e?{start:-10,tree:l3,sky:[1.2,7.2],before:7.4,words:14,santa:l3,greeting:24,dawn:[26,37],home:35,end:41}:{start:-4,tree:l3,sky:[.8,5.6],before:5.8,words:11,santa:l3,greeting:18,dawn:[19.5,28],home:27,end:32},f3={from:new V(3,27,116),to:new V(3,33.5,0),lens:44},p3=-52,m3=5.2;function h3(e,t,n,r){let i=document.createElement(`canvas`),a=i.getContext(`2d`,{willReadFrequently:!0}),o=`700 120px "Hanken Grotesk Variable", sans-serif`;a.font=o,i.width=Math.ceil(Math.max(...e.map(e=>a.measureText(e).width)))+20,i.height=e.length*120*1.08+20,a.font=o,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#fff`,e.forEach((e,t)=>a.fillText(e,i.width/2,(t+.5)*120*1.08+10));let{data:s}=a.getImageData(0,0,i.width,i.height),c=(e,t)=>s[(Math.round(t)*i.width+Math.round(e))*4+3]>120,l=0;for(let e=3;e<s.length;e+=16)s[e]>120&&(l+=4);let u=Math.max(3.2,Math.sqrt(l/r)),d=Math.min(t/i.width,n/i.height),f=[];for(let e=0,t=2;t<i.height-1;t+=u*.87,e++)for(let n=2+e%2*u*.5;n<i.width-1;n+=u)c(n,t)&&f.push([(n-i.width/2)*d,(i.height/2-t)*d]);return{spots:f,gap:u*d}}function g3({kind:e,before:t,words:n,whole:i,aspect:a,colours:o}){let s=u3(i,e),c=23,l=()=>(c=c*16807%0x7fffffff)/0x7fffffff,u=f3.from.z-p3,d=Math.tan(H.degToRad(f3.lens/2))*u,f=d*a,p=f3.from.x,m=a<.8,h=[],g=[],_=[],v=[],y=[],b=(e,t,n,r,i,a,o,s=0,c=1.1,l=0)=>{h.push(e.x,e.y,e.z),g.push(t.x,t.y,t.z),_.push(n.r,n.g,n.b),v.push(r,i,a,o),y.push(s,c,l)},x=e=>new F().setHex(e,B),S=[],C=[],ee=new V,w=(e,t,n)=>{let r=new V(e.x*.86+p*.14,0,e.z+6);for(let i=0;i<12;i++)b(r,e,n.clone().lerp(new F(1,.8,.5),.6),t,1.35,2.3-i*.14,1,i*.028)},T=(e,t,n,r,i,a,o=1)=>{let s=new V(e,t,p3+(l()-.5)*26),[c,u]=[x(i),x(a)];S.push({at:s,when:n,colour:c}),C.push({rise:n-1.35,burst:n,large:o>1}),w(s,n,c);let d=Math.round((r===`ring`?60:r===`willow`?92:132)*(m?.75:1)),f=(r===`willow`?19:r===`ring`?25:29)*o*(m?.55:1),p=new D(.9+l()*.7,l()*.8,l()*3),h=r===`willow`?7:5;for(let e=0;e<d;e++){if(r===`ring`)ee.set(Math.cos(e/d*Math.PI*2),0,Math.sin(e/d*Math.PI*2)).applyEuler(p);else{let t=1-2*(e+.5)/d,n=Math.sqrt(1-t*t);ee.set(Math.cos(e*2.39996)*n,t,Math.sin(e*2.39996)*n)}let t=r===`double`&&e%3==0;ee.multiplyScalar(f*(t?.48:.92+l()*.14));let i=r===`willow`?3.6+l()*.8:2+l()*.6,a=r===`willow`?x(0xffc56a):t||r===`crackle`&&e%2?u:c;for(let e=0;e<h;e++)b(s,ee,a,n,i,(r===`willow`?1.9:2.7)*(m?.8:1)*(1-e*.12),0,e*(r===`willow`?.07:.034),r===`willow`?.85:1.2,r===`crackle`?1:r===`willow`?.45:.1)}};if(e===`new-year`){let e=(e,t,n,r,i,a=1)=>{for(let s of[-1,1])T(p+s*e*f,t,n,r,o[i%o.length],0xfff0c0,a)},t=33+d*.02;for(let n=0;n<5;n++)e(.14+n*.17,t+d*.05*n,s.sky[0]+1.9+n*.36,`crackle`,n,.62);let n=s.words-s.before-3.2;for(let t=0;t<3;t++)e(.78-t*.12,33+d*(.5-.1*t),s.before+3+n*t/3,t%2?`double`:`willow`,t+1,1.1);let r=s.greeting-s.words-1,i=Math.round(r/(m?1.7:1.25));for(let t=0;t<i;t++)e(.62+.24*(t*.618%1),33+d*(.12+.6*(t*.382%1)),s.words+1.2+r*t/i,[`willow`,`ball`,`ring`,`double`][t%4],t,t%4==1?1.15:.95)}else{let e=[`ball`,`ring`,`double`,`willow`,`crackle`],[t,n]=[s.sky[0]+(i?2.4:1.7),s.words-1.4],r=Math.round((n-t)*(m?1.7:2.3));for(let i=0;i<r;i++){let a=i/(r-1),s=t+(n-t)*(1-(1-a)**1.35),c=i*.618%1*2-1;T(p+c*f*.74,33+d*(.3+.42*l())*(1-Math.abs(c)*.22),s,e[(i*2+ +(i%5==0))%e.length],o[i%o.length],o[(i*3+1)%o.length],i%6==5?1.25:1)}}let E=(e,t,n,r,i,a,o,s)=>{let{spots:c,gap:u}=h3(e,f*2*i,d*a,o),h=e.flatMap((n,i)=>(m?[-.3,.3]:[-.55,-.18,.18,.55]).map((n,a)=>({x:p+n*f*(m?1:.95),y:r+((e.length-1)/2-i)*d*.2,when:t+a*.16+i*.35})));for(let e of h){let t=new V(e.x,e.y,p3);S.push({at:t,when:e.when,colour:x(s[1])}),C.push({rise:e.when-1.35,burst:e.when,large:!0}),w(t,e.when,x(s[1]))}for(let[e,t]of c){let i=new V(p+e,r+t,p3),a=h.reduce((e,t)=>Math.hypot(e.x-i.x,(e.y-i.y)*1.6)<Math.hypot(t.x-i.x,(t.y-i.y)*1.6)?e:t),o=x(l()<.78?s[0]:l()<.6?s[1]:s[2]);b(new V(a.x,a.y,p3),i,o,a.when,n+l()*1.3,Math.min(3,u*2.7),2,l()*.25,1,.55)}},te=m?n.tall:n.wide,O=33.5+d*(m?.42:.44),k=[0xffb83d,0xffe9b0,0xff7a4a];if(e===`new-year`?(E(t,s.before,s.words-s.before-2.6,O,m?.8:.5,.42,m?800:1100,[0x9fc4ff,0xe8f1ff,7310847]),E(te,s.words,s.dawn[0]+2-s.words,O,m?.88:.66,.62,m?1200:1900,k)):E(te,s.words,s.greeting+(i?3.2:2.6)-s.words,O,m?.86:.74,m?.62:.46,m?1100:1700,k),e===`christmas`)for(let[e,t]of(m?[-.6,.6]:[-.86,.86,-.7,.7]).entries())T(p+t*f,33+d*(.16+e%3*.1),s.words+1.8+e*.7,e%2?`willow`:`crackle`,o[e%o.length],0xfff0c0,.8);let ne=new st,A=(e,t,n)=>ne.setAttribute(e,new oe(t,n));A(`position`,h,3),A(`way`,g,3),A(`tint`,_,3),A(`life`,v,4),A(`nature`,y,3);let j={uT:{value:-100},uHeight:{value:1}},M=new r(ne,new ge({uniforms:j,vertexShader:`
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
          p.y -= ${(m3/2).toFixed(2)} * held * held * 0.55;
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
      }`,blending:2,transparent:!0,depthWrite:!1}));M.frustumCulled=!1,M.renderOrder=8;let re=new or;return M.onBeforeRender=e=>j.uHeight.value=e.getDrawingBufferSize(re).y,{points:M,bangs:C,set:e=>j.uT.value=e,flash(e,t){t.setRGB(0,0,0);for(let n of S){let r=e-n.when;if(r<0||r>2.4)continue;let i=Math.exp(-r*2.6)*.24;t.r+=n.colour.r*i,t.g+=n.colour.g*i,t.b+=n.colour.b*i}let n=Math.max(t.r,t.g,t.b);return n>.34?t.multiplyScalar(.34/n):t}}}var _3=`"Yellowtail", "Hanken Grotesk Variable", cursive`;function e6(){let e=document.createElement(`canvas`);[e.width,e.height]=[192,128];let t=e.getContext(`2d`);t.fillStyle=`#f3e4c4`,t.fillRect(0,0,192,128),t.strokeStyle=`#b89a66`,t.lineWidth=4,t.strokeRect(2,2,188,124),t.beginPath(),t.moveTo(0,128),t.lineTo(80,60),t.moveTo(192,128),t.lineTo(112,60),t.stroke(),t.fillStyle=`#e8d3a6`,t.beginPath(),t.moveTo(0,0),t.lineTo(96,76),t.lineTo(192,0),t.fill(),t.stroke(),t.fillStyle=`#b8272f`,t.beginPath(),t.arc(96,72,13,0,7),t.fill();let n=new z(e);return n.colorSpace=me,new N(new an(.98,.65,.04),new o({map:n,color:0xe6e0d4}))}function t6(e){let t=15.1+H.clamp(1.7+.3*[...e].length,2.6,5),n=t+7.4;return{caught:1.5,ride:[0,8.8],drop:[8.7,10.1],tree:[10,12.2],spark:[12.2,15.1],write:[15.1,t],words:t+.2,heart:t+.8,fall:n,from:n+.8,home:[n+1.2,n+6.2],buttons:n+5.6,end:n+32,still:t+3.4}}var n6=-52,r6=new V(0,1,0);function i6({name:e,words:t,aspect:n,home:i,tree:a}){let o=t6(e),s=41,c=()=>(s=s*16807%0x7fffffff)/0x7fffffff,l=Math.tan(H.degToRad(f3.lens/2))*(f3.from.z-n6),u=l*n,d=f3.from.x,f=n<.8,p=(e,t,n)=>new V(e,t,n),m=p(a.start.x-5.5,a.end.y+4,a.start.z+4.5),h=new L([p(i.x-24,17,i.z+20),p(i.x-5,14.5,i.z+9),p((i.x*2+m.x)/3,13,i.z+5),p((i.x+m.x*2)/3,13.2,i.z+3),m],!1,`centripetal`),g=new L([m,p(m.x+12,m.y+2.5,m.z+1),p(m.x+34,m.y+14,m.z-14),p(m.x+62,m.y+34,m.z-60)],!1,`centripetal`),_=e=>H.smootherstep(e,o.ride[0]-1.6,o.ride[1]),v=a.end.clone().addScaledVector(r6,.6),y=33.5+l*(f?.24:.23),b=o3(e,_3,u*2*(f?.8:.58),l*(f?.4:.52),f?1200:1900),x=e=>p(d+e.x,y+e.y,n6),S=x(b.path[0]),C=new L([v,v.clone().add(p(3,9,0)),p(S.x-14,S.y*.62,-18),p(S.x-9,S.y-5,-42),S],!1,`centripetal`),ee=e=>{if(e<o.spark[1])return C.getPoint(H.smootherstep(e,...o.spark));let t=H.clamp((e-o.write[0])/(o.write[1]-o.write[0]),0,1);return x(b.path[Math.round(t*(b.path.length-1))])},[w,T,E,te,O]=[[],[],[],[],[]],k=(e,t,n,r,i,a,o,s=0,l=0)=>{w.push(e.x,e.y,e.z),T.push(t.x,t.y,t.z),E.push(n.r,n.g,n.b),te.push(r,i,a,o),O.push(s,l,c())},ne=e=>new F().setHex(e,B),A=[0xffb83d,0xffc860,0xffe9b0].map(ne),j=p(0,0,0),M=()=>A[c()<.6?0:c()<.6?1:2],re=o.write[1]-o.write[0];for(let e of b.dots)k(x(e),j,M(),o.write[0]+e.at*re,0,Math.min(3.1,b.gap*2.6),1);let ie=h3([t],u*2*(f?.74:.36),l*.2,f?700:900),ae=y+l*(f?.4:.42);for(let[e,t]of ie.spots)k(p(d+e,ae+t,n6),j,ne(c()<.8?0xffe2b0:0xffffff),o.words+c()*.9,0,Math.min(2,ie.gap*2.4),1);let se=(e,t,n,r)=>{for(let i=0;i<e;i++){let a=t+(n-t)*(i+c())/e,o=ee(a);k(o,p((c()-.5)*r,(c()-.7)*r,(c()-.5)*r),M(),a,.7+c()*.9,.9+c()*1.3,2)}};se(320,...o.spark,5),se(f?420:640,...o.write,8);for(let e of[9,5,2.6])k(j,j,ne(0xffdf9a),0,0,e,3);let ce=f?[{x:d+u*.5,y:y-l*.33,when:o.heart,reach:11},{x:d-u*.55,y:y-l*.3,when:o.heart+.9,reach:7}]:[{x:d+u*.74,y:y+l*.16,when:o.heart,reach:17},{x:d-u*.76,y:y+l*.02,when:o.heart+.9,reach:10}];for(let{x:e,y:t,when:n,reach:r}of ce){let i=p(e,t,n6);for(let e of[1,.62])for(let t=0;t<64*e;t++){let a=t/(64*e)*Math.PI*2,o=p(16*Math.sin(a)**3,13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a),0).multiplyScalar(r/16*e);for(let t=0;t<4;t++)k(i,o,ne(e===1?0xff3f68:0xff9ab0),n,3+c()*.7,(f?1.9:2.5)*(1-t*.15),0,t*.045,2.1)}}let le=[0xff4a3d,4054148,5941759,0xffc24a,0xff6fc3,0xb57bff,4251856],N=[],P=[],ue=(e,t,n,r,i,a,o)=>{let s=p(e,t,-60);P.push({when:n,colour:a}),N.push({rise:n-1.2,burst:n,large:r>24});for(let r=0;r<26;r++){let i=r/26;k(p(e*.9+d*.1+(e-d)*.1*i+Math.sin(i*16)*.2,t*(1-(1-i)**1.8),-60),p(0,-1.5,0),A[1],n-1.2+i*1.2,.5,1.7,2)}let l=Math.round((i===`ring`?54:i===`willow`?80:112)*(f?.75:1)),u=new D(.9+c()*.6,c()*.8,c()*3),m=i===`willow`?6:4;for(let e=0;e<l;e++){let t=1-2*(e+.5)/l,d=Math.sqrt(1-t*t),h=i===`ring`?p(Math.cos(e/l*Math.PI*2),0,Math.sin(e/l*Math.PI*2)).applyEuler(u):p(Math.cos(e*2.39996)*d,t,Math.sin(e*2.39996)*d),g=i===`double`&&e%3==0;h.multiplyScalar(r*(g?.45:.92+c()*.14));let _=i===`willow`?A[0]:g?o:a;for(let e=0;e<m;e++)k(s,h,_,n,(i===`willow`?3.4:2.1)+c()*.6,(f?1.9:2.5)*(1-e*.13),0,e*(i===`willow`?.07:.04),i===`willow`?1:1.5)}},de=[`ball`,`willow`,`double`,`ring`],[fe,pe]=[o.words+.5,o.fall-.9],me=f?9:13;for(let e=0;e<me;e++){let t=e/(me-1),n=e%2?1:-1,r=e*.618%1,[i,a]=f?[d+n*u*(.25+.5*c()),e%3?y+l*(.52+.18*r):y-l*(.26+.12*r)]:[d+n*u*(.6+.3*c()),y+l*(.02+.52*r)];ue(i,a,fe+(pe-fe)*t**.9,(f?11:17)*(.85+.35*c()),de[e%4],ne(le[e%7]),ne(le[(e*3+2)%7]))}for(let[e,t]of(f?[-.45,.45,0]:[-.72,.72,-.3,.32,0]).entries())ue(d+t*u,y+l*(f?.34:.3)-Math.abs(t)*l*.12,o.fall+.25+e*.22,f?17:29,e%2?`double`:e===4?`willow`:`ball`,ne(le[e*2%7]),ne(0xffe9b0));let he=new st,_e=(e,t,n)=>he.setAttribute(e,new oe(t,n));_e(`position`,w,3),_e(`way`,T,3),_e(`tint`,E,3),_e(`life`,te,4),_e(`nature`,O,3);let et={uT:{value:-100},uHeight:{value:1},uPen:{value:new V},uPenOn:{value:0},uFall:{value:o.fall}},tt=new r(he,new ge({uniforms:et,vertexShader:`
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
      }`,blending:2,transparent:!0,depthWrite:!1}));tt.frustumCulled=!1,tt.renderOrder=8;let nt=new or;tt.onBeforeRender=e=>et.uHeight.value=e.getDrawingBufferSize(nt).y;let rt=new V;return{points:tt,cues:o,bangs:N,set(e){et.uT.value=e,et.uPenOn.value=H.smoothstep(e,o.spark[0],o.spark[0]+.3)*(1-H.smoothstep(e,o.write[1],o.write[1]+.35)),et.uPenOn.value&&et.uPen.value.copy(ee(e))},flash(e,t){let n=.07*H.smoothstep(e,o.write[0],o.write[0]+1.5)*(1-H.smoothstep(e,o.fall+4,o.fall+8));t.setRGB(n,n*.72,n*.3);for(let n of ce)if(e>n.when){let r=Math.exp(-(e-n.when)*1.6)*.16;t.r+=r,t.g+=r*.25,t.b+=r*.4}for(let n of P){let r=e-n.when;if(r<0||r>2.4)continue;let i=Math.exp(-r*2.4)*.2;t.r+=n.colour.r*i,t.g+=n.colour.g*i,t.b+=n.colour.b*i}let r=Math.max(t.r,t.g,t.b);return r>.34?t.multiplyScalar(.34/r):t},santa(e,t,n){if(e<o.drop[1]+.2){let r=_(e);return h.getPointAt(r,t),t.y+=Math.sin(e*1.7)*.25,n.copy(t).add(h.getTangentAt(Math.min(1,r+.02))),!0}let r=((e-o.drop[1]-.2)/4.6)**2;return r>=1?!1:(g.getPointAt(r,t),t.y+=Math.sin(e*1.7)*.25*(1-r),n.copy(t).add(g.getTangentAt(r)),!0)},follow(e,t,n){let r=_(e);h.getPointAt(r,rt);let i=h.getTangentAt(r),a=H.smootherstep(e,3.4,7.6),o=H.lerp(.95,2.8,a),s=H.lerp(f?13:9.5,f?17:13.5,a);t.copy(rt).addScaledVector(i,Math.cos(o)*s).add(p(-i.z,0,i.x).multiplyScalar(Math.sin(o)*s)),t.y+=H.lerp(3.2,5.6,a),n.copy(rt).addScaledVector(i,H.lerp(f?.6:2,f?2.6:6,a)).addScaledVector(r6,H.lerp(1.5,-1.4,a))}}}var a6=e=>[...e.normalize(`NFC`).replace(/[^\p{L}\p{M}\u200d .'’-]/gu,``).replace(/\s+/g,` `).trim()].slice(0,18).join(``).trim(),o6=e=>[...e.normalize(`NFC`).replace(/[^\p{L}\p{M}\p{N}\p{Extended_Pictographic}\u200d\ufe0f ,.!?'’&()+-]/gu,``).replace(/\d{5,}/g,``).replace(/([.])(?=[^\s.])/g,`. `).replace(/\s+/g,` `).trim()].slice(0,70).join(``).trim();function s6(){let{year:e,month:t,day:n}=e4();return t===1?{kind:`new-year`,year:e}:n>25?{kind:`new-year`,year:e+1}:{kind:`christmas`,year:e}}function c6({to:e,from:t,line:n,kind:r,year:i},a){let o=new URLSearchParams({wish:e});return t&&o.set(`from`,t),n&&o.set(`line`,n),r===`new-year`&&o.set(`year`,String(i)),`${a}/#${o.toString().replace(/\+/g,`%20`)}`}function l6(e){if(!e.startsWith(`#wish=`))return null;let t=new URLSearchParams(e.slice(1)),n=a6(t.get(`wish`)??``);if(!n)return null;let r=Number(t.get(`year`)),i=Number.isInteger(r)&&r>2025&&r<2100;return{to:n,from:a6(t.get(`from`)??``),line:o6(t.get(`line`)??``),...i?{kind:`new-year`,year:r}:{kind:`christmas`,year:s6().year}}}var u6=(e,t,n)=>Date.UTC(e,t-1,n)-198e5,d6=864e5,f6=3e5;function p6(e=Date.now()){let t=new Date(e).getUTCFullYear();return[t-1,t,t+1].flatMap(e=>[{kind:`christmas`,at:u6(e,12,25),year:e},{kind:`new-year`,at:u6(e+1,1,1),year:e+1}]).find(t=>e<t.at+d6)}var m6={christmas:{before:`Christmas in`,words:()=>({wide:[`Merry Christmas`],tall:[`Merry`,`Christmas`]}),greeting:()=>`Merry Christmas, from Sahan`,colours:[0xff4a3d,4054148,0xffc24a,5941759,0xff6fc3,0xf4f7ff]},"new-year":{before:`New Year in`,words:e=>({wide:[`Happy New Year`,String(e)],tall:[`Happy`,`New Year`,String(e)]}),greeting:e=>`Happy ${e}, from Sahan`,colours:[0xffc24a,5941759,0xb57bff,0xf4f7ff,4251856,0xff6fc3]}},Q=e=>document.getElementById(e);function h6({city:e,sound:t,free:n,clear:r,restore:i}){if(!i4())return;let a=document.documentElement,[o,s,c]=[Q(`soon`),Q(`count`),Q(`greeting`)],l=null,u=null,d=e=>`${e.kind}-${e.year}`,f=e=>{try{return localStorage.getItem(`party`)===d(e)}catch{return!1}};function p(n,f,p=null){if(l)return;if(l=n,u=p,!p&&n.at&&Date.now()>n.at-f6)try{localStorage.setItem(`party`,d(n))}catch{}t.carol(!1),t.hush(!0),r(),a.classList.add(`showing`),o.hidden=!0,c.querySelector(`p`).textContent=p?[p.line?`“${p.line}”`:`${m(p)}, ${p.to}.`,p.from&&`From ${p.from}`].filter(Boolean).join(` `):m6[n.kind].greeting(n.year),Q(`greeting-wish`).textContent=p?.from?`Send one back`:`Send a wish`;let{wide:h,tall:g}=m6[n.kind].words(n.year),_=n.kind===`new-year`?{wide:[p?.to??String(n.year)],tall:[p?.to??String(n.year)]}:p?{wide:[h[0],p.to],tall:[...g.slice(0,2),p.to]}:{wide:[...h],tall:[...g]},v=``,y=!1;s.classList.toggle(`is-low`,n.kind===`new-year`),e.startShow({kind:n.kind,...n.kind===`new-year`?{before:[p?`Happy ${n.year}`:String(n.year-1)]}:{},words:_,colours:[...m6[n.kind].colours],whole:f,onTime(e,r){let i=f&&e<0&&e>=-10?String(Math.ceil(-e)):``;i!==v&&(v=i,s.textContent=i,s.getAnimations().forEach(e=>e.cancel()),i&&s.animate([{opacity:0,scale:1.35},{opacity:1,scale:1,offset:.22},{opacity:1,scale:1,offset:.7},{opacity:0,scale:.86}],{duration:1e3,easing:`ease-out`,fill:`forwards`})),!y&&e>=r.words+.8&&(y=!0,t.chorus(n.kind===`new-year`)),c.classList.toggle(`is-on`,e>=r.greeting&&e<r.home+2)},onEnd(){l=null,u=null,Q(`greeting-wish`).textContent=`Send a wish`,t.hush(!1),s.textContent=``,c.classList.remove(`is-on`),a.classList.remove(`showing`),i(),D()}}),Q(`show-stop`).focus({preventScroll:!0})}let m=e=>e.kind===`christmas`?`Merry Christmas`:`Happy ${e.year}`,h=``;try{h=localStorage.getItem(`wish-told`)??``}catch{}function g(e){if(e.kind===`new-year`)return p({kind:e.kind,at:0,year:e.year},!1,e);h=h===`letter`||!h&&Math.random()<.5?`fireworks`:`letter`;try{localStorage.setItem(`wish-told`,h)}catch{}h===`letter`?ee(e):p({kind:e.kind,at:0,year:e.year},!1,e)}let[_,v,y,b]=[Q(`post`),Q(`envelope`),Q(`paper`),Q(`show-stop`)],x=matchMedia(`(prefers-reduced-motion: reduce)`).matches,S=e=>new Promise(t=>setTimeout(t,e)),C=0;async function ee(n){if(l)return;l={kind:n.kind,at:0,year:n.year},u=n;let s=++C,d=m(n);if(t.carol(!1),t.hush(!0),r(),o.hidden=!0,a.classList.add(`showing`,`telling`),Q(`post-hint`).textContent=`Open your letter`,v.style.transform=``,Q(`envelope-to`).textContent=n.to,Q(`envelope-from`).textContent=n.from?`from ${n.from}`:``,Q(`paper-dear`).textContent=`Dear ${n.to},`,Q(`paper-line`).textContent=n.line||`${d}! Now look up at the sky.`,Q(`paper-from`).textContent=n.from||`A friend`,c.querySelector(`p`).textContent=n.from?`From ${n.from}`:`${d}, ${n.to}`,Q(`greeting-wish`).textContent=n.from?`Send one back`:`Send a wish`,_.className=`post`,_.getAnimations({subtree:!0}).forEach(e=>e.cancel()),await Promise.race([document.fonts.load(`96px ${_3}`,n.to),S(3e3)]).catch(()=>null),s!==C)return;_.hidden=!1,v.focus({preventScroll:!0});let f=!1;e.startTale({name:n.to,words:d,onTime(e,t){c.classList.toggle(`is-on`,e>=t.from||x&&e>0),a.classList.toggle(`told`,e>=t.buttons||x&&e>0),e<t.buttons||f||(f=!0,b.textContent=`Look around the city`)},onEnd(){C++,l=null,u=null,_.hidden=!0,b.textContent=`Skip`,t.hush(!1),c.classList.remove(`is-on`),a.classList.remove(`showing`,`telling`,`told`),Q(`greeting-wish`).textContent=`Send a wish`,i(),D()}})}let w=null;v.addEventListener(`click`,async()=>{if(w)return w();if(_.classList.contains(`is-open`))return;let n=C;_.classList.add(`is-open`),Q(`post-hint`).textContent=``,t.on||Q(`sound`).click(),t.serenade();let r=2600+y.textContent.length*45;if(await Promise.race([S(r),new Promise(e=>setTimeout(()=>w=e,900))]),w=null,n!==C||(_.classList.replace(`is-open`,`is-closed`),await S(x?0:750),n!==C))return;e.sendLetter();let i=v.getBoundingClientRect(),a=performance.now(),o=t=>{if(n!==C)return;let r=x?1:Math.min(1,(t-a)/1500),s=r*r*(3-2*r),{x:c,y:l}=e.santaOnScreen(),[u,d]=[c-(i.left+i.width/2),l-(i.top+i.height/2)];if(v.style.transform=`translate(${u*s}px, ${d*s-Math.sin(s*Math.PI)*60}px) rotate(${s*14}deg) scale(${1-.93*s})`,r<1)return void requestAnimationFrame(o);_.hidden=!0,v.style.transform=``,b.focus({preventScroll:!0})};requestAnimationFrame(o)}),b.addEventListener(`click`,()=>e.stopShow()),addEventListener(`keydown`,t=>t.key===`Escape`&&l&&e.stopShow());let T=null,E=!1;function D(){if(l)return;if(se){if(!n()||!a.classList.contains(`arrived`)||document.hidden)return;let e=se;se=null,setTimeout(()=>n()&&!l&&g(e),900);return}let e=Date.now(),t=p6(e),r=t.at-e,i=r<=0;if(r<=1e4&&r>0&&!document.hidden){if(n())return p(t,!0);T=t}let s=T&&i&&!n();if(o.hidden=a.classList.contains(`opening`)||!(r>0&&r<=f6||s),!o.hidden){let e=Math.ceil(r/1e3);Q(`soon-text`).textContent=r>0?`${m6[t.kind].before} ${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`:`It’s midnight`,Q(`soon-watch`).hidden=n(),Q(`soon-watch`).textContent=r>0?`Watch from the city`:`See the fireworks`}i&&!f(t)&&!E&&n()&&a.classList.contains(`arrived`)&&!a.classList.contains(`opening`)&&!document.hidden&&(E=!0,setTimeout(()=>{E=!1,T=null,n()&&!l&&p(t,!1)},2200))}Q(`soon-watch`).addEventListener(`click`,()=>{let e=T;T=null,r(),e&&Date.now()>e.at&&p(e,!1),D()});let te=e=>{let t=p6();if(t.kind===e)return t;let{year:n,month:r}=e4();return{kind:e,at:0,year:e===`new-year`&&r!==1?n+1:n}};Q(`again`).addEventListener(`click`,()=>p(te(`christmas`),!0)),Q(`again-new-year`).addEventListener(`click`,()=>p(te(`new-year`),!0)),Q(`greeting-again`).addEventListener(`click`,()=>{let[t,n]=[l,u];e.stopShow(),n?g(n):t&&p(t,!1)});let O=Q(`wish`),[k,ne,A,j]=[Q(`wish-to`),Q(`wish-from`),Q(`wish-line`),Q(`wish-note`)],[M,re]=[Q(`wish-letter`),Q(`wish-copy`)],ie=(e=``)=>{j.textContent=e||(s6().kind===`christmas`?`It arrives as a letter from Santa or in fireworks.`:`It arrives in the New Year fireworks.`),j.classList.toggle(`is-said`,!!e),j.classList.remove(`is-link`)},ae=()=>{M.classList.remove(`is-sealed`),re.textContent=`Copy the link`,k.removeAttribute(`aria-invalid`),ie()},oe=()=>{let e=a6(k.value);return e||(ie(`Write their name first.`),k.setAttribute(`aria-invalid`,`true`),k.focus()),e?{to:e,from:a6(ne.value),line:o6(A.value),...s6()}:null};document.querySelectorAll(`[data-wish]`).forEach(t=>t.addEventListener(`click`,()=>{let t=l&&u;l&&e.stopShow(),r(!1),t&&([k.value,ne.value]=[t.from,t.to]);let n=s6();A.placeholder=`${n.kind===`christmas`?`Merry Christmas`:`Happy ${n.year}`}! Or write a line of your own.`,ae(),O.showModal(),k.focus()})),Q(`wish-close`).addEventListener(`click`,()=>O.close()),O.addEventListener(`click`,e=>e.target===O&&O.close()),Q(`wish-form`).addEventListener(`input`,()=>{/\n/.test(A.value)&&(A.value=A.value.replace(/\s*\n\s*/g,` `)),ae()}),A.addEventListener(`keydown`,e=>{e.key!==`Enter`||e.isComposing||(e.preventDefault(),ne.focus())}),Q(`wish-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=oe();if(!t)return;let n=c6(t,document.body.dataset.site);try{await navigator.clipboard.writeText(n),M.classList.add(`is-sealed`),re.textContent=`Copied`,ie(`Now send it to ${t.to}.`)}catch{ie(n),j.classList.add(`is-link`),getSelection()?.selectAllChildren(j)}}),Q(`wish-whatsapp`).addEventListener(`click`,e=>{let t=oe();if(!t)return e.preventDefault();e.currentTarget.href=`https://wa.me/?text=${encodeURIComponent(`${t.kind===`christmas`?`Merry Christmas`:`Happy New Year`}, ${t.to}! ${c6(t,document.body.dataset.site)}`)}`}),Q(`wish-see`).addEventListener(`click`,()=>{let e=oe();e&&(O.close(),g(e))});let se=l6(location.hash);addEventListener(`hashchange`,()=>se=l6(location.hash)??se),setInterval(D,500),D();let ce=Q(`carol`),le=()=>{t.carol(!t.singing,()=>ce.textContent=`Play “Silent Night”`),ce.textContent=t.singing?`Stop the music`:`Play “Silent Night”`};ce.addEventListener(`click`,le);let{month:N,day:P}=e4(),ue=N===12?Math.min(25,P):25,de=ue,fe=Q(`present`),pe=t=>{de=t,e.openGift(),fe.hidden=!1,Q(`present-day`).textContent=`${t} December`,Q(`present-text`).textContent=a3[t-1],Q(`present-open`).textContent=t>1?`Open the one before`:`Back to today’s`,fe.getAnimations().forEach(e=>e.cancel()),fe.animate([{opacity:0,translate:`0 10px`},{opacity:1,translate:`0 0`}],{duration:700,easing:`ease-out`})},me=()=>pe(fe.hidden?ue:de>1?de-1:ue);return Q(`present-open`).addEventListener(`click`,me),{sing:le,unwrap:me,leave(){t.singing&&le(),fe.hidden=!0,Q(`present-open`).textContent=`Open today’s present`},get playing(){return!!l}}}var g6=864e5,_6=40,eb=`https://api.github.com`,tb=e=>document.getElementById(e),nb=e=>Math.floor((e+198e5)/g6),rb=e=>Math.floor((e+3)/7),ib=(e,t)=>new Date(e*g6).toLocaleDateString(`en-GB`,{timeZone:`UTC`,...t}),ab=(e,t)=>`${e} ${t}${e===1?``:`s`}`;function ob(e){let t=nb(Date.now())-nb(e);return t<=0?`Today`:t===1?`Yesterday`:t<14?`${t} days ago`:t<60?`${Math.round(t/7)} weeks ago`:`${Math.round(t/30.4)} months ago`}var sb=matchMedia(`(prefers-reduced-motion: reduce)`).matches,cb=null,lb=()=>document.querySelectorAll(`#exhibits video`).forEach(e=>e.pause());function ub(){if(cb)return cb();let{owner:e,taken:t,projects:n,history:r}=JSON.parse(tb(`work-data`).textContent),i=tb(`work-list`),a=e=>i.querySelector(`[data-job="${e}"]`),o=()=>[...i.querySelectorAll(`.project`)],s=e=>document.querySelector(`[data-exhibit="${e}"]`),c=``,l=rb(nb(Date.now())),u=``,d=e=>{let t=Array(_6).fill(0);for(let n of e)for(let[e,i]of r[n].days){let n=rb(e)-l+_6-1;n>=0&&n<_6&&(t[n]+=i)}return t},f=e=>e.flatMap(e=>r[e].latest.map(t=>({...t,repo:e}))).sort((e,t)=>t.time-e.time),p=e=>e===0?0:e<3?1:e<8?2:e<20?3:4,m=({id:t,repos:n})=>{let r=a(t),i=f(n);r.querySelector(`.weeks`).replaceChildren(...d(n).map(e=>{let t=document.createElement(`i`);return t.dataset.level=String(p(e)),t})),r.querySelector(`.project-when`).textContent=ob(i[0].time),s(t).querySelector(`ol`).replaceChildren(...i.slice(0,3).map(t=>{let n=document.createElement(`li`),r=document.createElement(`a`);r.href=`https://github.com/${e}/${t.repo}/commit/${t.sha}`,r.target=`_blank`,r.rel=`noopener`,r.textContent=function(e){let t=e.replace(/^\uFEFF/,``).replace(/^\w+(\([^)]*\))?!?:\s+(?=\S)/,e=>/^(feat|fix|docs|chore|refactor|perf|test|style|build|ci)\b/i.test(e)?``:e).replace(/\s*\(#\d+\)$/,``);return t.charAt(0).toUpperCase()+t.slice(1)}(t.words);let i=document.createElement(`time`);return i.dateTime=new Date(t.time).toISOString(),i.textContent=ob(t.time),n.append(r,i),n}))},h=()=>{let e=n.filter(e=>!a(e.id).hidden),t=d(e.flatMap(e=>e.repos)),r=Math.max(1,...t);tb(`work-all`).replaceChildren(...t.map(e=>{let t=document.createElement(`i`);return t.style.height=e?`${Math.max(10,Math.sqrt(e/r)*100)}%`:`2px`,t}));let i=[];for(let e=0;e<_6;e++){let t=(l-_6+1+e)*7-3;if(new Date(t*g6).getUTCDate()>7||e>38)continue;let n=document.createElement(`span`);n.style.gridColumn=`${e+1}`,n.textContent=ib(t,{month:`short`}),i.push(n)}tb(`work-months`).replaceChildren(...i);let o=`${ab(t.reduce((e,t)=>e+t,0),`change`)} in ${ab(e.length,`project`)} since ${ib((l-_6+1)*7-3,{month:`long`})}`;tb(`work-week`).textContent=o;let s=(e,n=``,r=t)=>{tb(`work`).style.setProperty(`--at`,String(e??0)),tb(`work`).classList.toggle(`pointing`,e!==null),tb(`work-week`).textContent=e===null?o:`${n?`${n}, week`:`Week`} of ${ib((l-_6+1+e)*7-3,{day:`numeric`,month:`long`})}: ${r[e]?ab(r[e],`change`):`nothing public`}`};tb(`work`).onpointermove=e=>{let t=e.target.closest(`.project`)?.querySelector(`.weeks`)??tb(`work-all`),r=t.getBoundingClientRect();if(e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top-8||e.clientY>r.bottom+8)return s(null);let i=Math.floor((e.clientX-r.left)/r.width*_6),a=n.find(e=>e.id===t.closest(`.project`)?.dataset.job);s(i,a&&t.closest(`.project`).querySelector(`b`).textContent,a&&d(a.repos))},tb(`work`).onpointerleave=()=>s(null)},g=e=>{u=e,document.querySelectorAll(`.kinds button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.kind===u))),o().forEach(e=>e.hidden=!!u&&e.dataset.kind!==u),h()};document.querySelectorAll(`.kinds button`).forEach(e=>e.addEventListener(`click`,()=>g(e.dataset.kind)));let _=(e,t)=>{let n=s(e),r=[...n.querySelectorAll(`.show-main > *`)];r.forEach((e,n)=>{e.hidden=n!==t,n===t&&!e.src&&(e.src=e.dataset.src),e instanceof HTMLVideoElement&&(e.poster||=e.dataset.poster,n===t&&!sb?e.play().catch(()=>{}):e.pause())}),n.querySelectorAll(`.dots button`).forEach((e,n)=>e.setAttribute(`aria-pressed`,String(n===t))),n.querySelector(`.show-words`).textContent=r[t].getAttribute(`alt`)??r[t].getAttribute(`aria-label`)},v=e=>{c&&(s(c).hidden=!0),lb(),c=e;let t=s(e);t.hidden=!1,o().forEach(t=>t.toggleAttribute(`data-on`,t.dataset.job===e)),tb(`desk`).style.setProperty(`--tint`,t.style.getPropertyValue(`--tint`)),_(e,0)};for(let{id:e}of n){let t=s(e);[...t.querySelectorAll(`.dots button`)].forEach((t,n)=>t.addEventListener(`click`,()=>_(e,n)));let n=t.querySelector(`.show-main`);n.addEventListener(`click`,()=>{let e=t.classList.toggle(`exhibit--close`);n.setAttribute(`aria-pressed`,String(e)),n.setAttribute(`aria-label`,e?`Step back`:`Look closer`)});let r=t.querySelector(`.show-main img`);a(e).querySelector(`img`).src=r.dataset.src,a(e).addEventListener(`click`,()=>{v(e),tb(`desk`).scrollTo({top:Math.max(0,tb(`exhibits`).getBoundingClientRect().top+tb(`desk`).scrollTop-24),behavior:sb?`auto`:`smooth`}),t.querySelector(`h3`).focus({preventScroll:!0})})}n.forEach(m),g(``);let y=n[0].id;v(y),cb=()=>v(c);let b=`As of ${ib(nb(t),{day:`numeric`,month:`long`})}`;tb(`work-fresh`).textContent=b;let x=async e=>{let t=sessionStorage.getItem(e);if(t)return JSON.parse(t);let n=await fetch(eb+e,{headers:{Accept:`application/vnd.github+json`},signal:AbortSignal.timeout(8e3)});if(!n.ok)throw Error(String(n.status));let r=await n.text();try{sessionStorage.setItem(e,r)}catch{}return JSON.parse(r)};(async()=>{let o=await x(`/users/${e}/events/public?per_page=100`),s=new Map;for(let n of o){let i=n.repo.name.split(`/`)[1];n.type===`PushEvent`&&n.actor.login===e&&n.payload.head&&r[i]&&Date.parse(n.created_at)>t&&!s.has(i)&&s.set(i,n.payload.head)}await Promise.all([...s].slice(0,4).map(async([n,i])=>{let a=await x(`/repos/${e}/${n}/commits?sha=${encodeURIComponent(i)}&per_page=30`),o=r[n],s=new Set(o.latest.map(e=>e.sha.slice(0,7))),c=a.map(t=>({sha:t.sha,time:Date.parse(t.commit.committer.date),words:t.commit.message.split(`
`)[0],mine:t.author?.login===e&&t.parents.length<2})).filter(e=>e.mine&&e.time>t&&!s.has(e.sha.slice(0,7)));o.latest=[...c,...o.latest].sort((e,t)=>t.time-e.time),c.forEach(e=>o.days.push([nb(e.time),1]))})),n.sort((e,t)=>f(t.repos)[0].time-f(e.repos)[0].time),s.size&&(n.forEach(e=>(m(e),i.append(a(e.id)))),h(),c===y&&!tb(`exhibits`).matches(`:hover, :focus-within`)&&v(n[0].id)),tb(`work-fresh`).textContent=`Up to date with GitHub`})().catch(()=>tb(`work-fresh`).textContent=b)}var db={C:[48,60,64,67],F:[41,60,65,69],G:[43,59,62,67],D:[50,60,66,69],A:[45,60,64,69],E:[52,59,64,68]};function fb(e,{eighth:t,each:n,beat:r=2,chorus:i=0}){let a=[],o=e=>a[e]??={at:e,notes:[],shake:0},s=0,c=0;return e.forEach(({line:e,chords:t,shake:a},l)=>{l===i&&(c=s);let u=s;for(let[t,n]of e)t&&o(u).notes.push([t+12,1.5,.05],[t+24,.5,.012]),u+=n;[...t].forEach((e,t)=>{if(e===`-`)return;let[i,...c]=db[e],l=s+t*n;o(l).notes.push([i+12,1.4,.026]);for(let e=r;e<n;e+=r)if(n%4||e%4==2)for(let t of c)o(l+e).notes.push([t,.7,.011]);else o(l+e).notes.push([i+12,1.4,.017]);if(a)for(let e=0;e<n;e+=r)o(l+e).shake=a*(e?.55:1)}),s=u}),{beats:a.filter(Boolean),length:s,chorus:c,eighth:t}}var pb=[[76,2],[76,2],[76,4],[76,2],[76,2],[76,4],[76,2],[79,2],[72,3],[74,1],[76,8],[77,2],[77,2],[77,3],[77,1],[77,2],[76,2],[76,2],[76,1],[76,1]],mb=fb([{line:[[67,2],[76,2],[74,2],[72,2],[67,6],[67,1],[67,1],[67,2],[76,2],[74,2],[72,2],[69,8],[69,2],[77,2],[76,2],[74,2],[71,8],[79,2],[79,2],[77,2],[74,2],[76,8],[67,2],[76,2],[74,2],[72,2],[67,8],[67,2],[76,2],[74,2],[72,2],[69,8],[69,2],[77,2],[76,2],[74,2],[79,2],[79,2],[79,2],[79,2],[81,2],[79,2],[77,2],[74,2],[72,4],[79,4]],chords:`CCCFFGGCCCCFFGGC`,shake:.35},{line:[...pb,[76,2],[74,2],[74,2],[76,2],[74,4],[79,4],...pb,[79,2],[79,2],[77,2],[74,2],[72,8]],chords:`CCCCFCDGCCCCFCGC`,shake:1}],{eighth:.165,each:8,chorus:1}),hb=[[79,3],[77,1],[76,2],[74,2],[72,2],[74,2],[76,2],[72,2],[74,1],[76,1],[77,1],[74,1],[76,3],[74,1],[72,2],[71,2],[72,4]],gb=fb([{line:hb,chords:`CCCCGCGC`,shake:.7},{line:hb,chords:`CCCCGCGC`,shake:.7},{line:[[74,3],[76,1],[77,2],[74,2],[76,3],[77,1],[79,2],[74,2],[76,1],[78,1],[79,2],[81,1],[83,1],[84,2],[83,2],[81,2],[79,4]],chords:`GGCGCCDG`,shake:.35},{line:[[79,3],[77,1],[76,2],[74,2],[72,2],[74,2],[76,2],[72,2],[81,1],[81,1],[81,1],[81,1],[79,3],[77,1],[76,2],[74,2],[72,4]],chords:`CCCCFCGC`,shake:1}],{eighth:.17,each:4}),_b=[[72,2],[72,1],[74,1],[72,1],[71,1],[69,2],[69,2],[69,2],[74,2],[74,1],[76,1],[74,1],[72,1],[71,2],[67,2],[67,2],[76,2],[76,1],[77,1],[76,1],[74,1],[72,2],[69,2],[67,1],[67,1],[69,2],[74,2],[71,2]],e8=fb([{line:[[0,4],[67,2]],chords:`-`,shake:0},{line:[..._b,[72,4],[67,2]],chords:`CFDGEAGC`,shake:.8},{line:[[72,2],[72,2],[72,2],[71,4],[71,2],[72,2],[71,2],[69,2],[67,4],[74,2],[76,2],[74,2],[72,2],[79,2],[67,2],[67,1],[67,1],[69,2],[74,2],[71,2],[72,4],[67,2]],chords:`CGDGCCGC`,shake:.35},{line:[..._b,[72,6]],chords:`CFDGEAGC`,shake:1}],{eighth:.19,each:6}),t8=fb([{line:[[0,6],[67,2]],chords:`-`,shake:0},{line:[[72,3],[72,1],[72,2],[76,2],[74,3],[72,1],[74,2],[76,2],[72,3],[72,1],[76,2],[79,2],[81,6],[81,2],[79,3],[76,1],[76,2],[72,2],[74,3],[72,1],[74,2],[76,2],[72,3],[69,1],[69,2],[67,2],[72,6],[81,2]],chords:`CGCFCGFC`,shake:0},{line:[[79,3],[76,1],[76,2],[72,2],[74,3],[72,1],[74,2],[81,2],[79,3],[76,1],[76,2],[79,2],[81,6],[84,2],[79,3],[76,1],[76,2],[72,2],[74,3],[72,1],[74,2],[76,2],[72,3],[69,1],[69,2],[67,2],[72,8]],chords:`CGCFCGFC`,shake:0}],{eighth:.27,each:8}),n8=[mb,gb,e8],r8=e=>440*2**((e-69)/12),i8=9,a8=class{on=!1;playing=!1;audio=null;air;muffle;near;radio;song;songMuffle;songFrom=0;songNext=0;tune=n8[0];closeness=.7;nearby={};round=null;waiting=!1;hiss;dark=!1;where=`out`;timers={};beat=0;nextBeat=0;boil=null;away=!1;engine=null;constructor(){document.addEventListener(`visibilitychange`,()=>{document.hidden?this.audio?.suspend():(this.on||this.playing||this.singing)&&this.audio?.resume()})}ready(){if(this.audio)return void this.audio.resume();let e=this.audio=new AudioContext,t=e.createDynamicsCompressor();t.connect(e.destination),this.air=new GainNode(e,{gain:0}),this.muffle=new BiquadFilterNode(e,{type:`lowpass`,frequency:9e3}),this.air.connect(this.muffle).connect(t),this.near=new GainNode(e,{gain:0}),this.near.connect(t),this.song=new GainNode(e,{gain:0}),this.songMuffle=new BiquadFilterNode(e,{type:`lowpass`,frequency:12e3}),this.song.connect(this.songMuffle).connect(t),this.radio=new GainNode(e,{gain:0}),this.radio.connect(new BiquadFilterNode(e,{type:`highpass`,frequency:170})).connect(new BiquadFilterNode(e,{type:`lowpass`,frequency:2900})).connect(t),this.hiss=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.hiss.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let r=new AudioBufferSourceNode(e,{buffer:this.hiss,loop:!0}),i=new GainNode(e,{gain:.018}),a=new OscillatorNode(e,{frequency:.09});a.connect(new GainNode(e,{gain:.009})).connect(i.gain),r.connect(new BiquadFilterNode(e,{type:`lowpass`,frequency:420})).connect(i).connect(this.air),r.start(),a.start()}turn(e){this.on=e,e&&this.ready(),e&&this.away&&this.hum(),e?this.jingle():clearInterval(this.timers.song),clearInterval(this.timers.air),clearInterval(this.timers.places),e&&(this.timers.places=setInterval(()=>this.audio?.state===`running`&&!this.away&&this.life(),260)),e&&(this.timers.air=setInterval(()=>this.audio?.state===`running`&&(this.dark?this.cricket():Math.random()<.42&&this.bird()),900)),this.level(),!e&&!this.playing&&setTimeout(()=>!this.on&&!this.playing&&!this.singing&&void this.audio?.suspend(),700)}night(e){this.dark=e}place(e,t){this.where=e,this.playing&&!t&&this.play(!1),this.level()}level(){if(!this.audio)return;let e=this.audio.currentTime,t=this.where===`in`;this.air.gain.setTargetAtTime(this.on&&!this.away?t?.45:1:0,e,this.away?.25:.6),this.engine?.gain.gain.setTargetAtTime(this.on&&this.away?1:0,e,.5),this.muffle.frequency.setTargetAtTime(t?1900:9e3,e,.25),this.near.gain.setTargetAtTime(+!!this.on,e,.1);let n=!this.on||this.playing||this.singing||this.waiting?0:this.away?.6:this.where===`out`?this.closeness:this.where===`open`?.6:.4;this.song.gain.setTargetAtTime(n,e,n?.5:.2),this.songMuffle.frequency.setTargetAtTime(t&&!this.away?2400:12e3,e,.25),this.radio.gain.setTargetAtTime(this.playing?t?.5:.18:0,e,.2)}note(e,t,n,r,i,a=`sine`,o=t){let s=this.audio,c=new OscillatorNode(s,{type:a,frequency:t}),l=new GainNode(s,{gain:0});c.frequency.setValueAtTime(t,n),o!==t&&c.frequency.exponentialRampToValueAtTime(o,n+r),l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(i,n+Math.min(.012,r/4)),l.gain.exponentialRampToValueAtTime(1e-4,n+r),c.connect(l).connect(e),c.start(n),c.stop(n+r+.02)}puff(e,t,n,r,i,a=`lowpass`){let o=this.audio,s=new AudioBufferSourceNode(o,{buffer:this.hiss}),c=new GainNode(o,{gain:0});c.gain.setValueAtTime(r,t),c.gain.exponentialRampToValueAtTime(1e-4,t+n),s.connect(new BiquadFilterNode(o,{type:a,frequency:i})).connect(c).connect(e),s.start(t,Math.random()),s.stop(t+n)}bird(){let e=this.audio.currentTime+Math.random()*.4,t=2100+Math.random()*1700,n=.012+Math.random()*.02,r=2+Math.floor(Math.random()*4);for(let i=0;i<r;i++)this.note(this.air,t*(1+i%2*.12),e+i*.15,.1,n,`sine`,t*(i%2?.86:1.3))}cricket(){let e=this.audio.currentTime+Math.random()*.15;for(let[t,n,r]of[[4300,.011,0],[4750,.005,.4]])for(let i=0;i<4;i++)this.note(this.air,t,e+r+i*.055,.045,n)}space(e){this.away=e,e&&this.on&&this.hum(),e||this.rush(0),this.level()}hum(){if(this.engine||!this.audio)return;let e=this.audio,t=new GainNode(e,{gain:0});t.connect(e.destination);let n=new BiquadFilterNode(e,{type:`lowpass`,frequency:260});n.connect(t);for(let[t,r]of[[55,.05],[82.6,.035],[110.4,.02],[164.8,.012]]){let i=new OscillatorNode(e,{type:`triangle`,frequency:t});i.connect(new GainNode(e,{gain:r})).connect(n),i.start()}let r=new GainNode(e,{gain:0}),i=new AudioBufferSourceNode(e,{buffer:this.hiss,loop:!0});i.connect(new BiquadFilterNode(e,{type:`bandpass`,frequency:620,Q:.5})).connect(r).connect(t),i.start(),this.engine={gain:t,wind:r},this.level()}rush(e){this.engine&&this.audio&&this.engine.wind.gain.setTargetAtTime(e*e*.22,this.audio.currentTime,.12)}ping(){if(!this.on||!this.audio)return;let e=this.audio.currentTime+.02;this.note(this.near,880,e,1.6,.06),this.note(this.near,1320,e,1.1,.02)}step(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;this.puff(this.near,e,.09,.16,300+Math.random()*120),this.note(this.near,95+Math.random()*20,e,.08,.06,`sine`,60)}purr(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;for(let t=0;t<90;t++)this.puff(this.near,e+t*.042,.036,.05*Math.sin(t/90*Math.PI)*(Math.floor(t/22)%2?.65:1)+.001,210)}post(){if(!this.on||!this.audio)return;let e=this.audio.currentTime+1.3;this.puff(this.near,e,.16,.12,2600,`bandpass`),this.note(this.near,130,e+.42,.16,.12,`sine`,70)}jingle(e=this.tune,t=0){if(clearInterval(this.timers.song),this.round?.disconnect(),!i4())return;let n=this.audio,r=this.round=new GainNode(n);r.connect(this.song),this.tune=e,this.songFrom=n.currentTime+.25-t*e.eighth,this.songNext=e.beats.findIndex(e=>e.at>=t);let i=()=>{if(n.state===`running`)for(;;){let e=this.tune.beats[this.songNext],t=this.songFrom+e.at*this.tune.eighth;if(t>n.currentTime+3)return;if(t>=n.currentTime&&!this.waiting){for(let[n,i,a]of e.notes)this.note(r,r8(n),t,i,a);if(e.shake){for(let n of[3136,3951,5274])this.note(r,n*(.99+Math.random()*.02),t+Math.random()*.012,.15,.0045*e.shake);this.puff(r,t,.05,.011*e.shake,7e3,`highpass`)}}++this.songNext===this.tune.beats.length&&(this.songNext=0,this.songFrom+=this.tune.length*this.tune.eighth+i8,this.tune=n8[(n8.indexOf(this.tune)+1)%n8.length])}};i(),this.timers.song=setInterval(i,300)}hear(e,t){if(!this.on||!this.audio)return;let n=this.audio.currentTime;for(let[t,r]of Object.entries(e)){let e=this.nearby[t];if(!e&&r<.02)continue;let i=e??this.open(t);Math.abs(i.level-r)>.01&&i.gain.gain.setTargetAtTime(i.level=r,n,.5)}Math.abs(t-this.closeness)>.01&&(this.closeness=t,this.level())}open(e){let t=this.audio,n=new GainNode(t,{gain:0});n.connect(this.air);let r=(e,r,i,a,o=.7)=>{let s=new AudioBufferSourceNode(t,{buffer:e,loop:!0}),c=new GainNode(t,{gain:a});return s.connect(new BiquadFilterNode(t,{type:r,frequency:i,Q:o})).connect(c).connect(n),s.start(0,Math.random()),c};if(e===`waves`)for(let[e,n,i]of[[520,.1,.105],[1500,.035,.137]]){let a=r(this.hiss,`lowpass`,e,n*.55),o=new OscillatorNode(t,{frequency:i});o.connect(new GainNode(t,{gain:n*.45})).connect(a.gain),o.start()}else if(e===`market`)r(this.hiss,`bandpass`,520,.05,.9);else if(e===`train`)r(this.hiss,`lowpass`,150,.4);else if(e===`projector`){let e=t.createBuffer(1,Math.round(t.sampleRate/18),t.sampleRate),n=e.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=(Math.random()*2-1)*(Math.exp(-e/160)+.35*Math.exp(-Math.abs(e-n.length*.45)/120)+.03);r(e,`bandpass`,2300,.16,.8)}return this.nearby[e]={gain:n,level:0}}life(){let e=this.audio.currentTime+.03,t=e=>{let t=this.nearby[e];return t&&t.level>.03?t.gain:null},n=t(`market`);if(n){for(let t=0;t<2;t++)if(Math.random()<.75){let t=120+Math.random()*150,r=e+Math.random()*.2;for(let[e,i]of[[1,.016],[2,.012],[3.1,.009],[5,.004]])this.note(n,t*e,r,.13+Math.random()*.14,i,`triangle`,t*e*(.86+Math.random()*.25))}}n&&Math.random()<.03&&this.note(n,1900,e,.5,.012);let r=t(`arcade`);if(r&&Math.random()<.3){let t=[523,659,784,1047][Math.floor(Math.random()*4)],n=Math.random()<.6?1.25:.8;for(let i=0;i<3;i++)this.note(r,t*n**i,e+i*.075,.07,.012,`square`)}let i=t(`train`);if(i&&e>this.nextJoint){this.nextJoint=e+.76;for(let t of[0,.11,.3,.41])this.puff(i,e+t,.07,t===.11||t===.41?.2:.3,420)}let a=t(`cricket`);if(a&&e>this.nextBall&&(this.nextBall=e+5+Math.random()*5,this.puff(a,e,.07,.4,1100,`bandpass`),this.note(a,620,e,.06,.09,`triangle`,380),Math.random()<.6))for(let t=0;t<40;t++)this.puff(a,e+.5+Math.random()*1.5,.025,.05*Math.random(),1700,`bandpass`)}nextJoint=0;nextBall=0;tick(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;this.note(this.near,1250,e,.05,.016,`triangle`,900)}tock(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;this.note(this.near,880,e,.09,.05,`triangle`,900),this.note(this.near,440,e,.14,.04,`triangle`,700)}whoosh(e){if(!this.on||!this.audio)return;let t=this.audio,n=t.currentTime,r=new AudioBufferSourceNode(t,{buffer:this.hiss,loop:!0}),i=new BiquadFilterNode(t,{type:`bandpass`,frequency:260,Q:.8}),a=new GainNode(t,{gain:0});i.frequency.setValueAtTime(260,n),i.frequency.exponentialRampToValueAtTime(850,n+e*.45),i.frequency.exponentialRampToValueAtTime(240,n+e),a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(.075,n+e*.42),a.gain.linearRampToValueAtTime(0,n+e),r.connect(i).connect(a).connect(this.near),r.start(n,Math.random()),r.stop(n+e+.05)}chime(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;[72,76,79,84,88,91].forEach((t,n)=>this.note(this.near,r8(t+12),e+n*.085,1.1,.03))}twinkle(e){if(!this.on||!this.audio)return;let t=[84,88,91,93,96,100,103];this.note(this.near,r8(t[(e*3+(e>>2))%t.length]),this.audio.currentTime+Math.random()*.03,.7,.014)}serenade(){this.waiting=!1,this.on&&this.jingle(n8[2]),this.level()}hush(e){this.waiting=e,this.level()}chorus(e=!1){this.waiting=!1;let t=e?t8:n8[0];this.on&&this.jingle(t,t.chorus),this.level()}bell(e){if(!this.on||!this.audio||e<.02)return;let t=this.audio.currentTime+Math.random()*.03;for(let n of[2637,3136,3951,5274])this.note(this.near,n*(.99+Math.random()*.02),t+Math.random()*.02,.16+Math.random()*.1,.007*e);this.puff(this.near,t,.05,.014*e,7e3,`highpass`)}hoHoHo(){if(!this.on||!this.audio)return;let e=this.audio.currentTime+.05;for(let[t,n]of[196,175,156].entries())for(let[r,i]of[[1,.1],[2,.05],[3,.03],[4.1,.012]])this.note(this.near,n*r,e+t*.42,.34,i,`triangle`,n*r*.8)}strike(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;for(let[t,n,r]of[[.5,.05,5],[1,.09,4.2],[1.19,.05,3],[1.5,.035,2.4],[2,.04,2],[2.52,.02,1.2],[4.1,.012,.6]])this.note(this.near,233*t,e,r,n)}whistle(){if(!this.on||!this.audio)return;let e=700+Math.random()*500;this.note(this.near,e,this.audio.currentTime,1.1,.008,`sine`,e*2.1)}boom(e){if(!this.on||!this.audio)return;let t=this.audio.currentTime;this.puff(this.near,t,e?1.5:.9,e?.42:.26,e?260:380),this.note(this.near,85,t,.6,e?.2:.12,`sine`,34);for(let e=0;e<14;e++)this.puff(this.near,t+.45+Math.random()*1.1,.03,.018,4200,`highpass`)}carol(e,t){if(clearTimeout(this.timers.carol),this.box?.gain.setTargetAtTime(0,this.audio.currentTime,.15),this.box=null,this.singing=e,this.level(),!e){!this.on&&!this.playing&&setTimeout(()=>!this.on&&!this.playing&&!this.singing&&void this.audio?.suspend(),900);return}this.ready();let n=this.audio,r=this.box=new GainNode(n,{gain:.9});r.connect(n.destination);let i=e=>440*2**((e-69)/12),a=.31,o=[[67,3],[69,1],[67,2],[64,6],[67,3],[69,1],[67,2],[64,6],[74,4],[74,2],[71,6],[72,4],[72,2],[67,6],[69,4],[69,2],[72,3],[71,1],[69,2],[67,3],[69,1],[67,2],[64,6],[69,4],[69,2],[72,3],[71,1],[69,2],[67,3],[69,1],[67,2],[64,6],[74,4],[74,2],[77,3],[74,1],[71,2],[72,6],[76,6],[72,3],[67,1],[64,2],[67,3],[65,1],[62,2],[60,6]],s=[48,55,60,64],[c,l]=[[43,55,59,65],[41,53,57,60]],u=[s,s,s,s,c,c,s,s,l,l,s,s,l,l,s,s,c,c,s,s,s,c,s],d=n.currentTime+.15,f=d;for(let[e,t]of o)this.note(r,i(e+12),d,1.9,.085),this.note(r,i(e+24),d,.7,.022),d+=t*a;u.forEach((e,t)=>[0,1,2,3,2,1].forEach((n,o)=>this.note(r,i(e[n]+12),f+(t*6+o)*a,1.3,o?.02:.034))),this.timers.carol=setTimeout(()=>{this.carol(!1),t?.()},(d-f+1.6)*1e3)}singing=!1;box=null;bubble(e){if(this.boil?.stop(),this.boil=null,!e||!this.on||!this.audio)return;let t=new AudioBufferSourceNode(this.audio,{buffer:this.hiss,loop:!0}),n=new GainNode(this.audio,{gain:0});n.gain.linearRampToValueAtTime(.02,this.audio.currentTime+3),t.connect(new BiquadFilterNode(this.audio,{type:`bandpass`,frequency:1300,Q:.7})).connect(n).connect(this.near),t.start(),this.boil={stop:()=>t.stop()}}play(e){if(this.playing=e,e&&this.ready(),clearInterval(this.timers.radio),this.level(),!e){this.on||setTimeout(()=>!this.on&&!this.playing&&!this.singing&&void this.audio?.suspend(),900);return}this.nextBeat=this.audio.currentTime+.1;let t=()=>{for(this.nextBeat<this.audio.currentTime&&(this.nextBeat=this.audio.currentTime+.05);this.nextBeat<this.audio.currentTime+.5;)this.bar()};t(),this.timers.radio=setInterval(t,180)}bar(){let e=[[50,57,61,66],[47,54,57,62],[43,55,59,66],[45,55,59,64]],t=[74,76,78,81,83,81,78,76],n=e=>440*2**((e-69)/12),{beat:r,nextBeat:i}=this,a=e[Math.floor(r/8)%4],o=r%8;if((o===0||o===5)&&this.note(this.radio,n(a[0]),i,1.1,.2,`triangle`),o===0||o===3)for(let e of a.slice(1))this.note(this.radio,n(e),i+Math.random()*.012,1.6,.075,`triangle`);o%4==2&&this.puff(this.radio,i,.13,.06,1900,`highpass`),(o%2==0?Math.random()<.55:Math.random()<.25)&&this.note(this.radio,n(t[Math.floor(Math.random()*t.length)]),i,.9,.1,`sine`),this.beat++,this.nextBeat+=o%2?.36:.44}},o8=`hello@sahanpramuditha.com`,s8=e=>document.getElementById(e),c8=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),l8=function(e){return`/`+e},u8={},d8={},f8=function(e){return e.pathname.endsWith(`.css`)},p8=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},m8=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{t=l8(t,n);let r=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}(t),i=f8(r);return p8(u8,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?d8[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:c8,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete d8[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(d8[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},$=e=>document.getElementById(e),h8=document.documentElement,g8=JSON.parse($(`city-data`).textContent),_8=g8.filter(e=>e.tour&&e.open).sort((e,t)=>e.order-t.order),ex=new Map(g8.map(e=>[e.id,e])),tx=$(`panel`),nx=$(`places`),rx=$(`search`),ix=$(`card`),ax=$(`desk`),ox=new a8,sx=matchMedia(`(prefers-reduced-motion: reduce)`).matches,cx=`Sahan Pramuditha`,lx=null,ux,dx=null,fx=null,px=e=>e?`/${e}/`:`/`,mx=()=>{let e=location.pathname.replace(/^\/|\/$/g,``);return ex.has(e)?e:null};function hx(){if(f5)return{left:0,right:0,bottom:innerHeight-$(`photo`).getBoundingClientRect().top};if(r5&&innerWidth>760)return{left:innerWidth*.06,right:ix.offsetWidth+30,bottom:innerHeight*.14};if(innerWidth<=760){let e=tx.hidden?$(`intro`):ix.hidden?tx:ix;return{left:0,right:0,bottom:Math.max(0,innerHeight-e.getBoundingClientRect().top-30)}}return tx.hidden?{left:innerWidth*.08,right:0,bottom:innerHeight*.08}:{left:innerWidth*.2,right:0,bottom:innerHeight*.14}}function gx(e){let t=_8.findIndex(e=>e.id===dx);return t<0?_8[e>0?0:_8.length-1]:_8[(t+e+_8.length)%_8.length]}function _x(){for(let[e,t]of[[`previous`,-1],[`next`,1]]){let n=gx(t),r=$(e);r.href=px(n.id),r.dataset.place=n.id,delete r.dataset.room,r.querySelector(`b`).textContent=n.name;let i=ex.get(dx??``)?.open;r.hidden=_8.length<2&&(i||t<0),t>0&&(r.querySelector(`span`).textContent=i?`Next`:`Open now`)}}function e5(e,{push:t=!0,focus:n=!0,outside:r=!1}={}){e&&h8.classList.contains(`opening`)&&(d7++,u7?.clear(),u7=null,lx?.rest(!1),h8.classList.remove(`opening`,`landed`),h8.classList.add(`arrived`)),dx===`clock-tower`&&e!==dx&&ux?.leave(),dx=e,fx=null,t7(!1);let i=e?ex.get(e):null;document.querySelectorAll(`[data-article]`).forEach(t=>t.hidden=t.dataset.article!==e),tx.hidden=!i,tx.scrollTop=0,$(`intro`).hidden=!!i,h8.classList.toggle(`visiting`,!!i),document.title=i?`${i.name} · ${cx}`:cx,t&&history.pushState(null,``,px(e)),t5(),_x(),function(){let e=a7??`live`;e!==o7&&s7(e)}(),i?(lx?.showPlace(i.id,hx(),r),n&&tx.querySelector(`[data-article="${e}"] :is(h1, h2)`)?.focus({preventScroll:!0})):lx?.showOverview(hx())}function t5(){let e=tx.querySelector(`[data-article="${dx}"]`);e?.classList.toggle(`is-in-room`,!!fx),e?.querySelectorAll(`[data-in-room]`).forEach(e=>e.classList.toggle(`is-here`,e.dataset.inRoom===fx)),$(`leave`).textContent=fx?`Go outside`:`Back to the city`}function n5(e){if(fx!==e){if(t7(!1),fx=e,t5(),ex.get(dx).things.some(t=>t.view===`sky`&&t.room===e)&&s5().catch(()=>o5=null),e){let t=ex.get(dx).rooms,n=t.findIndex(t=>t.id===e);for(let[e,r]of[[`previous`,-1],[`next`,1]]){let i=t[(n+r+t.length)%t.length],a=$(e);a.dataset.room=i.id,a.hidden=!1,a.querySelector(`span`).textContent=r>0?`Next`:`Previous`,a.querySelector(`b`).textContent=i.name}}else _x();lx?.enterRoom(e,hx()),e&&!i5&&h8.classList.add(`new-here`),e?tx.querySelector(`[data-article="${dx}"] .is-here h3`)?.focus({preventScroll:!0}):tx.querySelector(`#things .tag--door`)?.focus({preventScroll:!0})}}var r5=null,i5=!1;function a5(){h8.classList.contains(`new-here`)&&(i5=!0,h8.classList.remove(`new-here`))}var o5=null,s5=()=>o5??=m8(()=>import(`./telescope.BrDwNHOu.js`).then(e=>new e.Telescope(sx)),[]);function c5(e){let t=s5();h8.classList.add(`reading`);let n=[...tx.querySelectorAll(`#things button`)].find(e=>e===document.activeElement),r=async()=>{let r=await t.catch(()=>null);if(r5===e){if(!r)return e7(e);lx?.rest(!0),u5=!0,r.show(()=>{u5=!1,r5=null,h8.classList.remove(`reading`),lx?.rest(!1),lx?.focusThing(null),n?.focus({preventScroll:!0})})}};r5=e,lx?.lookThrough(e,()=>void r())||r()}function l5(e){h8.classList.add(`reading`),r5=e;let t=[...tx.querySelectorAll(`#things button`)].find(e=>e===document.activeElement),n=()=>{r5===e&&(lx?.rest(!0),ub(),ax.showModal(),$(`desk-title`).focus({preventScroll:!0}))};ax.onclose=()=>{lb(),r5=null,h8.classList.remove(`reading`),lx?.rest(!1),lx?.focusThing(null),t?.focus({preventScroll:!0})},lx?.lookThrough(e,n)||n()}$(`desk-close`).addEventListener(`click`,()=>ax.close());var u5=!1;function d5(e,t){let n=ex.get(dx)?.things.find(t=>t.id===e)?.view;if(n===`photos`||t)return p5(e,t);if(f5&&g5(),n===`letter`)return r5===e?t7():e7(e);if(n)return void(r5===e||(n===`sky`?c5:l5)(e));let r=lx?.press(e);if(r5===e)return r?_5():t7();e7(e)}var f5=null;function p5(e,t){let{pictures:n}=ex.get(dx),r=Object.keys(n).filter(t=>n[t].thing===e);if(!r.length)return r5===e?t7():e7(e);if(f5&&(!t||f5.list[f5.at]===t))return t7();ix.hidden=!0,r5=e,f5={list:r,at:t?r.indexOf(t):0},$(`photo`).hidden=!1,h8.classList.add(`reading`,`viewing`),m5(),$(`photo-words`).focus({preventScroll:!0})}function m5(){let{list:e,at:t}=f5,{caption:n}=ex.get(dx).pictures[e[t]],r=e.length<2;$(`photo-caption`).textContent=n,$(`photo-count`).textContent=r?``:`${t+1} of ${e.length}`,$(`photo-count`).hidden=$(`photo-previous`).hidden=$(`photo-next`).hidden=r,lx?.focusThing(r5,hx(),e[t])}function h5(e){!f5||f5.list.length<2||(f5.at=(f5.at+e+f5.list.length)%f5.list.length,m5())}function g5(){r5=f5=null,$(`photo`).hidden=!0,h8.classList.remove(`viewing`)}$(`photo-close`).addEventListener(`click`,()=>t7()),$(`photo-previous`).addEventListener(`click`,()=>h5(-1)),$(`photo-next`).addEventListener(`click`,()=>h5(1));function _5(){let e=r5?lx?.offers(r5):void 0;$(`card-do`).hidden=!e,$(`card-do`).textContent=e??``}$(`card-do`).addEventListener(`click`,()=>r5&&lx?.press(r5)&&_5());function e7(e){let t=tx.querySelector(`[data-article="${dx}"] [data-thing="${e}"]`);if(!t)return;r5=e,$(`card-title`).textContent=t.querySelector(`summary`).textContent;let n=ex.get(dx).things.find(t=>t.id===e)?.view===`letter`;ix.classList.toggle(`is-letter`,n),$(`letter-box`).hidden=!n,n&&n7.open(),$(`card-body`).replaceChildren(...[...t.querySelectorAll(`:scope > :is(p, ol)`)].slice(0,n?1:void 0).map(e=>e.cloneNode(!0))),_5(),ix.scrollTop=0,ix.hidden=!1,h8.classList.add(`reading`),lx?.focusThing(e,hx()),ix.focus({preventScroll:!0})}function t7(e=!0){if(!r5)return;let t=tx.querySelector(`#things [aria-expanded="true"]`);f5&&g5(),r5=null,ix.hidden=!0,h8.classList.remove(`reading`),e&&(lx?.focusThing(null,hx()),t?.focus({preventScroll:!0}))}$(`card-close`).addEventListener(`click`,()=>t7());var n7=function(e){let t=s8(`letter`);s8(`letter-send`);let n=s8(`letter-note`),r=e=>n.textContent=e,i=()=>{let e=new FormData(t),n=t=>String(e.get(t)??``).trim();return{fullName:n(`fullName`),email:n(`email`),category:n(`category`),message:n(`message`),website:n(`website`)}};function a(){t.hidden=!1,s8(`letter-sent`).hidden=!0,r(``)}return t.addEventListener(`submit`,async e=>{e.preventDefault();let t=i();if(t.fullName.length<2)return r(`Please add your name.`);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t.email))return r(`Please check your email address, so I can write back.`);if(t.message.length<10)return r(`Please write a little more, at least 10 letters.`);{let e=`${t.message}

${t.fullName}
${t.email}`;return location.href=`mailto:${o8}?subject=${encodeURIComponent(t.category)}&body=${encodeURIComponent(e)}`,r(`Your email app should open with the letter ready to send.`)}}),s8(`letter-again`).addEventListener(`click`,a),{open:a}}(()=>r5&&lx?.press(r5));function r7(e){let{offsetWidth:t,offsetHeight:n}=ix,r=Math.max(20,Math.min(e.right+16,innerWidth-t-20)),i=Math.max(84,Math.min(e.top,innerHeight-n-110));ix.style.transform=`translate(${Math.round(r)}px, ${Math.round(i)}px)`}document.addEventListener(`click`,e=>{if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let t=e.target.closest(`a[data-place], a[data-home], a[data-letter]`);if(!t||t.dataset.letter&&!lx)return;if(e.preventDefault(),nx.open&&nx.close(),ax.open&&ax.close(),t.dataset.letter)return e5(t.dataset.letter,{outside:!0}),d5(`letterbox`);if(fx&&t.dataset.room)return n5(t.dataset.room);if(fx&&t.id===`leave`)return n5(null);let n=t.dataset.place??null;n===dx&&fx?n5(null):(n!==dx||n===null)&&e5(n)}),$(`city`).addEventListener(`pointerdown`,a5),$(`hint`).addEventListener(`animationend`,a5),addEventListener(`popstate`,()=>{let e=mx();e!==dx&&e5(e,{push:!1})}),addEventListener(`keydown`,e=>{if(!fx||nx.open||ax.open||u5||r5&&!f5||e.ctrlKey||e.metaKey||e.altKey)return;let t={ArrowRight:1,ArrowLeft:-1}[e.key];t&&f5?h5(t):t&&$(e.key===`ArrowRight`?`next`:`previous`).click()}),addEventListener(`keydown`,e=>{e.key!==`Escape`||ux?.playing||nx.open||ax.open||!dx||u5||(r5?t7():fx?n5(null):e5(null))}),$(`menu-open`).addEventListener(`click`,()=>{rx.value=``,i7(),nx.showModal()}),$(`menu-close`).addEventListener(`click`,()=>nx.close()),nx.addEventListener(`click`,e=>e.target===nx&&nx.close());function i7(){let e=rx.value.toLowerCase().split(/\s+/).filter(Boolean),t=0;nx.querySelectorAll(`[data-area]`).forEach(n=>{let r=0;n.querySelectorAll(`[data-find]`).forEach(t=>{t.hidden=!e.every(e=>t.dataset.find.includes(e)),t.hidden||r++}),n.hidden=!r,t+=r}),$(`no-match`).hidden=t>0}rx.addEventListener(`input`,i7),rx.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),nx.querySelector(`[data-find]:not([hidden]) :is(a, button)`)?.click())});var a7=null,o7=`live`;function s7(e){o7=e,document.querySelectorAll(`[data-time]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.time===e))),lx?.setTime(e)}$(`sound`).addEventListener(`click`,()=>{if(ox.turn(!ox.on),$(`sound`).setAttribute(`aria-pressed`,String(ox.on)),$(`sound`).title=ox.on?`Turn sound off`:`Turn sound on`,!c7.hidden){c7.hidden=!0,$(`sound`).setAttribute(`aria-label`,`Sound`);try{localStorage.setItem(`sound`,`found`)}catch{}}}),h8.classList.toggle(`in-christmas`,i4());var c7=$(`sound-ask`);try{c7.hidden=!i4()||!!localStorage.getItem(`sound`)}catch{c7.hidden=!i4()}c7.hidden||$(`sound`).setAttribute(`aria-label`,`Play the music`);var l7=$(`opening`),u7=null,d7=0;async function f7(){let e=++d7;h8.classList.remove(`arrived`,`landed`),h8.classList.add(`opening`);let t=g2(),n=n4(t.hour);l7.style.setProperty(`--cloud`,n?`#1b2533`:`#dfe8ee`),lx.warm(),lx.rest(!0);try{let{Opening:r}=await m8(async()=>{let{Opening:e}=await import(`./opening.Da1J1Gop.js`);return{Opening:e}},__vite__mapDeps([0,1,2]));if(e!==d7)return;await(u7=new r({layer:l7,sound:ox,dark:n,time:t.text})).play(),e===d7&&await u7.cover()}catch(e){console.warn(`The flight from space could not play.`,e)}e===d7&&(lx.rest(!1),await p7())}async function p7(){let e=d7,t=u7;u7=null,lx.playIntro(hx()),lx.warm(),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),setTimeout(()=>t?.clear(),4200),e===d7&&(h8.classList.add(`landed`),setTimeout(()=>e===d7&&h8.classList.remove(`opening`,`landed`),3600))}$(`skip`).addEventListener(`click`,()=>u7?.end()),$(`replay`).addEventListener(`click`,()=>{lx&&!u7&&(nx.close(),dx&&e5(null),f7(),$(`skip`).focus({preventScroll:!0}))}),addEventListener(`keydown`,e=>e.key===`Escape`&&u7?.end()),dx=mx(),tx.querySelectorAll(`article a[href^="/"]`).forEach(e=>{let t=e.getAttribute(`href`).replace(/\//g,``);ex.has(t)&&(e.dataset.place=t)}),e5(dx,{push:!1,focus:!1}),async function(){let{City:e}=await m8(async()=>{let{City:e}=await import(`./city.BUf3jn_6.js`);return{City:e}},__vite__mapDeps([3,2,1]));lx=new e({canvas:$(`city`),labels:$(`tags`),things:$(`things`),places:g8,sound:ox,reducedMotion:sx,onPlace:e=>e5(e),onThing:(e,t)=>e?d5(e,t):t7(),onSwipe:h5,onRoom:n5,onChangeTime:s7,onAnchor:r7,onTime:({text:e,dark:t,live:n})=>{$(`now`).textContent=e,document.querySelectorAll(`.here-now`).forEach(t=>{t.hidden=!n,t.textContent=`${e} in Sri Lanka`}),r5&&_5(),h8.dataset.sky=t?`dark`:`light`},onArrive:()=>h8.classList.add(`arrived`),onSanta(){ox.hoHoHo();let e=$(`ho`),{x:t,y:n}=lx.santaOnScreen();e.style.transform=`translate(${Math.round(Math.max(70,Math.min(innerWidth-70,t)))}px, ${Math.round(Math.max(110,n-40))}px) translate(-50%, -100%)`,e.animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.75},{opacity:0}],2400)},onCrib:()=>ux?.sing(),onGift:()=>ux?.unwrap()});for(let e of[`pointermove`,`pointerdown`,`wheel`,`keydown`])addEventListener(e,()=>lx.wake(),{passive:!0});document.querySelectorAll(`[data-time]`).forEach(e=>e.addEventListener(`click`,()=>s7(a7=e.dataset.time)));let t=0;addEventListener(`resize`,()=>{clearTimeout(t),t=window.setTimeout(()=>lx.refit(hx()),120)}),h8.classList.add(`ready`),dx?(h8.classList.add(`arrived`),lx.showPlace(dx,hx())):sx?(h8.classList.remove(`opening`),lx.playIntro(hx())):f7(),Object.assign(window,{__city:lx});let n=null;ux=h6({city:lx,sound:ox,free:()=>!dx&&!nx.open&&!ax.open&&!$(`wish`).open&&!h8.classList.contains(`opening`),clear(e=!0){nx.open&&nx.close(),ax.open&&ax.close(),dx&&e5(null),e&&(n??=o7,n4(g2().hour)&&o7===`live`||s7(`night`))},restore(){n&&s7(n),n=null}})}().catch(e=>{console.warn(`The 3D city could not start.`,e),h8.classList.remove(`opening`),h8.classList.add(`no3d`,`arrived`),dx||nx.show()});export{gh as A,ry as C,hh as D,fh as E,th as M,sa as N,_h as O,ip as P,iy as S,h_ as T,_v as _,g3 as a,ny as b,i4 as c,n4 as d,r4 as f,dy as g,_y as h,f3 as i,rh as j,eg as k,g2 as l,o2 as m,i6 as n,u3 as o,a2 as p,e6 as r,i3 as s,m8 as t,t4 as u,ey as v,hv as w,ty as x,ay as y};