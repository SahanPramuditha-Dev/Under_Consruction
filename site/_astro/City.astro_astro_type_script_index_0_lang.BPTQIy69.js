const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/opening.Cq_lHE4Z.js","_astro/RoomEnvironment.Bi4f9aA3.js","_astro/BufferGeometryUtils.CPj-E4ml.js","_astro/city.B52k2v-8.js"])))=>i.map(i=>d[i]);
import{$n as e,$t as t,A as n,An as r,Ar as i,At as a,Bt as o,C as s,Ct as c,D as l,Dr as u,E as d,Er as f,F as p,Fn as m,Fr as h,Ft as g,G as _,Gt as v,H as y,Ht as b,I as x,In as S,Ir as C,It as w,Jt as T,Kn as ee,Ln as E,Lr as D,Lt as O,M as k,Mr as A,Mt as j,N as M,Nr as te,O as N,Or as ne,Ot as re,P as ie,Pr as ae,Pt as oe,Qn as se,Qt as ce,R as P,Rr as le,Rt as ue,S as de,Sr as fe,St as pe,T as me,Tr as he,Tt as ge,Un as _e,V as ve,W as ye,Wn as be,X as xe,_ as F,_r as Se,ar as Ce,br as we,bt as I,cr as Te,d as Ee,dr as et,dt as tt,fr as nt,ft as rt,g as it,gr as at,it as ot,jn as st,jr as ct,jt as lt,k as ut,kn as dt,kr as ft,kt as pt,l as L,lr as mt,lt as ht,m as gt,mr as _t,mt as R,n as vt,nr as z,o as yt,ot as bt,p as xt,pt as St,q as Ct,qn as wt,rr as Tt,rt as Et,sr as en,st as tn,t as nn,u as rn,ur as an,ut as on,v as sn,vr as cn,w as ln,wr as un,wt as dn,x as fn,xr as B,xt as pn,yr as mn,yt as V,z as hn,zt as gn}from"./BufferGeometryUtils.CPj-E4ml.js";function _n(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var H={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},yn=class extends he{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new s(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new L(5,5,5),i=new ee({name:`CubemapFromEquirect`,uniforms:u(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new pe(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=on),new fn(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bn=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fn(1,10,null),this._boxMesh=new pe(new L(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=wn(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cn(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wn(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cn(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xn(e,t,n){return new yn(e,{minFilter:tt,generateMipmaps:t,type:_,colorSpace:St,depthBuffer:n})}function Sn(e,t,n){return new ee({name:e,uniforms:t,vertexShader:H.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Cn(e){return Sn(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function wn(e){return Sn(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tn=256,En=256,er=512,tr=class{constructor(e){this._cubeMapGenerator=new bn(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ct(6/i),16),Tn),o=Math.min(2*a,En),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xn(a,!1,!1),n.texture.minFilter=on);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=nr());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ct(n),En),er);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xn(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function nr(){return Sn(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var U={common:{diffuse:{value:new F(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new I}},envmap:{envMap:{value:null},envMapRotation:{value:new I},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new I}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new I}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new I},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new I},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new I},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new I}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new I}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new I}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new F(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new F(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0},uvTransform:{value:new I}},sprite:{diffuse:{value:new F(0xffffff)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}}},rr={basic:{uniforms:h([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:H.meshbasic_vert,fragmentShader:H.meshbasic_frag},lambert:{uniforms:h([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new F(0)},envMapIntensity:{value:1}}]),vertexShader:H.meshlambert_vert,fragmentShader:H.meshlambert_frag},phong:{uniforms:h([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new F(0)},specular:{value:new F(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:H.meshphong_vert,fragmentShader:H.meshphong_frag},standard:{uniforms:h([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new F(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag},toon:{uniforms:h([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new F(0)}}]),vertexShader:H.meshtoon_vert,fragmentShader:H.meshtoon_frag},matcap:{uniforms:h([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:H.meshmatcap_vert,fragmentShader:H.meshmatcap_frag},points:{uniforms:h([U.points,U.fog]),vertexShader:H.points_vert,fragmentShader:H.points_frag},dashed:{uniforms:h([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:H.linedashed_vert,fragmentShader:H.linedashed_frag},depth:{uniforms:h([U.common,U.displacementmap]),vertexShader:H.depth_vert,fragmentShader:H.depth_frag},normal:{uniforms:h([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:H.meshnormal_vert,fragmentShader:H.meshnormal_frag},sprite:{uniforms:h([U.sprite,U.fog]),vertexShader:H.sprite_vert,fragmentShader:H.sprite_frag},background:{uniforms:{uvTransform:{value:new I},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:H.background_vert,fragmentShader:H.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new I}},vertexShader:H.backgroundCube_vert,fragmentShader:H.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:H.cube_vert,fragmentShader:H.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:H.equirect_vert,fragmentShader:H.equirect_frag},distance:{uniforms:h([U.common,U.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:H.distance_vert,fragmentShader:H.distance_frag},shadow:{uniforms:h([U.lights,U.fog,{color:{value:new F(0)},opacity:{value:1}}]),vertexShader:H.shadow_vert,fragmentShader:H.shadow_frag}};rr.physical={uniforms:h([rr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new I},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new I},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new I},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new I},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new I},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new I},sheen:{value:0},sheenColor:{value:new F(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new I},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new I},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new I},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new I},attenuationDistance:{value:0},attenuationColor:{value:new F(0)},specularColor:{value:new F(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new I},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new I},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new I}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag};var ir={r:0,b:0,g:0},ar=new pn,or=new I;or.set(-1,0,0,0,1,0,0,0,1);function sr(e,t,n,r,i,a){let s=new F(0),c=i===!0?0:1,l,d,f=null,p=0,m=null,h=new WeakMap,g=null;function _(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?v(e):t.get(n)}return n}function v(t){let n=t.background,r=h.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},h.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;g===null&&(g=new tr(e)),r.renderTarget=g.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function y(t,r){t.getRGB(ir,te(e)),n.buffers.color.setClear(ir.r,ir.g,ir.b,r,a)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,y(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,y(s,c)},render:function(t){let r=!1,i=_(t);i===null?y(s,c):i&&i.isColor&&(y(i,1),r=!0);let o=e.xr.getEnvironmentBlendMode();o===`additive`?n.buffers.color.setClear(0,0,0,1,a):o===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=_(n);i&&i.isCubeTexture?(d===void 0&&(d=new pe(new L(1,1,1),new ee({name:`BackgroundCubeMaterial`,uniforms:u(rr.backgroundCube.uniforms),vertexShader:rr.backgroundCube.vertexShader,fragmentShader:rr.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute(`normal`),d.geometry.deleteAttribute(`uv`),d.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),d.material.uniforms.envMap.value=i,d.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(ar.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(or),d.material.toneMapped=sn.getTransfer(i.colorSpace)!==be,(f!==i||p!==i.version||m!==e.toneMapping)&&(d.material.needsUpdate=!0,f=i,p=i.version,m=e.toneMapping),d.layers.enableAll(),t.unshift(d,d.geometry,d.material,0,0,null)):i&&i.isTexture&&(l===void 0&&(l=new pe(new o(2,2),new ee({name:`BackgroundMaterial`,uniforms:u(rr.background.uniforms),vertexShader:rr.background.vertexShader,fragmentShader:rr.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=sn.getTransfer(i.colorSpace)!==be,i.matrixAutoUpdate===!0&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),(f!==i||p!==i.version||m!==e.toneMapping)&&(l.material.needsUpdate=!0,f=i,p=i.version,m=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}}}function cr(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function lr(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ur(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(D(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&D(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&D(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function dr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new gn,s=new I,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var fr=256,pr=3,mr=20,hr=256,gr=16,_r=3,vr=new B,yr=new F,br=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bn(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=vr}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(yr));let h=new fn(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fr,ct(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?fr:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xn(e,!1,!1),n=Math.log2(e)-pr;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xn(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xr(),this._integrationMaterial=Sr());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/gr);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-_r)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(hr*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cr());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function xr(){return Sn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hr}u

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
	`)}function Sr(){return Sn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gr}},`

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
	`)}function Cr(){return Sn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mr}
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
	`)}function wr(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new yn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new br(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new br(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Tr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&le(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Er(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?an:mt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ei(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ti(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,a){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*a;break;case e.LINES:n.lines+=t/2*a;break;case e.LINE_STRIP:n.lines+=a*(t-1);break;case e.LINE_LOOP:n.lines+=a*t;break;case e.POINTS:n.points+=a*t;break;default:i(`WebGLInfo: Unknown draw mode:`,r)}}}}function ni(e,t,n){let r=new WeakMap,i=new fe;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==u){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new d(g,m,h,u);_.type=hn,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new we(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function ri(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ii={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ai(e,t,r,i,a,o){let s=new he(t,r,{type:e,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new Ee;d.setAttribute(`position`,new P([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new P([0,2,0,0,2,0],2));let f=new st({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new pe(d,f),m=new w(-1,1,1,-1,0,1),h=null,g=null,v=!1,y,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=s.width,r=s.height;x.length>0&&c===null&&(c=new he(t,r,{type:_,depthBuffer:!1,stencilBuffer:!1}),l=new he(t,r,{type:_,depthBuffer:!1,stencilBuffer:!1}));let i=a===!0&&x.some(e=>e.needsDepthTexture===!0);i!==(s.depthTexture!==null)&&(i===!0&&u===null&&(u=new n(t,r),o===!0&&(u.format=ut,u.type=_t)),s.dispose(),s.depthTexture=i?u:null,s.resolveDepthBuffer=i,s.storeMultisampledDepthBuffer=i);for(let e=0;e<x.length;e++){let n=x[e];n.setSize&&n.setSize(t,r),i&&n.needsDepthTexture===!0&&n.setDepthTexture&&n.setDepthTexture(u)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(s),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=s,i=c;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},sn.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=ii[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(p,m),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),f.dispose()}}var oi=new Ce,si=new n(1,1),ci=new de(1),li=new d,ui=new me,di=new s,fi=[],pi=[],mi=new Float32Array(16),hi=new Float32Array(9),gi=new Float32Array(4);function _i(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fi[i];if(a===void 0&&(a=new Float32Array(i),fi[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function vi(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function yi(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function bi(e,t){let n=pi[t];n===void 0&&(n=new Int32Array(t),pi[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function xi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Si(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vi(n,t))return;e.uniform2fv(this.addr,t),yi(n,t)}}function Ci(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(vi(n,t))return;e.uniform3fv(this.addr,t),yi(n,t)}}function wi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vi(n,t))return;e.uniform4fv(this.addr,t),yi(n,t)}}function Ti(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vi(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),yi(n,t)}else{if(vi(n,r))return;gi.set(r),e.uniformMatrix2fv(this.addr,!1,gi),yi(n,r)}}function Ei(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vi(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),yi(n,t)}else{if(vi(n,r))return;hi.set(r),e.uniformMatrix3fv(this.addr,!1,hi),yi(n,r)}}function ea(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vi(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),yi(n,t)}else{if(vi(n,r))return;mi.set(r),e.uniformMatrix4fv(this.addr,!1,mi),yi(n,r)}}function ta(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function na(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vi(n,t))return;e.uniform2iv(this.addr,t),yi(n,t)}}function ra(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vi(n,t))return;e.uniform3iv(this.addr,t),yi(n,t)}}function ia(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vi(n,t))return;e.uniform4iv(this.addr,t),yi(n,t)}}function aa(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function oa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vi(n,t))return;e.uniform2uiv(this.addr,t),yi(n,t)}}function sa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vi(n,t))return;e.uniform3uiv(this.addr,t),yi(n,t)}}function ca(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vi(n,t))return;e.uniform4uiv(this.addr,t),yi(n,t)}}function la(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ua(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?la(si):oi,n.setTexture2D(t||a,i)}function da(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ui,i)}function fa(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?la(ci):di,n.setTextureCube(t||a,i)}function pa(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||li,i)}function ma(e){switch(e){case 5126:return xi;case 35664:return Si;case 35665:return Ci;case 35666:return wi;case 35674:return Ti;case 35675:return Ei;case 35676:return ea;case 5124:case 35670:return ta;case 35667:case 35671:return na;case 35668:case 35672:return ra;case 35669:case 35673:return ia;case 5125:return aa;case 36294:return oa;case 36295:return sa;case 36296:return ca;case 35678:case 36198:case 36298:case 36306:case 35682:return ua;case 35679:case 36299:case 36307:return da;case 35680:case 36300:case 36308:case 36293:return fa;case 36289:case 36303:case 36311:case 36292:return pa}}function ha(e,t){e.uniform1fv(this.addr,t)}function ga(e,t){let n=_i(t,this.size,2);e.uniform2fv(this.addr,n)}function _a(e,t){let n=_i(t,this.size,3);e.uniform3fv(this.addr,n)}function va(e,t){let n=_i(t,this.size,4);e.uniform4fv(this.addr,n)}function ya(e,t){let n=_i(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ba(e,t){let n=_i(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function xa(e,t){let n=_i(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sa(e,t){e.uniform1iv(this.addr,t)}function Ca(e,t){e.uniform2iv(this.addr,t)}function wa(e,t){e.uniform3iv(this.addr,t)}function Ta(e,t){e.uniform4iv(this.addr,t)}function Ea(e,t){e.uniform1uiv(this.addr,t)}function eo(e,t){e.uniform2uiv(this.addr,t)}function to(e,t){e.uniform3uiv(this.addr,t)}function no(e,t){e.uniform4uiv(this.addr,t)}function ro(e,t,n){let r=this.cache,i=t.length,a=bi(n,i),o;vi(r,a)||(e.uniform1iv(this.addr,a),yi(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?la(si):oi;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function io(e,t,n){let r=this.cache,i=t.length,a=bi(n,i);vi(r,a)||(e.uniform1iv(this.addr,a),yi(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ui,a[e])}function ao(e,t,n){let r=this.cache,i=t.length,a=bi(n,i),o;vi(r,a)||(e.uniform1iv(this.addr,a),yi(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?la(ci):di;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function oo(e,t,n){let r=this.cache,i=t.length,a=bi(n,i);vi(r,a)||(e.uniform1iv(this.addr,a),yi(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||li,a[e])}function so(e){switch(e){case 5126:return ha;case 35664:return ga;case 35665:return _a;case 35666:return va;case 35674:return ya;case 35675:return ba;case 35676:return xa;case 5124:case 35670:return Sa;case 35667:case 35671:return Ca;case 35668:case 35672:return wa;case 35669:case 35673:return Ta;case 5125:return Ea;case 36294:return eo;case 36295:return to;case 36296:return no;case 35678:case 36198:case 36298:case 36306:case 35682:return ro;case 35679:case 36299:case 36307:return io;case 35680:case 36300:case 36308:case 36293:return ao;case 36289:case 36303:case 36311:case 36292:return oo}}var co=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ma(t.type)}},lo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=so(t.type)}},uo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},fo=/(\w+)(\])?(\[|\.)?/g;function po(e,t){e.seq.push(t),e.map[t.id]=t}function mo(e,t,n){let r=e.name,i=r.length;for(fo.lastIndex=0;;){let a=fo.exec(r),o=fo.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){po(n,l===void 0?new co(s,e,t):new lo(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new uo(s),po(n,e)),n=e}}}var ho=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);mo(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function go(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var _o=37297,vo=0;function yo(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var bo=new I;function xo(e){sn._getMatrix(bo,sn.workingColorSpace,e);let t=`mat3( ${bo.elements.map(e=>e.toFixed(4))} )`;switch(sn.getTransfer(e)){case R:return[t,`LinearTransferOETF`];case be:return[t,`sRGBTransferOETF`];default:return D(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function So(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+yo(e.getShaderSource(t),r)}return i}var Co={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},wo=new B;function To(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Eo(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function es(e){return e!==``}function ts(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ns(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rs=/^[ \t]*#include +<([\w\d./]+)>/gm;function is(e){return e.replace(rs,as)}function as(e,t){let n=H[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return is(n)}var os=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ss(e){return e.replace(os,cs)}function cs(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ls(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var us={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ds={302:`ENVMAP_MODE_REFRACTION`},fs={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ps(e,t,n,r){let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=function(e){return us[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),u=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,d=function(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ds[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}(n),f=function(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:fs[e.combine]||`ENVMAP_BLENDING_NONE`}(n),p=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(es).join(`
`)}(n),m=To(o),h=a.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(es).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(es).join(`
`)).length>0&&(_+=`
`)):(g=[ls(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(es).join(`
`),_=[ls(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:H.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Co[t];return n===void 0?(D(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,H.colorspace_pars_fragment,function(e,t){let n=xo(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(sn.getLuminanceCoefficients(wo),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${wo.x.toFixed(4)}, ${wo.y.toFixed(4)}, ${wo.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(es).join(`
`)),s=is(s),s=ts(s,n),s=ns(s,n),c=is(c),c=ts(c,n),c=ns(c,n),s=ss(s),c=ss(c),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+s,b=v+_+c,x=go(a,a.VERTEX_SHADER,y),S=go(a,a.FRAGMENT_SHADER,b);a.attachShader(h,x),a.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&a.bindAttribLocation(h,0,`position`):a.bindAttribLocation(h,0,n.index0AttributeName),a.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(h)||``,r=a.getShaderInfoLog(x)||``,o=a.getShaderInfoLog(S)||``,s=n.trim(),c=r.trim(),l=o.trim(),u=!0,d=!0;if(a.getProgramParameter(h,a.LINK_STATUS)===!1){if(u=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,h,x,S);else{let e=So(a,x,`vertex`),n=So(a,S,`fragment`);i(`WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(h,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+s+`
`+e+`
`+n)}}else s===``?(c===``||l===``)&&(d=!1):D(`WebGLProgram: Program Info Log:`,s);d&&(t.diagnostics={runnable:u,programLog:s,vertexShader:{log:c,prefix:g},fragmentShader:{log:l,prefix:_}})}a.deleteShader(x),a.deleteShader(S),w=new ho(a,h),T=Eo(a,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let ee=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ee===!1&&(ee=a.getProgramParameter(h,_o)),ee},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=vo++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var ms=0,hs=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gs(e),t.set(e,n)),n}},gs=class{constructor(e){this.id=ms++,this.code=e,this.usedTimes=0}};function _s(e,t,n,r,i,a){let o=new ot,s=new hs,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision))!==i.precision&&D(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`);let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0,ee,E,O,k;if(_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3),x){let e=rr[x];ee=e.vertexShader,E=e.fragmentShader}else{ee=i.vertexShader,E=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,N=!!i.map,ne=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,P=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,F=pe&&!!i.clearcoatNormalMap,Se=pe&&!!i.clearcoatRoughnessMap,Ce=me&&!!i.diffuseRoughnessMap,we=_e&&!!i.iridescenceMap,I=_e&&!!i.iridescenceThicknessMap,Te=ve&&!!i.sheenColorMap,Ee=ve&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=ye&&!!i.transmissionMap,it=ye&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ft={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:ee,fragmentShader:E,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:sn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:ne,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?dt.length-1:null,envMapSize:ie?dt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:P,emissiveMap:le,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&function(e){return e===1030||e===37490||e===36285}(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:F,clearcoatRoughnessMap:Se,diffuseRoughness:me,diffuseRoughnessMap:Ce,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:I,sheen:ve,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:ye,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:P&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:F&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:I&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||ot),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&sn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&sn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=rr[t];n=et.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ps(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function vs(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ys(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function bs(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xs(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ys),r.length>1&&r.sort(t||bs),i.length>1&&i.sort(t||bs)}}}function Ss(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new xs,e.set(t,[i])):n>=r.length?(i=new xs,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Cs(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new F};break;case`SpotLight`:n={position:new B,direction:new B,color:new F,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new F,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new F,groundColor:new F};break;case`RectAreaLight`:n={color:new F,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function ws(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ts=0;function Es(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ec(e){let t=new Cs,n=ws(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new pn,o=new pn;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Es);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Ts++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function tc(e){let t=new ec(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function nc(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new tc(e),t.set(n,[a])):r>=i.length?(a=new tc(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var rc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ic=`uniform sampler2D shadow_pass;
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
}`,ac=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],oc=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],sc=new pn,cc=new B,lc=new B;function uc(e,t,r){let i=new ve,o=new we,s=new we,c=new fe,l=new dn,u=new ge,d={},f=r.maxTextureSize,p={0:1,1:0,2:2},m=new ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:rc,fragmentShader:ic}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute(`position`,new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pe(g,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,r,l){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(D(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=b!==this.type;h&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){D(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;o.copy(p.mapSize);let g=p.getFrameExtents();o.multiply(g),s.copy(p.mapSize),(o.x>f||o.y>f)&&(o.x>f&&(s.x=Math.floor(f/g.x),o.x=s.x*g.x,p.mapSize.x=s.x),o.y>f&&(s.y=Math.floor(f/g.y),o.y=s.y*g.y,p.mapSize.y=s.y));let v=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=v,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){D(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new he(o.x,o.y,{format:dt,type:_,minFilter:on,magFilter:on,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new n(o.x,o.y,hn),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=N,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new yn(o.x),p.map.depthTexture=new de(o.x,at)):(p.map=new he(o.x,o.y),p.map.depthTexture=new n(o.x,o.y,at)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=N,this.type===1?(p.map.depthTexture.compareFunction=v?518:515,p.map.depthTexture.minFilter=on,p.map.depthTexture.magFilter=on):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==o.x||p.map.height!==o.y)&&p.map.setSize(o.x,o.y);let y=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let b=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<y;t++){let n=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),cc.setFromMatrixPosition(d.matrixWorld),e.position.copy(cc),lc.copy(e.position),lc.add(ac[t]),e.up.copy(oc[t]),e.lookAt(lc),e.updateMatrixWorld(),n.makeTranslation(-cc.x,-cc.y,-cc.z),sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(sc,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),m.viewport(c)}i=p.getFrustum(t),C(r,l,n,d,b,this.type)}p.isPointLightShadow!==!0&&this.type===3&&x(p,l),p.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(u,d,p)};function x(n,r){let i=t.update(v);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new he(o.x,o.y,{format:dt,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,v,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,h,v,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function C(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=S(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=S(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)C(l[e],r,a,o,s,c)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function dc(e,t){let n=new function(){let t=!1,n=new fe,r=null,i=new fe(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=E[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},a=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},o={},s=new WeakMap,c={},l={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new F(0,0,0),C=0,w=!1,T=null,ee=null,D=null,O=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(te)[1]),j=M>=1);let N=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new fe().fromArray(re),oe=new fe().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),a.setClear(0),P(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),P(e.CULL_FACE),pe(0);function P(t){c[t]!==!0&&(e.enable(t),c[t]=!0)}function le(t){c[t]!==!1&&(e.disable(t),c[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,a,o,s,c,l,u,d){if(t===0)m===!0&&(le(e.BLEND),m=!1);else if(m===!1&&(P(e.BLEND),m=!0),t!==5){if(t!==h||d!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),d)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:i(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:i(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:i(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:i(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=d}}else o||=n,s||=r,c||=a,(n!==g||o!==y)&&(e.blendEquationSeparate(ue[n],ue[o]),g=n,y=o),(r!==_||a!==v||s!==b||c!==x)&&(e.blendFuncSeparate(de[r],de[a],de[s],de[c]),_=r,v=a,b=s,x=c),(l.equals(S)===!1||u!==C)&&(e.blendColor(l.r,l.g,l.b,u),S.copy(l),C=u),h=t,w=!1}function me(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function he(t){t===0?le(e.CULL_FACE):(P(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function ge(t,n,i){t?(P(e.POLYGON_OFFSET_FILL),(O!==n||k!==i)&&(O=n,k=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:a},enable:P,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===n&&u[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),u[e.DRAW_FRAMEBUFFER]=n,u[e.READ_FRAMEBUFFER]=n,!0):u[t]!==n&&(e.bindFramebuffer(t,n),u[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),u[t]||null},drawBuffers:function(t,n){let r=f,i=!1;if(t){(r=d.get(n))===void 0&&(r=[],d.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:pe,setMaterial:function(t,i){t.side===2?le(e.CULL_FACE):P(e.CULL_FACE);let o=t.side===1;i&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;a.setTest(s),s&&(a.setMask(t.stencilWriteMask),a.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),a.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==D&&(j&&e.lineWidth(t),D=t)},setPolygonOffset:ge,setScissorTest:function(t){t?P(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+A-1:N);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){i(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){i(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){i(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){i(`WebGLState:`,e)}},pixelStorei:function(t,n){l[t]!==n&&(e.pixelStorei(t,n),l[t]=n)},getParameter:function(t){return l[t]===void 0?e.getParameter(t):l[t]},updateUBOMapping:function(t,n){let r=s.get(n);r===void 0&&(r=new WeakMap,s.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=s.get(n).get(t);o[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),o[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){i(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){i(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){i(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){i(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){i(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){i(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},l={},N=null,ne={},u={},o={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new F(0,0,0),C=0,w=!1,T=null,ee=null,D=null,O=null,k=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),a.reset()}}}function fc(e,t,n,r,o,s,c){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new we,f=new WeakMap,p=new Set,m,h=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):ft(`canvas`)}function b(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=y(n,a));let o=t?y(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),D(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&D(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];D(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||D(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?R:sn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,D(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function M(e){N(e.target)}function te(e){ne(e.target)}function N(e){e.removeEventListener(`dispose`,M),k(e),re(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&p.delete(e)}function ne(e){e.removeEventListener(`dispose`,te),k(e),ae(e)}function re(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],c.memory.textures--}function ae(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&N(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),r.remove(a[t])}r.remove(t)}let oe=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=c.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)D(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)D(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ue={[S]:e.REPEAT,[it]:e.CLAMP_TO_EDGE,[pt]:e.MIRRORED_REPEAT},de={[a]:e.NEAREST,[j]:e.NEAREST_MIPMAP_NEAREST,[lt]:e.NEAREST_MIPMAP_LINEAR,[on]:e.LINEAR,[rt]:e.LINEAR_MIPMAP_NEAREST,[tt]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,i){let s=i.magFilter,c=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&le(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=a,c=c!==1003&&c!==1006&&i.mipmaps.length>0?j:a),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[c]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,o.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),O(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,i,a){let c=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(c=e.TEXTURE_3D);let l=me(t,i),u=i.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+a);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=sn.getPrimaries(sn.workingColorSpace),r=i.colorSpace===``?null:sn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=b(i.image,!1,o.maxTextureSize);r=Te(i,r);let f=s.convert(i.format,i.colorSpace),m=s.convert(i.type),h=T(i.internalFormat,f,m,i.normalized,i.colorSpace,i.isVideoTexture);pe(c,i);let g,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||l===!0,S=u.dataReady,w=E(i,r);if(i.isDepthTexture)h=ee(i.format===ut,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,f,m,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,f,m,g.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height),S&&ge(i,r,f,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,f,m,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(g=_[t],i.format!==1023){if(f!==null){if(v){if(S){if(i.layerUpdates.size>0){let r=A(g.width,g.height,i.format,i.type);for(let a of i.layerUpdates){let i=g.data.subarray(a*r/g.data.BYTES_PER_ELEMENT,(a+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,g.width,g.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,f,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else D(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,f,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,f,m,g.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],i.format===1023?v?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,f,m,g.data):f===null?D(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,r.width,r.height,r.depth),S){if(i.layerUpdates.size>0){let t=A(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,m,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,f,m,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,w,h,r.width,r.height,r.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,f,m,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<w;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,f,m,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),p.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Ee(_[0]);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,m,g):n.texImage2D(e.TEXTURE_2D,t,h,f,m,g);i.generateMipmaps=!1}else if(v){if(y){let t=Ee(r);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,f,m,r);x(i)&&i.mipmapsAutoUpdate===!0&&C(c),d.__version=u.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ve(t,i,a){if(i.image.length!==6)return;let c=me(t,i),l=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+a);let t=sn.getPrimaries(sn.workingColorSpace),r=i.colorSpace===``?null:sn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=b(i.image[e],!0,o.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Te(i,m[e]);let h=m[0],g=s.convert(i.format,i.colorSpace),_=s.convert(i.type),v=T(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,S=u.__version===void 0||c===!0,w=l.dataReady,O=E(i,h),k;if(pe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===ut,i.type),S){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&S&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let a=k[r];i.format===1023?y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?D(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?w&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(k=i.mipmaps,y&&S){k.length>0&&O++;let t=Ee(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}x(i)&&i.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),u.__version=l.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ye(t,i,a,o,c,u){let d=s.convert(a.format,a.colorSpace),f=s.convert(a.type),p=T(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(c,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),I(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,c,h.__webglTexture,0,Ce(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,c,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;I(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),u=T(a.internalFormat,o,c,a.normalized,a.colorSpace);I(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):ce(i.depthTexture,0);let u=s.__webglTexture,d=Ce(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)I(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)I(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function F(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)xe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(i.__webglFramebuffer[0],t,0):xe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(o.maxSamples,e.samples)}function I(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Te(e,t){let n=e.colorSpace,r=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(sn.getTransfer(n)===`srgb`?(r!==1023||a!==1009)&&D(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):i(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=oe;return e>=o.maxTextures&&D(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+o.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&F(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,te),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,c.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&I(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=s.convert(r.format,r.colorSpace),o=s.convert(r.type),c=T(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),be(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)?C(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),pe(c,o),ye(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),x(o)&&C(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)?C(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&F(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(I(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=I,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):N(t))}g.clear(),p.clear()}}function pc(e,t){return{convert:function(n,r=``){let i,a=sn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var mc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hc=`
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

}`,gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new p(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ee({vertexShader:mc,fragmentShader:hc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pe(new o(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends ie{constructor(e,t){super();let r=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,m=null,h=null,g=null,_=typeof XRWebGLBinding<`u`,v=new gc,y={},b=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new we,E=null,O=null,k=new ue;k.viewport=new fe;let A=new ue;A.viewport=new fe;let j=[k,A],M=new yt,te=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new f,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new f,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new f,C[e]=t),t.getHandSpace()};function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){i.removeEventListener(`select`,re),i.removeEventListener(`selectstart`,re),i.removeEventListener(`selectend`,re),i.removeEventListener(`squeeze`,re),i.removeEventListener(`squeezestart`,re),i.removeEventListener(`squeezeend`,re),i.removeEventListener(`end`,ie),i.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}te=null,ne=null,v.reset();for(let e in y)delete y[e];if(e.setRenderTarget(x),h=null,m=null,d=null,i=null,S=null,le.stop(),r.isPresenting=!1,e.setPixelRatio(E),e.setSize(ee.width,ee.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,r.isPresenting===!0&&D(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,r.isPresenting===!0&&D(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(u){if((i=u)!==null){if(x=e.getRenderTarget(),i.addEventListener(`select`,re),i.addEventListener(`selectstart`,re),i.addEventListener(`selectend`,re),i.addEventListener(`squeeze`,re),i.addEventListener(`squeezestart`,re),i.addEventListener(`squeezeend`,re),i.addEventListener(`end`,ie),i.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(ee),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let r=null,o=null,s=null;b.depth&&(s=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,r=b.stencil?ut:N,o=b.stencil?_t:at);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:a};d=this.getBinding(),m=d.createProjectionLayer(c),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),S=new he(m.textureWidth,m.textureHeight,{format:ce,type:nt,depthTexture:new n(m.textureWidth,m.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,r),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new he(h.framebufferWidth,h.framebufferHeight,{format:ce,type:nt,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),le.setContext(i),le.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),M.near=A.near=k.near=t,M.far=A.far=k.far=n,(te!==M.near||ne!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),te=M.near,ne=M.far),M.layers.mask=e.layers.mask|6,k.layers.mask=M.layers.mask&-5,A.layers.mask=M.layers.mask&-3;let r=e.parent,a=M.cameras;oe(M,r);for(let e=0;e<a.length;e++)oe(a[e],r);M.projectionMatrix.copy(k.projectionMatrix),M.projectionMatrixInverse.copy(k.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,r)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=T*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(m!==null||h!==null)return c},this.setFoveation=function(e){c=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)},this.getCameraTexture=function(e){return y[e]};let P=null,le=new _n;le.setAnimationLoop(function(t,n){if(u=n.getViewerPose(l||o),g=n,u!==null){let t=u.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let n=!1;t.length!==M.cameras.length&&(M.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(h!==null)a=h.getViewport(i);else{let t=d.getViewSubImage(m,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[r];o===void 0&&(o=new ue,o.layers.enable(r),o.viewport=new fe,j[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),n===!0&&M.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&_){d=r.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,i.renderState)}if(a&&a.includes(`camera-access`)&&_){e.state.unbindTexture(),d=r.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new p,y[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],r=C[e];t!==null&&r!==void 0&&r.update(t,n,l||o)}P&&P(t,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),g=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},vc=new pn,yc=new I;yc.set(-1,0,0,0,1,0,0,0,1);function bc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(vc.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(yc),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,te(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function xc(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?D(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):D(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Sc=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cc=null;function wc(){return Cc===null&&(Cc=new l(Sc,16,16,dt,_),Cc.name=`DFG_LUT`,Cc.minFilter=on,Cc.magFilter=on,Cc.wrapS=it,Cc.wrapT=it,Cc.generateMipmaps=!1,Cc.needsUpdate=!0),Cc}var Tc=class{constructor(e={}){let{canvas:n=ne(),context:a=null,depth:o=!0,stencil:s=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:g=nt}=e;this.isWebGLRenderer=!0;let v;if(a!==null){if(typeof WebGLRenderingContext<`u`&&a instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=a.getContextAttributes().alpha}else v=c;let b=g,x=new Set([t,r,m]),S=new Set([nt,at,mn,_t,Se,cn]),w=new Uint32Array(4),T=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,O=null,k=[],A=[],j=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,te=!1,N=null,re=null,ie=null,oe=null;this._outputColorSpace=_e;let se=0,ce=0,P=null,le=-1,ue=null,de=new fe,pe=new fe,me=null,ge=new F(0),ye=0,be=n.width,xe=n.height,Ce=1,we=null,I=null,Te=new fe(0,0,be,xe),Ee=new fe(0,0,be,xe),et=!1,rt=new ve,it=new y,ot=!1,st=!1,ct=new pn,lt=new B,ut=new fe,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function pt(){return P===null?Ce:1}let L=a;function mt(e,t){return n.getContext(e,t)}let ht,gt,R,vt,z,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,ln,dn,fn,V;try{let e={alpha:!0,depth:o,stencil:s,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r188`),n.addEventListener(`webglcontextlost`,H,!1),n.addEventListener(`webglcontextrestored`,yn,!1),n.addEventListener(`webglcontextcreationerror`,bn,!1),L===null){let t=`webgl2`;if((L=mt(t,e))===null)throw mt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}hn()}catch(e){throw n.removeEventListener(`webglcontextlost`,H,!1),n.removeEventListener(`webglcontextrestored`,yn,!1),n.removeEventListener(`webglcontextcreationerror`,bn,!1),i(`WebGLRenderer: `+e.message),e}function hn(){ht=new Tr(L),ht.init(),dn=new pc(L,ht),gt=new ur(L,ht,e,dn),R=new dc(L,ht),gt.reversedDepthBuffer&&h&&R.buffers.depth.setReversed(!0),re=L.createFramebuffer(),ie=L.createFramebuffer(),oe=L.createFramebuffer(),vt=new ti(L),z=new vs,yt=new fc(L,ht,R,z,gt,dn,vt),bt=new wr(M),xt=new vn(L),fn=new cr(L,xt),St=new Er(L,xt,vt,fn),Ct=new ri(L,St,xt,fn,vt),an=new ni(L,gt,yt),tn=new dr(z),wt=new _s(M,bt,ht,gt,fn,tn),Tt=new bc(M,z),Et=new Ss,en=new nc(ht),rn=new sr(M,bt,R,Ct,v,u),nn=new uc(M,Ct,gt),V=new xc(L,vt,gt,R),on=new lr(L,ht,vt),ln=new ei(L,ht,vt),vt.programs=wt.programs,M.capabilities=gt,M.extensions=ht,M.properties=z,M.renderLists=Et,M.shadowMap=nn,M.state=R,M.info=vt}b!==1009&&(j=new ai(b,n.width,n.height,l,o,s));let gn=new _c(M,L);this.xr=gn,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&e!==Ce&&(Ce=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,t,r=!0){gn.isPresenting?D(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=t,n.width=Math.floor(e*Ce),n.height=Math.floor(t*Ce),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),j!==null&&j.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(be*Ce,xe*Ce).floor()},this.setDrawingBufferSize=function(e,t,r){be=e,xe=t,Ce=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),j!==null&&j.setSize(n.width,n.height),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(b===1009)i(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){D(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}j.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),R.viewport(de.copy(Te).multiplyScalar(pt()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),R.scissor(pe.copy(Ee).multiplyScalar(pt()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){R.setScissorTest(et=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){I=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=x.has(t)}if(e){let e=P.texture.type,t=S.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(w[0]=i,w[1]=a,w[2]=o,w[3]=r,L.clearBufferuiv(L.COLOR,0,w)):(T[0]=i,T[1]=a,T[2]=o,T[3]=r,L.clearBufferiv(L.COLOR,0,T))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,H,!1),n.removeEventListener(`webglcontextrestored`,yn,!1),n.removeEventListener(`webglcontextcreationerror`,bn,!1),j!==null&&j.dispose(),rn.dispose(),Et.dispose(),en.dispose(),yt.dispose(),z.dispose(),bt.dispose(),Ct.dispose(),St.dispose(),fn.dispose(),V.dispose(),wt.dispose(),gn.dispose(),gn.removeEventListener(`sessionstart`,wn),gn.removeEventListener(`sessionend`,Tn),En.stop()};function H(e){e.preventDefault(),ae(`WebGLRenderer: Context Lost.`),te=!0}function yn(){ae(`WebGLRenderer: Context Restored.`),te=!1;let e=vt.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;hn(),vt.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function bn(e){i(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function xn(e){let t=e.target;t.removeEventListener(`dispose`,xn),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){wt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&wt.releaseShaderCache(e)})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=dt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=mr(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=St.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;fn.setup(i,r,s,n,c);let h,g=on;if(c!==null&&(h=xt.get(c),(g=ln).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*pt()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*pt()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(ht.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?xt.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Sn(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),ot===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ar(e,t,r),e.side=0,e.needsUpdate=!0,ar(e,t,r),e.side=2):ar(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),O=en.get(n),O.init(t),A.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),N!==null&&N.updateLights(O.state.lightsArray),st=this.localClippingEnabled,(ot=tn.init(this.clippingPlanes,st))===!0&&tn.setGlobalState(this.clippingPlanes,t),N!==null&&nn.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Sn(o,n,t,e),r.add(o)}else Sn(i,n,t,e),r.add(i)}}),O=A.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ht.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Cn=null;function wn(){En.stop()}function Tn(){En.start()}let En=new _n;En.setAnimationLoop(function(e){Cn&&Cn(e)}),typeof self<`u`&&En.setContext(self),this.setAnimationLoop=function(e){Cn=e,gn.setAnimationLoop(e),e===null?En.stop():En.start()},gn.addEventListener(`sessionstart`,wn),gn.addEventListener(`sessionend`,Tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){i(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;N!==null&&N.renderStart(e,t);let n=gn.enabled===!0&&gn.isPresenting===!0,r=j!==null&&(P===null||n)&&j.begin(M,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),gn.enabled===!0&&gn.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(gn.cameraAutoUpdate===!0&&gn.updateCamera(t),t=gn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,P),O=en.get(e,A.length),O.init(t),O.state.textureUnits=yt.getTextureUnits(),A.push(O),ct.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?it.setFromArrayCamera(t):rt.setFromProjectionMatrix(ct,un,t.reversedDepth),st=this.localClippingEnabled,ot=tn.init(this.clippingPlanes,st),E=Et.get(e,k.length),E.init(),k.push(E),this.info.render.frame++,gn.enabled===!0&&gn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&er(e,t,-1/0,M.sortObjects)}er(e,t,0,M.sortObjects),E.finish(),N!==null&&N.updateLights(O.state.lightsArray),M.sortObjects===!0&&E.sort(we,I),(ft=gn.enabled===!1||gn.isPresenting===!1||gn.hasDepthSensing()===!1)&&rn.addToRenderList(E,e),this.info.autoReset===!0&&this.info.reset(),ot===!0&&tn.beginShadows();let a=O.state.shadowsArray;if(nn.render(a,e,t),ot===!0&&tn.endShadows(),(r&&j.hasRenderPass())===!1){let n=E.opaque,r=E.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)nr(n,r,e,i[t]);ft&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tr(E,e,n,n.viewport)}}else r.length>0&&nr(n,r,e,t),ft&&rn.render(e),tr(E,e,t)}P!==null&&ce===0&&(yt.updateMultisampleRenderTarget(P),yt.updateRenderTargetMipmap(P)),r&&j.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),fn.resetDefaultState(),le=-1,ue=null,A.pop(),A.length>0?(O=A[A.length-1],yt.setTextureUnits(O.state.textureUnits),ot===!0&&tn.setGlobalState(M.clippingPlanes,O.state.camera)):O=null,k.pop(),E=k.length>0?k[k.length-1]:null,N!==null&&N.renderEnd()};function er(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ut.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ct);let i=Ct.update(e),a=e.material;a.visible&&E.push(e,i,a,n,ut.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ut.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ut.copy(e.boundingSphere.center)),ut.applyMatrix4(e.matrixWorld).applyMatrix4(ct)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&E.push(e,i,c,n,ut.z,s,t)}}else a.visible&&E.push(e,i,a,n,ut.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)er(i[e],t,n,r)}function tr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),ot===!0&&tn.setGlobalState(M.clippingPlanes,n),r&&R.viewport(de.copy(r)),i.length>0&&U(i,t,n),a.length>0&&U(a,t,n),o.length>0&&U(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function nr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[r.id]===void 0){let e=ht.has(`EXT_color_buffer_half_float`)||ht.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[r.id]=new he(1,1,{generateMipmaps:!0,type:e?_:nt,minFilter:tt,samples:Math.max(4,gt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:sn.workingColorSpace})}let i=O.state.transmissionRenderTarget[r.id],a=r.viewport||de;i.setSize(a.z*M.transmissionResolutionScale,a.w*M.transmissionResolutionScale);let o=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(i),M.getClearColor(ge),(ye=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ft&&rn.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),O.setupLightsView(r),ot===!0&&tn.setGlobalState(M.clippingPlanes,r),U(e,n,r),yt.updateMultisampleRenderTarget(i),yt.updateRenderTargetMipmap(i),ht.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,rr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(yt.updateMultisampleRenderTarget(i),yt.updateRenderTargetMipmap(i))}M.setRenderTarget(o,c,l),M.setClearColor(ge,ye),d!==void 0&&(r.viewport=d),M.toneMapping=u}function U(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rr(o,t,n,s,l,c)}}function rr(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function ir(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ar(e,t,n){t.isScene!==!0&&(t=dt);let r=z.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=wt.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=wt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=bt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,xn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return pr(e,s),d}else s.uniforms=wt.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=wt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),pr(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ir(O.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function or(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ar(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function fr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ho.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function pr(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function mr(e,t,n,r,i){t.isScene!==!0&&(t=dt),yt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:sn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=bt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=O.state.lights;if(ot===!0&&(st===!0||e!==ue)){let t=e===ue&&r.id===le;tn.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==tn.numPlanes||v.numIntersection!==tn.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ir(O.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?or(r,t,i,s,h):ar(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(R.useProgram(S.program)&&(T=w=C=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(L,`projectionMatrix`,e.projectionMatrix),E.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(L,lt.setFromMatrixPosition(e.matrixWorld)),gt.logarithmicDepthBuffer&&E.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(L,`sunShadowMap`,y.state.sunShadowMap,yt),y.state.directionalShadowMap.length>0&&E.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,yt),y.state.spotShadowMap.length>0&&E.setValue(L,`spotShadowMap`,y.state.spotShadowMap,yt),y.state.pointShadowMap.length>0&&E.setValue(L,`pointShadowMap`,y.state.pointShadowMap,yt)),i.isSkinnedMesh){E.setOptional(L,i,`bindMatrix`),E.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(L,`boneTexture`,e.boneTexture,yt))}i.isBatchedMesh&&(E.setOptional(L,i,`batchingTexture`),E.setValue(L,`batchingTexture`,i._matricesTexture,yt),E.setOptional(L,i,`batchingIdTexture`),E.setValue(L,`batchingIdTexture`,i._indirectTexture,yt),E.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(L,`batchingColorTexture`,i._colorsTexture,yt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&an.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=wc()),w){if(E.setValue(L,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&hr(D,T),a&&r.fog===!0&&Tt.refreshFogUniforms(D,a),Tt.refreshMaterialUniforms(D,r,Ce,xe,O.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=ee,t=0;for(let n of O.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution,D.probesIntensity.value=e.intensity}ho.upload(L,fr(v),D,yt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ho.upload(L,fr(v),D,yt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(L,`center`,i.center),E.setValue(L,`modelViewMatrix`,i.modelViewMatrix),E.setValue(L,`normalMatrix`,i.normalMatrix),E.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];V.update(n,S),V.bind(n,S)}}return S}function hr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,R.viewport(de),R.scissor(pe),R.setScissorTest(me),le=-1;return}if(o.__webglFramebuffer===void 0)yt.setupRenderTarget(e);else if(o.__hasExternalTextures)yt.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);yt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&yt.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else de.copy(Te).multiplyScalar(Ce).round(),pe.copy(Ee).multiplyScalar(Ce).round(),me=et;if(n!==0&&(r=re),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(de),R.scissor(pe),R.setScissorTest(me),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}le=-1};function gr(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=gt.textureFormatReadable(e.format),t.__typeReadable=gt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,a,o,s,c=0){if(!(e&&e.isWebGLRenderTarget)){i(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let l=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&s!==void 0&&(l=l[s]),Array.isArray(l)&&(l=l[0]),l){let s=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,l);try{let s=e.textures[c],l=s.format,u=s.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+c);let d=gr(s);if(d.__formatReadable===!1){i(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(d.__typeReadable===!1){i(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-a&&L.readPixels(t,n,r,a,dn.convert(l),dn.convert(u),o)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,s)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=gr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,dn.convert(u),dn.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await C(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;yt.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dn.convert(t.format),_=dn.convert(t.type),v;t.isData3DTexture?(yt.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(yt.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(yt.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ie),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&yt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?yt.setTextureCube(e,0):e.isData3DTexture?yt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?yt.setTexture2DArray(e,0):yt.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){se=0,ce=0,P=null,R.reset(),fn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=sn._getUnpackColorSpace()}},Ec=`#f6efe0`,el=`#eab65a`,tl=`#c4552f`,nl=`#efe6d3`,W=`#9a6236`,G=`#623d24`,rl=`#5f8f3c`,il=`#7fae4c`,al=`#c3b9a6`,ol=`#2f7f7c`,sl=`#26384f`,cl=`#c23a2c`,ll=`#d8487f`,K=`#dca83f`,q=`#2b2f36`,J=`#f7f1e2`,Y=`#aab2b7`,ul=`#b5623d`,dl=`#7fa353`,fl={bevel:.035,colours:{[W]:`wood`,[G]:`wood`,[Ec]:`plaster`,[el]:`plaster`,[nl]:`plaster`,[tl]:`tiles`,[al]:`stone`,[rl]:`leaf`,[il]:`leaf`,[Y]:`metal`,[ul]:`stone`,[dl]:`grass`}},pl=(e,t,n,r,i,a=ul)=>e.of(`stone`).turned([[0,0],[.2,0],[.23,.05],[.31,.42],[.36,.42],[.37,.52],[.32,.53],[.3,.46]].map(([e,t])=>[e*i,t*i]),t,n,r,a).cylinder(.3*i,.3*i,.02*i,t,n+.46*i,r,`#4a3524`,16).turned([[0,0],[.33,0],[.38,.05]].map(([e,t])=>[e*i,t*i]),t,n-.005,r,a).of(),ml=(e,t,n,r,i=1,a)=>{pl(e,t,n,r,i),e.of(`leaf`).rod([t,n+.45*i,r],[t+.03,n+.75*i,r],.04*i,G).bush(.45*i,t,n+.92*i,r,rl,190,a).bush(.28*i,t+.24*i,n+1.2*i,r+.08,il,100,a).of()},hl=(e,t,n,r,i=1,a=16)=>{pl(e,t,n,r,i,`#e9e2d2`),gl(e,t,n+.45*i,r,i,a)},gl=(e,t,n,r,i=1,a=16)=>e.of(`leaf`).fronds(a,1.7*i,.2*i,t,n,r,rl).fronds(Math.round(a/2),1.2*i,.17*i,t,n,r,il,1.25).of(),_l=(e,t,n,r,i=ol,a=0)=>e.at(t,n,r,a,e=>{for(let t of[-1,1])e.rod([t*.33,0,.32],[t*.31,.66,.3],.032,W,.045).rod([t*.33,0,-.38],[t*.31,.66,-.31],.032,W,.042).rod([t*.31,.62,-.31],[t*.29,1.5,-.46],.042,W,.03),e.rod([t*.32,.26,.3],[t*.32,.26,-.34],.02,W);e.box(.76,.07,.74,0,.64,0,W).tilted(.62,.17,.05,0,1.4,-.445,-.16,W).tilted(.58,.1,.035,0,1.13,-.4,-.16,W).tilted(.58,.1,.035,0,.93,-.365,-.16,W),e.of(`fabric`).pillow(.68,.13,.64,0,.76,.02,i).of()}),vl=[`#a63a30`,`#2f6f6d`,`#c9973a`,`#2f4258`,`#c27a55`,`#e6dcc5`,`#5f7f45`,`#6d5380`,`#3f5f86`,`#8a4a3a`];function yl(e,t,n,r,i,a=.56){let o=t;for(;o<n-.12;){let t=.07+e.random()*.075,n=a*(.66+e.random()*.34),s=.3+e.random()*.09,c=vl[Math.floor(e.random()*vl.length)],l=i+.19;e.of(`fabric`).box(t,n,s,o+t/2,r,l-s/2,c).of(`paint`).box(t*.72,n-.035,s-.02,o+t/2,r+.025,l-s/2-.018,J);let u=e.random()>.5?`#e3c272`:J;e.box(t*.7,.025,.006,o+t/2,r+n*.78,l+.002,u).box(t*.7,.012,.006,o+t/2,r+n*.16,l+.002,u).of(),o+=t+.006}}function bl(e,t,n,r){e.box(t,n,.04,0,0,-.28,G);for(let r of[-1,1])e.box(.07,n,.58,r*(t-.07)/2,0,0,W);let i=(n-.13)/(r-1);for(let n=0;n<r;n++)e.box(t-.14,.055,.55,0,.07+n*i,0,W);return e.box(t-.14,.07,.03,0,0,.2,G).box(t+.08,.05,.64,0,n,0,W),e=>.125+e*i}var xl=(e,t,n,r,i,a,o=G,s=.09)=>e.of(`wood`).box(t,s,.08,r,i,a,o).box(t,s,.08,r,i+n-s,a,o).box(s,n-s*1.6,.08,r-t/2+s/2,i+s*.8,a,o).box(s,n-s*1.6,.08,r+t/2-s/2,i+s*.8,a,o).of(`paint`).box(t-s,n-s,.03,r,i+s/2,a-.01,J).of(),Sl=(e,t,n,r,i=J,a=i,o=1)=>{e.of(`gloss`),a&&e.turned([[0,0],[.08,0],[.17,.025],[.18,.035],[.1,.015]],t,n,r,a);let s=a?.02:0;e.turned([[.05,0],[.065,.01],[.1,.07],[.11,.15],[.1,.15],[.09,.075],[0,.03]],t,n+s,r,i).tube([[t+o*.1,n+s+.125,r],[t+o*.17,n+s+.115,r],[t+o*.165,n+s+.055,r],[t+o*.085,n+s+.045,r]],.013,i).cylinder(.097,.097,.004,t,n+s+.125,r,`#7d4320`,16).of()},Cl=(e,t,n,r,i=.27)=>{e.of(`paint`).globe(i,t,n,r,`#f2efe6`);let a=(1+Math.sqrt(5))/2,o=Math.hypot(1,a);for(let s of[-1,1])for(let c of[-a,a])for(let[a,l,u]of[[0,s,c],[s,c,0],[c,0,s]])e.globe(i*.34,t+a/o*i*.71,n+l/o*i*.71,r+u/o*i*.71,q);e.of()},wl=new B;function Tl(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;wl.copy(t),wl[r]=0,wl.normalize();let l=.5*o/(o+s),u=1-wl.angleTo(e)/c;return Math.sign(wl[n])===1?u*l:s/(o+s)+l+l*(1-u)}var El=class e extends L{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new B,c=new B,l=new B(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new B,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Tl(m,c,`z`,`y`,i,n),f[a+1]=1-Tl(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Tl(m,c,`z`,`y`,i,n),f[a+1]=1-Tl(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Tl(m,c,`x`,`z`,i,e),f[a+1]=Tl(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Tl(m,c,`x`,`z`,i,e),f[a+1]=1-Tl(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Tl(m,c,`x`,`y`,i,e),f[a+1]=1-Tl(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Tl(m,c,`x`,`y`,i,e),f[a+1]=1-Tl(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},eu=H.lights_fragment_begin.replace(`getPointLightInfo( pointLight, geometryPosition, directLight );`,`$& directLight.color *= smoothstep( 0.0, 0.08, dot( directLight.direction, nonPerturbedNormal ) );`),tu=[`paint`,`wood`,`fabric`,`plaster`,`tiles`,`stone`,`grass`,`leaf`,`gloss`,`metal`],nu=`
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
`,ru=`
  if (uCorners > 0.5) {
    vec3 open = 1.0 - abs(normalize(vRoomFace));
    vec3 edge = vec3(4.0 - abs(vInRoom.x), min(vInRoom.y, 4.5 - vInRoom.y), vInRoom.z + 4.0);
    vec3 dim = 1.0 - 0.42 * open * exp(-max(edge, 0.0) * 2.1);
    diffuseColor.rgb *= dim.x * dim.y * dim.z;
  }
`;function iu(e,t){return e.onBeforeCompile=e=>{e.uniforms.uInRoom={value:t??new pn},e.uniforms.uCorners={value:+!!t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
${nu}`).replace(`#include <color_fragment>`,`#include <color_fragment>
vec3 made = surfaceAt(vSpot, normalize(vFace));
diffuseColor.rgb *= made.x;
${ru}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = made.z;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = is(9.0) ? 0.55 : 0.0;`).replace(`#include <lights_fragment_begin>`,eu).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec3 dx = dFdx(-vViewPosition); vec3 dy = dFdy(-vViewPosition);
          vec3 r1 = cross(dy, normal); vec3 r2 = cross(normal, dx);
          float det = dot(dx, r1);
          // A step between two tiles is no steeper than this, or single dots would sparkle
          vec2 rise = clamp(vec2(dFdx(made.y), dFdy(made.y)), vec2(-0.7 * length(dx), -0.7 * length(dy)), vec2(0.7 * length(dx), 0.7 * length(dy)));
          vec3 slope = sign(det) * (rise.x * r1 + rise.y * r2);
          normal = normalize(max(abs(det), 1e-9) * normal - slope);
        }`)},e.customProgramCacheKey=()=>`finished`,e}function au(e){let t=e.index?e.toNonIndexed():e,n=t.clone();for(let e of Object.keys(n.attributes)){let t=n.attributes[e],r=e===`normal`?-1:1;for(let e=0;e<t.count;e+=3){let[n,r]=[e+1,e+2],[i,a,o]=[t.getX(n),t.getY(n),t.getZ(n)];t.setXYZ(n,t.getX(r),t.getY(r),t.getZ(r)),t.setXYZ(r,i,a,o)}if(r<0)for(let e=0;e<t.count;e++)t.setXYZ(e,-t.getX(e),-t.getY(e),-t.getZ(e))}return nn([t,n])}var ou=matchMedia(`(pointer: coarse)`).matches||Math.min(innerWidth,innerHeight)<600;function su(e){if(e.index)return e;let t=Object.values(e.attributes),n=t[0].count,r=t.reduce((e,t)=>e+t.itemSize,0),i=new Int32Array(n*r),a=0;for(let e of t){let{array:t,itemSize:o}=e;for(let e=0;e<n;e++)for(let n=0;n<o;n++)i[e*r+a+n]=Math.round(t[e*o+n]*4096);a+=o}let o=2**Math.ceil(Math.log2(n*2)),s=new Int32Array(o).fill(-1),c=new Uint32Array(n),l=new Uint32Array(n),u=0;for(let e=0;e<n;e++){let t=0;for(let n=0;n<r;n++)t=Math.imul(t^i[e*r+n],0x9e3779b1)+(t>>>13);let n=(t^t>>>15)&o-1;for(;;){let t=s[n];if(t<0){s[n]=u,l[u]=e,c[e]=u++;break}let a=l[t]*r,d=!0;for(let t=0;d&&t<r;t++)d=i[a+t]===i[e*r+t];if(d){c[e]=t;break}n=n+1&o-1}}let d=new Ee;for(let[t,n]of Object.entries(e.attributes)){let e=new Float32Array(u*n.itemSize);for(let t=0;t<u;t++)for(let r=0;r<n.itemSize;r++)e[t*n.itemSize+r]=n.array[l[t]*n.itemSize+r];d.setAttribute(t,new rn(e,n.itemSize))}return d.setIndex(new rn(u<65536?new Uint16Array(c):c,1))}var cu=.62,lu=[],uu=new se,du=ou?34:62;function fu(e){for(let t of lu){if(!t.mesh.parent?.parent)continue;t.mesh.geometry.boundingSphere||t.mesh.geometry.computeBoundingSphere(),uu.copy(t.mesh.geometry.boundingSphere).applyMatrix4(t.mesh.matrixWorld);let n=uu.center.distanceTo(e)-uu.radius,r=t.mesh.geometry.drawRange.count===t.large,i=n>du+(r?-4:4);i!==r&&t.mesh.geometry.setDrawRange(0,i?t.large:1/0)}}var pu=class{finish;body=[];glass=[];height=0;roofing=.62;frame=new pn;made=null;dice=7;constructor(e){this.finish=e}random(){return this.dice=this.dice*16807%0x7fffffff,this.dice/0x7fffffff}of(e=null){return this.made=e,this}at(e,t,n,r,i){let a=this.frame.clone();return this.frame.multiply(new pn().makeRotationY(V.degToRad(r)).setPosition(e,t,n)),i(this),this.frame.copy(a),this}add(e,t,n,r,i,a=!1){let o=e.index?e.toNonIndexed():e;o.deleteAttribute(`uv`),o.translate(t,n,r),this.finish&&!a&&this.describe(o,i),o.applyMatrix4(this.frame);let s=o.attributes.position.count;return o.attributes.color||this.paint(o,s,i),(a?this.glass:this.body).push(o),o.computeBoundingBox(),this.height=Math.max(this.height,o.boundingBox.max.y),this}describe(e,t){e.computeBoundingBox();let n=e.boundingBox.getSize(new B),r=n.x>=n.y&&n.x>=n.z?0:n.y>=n.z?1:2,i=tu.indexOf(this.made??this.finish.colours[t]??`paint`),a=Math.floor(this.random()*90),o=e.attributes.position.count,s=new Float32Array(o*3);for(let e=0;e<o;e++)s.set([i,r,a],e*3);e.setAttribute(`surface`,new rn(s,3))}paint(e,t,n){let{r,g:i,b:a}=typeof n==`number`?new F().setRGB(n,n,n,St):new F(n),o=new Float32Array(t*3);for(let e=0;e<t;e++)o.set([r,i,a],e*3);e.setAttribute(`color`,new rn(o,3))}block(e,t,n){let r=Math.min(e,t,n),i=Math.min(this.finish?.bevel??0,r*.3);return i<.012||ou&&r<1||r<(this.finish?.plain??0)||Math.max(e,t,n)>4.3&&r<.2?new L(e,t,n):new El(e,t,n,1,i)}mesh(e,t,n,r,i,a=!1){return this.add(e,t,n,r,i,a)}loft(e,t,n=!0,r=!0,i=!1){let a=e[0].length,o=[],s=(e,t,n)=>{o.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2])};for(let t=0;t<e.length-1;t++){let n=e[t],r=e[t+1];for(let e=0;e<a;e++){let t=(e+1)%a;s(n[e],r[e],r[t]),s(n[e],r[t],n[t])}}let c=(e,t)=>{let n=[e.reduce((e,t)=>e+t[0],0)/a,e.reduce((e,t)=>e+t[1],0)/a,e.reduce((e,t)=>e+t[2],0)/a];for(let r=0;r<a;r++){let i=(r+1)%a;t?s(n,e[i],e[r]):s(n,e[r],e[i])}};n&&c(e[0],!0),r&&c(e[e.length-1],!1);let l=new Ee;l.setAttribute(`position`,new P(o,3));let u=vt(l,1e-4);return u.computeVertexNormals(),l.dispose(),this.add(u,0,0,0,t,i)}scaled(e,t){let n=this.frame.clone();return this.frame.scale(new B(e,e,e)),t(this),this.frame.copy(n),this}box(e,t,n,r=0,i=0,a=0,o=.8){return this.add(this.block(e,t,n),r,i+t/2,a,o)}tilted(e,t,n,r,i,a,o,s){return this.add(this.block(e,t,n).rotateX(o),r,i,a,s)}cylinder(e,t,n,r=0,i=0,a=0,o=.8,s=24){return this.add(new ln(e,t,n,s),r,i+n/2,a,o)}dome(t,n=0,r=0,i=0,a=.8){return this.add(new e(t,24,10,0,Math.PI*2,0,Math.PI/2),n,r,i,a)}ball(t,n=0,r=0,i=0,a=.8){return this.add(new e(t,14,10),n,r,i,a)}globe(t,n,r,i,a){return this.add(new e(t,24,18),n,r,i,a)}roof(e,t,n,r=0,i=0,a=0,o=this.roofing){let s=new ln(1,1,1,3,1);s.rotateZ(Math.PI/2).rotateX(-Math.PI/2),s.computeBoundingBox();let c=s.boundingBox.getSize(new B);s.translate(0,-s.boundingBox.min.y,0).scale(e/c.x,t/c.y,n/c.z);let l=s.toNonIndexed();return l.computeVertexNormals(),this.add(l,r,i,a,o)}soft(e,t,n,r,i,a,o,s=.45){return this.add(new El(e,t,n,3,Math.min(e,t,n)*s),r,i+t/2,a,o)}pillow(t,n,r,i,a,o,s,c=0,l=.5){let u=new e(1,20,14);u.deleteAttribute(`uv`),u.deleteAttribute(`normal`);let d=u.attributes.position,f=(e,t)=>Math.sign(e)*Math.abs(e)**t,p=n<=r&&n<=t?1:r<=t?2:0;for(let e=0;e<d.count;e++){let i=[d.getX(e),d.getY(e),d.getZ(e)].map((e,t)=>f(e,t===p?.9:l));d.setXYZ(e,i[0]*t/2,i[1]*n/2,i[2]*r/2)}let m=vt(u,1e-4);return m.computeVertexNormals(),this.add(m.rotateX(c),i,a,o,s)}turned(e,t,n,r,i,a=22){return this.add(new Et(e.map(([e,t])=>new we(e,t)),a),t,n,r,i)}rod(e,t,n,r,i=n,a=10){let[o,s]=[new B(...e),new B(...t)],c=new ln(i,n,o.distanceTo(s),a);c.applyQuaternion(new v().setFromUnitVectors(new B(0,1,0),s.clone().sub(o).normalize()));let l=o.add(s).multiplyScalar(.5);return this.add(c,l.x,l.y,l.z,r)}tube(e,t,n,r=e.length*5){return this.add(new Te(new gt(e.map(e=>new B(...e))),r,t,7),0,0,0,n)}hanging(e,t,n,r,i,a,s=4,c=.05){let l=new o(e,t,Math.max(10,s*8),8),u=l.attributes.position;for(let n=0;n<u.count;n++){let[r,i]=[u.getX(n)/e+.5,.5-u.getY(n)/t];u.setXYZ(n,u.getX(n)*(1-.06*Math.sin(i*Math.PI)),u.getY(n)+.015*Math.sin(r*9)*i,Math.sin(r*s*Math.PI*2+i*.7)*c*(.55+.45*i)+Math.sin(r*5+i*4)*c*.4*i)}return l.computeVertexNormals(),this.add(au(l),n,r-t/2,i,a)}draped(e,t,n,r,i,a,s,c=.03,l=!0){let[u,d]=[30,30],f=t+n*(l?2:1),p=new o(1,1,u,d).rotateX(-Math.PI/2),m=p.attributes.position;for(let r=0;r<m.count;r++){let i=m.getX(r)*(e+n*2),a=m.getZ(r)*f+(l?0:n/2),o=[Math.max(0,Math.abs(i)-e/2),Math.max(0,a>0?a-t/2:l?-a-t/2:0)],s=Math.max(...o),u=Math.sin(i*2.1+a*1.3)*.5+Math.sin(i*4.7-a*3.1+1)*.3+Math.sin(a*6.3+i*1.7)*.2,d=s>0?.03+Math.min(1,s*3)*.035*(1+Math.sin((o[0]>o[1]?a:i)*9)):0;m.setXYZ(r,V.clamp(i,-e/2,e/2)+(o[0]?Math.sign(i)*d:0),.015+(s?-s:c*(.6+u)),V.clamp(a,-t/2,t/2)+(o[1]?Math.sign(a)*d:0))}return p.computeVertexNormals(),this.add(au(p),r,i,a,s)}sling(e,t,n,r){let i=new gt(e.map(([e,t])=>new B(0,t,e))),a=new o(1,1,1,24),s=a.attributes.position;for(let e=0;e<s.count;e++){let n=i.getPoint(.5-s.getY(e));s.setXYZ(e,s.getX(e)*t,n.y,n.z)}return a.computeVertexNormals(),this.add(au(a),n,0,0,r)}board(e,t,n,r){let i=new x(new wt(e.map(([e,t])=>new we(e,t))),{depth:t,bevelEnabled:!1});return this.add(i.rotateY(-Math.PI/2),n+t/2,0,0,r)}bush(e,t,n,r,i,a=110,o,s=1,c=2){let l=this.made;this.made=`leaf`;let u=typeof i==`number`?new F().setRGB(i,i,i,St):new F(i),d=o?new F(o):u,f=new Ct(e*.78,c),p=f.attributes.position,m=new B;for(let n=0;n<p.count;n++)m.fromBufferAttribute(p,n),m.multiplyScalar(1+.16*Math.sin(m.x/e*5+t*3)*Math.cos(m.z/e*4+r)+.08*Math.sin(m.y/e*7)),p.setXYZ(n,m.x,m.y*s,m.z);f.computeVertexNormals(),this.add(f,t,n,r,`#${u.clone().multiplyScalar(.62).getHexString()}`);let h=[],g=[],_=[],[v,y,b,x]=[new B,new B,new B,new F];for(let t=0;t<a;t++){let n=1-2*(t+.5)/a,r=t*2.39996+this.random()*.5,i=Math.sqrt(1-n*n);v.set(Math.cos(r)*i,n,Math.sin(r)*i);let c=!!o&&this.random()<.55,l=e*(c?2:3)*Math.max(.055,Math.min(.12,1/Math.sqrt(a)))*(.7+this.random()*.6);b.set(this.random()-.5,this.random()*.7-.45,this.random()-.5).multiplyScalar(1.5).add(v).normalize(),y.crossVectors(b,v).normalize().multiplyScalar(l*(c?.55:.34)),y.lengthSq()<1e-8&&y.set(l*.3,0,0);let f=v.clone().multiplyScalar(e*(.72+this.random()*.2)),p=f.clone().addScaledVector(b,l*1.5),m=f.clone().addScaledVector(b,l*.65).addScaledVector(v,l*.12),[S,C]=[m.clone().add(y),m.clone().sub(y)];x.copy(c?d:u).multiplyScalar(.78+this.random()*.5);for(let e of[f,S,p,f,p,C,f,p,S,f,C,p])h.push(e.x,e.y*s,e.z),g.push(v.x,v.y*.8+.25,v.z),_.push(x.r,x.g,x.b)}let S=new Ee;return S.setAttribute(`position`,new P(h,3)),S.setAttribute(`normal`,new P(g,3)),S.setAttribute(`color`,new P(_,3)),this.add(S,t,n,r,i),this.made=l,this}fronds(e,t,n,r,i,a,s,c=1){for(let l=0;l<e;l++){let e=l*2.39996,u=.35+.65*(l*.618%1),d=t*(.75+this.random()*.35),f=new o(1,1,2,7),p=f.attributes.position;for(let e=0;e<p.count;e++){let t=p.getY(e)+.5,r=Math.sin(Math.min(1,t*.92+.08)*Math.PI)**.7*n,i=Math.abs(p.getX(e))*r*.5;p.setXYZ(e,p.getX(e)*r,d*c*(t*1.15-t*t*u*.95)+i,d*u*t*.95)}f.computeVertexNormals(),this.add(au(f).rotateY(e),r,i,a,s)}return this}footprints(){return this.body.map(e=>e.boundingBox).filter(e=>e.min.y<.32&&e.max.y-e.min.y>.12&&e.max.x-e.min.x<6&&e.max.z-e.min.z<6)}leaf(e,t,n=.66){let r=new L(.42,.07,1.7).translate(0,0,.8).rotateX(.42).rotateY(e);return this.add(r,0,t,0,n)}window(e,t,n,r,i,a=`front`){let o=a===`front`?new L(e,t,.12):new L(.12,t,e);return this.add(o,n,r+t/2,i,1,!0)}windows(e,t,n,r,i=1,a=0,o=2.2){for(let s=0;s<t;s++)for(let t=0;t<e;t++){let c=n/e;this.window(c*.55,1.1,a-n/2+c*(t+.5),i+s*o,r)}return this}build(e,t){let n=new ye,r=new B,i=new Set(this.body.filter(e=>e.boundingBox.getSize(r).length()<cu));this.body=[...this.body.filter(e=>!i.has(e)),...i];let a=this.body.reduce((e,t)=>e+(i.has(t)?0:t.attributes.position.count),0);for(let[r,o]of[[this.body,e],[this.glass,t]]){if(!r.length)continue;let t=new pe(su(nn(r)),o);t.castShadow=o===e,t.receiveShadow=!0,r===this.body&&i.size>20&&lu.push({mesh:t,large:a}),n.add(t),r.forEach(e=>e.dispose())}return n}},mu=`#f2e6cf`,hu=`#cbb592`,gu=`#b29870`,_u=`#7d4634`,vu=`#525d68`,yu=`#3d4650`,bu=`#b85233`,X=`#363c44`,xu=`#8d969b`,Su=`#d9a441`,Cu=`#33373e`,wu=`#4b5058`,Tu=`#9d988e`,Eu=`#787774`,ed=`#f5f2ea`,td=`#246f78`,nd=`#a83338`,rd=`#dc5a2c`,id=`#c43a2e`,ad=`#e6b238`,od=`#23262b`,sd=`#233342`,cd=`#1c2d49`,ld=`#2da85c`,ud={bevel:.03,plain:.24,colours:{[mu]:`plaster`,"#efe5d2":`plaster`,[Ec]:`plaster`,[J]:`paint`,[ed]:`paint`,[hu]:`stone`,[gu]:`stone`,[_u]:`plaster`,[W]:`wood`,[G]:`wood`,[vu]:`paint`,[yu]:`metal`,[bu]:`tiles`,[X]:`metal`,[Y]:`metal`,[xu]:`metal`,[Su]:`metal`,[Cu]:`stone`,[wu]:`stone`,[Tu]:`stone`,[Eu]:`stone`,[od]:`stone`,[td]:`paint`,[nd]:`paint`,[rd]:`paint`,[id]:`paint`,[ad]:`paint`,[K]:`paint`,[q]:`paint`,[sd]:`gloss`,[cd]:`gloss`,[rl]:`leaf`,[il]:`leaf`,[ll]:`leaf`,[ld]:`gloss`}};function dd(e,t,n,r,i,a,o=28){let s=new Et(t.map(([e,t])=>new we(Math.max(.001,e),t)),o);s.rotateZ(-Math.PI/2),s.computeVertexNormals(),e.mesh(s,n,r,i,a)}function fd(e,t,n,r,[i,a],[o,s],c,l=0,u=.012,d=!1){let f=e=>{let n=t.findIndex(t=>t[1]>=e);if(n<=0)return t[n<0?t.length-1:0][0];let[[r,i],[a,o]]=[t[n-1],t[n]];return r+(a-r)*(e-i)/(o-i)},p=Math.ceil((a-i)/.3-.01),m=Math.ceil((s-o)/14),h=(e,t)=>{let c=V.degToRad(o+(s-o)*t/m),d=i+(a-i)*e/p+l*t/m,h=f(d)+u;return[d,n+h*Math.cos(c),r*h*Math.sin(c)]},g=[];for(let e=0;e<p;e++)for(let t=0;t<m;t++){let[n,i,a,o]=[h(e,t),h(e+1,t),h(e+1,t+1),h(e,t+1)];g.push(...(r>0?[n,a,i,n,o,a]:[n,i,a,n,a,o]).flat())}let _=new Ee;_.setAttribute(`position`,new P(g,3)),_.computeVertexNormals(),e.mesh(_,0,0,0,c,d)}function pd(e,t,n,r,i,a,[o,s]){for(let c of i)fd(e,t,n,r,[c-a/2-.018,c+a/2+.018],[o-1.6,s+1.6],Y,0,.016),fd(e,t,n,r,[c-a/2,c+a/2],[o,s],1,0,.022,!0)}function md(e,t,n,r,i,a,[o,s]){let c=s-o;fd(e,t,n,r,[i-a/2-.022,i+a/2+.022],[o-1.6,s+1.6],X,0,.018),fd(e,t,n,r,[i-a/2,i+a/2],[o,s],ed,0,.026),fd(e,t,n,r,[i-a*.22,i+a*.22],[o+c*.2,o+c*.42],1,0,.032,!0),fd(e,t,n,r,[i+a*.16,i+a*.36],[o+c*.55,o+c*.6],X,0,.032)}function hd(e,t,n,r){let i=t.map(e=>(n===1?e:[...e].reverse()).slice(6).concat([n===1?e[0]:e[e.length-1]]).map(e=>new B(...e))),a=[1,.78,.54,.32,.15,.05,0],o=(e,t)=>{let n=Math.min(i.length-2,Math.floor(e*(i.length-1))),r=e*(i.length-1)-n,o=Math.max(0,a.findIndex((e,n)=>n<6&&t<=e&&t>=a[n+1])),s=(a[o]-t)/(a[o]-a[o+1]),c=e=>e[o].clone().lerp(e[o+1],s);return c(i[n]).lerp(c(i[n+1]),r).add(new B(0,.012,0))},s=[],c=(e,t,n)=>{let[r,i,a,o]=[e.clone().sub(n),e.clone().add(n),t.clone().add(n),t.clone().sub(n)],c=i.clone().sub(r).cross(a.clone().sub(r)).y>0;for(let e of c?[r,i,a,r,a,o]:[r,a,i,r,o,a])s.push(e.x,e.y,e.z)},l=(t.length-1)*2;for(let e of[.16,.74])for(let t=0;t<l;t++)c(o((t+.02)/l,e),o((t+1)/l-.001,e),new B(.011,0,0));for(let e of r)c(o(e,.74),o(e,.985),new B(0,0,.011));let u=new Ee;u.setAttribute(`position`,new P(s,3)),u.computeVertexNormals(),e.mesh(u,0,0,0,`#8f989e`)}function gd(e,t,n,r=!0,i=!0){let a=t[0].length,o=[],s=(e,t,n)=>o.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2]);for(let e=0;e<t.length-1;e++){let n=t[e],r=t[e+1];for(let e=0;e<a;e++){let t=(e+1)%a;s(n[e],r[e],r[t]),s(n[e],r[t],n[t])}}let c=(e,t)=>{let n=[e.reduce((e,t)=>e+t[0],0)/a,e.reduce((e,t)=>e+t[1],0)/a,e.reduce((e,t)=>e+t[2],0)/a];for(let r=0;r<a;r++){let i=(r+1)%a;t?s(n,e[i],e[r]):s(n,e[r],e[i])}};r&&c(t[0],!0),i&&c(t[t.length-1],!1);let l=new Ee;l.setAttribute(`position`,new P(o,3)),l.computeVertexNormals(),e.mesh(l,0,0,0,n)}function _d(e,t,n,r,i,a){let o=[0,.05,.15,.32,.54,.78,1,.78,.54,.32,.15,.05],s=[0,-.3,-.42,-.4,-.3,-.15,0,.22,.46,.6,.54,.34],c=o.map((a,o)=>[e+a*t,n+s[o]*r,i]);return a===1?c:c.reverse()}function vd(e,t,n,r){let i=[1,.72,.44,.18,.05,0,.05,.18,.44,.72],a=[0,.25,.45,.5,.34,0,-.34,-.5,-.45,-.25];return i.map((i,o)=>[e+i*t,n,a[o]*r])}function yd(e,t,n,r,i,a,o,s,c){let[l,u]=[t/2,n/2],d=new wt;d.moveTo(-l+r,-u).lineTo(l-r,-u).quadraticCurveTo(l,-u,l,-u+r).lineTo(l,u-r).quadraticCurveTo(l,u,l-r,u).lineTo(-l+r,u).quadraticCurveTo(-l,u,-l,u-r).lineTo(-l,-u+r).quadraticCurveTo(-l,-u,-l+r,-u);let f=new x(d,{depth:i,bevelEnabled:!1,curveSegments:10});f.rotateX(Math.PI/2),f.computeVertexNormals(),e.mesh(f,a,o+i,s,c)}function bd(e,t,n,r,i,a,o,s){let c=i/2,l=1.6,u=r-n,d=new wt;d.moveTo(-c-l,0).quadraticCurveTo(-c,0,-c,l).lineTo(-c,u-l).quadraticCurveTo(-c,u,-c-l,u).lineTo(c+l,u).quadraticCurveTo(c,u,c,u-l).lineTo(c,l).quadraticCurveTo(c,0,c+l,0).closePath();let f=new x(d,{depth:o,bevelEnabled:!1,curveSegments:8});f.rotateX(Math.PI/2),f.computeVertexNormals(),e.mesh(f,t,a+o,n,s)}function xd(e,t,n,r,i,a){let o=i*1.56;for(let i of[-.32,.32])e.of(`metal`).rod([t-o/2,n+.02-i*Math.sin(a),r+i],[t+o/2,n+.02-i*Math.sin(a),r+i],.022,Y).of();for(let s=0;s<i;s++){let i=t-o/2+.78+s*1.56;e.of(`metal`).tilted(1.46,.045,1.06,i,n+.07,r,a,`#b9c1c6`).of(`gloss`).tilted(1.38,.02,.98,i,n+.096,r+.012,a,cd);for(let t=1;t<6;t++)e.tilted(.012,.004,.98,i-.69+t*.23,n+.11,r+.018,a,`#7d8ea3`);for(let t=1;t<4;t++)e.tilted(1.38,.004,.012,i,n+.11-(t-2)*.11,r+.018+(t-2)*.23,a,`#7d8ea3`);e.of()}}function Sd(e,t,n,r,i,a,o,s=2){e.window(t,n,r,i,a+o*.02),e.box(t+.24,.09,.22,r,i-.09,a+o*.05,hu),e.box(t+.2,.1,.18,r,i+n,a+o*.04,hu);for(let s of[-t/2-.05,t/2+.05])e.box(.1,n,.14,r+s,i,a+o*.03,J);for(let c=1;c<s;c++)e.box(.04,n,.05,r-t/2+t*c/s,i,a+o*.05,X);e.box(t,.04,.05,r,i+n*.58,a+o*.05,X)}function Cd(e,t,n,r,i,a,o=.68,s=W){let c=Math.hypot(r-t,i-n),l=Math.max(2,Math.round(c/.28));for(let s=0;s<=l;s++){let c=s/l;e.cylinder(.02,.022,o-.05,t+(r-t)*c,a,n+(i-n)*c,X,6)}e.rod([t,a+o-.04,n],[r,a+o-.04,i],.035,s,.035,8),e.rod([t,a+.12,n],[r,a+.12,i],.02,X,.02,6)}function wd(e,t,n,r,i=0){e.at(t,n,r,i,e=>{for(let t of[-.52,.52])e.box(.06,.34,.38,t,0,0,X),e.rod([t,.32,-.16],[t,.68,-.22],.028,X);for(let t of[-.12,0,.12])e.box(1.3,.04,.09,0,.34,t,W);for(let t of[.48,.62])e.tilted(1.3,.08,.035,0,t,-.19,-.16,W)})}function Td(e,t,n,r,i,a=q){let o=.85,s=Math.floor((n-t)/o);for(let n=0;n<s;n++)e.box(.83,.1,.16,t+(n+.5)*o,r,i,n%2?J:a)}function Ed(e){let[t,n]=[-14.8,-11.5];yd(e,32.4,10.6,1,.24,t,0,n,hu),Td(e,t-15.2,t+15.2,.18,n+5.22,ad),Td(e,t-15.2,t+15.2,.18,n-5.22,q);for(let r of[-1,1]){let i=t+r*9.85;e.box(10.5,4.05,6.4,i,.24,n,mu),e.box(10.58,.34,6.52,i,.24,n,_u),e.box(10.62,.18,6.56,i,4.15,n,hu);for(let t of[-1,1])for(let a=0;a<7;a++)e.box(a%2?.5:.34,.44,a%2?.34:.5,i+r*5.08,.62+a*.5,n+t*3.08,hu);for(let t=0;t<4;t++){let r=i-3.6+t*2.4;for(let i of[1,-1]){e.window(1.86,2.75,r,.76,n+i*3.21),e.box(1.96,.1,.2,r,.66,n+i*3.24,hu);for(let t of[-.46,.46])e.box(.045,2.75,.06,r+t,.76,n+i*3.25,X);for(let t of[1.68,2.62])e.box(1.86,.045,.06,r,t,n+i*3.25,X);t<3&&e.box(.34,3.55,.26,r+1.2,.58,n+i*3.18,hu)}}e.box(10.55,.16,6.7,i+r*.05,4.28,n,`#c89b6e`);let a=t+r*4.85,o=i+r*5.18;Cd(e,Math.min(a,o),n+3.22,Math.max(a,o),n+3.22,4.44,.68,W),Cd(e,o,n-3.1,o,n+3.22,4.44,.68,W);for(let t of[i,o])e.box(.28,.82,.28,t,4.44,n+3.22,J).box(.36,.07,.36,t,5.26,n+3.22,hu).globe(.13,t,5.44,n+3.22,J);wd(e,i-r*1.4,4.44,n+2.35,0),ml(e,i+r*3.8,4.44,n+2.6,.9,ll),hl(e,i-r*3.2,4.44,n+2.6,.82,12);let s=n-.7,c=10.1,l=t+r*9.77;e.box(9.9,1.15,4.1,l,4.44,s,mu);for(let t=0;t<4;t++)Sd(e,1.32,.68,l-3.45+t*2.3,4.720000000000001,s+2.06,1,2);e.roof(c,1.5,5.2,l,5.59,s,bu);for(let t=0;t<22;t++)e.rod([l-c/2+.2+t*.44,7.07,s],[l-c/2+.58+t*.44,7.09,s],.12,`#9e4124`,.135,10);for(let t of[s+2.58,s-2.58]){e.box(c,.16,.06,l,5.48,t,J),e.rod([l-c/2,5.5600000000000005,t+Math.sign(t-s)*.08],[l+c/2,5.5600000000000005,t+Math.sign(t-s)*.08],.065,xu);for(let n=0;n<10;n++)e.box(.08,.1,.42,l-4.3+n*.95,5.460000000000001,t-Math.sign(t-s)*.18,G)}let u=Math.atan2(1.5,2.6),d=l+r*(c/2-.03);for(let t of[-1,1])e.tilted(.07,.18,3,d,6.32,s+t*1.3,t*u,J);let f=i+r*5.18;e.tube([[f,5.5200000000000005,s-2.65],[f,5.24,s-2.35],[f,.3,s-2.2]],.048,xu,20),xd(e,l,6.380000000000001,s+1.2,4,u)}e.box(9.2,6.25,7.6,t,.24,n,mu),e.box(9.36,.38,7.8,t,.24,n,_u),e.box(9.44,.22,7.9,t,3.55,n,hu),e.box(9.52,.26,8,t,6.36,n,hu);for(let r of[1,-1]){for(let i of[-2.75,0,2.75]){e.window(2.05,2.55,t+i,.78,n+r*3.81),e.box(2.2,.12,.24,t+i,.68,n+r*3.84,hu);for(let a of[-.66,0,.66])e.box(.045,2.55,.06,t+i+a,.78,n+r*3.85,X);e.box(2.05,.05,.06,t+i,2.1,n+r*3.85,X);let a=4.08,o=.88;e.window(o*2,1.15,t+i,a,n+r*3.81),e.window(o*1.45,o*.68,t+i,5.23,n+r*3.81),e.box(2.06,.12,.24,t+i,3.96,n+r*3.84,hu);for(let o of[-.96,.96])e.box(.16,1.15,.18,t+i+o,a,n+r*3.84,hu);for(let a=0;a<7;a++){let o=Math.PI*(a+.5)/7;e.box(.22,.22,.2+(a===3?.07:0),t+i+Math.cos(o)*.96,5.13+Math.sin(o)*.96,n+r*3.84,hu)}e.box(.045,1.678,.06,t+i,a,n+r*3.86,X),e.box(o*2,.045,.06,t+i,4.8,n+r*3.86,X)}for(let i of[-4.25,-1.38,1.38,4.25])e.box(.42,5.8,.32,t+i,.6,n+r*3.78,hu)}e.roof(9.42,2.35,9.4,t,6.62,n,bu);let r=Math.atan2(2.35,4.7);for(let i of[t-4.68,t+4.68])for(let t of[-1,1])e.tilted(.08,.2,5.26,i,7.76,n+t*2.35,t*r,J);for(let r=0;r<21;r++)e.rod([t-4.5+r*.43,8.95,n],[t-4.12+r*.43,8.97,n],.14,`#9e4124`,.155,12);for(let r of[n+4.68,n-4.68]){e.box(9.42,.2,.07,t,6.48,r,J),e.rod([t-4.74,6.58,r+Math.sign(r-n)*.09],[t+4.74,6.58,r+Math.sign(r-n)*.09],.075,xu);for(let i=0;i<11;i++)e.box(.09,.12,.55,t-4.5+i*.9,6.44,r-Math.sign(r-n)*.22,G)}e.box(2.5,.72,1.8,t,8.62,n,mu).box(2.7,.12,2,t,8.6,n,hu),e.window(1.8,.4,t,8.78,n+.91).window(1.8,.4,t,8.78,n-.91),e.roof(3,.65,2.3,t,9.34,n,bu),e.turned([[.12,0],[.15,.1],[.06,.28],[.02,.55]],t,9.96,n,Su,10).ball(.08,t,10.54,n,Su);for(let r of[1,-1]){let i=n+r*4.75;e.box(8.8,.14,1.9,t,3.32,i,yu),e.box(8.5,.08,1.7,t,3.24,i,W),e.box(8.9,.12,.08,t,3.34,i+r*.95,J),e.box(6.7,.74,.1,t,3.48,i+r*.97,td).box(6.8,.06,.14,t,4.22,i+r*.97,Su);for(let a of[-3.8,-1.35,1.35,3.8])e.cylinder(.1,.12,3,t+a,.24,i+r*.72,X,10),e.cylinder(.16,.18,.35,t+a,.24,i+r*.72,hu,10),e.rod([t+a,3.44,i+r*.78],[t+a,4.35,n+r*3.85],.028,X);for(let i of[-.58,.58])e.box(1.05,2.25,.12,t+i,.24,n+r*3.88,W),e.window(.76,1.65,t+i,.62,n+r*3.93),e.ball(.045,t+i-Math.sign(i)*.38,1.25,n+r*3.98,Su);for(let i of[-2.55,2.55])e.rod([t+i,2.35,n+r*3.86],[t+i,2.45,n+r*4.12],.025,X),e.box(.18,.28,.18,t+i,2.12,n+r*4.12,X).window(.12,.18,t+i,2.17,n+r*4.22)}for(let r of[t-14.8,t-5.2,t+5.2,t+14.8])hl(e,r,.24,n+4.35,1,14),ml(e,r+(r<t?.85:-.85),.24,n+4.55,.82,K);wd(e,t-11.4,.24,n+4.2,0),wd(e,t+11.4,.24,n+4.2,0);let i=t=>{let r=n+3.95;e.box(1.1,2.6,.9,t,.8,n+3.45,mu),e.cylinder(.92,.98,3.55,t,.24,r,mu,16),e.cylinder(1,1,.32,t,.24,r,_u,16);for(let n=0;n<5;n++)e.at(t,2,r,-60+n*30,e=>e.window(.4,.8,0,0,.94));e.cylinder(1.08,1.04,.18,t,3.78,r,yu,16),e.turned([[1.08,0],[.2,.32],[0,.35]],t,3.96,r,vu,16)};i(ef.jet.at[0]),i(ef.prop.at[0]),e.box(1.25,2.3,.1,-1.7,.24,n+3.28,W).window(.85,1.5,-1.7,.6,n+3.35),e.box(1.9,.09,.95,-1.7,2.66,n+3.66,td).box(1.9,.04,.97,-1.7,2.75,n+3.66,J)}var ef={jet:{at:[-7.75,-7.2],turn:31,reach:3.55},prop:{at:[-21.85,-7.2],turn:-35,reach:3.6}};function tf(e,t){e.box(1.12,1.32,t*.55,0,1.15,t*.28,ed),e.box(1.22,1.4,t*.52,0,1.11,t*.74,Y),e.box(1.28,.09,t+.08,0,2.49,t*.5,yu);for(let n=.35;n<t-.15;n+=.42)e.box(1.27,1.42,.045,0,1.1,n,X);for(let n of[t*.3,t*.62,t*.84])e.window(.3,.48,.62,1.52,n,`side`),e.window(.3,.48,-.62,1.52,n,`side`);for(let n=0;n<6;n++)e.box(.28,.05,.2,-.8,.22+n*.18,t-1.45+n*.18,X);e.rod([-.93,.22,t-1.5],[-.93,1.28,t-.38],.024,X),e.rod([-.93,.68,t-1.5],[-.93,1.76,t-.38],.024,ad);for(let n of[.04,.14,.24])e.box(1.28,1.44,.07,0,1.09,t+n,od);for(let n of[-.32,.32])e.cylinder(.085,.1,1.02,n,.16,t-.45,X,10);e.box(1.1,.12,.4,0,.14,t-.45,ad);for(let n of[-.44,.44])for(let[r,i,a]of[[.17,.13,od],[.085,.15,Y]])e.mesh(new ln(r,r,i,14).rotateZ(Math.PI/2),n,.18,t-.45,a)}var[nf,rf]=[6.8,-11.3];function af(e){let[t,n]=[nf,rf];for(let[r,i,a]of[[7.6,6.4,0],[7,5.8,.18]])e.box(r,.18,i,t,a,n,hu);e.box(6.2,2.85,5,t,.36,n,mu),e.box(6.26,.34,5.06,t,.36,n,_u);for(let[r,i]of[[-1,-1],[1,-1],[-1,1],[1,1]])for(let a=0;a<5;a++)e.box(a%2?.48:.34,.42,a%2?.34:.48,t+r*2.94,.74+a*.48,n+i*2.34,hu);e.box(6.55,.2,5.35,t,3.2,n,hu).box(6.35,.14,5.15,t,3.4,n,mu);for(let r of[-1.85,0,1.85]){Sd(e,1.15,1.25,t+r,1.22,n+2.5,1,2),e.tilted(1.45,.06,.55,t+r,2.66,n+2.74,.38,bu);for(let i of[-.58,.58])e.box(.08,.24,.34,t+r+i,2.42,n+2.62,hu)}for(let r of[-1.6,1.6])Sd(e,1.15,1.25,t+r,1.22,n-2.5,-1,2);e.box(1.15,2,.16,t,.36,n-2.52,W).box(1.36,.16,.32,t,2.36,n-2.56,hu),e.ball(.045,t+.12,1.3,n-2.62,Su).ball(.045,t-.12,1.3,n-2.62,Su),Cd(e,t-3,n+2.45,t+3,n+2.45,3.54,.58,X);for(let r of[-1.2,.2])e.box(.75,.58,.52,t+2.35,3.54,n+r,J),e.cylinder(.2,.2,.04,t+2.35,4.12,n+r,X,12);e.turned([[1.75,0],[1.52,.8],[1.36,2.6],[1.28,4.8],[1.34,6.8],[1.62,8.2],[2.05,8.85]],t,3.54,n,mu,16);for(let r=0;r<8;r++){let i=r*Math.PI/4,[a,o]=[Math.cos(i),Math.sin(i)];e.tube([[t+a*1.72,3.6,n+o*1.72],[t+a*1.32,8.3,n+o*1.32],[t+a*1.98,12.3,n+o*1.98]],.075,hu,16)}for(let r of[4.8,6.5,8.2,10.4])Sd(e,.44,.95,t,r,n+1.36,1,1);e.cylinder(2.08,1.48,.24,t,9.45,n,hu,16),e.cylinder(2.14,2.14,.12,t,9.69,n,mu,16);for(let r=0;r<16;r++){let i=r*Math.PI/8,a=(r+1)*Math.PI/8;Cd(e,t+Math.cos(i)*2.04,n+Math.sin(i)*2.04,t+Math.cos(a)*2.04,n+Math.sin(a)*2.04,9.81,.56,X)}for(let r of[35,-55])e.at(t,10.1,n,r,e=>{e.at(0,0,2.18,0,e=>{e.tilted(.52,.52,.18,0,0,0,0,J),e.cylinder(.28,.28,.14,0,-.07,.08,J,14)})});for(let r=0;r<8;r++)e.at(t,12,n,r*45,e=>e.box(.22,.36,.72,0,0,2.05,hu).box(.22,.28,.42,0,-.26,1.85,hu));e.cylinder(2.85,2.1,.24,t,12.32,n,hu,16),e.cylinder(2.94,2.94,.14,t,12.56,n,mu,16);for(let r=0;r<16;r++){let i=r*Math.PI/8,a=(r+1)*Math.PI/8;Cd(e,t+Math.cos(i)*2.82,n+Math.sin(i)*2.82,t+Math.cos(a)*2.82,n+Math.sin(a)*2.82,12.7,.62,X)}e.cylinder(1.94,1.94,.1,t,12.7,n,`#4a4f57`,8).cylinder(.32,.32,1.95,t,12.7,n,`#5d646d`,8);for(let r=0;r<8;r++)e.at(t,12.8,n,r*45+22.5,e=>{if(e.box(1.2,.46,.5,0,0,1.44,`#6b4a33`).box(1.26,.05,.56,0,.46,1.44,`#cfc6b4`),r%2==0)for(let t of[-.32,.26])e.box(.44,.32,.04,t,.54,1.5,q).window(.38,.26,t,.57,1.47);e.rod([0,.1,1.84],[0,1.8,2.24],.022,X,.022,5).rod([.78,-.06,1.8],[.98,1.94,2.28],.05,X,.05,6),e.box(1.6,.06,.2,0,1.6,2.2,X)});e.window(1.5,.06,t,14.5,n+.5).window(1.5,.06,t,14.5,n-.5),xf(e,t+.62,12.8,n+.72,20,J),xf(e,t-.7,12.8,n+.62,-40,`#3b7dd8`,`#39424f`,!0),e.cylinder(3.18,3.12,.12,t,14.72,n,J,8),e.cylinder(3.05,3.05,.08,t,14.66,n,W,8),e.cylinder(1.55,3.22,.68,t,14.84,n,vu,8);for(let r=0;r<8;r++)e.at(t,14.84,n,r*45,e=>e.rod([0,.04,3.18],[0,.7,1.52],.035,yu));e.cylinder(1.62,1.62,.16,t,15.5,n,hu,8);let r=t-.55,i=n+.15;for(let[t,n]of[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]])e.rod([r+t,15.66,i+n],[r+t*.7,16.55,i+n*.7],.025,X);e.box(.42,.12,.42,r,16.55,i,X),e.cylinder(.38,.42,.26,t+.58,15.66,n+.48,hu,14),e.globe(.48,t+.58,16.28,n+.48,ed);let a=t+.55,o=n-.52;for(let t=0;t<6;t++)e.cylinder(.055-t*.006,.062-t*.006,.62,a,15.66+t*.62,o,t%2?id:ed,8);for(let t of[16.9,18.1])e.rod([a-.38,t,o],[a+.38,t,o],.016,X),e.rod([a,t-.14,o-.38],[a,t+.14,o-.38],.014,X),e.rod([a,t-.14,o+.38],[a,t+.14,o+.38],.014,X);e.globe(.1,a,19.44,o,id)}function of(e){let[t,n]=[21.6,-11.3];yd(e,15.6,9.8,.7,.2,t,0,n,hu);let r=3.7,i=(e,t,n)=>new wt().moveTo(-e,0).lineTo(-e,t).quadraticCurveTo(0,t+n*2,e,t).lineTo(e,0).closePath(),a=(n,r,i,a)=>{let o=new x(n,{depth:r,bevelEnabled:!1,curveSegments:24});o.computeVertexNormals(),e.mesh(o,t,.2,i,a)},o=i(7,r,2.3);o.holes.push(new O(i(6.8,r,2.1799999999999997).getPoints(24))),a(o,8.3,n-4.15,mu),a(i(6.9,r,2.2399999999999998),.15,n-4.15,mu),a(new wt().moveTo(-6.9,r).quadraticCurveTo(0,8.3-.12,6.9,r).closePath(),.15,n+4,mu);for(let r of[-1,1])e.box(.12,.55,8.36,t+r*7.02,.2,n,_u),e.box(.9,.55,.12,t+r*6.6,.2,n+4.12,_u);e.box(13.6,.04,8.1,t,.2,n,Tu);let s=new wt;s.moveTo(-7.28,3.58).quadraticCurveTo(0,8.64,7.28,3.58).lineTo(7.06,3.4400000000000004).quadraticCurveTo(0,8.34,-7.06,3.4400000000000004).closePath();let c=new x(s,{depth:8.8,bevelEnabled:!1,curveSegments:24});c.translate(0,0,-4.4),c.computeVertexNormals(),e.mesh(c,t,.2,n,vu);for(let r=0;r<9;r++){let i=n-4.2+r/8*8.4,a=new x(s,{depth:.12,bevelEnabled:!1,curveSegments:20});a.translate(0,0,-.06),a.computeVertexNormals(),e.mesh(a,t,.25,i,yu)}for(let r of[-1,1]){let i=t+r*7.26;e.rod([i,3.7800000000000002,n-4.4],[i,3.7800000000000002,n+4.4],.07,xu),e.tube([[i,3.74,n-4.1],[i-r*.18,3.4000000000000004,n-4.1],[i-r*.2,.25,n-4.1]],.048,xu,16);for(let i of[-2.4,0,2.4])Sd(e,1.35,1.15,t+r*7.01,1.45,n+i,1,2)}e.box(14.4,.18,.32,t,3.92,n+4.26,X);for(let r of[-1,1])for(let i of[0,1]){let a=t+r*(4.55+i*1.35),o=n+4.24+i*.17;e.box(2.1,3.68,.1,a,.2,o,td),e.box(2.12,.28,.12,a,1.72,o,rd),e.window(.55,.42,a,2.45,o+.06);for(let t of[-.8,-.4,0,.4,.8])e.box(.05,3.62,.14,a+t,.22,o,`#2f818a`)}for(let r of[-4.2,0,4.2])e.window(2.4,1.1,t+r,2.5,n-3.98);for(let r of[-3,0,3])for(let i of[-1.8,1.6])e.box(1.5,.08,.3,t+r,4.5,n+i,X).window(1.4,.26,t+r,4.3,n+i+.16);e.box(4.4,.1,.8,t-4,1.06,n-3.4,W).box(.1,.86,.7,t-6,.2,n-3.4,X).box(.1,.86,.7,t-2,.2,n-3.4,X);for(let r of[.5,1.15,1.8])e.box(2.6,.07,.6,t+4.6,r,n-3.5,Y);for(let[r,i,a]of[[3.7,.57,rd],[4.5,.57,ad],[5.3,.57,td],[4,1.22,id],[5,1.22,rd]])e.box(.6,.45,.45,t+r,i,n-3.5,a);e.box(.85,.68,.42,t-2.7,.24,n+2.7,id).box(.87,.06,.44,t-2.7,.92,n+2.7,Y);let l=33.4;yd(e,5.8,5.6,.5,.18,l,0,-11.3,hu);for(let t of[-8.6,-14])e.box(5.8,.48,.2,l,.18,t,gu).box(5.86,.07,.26,l,.66,t,hu);for(let t of[30.599999999999998,36.199999999999996])e.box(.2,.48,5.6,t,.18,-11.3,gu).box(.26,.07,5.66,t,.66,-11.3,hu);for(let t of[-12.4,-10.2]){for(let n of[-1.25,1.25])e.box(.36,.64,1.32,l+n,.18,t,hu);dd(e,[[.02,-2.18],[.46,-1.96],[.68,-1.62],[.68,1.62],[.46,1.96],[.02,2.18]],l,1.38,t,ed,22),dd(e,[[.695,-.26],[.695,.26]],l,1.38,t,rd,22);for(let n of[-1.55,1.55])dd(e,[[.692,n-.04],[.692,n+.04]],l,1.38,t,xu,22);e.cylinder(.2,.2,.18,34.05,2.04,t,X,10).cylinder(.24,.24,.05,34.05,2.22,t,id,10)}e.box(.46,.05,2.8,32.75,2.12,-11.3,X),Cd(e,32.54,-12.7,32.54,-9.9,2.17,.45,ad);for(let t of[-.82,-.48])e.rod([l+t,.66,-8.55],[l+t,2.18,-9.85],.022,X);for(let t=0;t<6;t++){let n=(t+.5)/6;e.rod([32.58,.66+n*1.52,-8.55-n*1.3],[32.92,.66+n*1.52,-8.55-n*1.3],.016,X)}e.tube([[33.6,2.05,-12.4],[33.6,2.38,-12.4],[33.6,2.38,-10.2],[33.6,2.05,-10.2]],.055,xu,16)}function sf(e){dd(e,[[.06,-2.1],[.3,-1.95],[.42,-1.3],[.44,0],[.3,1.3],[.1,2.5]],0,1,0,ed,18),dd(e,[[.31,-1.96],[.432,-1.3],[.435,-1.15]],0,1,0,id,18),dd(e,[[.02,-2.4],[.13,-2.1]],0,1,0,Su,12),e.box(.05,2,.13,-2.22,0,0,G),e.box(1.3,.5,.72,-.35,1.3,0,sd),e.box(1.05,.1,6,-.4,1.8,0,ed);for(let t of[-1,1])e.box(1.07,.11,.8,-.4,1.8,t*2.62,id),e.rod([-.4,.85,t*.4],[-.4,1.82,t*1.8],.035,Y),e.rod([-.6,.7,t*.3],[-.6,.26,t*.85],.04,Y),yf(e,-.6,.25,t*.92,.25,.13);e.box(.6,.07,2.1,2.2,1.1,0,ed).box(.62,.95,.08,2.3,1.1,0,id),yf(e,2.3,.12,0,.12,.07),e.rod([2.3,.12,0],[2.2,.95,0],.03,Y)}function cf(e,t,n,r,i,a){e.rod([t,n,r-a],[t,n,r+a],.04,X);for(let o of[-a,a])yf(e,t,n,r+o,i,.11)}function lf(e){let t=[[.02,-7.15],[.18,-6.98],[.38,-6.68],[.6,-6.22],[.79,-5.62],[.91,-4.9],[.95,-4],[.95,2.85],[.88,3.85],[.72,4.95],[.5,6],[.26,6.88],[.11,7.36]];dd(e,t,0,1.92,0,ed,32),dd(e,[[.11,7.35],[.085,7.58],[.055,7.66]],0,1.92,0,X,16);for(let n of[-1,1])fd(e,t,1.92,n,[-6.95,6.6],[94,104],td),fd(e,t,1.92,n,[-6.9,6.6],[89,93],K);dd(e,[[.12,-2.75],[.58,-1.95],[.64,1.85],[.12,2.85]],0,1.26,0,td,20);for(let n of[-1,1])fd(e,t,1.92,n,[-6.12,-5.62],[3,27],sd,.04),fd(e,t,1.92,n,[-6.06,-5.56],[31,53],sd,.12),fd(e,t,1.92,n,[-5.88,-5.34],[57,75],sd,.14);dd(e,[[.02,-1.35],[.22,-.95],[.24,.15],[.02,.55]],0,2.86,0,ed,14),e.ball(.065,-2.4,2.9,0,id);for(let t of[-3.4,2.1])e.box(.24,.24,.03,t,2.86,0,ed);for(let n of[-1,1]){for(let r of[-4.25,.35,3.15])md(e,t,1.92,n,r,.36,[54,98]);pd(e,t,1.92,n,Array.from({length:17},(e,t)=>-3.65+t*.38).filter(e=>Math.abs(e-.35)>.36),.14,[69,79.5])}for(let t of[-1,1]){let n=[_d(-1.65,3.35,1.42,.42,t*.75,t),_d(-.92,2.68,1.56,.32,t*2.45,t),_d(.08,1.96,1.78,.23,t*4.55,t),_d(1.22,1.14,2.02,.14,t*6.85,t),_d(1.52,.9,2.24,.11,t*7.22,t),_d(1.82,.66,2.74,.08,t*7.46,t),_d(2.08,.44,3.22,.055,t*7.56,t)];gd(e,n.slice(0,5),`#d8dde2`),hd(e,n.slice(0,4),t,[.3,.62,.95]),gd(e,n.slice(4,6),td),gd(e,n.slice(5),K),e.ball(.075,1.35,2.08,t*7.05,t>0?id:ld);for(let[n,r,i]of[[-.15,1.5,2.85],[.58,1.68,4.15],[1.24,1.85,5.45]])dd(e,[[.02,-.58],[.095,-.15],[.085,.28],[.02,.66]],n+.88,r-.1,t*i,ed,10);let[r,i,a]=[-1.48,.98,t*2.68];gd(e,[vd(-1.55,1.85,1.15,.2).map(([e,t,n])=>[e,t,n+a]),vd(-1.12,1.92,1.42,.16).map(([e,t,n])=>[e,t,n+a])],Y),dd(e,[[.45,-1.06],[.53,-.9],[.56,-.42],[.52,.28],[.42,.7]],r,i,a,ed,24),dd(e,[[.564,-.55],[.552,-.18]],r,i,a,td,24),dd(e,[[.43,-1.11],[.49,-1.04],[.45,-.94]],r,i,a,Y,24),dd(e,[[.02,-.84],[.42,-.84]],r,i,a,X,20),dd(e,[[.35,.66],[.27,1.02],[.15,1.24]],r,i,a,X,18)}gd(e,[vd(3.45,3.3,2.35,.26),vd(4.55,2.58,3.45,.2),vd(5.45,2.02,4.35,.16)],td),gd(e,[vd(5.45,2.02,4.35,.16),vd(6.18,1.5,5.15,.11)],K);for(let t of[-1,1])gd(e,[_d(4.85,1.85,2.06,.2,t*.25,t),_d(5.78,1.25,2.22,.13,t*1.65,t),_d(6.62,.72,2.38,.075,t*2.92,t)],`#d8dde2`)}function uf(e){e.cylinder(.075,.085,.88,-4.65,.24,0,Y,10),e.rod([-4.65,.58,0],[-4.82,.44,0],.025,X).rod([-4.82,.44,0],[-4.65,.3,0],.025,X),cf(e,-4.65,.21,0,.2,.14);for(let t of[-1,1])e.box(.56,.32,.04,-4.65,.78,t*.24,ed);for(let t of[-1,1]){let n=t*1.48;e.cylinder(.095,.11,1.04,.42,.26,n,Y,10),e.rod([.42,.82,n],[.42,1.22,t*.88],.05,X),e.rod([.42,.65,n],[.12,1.18,n],.04,X),e.box(.76,.08,.14,.42,.22,n,X),cf(e,.16,.23,n,.23,.17),cf(e,.68,.23,n,.23,.17),e.box(.85,.52,.045,.42,.86,t*1.72,ed)}}function df(e){for(let t=0;t<16;t++){let n=t*Math.PI*2/16;e.rod([-.01,Math.sin(n)*.11,Math.cos(n)*.11],[.01,Math.sin(n+.18)*.41,Math.cos(n+.18)*.41],.02,Y,.026,4)}dd(e,[[.01,-.16],[.13,.02]],0,0,0,ed,14),e.box(.05,.11,.035,-.07,.02,0,td)}function ff(e){e.box(.72,.05,3.3,.2,-.04,0,`#c9d0d6`).box(.05,.055,3.3,.54,-.042,0,Y)}function pf(e){let t=[[.02,-4.85],[.22,-4.52],[.44,-3.96],[.55,-3.2],[.55,2.1],[.43,3.3],[.21,4.45],[.07,4.96]];dd(e,t,0,1.24,0,ed,26);for(let n of[-1,1]){fd(e,t,1.24,n,[-4.4,3.9],[98,109],nd),fd(e,t,1.24,n,[-4.2,-3.86],[4,36],sd,.05),fd(e,t,1.24,n,[-4.08,-3.66],[41,72],sd,.12),pd(e,t,1.24,n,Array.from({length:13},(e,t)=>-2.55+t*.34),.13,[68,82]),md(e,t,1.24,n,-3.05,.3,[46,104]);let r=[_d(-1.05,1.98,.92,.22,n*.45,n),_d(-.2,1.34,1.04,.15,n*2.2,n),_d(.75,.72,1.18,.085,n*4.2,n),_d(1.05,.45,1.56,.055,n*4.45,n)];gd(e,r.slice(0,3),`#d8dde2`),hd(e,r.slice(0,3),n,[.36,.72,.96]),gd(e,r.slice(2),nd);let[i,a,o]=[2.65,1.46,n*.82];e.box(.56,.09,.34,i,1.42,n*.54,X),dd(e,[[.24,-.68],[.29,-.54],[.29,.22],[.2,.56]],i,a,o,ed,18),dd(e,[[.23,-.72],[.27,-.64]],i,a,o,Y,18),dd(e,[[.01,-.68],[.21,-.6]],i,a,o,X,14),hf(e,i-.69,a,o,.07),dd(e,[[.18,.54],[.12,.74]],i,a,o,X,14)}gd(e,[vd(2.45,1.95,1.45,.15),vd(3.35,1.45,2.45,.11),vd(3.95,1.1,3.16,.08)],nd);for(let t of[-1,1])gd(e,[_d(3.85,1.15,3.12,.1,t*.06,t),_d(4.5,.64,3.08,.055,t*1.65,t)],ed)}function mf(e){e.cylinder(.055,.065,.62,-3.15,.16,0,Y,8),cf(e,-3.15,.15,0,.15,.09);for(let t of[-1,1])e.cylinder(.065,.075,.66,.25,.18,t*.88,Y,8),cf(e,.25,.16,t*.88,.17,.11)}function hf(e,t,n,r,i){dd(e,[[.008,-i*1.4],[i,0]],t,n,r,Y,12)}function gf(e){let t=[[.02,-3.15],[.22,-2.82],[.41,-2.22],[.42,1.6],[.24,2.65],[.07,3.32]];dd(e,t,0,1,0,ed,22);for(let n of[-1,1]){fd(e,t,1,n,[-2.7,2.4],[96,108],rd),fd(e,t,1,n,[-2.62,-2.34],[4,36],sd,.05),fd(e,t,1,n,[-2.52,-2.18],[41,72],sd,.1),pd(e,t,1,n,Array.from({length:7},(e,t)=>-1.6+t*.38),.14,[63,81]),md(e,t,1,n,1.18,.28,[44,106]);let r=[_d(-.65,1.22,1.38,.15,n*.12,n),_d(-.48,.8,1.42,.09,n*3.55,n)];gd(e,r,ed),hd(e,r,n,[.4,.7,.96]),dd(e,[[.14,-.66],[.19,-.4],[.18,.36],[.1,.64]],-.45,1.26,n*1.35,Y,14)}gd(e,[vd(1.9,1.25,1.15,.12),vd(2.65,.88,2.55,.08)],rd);for(let t of[-1,1])gd(e,[_d(2.6,.86,2.52,.085,t*.05,t),_d(2.85,.55,2.52,.05,t*1.25,t)],ed)}function _f(e){e.cylinder(.05,.055,.56,-2.15,.14,0,Y,8),cf(e,-2.15,.13,0,.13,.07);for(let t of[-1,1])e.cylinder(.055,.065,.58,.18,.16,t*.78,Y,8),cf(e,.18,.14,t*.78,.15,.08)}function vf(e){hf(e,.04,0,0,.09),e.box(.03,1.04,.09,0,-.52,0,X).box(.03,.09,1.04,0,-.045,0,X);for(let t of[-.47,.47])e.box(.032,.1,.092,0,t-.05,0,ad).box(.032,.092,.1,0,-.046,t,ad)}function yf(e,t,n,r,i,a=.14){let o=(i,a,o,s)=>e.mesh(new ln(i,i,a,s).rotateX(Math.PI/2),t,n,r,o);o(i,a,od,16),o(i*.55,a+.02,Y,10)}var bf=[`#8a5a3c`,`#a06a47`,`#6f452d`];function xf(t,n,r,i,a,o,s=`#39424f`,c=!1,l){let u=bf[Math.abs(Math.round(n*7+i*3))%3];t.at(n,r,i,a,t=>{for(let e of[-1,1])t.box(.09,.36,.1,e*.06,0,0,s).box(.1,.05,.16,e*.06,0,.03,q);t.of(`fabric`).turned([[.11,0],[.13,.16],[.14,.27],[.05,.34]],0,.34,0,o,9),t.rod([-.14,.62,0],[-.18,.36,.03],.035,o,.03,5),c?t.rod([.14,.62,0],[.26,.88,.04],.035,o,.03,5).of(`paint`).box(.06,.06,.06,.27,.88,.04,u):t.rod([.14,.62,0],[.18,.36,.03],.035,o,.03,5),t.of(`paint`).mesh(new Ct(.1,2),0,.79,0,u).mesh(new e(.108,9,6,0,Math.PI*2,0,1.45),0,.805,-.012,`#1d1512`),t.of(),l?.(t)})}var Sf=e=>t=>t.box(.12,.26,.2,.27,.04,0,e).rod([.27,.3,.07],[.22,.42,.04],.01,Y),Cf=`#d7e04a`;function wf(e){xf(e,-9.4,.09,1.8,120,Cf,`#2f4858`),xf(e,4.4,.09,3.4,40,Cf,`#2f4858`),xf(e,24.4,.29,-8.4,10,`#3f6f8f`,`#2f4858`),xf(e,28.6,.09,.8,-60,Cf,`#2f4858`),xf(e,-13.2,.24,-6.9,30,nd,`#39424f`,!1,Sf(td)),xf(e,-16.6,.24,-7,-20,`#3b7dd8`,`#e8dcc6`,!1,Sf(rd)),xf(e,-17.3,.24,-6.8,-30,`#e08aa8`,`#5b4a7a`);for(let[t,n,r]of[[-27.4,rd,!0],[-26.7,`#5b8f54`,!1],[-23.2,`#3b7dd8`,!0],[-7.4,`#e0a33a`,!0],[-6.6,nd,!1],[-3.2,`#7a5fb0`,!0]])xf(e,t,4.35,-8.75,t*9,n,`#39424f`,r);xf(e,-11.6,.24,-16.4,160,`#5b8f54`,`#39424f`,!1,Sf(nd)),xf(e,-19.4,.24,-16.5,200,`#e0a33a`,`#39424f`,!0)}function Tf(e,t,n,r,i,a=!1){e.at(t,.07,n,r,e=>{e.soft(1.9,.36,.86,0,.14,0,i,.3).soft(1.05,.34,.76,.08,.44,0,sd,.35).soft(.8,.06,.7,.08,.75,0,i,.4);for(let t of[-.58,.58])for(let n of[-.4,.4])yf(e,t,.15,n,.15,.1);for(let t of[-.28,.28])e.window(.05,.08,-.95,.3,t,`side`).box(.04,.08,.14,.94,.3,t,id);a&&e.box(.16,.12,.36,.08,.81,0,J)})}function Ef(e){e.soft(1.7,.42,1,0,.16,0,ad,.2).box(1.74,.09,1.04,0,.26,0,q),e.box(.6,.06,.8,.34,.98,0,ad);for(let t of[.1,.58])for(let n of[-.34,.34])e.rod([t,.56,n],[t,.98,n],.025,X,.025,5);xf(e,.34,.3,0,-90,rd),e.box(.05,.3,.66,.02,.56,0,sd),e.rod([-.85,.24,0],[-1.7,.2,0],.045,id).box(.08,.12,.4,-1.72,.14,0,X);for(let t of[-.52,.52])for(let n of[-.48,.48])yf(e,t,.22,n,.22,.16);for(let t of[-.32,.32])e.window(.05,.1,-.86,.4,t,`side`);e.ball(.06,.34,1.07,0,rd)}function ep(e){e.box(3.15,.14,1.16,0,.24,0,X),e.soft(3.1,.82,1.16,0,.34,0,id,.16),e.box(3.14,.14,1.19,0,.64,0,ad);for(let t of[-1,1]){for(let n of[.05,.88])e.box(.68,.48,.03,n,.44,t*.58,Y);e.window(.56,.34,-1.02,.94,t*.58),e.rod([-1.46,1.05,t*.58],[-1.52,1.05,t*.68],.015,X).box(.04,.18,.08,-1.52,.96,t*.68,X)}e.soft(1.06,.58,1.12,-.96,.82,0,id,.18),e.tilted(.08,.42,.98,-1.49,1.06,0,.18,sd),e.box(.22,.1,.76,-.92,1.4,0,rd);for(let t of[.28,.44])e.rod([0,1.2,t],[1.45,1.2,t],.018,Y);for(let t=0;t<6;t++)e.rod([.12+t*.24,1.2,.28],[.12+t*.24,1.2,.44],.014,Y);e.cylinder(.14,.16,.2,-.15,1.16,-.1,X,10).rod([-.15,1.34,-.1],[-.82,1.52,-.1],.048,Y);for(let t of[-.96,.18,1])for(let n of[-.58,.58])yf(e,t,.26,n,.25,.15)}function tp(e){for(let t of[-1,1])e.window(.5,.3,-1.6,.76,t*.5).box(.06,.2,.05,-2.02,.7,t*.6,q).window(.05,.11,-2.07,.42,t*.36,`side`),e.box(2.5,.05,.07,.45,.42,t*.48,ad),e.box(.04,.1,.12,1.64,.34,t*.36,id);e.of(`metal`).tube([[1.3,.55,.52],[1.45,.7,.52],[1.3,.85,.52],[1.15,.7,.52],[1.3,.56,.52]],.045,q).of();for(let t of[-.16,.16])e.rod([1.78,.35,t],[1.78,1.45,t],.02,Y,.02,5);for(let t=0;t<5;t++)e.rod([1.78,.5+t*.2,-.16],[1.78,.5+t*.2,.16],.015,Y,.015,5);e.box(3.8,.14,.94,-.25,.22,0,X),e.soft(1.12,.88,1,-1.5,.28,0,ed,.2),e.box(.08,.34,.88,-2.06,.74,0,sd),e.box(.18,.08,.46,-1.5,1.16,0,rd),dd(e,[[.04,-1.26],[.45,-1.08],[.48,1.08],[.04,1.26]],.48,.94,0,ed,20),dd(e,[[.492,-.24],[.492,.24]],.48,.94,0,id,20),e.box(2.1,.04,.24,.48,1.43,0,X);for(let t of[-1.5,.08,1.18])for(let n of[-.5,.5])yf(e,t,.23,n,.22,.13)}function np(e){for(let t of[-1,1])e.box(.05,.24,.08,-1.82,.86,t*.64,q).window(.05,.12,-1.77,.52,t*.4,`side`).box(.04,.12,.12,1.76,.5,t*.42,id);e.box(.56,.86,.02,1.22,.3,.575,sd).box(.03,.86,.03,1.22,.3,.585,Y),e.soft(3.5,1.14,1.14,0,.24,0,ed,.18),e.box(3.53,.22,1.16,0,.46,0,td);for(let t of[-1,1])for(let n=0;n<4;n++)e.window(.62,.42,-1.05+n*.72,.78,t*.57);e.box(.08,.46,.98,-1.75,.76,0,sd),e.box(1.1,.12,.68,.3,1.38,0,J);for(let t of[-1.08,1.08])for(let n of[-.56,.56])yf(e,t,.23,n,.22,.13)}function rp(e){e.box(1.58,.12,.74,0,.14,0,ed);for(let[t,n]of[[-.55,.35],[.55,.35],[-.55,-.35],[.55,-.35]])yf(e,t,.14,n,.13,.08);for(let t=0;t<8;t++)e.box(.18,.05,.58,.62-t*.17,.24+t*.125,0,Y);e.box(.42,.08,.64,-.72,1.18,0,Y);for(let t of[-.31,.31])e.box(.04,.24,.04,-.9,1.24,t,ad),e.rod([.66,.26,t],[.66,.58,t],.025,ad),e.rod([-.72,1.24,t],[-.72,1.58,t],.025,ad),e.rod([.66,.56,t],[-.72,1.56,t],.025,ad)}function ip(e){xf(e,.3,.32,0,-90,Cf);for(let t of[-.22,.22])e.window(.05,.09,-.585,.32,t,`side`);e.soft(1.14,.44,.68,0,.14,0,ad,.18),e.box(.56,.44,.6,-.12,.56,0,X),e.window(.42,.28,-.12,.62,.31),e.ball(.065,-.12,1.04,0,rd);for(let[t,n]of[[-.36,.34],[.36,.34],[-.36,-.34],[.36,-.34]])yf(e,t,.14,n,.14,.08);for(let t of[1.46,2.86,4.26]){e.rod([t-.72,.2,0],[t-.48,.2,0],.025,X),e.box(.98,.08,.62,t,.16,0,Y);for(let[n,r]of[[-.46,.28],[.46,.28],[-.46,-.28],[.46,-.28]])e.rod([t+n,.24,r],[t+n,.74,r],.02,X);e.box(1.02,.05,.64,t,.74,0,X),e.box(.32,.24,.44,t-.22,.24,.02,td).box(.33,.25,.04,t-.22,.24,.12,Su),e.box(.28,.22,.4,t+.16,.24,-.02,nd).box(.29,.23,.04,t+.16,.24,-.1,J),e.box(.26,.16,.34,t-.04,.48,0,K);for(let[n,r]of[[-.32,.28],[.32,.28],[-.32,-.28],[.32,-.28]])yf(e,t+n,.11,r,.11,.06)}}function ap(e,t,n){e.box(.56,.22,.56,t,0,n,hu).cylinder(.22,.26,.28,t,.22,n,X,10),e.cylinder(.07,.14,7.1,t,.5,n,xu,10),e.rod([t-.75,7.55,n],[t+.75,7.55,n],.045,X);for(let r of[-.55,0,.55])e.box(.36,.22,.24,t+r,7.58,n+.14,X),e.window(.3,.16,t+r,7.6,n+.27)}function op(e,t,n,r,i,a){for(let[o,s,c,l]of{0:[[-.85,0,.24,.96],[.85,0,.24,.96],[0,-.38,1.88,.22],[0,.38,1.88,.22]],9:[[-.85,0,.24,.96],[.02,0,.22,.96],[.85,0,.24,.96],[.42,-.38,1.04,.22],[0,.38,1.88,.22]],2:[[-.85,0,.24,.96],[0,0,.22,.96],[.85,0,.24,.96],[.42,.38,1.02,.22],[-.42,-.38,1.02,.22]],7:[[.85,0,.24,.96],[0,.38,1.88,.22]]}[t])e.box(c,.025,l,n+o*a,r,i+s*a,J)}var sp={from:-41,to:83,z:19.2},cp={prop:[-24.6,-1.5],jet:[-5.2,-.7],liner:[11,3.4]},lp=11.4,up={z0:sp.z-5.05,z1:sp.z+5.05};function dp(e){let{from:t,to:n,z:r}=sp,[i,a]=[(t+n)/2,n-t];yd(e,a+2.4,11.4,.9,.09,i,0,r,wu),e.box(a,.12,9,i,0,r,Cu),e.cylinder(8.2,8.2,.1,n-6,0,r,wu,40).cylinder(7.4,7.4,.122,n-6,0,r,Cu,40);for(let t of[-4.1,4.1])e.box(a-18,.025,.2,i-6.5,.12,r+t,J);for(let i of[t+4,n-18])for(let t of[-3.1,-2.25,-1.4,-.55,.55,1.4,2.25,3.1])e.box(3.2,.025,.44,i,.12,r+t,J);op(e,`0`,t+8.4,.12,r-.82,1),op(e,`9`,t+8.4,.12,r+.82,1),op(e,`2`,n-22.4,.12,r+.82,-1),op(e,`7`,n-22.4,.12,r-.82,-1);for(let i of[t+16,n-30])for(let t of[-2.05,2.05])e.box(4.4,.025,.76,i,.12,r+t,J);for(let i=t+13;i<n-26;i+=5.76)e.box(3,.025,.32,i,.12,r,J);for(let t=0;t<20;t++){let i=t/20*Math.PI*2;e.at(n-6+Math.cos(i)*3.6,.122,r+Math.sin(i)*3.2,-i*180/Math.PI+90,e=>e.box(.8,.02,.16,0,0,0,ad))}for(let t=0;t<34;t++){let i=t%2?1:-1;e.box(2.5+e.random()*6,.004,.1+e.random()*.1,n-24-e.random()*16,.1225+t*2e-4,r+i*(.95+e.random()*.7),`#22252b`)}for(let r=t+2;r<=n-14;r+=6)for(let t of[up.z0,up.z1])e.cylinder(.09,.11,.1,r,.08,t,X,6).cylinder(.035,.04,.22,r,.18,t,ad,6).box(.11,.11,.11,r,.38,t,J);for(let t=0;t<4;t++)e.box(.42,.22,.34,n-32+t*.85,.2,r+6.6,rd).box(.05,.14,.05,n-32+t*.85,.08,r+6.6,X);for(let t=0;t<5;t++){let i=n+3+t*3.2;e.box(.1,.5,3.4-t*.2,i,.02,r,X);for(let n of[-1.4,-.7,0,.7,1.4])e.box(.14,.12,.14,i,.5,r+n*(1-t*.06),J)}}function fp(e){let t=sp.z;yd(e,70.4,29,2.2,.09,1.8,0,-3.1,Tu);for(let t=-28;t<=34;t+=6.2)e.box(.06,.004,17.4,t,.09,2.4,`#8b867c`);for(let t of[-1.4,4.4])e.box(68,.004,.06,1.8,.09,t,`#8b867c`);yd(e,38,3.6,1.4,.07,-14,0,-19.2,Eu);for(let t=-30;t<=2;t+=3.4)e.box(1.5,.02,.14,t,.075,-19.2,J);yd(e,15,7.4,.9,.07,12.4,0,-20.4,Eu);for(let t=0;t<6;t++)e.box(.09,.02,2.5,6.9+t*2.2,.075,-22.2,J);dp(e);for(let[n]of Object.values(cp)){bd(e,n,11.1,t-4.4,5,0,.1,Cu),e.box(.22,.025,t-lp-1,n,.105,(lp+t)/2-1.6,ad),e.box(4.2,.025,.16,n,.105,t-5.9,ad);for(let r=-1.8;r<=1.81;r+=.72)e.box(.42,.025,.12,n+r,.105,t-6.2,ad);for(let t of[-.36,.36])e.cylinder(.03,.03,.22,n-3.7+t,.09,13.2,X,6);e.box(1.02,.38,.14,n-3.7,.26,13.2,id).box(.84,.18,.16,n-3.7,.36,13.2,J)}e.box(62,.025,.2,-1,.1,9.4,ad);for(let[t,n,r]of[[cp.prop[0],-4.8,7.6],[cp.jet[0],-5.8,9.6],[cp.liner[0],-4.2,16]]){e.box(.18,.025,lp-n,t,.1,(lp+n)/2,ad).box(1.8,.025,.18,t,.1,n,ad);for(let n of[-1,1])e.box(.1,.02,10.4,t+n*r/2,.095,1.6,id);for(let[n,i]of[[-r/2+.4,6.4],[r/2-.4,6.4]])e.turned([[.2,0],[.2,.05],[.13,.05],[.09,.22]],t+n,.09,i,rd,8).turned([[.092,0],[.07,.1]],t+n,.31,i,J,8).turned([[.07,0],[.02,.16]],t+n,.41,i,rd,8)}for(let t=0;t<26;t++){let[n,r]=Object.values(cp)[t%3],i=.16+e.random()*.42;e.cylinder(i,i,.004,n+(e.random()-.5)*5,.0905+t*3e-4,r+(e.random()-.4)*7,t%2?`#87827a`:`#7b766e`,11)}for(let n=0;n<95;n++){let r=e.random()>.4,i=r?sp.from+e.random()*(sp.to-sp.from):-32+e.random()*66,a=r?t+6.6+e.random()*2.2:12+e.random()*1.4;(r||!Object.values(cp).some(([e])=>Math.abs(i-e)<5))&&e.of(`leaf`).fronds(4,.22+e.random()*.14,.032,i,.08,a,n%3?`#6d9443`:`#8aae54`,1.3).of()}for(let n=sp.from;n<=sp.to-14;n+=4)e.cylinder(.035,.035,.95,n,.02,t+9.6,xu,5);for(let n of[.35,.65,.92])e.rod([sp.from,n,t+9.6],[sp.to-15,n,t+9.6],.014,xu,.014,4);for(let t of[-27.5,-2.5])pl(e,t,.08,-17.1,.95);let n=(t,n,r,i)=>{e.at(t,.06,n,t*29,e=>{e.of(`wood`).tube([[0,-.1,0],[.05,.8*r,.03],[-.04,1.6*r,0]],.22*r,G,10);for(let t=0;t<4;t++){let n=t*1.57+.3;e.rod([0,.35*r,0],[Math.cos(n)*.5*r,-.05,Math.sin(n)*.5*r],.08*r,G,.04*r,6)}for(let[t,n,i]of[[.9,2.3,.35],[-.88,2.25,.28],[.1,2.4,-.85]])e.rod([0,1.3*r,0],[t*r,n*r,i*r],.11*r,G,.06*r,6);e.of(),e.bush(1.15*r,0,2.8*r,0,rl,110,i,.76,1).bush(.92*r,.88*r,2.45*r,.35*r,il,85,i,.76,1).bush(.9*r,-.86*r,2.4*r,.3*r,rl,82,i,.76,1).bush(.88*r,.1*r,2.5*r,-.85*r,il,80,i,.78,1)})};n(-33.8,-16.8,.95,K),n(1.8,-16.2,.92,ll)}var pp=[nf-.55,16.95,rf+.15];function mp(e){for(let t of[-2,-1,0,1,2]){let n=t*.42,r=t*t*.045;e.at(n,0,r,-t*11,e=>{e.box(.44,.68,.05,0,-.34,0,ed),e.box(.45,.08,.07,0,.28,0,rd),e.box(.45,.08,.07,0,-.34,0,rd)})}e.rod([-.38,-.1,.04],[0,-.05,.72],.022,X),e.rod([.38,-.1,.04],[0,-.05,.72],.022,X),e.box(.14,.14,.16,0,-.12,.72,rd)}var hp=[-14.8,-11.5],gp=[{text:`SAHAN INTERNATIONAL`,at:[hp[0],3.86,hp[1]+5.79],size:[6.4,.6],colour:`#fff3d8`},{text:`SAHAN INTERNATIONAL`,at:[hp[0],3.86,hp[1]-5.79],size:[6.4,.6],colour:`#fff3d8`,turn:180},...Object.values(cp).map(([e,t],n)=>({text:String(n+1),at:[e-1.7,.125,t+5.4],size:[1.5,1.7],colour:`#e6b238`,lying:!0})),{text:`HANGAR 1`,at:[21.6,4.85,-7.13],size:[4.2,.86],colour:`#246f78`}];function _p(e){let[t,n]=[-9.2,-5.4];e.cylinder(.34,.28,.42,t,.09,n,nd,12);for(let[r,i,a]of[[.95,.5,.95],[.75,1.05,.9],[.54,1.6,.8],[.32,2.1,.62]])e.of(`leaf`).cylinder(.04,r,a,t,i,n,`#2f6f45`,11).of();for(let r=0;r<22;r++){let[i,a]=[r/22,r*2.4];e.of(`gloss`).mesh(new Ct(.075,1),t+Math.cos(a)*.82*(1-i),.72+i*1.85,n+Math.sin(a)*.82*(1-i),[K,nd,`#3b7dd8`,J][r%4]).of()}e.of(`gloss`).mesh(new g(.17),t,2.85,n,K).of()}var vp=[37.6,3.35,7.6];function yp(e){e.rod([0,.1,0],[.22,.1,0],.02,X);for(let[t,n,r,i,a]of[[.23,.19,0,.56,rd],[.19,.14,.56,1.1,J],[.14,.09,1.1,1.62,rd]])dd(e,[[t,r],[n,i]],.2,.02-r*.07,0,a,14)}var bp=`#ecd9b4`,xp=`#cdb48a`,Sp=`#b2946a`,Cp=`#a8482f`,wp=`#5f3a26`,Tp=`#d9a441`,Ep=`#3a3f46`,em={bevel:.05,plain:.12,colours:{[bp]:`plaster`,[xp]:`stone`,[Sp]:`stone`,[Cp]:`tiles`,[wp]:`wood`,[Tp]:`metal`,[Ep]:`metal`}},tm={y:13.75,out:1.84,r:1.34},nm=18.25;function rm(e,t,n,r,i){let a=t/2;e.box(t+.34,.16,.3,0,r-.16,i,xp);for(let t of[-a-.09,a+.09])e.box(.18,n,.2,t,r,i,xp);for(let t=0;t<7;t++){let o=Math.PI*(t+.5)/7;e.at(Math.cos(o)*(a+.09),r+n+Math.sin(o)*(a+.09),0,0,e=>e.box(.24,.24,.2+(t===3?.08:0),0,-.12,i,xp))}e.window(t,n,0,r,i+.02).window(t*.72,a*.72,0,r+n,i+.02),e.box(.05,n+a*.6,.06,0,r,i+.06,Ep).box(t,.05,.06,0,r+n*.55,i+.06,Ep)}function im(){let t=new ye,n=new re({color:0xd9a441,metalness:.35,roughness:.4,emissive:0xffa53d,emissiveIntensity:0,side:2}),r=[[0,0],[.24,-.02],[.36,-.14],[.42,-.5],[.5,-.82],[.68,-1.04],[.64,-1.06]].map(([e,t])=>new we(e,t)),i=new pe(new Et(r,28),n),a=new pe(new e(.13,12,8),n);return a.position.y=-1.08,t.add(i,a),t.position.y=nm,{bell:t,brass:n}}var am=()=>new en(tm.r+.07,.11,10,72);function om(){let e=1024,t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`),r=n.createRadialGradient(512,512,60,512,512,512);r.addColorStop(0,`#fff6dd`),r.addColorStop(.75,`#fbe6b8`),r.addColorStop(1,`#eccb8a`),n.fillStyle=r,n.fillRect(0,0,e,e),n.strokeStyle=n.fillStyle=`#2b211a`;let i=(e,t)=>{n.lineWidth=t,n.beginPath(),n.arc(512,512,e,0,Math.PI*2),n.stroke()};i(486,12),i(436,5),i(286,5);for(let e=0;e<60;e++)n.save(),n.translate(512,512),n.rotate(e*Math.PI/30),n.fillRect(e%5?-3:-9,-482,e%5?6:18,44),n.restore();n.textAlign=`center`,n.textBaseline=`middle`,n.font=`700 116px Georgia, "Times New Roman", serif`,[`XII`,`I`,`II`,`III`,`IIII`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`].forEach((e,t)=>{n.save(),n.translate(512,512),n.rotate(t*Math.PI/6),n.translate(0,-360),n.scale(e.length>3?.72:.9,1),n.fillText(e,0,4),n.restore()}),n.fillStyle=`#c98f35`;for(let e=0;e<16;e++)n.save(),n.translate(512,512),n.rotate(e*Math.PI/8),n.beginPath(),n.moveTo(-16,-70),n.lineTo(0,e%2?-150:-200),n.lineTo(16,-70),n.fill(),n.restore();n.beginPath(),n.arc(512,512,82,0,Math.PI*2),n.fill();let a=new xt(t);return a.colorSpace=_e,a.anisotropy=8,new re({map:a,emissiveMap:a,emissive:0xffffff,emissiveIntensity:0,roughness:.5})}function sm(e,t){let n=new wt;return n.moveTo(-t*.35,-e*.22),n.lineTo(-t*.3,e*.55),n.lineTo(-t,e*.72),n.lineTo(0,e),n.lineTo(t,e*.72),n.lineTo(t*.3,e*.55),n.lineTo(t*.35,-e*.22),new x(n,{depth:.04,bevelEnabled:!1})}var cm=(e={})=>new c({vertexColors:!0,...e}),lm=e=>(e.children.forEach(e=>e.castShadow=e.receiveShadow=!1),e),um=null;function dm(){if(um)return um;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,0.85)`),n.addColorStop(.5,`rgba(255,255,255,0.3)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),um=new xt(e)}var fm={build(e){e.soft(.66,.38,.28,0,0,0,`#8a5430`,.16).of(`fabric`).box(.32,.25,.01,-.15,.06,.143,`#d9b878`);for(let t=0;t<6;t++)e.box(.3,.008,.008,-.15,.09+t*.036,.15,`#a9854a`);e.of(`metal`);for(let t of[.12,.23])e.rod([t,.12,.14],[t,.12,.18],.035,K,.032,18);e.rod([.27,.37,-.07],[.47,.9,-.1],.008,Y).of()},alive({part:e,every:t,sound:n}){let r=cm(),i=new F(0xbdb196),a=new F(0xffffff);r.color.copy(i),lm(e([.17,.23,.143],e=>e.box(.2,.07,.01,0,0,0,`#ffe3a0`).box(.16,.005,.004,0,.018,.006,q),r));let o=lm(e([.15,.235,.152],e=>e.box(.007,.06,.006,0,0,0,cl),cm())),s=cm({transparent:!0}),c=[0,1,2].map(t=>{let n=lm(e([0,.5,.1],e=>e.pillow(.075,.055,.02,0,0,0,t%2?`#fff4d6`:K,0,.9).box(.011,.16,.012,.03,0,0,t%2?`#fff4d6`:K).box(.055,.018,.012,.055,.145,0,t%2?`#fff4d6`:K),s));return n.scale.setScalar(.001),n});return t(e=>{r.color.copy(n.playing?a:i),o.position.x=.15+(n.playing?.004*Math.sin(e*5):0),c.forEach((t,r)=>{let i=(e*.28+r/3)%1;t.position.set(-.15+r*.16+.08*Math.sin(e*1.5+r*2),.42+i*.75,.12),t.rotation.z=.25*Math.sin(e*1.9+r),t.scale.setScalar(n.playing?Math.max(.001,Math.sin(i*Math.PI)*1.15):.001)})}),{press:()=>n.play(!n.playing),say:()=>n.playing?`Turn it off`:`Turn it on`}}},pm=`#d58a42`,mm=`#a95f28`,hm=`#f3dfbd`,gm={build(e){e.of(`fabric`).pillow(.13,.075,.2,.1,.045,.22,hm,0,.8).pillow(.13,.075,.2,.25,.045,.2,hm,0,.8).of()},alive({part:e,every:t,sound:n}){let r=e([0,0,0],e=>{e.of(`fabric`).pillow(.68,.36,.46,-.02,.17,0,pm,0,.82).pillow(.36,.33,.4,-.22,.17,.07,pm,0,.88).pillow(.3,.12,.13,-.12,.06,.27,pm,0,.85);for(let[t,n]of[[-.27,.165],[-.15,.18],[-.03,.18],[.09,.17]])e.tube(Array.from({length:7},(e,r)=>{let i=.45+r*.37;return[t+.02*Math.sin(r),.17+Math.sin(i)*n*1.02,Math.cos(i)*n*1.27]}),.016,mm,16);e.of()}),i=e([-.33,.07,-.05],e=>e.of(`fabric`).tube([[0,0,0],[-.1,-.01,.12],[-.06,-.015,.29],[.1,-.02,.38],[.26,-.02,.4]],.043,pm,26).globe(.046,.26,-.02,.4,hm).of()),a=e([.2,.16,.14],e=>{e.of(`fabric`).pillow(.3,.25,.25,0,0,0,pm,0,.95).pillow(.16,.1,.08,0,-.045,.105,hm,0,.95).pillow(.036,.024,.02,0,-.012,.146,`#c9606a`,0,.9);for(let t of[-1,1]){e.rod([t*.09,.08,-.01],[t*.115,.19,-.015],.055,pm,.006,12).rod([t*.09,.085,.014],[t*.112,.168,.006],.034,`#e8a99a`,.004,10);for(let n of[-.045,-.06])e.rod([t*.05,n,.13],[t*.2,n*1.4+.02,.1],.0025,J,.001,5)}for(let t of[-.035,0,.035])e.tube([[t,.07,.108],[t*1.1,.115,.06],[t*1.1,.126,0]],.009,mm,8);e.of()}),o=t=>{let n=lm(e([0,0,0],e=>{for(let n of[-1,1])t?e.pillow(.058,.052,.02,n*.066,.022,.118,`#9fc25a`,0,.95).pillow(.017,.044,.02,n*.066,.022,.125,q,0,.95):e.tube([[n*.04,.02,.123],[n*.066,.008,.124],[n*.092,.022,.112]],.006,`#4a2c16`,8)},cm()));return a.add(n),n},[s,c]=[o(!1),o(!0)];c.visible=!1;let l=e=>{a.position.y=.16+.13*e,a.rotation.set(.24-.3*e,.2-.25*e,-.2*(1-e)),s.visible=e<.5,c.visible=e>=.5};l(0);let u=0;return t(e=>{let t=Math.sin(e*1.5);r.scale.set(1+.006*t,1+.028*t,1+.012*t),i.rotation.y=u?.14*Math.sin(e*3.2):.03*Math.sin(e*.5)}),{press(){return n.purr(),e=>{let t=V.smoothstep(e,.1,.8)*(1-V.smoothstep(e,5.2,6.6));return u=t,l(t),e>2.3&&e<2.6&&([s.visible,c.visible]=[!0,!1]),a.rotation.y+=t*.3*Math.sin(e*1.3),e<6.7}},say:()=>`Stroke it again`}}},_m=1.8,vm={z:-1.68,w:1.09,h:2.15};function ym(e,t,n,r,i){e.window(1.2,1.2,t-i*.01,n,r,`side`).of(`paint`);for(let a of[-.64,.64])e.box(.16,1.4,.1,t+i*.03,n-.08,r+a,Ec);e.box(.16,.1,1.38,t+i*.03,n+1.2,r,Ec).box(.24,.08,1.5,t+i*.06,n-.1,r,Ec).box(.05,1.2,.05,t+i*.06,n,r,Ec).box(.05,.05,1.2,t+i*.06,n+.72,r,Ec).of()}function bm(e,t,n){e.window(1.1,1.32,t,n,.05).of(`paint`);for(let r of[-1,1]){e.box(.09,1.5,.14,t+r*.58,n-.08,.12,Ec);let i=t+r*.86;e.box(.06,1.46,.06,i-.19,n-.05,.13,ol).box(.06,1.46,.06,i+.19,n-.05,.13,ol);for(let t of[0,.7,1.39])e.box(.36,.07,.05,i,n-.05+t,.13,ol);for(let t=0;t<18;t++)t!==8&&t!==9&&e.tilted(.33,.012,.055,i,n+.05+t*.073,.125,.7,`#3a918d`)}e.box(1.25,.1,.14,t,n+1.31,.12,Ec).box(1.4,.08,.28,t,n-.12,.17,Ec).box(.05,1.32,.05,t,n,.13,Ec).box(1.1,.045,.05,t,n+.86,.13,Ec).of()}var xm=[{at:[-5.4,0,_m],build(e){e.box(5.4,6,.16,2.6,.35,0,Ec).box(5.1,2.8,.04,2.6,3.4,-.1,`#4a6a86`).box(5.1,2.8,.04,2.6,.4,-.1,`#8dbcb0`).box(5.42,.55,.18,2.6,.35,.01,ol).box(5.44,.16,.2,2.6,3.25,.01,nl);for(let t of[1.3,3.9])for(let n of[1.25,4.35])bm(e,t,n);for(let t of[1.3,3.9])for(let n of[1.25,4.35])e.box(1.35,1.55,.04,t,n-.1,-.13,Ec).box(1.15,1.35,.04,t,n,-.15,`#a9c4d4`).box(.06,1.35,.04,t,n,-.17,Ec);for(let t of[1.3,3.9]){e.box(1.4,.24,.3,t,3.93,.32,W);for(let n=0;n<5;n++)e.bush(.18,t-.52+n*.26,4.24+n%2*.05,.34,n%2?il:rl,48,n%2?ll:`#f0e3c4`);for(let n=0;n<4;n++)e.of(`leaf`).fronds(3,.42,.06,t-.45+n*.3,4.12,.44,rl,.35).of()}}},{at:[5.4,0,_m],build(e){for(let[t,n]of[[1.48,-4.66],[2.68,-1.34]])e.box(t,2.9,.16,n,.35,0,el).box(t+.01,.55,.18,n,.35,.01,ol).box(t-.1,2.8,.04,n,.4,-.1,`#e9c98b`);e.box(1.24,.65,.16,-3.3,2.6,0,el).box(1.44,.12,.24,-3.3,2.56,0,Ec).box(.1,2.25,.24,-3.95,.35,0,Ec).box(.1,2.25,.24,-2.65,.35,0,Ec),e.box(5.6,.3,1.9,-2.7,0,1,al).box(1.6,.15,.5,-3.3,0,2.15,al).tilted(6,.14,2.3,-2.7,2.85,1.05,.24,tl);for(let t of[-5.2,-2,-.2])e.of(`stone`).box(.32,.22,.32,t,.3,1.75,al).of(`wood`).turned([[.12,0],[.12,.12],[.085,.2],[.105,.6],[.085,1.5],[.12,1.62],[.12,1.9],[.15,2]],t,.52,1.75,W,16).of();e.box(5.4,.13,.13,-2.7,2.5,1.75,W);for(let t=0;t<9;t++)e.tilted(.07,.09,2.2,-5.2+t*.63,2.74,1.05,.24,G);e.of(`metal`).rod([-5.7,2.6,2.22],[.3,2.6,2.22],.06,`#8d969b`).of(),bm(e,-1.1,1.25),_l(e,-.95,.3,.75,cl,-14),e.of(`wood`).cylinder(.26,.26,.04,-1.72,.86,.8,W,24).rod([-1.72,.3,.8],[-1.72,.86,.8],.03,G,.03).cylinder(.12,.17,.05,-1.72,.3,.8,G,18).of(),Sl(e,-1.72,.9,.82,J,ol),e.of(`metal`).box(.1,.16,.04,-2.36,2.05,.1,q).tube([[-2.36,2.13,.12],[-2.36,2.26,.2],[-2.36,2.2,.28]],.014,q).turned([[.03,.12],[.12,.02],[.11,.02],[.03,.1]],-2.36,2.09,.28,q,18).of(),e.window(.1,.12,-2.36,1.99,.28),e.of(`fabric`).box(1.05,.03,.55,-3.3,.3,.55,`#8a6a45`).box(.92,.035,.42,-3.3,.3,.55,`#a8855a`).of(`stone`).turned([[0,0],[.12,0],[.14,.45],[.12,.45],[.1,.03]],-2.35,.3,.32,`#3f86a0`,20).of(`fabric`).rod([-2.37,.34,.32],[-2.31,1.05,.26],.045,cl,.02).of(`wood`).tube([[-2.31,1.03,.26],[-2.3,1.16,.25],[-2.24,1.2,.25],[-2.21,1.13,.25]],.014,G).of(),ml(e,-4.65,.3,.8,.8,K),hl(e,-.35,.3,.55,.6,12),e.of(`wood`).tube([[-5.45,0,1.95],[-5.3,.9,1.88],[-5.42,1.7,1.92],[-5.2,2.6,1.95],[-4.7,2.85,1.7]],.045,G).of();for(let[t,n,r,i]of[[-5.35,2.55,1.95,.42],[-4.9,2.82,1.8,.38],[-5.42,1.95,1.92,.32],[-4.4,2.88,1.62,.3],[-5.3,3.02,1.4,.36],[-5.5,1.4,1.92,.22],[-3.95,2.92,1.5,.2]])e.bush(i,t,n,r,rl,170,ll,.9)}},{at:[-3.9,.35,.03],swing:104,door:{on:1},build(e){e.of(`paint`).box(1.2,2.2,.07,.6,0,0,ol);for(let t of[.34,.86])for(let[n,r]of[[.16,.62],[.96,.72],[1.8,.28]])e.box(.38,r,.11,t,n,0,`#276a68`).box(.29,r-.1,.135,t,n+.05,0,`#348a86`);e.of(`metal`).rod([1.09,1.04,-.12],[1.09,1.04,.12],.025,K).globe(.055,1.09,1.04,.13,K).globe(.055,1.09,1.04,-.13,K).box(.1,.24,.085,1.09,.92,0,K).box(.26,.06,.09,.6,.85,0,K).tube([[.54,1.5,.06],[.55,1.4,.075],[.6,1.37,.08],[.65,1.4,.075],[.66,1.5,.06]],.014,K).of()}},{at:[0,0,0],build(e){for(let[t,n]of[[7.2,-2.7],[3,4.8]])e.box(t,.85,.24,n,0,6.15,Ec).box(t,.2,.3,n,0,6.15,al).of(`tiles`).tilted(t,.05,.26,n,.9,6.26,.45,tl).tilted(t,.05,.26,n,.9,6.04,-.45,tl).of();for(let t of[-6.15,6.15])e.box(.24,.85,12.3,t,0,0,Ec).box(.3,.2,12.3,t,0,0,al).of(`stone`).box(.4,.09,12.3,t,.85,0,`#b5532f`).of();for(let t of[1.05,3.15])e.box(.45,1.35,.45,t,0,6.15,Ec).box(.52,.22,.52,t,0,6.15,al).box(.58,.09,.58,t,1.35,6.15,Ec).of(`stone`).globe(.17,t,1.58,6.15,`#b5532f`).of();for(let[t,n]of[[1.27,82],[2.93,98]])e.at(t,.12,6.1,n,e=>{e.of(`metal`).box(.8,.035,.035,.4,.08,0,q).box(.8,.035,.035,.4,.78,0,q);for(let t=0;t<8;t++)e.rod([.02+t*.109,0,0],[.02+t*.109,.88+Math.sin(t/7*Math.PI)*.16,0],.012,q).globe(.024,.02+t*.109,.9+Math.sin(t/7*Math.PI)*.16,0,K);e.of()});e.of(`gloss`).cylinder(.27,.29,.14,4.1,.08,5.4,q,26).cylinder(.235,.235,.95,4.1,.22,5.4,cl,28).turned([[.235,0],[.29,.02],[.29,.07],[.24,.12],[.13,.2],[0,.23]],4.1,1.17,5.4,cl,28).cylinder(.25,.25,.03,4.1,.3,5.4,`#a52e22`,28).box(.24,.03,.03,4.1,1.03,5.63,q).box(.16,.12,.012,4.1,.8,5.636,J).box(.11,.012,.004,4.1,.87,5.644,q).box(.08,.012,.004,4.1,.84,5.644,q).of(),e.of(`wood`).tube([[-4.75,0,4.7],[-4.6,.7,4.6],[-4.66,1.5,4.55],[-4.55,2.5,4.6]],.2,G,14).tube([[-4.62,1.4,4.56],[-4.2,2,4.8],[-3.85,2.6,4.9]],.1,G).tube([[-4.64,1.5,4.56],[-4.95,2.3,4.35],[-5.1,3.2,4.2]],.1,G);for(let[t,n]of[[-5.15,4.85],[-4.4,5.05],[-4.55,4.25]])e.tube([[-4.7,.35,4.65],[(t-4.7)/2,.16,(n+4.65)/2],[t,.08,n]],.07,G);e.of();for(let[t,n,r,i,a]of[[-4.6,3.05,4.6,1.1,rl],[-3.75,2.75,4.95,.78,il],[-5.2,3.55,4.2,.78,il],[-5.35,2.7,4.8,.62,rl],[-4.3,3.75,4.5,.7,rl]])e.bush(i,t,n,r,a,300,void 0,.88);for(let[t,n,r]of[[-3.55,2.3,5.55],[-4.7,2.5,5.55],[-5.35,3.1,5],[-4.05,3.35,5.45],[-3.15,2.9,5.35],[-4.95,3.5,5],[-4.3,2.85,5.6]])e.of(`leaf`).globe(.12,t,n,r,`#e59a2e`).of();e.of(`stone`).box(6.4,.08,.6,-2.9,.1,5.62,`#5a4030`).of();for(let t=0;t<14;t++)e.bush(.24+t%3*.05,-5.8+t*.45,.36,5.6+t%2*.1,t%2?rl:il,70,[ll,`#f0e3c4`,K,void 0][t%4],.9)}}],Sm=[{rooms:[`living-room`,`kitchen`],names:[`To the kitchen`,`To the living room`],gap:{at:[-.07,1.4,vm.z],size:[.7,2.1,vm.w]},path:[[1.5,1.85,-1.3,75,-65],[-.07,1.85,vm.z,90,-90],[-1.4,1.85,-1.75,80,-80]]},{rooms:[`kitchen`,`my-room`],names:[`Upstairs to my room`,`Down to the kitchen`],gap:{at:[-4.87,1.5,-.9],size:[.85,2,2.8]},back:{at:[-4.87,3.8,.45],size:[.95,1.1,1.9]},path:[[-3.45,1.85,-1.9,55,-125],[-4.08,1.85,-2.6,70,-110],[-4.76,1.88,-2.85,140,-50],[-4.87,2.02,-2.2,180,0],[-4.87,2.35,-1.6,180,0],[-4.87,3.1,-.4,180,0],[-4.87,4.35,.85,195,0],[-4.45,4.86,1.3,260,25],[-3.5,4.86,1.1,320,45]]},{rooms:[`my-room`,`terrace`],names:[`To the terrace`,`To my room`],gap:{at:[-.07,4.5,vm.z],size:[.7,2.1,vm.w]},path:[[-1.6,4.86,-1.6,-75,75],[-.07,4.9,vm.z,-90,90],[1.1,4.96,-1.6,-70,80]]}],Cm=.64,wm=4.5;function Tm(e,t,n,r,i){let a=i===`left`?-1:1;e.of(`plaster`).box(8,wm,.1,0,0,-4,t).box(.1,wm,8,-3.98*a,0,0,n),e.box(.1,wm,1.85,3.98*a,0,-3.075,n).box(.1,wm,4.45,3.98*a,0,1.775,n).box(.1,1.1400000000000001,1.7,3.98*a,3.36,-1.3,n),e.of(`paint`).box(7.9,.24,.05,0,0,-3.93,r).box(7.9,.04,.08,0,.22,-3.92,r).box(.05,.24,7.9,-3.91*a,0,0,r).box(.05,.24,1.75,3.91*a,0,-3.025,r).box(.05,.24,4.35,3.91*a,0,1.725,r),e.box(7.9,.1,.1,0,4.4,-3.92,r).box(7.9,.05,.16,0,4.45,-3.9,r).box(.1,.1,7.9,-3.9*a,4.4,0,r),e.of(`gloss`).box(.03,.22,.16,3.92*a,2,-.12,`#fbf8ef`).box(.03,.09,.06,3.9*a,2.07,-.12,`#e6dfce`).box(.2,.14,.03,.2*a,.42,-3.93,`#fbf8ef`).of()}function Em(e){let[t,n,r]=[.427,.511,-2.05],i=t/n,a=e=>t+(e-r+.3)*i,[o,s,c]=[-2.42,3.4,4.68],l=e=>r-.3+(e-t)/i;for(let i=0;i<11;i++){let[a,o]=[(i+1)*t,r+i*n];e.of(`wood`).box(1.2,.07,.62,-3.31,a-.07,o,W).of(`paint`).box(1.2,.37,.04,-3.31,a-t,o-.23,J),e.of(`fabric`).box(.72,.014,.6,-3.31,a,o,`#e9d7b0`).box(.6,.018,.61,-3.31,a,o,ol).box(.72,.36,.014,-3.31,a-t,o-.257,`#e9d7b0`).box(.6,.36,.018,-3.31,a-t,o-.26,ol).of()}let[u,d]=[.1,-.56],f=[[o,0],[o,a(o)+u],[l(c-u),c],[s,c],[s,a(s)+d],[l(-d),0]];e.of(`paint`).board(f,.08,-3.94,J).board(f,.09,-2.68,J),e.board([[l(-d),0],[s,a(s)+d],[s,0]],.05,-2.7,`#d9e6dc`),e.box(.05,.16,s-l(-d)-.35,-2.66,.06,(s+l(-d)+.35)/2,J),e.box(1.3,4.5,.05,-3.31,0,s,`#d9e6dc`).box(1.3,.16,.05,-3.31,.06,s+.03,J),e.box(.05,2.16,1.16,-2.665,.06,1.95,J).box(.05,2.04,.98,-2.64,.08,1.95,`#8dbcb0`);for(let[t,n]of[[.24,.78],[1.16,.8]])e.box(.03,n,.72,-2.615,t,1.95,`#7fafa3`).box(.03,n-.1,.62,-2.608,t+.05,1.95,`#9ac7bb`);e.of(`metal`).globe(.045,-2.57,1.08,1.55,K).of(`wood`);let p=(t,n,r,o,s)=>e.tilted(o,s,Math.hypot(n-t,(n-t)*i),-2.68,a((t+n)/2)+r,(t+n)/2,-Math.atan(i),W),m=1.52;p(o,l(c-u),u+.02,.15,.05),p(o,m,1.08,.11,.09);for(let t=1;t<16;t++){let n=o+(m-o)*t/16;e.of(`paint`).rod([-2.68,a(n)+u,n],[-2.68,a(n)+1.06,n],.026,J).globe(.042,-2.68,a(n)+.58,n,J)}e.of(`wood`).box(.18,1.62,.18,-2.68,0,o-.04,W).box(.24,.06,.24,-2.68,1.62,o-.04,G).box(.22,.2,.22,-2.68,0,o-.04,G).globe(.11,-2.68,1.78,o-.04,W),e.box(.15,1.25,.15,-2.68,a(m)+u-.1,1.57,W).of()}var eh=(e,t,n=!1)=>{e.of(`wood`);for(let r=0;r<24;r++){let i=-3.83+r*.333,a=n&&i>.66&&i<3.32?-2.55:-4,o=r;for(;a<4;){let n=Math.min(4-a,o===r?.9+r*5%7*.3:2.6);e.box(n-.012,.06,.322,a+n/2,0,i,t[(o*7+r)%t.length]),a+=n,o++}}e.of()},th=(e,t,n,r)=>Array.from({length:n},(i,a)=>{let o=a/(n-1),s=n=>e[n]+(t[n]-e[n])*o;return[s(0),s(1)-4*o*(1-o)*r,s(2)]}),nh=e=>[e,4.12,-3.8],rh=[th(nh(-3.6),nh(-1.2),7,.24),th(nh(-1.2),nh(1.2),7,.24),th(nh(1.2),nh(3.6),7,.24)],[ih,ah,oh]=[[-4.18,4.1,-5.85],[4.02,4.3,-6.02],[4.02,4.3,3.7]],sh=[th(ih,ah,15,.42),th(ah,oh,17,.5)],ch=(e,t,n)=>{for(let r of t){e.of().tube(r,.013*n,q,60);for(let[t,i,a]of r.slice(1,-1))e.of(`metal`).cylinder(.022*n,.026*n,.07*n,t,i-.075*n,a,q,12)}e.of()},lh=(e,t,n)=>{let r=[[0,0],[.03,.008],[.052,.035],[.056,.065],[.044,.1],[.024,.13],[.022,.145]].map(([e,t])=>[e*n,t*n]);for(let i of t)for(let[t,a,o]of i.slice(1,-1))e.turned(r,t,a-.215*n,o,`#ffffff`,16)},uh=.075,dh=[{name:`wall-1`,x:-.25,y:0,w:1.12,h:1.4933,wood:W,colours:[`#9ccbd6`,`#5f8f7a`,`#f7e2a0`]},{name:`wall-2`,x:-1.49,y:.8667,w:.8356,h:.6267,wood:K,colours:[`#e6d3a8`,`#4f8f8b`,`#e08a4f`]},{name:`wall-3`,x:-1.49,y:0,w:.8356,h:.6267,wood:W,colours:[`#f0c79a`,`#8a4a3a`,`#cf5c48`]},{name:`wall-4`,x:.8883,y:.8667,w:.6267,h:.6267,wood:K,colours:[`#cfe0dc`,`#3c5d8a`,`#e6dcc5`]},{name:`wall-5`,x:1.255,y:0,w:1.36,h:.6267,wood:W,colours:[`#f3b98a`,`#2f6f7d`,`#fff0c4`]},{name:`wall-6`,x:1.6883,y:.8667,w:.4933,h:.6267,wood:G,colours:[`#e8dcc0`,`#5c7f4c`,`#d98b4a`]}],fh=e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e),ph={wall:`#ffffff`,finish:fl,ways:Sm,entry:{gate:{at:[4.2,3.4,17],look:[1.6,2.4,1.8]},in:{at:[2.1,1.85,1.5],look:[2.3,1.55,-3.5]},out:[[2.4,1.85,-.5,100],[2.1,1.85,.7,178],[2.1,1.85,2.4,180],[2.4,1.95,5.4,190],[3.8,2.8,9,290]],front:1.45,door:[2.1,2.5,2],view:{target:[0,4.1,0],size:[15.5,11.5],from:[.24,.24,1]}},yard:{letterbox:{at:[4.1,.75,5.4],size:[.75,1.45,.75],alive({part:e,sound:t}){let n=e([0,0,0],e=>e.box(.21,.14,.008,0,-.07,0,J).tilted(.004,.12,.004,0,0,.006,0,`#cbb98c`).box(.036,.036,.004,0,-.018,.006,cl));return n.visible=!1,{press(){return t.post(),e=>{let t=fh(e/1.1),r=fh((e-1.25)/.45);return n.visible=e<1.7,n.position.set(.5*(1-t),.295+.55*(1-t)+.04*Math.sin(t*Math.PI*2),.27+.75*(1-t)-.24*r),n.rotation.set(-1.45*t,.5*(1-t),-.35*(1-t)),e<1.7}}}}}},rooms:[{id:`my-room`,at:[-2.76,3.36,-.85],scale:Cm,sun:[{at:[-2.6,2.12,-3.82],size:[1.65,1.5],reach:[1.9,-2.1,3.6]}],shell(e){Tm(e,`#35506b`,`#4a6a86`,J,`right`),eh(e,[`#b98553`,`#ad7a4a`,`#c08d5c`],!0);for(let t=0;t<9;t++)e.rod([-2.48,0,.62+t*.32],[-2.48,1.12,.62+t*.32],.028,J);for(let t=1;t<5;t++)e.rod([-2.48-t*.3,0,.62],[-2.48-t*.3,1.12,.62],.028,J);for(let t of[.62,3.24])e.box(.14,1.24,.14,-2.48,0,t,W).globe(.09,-2.48,1.3,t,W);e.box(.13,.08,2.7,-2.48,1.12,1.93,W).box(1.42,.08,.13,-3.2,1.12,.62,W),e.of(`plaster`).box(3.1,2.9,.04,-2.35,.26,-3.93,`#e08a4f`).of();for(let t of[-3.72,-1.48])e.box(.12,.34,4,t,.3,-1.75,W).box(.15,.36,.15,t,0,.2,W).box(.15,1.85,.13,t,0,-3.78,W);e.box(2.3,.34,.12,-2.6,.3,.22,W).box(2.36,.12,.17,-2.6,1.8,-3.78,W).box(2.2,.1,.09,-2.6,.95,-3.78,W);for(let t=0;t<9;t++)e.box(.09,.78,.05,-3.48+t*.22,1.03,-3.78,W);e.of(`fabric`).soft(2.16,.46,3.9,-2.6,.52,-1.75,J,.3),e.draped(2.2,2.55,.42,-2.6,.99,-1.08,ol,.055,!1).soft(2.34,.13,.5,-2.6,.99,-2.25,`#f0d9a6`,.5),e.draped(2.3,.7,.36,-2.6,1.07,-.35,`#8fc0b8`,.02).draped(2.32,.1,.05,-2.6,1.1,-.35,`#f0d9a6`,.01);for(let[t,n]of[[-3.12,.42],[-2.08,.36]])e.pillow(.96,.62,.3,t,1.24,-3.3,`#fbf6ea`,-n-.55);e.pillow(.62,.5,.24,-2.56,1.22,-2.92,`#e08a4f`,-.85).of();for(let t of[-1.24,-.66])for(let n of[-3.76,-3.24])e.rod([t,0,n],[t,.4,n],.03,G,.045);e.box(.76,.52,.72,-.95,.36,-3.5,W).box(.64,.19,.03,-.95,.63,-3.13,`#a86d3f`).box(.64,.19,.03,-.95,.4,-3.13,`#a86d3f`).globe(.032,-.95,.73,-3.1,K).globe(.032,-.95,.5,-3.1,K),e.of(`gloss`).at(-1.08,.88,-3.42,14,e=>e.cylinder(.13,.13,.1,0,0,0,cl,6).at(0,.17,0,0,e=>e.rod([0,0,-.05],[0,0,.05],.15,cl,.15,24).rod([0,0,.045],[0,0,.06],.125,J,.125,24).box(.015,.09,.01,0,0,.062,q).box(.06,.015,.01,.03,0,.062,q).globe(.05,-.1,.15,0,Y).globe(.05,.1,.15,0,Y))),e.turned([[0,0],[.055,0],[.07,.2],[.062,.2],[.05,.02]],-.72,.88,-3.32,`#bfdbe2`).of(),e.of(`fabric`);for(let[t,n,r]of[[1.75,.02,`#e9d7b0`],[1.42,.026,`#c9633f`],[1.36,.028,`#d8724c`],[.98,.034,`#e9d7b0`],[.54,.04,ol],[.3,.044,`#3f938f`]])e.cylinder(t,t,n,.7,.06,.6,r,48);for(let t=0;t<72;t++)e.box(.022,.012,.13,.7+Math.cos(t*.08727)*1.79,.06,.6+Math.sin(t*.08727)*1.79,`#d9c69c`);for(let[t,n,r]of[[-1.12,-.35,8],[-.84,-.22,-14]])e.at(t,.06,n,r,e=>e.pillow(.21,.05,.5,0,.03,0,`#8d2f26`).sling([[.02,.05],[.08,.15],[.2,.16],[.25,.05]],.2,0,cl));e.at(2.62,.05,.05,0,e=>e.turned([[0,0],[.42,0],[.62,.1],[.68,.3],[.6,.52],[.44,.74],[.3,.94],[.17,1.06],[.07,1.1],[0,1.1]],0,0,0,`#d99a2b`,30).pillow(.86,.2,.7,0,.62,.3,`#e0a437`,.75,.9).tube([[-.05,1.08,0],[-.05,1.2,0],[.05,1.2,0],[.05,1.08,0]],.018,`#b87f1f`)).of(),e.of(`fabric`).at(-1.08,.06,.78,8,e=>{e.soft(.72,.92,.36,0,0,0,`#3c5d8a`,.42).soft(.54,.42,.2,0,.08,.2,`#34517a`,.45).pillow(.66,.16,.34,0,.84,.03,`#2d476b`).tube([[-.1,.9,-.05],[-.07,1.04,-.04],[.07,1.04,-.04],[.1,.9,-.05]],.022,q);for(let t of[-.2,.2])e.box(.05,.4,.03,t,.5,.19,q);e.of(`metal`).box(.36,.02,.02,0,.42,.3,K).box(.03,.07,.02,.15,.36,.305,K).of(`fabric`)}).of(),Cl(e,-1.75,.33,1.7),e.at(.72,.06,-1.82,24,e=>{for(let t=0;t<5;t++){let[n,r]=[Math.sin(t*1.2566)*.48,Math.cos(t*1.2566)*.48];e.of(`metal`).rod([0,.16,0],[n,.1,r],.045,`#3a4048`,.028).of(`gloss`).globe(.055,n,.055,r,q)}e.of(`metal`).rod([0,.12,0],[0,.66,0],.045,Y).of(`fabric`).pillow(.92,.2,.88,0,.74,0,`#30363f`,0,.55).pillow(.86,.98,.17,0,1.42,.42,`#30363f`,.14,.55).pillow(.56,.32,.14,0,1.18,.35,cl,.12),e.of(`gloss`).tube([[0,.68,.2],[0,.72,.46],[0,1.05,.5]],.035,q);for(let t of[-.5,.5])e.tube([[t*.8,.7,.05],[t,.78,.05],[t,1.02,.05],[t,1.06,-.2]],.026,q).soft(.1,.05,.42,t,1.05,-.06,q);e.of()}),ch(e,rh,.85),e.at(3.72,.06,-2.28,-76,e=>{e.of(`wood`).at(0,.02,0,0,e=>e.pillow(.72,.68,.2,0,.36,0,`#c98440`,-.13,.85).pillow(.54,.52,.19,0,.82,-.06,`#c98440`,-.13,.9).rod([0,.62,.075],[0,.625,.085],.11,q,.11,20).tilted(.09,1.15,.05,0,1.45,-.11,-.13,G).tilted(.15,.26,.05,0,2.12,-.2,-.13,G).tilted(.24,.05,.03,0,.3,.115,-.13,G)),e.of()})},lights(e){lh(e,rh,.85),e.box(2.9,.025,.03,2.1,1.22,-2.54,`#ffffff`)},things:{window:{at:[-2.6,2,-3.9],changesTime:!0,build(e){e.window(1.65,1.5,0,.12,0);for(let t of[-.9,.9])e.box(.13,1.72,.14,t,0,.03,J);e.box(1.93,.13,.14,0,1.62,.03,J).box(1.93,.12,.14,0,0,.03,J).box(.07,1.5,.08,0,.12,.05,J).box(1.7,.05,.07,0,.85,.05,J).box(2.15,.07,.34,0,-.06,.13,J),e.of(`metal`).rod([-1.45,1.98,.2],[1.45,1.98,.2],.03,K).globe(.06,-1.47,1.98,.2,K).globe(.06,1.47,1.98,.2,K);for(let t of[-1,1])for(let n=0;n<6;n++)e.rod([t*(.85+n*.1),1.98,.18],[t*(.85+n*.1),1.98,.22],.045,K);e.of(),ml(e,.6,.02,.18,.3)},alive({part:e,every:t}){for(let n of[-1,1]){let r=e([n*1.1,1.95,.2],e=>e.of(`fabric`).hanging(.62,2.12,0,0,0,`#e3ad38`,5,.06).soft(.6,.09,.2,n*.02,-1.29,0,`#c98f22`).of());t(e=>{let t=.5+.5*Math.sin(e*.23);r.rotation.x=-(.02+.055*t*(.5+.5*Math.sin(e*1.1+n))),r.rotation.z=.012*Math.sin(e*.8+n*2)})}}},poster:{at:[-.05,2.15,-3.9],pictures:{poster:{at:[0,.8,.04],size:[1.2,1.2]}},build(e,t){if(t(`poster`))return void xl(e,1.36,1.36,0,.12,.02,q,.05);e.box(1.13,1.58,.02,0,.06,.02,`#12172a`),e.of(`wood`).box(1.25,.06,.07,0,0,.02,q).box(1.25,.06,.07,0,1.64,.02,q).box(.06,1.68,.07,-.6,.01,.02,q).box(.06,1.68,.07,.6,.01,.02,q).of();let n=(t,n,r)=>e.rod([0,.94,n],[0,.94,n+.004],t,r,t,40);n(.33,.032,`#8a4a22`),n(.29,.036,`#e39a3c`),n(.255,.04,`#f6d58c`),n(.225,.044,`#07090f`);for(let[t,n,r,i]of[[.98,.022,.905,`#8a4a22`],[.92,.03,.92,`#e39a3c`],[.8,.018,.93,`#fbe6b0`]])e.pillow(t,n,.006,0,r,.052,i,0,.9);for(let t=0;t<34;t++){let[t,n]=[(e.random()-.5)*1.05,.12+e.random()*1.46];Math.hypot(t,n-.94)>.4&&e.globe(.005+e.random()*.007,t,n,.032,J)}e.box(.6,.045,.006,0,.24,.032,J).box(.36,.02,.006,0,.17,.032,`#e39a3c`)}},computer:{at:[2.1,.06,-3.2],build(e){e.box(3.35,.09,1.42,0,1.23,0,W);for(let t of[-.6,.6])e.rod([-1.55,0,t],[-1.5,1.23,t*.95],.04,G,.06);e.box(.72,1.1,1.24,1.25,.1,0,W).box(.8,.1,1.2,1.25,0,0,G);for(let[t,n]of[[-.55,1.5],[.95,1.05]])e.of(`gloss`).box(n,.93,.045,t,1.56,-.235,q).soft(n*.6,.5,.09,t,1.72,-.28,q).of(`metal`).rod([t,1.33,-.34],[t,1.8,-.31],.035,Y).soft(.5,.025,.3,t,1.32,-.3,Y,.5).of(),e.window(n-.08,.82,t,1.61,-.27);e.of(`fabric`).box(1.75,.012,.52,-.38,1.32,.36,`#3a424e`).of(`gloss`).box(1.08,.035,.34,-.55,1.33,.35,`#e8e2d3`);for(let t=0;t<4;t++)for(let n=0;n<13;n++)e.box(.064,.022,.06,-1.02+n*.078,1.363,.235+t*.072,n===12&&t===2?`#e08a4f`:n===0&&t===0?ol:`#fbf8ef`);e.box(.42,.022,.05,-.58,1.363,.508,`#fbf8ef`).pillow(.13,.08,.21,.27,1.36,.37,`#fbf8ef`,0,.8).box(.012,.02,.05,.27,1.392,.32,q),e.tube([[1.03,1.42,.42],[1.02,1.42,.2],[1.18,1.42,.06],[1.36,1.42,.18],[1.36,1.42,.42]],.022,q).pillow(.09,.2,.2,1.04,1.42,.46,cl,0,.8).pillow(.09,.2,.2,1.35,1.42,.46,cl,0,.8).of(),Sl(e,.62,1.32,.38,ol,null),e.at(-1.36,1.32,.34,12,e=>e.of(`fabric`).box(.34,.03,.46,0,0,0,`#8a3a2f`).of(`paint`).box(.31,.012,.43,0,.03,0,J).rod([-.08,.055,.14],[.1,.055,-.12],.012,sl)),e.of(`metal`).cylinder(.13,.15,.035,-1.4,1.32,-.42,`#e0a437`,20).rod([-1.4,1.34,-.42],[-1.55,1.85,-.42],.018,`#e0a437`).rod([-1.55,1.85,-.42],[-1.22,2.18,-.3],.018,`#e0a437`).at(-1.14,2.06,-.26,0,e=>e.turned([[.04,.16],[.06,.14],[.15,0],[.14,0],[.05,.13]],0,0,0,`#e0a437`)).of(),e.of(`gloss`).box(.42,.86,.9,.62,.04,-.05,q).box(.34,.74,.01,.62,.1,.405,`#1a1e26`).of();for(let[t,n]of[[.26,`#58d0c8`],[.52,ll]])e.tube(Array.from({length:9},(e,n)=>[.62+Math.cos(n*.7854)*.1,t+Math.sin(n*.7854)*.1,.415]),.012,n);e.tube([[-.55,1.4,-.4],[-.5,1.1,-.62],[.1,.85,-.6],[.6,.8,-.52]],.014,q).tube([[.95,1.4,-.4],[.9,1.1,-.64],[.7,.8,-.52]],.014,q)},eyepiece:[[-.55,2.03,1.25],[-.55,2.03,-.2]],alive:function({part:e,every:t}){let n=cm();lm(e([0,0,0],e=>{e.box(1.42,.82,.01,-.55,1.61,-.19,`#1b2230`).box(.97,.82,.01,.95,1.61,-.19,`#3f86a0`),e.box(.62,.42,.01,.95,1.8,-.18,`#e2cf9f`).box(.52,.32,.01,.95,1.85,-.17,rl).box(.08,.2,.01,.85,1.95,-.16,J).box(.08,.12,.01,1.05,1.95,-.16,cl)},n));let r=[`#58d0c8`,`#f2c14e`,`#d8487f`,`#c9d3df`],i=[[0,.5],[.1,.7],[.1,.4],[.2,.8],[.2,.55],[.1,.3],[0,.45]].map(([t,i],a)=>lm(e([-1.15+t,2.31-a*.1,-.18],e=>e.box(i,.045,.01,i/2,0,0,r[a%4]),n)));t(e=>{let t=e*.7%(i.length+5);i.forEach((e,n)=>e.scale.x=V.clamp(t-n,.001,1))})}},notes:{at:[2.1,2.78,-3.9],build(e){e.of(`stone`).box(2.16,1,.03,0,.075,.01,`#c4925c`).of(`wood`).box(2.3,.08,.08,0,0,.02,W).box(2.3,.08,.08,0,1.07,.02,W).box(.08,1.1,.08,-1.11,.02,.02,W).box(.08,1.1,.08,1.11,.02,.02,W).of(),[[-.8,.86,`#f2c14e`,.05],[-.34,.9,J,-.03],[.12,.84,`#f0a3b8`,.04],[.64,.88,`#9fd0c8`,-.05],[-.7,.42,J,-.04],[-.2,.4,`#9fd0c8`,.03],[.35,.42,`#f2c14e`,-.03],[.84,.43,J,.05]].forEach(([t,n,r,i],a)=>{e.sling([[.035,n],[.04,n-.16],[.075+a%3*.012,n-.34]],.34+i,t,r).globe(.028,t,n-.02,.06,a%2?cl:sl);for(let r=0;r<3;r++)e.box(.22-r*.05,.012,.006,t-r*.02,n-.12-r*.055,.05,`#6c6a66`)}),e.tube([[-.78,.86,.07],[-.3,.72,.09],[.12,.82,.07],[.4,.62,.09],[.84,.41,.07]],.007,cl,40)}},shelf:{at:[3.6,.06,1.65],turn:-86,look:-62,build(e){let t=bl(e,1.8,3,5);yl(e,-.8,.12,t(0),0),yl(e,-.8,-.05,t(1),0),yl(e,.05,.8,t(2),0,.5),e.at(.45,t(0),.05,-14,e=>e.box(.34,.24,.28,0,0,0,J).roof(.42,.18,.38,0,.24,0,`#b8492a`).box(.07,.13,.02,.05,0,.14,ol).box(.06,.06,.02,-.08,.09,.14,sl).box(.05,.14,.05,.1,.3,-.04,`#a8664a`)),e.at(.37,t(1),.06,82,e=>{let[t,n]=[`#7d8a94`,`#3f474f`];e.of(`wood`).box(.1,.035,.07,0,0,-.17,G).box(.1,.035,.07,0,0,.17,G).of(`paint`),e.board([[-.3,.035],[.22,.035],[.31,.13],[-.32,.13]],.11,0,t).box(.19,.014,.66,0,.13,0,n).at(-.04,.131,.02,9,e=>e.box(.14,.014,.42,0,0,0,n).box(.006,.003,.38,0,.014,0,J)),e.box(.045,.075,.13,.068,.144,-.03,t).box(.05,.02,.07,.066,.219,-.02,J).of(`metal`).rod([.068,.235,-.03],[.068,.34,-.03],.006,Y).rod([.04,.3,-.03],[.096,.3,-.03],.004,Y).of(`paint`);for(let[t,n,r]of[[-.02,.24,0],[.05,.14,-30],[.05,-.2,-35],[-.05,-.24,10]])e.at(t,.147,n,r,e=>e.box(.014,.014,.07,0,0,0,Y).box(.06,.005,.022,0,.006,-.008,Y).box(.005,.02,.014,0,.012,-.028,Y))}),e.of(`gloss`),e.globe(.19,-.42,t(2)+.29,.02,`#3f86a0`).of(`leaf`).pillow(.2,.17,.05,-.46,t(2)+.33,.19,rl,-.2).pillow(.12,.13,.04,-.31,t(2)+.21,.17,rl,.2).of(`metal`).cylinder(.1,.13,.04,-.42,t(2),.02,K,18).rod([-.42,t(2)+.03,.02],[-.42,t(2)+.12,.02],.016,K).tube([[-.42,t(2)+.08,.02],[-.2,t(2)+.2,.02],[-.21,t(2)+.4,.02],[-.42,t(2)+.5,.02]],.012,K),e.turned([[.09,.05],[.03,.08],[.02,.15],[.07,.2],[.13,.28],[.15,.42],[.135,.42],[.11,.28],[0,.22]],-.5,t(3),.05,K).tube([[-.36,t(3)+.4,.05],[-.28,t(3)+.38,.05],[-.3,t(3)+.28,.05],[-.39,t(3)+.25,.05]],.013,K).tube([[-.64,t(3)+.4,.05],[-.72,t(3)+.38,.05],[-.7,t(3)+.28,.05],[-.61,t(3)+.25,.05]],.013,K).of(`wood`).box(.2,.06,.2,-.5,t(3),.05,q).of(),yl(e,-.15,.3,t(3),0,.46),ml(e,.56,t(3),.02,.36)}}}},{id:`living-room`,at:[2.66,.35,-.85],scale:Cm,shell(e){Tm(e,`#e9c98b`,`#dcb873`,J,`left`),eh(e,[`#9a5f36`,`#8d552f`,`#a4683d`]),e.of(`fabric`).box(4.6,.02,3.2,.2,.06,.9,`#a03a2f`).box(4.3,.024,2.9,.2,.06,.9,`#e0b070`).box(4.1,.028,2.7,.2,.06,.9,`#a84436`).box(3.5,.032,2.1,.2,.06,.9,`#2f6f6d`);for(let t=0;t<5;t++)e.at(-1.1+t*.65,.06,.9,45,e=>e.box(.62,.036,.62,0,0,0,`#e0b070`).box(.44,.04,.44,0,0,0,`#a84436`).box(.2,.044,.2,0,0,0,`#2f6f6d`));for(let t=0;t<46;t++)for(let n of[-2.18,2.58])e.box(.15,.012,.022,n,.06,-.66+t*.0694,`#dccba6`);for(let t of[-1.3,1.9])for(let n of[-3.15,-2.2])e.rod([t,0,n],[t,.24,n],.04,G,.06);e.of(`fabric`).soft(3.3,.36,1.2,.3,.2,-2.7,`#2b7472`,.25).soft(3.2,1.12,.4,.3,.3,-3.22,`#2b7472`,.4);for(let t of[-1.42,2.02])e.soft(.36,.86,1.28,t,.2,-2.68,`#2b7472`,.48);for(let t of[-.46,1.06])e.pillow(1.52,.36,1.06,t,.7,-2.6,`#36908c`,0,.36).pillow(1.48,.78,.34,t,1.16,-3,`#36908c`,-.16,.42);for(let[t,n,r,i]of[[-.98,K,.34,14],[.34,cl,.42,-6],[1.56,`#f0d9a6`,.36,-16]])e.at(t,1.12,-2.68,i,e=>e.pillow(.6,.58,.24,0,0,0,n,-r,.55));e.draped(.4,.5,.5,2.02,1.06,-2.55,`#efe3c8`,.01).of(),e.of(`fabric`).sling([[2.18,.86],[1.8,.78],[1.3,.62],[.95,.66],[.5,1.2],[.12,1.85]],.98,-2.6,`#e2c78d`).of();for(let t of[-3.16,-2.04])e.rod([t,.06,2.3],[t,.94,2.16],.035,W,.05).rod([t,.06,.55],[t,1.08,.85],.035,W,.05).tube([[t,.84,2.2],[t,.66,1.35],[t,.68,.95],[t,1.25,.48],[t,1.92,.08]],.045,W,24),e.at(t,1.05,1.5,0,e=>e.box(.17,.055,1.95,0,0,0,W));for(let[t,n]of[[.86,2.2],[1.9,.1],[.56,1.25]])e.rod([-3.16,t,n],[-2.04,t,n],.035,W);e.of(`fabric`).pillow(.78,.34,.2,-2.6,1.68,.36,`#c9633f`,-.6).of(),i0()?e.at(3.15,.06,-3.1,0,e=>{e.of(`fabric`).cylinder(.5,.56,.05,0,0,0,cl,20).of(),p0(e,3.1,.86,9),e.of(`gloss`).globe(.13,0,3.2,0,K).of(`paint`).box(.42,.3,.34,-.62,0,.62,`#2f7a4b`).box(.07,.31,.35,-.62,0,.62,J).box(.3,.36,.3,-.1,0,.86,cl).box(.06,.37,.31,-.1,0,.86,K).of()}):pl(e,3.25,.06,-3.2,1.15,`#e9e2d2`),e.of(`gloss`).cylinder(.1,.14,.1,.2,4.4,.4,J).cylinder(.03,.03,.4,.2,4.05,.4,J,10).turned([[0,0],[.12,.01],[.17,.07],[.16,.15],[.05,.19]],.2,3.9,.4,J).of(),e.at(1.05,.1,1.55,24,e=>e.box(.62,.018,.44,0,0,0,`#ece7da`).box(.5,.004,.05,0,.018,-.15,q).box(.22,.004,.2,-.14,.018,.04,`#8f9296`).box(.2,.004,.012,.13,.018,-.04,`#9a9a96`).box(.2,.004,.012,.13,.018,.01,`#9a9a96`).box(.2,.004,.012,.13,.018,.06,`#9a9a96`).box(.2,.004,.012,.13,.018,.11,`#9a9a96`));for(let[t,n]of[[-.12,82],[.14,96]])e.at(-3.62,.06,t,n,e=>e.of(`fabric`).pillow(.2,.05,.5,0,.03,0,`#7a4a2b`).sling([[.03,.05],[.1,.13],[.18,.05]],.19,0,G).of())},alive({part:e,every:t}){let n=e([.2,3.98,.4],e=>{for(let t=0;t<4;t++)e.at(0,0,0,22+t*90,e=>e.of(`metal`).box(.05,.02,.3,0,0,.25,K).of().box(.24,.02,1.05,0,.01,.88,W))});if(t(e=>n.rotation.y=-e*1.9),i0())return;let r=e([3.25,.5775,-3.2],e=>gl(e,0,0,0,1.15,18));t(e=>r.rotation.set(.018*Math.sin(e*.9),.02*Math.sin(e*.5),.014*Math.sin(e*1.2+1)))},things:{photo:{at:[0,2.12,-3.9],pictures:Object.fromEntries(dh.map(({name:e,x:t,y:n,w:r,h:i})=>[e,{at:[t,n+uh+i/2,.038],size:[r,i]}])),build(e,t){for(let{name:n,x:r,y:i,w:a,h:o,wood:s,colours:[c,l,u]}of dh){if(xl(e,a+uh*2,o+uh*2,r,i,.02,s,.05),t(n))continue;let d=i+uh;e.box(a,o,.006,r,d,.028,c).rod([r+a*.2,d+o*.66,.034],[r+a*.2,d+o*.66,.037],o*.11,u,o*.11,24),e.box(a,o*.24,.006,r,d,.036,l).pillow(a*.62,o*.36,.006,r-a*.17,d+o*.24,.036,l,0,.9)}}},books:{at:[-2.95,.06,-3.45],build(e){let t=bl(e,1.6,3,5);yl(e,-.7,.68,t(0),0),yl(e,-.7,.3,t(1),0),yl(e,-.25,.68,t(2),0),yl(e,-.7,.15,t(3),0,.5),e.of(`gloss`).turned([[0,0],[.09,0],[.13,.12],[.1,.27],[.05,.34],[.07,.4],[.055,.4],[.03,.33]],.5,t(1),.05,`#3f86a0`).of();for(let[n,r]of[`#8a4a3a`,`#e6dcc5`,`#3f5f86`].entries())e.of(`fabric`).at(-.48,t(2)+n*.075,0,n*9-8,e=>e.box(.42,.07,.3,0,0,0,r));e.of(`wood`).pillow(.32,.2,.16,.44,t(3)+.2,.05,G,0,.8).globe(.09,.27,t(3)+.25,.05,G).tube([[.2,t(3)+.25,.05],[.15,t(3)+.16,.05],[.16,t(3)+.05,.05],[.12,t(3)+.03,.05]],.026,G);for(let n of[.35,.53])for(let r of[0,.1])e.rod([n,t(3),r],[n,t(3)+.16,r],.033,G)}},radio:{at:[-2.8,3.11,-3.43],...fm},cat:{at:[-.34,.86,-2.36],turn:-8,...gm},model:{at:[2.75,.06,.3],build(e){e.of(`wood`).turned([[0,.8],[.83,.8],[.86,.83],[.85,.87],[0,.88]],0,0,0,W,40).turned([[.42,0],[.4,.05],[.12,.12],[.07,.22],[.1,.4],[.06,.62],[.12,.78],[.3,.8]],0,0,0,G,24).of(),e.of(`stone`).box(1.05,.04,.75,0,.88,0,`#9c8a6a`).of(`plaster`).box(.42,.46,.48,-.2,.92,0,`#d8b98a`).of(`tiles`).roof(.5,.2,.58,-.2,1.38,0,tl).of(`plaster`).box(.42,.24,.48,.23,.92,0,`#d8b98a`).of();for(let t of[1,1.21])for(let n of[-.31,-.1])e.box(.08,.1,.012,n,t,.243,sl);e.of(`metal`);for(let t of[.04,.23,.42])e.rod([t,.92,.3],[t,1.34,.3],.009,Y);for(let t of[1.06,1.2,1.32])e.rod([.02,t,.3],[.44,t,.3],.008,Y);let t=`#e0a92e`;for(let n of[.42,.47])for(let r of[-.32,-.27])e.rod([n,.92,r],[n,1.86,r],.007,t);for(let n=0;n<8;n++)e.rod([.42,.95+n*.11,-.27],[.47,1.06+n*.11,-.27],.005,t);for(let[n,r]of[[1.86,-.295],[1.93,-.295]])e.rod([-.3,n,r],[.62,n,r],.008,t);for(let n=0;n<11;n++)e.rod([-.3+n*.084,1.86,-.295],[-.258+n*.084,1.93,-.295],.005,t);e.box(.09,.09,.07,.58,1.78,-.295,`#777b80`).rod([-.12,1.86,-.295],[-.12,1.58,-.295],.004,q).box(.1,.03,.05,-.12,1.55,-.295,`#b8653c`).of();for(let[t,n]of[[-.45,.28],[.45,.32],[-.42,-.3]])e.of(`leaf`).bush(.055,t,.97,n,rl,24).of()}},lamp:{at:[2.75,.06,-2.3],light:[0,2.6,0],build(e){e.of(`wood`).turned([[0,0],[.34,0],[.35,.04],[.3,.07],[.08,.1],[.05,.16]],0,0,0,G,28).of(`metal`).rod([0,.1,0],[0,2.5,0],.028,K).globe(.055,0,1.25,0,K).tube([[.02,2.24,.12],[.03,2,.14],[.02,1.85,.14]],.006,K).globe(.02,.02,1.84,.14,K).of(`fabric`).tube([[0,.02,-.3],[-.2,.012,-.6],[.05,.012,-.9],[.1,.3,-1.56]],.012,q).of()},glow(e){e.turned([[.54,0],[.545,.02],[.31,.66],[.3,.66]],0,2.25,0,`#ffffff`,32)}}}},{id:`kitchen`,at:[-2.76,.35,-.85],scale:Cm,sun:[{at:[-2.9,2.62,-3.82],size:[1.3,1.1],reach:[1.7,-2.2,3.4]}],shell(e){Tm(e,`#9fcabf`,`#8dbcb0`,J,`right`),Em(e);for(let t=0;t<8;t++)for(let n=0;n<8;n++)e.of(`gloss`).box(.985,.06,.985,-3.5+t,0,-3.5+n,(t+n)%2?`#e9ddc3`:`#bd6245`);e.of(`stone`).box(8,.045,8,0,0,0,`#a89a82`).of(),e.of(`paint`).box(3.84,1.12,1,.44,.18,-3.4,el).box(3.84,.14,.86,.44,.06,-3.44,`#6b4a2c`),e.of(`stone`).box(3.94,.09,1.12,.44,1.33,-3.35,`#d9d2c4`).box(3.94,.1,.03,.44,1.42,-3.9,`#d9d2c4`).of(`paint`);for(let t=0;t<4;t++){let n=-.98+t*.947;e.box(.87,.98,.04,n,.24,-2.88,`#e8b458`).box(.63,.7,.02,n,.38,-2.862,`#d9a248`).box(.55,.62,.02,n,.42,-2.852,`#eec072`),e.of(`metal`).rod([n+.36,.72,-2.8],[n+.36,.92,-2.8],.018,Y).rod([n+.36,.74,-2.86],[n+.36,.74,-2.8],.013,Y).rod([n+.36,.9,-2.86],[n+.36,.9,-2.8],.013,Y).of(`paint`)}e.of(`gloss`);for(let t=0;t<20;t++)for(let n=0;n<4;n++)e.box(.192,.192,.02,-1.43+t*.2,1.53+n*.2,-3.935,(t*7+n*5)%9==0?`#3f86a0`:(t*3+n*11)%13==0?`#7fb3b5`:`#f4eddc`);e.of(`metal`).at(-.96,0,0,0,e=>e.box(.94,.03,.66,0,1.41,-3.35,Y).box(.78,.012,.5,0,1.436,-3.35,`#6d757a`).tube([[0,1.42,-3.74],[0,1.78,-3.74],[0,1.92,-3.64],[0,1.86,-3.5],[0,1.76,-3.48]],.028,Y).rod([.16,1.42,-3.74],[.16,1.54,-3.74],.025,Y).rod([.16,1.53,-3.74],[.28,1.56,-3.7],.014,Y)).of(),e.of(`fabric`).box(1.15,.02,.95,-3.1,.06,-3.15,`#e9d7b0`).box(1,.024,.8,-3.1,.06,-3.15,ol).box(.8,.028,.6,-3.1,.06,-3.15,`#e9d7b0`).of(),e.window(1.3,1.15,-2.9,2.6,-3.95);for(let t of[-3.6,-2.2])e.box(.1,1.35,.12,t,2.5,-3.9,J);e.box(1.5,.1,.12,-2.9,3.75,-3.9,J).box(1.7,.07,.26,-2.9,2.46,-3.84,J).box(.05,1.2,.07,-2.9,2.58,-3.89,J).box(1.32,.04,.06,-2.9,3.15,-3.89,J),e.of(`fabric`).hanging(1.6,.36,-2.9,3.86,-3.78,`#e08a4f`,9,.03).of();for(let[t,n]of[[-3.3,.24],[-3,.2]])ml(e,t,2.53,-3.82,n);e.box(2.9,.07,.42,.5,3.3,-3.72,W);for(let t of[-.7,1.7])e.of(`metal`).tube([[t,3.3,-3.55],[t,3.15,-3.72],[t,3.02,-3.9]],.016,q).of();[`#a8341f`,`#d9a02f`,`#7a4d24`,`#6f8f3a`,`#c9662a`,`#efe6d0`,`#5d2418`].forEach((t,n)=>e.of(`gloss`).turned([[0,0],[.12,0],[.13,.03],[.13,.24],[.1,.29]],-.75+n*.41,3.37,-3.7,t,18).of(`wood`).cylinder(.105,.105,.07,-.75+n*.41,3.65,-3.7,G,18).of(`paint`).box(.13,.09,.012,-.75+n*.41,3.46,-3.565,J).of()),e.of(`metal`);for(let[t,n]of[[-.35,.25],[.4,.31],[1.15,.22]])e.rod([t,3.24,-3.8],[t,2.55+n,-3.82],.02,q).rod([t,2.55,-3.86],[t,2.55,-3.78],n*.88,`#b9683a`,n,28).rod([t,2.55,-3.785],[t,2.55,-3.775],n*.9,`#8f4a26`,n*.9,28);e.of(),e.of(`stone`).turned([[0,0],[.16,.01],[.3,.14],[.31,.24],[.24,.33],[.29,.38],[.27,.38],[.2,.32]],-.2,1.42,-3.35,`#9c4728`,26).turned([[.27,0],[.12,.08],[.05,.1],[.05,.14],[0,.15]],-.2,1.79,-3.35,`#87391f`,26).of(),e.of(`wood`).at(1.85,1.42,-3.2,-8,e=>e.soft(.74,.045,.46,0,0,0,`#b67d49`,.4)).of(`gloss`).globe(.1,1.68,1.55,-3.24,cl).globe(.09,1.85,1.545,-3.3,`#d8512f`).of(`metal`).at(1.97,1.47,-3.12,24,e=>e.box(.05,.008,.3,0,0,-.08,Y)).of();for(let t=0;t<4;t++)e.of(`leaf`).tube([[1.98+t*.05,1.62,-3.7],[1.92+t*.08,1.5,-3.66],[1.9+t*.09,1.47,-3.56],[1.92+t*.09,1.53,-3.48]],.045,`#e6bd3a`).of();e.of(`fabric`).rod([.3,3.7,.8],[.3,4.5,.8],.012,q).of(`gloss`).turned([[.06,.4],[.12,.36],[.44,.02],[.45,0],[.42,.01],[.1,.34]],.3,3.34,.8,ol,30).of()},lights(e){e.globe(.12,.3,3.42,.8,`#ffffff`)},things:{kettle:{at:[.82,1.42,-3.3],build(e){e.of(`gloss`).soft(1.35,.12,.78,0,0,0,`#23272d`,.25).of(`metal`);for(let t of[-.34,.34]){e.cylinder(.1,.12,.04,t,.12,0,`#777b80`,18);for(let n=0;n<4;n++)e.at(t,.17,0,n*45,e=>e.box(.52,.018,.02,0,0,0,q));e.rod([t,.06,.37],[t,.06,.43],.05,Y,.045,18)}e.of(`gloss`).turned([[0,0],[.3,0],[.34,.05],[.33,.16],[.24,.32],[.13,.38],[.12,.4],[.05,.43],[0,.435]],-.34,.19,0,cl,30).rod([-.34,.32,.26],[-.34,.52,.52],.06,cl,.03).tube([[-.34,.5,-.24],[-.34,.76,-.22],[-.34,.86,0],[-.34,.76,.2],[-.34,.5,.22]],.024,q).globe(.045,-.34,.66,0,q),e.of(`metal`).turned([[0,0],[.28,0],[.3,.03],[.3,.27],[.32,.29]],.34,.19,0,Y,30).turned([[.31,0],[.24,.05],[.05,.085],[0,.085]],.34,.48,0,`#c3cace`,30).of(`gloss`).globe(.04,.34,.6,0,q);for(let t of[.02,.66])e.tube([[t,.4,-.08],[t+(t>.3?.07:-.07),.4,-.05],[t+(t>.3?.07:-.07),.4,.05],[t,.4,.08]],.018,q);e.of()},alive:function({part:e,every:t,sound:n}){let r=lm(e([-.34,.15,0],e=>{for(let t=0;t<14;t++)e.at(0,0,0,t*25.7,e=>e.cylinder(.004,.017,.06,.17,0,0,`#5aa9ff`,6))},cm({transparent:!0,opacity:.9})));r.visible=!1;let i=e([-.34,.54,.54],()=>{}),a=Array.from({length:16},()=>{let e=new z(new Tt({map:dm(),color:0xffffff,transparent:!0,opacity:0,depthWrite:!1}));return e.scale.setScalar(.001),i.add(e),e}),o=!1,s=0,c=0;return t(e=>{let t=Math.min(.5,Math.max(0,e-c));c=e,s=V.clamp(s+(o?t/2.2:-t/2.5),0,1),r.scale.y=.85+.3*Math.abs(Math.sin(e*17)),a.forEach((t,n)=>{let r=(e*.42+n/a.length)%1;t.position.set(.07*Math.sin(e*1.1+n*2)*r+.1*r,r*1.15,.12*r+.03),t.scale.setScalar(.12+r*.55),t.material.opacity=s*.85*Math.sin(Math.min(1,r*1.15)*Math.PI)**1.2})}),{press(){o=!o,r.visible=o,n.bubble(o)},say:()=>o?`Turn it off`:`Put the kettle on`}}},fridge:{at:[3.17,.06,-3.2],pictures:{fridge:{at:[.3,2.42,.632],size:[.36,.48]}},build(e,t){let n=`#cfe6e0`;e.of(`gloss`).soft(1.4,.98,1.24,0,2.02,0,n,.09).soft(1.4,1.92,1.24,0,.08,0,n,.05).box(1.3,.08,1.1,0,0,0,q).box(1.34,.03,1.2,0,1.995,0,`#5f7d77`).of(`metal`);for(let[t,n]of[[1.2,.62],[2.2,.4]])e.tube([[-.52,t,.62],[-.52,t+.02,.7],[-.52,t+n/2,.71],[-.52,t+n-.02,.7],[-.52,t+n,.62]],.026,Y);e.box(.26,.06,.012,.42,2.78,.625,Y).of(),[[.1,1.82,J,.3],[.44,1.5,`#f2c14e`,.28],[.02,1.36,`#f0a3b8`,.28]].forEach(([t,n,r,i],a)=>{e.sling([[.632,n],[.637,n-.18],[.66,n-.36]],i,t,r).globe(.035,t,n-.05,.645,[cl,ol,K][a]);for(let r=0;r<3;r++)e.box(i*.65-r*.03,.012,.004,t,n-.14-r*.055,.65,`#6c6a66`)}),t(`fridge`)||e.box(.36,.28,.006,.3,2.28,.628,J).box(.12,.09,.006,.26,2.33,.634,`#e08a4f`).rod([.4,2.48,.63],[.4,2.48,.638],.035,K,.035,14),e.of(`fabric`).hanging(.3,.62,-.5,1.72,.76,`#e8dcc0`,2,.02).box(.29,.03,.012,-.5,1.2,.78,cl);for(let t=0;t<5;t++)e.tube(Array.from({length:13},(e,n)=>[Math.cos(n*.5236)*(.3+t*.022),3.03+t*.05,Math.sin(n*.5236)*(.3+t*.022)]),.032,t%2?`#c08a50`:`#d3a066`,26);e.of(`leaf`).globe(.15,-.14,3.32,.06,`#e0962c`).globe(.14,.15,3.32,.1,`#c8402c`).globe(.14,.03,3.33,-.16,`#8fae3c`).pillow(.34,.2,.18,.04,3.46,0,`#e8b23a`,0,.9).of()}},table:{at:[.3,.06,.9],build(e){e.soft(3,.09,1.6,0,1.13,0,W,.3).box(2.7,.12,.05,0,1.02,.68,G).box(2.7,.12,.05,0,1.02,-.68,G);for(let t of[-1.34,1.34])for(let n of[-.65,.65])e.rod([t*1.03,0,n*1.04],[t,1.14,n],.045,G,.075);e.of(`fabric`).draped(.86,1.6,.34,0,1.225,0,`#b8452f`,.004).of(`leaf`).pillow(1.05,.02,.6,0,1.25,.12,`#4f8a3a`,0,.8).box(1,.008,.02,0,1.26,.12,`#86b257`),e.of(`gloss`).turned([[0,0],[.18,0],[.31,.035],[.32,.045],[.18,.015],[0,.012]],0,1.26,.12,J,32).of(`stone`).pillow(.36,.2,.34,0,1.31,.12,`#fbf8ee`,0,.95);for(let t=0;t<40;t++)e.pillow(.028,.012,.012,(e.random()-.5)*.32,1.33+e.random()*.06,.12+(e.random()-.5)*.3,`#ffffff`,0,1);e.of(`stone`).pillow(.15,.05,.12,.2,1.3,.2,`#c77a24`,0,.9).pillow(.13,.05,.11,-.2,1.3,.2,`#6b8f34`,0,.9).pillow(.12,.04,.1,0,1.3,.33,`#a8341f`,0,.9);for(let[t,n,r]of[[-.75,.28,`#c9662a`],[-.88,-.3,`#d9a02f`],[.78,.28,`#6e2718`],[.88,-.32,`#5f7f35`],[0,-.46,`#b5371f`]]){e.of(`stone`).turned([[0,0],[.09,0],[.18,.07],[.195,.14],[.18,.14],[.16,.075],[0,.03]],t,1.22,n,`#9c4728`,24).turned([[.172,0],[.1,.018],[0,.022]],t,1.325,n,r,20);for(let i=0;i<5;i++)e.pillow(.05,.035,.04,t+(e.random()-.5)*.2,1.345,n+(e.random()-.5)*.2,r,0,.9)}e.of(`gloss`).turned([[0,0],[.1,0],[.13,.12],[.09,.3],[.11,.38],[.1,.38],[.08,.3]],.42,1.22,-.42,`#bcd9de`,24).tube([[.52,1.56,-.42],[.62,1.52,-.42],[.6,1.36,-.42],[.54,1.33,-.42]],.016,`#bcd9de`);for(let[t,n]of[[-.5,.42],[.52,.45]])e.turned([[0,0],[.05,0],[.065,.17],[.058,.17],[.045,.02]],t,1.22,n,`#cfe4e8`,18);e.of();for(let[t,n]of[[-.85,10],[.85,-20]])e.at(t,0,1.5,n,e=>{for(let t=0;t<4;t++)e.at(0,0,0,45+t*90,e=>e.rod([0,0,.34],[0,.74,.2],.03,G,.045).rod([-.19,.26,.22],[.19,.26,.22],.018,G));e.of(`wood`).cylinder(.33,.31,.06,0,.73,0,W,28).of(`fabric`).pillow(.66,.14,.66,0,.83,0,ol,0,.95).of()})}}}},{id:`terrace`,at:[2.66,3.46,-.85],scale:Cm,shell(e){e.of(`fabric`).box(3.4,.02,2.6,-.6,0,.6,`#c97a52`).box(3.1,.024,2.3,-.6,0,.6,J).box(2.9,.028,2.1,-.6,0,.6,ol);for(let t=0;t<7;t++)e.box(2.9,.032,.05,-.6,0,-.3+t*.3,t%2?`#3f938f`:`#e0c890`);for(let t=0;t<38;t++)for(let n of[-2.36,1.16])e.box(.13,.012,.02,n,0,-.67+t*.0686,`#dccba6`);ch(e,sh,1.25);for(let[t,n,r]of[ah,oh])e.of(`wood`).rod([t,0,r],[t,n+.1,r],.06,W).of(`metal`).globe(.085,t,n+.14,r,K);e.of(`metal`).rod([ih[0]-.1,ih[1],ih[2]],ih,.03,q).of(),e.of(`metal`).at(-3.3,0,1.6,30,e=>e.turned([[0,0],[.2,0],[.21,.02],[.19,.36],[.14,.4]],0,0,0,`#5f8f8a`,24).rod([.16,.12,0],[.52,.46,0],.04,`#5f8f8a`,.028).cylinder(.09,.04,.06,.55,.46,0,`#5f8f8a`,16).tube([[-.18,.1,0],[-.36,.22,0],[-.3,.44,0],[-.1,.4,0]],.02,`#5f8f8a`)).of(),e.box(1.5,.32,.4,.9,0,-2.9,W)},alive({part:e,every:t}){[rl,il,rl,il].forEach((n,r)=>{let i=e([.4+r*.35,.3,-2.9],e=>e.bush(.21,0,.15,0,n,50));t(e=>i.rotation.set(.05*Math.sin(e*1.3+r),0,.07*Math.sin(e*1.6+r*1.7)))})},lights(e){lh(e,sh,1.25)},things:{telescope:{at:[2.4,0,.4],turn:-24,eyepiece:[[0,1.42,.92],[0,2.32,-.72]],build(e){for(let t=0;t<3;t++)e.at(0,0,0,60+t*120,e=>e.rod([0,0,.52],[0,1.45,.07],.032,W,.045).of(`metal`).rod([0,.5,0],[0,.52,.35],.012,K).globe(.035,0,.02,.52,q).of());e.of(`metal`).cylinder(.11,.14,.14,0,1.42,0,q,18).tube([[-.13,1.55,0],[-.17,1.75,0],[-.13,1.92,0]],.03,q).tube([[.13,1.55,0],[.17,1.75,0],[.13,1.92,0]],.03,q),e.of(`gloss`).rod([0,1.5,.75],[0,2.32,-.72],.13,`#f3ecdb`,.15,28).of(`metal`).rod([0,2.3,-.68],[0,2.44,-.93],.175,K,.18,28).rod([0,2.436,-.925],[0,2.442,-.935],.15,`#24344a`,.15,28).rod([0,1.53,.7],[0,1.42,.9],.085,K,.075,20).rod([0,1.42,.9],[0,1.36,1],.05,q,.06,18).rod([0,1.86,.1],[0,1.91,.02],.155,K,.155,28),e.rod([.17,1.95,.32],[.17,2.2,-.14],.03,q,.035,14).rod([.16,1.72,.25],[.24,1.72,.25],.035,K,.035,14).of()}},tea:{at:[-.7,.04,.5],build(e){e.of(`wood`).turned([[0,.94],[.84,.94],[.87,.97],[.86,1.01],[0,1.02]],0,0,0,W,40).turned([[.4,0],[.38,.05],[.1,.12],[.07,.3],[.1,.5],[.06,.7],[.12,.9],[.3,.94]],0,0,0,G,24).of(),_l(e,-1.45,0,-.05,K,74),_l(e,1.45,0,-.1,K,-68),e.of(`fabric`).cylinder(.5,.5,.008,0,1.02,0,`#f4ecd8`,36).of(`gloss`),e.turned([[0,0],[.12,0],[.2,.07],[.215,.15],[.17,.25],[.1,.285],[.1,.3],[.03,.33],[0,.33]],0,1.03,-.12,`#f4ecd8`,30).globe(.032,0,1.38,-.12,ol).tube([[.18,1.12,-.12],[.28,1.16,-.12],[.31,1.27,-.12],[.37,1.32,-.12]],.032,`#f4ecd8`).tube([[-.17,1.24,-.12],[-.31,1.27,-.12],[-.31,1.12,-.12],[-.19,1.1,-.12]],.02,`#f4ecd8`);for(let t=0;t<9;t++)e.globe(.022,Math.cos(t*.698)*.208,1.18,-.12+Math.sin(t*.698)*.208,ol);e.of(),Sl(e,-.46,1.025,.14,`#f4ecd8`,ol,1),Sl(e,.46,1.025,.12,`#f4ecd8`,ol,-1),e.of(`gloss`).turned([[0,0],[.12,0],[.21,.03],[.2,.035],[.11,.01]],0,1.03,.42,J,28).of(`stone`);for(let[t,n,r]of[[-.07,.4,0],[.06,.38,0],[.02,.48,0],[0,.42,.028]])e.cylinder(.065,.065,.025,t,1.045+r,n,`#c98f4d`,16);e.of(`metal`).pillow(.05,.012,.07,.28,1.04,.32,Y,0,1).rod([.28,1.04,.32],[.38,1.04,.5],.007,Y).of()}}}}]},mh=`#e79a56`,hh=`#7f3527`,gh=`#f4ead4`,_h=`#ecdcb9`,vh=`#cf8f63`,yh=`#a5563a`,bh=`#9c3b36`,xh=`#c99b69`,Sh=`#85837e`,Ch=`#9c4a3a`,wh=`#7a2238`,Th=`#eef0ea`,Eh=`#8d969b`,eg=`#4f8274`,tg={bevel:.035,plain:.09,colours:{[W]:`wood`,[G]:`wood`,[mh]:`plaster`,[gh]:`plaster`,[_h]:`plaster`,[yh]:`tiles`,[xh]:`stone`,[Sh]:`stone`,[al]:`stone`,[Ch]:`gloss`,[rl]:`leaf`,[il]:`leaf`,[Y]:`metal`,[Eh]:`metal`}},ng={classroom:-7.9,hall:-2.7,workshop:2.5,computers:7.7},rg=-7.3,ig=-4.7,ag=.35,og=.64,sg=4.5,cg={z:-8.13,w:1.09,h:2.15};function lg(e,t,n,r,i=0){e.at(t,.1,n,t*37,e=>{e.of(`wood`).tube([[0,0,0],[.06,+r,.04],[-.05,2.1*r,0],[.08,3.3*r,0]],.3*r,G,16);for(let[t,n,i]of[[1.35,3.1,.5],[-1.4,3,.35],[.3,3.2,-1.3],[-.3,3.05,1.3]])e.tube([[0,1.5*r,0],[t*.45*r,2.3*r,i*.45*r],[t*r,n*r,i*r]],.13*r,G);for(let t=0;t<6;t++)e.tube([[0,.55*r,0],[Math.cos(t*1.05)*.38*r,.14,Math.sin(t*1.05)*.38*r],[Math.cos(t*1.05)*.8*r,-.02,Math.sin(t*1.05)*.8*r]],.1*r,G);for(let t=0;t<i;t++){let[n,i]=[t*2.4,(.45+t%5*.1)*r];e.tube([[Math.cos(n)*i,2.9*r,Math.sin(n)*i],[Math.cos(n)*i*1.05,1.6*r,Math.sin(n)*i*1.05],[Math.cos(n)*i,t%3?.8*r:0,Math.sin(n)*i]],.022+t%3*.012,`#7a5a3e`,8)}e.of();for(let[t,n,i,a,o]of[[0,4,0,1.45,rl],[1.5,3.5,.5,1.1,il],[-1.5,3.45,.4,1.15,rl],[.3,3.55,-1.4,1.1,rl],[-.3,3.4,1.4,1.05,il],[.8,4.4,-.6,.9,il]])e.bush(a*r,t*r,n*r,i*r,o,230,void 0,.78)})}function ug(e,t,n,r,i,a=.045){let o=[];for(let e=0;e<=14;e++)o.push([Math.cos(e/14*Math.PI)*r,i+Math.sin(e/14*Math.PI)*r]);for(let e=0;e<=14;e++)o.push([-Math.cos(e/14*Math.PI)*r,-i-Math.sin(e/14*Math.PI)*r]);o.forEach(([r,i],s)=>{let[c,l]=o[(s+1)%o.length],u=Math.hypot(c-r,l-i);e.at(t+(r+c)/2,.15,n+(i+l)/2,V.radToDeg(Math.atan2(c-r,l-i)),e=>e.of(`paint`).box(a,.012,u+.03,0,0,0,gh))})}function dg(e){e.box(21.2,ag,5.5,-.1,0,-7.35,al).box(21,2.9,.16,-.1,ag,-9.95,mh);for(let t of[-10.55,10.35])e.box(.16,2.9,5.2,t,ag,rg,mh).box(.18,.5,5.22,t,ag,rg,hh);let[t,n]=[cg.z+cg.w/2,cg.z-cg.w/2];for(let r of[-5.3,-.1,5.1]){e.box(.07,2.9,n+9.9,r,ag,(n-9.9)/2,gh).box(.07,2.9,ig-t,r,ag,(ig+t)/2,gh).box(.07,2.9-cg.h,cg.w,r,ag+cg.h,cg.z,gh),e.box(.4,.1,cg.w+.2,r,ag+cg.h-.02,cg.z,W).box(.34,.03,cg.w,r,ag,cg.z,G);for(let i of[t+.04,n-.04])e.box(.38,cg.h-.02,.09,r,ag,i,W)}e.box(21,.1,5.3,-.1,3.25,-7.32,gh);let r=(t,n,r,i,a,o)=>{e.roof(t,i,6.1,n,r,rg,a).of(`paint`).box(t,.16,.06,n,r-.1,-4.279999999999999,gh).box(t,.16,.06,n,r-.1,-10.32,gh);for(let a=0;a<Math.round(t/.42);a++)e.of(`stone`).rod([n-t/2+a*.42,r+i-.02,rg],[n-t/2+.38+a*.42,r+i,rg],.11,o,.125,12);e.of()};r(16.1,-2.95,3.34,1.45,yh,`#8f4830`),r(6,7.75,3.62,1.6,bh,`#8a322e`),e.box(5.5,.4,5.3,7.7,3.3,rg,mh);for(let t of[-10.65,10.45])for(let n of[-8.6,-6.4])e.window(1,1.2,t,1.35,n,`side`).of(`paint`).box(.2,.07,1.2,t,1.24,n,gh).box(.2,.07,1.2,t,2.56,n,gh).of();for(let t=0;t<8;t++)e.window(1.1,1,-9.2+t*2.6,1.5,-10.05)}function fg(e){let[t,n,r]=[8.75,3.5,11.6];e.box(3.7,.3,r+.3,t,0,n,al).box(3.3,7.1,r,t,.3,n,_h).box(3.32,.5,r+.02,t,.3,n,hh);for(let[i,a]of[.3,2.65,5].entries()){for(let i of[-1,1])e.at(t+i*1.95,a+2.2,n,i*90,e=>{e.of(`paint`).tilted(r+.2,.07,.85,0,0,0,.42,vh);for(let t=0;t<9;t++)e.of(`plaster`).box(.1,.36,.5,-r/2+.1+t*((r-.2)/8),-.24,-.15,_h);e.of()});e.box(3.44,.12,r+.1,t,a+2.26,n,gh);for(let i=0;i<8;i++){let o=n-r/2+.75+i*1.44;for(let n of[-1,1]){e.window(1.16,1,t+n*1.64,a+.92,o,`side`).of(`paint`).box(.1,.06,1.28,t+n*1.7,a+.86,o,gh);for(let r of[-.29,0,.29])e.box(.05,1,.035,t+n*1.72,a+.92,o+r,`#5b4a40`);e.box(.05,.035,1.16,t+n*1.72,a+1.55,o,`#5b4a40`).of()}}e.box(1.1,1.5,.05,t,a+.6,n+r/2+.005,`#4a3a34`);for(let o=0;o<5;o++)for(let s=0;s<6;s++)e.of(`plaster`).box(.13,.16,.08,t-.44+o*.22,a+.66+s*.24,n+r/2+.03,i%2?vh:gh).of()}e.at(t,7.45,n,90,e=>e.of(`metal`).roof(r+.9,.95,4.6,0,0,0,`#c8b89a`).of())}function pg(e){e.box(3.1,.25,6.5,-9.05,0,1.2,al).box(2.8,3,6.2,-9.05,.25,1.2,`#8fc0c4`).box(2.82,.45,6.22,-9.05,.25,1.2,`#4f7f8c`),e.at(-9.05,3.25,1.2,90,e=>{e.of(`metal`).roof(6.8,.85,3.6,0,0,0,`#9aa3a6`);for(let t=0;t<23;t++)for(let n of[-1,1])e.tilted(.04,.03,1.98,-3.3+t*.3,.44,n*.9,n*.44,`#b4bcbe`);e.of()});for(let t=0;t<4;t++){let n=-1.1+t*1.5;e.window(.85,1.1,-7.63,1.3,n,`side`).of(`paint`).box(.08,.07,1.05,-7.58,1.22,n,gh).box(.05,1.1,.04,-7.55,1.3,n,gh).of()}e.box(2.2,2.5,.14,-9.2,.25,4.42,`#d98aa6`);for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.of(`paint`).box(.2,.2,.05,-9.95+t*.5,.75+n*.5,4.49,`#7f4a60`).of();let[t,n]=[-6.45,1.2];e.of(`stone`).box(1.95,.035,5.2,t,.12,n,`#74807d`).of(`paint`);for(let r of[-1,1])e.box(.05,.01,4.9,t+r*.88,.156,n,gh).box(1.8,.01,.05,t,.156,n+r*2.45,gh).box(.62,.012,.9,t,.154,n+r*2,`#b4553c`);e.box(1.76,.01,.05,t,.156,n,gh).of();for(let r of[-1,1])e.at(t,.12,n+r*2.6,r>0?180:0,e=>{e.of(`metal`).rod([0,0,-.1],[0,1.75,-.1],.045,Eh).rod([0,1.7,-.1],[0,1.85,.25],.03,Eh).of(`paint`).box(.95,.6,.04,0,1.68,.28,gh).box(.32,.03,.015,0,1.95,.305,cl).box(.32,.03,.015,0,1.78,.305,cl),e.of(`metal`).tube(Array.from({length:13},(e,t)=>[Math.cos(t*.5236)*.15,1.78,.46+Math.sin(t*.5236)*.15]),.013,`#e0702c`,28);for(let t=0;t<8;t++)e.of(`fabric`).rod([Math.cos(t*.785)*.145,1.77,.46+Math.sin(t*.785)*.145],[Math.cos(t*.785+.3)*.09,1.52,.46+Math.sin(t*.785+.3)*.09],.006,J,.006,4);e.of()})}function mg(e){e.at(-6.5,.1,6.3,48,e=>{e.box(2.6,.3,.4,0,0,0,hh).of(`wood`).box(2.4,1.6,.1,0,.42,0,q).box(2.56,.1,.16,0,1.98,0,W).box(2.56,.1,.16,0,.34,0,W);for(let t of[-1.24,1.24])e.box(.1,2.05,.16,t,0,0,W);e.of(`paint`);for(let[t,n]of[.62,.78,.6].entries()){e.box(n,.09,.02,-1.06+n/2,1.56-t*.42,.055,gh);for(let n=0;n<3;n++)(n||t!==1)&&e.box(.24,.32,.03,.2+n*.32,1.44-t*.42,.055,`#e9e2d0`).box(.05,.2,.012,.2+n*.32+(n-1)*.03,1.5-t*.42,.074,q)}e.of()})}function hg(e){e.at(1.9,.1,-2.75,0,e=>{for(let[t,n]of[`#f2f4f3`,`#5fb7d4`].entries())e.of(`plaster`).box(2.5,.2-t*.12,.16+t*.05,0,t*.2,.85,n).box(.16+t*.05,.2-t*.12,1.3,-1.2,t*.2,.2,n).box(.16+t*.05,.2-t*.12,1.3,1.2,t*.2,.2,n);e.of(`stone`);for(let t=0;t<26;t++){let n=t/25*Math.PI;e.pillow(.44+e.random()*.2,.36,.55,Math.cos(n)*.52,.2+Math.sin(n)*1.35,-.2+e.random()*.14,t%2?`#4a4744`:`#5a5651`,0,.75)}e.box(.9,1.2,.16,0,.1,-.4,`#35322f`).pillow(.6,.4,.5,0,.18,-.1,`#5a5651`,0,.75),e.of(`plaster`).turned([[0,0],[.13,0],[.1,.25],[.075,.42],[.09,.52],[.03,.6]],0,.36,-.06,`#f7f6f0`,18).globe(.055,0,1,-.06,`#e9c9a6`).turned([[.13,0],[.105,.3],[.085,.55],[.07,.66],[0,.71]],0,.38,-.09,`#6fb6dc`,18).of();for(let[t,n]of[[-.85,ll],[.85,K],[-.45,`#f0e3c4`],[.45,ll]])e.bush(.2,t,.16,.45,rl,60,n);e.of(`leaf`).fronds(9,.95,.09,-.85,.1,-.25,rl).fronds(9,.95,.09,.85,.1,-.25,il).of()})}var gg=[[-.95,`#2f5f9a`,J,4.3],[0,wh,K,5],[.95,`#2f7a4c`,J,4.3]],_g=[-2.7,.1,.75];function vg(e){e.at(..._g,0,e=>{e.of(`paint`).box(2.9,.16,1.1,0,0,0,`#a82f2a`).box(2.5,.2,.8,0,.16,0,`#c43a33`).box(1.1,.5,.5,0,.36,0,`#c43a33`).box(1.16,.06,.56,0,.86,0,gh);for(let[t,,,n]of gg)e.of(`metal`).rod([t,.3,0],[t,n,0],.04,`#dfe3e4`,.028,12).globe(.07,t,n+.04,0,K).rod([t+.05,.7,.03],[t+.03,n-.05,.03],.006,J,.006,4);e.of()})}function yg(e){let t=10.6;for(let[n,r]of[[14.6,-3.35],[3.2,8.95]]){e.of(`stone`).box(n,1.05,.3,r,0,t,`#8f8a80`);for(let t=0;t<n*13;t++)e.pillow(.3+e.random()*.16,.2+e.random()*.1,.1,r-n/2+.2+e.random()*(n-.4),.14+e.random()*.78,10.74,[`#6f6b64`,`#a49c8d`,`#857a69`,`#5f5d59`][t%4],0,.7);e.of(`tiles`).tilted(n+.1,.05,.34,r,1.12,10.73,.4,yh).tilted(n+.1,.05,.34,r,1.12,10.469999999999999,-.4,yh).of()}for(let t of[-10.75,10.75])e.box(.2,.95,21.3,t,0,0,gh).box(.28,.08,21.3,t,.95,0,hh);e.box(21.5,.95,.2,0,0,-10.75,gh).box(21.5,.08,.28,0,.95,-10.75,hh);for(let n of[4.1,6.95]){e.of(`stone`).box(.6,1.95,.6,n,0,t,`#8f8a80`).box(.74,.12,.74,n,1.95,t,al);for(let t=0;t<16;t++)e.pillow(.26,.2,.08,n-.17+t%2*.34,.2+Math.floor(t/2)*.225,10.91,[`#6f6b64`,`#a49c8d`,`#857a69`][t%3],0,.7);e.of(`metal`).rod([n,2.05,t],[n,3.05,t],.04,q).of()}let n=e=>Array.from({length:9},(n,r)=>[4.1+r*.356,e+Math.sin(r/8*Math.PI)*.34,t]);e.of(`metal`).tube(n(3),.035,q,30).tube(n(2.4),.03,q,30).of(`paint`);for(let t=1;t<60;t++)e.box(.052,.46,.05,4.1+t/60*2.85,2.46+Math.sin(t/60*Math.PI)*.34,10.61,wh);e.of(`metal`).tube(n(2.94).map(([e,t])=>[e,t,10.65]),.014,K,30).tube(n(2.5).map(([e,t])=>[e,t,10.65]),.014,K,30);for(let[t,n]of[[4.42,80],[6.63,100]])e.at(t,.14,10.5,n,e=>{e.of(`metal`).box(1.1,.05,.05,.55,.06,0,sl).box(1.1,.05,.05,.55,.8,0,sl).box(1.1,.7,.025,.55,.08,0,`#35506e`).box(.05,1.5,.05,.02,0,0,sl).box(.05,1.72,.05,1.08,0,0,sl);for(let t=1;t<8;t++)e.rod([.02+t*.133,.8,0],[.02+t*.133,1.45+t*.03,0],.014,sl).globe(.026,.02+t*.133,1.47+t*.03,0,K);e.of()})}function bg(e,t){let[n,r]={classroom:[-10.7,-5.3],hall:[-5.3,-.1],workshop:[-.1,5.1],computers:[5.1,10.5]}[t],[i,a]=[r-n+.06,(n+r)/2],o=ng.hall;e.box(i,.3,1.5,a,0,.75,al).of(`gloss`).box(i,.04,1.42,a,.3,.74,Ch).of();let s=(t,n)=>e.box(n-t+.08,2.9,.16,(t+n)/2,ag,0,mh).box(n-t+.08,.6,.18,(t+n)/2,ag,.01,hh).box(n-t,2.8,.03,(t+n)/2,ag,-.1,gh);if(t===`hall`){let t=1.5;s(n,o-t/2),s(o+t/2,r),e.box(t,.54,.16,o,2.71,0,mh).box(1.76,.12,.26,o,2.69,0,W);for(let t of[-1,1])e.box(.12,2.36,.26,o+t*.8,ag,0,W);wg(e,o)}else{s(n,r);for(let n of[-1.25,1.25]){let r=ng[t]+n;e.window(1.3,1.15,r,1.35,.06).box(1.5,.08,.22,r,1.26,.1,gh).box(1.5,.08,.16,r,2.5,.1,gh).box(1.4,1.2,.03,r,1.32,-.13,`#a9c4d4`);for(let t=0;t<7;t++)e.of(`metal`).rod([r-.57+t*.19,1.35,.15],[r-.57+t*.19,2.5,.15],.012,q);for(let t of[-1,1]){e.of(`paint`).box(.36,1.2,.05,r+t*.86,1.32,.11,`#3f7f78`);for(let n=0;n<9;n++)e.tilted(.3,.012,.06,r+t*.86,1.4+n*.13,.15,.7,`#4f938b`)}e.of()}for(let[n,r]of[[-1.2,ll],[1.45,t===`workshop`?K:`#f0e3c4`]])ml(e,ng[t]+n,.33,1.02,.5,r)}for(let t=0;t<9;t++){let i=-10.4+t*2.6;i<n||i>=r||Math.abs(i-o)<1.2||e.box(.24,2.3,.24,i,.3,1.4,mh).box(.3,.5,.3,i,.3,1.4,hh).box(.32,.1,.32,i,2.5,1.4,gh)}for(let[i,a]of t===`hall`?[[n,o-1.75],[o+1.75,r]]:t===`workshop`?[[n,1.45],[3.2,r]]:[[n,r]])e.box(a-i,.42,.13,(i+a)/2,.3,1.4,mh).of(`gloss`).box(a-i,.06,.24,(i+a)/2,.72,1.4,Ch).of();e.box(i,.14,.14,a,2.6,1.4,G).tilted(i,.09,2.1,a,2.93,.86,.29,yh);for(let t=0;t<7;t++)e.tilted(.06,.08,1.95,n+.38+t*.74,2.85,.82,.29,G);t===`classroom`&&e.of(`wood`).box(1.5,.06,.34,a,.72,.36,W).box(.07,.4,.3,a-.62,.33,.36,G).box(.07,.4,.3,a+.62,.33,.36,G).of()}var xg=[...[`hall`,`classroom`,`workshop`,`computers`].map(e=>({at:[0,0,ig],room:e,build:t=>bg(t,e)})),...[-1,1].map(e=>({at:[ng.hall+e*1.5/2,ag,.03],swing:e<0?100:-100,door:{on:0},build(t){t.box(.74,2.32,.07,-e*.375,0,0,`#7a4326`);for(let[n,r]of[[.12,.6],[.84,.5]])t.box(.54,r,.1,-e*.375,n,0,`#8d5230`).box(.42,r-.12,.125,-e*.375,n+.06,0,`#9a5d38`);t.window(.44,.7,-e*.375,1.46,0).box(.04,.7,.13,-e*.375,1.46,0,`#7a4326`).box(.46,.04,.13,-e*.375,1.79,0,`#7a4326`),t.of(`metal`).rod([-e*.66,.95,.09],[-e*.66,1.3,.09],.02,K).rod([-e*.66,.95,-.09],[-e*.66,1.3,-.09],.02,K).of()}})),{at:[0,0,0],build:function(e){fg(e),pg(e),lg(e,3.45,2.2,.98,16),lg(e,3.5,5.6,.9),lg(e,3.4,8.6,.82,8),lg(e,-9.2,-3.1,.62);for(let t of[2.2,8.6])e.of(`stone`).cylinder(.72,.76,.32,3.45,.12,t,al,24).of(`gloss`).cylinder(.78,.78,.07,3.45,.42,t,Ch,24).of();mg(e),hg(e),vg(e),e.box(3.9,1.7,1.9,-8.5,.1,9.2,mh).box(3.92,.3,1.92,-8.5,.1,9.2,hh).roof(4.5,.75,2.7,-8.5,1.8,9.2,yh),e.of(`wood`).box(1.5,.09,.4,-9,.95,8.1,W).of(`paint`).box(1.4,.62,.06,-9,1.04,8.24,`#3d2a22`).box(.62,1.35,.06,-7.35,.1,8.23,ol).of();for(let[t,n]of[[-9.4,K],[-9.1,cl],[-8.8,rl]])e.of(`gloss`).turned([[0,0],[.07,0],[.075,.13],[.04,.17]],t,1.04,8.06,n,14).of()}}],Sg=`CHRIST KING COLLEGE`,Cg=[{text:Sg,at:[5.525,2.86,10.66],size:[2.6,.62],colour:`#f7ecc9`,arch:.3},{text:Sg,at:[ng.hall,3.19,2.972],size:[2.02,.22],colour:`#f7ecc9`,on:0}];function wg(e,t){e.at(t,0,0,0,e=>{e.box(3.7,.32,1.5,0,0,2.1,al).of(`gloss`).box(3.6,.04,2.8,0,.32,1.45,Ch);for(let t=0;t<3;t++)e.box(3.2+t*.3,.12,.34,0,.22-t*.1,3+t*.3,t%2?`#a33a30`:`#8c3028`);e.of();for(let t of[-1.6,-.86,.86,1.6])for(let n of[1.6,2.6])e.box(.22,2.35,.22,t,.34,n,`#f8f3e6`).box(.3,.2,.3,t,.34,n,hh).box(.3,.1,.3,t,2.6,n,gh);e.box(3.7,.26,.24,0,2.7,2.6,`#f8f3e6`).box(.24,.26,2.5,-1.73,2.7,1.4,`#f8f3e6`).box(.24,.26,2.5,1.73,2.7,1.4,`#f8f3e6`);for(let t of[-1,1]){for(let n=0;n<4;n++)e.box(.03,.75,.04,t*(.98+n*.17),.36,2.6,`#f8f3e6`);e.box(.56,.06,.08,t*1.23,1.1,2.6,Ch)}e.at(0,2.94,1.32,90,e=>e.roof(3.1,1.15,4.3,0,0,0,yh)),e.at(0,2.95,2.8,90,e=>e.of(`paint`).roof(.2,1.12,4.16,0,0,0,`#f8f3e6`).of());for(let t of[-1,1])e.of(`paint`).rod([t*2.12,2.98,2.92],[0,4.13,2.92],.055,`#f8f3e6`,.055,4).of();e.box(2.3,.34,.08,0,3.02,2.9,`#f8f3e6`).box(2.1,.24,.03,0,3.07,2.95,wh).of(`metal`).cylinder(.17,.17,.05,0,3.55,2.9,K,24).of(),e.of(`metal`).rod([0,2.95,1.6],[0,2.6,1.6],.012,q).turned([[.02,.16],[.13,.02],[.12,0],[.02,.14]],0,2.42,1.6,q,18).of(),e.window(.09,.09,0,2.38,1.6);for(let t of[-1,1])ml(e,t*2.15,.1,3.1,.62,t>0?ll:K)})}var Tg=1.85,Eg=(e,t,n)=>({rooms:[n[0],t[0]],names:[t[1],n[1]],gap:{at:[e,1.4,cg.z],size:[.6,2.1,cg.w]},path:[[e+1.4,Tg,-7.6,80,-75],[e,Tg,cg.z,90,-90],[e-1.4,Tg,-7.6,75,-80]]}),e_=[Eg(-5.3,[`classroom`,`To my classroom`],[`hall`,`To the entrance`]),Eg(-.1,[`hall`,`To the entrance`],[`workshop`,`To the workshop`]),Eg(5.1,[`workshop`,`To the workshop`],[`computers`,`To the computer room`])];function t_(e,t,n,r,i){e.of(`plaster`).box(8,sg,.1,0,0,-4,t).of(`paint`).box(7.9,1.45,.02,0,.06,-3.94,n).box(7.9,.06,.05,0,1.5,-3.93,r).box(7.9,.2,.05,0,0,-3.92,r).box(7.9,.1,.1,0,4.4,-3.92,r);for(let[a,o]of[[`left`,-1],[`right`,1]]){let s=i.includes(a)?[[1.85,-3.075],[4.45,1.775]]:[[8,0]];for(let[i,a]of s)e.of(`plaster`).box(.1,sg,i,o*3.98,0,a,t).of(`paint`).box(.02,1.45,i-.1,o*3.92,.06,a,n).box(.05,.06,i-.1,o*3.91,1.5,a,r).box(.05,.2,i-.1,o*3.9,0,a,r);i.includes(a)&&e.of(`plaster`).box(.1,1.1400000000000001,1.7,o*3.98,3.36,-1.3,t),e.of(`paint`).box(.1,.1,7.9,o*3.9,4.4,0,r)}e.of(`gloss`).box(.16,.22,.03,3.4,2.1,-3.93,`#fbf8ef`).box(.05,.09,.03,3.4,2.16,-3.91,`#e6dfce`).of()}var n_=(e,t,n,r=8)=>{let i=8/r;for(let a=0;a<r;a++)for(let o=0;o<r;o++)e.of(`gloss`).box(i-.015,.06,i-.015,-4+i*(a+.5),0,-4+i*(o+.5),(a+o)%2?t:n);e.of(`stone`).box(8,.045,8,0,0,0,`#a89a82`).of()};function r_(e,t,n=1.9,r=1.4,i=1.45){e.window(r,i,t,n,-3.95).of(`paint`).box(r+.2,.08,.2,t,n-.08,-3.86,gh).box(r+.2,.09,.12,t,n+i,-3.89,gh);for(let a of[-1,1])e.box(.09,i,.12,t+a*(r/2+.04),n,-3.89,gh);for(let a=1;a<6;a++)e.of(`metal`).rod([t-r/2+r*a/6,n,-3.87],[t-r/2+r*a/6,n+i,-3.87],.014,q);e.of(`metal`).rod([t-r/2,n+i/2,-3.87],[t+r/2,n+i/2,-3.87],.012,q).of()}function i_({part:e,every:t},n=0,r=.4){e([n,0,r],e=>e.of(`metal`).rod([0,4.05,0],[0,4.5,0],.025,gh).turned([[0,0],[.16,.02],[.19,.09],[.14,.17],[0,.18]],0,3.94,0,gh,24).of());let i=e([n,4,r],e=>{for(let t=0;t<3;t++)e.at(0,0,0,t*120,e=>e.of(`metal`).box(.36,.015,.07,.3,0,0,Eh).of(`paint`).box(1.05,.014,.2,.92,.004,0,gh));e.of()});t(e=>i.rotation.y=-e*3.4)}var a_=(e,t,n)=>{e.of(`wood`).rod([t,n,-3.95],[t,n,-3.86],.36,G,.36,32).of(`paint`).rod([t,n,-3.86],[t,n,-3.85],.31,J,.31,32);for(let r=0;r<12;r++)e.box(.022,.05,.01,t+Math.sin(r*.5236)*.265,n-.025+Math.cos(r*.5236)*.265,-3.845,q);e.of(`metal`).rod([t,n,-3.84],[t-.13,n+.09,-3.84],.013,q).rod([t,n,-3.835],[t+.18,n+.12,-3.835],.009,q).of()},o_=(e,t,n,r=0)=>e.at(t,.06,n,r,e=>{e.of(`wood`).tilted(1.7,.055,.72,0,1.08,0,.12,W).box(1.7,.05,.16,0,1.105,-.42,W).box(1.55,.04,.5,0,.78,-.05,G).box(1.55,.3,.03,0,.72,-.44,G);for(let t of[-1,1])e.box(.06,1.06,.08,t*.76,0,-.4,G).box(.06,.98,.08,t*.76,0,.28,G).box(.06,.07,1.4,t*.76,.1,.25,G).box(.06,.62,.08,t*.76,0,.9,G);e.box(1.7,.05,.36,0,.62,.86,W);for(let t of[-1,1])e.of(`gloss`).cylinder(.045,.045,.012,t*.5,1.152,-.42,q,14).of(`wood`);e.of()}),s_=(e,t,n,r,i,a,o,s)=>e.at(t,n,r,o,e=>e.of(`paint`).box(i,.012,a,0,0,0,s).box(i-.02,.04,a-.02,.005,.012,0,J).box(i,.012,a,0,.05,0,s).of()),c_=(e,t,n,r)=>{e.of(`metal`).rod([0,0,-.05],[0,0,.05],t,r,t,40).rod([0,0,-.07],[0,0,.09],t*.24,K,t*.24,20);for(let i=0;i<n;i++){let a=i/n*Math.PI*2;e.rod([Math.cos(a)*t*.98,Math.sin(a)*t*.98,0],[Math.cos(a)*(t+.085),Math.sin(a)*(t+.085),0],.05,r,.034,4)}for(let n=0;n<5;n++)e.rod([Math.cos(n*1.2566)*t*.6,Math.sin(n*1.2566)*t*.6,.045],[Math.cos(n*1.2566)*t*.6,Math.sin(n*1.2566)*t*.6,.056],t*.17,q,t*.17,16);e.of()},l_=(e,t,n,r=0)=>e.at(t,1.18,n,r,e=>{e.of(`gloss`).box(.86,.54,.05,0,.2,-.12,`#22262c`).box(.78,.46,.012,0,.245,-.09,`#101722`).of(`metal`).box(.08,.22,.05,0,0,-.16,`#3b4149`).box(.34,.02,.2,0,0,-.14,`#3b4149`),e.of(`paint`).box(.62,.025,.2,-.02,0,.2,`#2f343b`);for(let t=0;t<4;t++)for(let n=0;n<11;n++)e.box(.04,.012,.03,-.29+n*.054,.025,.13+t*.043,`#59616b`);e.of(`gloss`).pillow(.07,.04,.12,.42,.02,.2,`#2f343b`,0,.9).of()}),u_=(e,t,n,r)=>{e.of(`metal`);for(let r=0;r<4;r++)e.at(t,.06,n,45+r*90,e=>e.rod([0,0,.27],[0,.66,.18],.022,Eh));e.of(`fabric`).cylinder(.25,.25,.07,t,.7,n,r,26).of()},d_=(e={})=>new c({vertexColors:!0,...e}),f_=e=>(e.children.forEach(e=>e.castShadow=e.receiveShadow=!1),e),p_=e=>({id:e,at:[ng[e],ag,rg],scale:og}),m_={wall:`#ffffff`,finish:tg,ways:e_,entry:{gate:{at:[6.6,3.4,18.4],look:[5.3,1.9,6],over:[-22,26]},in:[[5.45,2.1,12.4,4],[5.45,2,6.5,4],[5.3,1.95,1.6,12],[4.1,1.9,-.55,50],[1.6,1.9,-1,66],[-.9,2,-.95,42],[-2.5,2.1,-2.1,6],[-2.7,1.95,-4.3,0],[-2.7,Tg,-5.7,0]],out:[[-2.4,Tg,-6.4,100],[-2.7,Tg,-5.6,178],[-2.7,2,-3.4,180],[-2.4,2.1,-1.1,205],[-.2,2.5,1.6,215],[-1.6,5,9,330]],front:-4.95,door:[-2.7,2.6,-1.7],view:{target:[1.1,.6,.4],size:[25.5,18],from:[-.36,.62,1],room:[4.2,2.6]}},yard:{flags:{at:[_g[0],2.4,_g[2]],size:[3.4,5.2,1.2],alive:function({part:e,every:t,sound:n}){let r=gg.map(([t,n,r,i])=>{let a=Array.from({length:7},(t,i)=>e([0,0,0],e=>e.of(`fabric`).box(.17,.66,.012,.08,0,0,n).box(.17,.07,.016,.08,0,0,r).box(.17,.07,.016,.08,.59,0,r).box(i===6?.06:.001,.66,.016,.135,0,0,r).of()));return{x:t,high:i-.78,pieces:a,up:1}}),i=e=>r.forEach((t,n)=>{let[r,i]=[t.x+.04,0];t.pieces.forEach((a,o)=>{let s=Math.sin(e*2.6-o*.85+n*1.3)*(.12+o*.075);a.position.set(r,-1.4+(t.high-.9)*t.up-o*.012,i),a.rotation.y=s,r+=Math.cos(s)*.158,i-=Math.sin(s)*.158})});return i(.6),t(i),{press(){return n.ping(),e=>(r.forEach((t,n)=>t.up=e===1/0?1:1-V.smoothstep(e,0,1.4)+V.smoothstep(e,1.8+n*.5,4.6+n*.5)),e<5.8)},say:()=>`Raise them again`}}}},rooms:[{...p_(`hall`),shell(e){t_(e,`#f6e7c8`,`#d98d57`,wh,[`left`,`right`]),n_(e,`#eadfc8`,`#8c3a3c`),e.of(`wood`).box(2.7,.75,.62,-1.55,.06,-3.58,W).box(2.8,.07,.7,-1.55,.81,-3.56,G).box(2.7,2,.05,-1.55,.88,-3.88,`#7f2c3c`).box(2.8,.09,.7,-1.55,2.88,-3.56,G);for(let t of[-2.87,-1.55,-.23])e.box(.07,2,.07,t,.88,-3.28,W);for(let t of[-2.2,-.9])for(let n of[.18])e.box(1.18,.5,.03,t,n,-3.26,`#a8703f`).of(`metal`).globe(.03,t+.45,.45,-3.22,K).of(`wood`);e.box(2.62,.05,.5,-1.55,1.86,-3.6,W);for(let[t,n]of[-2.6,-2.05,-1.55,-1,-.5].entries())for(let r of[.88,1.91]){let i=.62+(t*7+(r>1?3:0))%4*.13,a=(t+ +(r>1))%3?K:Y;e.of(`wood`).cylinder(.13*i,.16*i,.13*i,n,r,-3.6,q,20).of(`metal`).turned([[.1,0],[.05,.05],[.028,.2],[.06,.28],[.15,.42],[.2,.72],[.19,.72],[.13,.42],[0,.32]].map(([e,t])=>[e*i,t*i]),n,r+.13*i,-3.6,a,26);for(let t of[-1,1])e.tube([[n+t*.17*i,r+.76*i,-3.6],[n+t*.31*i,r+.72*i,-3.6],[n+t*.27*i,r+.56*i,-3.6],[n+t*.13*i,r+.52*i,-3.6]],.016*i,a)}e.of(),a_(e,.45,3.4),e.of(`wood`).box(.5,.07,2.4,-3.45,.72,2,W);for(let t of[1,3])e.box(.44,.68,.08,-3.45,.06,t,G);e.box(.06,.12,2.4,-3.72,1.15,2,W).of(),ml(e,3.4,.06,2.9,1.05),e.of(`fabric`).box(1.9,.03,.8,0,.06,2.7,`#6b4630`).box(1.7,.036,.6,0,.06,2.7,`#a8855a`).of();for(let t=0;t<3;t++){e.of(`wood`).box(.86,.62,.05,-2.6+t*1.02,3.12,-3.92,G).of(`paint`).box(.74,.5,.02,-2.6+t*1.02,3.18,-3.89,`#dcd3bd`).box(.66,.2,.01,-2.6+t*1.02,3.42,-3.875,`#a9c4cc`).box(.66,.12,.01,-2.6+t*1.02,3.2,-3.875,`#9a8a62`);for(let n=0;n<7;n++)e.box(.055,.13,.01,-2.86+t*1.02+n*.087,3.2800000000000002,-3.87,gh).globe(.022,-2.86+t*1.02+n*.087,3.44,-3.87,`#8a5b3e`);e.of()}},alive:e=>i_(e),things:{notices:{at:[2.15,1.6,-3.9],build(e){e.of(`wood`).box(2.2,1.5,.06,0,0,0,G).of(`fabric`).box(2.04,1.34,.03,0,.08,.03,`#3f6b52`).of(`paint`),[[-.72,.72,.46,.58,J,-2],[-.14,.62,.5,.66,`#f2dd9a`,1],[.46,.76,.42,.5,`#cfe3ea`,2],[.82,.24,.32,.42,J,-3],[-.62,.18,.56,.38,`#f0c3c9`,2],[.24,.16,.62,.4,J,-1]].forEach(([t,n,r,i,a,o],s)=>{e.box(r,i,.008,t,n,.066+s*.001,a).of(`gloss`).globe(.03,t+o*.01,n+i-.05,.085,[cl,ol,K][s%3]).of(`paint`).box(r*.7,.03,.004,t,n+i-.15,.074+s*.001,wh);for(let a=0;a<Math.floor((i-.2)/.06);a++)e.box(r*(a%3==2?.5:.78),.012,.004,t-(a%3==2?r*.14:0),n+i-.22-a*.055,.074+s*.001,`#8a877e`)}),e.of()}},bell:{at:[2.95,.06,.55],build(e){for(let t of[-.55,.55])e.of(`wood`).box(.13,2.5,.13,t,0,0,G).box(.16,.12,.9,t,0,0,G).tilted(.08,.75,.08,t,.36,.24,-.62,W).tilted(.08,.75,.08,t,.36,-.24,.62,W);e.box(1.4,.15,.17,0,2.5,0,W).of(`metal`).box(.18,.1,.22,0,2.42,0,q).of()},swing:{at:[0,2.44,0],build(e){e.cylinder(.035,.035,.22,0,-.22,0,q,12).turned([[.44,0],[.46,.03],[.36,.16],[.29,.4],[.27,.55],[.17,.66],[0,.69]],0,-.88,0,`#c08a2e`,36).turned([[.375,0],[.38,.02],[.35,.05]],0,-.72,0,`#e3b04a`,36).globe(.09,0,-.9,0,q).rod([0,-.9,0],[.02,-1.55,.02],.016,`#e9dcc0`).globe(.045,.02,-1.56,.02,cl)}}},bat:{at:[-3.45,.06,.1],turn:70,look:40,build(e){e.at(0,0,0,0,e=>{e.of(`wood`).tilted(.3,1.12,.09,0,.6,0,-.17,`#e0c48f`).tilted(.05,1.05,.05,0,.62,-.055,-.17,`#d2b27a`).of(`fabric`).rod([0,1.13,-.09],[0,1.68,-.185],.036,`#2f5f9a`,.034,14);for(let t=0;t<9;t++)e.rod([0,1.18+t*.055,-.098-t*.0095],[0,1.195+t*.055,-.1-t*.0095],.041,`#264d7d`,.041,14);e.of(`paint`).tilted(.2,.26,.004,0,.82,.015,-.17,cl);for(let t of[.36,.5,.64])e.of(`wood`).rod([t,0,-.1],[t,1.42,-.16],.03,`#d9b67c`,.026,14);e.rod([.36,1.44,-.16],[.49,1.44,-.16],.018,W).rod([.51,1.44,-.16],[.64,1.44,-.16],.018,W),e.of(`gloss`).globe(.1,-.32,.1,.22,`#a32a26`).of(`fabric`).tube(Array.from({length:13},(e,t)=>[-.32+Math.cos(t*.5236)*.101,.1+Math.sin(t*.5236)*.101,.22]),.006,J,30).of()})}}}},{...p_(`classroom`),shell(e){t_(e,`#f3ecd8`,`#8fb3a6`,`#4f7f74`,[`right`]),n_(e,`#9c4a3a`,`#a4513f`,4);for(let t of[-3,3.02])t<0&&r_(e,t,1.9,1.15);e.of(`wood`).box(1.7,.07,.86,2.45,1.16,-2.75,W).box(1.55,.6,.05,2.45,.56,-2.4,G);for(let t of[1.7,3.2])for(let n of[-3.08,-2.42])e.box(.09,1.1,.09,t,.06,n,G);[`#b8322a`,`#4f7472`,`#d9a441`,`#3a5a80`,`#7a2238`].forEach((t,n)=>s_(e,2.95+n%2*.03,1.23+n*.062,-2.85,.4,.52,n*4-8,t)),Sl(e,1.92,1.23,-2.6,J,null);for(let t=0;t<4;t++)e.of(`wood`).rod([1.92+(t-1.5)*.03,1.25,-2.6],[1.9+(t-1.5)*.07,1.6,-2.62],.012,[cl,K,sl,ol][t]).of();for(let[t,n]of[[-2.35,0],[-2.35,2.3],[.1,0],[2.5,2.3]])o_(e,t,n);s_(e,-2.7,1.2,0,.36,.48,6,`#3a5a80`),s_(e,.4,1.2,0,.36,.48,-5,`#4f7472`),s_(e,-2,1.2,2.3,.36,.48,4,wh),s_(e,2.7,1.2,2.32,.36,.48,-8,`#d9a441`),a_(e,2.9,3.75);for(let t=0;t<12;t++)e.of(`paint`).box(.26,.3,.01,-2.05+t*.33,3.86,-3.93,[`#f2dd9a`,`#cfe3ea`,`#f0c3c9`,`#d5e4c3`][t%4]).box(.13,.03,.006,-2.05+t*.33,3.9+t%3*.07,-3.92,sl).box(.03,.17,.006,-2.09+t*.33+t%4*.025,3.92,-3.92,sl).of();e.of(`paint`).box(.02,1.25,1.7,-3.9,2.1,.6,J).of(`wood`).rod([-3.88,3.36,-.3],[-3.88,3.36,1.5],.03,G).rod([-3.88,2.08,-.3],[-3.88,2.08,1.5],.03,G).of(`paint`),e.box(.01,1.1,1.55,-3.885,2.18,.6,`#9fcfe0`).pillow(.02,.62,.36,-3.88,2.7,.62,`#9dc27a`,0,.95).pillow(.024,.26,.2,-3.876,2.58,.62,`#d9b86a`,0,.95).of(),e.of(`wood`).box(.5,.06,1.7,-3.66,.62,3.05,W).box(.5,.06,1.7,-3.66,1.16,3.05,W).box(.5,1.2,.06,-3.66,.06,2.2,W).box(.5,1.2,.06,-3.66,.06,3.9,W).of();for(let t=0;t<9;t++)e.of(`paint`).box(.34,.3+t%3*.05,.1,-3.64,.68,2.36+t*.13,[`#3a5a80`,`#b8322a`,`#4f7472`,`#d9a441`][t%4]).of()},alive:e=>i_(e,0,.8),sun:[{at:[-3,1.9,-3.82],size:[1.15,1.45],reach:[1.7,-2.2,3.4]}],things:{board:{at:[-.2,1.75,-3.9],build(e){e.of(`wood`).box(3.9,1.95,.07,0,0,0,W).of(`paint`).box(3.7,1.75,.03,0,.1,.035,`#2c473e`).of(`wood`).box(3.8,.06,.2,0,-.05,.1,W).of(),e.of(`fabric`).box(.32,.1,.12,1.45,.01,.12,`#c9bda4`).of(`paint`);for(let[t,n]of[[-1.2,Th],[-.95,`#f2dd9a`],[-.74,`#f0c3c9`]])e.rod([t,.03,.12],[t+.14,.03,.13],.018,n,.018,10);for(let t=0;t<4;t++)e.box(.75-t%3*.16,.022,.006,-1.35-t%3*.08,1.62-t*.13,.067,`#8fa89d`);e.of()},sketch(e){let t=(t,n,r,i,a=Th)=>e.box(r,i,.008,t,n,.07,a);t(.1,.4,3.2,.028);for(let[e,n,r]of[[-1.05,.46,.38],[-.38,.34,.78],[.12,.38,.5],[.72,.46,.3]]){t(e-n/2,.4,.024,r),t(e+n/2,.4,.024,r),t(e,.4+r,n+.024,.024);for(let i=0;i<Math.floor(r/.2);i++)for(let r of[-1,1])t(e+r*n*.22,.47+i*.18,.07,.08,`#f2dd9a`)}t(1.4,.4,.024,.85),t(1.52,.4,.024,.85),t(1.46,1.25,.2,.12,`#f2dd9a`);for(let e=0;e<5;e++)t(-1.2+e*.64,.22+e%2*.06,.36,.02,`#8fc3cf`);e.rod([.72,1.5,.066],[.72,1.5,.076],.13,`#f2dd9a`,.13,20);for(let t=0;t<8;t++)e.rod([.72+Math.cos(t*.785)*.18,1.5+Math.sin(t*.785)*.18,.072],[.72+Math.cos(t*.785)*.25,1.5+Math.sin(t*.785)*.25,.072],.01,`#f2dd9a`,.01,4)}},desk:{at:[.1,0,2.3],build(e){o_(e,0,0),e.at(-.35,1.2,0,4,e=>{for(let t of[-1,1])e.of(`paint`).pillow(.34,.05,.46,t*.165,0,0,J,.12,.35);for(let t=0;t<6;t++)for(let n of[-1,1])e.box(.22,.004,.012,n*.17,.028-(t-2.5)*.007,-.15+t*.055,`#8a94a5`);e.of(`wood`).rod([.2,.05,-.1],[.34,.04,.16],.012,K).of()}),e.of(`metal`).soft(.42,.06,.16,.38,1.18,-.2,`#3f86a0`,.3).of(`paint`).tilted(.3,.012,.03,.4,1.165,.1,.12,`#e08a4f`).tilted(.03,.012,.24,.27,1.165,0,.12,`#e08a4f`).of(),e.of(`fabric`).soft(.56,.68,.32,.42,.72,.86,`#2d5378`,.35).soft(.44,.3,.13,.42,.76,1.06,`#254563`,.35).tube([[.3,1.36,.86],[.36,1.48,.86],[.48,1.48,.86],[.54,1.36,.86]],.022,q).of(`metal`).box(.05,.05,.02,.42,.96,1.13,K).of()}},globe:{at:[2.2,1.23,-2.95],build(e){e.of(`wood`).turned([[0,0],[.17,0],[.18,.03],[.05,.06],[.03,.12]],0,0,0,G,24).of(`metal`).tube(Array.from({length:11},(e,t)=>[Math.sin(.41+t*.314)*.31,.44+Math.cos(.41+t*.314)*.31,0]),.014,K,30).of()},alive({part:e,every:t}){let n=e([0,.44,0],e=>{e.of(`gloss`).globe(.27,0,0,0,`#4f93ad`).of(`paint`);for(let[t,n,r,i,a]of[[.3,.45,.24,.2,`#8aa858`],[1,.05,.2,.28,`#c2a35c`],[1.5,.75,.42,.2,`#8aa858`],[2.25,.2,.17,.17,`#a9b463`],[2.9,-.45,.2,.13,`#c98a4f`],[4.2,.6,.3,.22,`#8aa858`],[4.75,-.3,.2,.3,`#7f9f50`],[0,1.4,.2,.2,J],[0,-1.45,.26,.26,J]])e.pillow(r,i,r*.7,Math.cos(t)*Math.cos(n)*.205,Math.sin(n)*.215,Math.sin(t)*Math.cos(n)*.205,a,0,.95);e.of()});n.rotation.z=-.41;let r=0,i=0,a=0;return t(e=>{let t=Math.min(.1,Math.max(0,e-a));a=e,i*=Math.exp(-t*.7),r+=t*(.15+i),n.rotation.y=r}),{press:()=>{i=7},say:()=>`Spin it again`}}}}},{...p_(`workshop`),shell(e){t_(e,`#e7ecea`,`#6f97a8`,`#33566a`,[`left`,`right`]),n_(e,`#8d9290`,`#959a97`,4),e.of(`paint`).box(2.7,.012,.08,2.4,.06,-1.35,`#e8b52c`).box(.08,.012,2.5,1.05,.06,-2.6,`#e8b52c`),r_(e,.35,2.3,1.1,1.2),e.of(`wood`).box(3.1,.14,1.3,-1.3,1.08,1.5,W).box(2.9,.08,1.05,-1.3,.32,1.5,G);for(let t of[-2.7,.1])for(let n of[.98,2.02])e.box(.15,1.05,.15,t,.06,n,G);e.of(`metal`).box(.3,.16,.34,-2.45,1.22,1.75,eg).box(.34,.24,.1,-2.45,1.32,1.92,eg).box(.34,.24,.1,-2.45,1.32,2.12,eg).rod([-2.45,1.38,2.1],[-2.45,1.38,2.36],.03,Y).rod([-2.6,1.38,2.34],[-2.3,1.38,2.34],.014,Y),e.of(`wood`);for(let t of[1.25,1.6]){e.box(1.35,.035,.035,-.8,1.25,t,`#d9b67c`).box(1,.035,.035,-.8,1.6,t,`#d9b67c`);for(let n=0;n<6;n++)e.rod([-1.45+n*.26,n%2?1.6:1.26,t],[-1.19+n*.26,n%2?1.26:1.6,t],.014,`#cfa669`)}for(let t=0;t<7;t++)e.box(.05,.02,.38,-1.4+t*.2,1.285,1.425,`#e2c48d`);e.soft(.42,.1,.12,-1.75,1.22,1.25,`#8a5430`,.3).of(`metal`).box(.4,.02,.11,-1.75,1.22,1.25,Y).of(`wood`);for(let t=0;t<12;t++)e.tube([[0,0,0],[.03,.03,.01],[.05,.01,.03],[.03,0,.05]].map(([e,n,r])=>[-2.1+t%4*.13+e,1.225+n,1.08+t%3*.13+r]),.006,`#e6cf9f`,8);e.of(),u_(e,-.6,2.75,cl),u_(e,-2,2.8,sl);for(let[t,n]of[[-.75,`#2f6fae`],[-.4,`#e8b52c`]])e.of(`paint`).rod([t,3.55,-3.94],[t,3.55,-3.92],.15,n,.15,28).box(.13,.05,.01,t,3.52,-3.915,J).of();for(let[t,n]of[[1.3,`#e8b52c`],[1.85,J],[2.4,`#e8b52c`]])e.of(`metal`).rod([3.93,2.7,t],[3.78,2.7,t],.014,q).of(`gloss`).turned([[.24,0],[.2,.02],[.18,.12],[.1,.2],[0,.22]],3.72,2.46,t,n,24).of();e.of(`gloss`).cylinder(.13,.13,.62,3.6,.5,3.1,cl,22).turned([[.13,0],[.09,.08],[.04,.12]],3.6,1.12,3.1,cl,22).of(`metal`).box(.05,.08,.2,3.6,1.24,3.1,q).tube([[3.6,1.26,3.18],[3.6,1.2,3.34],[3.6,.8,3.32]],.018,q).box(.3,.44,.3,3.6,.06,3.1,`#59616b`).of(),e.at(-3.35,.06,2.6,65,e=>{e.of(`wood`).tilted(1.3,.9,.04,0,1.55,0,-.35,`#d9b67c`).of(`paint`).tilted(1.12,.74,.006,0,1.558,.026,-.35,`#2e5f91`).of(`wood`);for(let t of[-1,1])e.rod([t*.5,0,.3],[t*.45,1.5,0],.03,G).rod([t*.5,0,-.4],[t*.45,1.5,-.02],.03,G);e.of(`paint`).tilted(.7,.012,.004,-.05,1.66,-.006,-.35,J).tilted(.7,.012,.004,-.05,1.46,.067,-.35,J).tilted(.012,.21,.004,-.4,1.56,.03,-.35,J).tilted(.012,.21,.004,.3,1.56,.03,-.35,J).of()})},alive:e=>i_(e,0,.8),things:{wheels:{at:[-2.35,0,-3.84],build(e){e.of(`wood`).box(2.6,2,.07,0,1.35,0,`#b98a55`).box(2.7,.07,.12,0,1.3,.02,G).box(2.7,.07,.12,0,3.35,.02,G).of(`metal`);for(let[t,n]of[[-.4,2.35],[.58,2.67],[.22,1.63]])e.rod([t,n,0],[t,n,.1],.06,q,.06,16);for(let t=0;t<4;t++)e.rod([-1.12+t*.13,1.55,.06],[-1.12+t*.13,1.8+t*.04,.06],.02,Y).rod([-1.12+t*.13,1.83+t*.04,.045],[-1.12+t*.13,1.83+t*.04,.075],.05,Y,.05,6);e.of()},alive:function({part:e,every:t,sound:n}){let r=[[0,0,.52,16,Y],[.98,.32,.35,11,`#c98a3a`],[.62,-.72,.3,9,`#7f9aa6`]].map(([t,n,r,i,a])=>({g:e([t-.4,n+2.35,.14],e=>c_(e,r,i,a)),teeth:i})),i=!0,a=.4,o=0,s=0;return t(e=>{let t=Math.min(.1,Math.max(0,e-s));s=e,a+=(+!!i-a)*Math.min(1,t*1.6),o+=a*t*.8,r.forEach(({g:e,teeth:t},n)=>e.rotation.z=(n?-1:1)*o*16/t+n*.17)}),{press:()=>{i=!i,n.step()},say:()=>i?`Stop the wheels`:`Set them turning`}}},drill:{at:[2.3,.06,-3],build(e){e.of(`metal`).box(1.1,.7,.8,0,0,0,`#59616b`).box(1.2,.07,.9,0,.7,0,Eh).box(.62,.07,.62,0,.77,.08,eg).rod([0,.8,-.18],[0,2.3,-.18],.075,Y,.075,22).box(.5,.05,.42,0,1.18,.16,eg).rod([0,1.2,-.18],[0,1.3,-.18],.13,eg,.13,20),e.of(`gloss`).soft(.44,.42,.78,0,1.84,.02,eg,.25).soft(.5,.17,.86,0,2.24,0,`#3f6a5f`,.3).of(`metal`).cylinder(.16,.16,.34,0,2.02,-.52,Eh,20),e.of(`gloss`).rod([.12,1.98,.41],[.12,1.98,.44],.035,`#3fae5a`,.035,14).rod([-.12,1.98,.41],[-.12,1.98,.45],.045,cl,.045,16),e.of(`wood`).box(.34,.09,.2,0,1.23,.2,`#d9b67c`).of()},alive:function({part:e,every:t,sound:n}){let r=e([0,1.74,.22],e=>{e.of(`metal`).rod([0,.18,0],[0,-.02,0],.05,Y).rod([0,0,0],[0,-.14,0],.075,Eh,.045,18).rod([0,-.13,0],[0,-.42,0],.017,Y,.012);for(let t=0;t<6;t++)e.box(.04,.012,.018,0,-.38+t*.045,0,q);e.of()}),i=e([.24,1.86,.12],e=>{for(let t=0;t<3;t++)e.of(`metal`).rod([0,0,0],[.05,Math.cos(t*2.094)*.3,Math.sin(t*2.094)*.3],.014,Y).of(`gloss`).globe(.035,.05,Math.cos(t*2.094)*.3,Math.sin(t*2.094)*.3,q);e.of()}),a=0,o=0;return t(e=>{r.rotation.y+=a*Math.min(.1,Math.max(0,e-o))*30,o=e}),{press(){return n.purr(),e=>{let t=V.smoothstep(e,.4,1.5)*(1-V.smoothstep(e,2.4,3.4));return a=e<3.6?V.smoothstep(e,0,.5)*(1-V.smoothstep(e,3,3.6)):0,r.position.y=1.74-.24*t,i.rotation.x=t*1.9,e<3.7}},say:()=>`Drill again`}}},tools:{at:[3.86,1.75,1.75],turn:-90,look:-60,build(e){e.of(`wood`).box(.001,.001,.001,0,0,0,W),e.box(1.9,.62,.34,0,-1.1,.12,cl).of(`metal`);for(let t=0;t<3;t++)e.box(1.8,.16,.02,0,-1.07+t*.2,.3,`#a82f2a`).box(.5,.025,.04,0,-.95+t*.2,.32,Y);e.of(`gloss`).rod([-.5,-.26,.12],[.16,-.26,.12],.2,`#3f6a8a`,.2,28).of(`metal`);for(let t=0;t<9;t++)e.rod([-.46+t*.07,-.26,.12],[-.43+t*.07,-.26,.12],.215,`#355c79`,.215,28);e.rod([.16,-.26,.12],[.3,-.26,.12],.15,`#c0703a`,.13,24).rod([.28,-.26,.12],[.56,-.26,.12],.035,Y,.035,16).box(.6,.06,.3,-.17,-.48,.12,q).of()}}}},{...p_(`computers`),shell(e){t_(e,`#eef3f4`,`#9db9d3`,`#3f5f86`,[`left`]),n_(e,`#dfe3e2`,`#cfd6d8`),r_(e,2.95,2.1,1.2,1.3);let t=(t,n,r,i)=>{e.of(`wood`).box(r,.06,i,t,1.12,n,`#c99a62`).of(`metal`);for(let a of[-1,1])for(let o of[-1,1])e.box(.06,1.08,.06,t+a*(r/2-.08),.06,n+o*(i/2-.08),`#59616b`);e.of(`paint`).box(r-.2,.3,.02,t,.8,n-i/2+.06,`#8fa3b3`).of()};t(1.4,-3.3,4.6,.95),t(-1.1,1.5,3.4,.95);for(let t of[1.5,2.9])l_(e,t,-3.35);for(let t of[-1.95,-.3])l_(e,t,1.45);for(let[t,n,r]of[[.2,-2.35,sl],[1.5,-2.3,ol],[2.9,-2.35,sl],[-1.95,2.55,ol],[-.3,2.5,sl]])u_(e,t,n,r);e.of(`metal`).box(2,1.25,.05,-2.4,1.95,-3.92,Y).of(`gloss`).box(1.88,1.13,.02,-2.4,2.01,-3.885,`#fbfcfa`).of(`paint`);for(let[t,n,r,i,a]of[[-2.4,2.84,.46,.18,`#2f6fae`],[-2.4,2.46,.5,.2,`#c43a33`],[-2.95,2.12,.4,.18,`#2f7a4c`],[-1.85,2.12,.4,.18,`#2f7a4c`]])e.box(r,.02,.006,t,n,-3.87,a).box(r,.02,.006,t,n+i,-3.87,a).box(.02,i,.006,t-r/2,n,-3.87,a).box(.02,i,.006,t+r/2,n,-3.87,a).box(r*.5,.02,.006,t,n+i/2,-3.87,q);e.box(.018,.18,.006,-2.4,2.66,-3.87,q);for(let t of[-1,1])e.box(.3,.018,.006,-2.4+t*.4,2.55,-3.87,q).box(.018,.25,.006,-2.4+t*.55,2.3,-3.87,q);for(let[t,n]of[q,cl,`#2f6fae`].entries())e.rod([-2.9+t*.2,1.97,-3.84],[-2.76+t*.2,1.97,-3.84],.018,n,.018,10);e.of(),e.of(`wood`).box(1.7,.05,.42,-2.4,1.1,-3.68,`#c99a62`).box(1.7,.05,.42,-2.4,.3,-3.68,`#c99a62`);for(let t of[-3.23,-1.57])e.box(.05,1.06,.42,t,.06,-3.68,`#c99a62`);e.of(),yl(e,-3.16,-1.64,.35,-3.72,.6),e.of(`gloss`).soft(1.5,.42,.34,.9,3.75,-3.76,`#f7f8f7`,.25).of(`paint`).box(1.3,.03,.02,.9,3.82,-3.585,`#b9c1c6`).box(.05,.02,.01,1.5,3.98,-3.585,`#6fe08a`).of(),a_(e,2.95,3.85),pl(e,3.4,.06,2.9,1,`#e9e2d2`),e.of(`leaf`).fronds(14,1.5,.18,3.4,.5,2.9,rl).of()},alive(e){i_(e,0,1);let{part:t}=e,n=d_();for(let[e,r,i]of[[1.5,-3.35,0],[2.9,-3.35,1],[-1.95,1.45,2],[-.3,1.45,3]])f_(t([e,1.18,r],e=>{if(e.box(.76,.44,.004,0,.255,-.078,[`#24507c`,`#1b2230`,`#2f6d5f`,`#24507c`][i]),i===1)for(let t=0;t<6;t++)e.box(.2+t*5%4*.08,.025,.004,-.3+t*5%4*.04+.1,.62-t*.055,-.074,[`#58d0c8`,`#f2c14e`,`#d8487f`][t%3]);else for(let t=0;t<4;t++)e.box(.12,.1,.004,-.25+t*.165,.32+t*i%3*.09,-.074,[`#f2c14e`,`#f7f1e2`,`#7fd0c4`,`#e08a4f`][t])},n))},sun:[{at:[2.95,2.1,-3.82],size:[1.2,1.3],reach:[-1.6,-2.3,3.4]}],things:{computer:{at:[.05,0,-3.4],build(e){e.of(`gloss`).soft(.92,.24,.72,0,1.18,0,`#d8d0bb`,.12).soft(.84,.7,.42,0,1.44,.06,`#e0d8c4`,.12).soft(.6,.5,.4,0,1.52,-.26,`#cdc5af`,.2).box(.68,.52,.02,0,1.55,.27,`#3a3f3c`).box(.62,.46,.012,0,1.6,.279,`#10231a`),e.of(`paint`).box(.26,.02,.012,.2,1.3,.362,q).box(.26,.06,.008,.2,1.24,.362,`#bdb49d`).box(.03,.03,.01,-.34,1.25,.363,`#6fe08a`).tilted(.86,.045,.28,0,1.2,.52,.1,`#d8d0bb`);for(let t=0;t<4;t++)for(let n=0;n<13;n++)e.box(.046,.022,.044,-.36+n*.06,1.222-t*.006,.42+t*.06,n*t%5==4?`#b9b09a`:`#f3edde`);e.of()},alive:function({part:e,every:t}){let n=[`#7ee29a`,`#cfe8d6`,`#f2c14e`,`#7ee29a`,`#cfe8d6`],r=[[0,.36],[.05,.44],[.1,.3],[.05,.4],[0,.2]].map(([t,r],i)=>f_(e([-.3+t,2.02-i*.085,.292],e=>e.box(r,.03,.006,r/2,0,0,n[i]),d_())));t(e=>{let t=e*.8%(r.length+4);r.forEach((e,n)=>e.scale.x=V.clamp(t-n,.001,1))})}},network:{at:[3.55,.06,.4],turn:-90,look:-55,build(e){e.of(`metal`).box(1,1.9,.5,0,0,0,`#2b3036`).box(.88,1.74,.03,0,.08,.24,`#3b4149`);for(let t=0;t<4;t++)e.box(.84,.24,.03,0,.2+t*.42,.25,`#1d2126`).box(.3,.02,.01,.2,.4+t*.42,.268,Eh);for(let t=0;t<6;t++)e.of(`fabric`).tube([[-.36+t*.13,1.08,.27],[-.32+t*.13,.98,.38],[-.3+t*.12,.8,.36],[-.36+t*.13,.68,.27]],.016,[cl,`#2f6fae`,K,`#2f7a4c`,cl,`#2f6fae`][t],16).of(`metal`);e.of()},alive:function({part:e,every:t}){let n=Array.from({length:12},(t,n)=>f_(e([-.36+n%6*.13,1.13+Math.floor(n/6)*.42,.262],e=>e.box(.045,.03,.012,0,0,0,n%5?`#6fe08a`:`#ffc14d`),d_())));t(e=>n.forEach((t,n)=>t.visible=Math.sin(e*(3.1+n%4*1.7)+n*2.3)>-.25))}}}}]},h_={home:function(e){e.box(12.6,.12,12.6,0,0,0,dl);for(let[t,n]of[5.6,4.78,3.95].entries())e.at(2.1+(t%2?.1:-.06),.09,n,[4,-7,3][t],e=>e.of(`stone`).soft(1.3-t*.07,.09,.66,0,0,0,al,.5).of());for(let t=0;t<46;t++){let[n,r]=[(e.random()-.5)*11.6,3.4+e.random()*2.4];Math.abs(n-2.1)>.95&&e.of(`leaf`).fronds(5,.2+e.random()*.14,.03,n,.1,r,t%3?`#6d9443`:`#8aae54`,1.3).of()}e.box(5.6,.35,7,-2.8,0,-1.6,al).box(5.4,6,.16,-2.8,.35,-4.95,Ec).box(.16,6,6.7,-5.4,.35,-1.55,Ec);let[t,n]=[vm.z+vm.w/2,vm.z-vm.w/2];e.box(.16,6,n+4.9,-.12,.35,(n-4.9)/2,Ec).box(.16,6,_m-t,-.12,.35,(_m+t)/2,Ec);for(let[r,i]of[[.35,3.44],[3.44,6.35]]){e.box(.16,i-r-vm.h,vm.w,-.12,r+vm.h,vm.z,Ec).box(.49,.12,vm.w+.22,-.07,r+vm.h-.02,vm.z,W).box(.42,.03,vm.w,-.07,r,vm.z,G);for(let i of[t+.04,n-.04])e.box(.47,vm.h-.02,.1,-.065,r,i,W)}e.box(5.4,.12,4.47,-2.8,3.23,-2.665,nl).box(5.4,.12,.525,-2.8,3.23,1.54,nl).box(4.29,.12,1.705,-2.245,3.23,.4225,nl),e.box(5.4,.12,6.7,-2.8,6.25,-1.55,nl),e.roof(6.4,2.3,8.4,-2.8,6.35,-1.6,tl);let r=Math.atan2(2.3,4.2);for(let t=0;t<17;t++)e.of(`stone`).rod([-5.98+t*.385,8.6,-1.6],[-5.62+t*.385,8.62,-1.6],.15,`#a94726`,.165,14).of();for(let t of[2.56,-5.76])e.of(`paint`).box(6.4,.2,.06,-2.8,6.2,t,J).of(`metal`).rod([-6.02,6.3,t+Math.sign(t)*.09],[.42,6.3,t+Math.sign(t)*.09],.075,`#8d969b`).of();for(let t of[-6.01,.41])for(let n of[-1,1])e.of(`paint`).tilted(.06,.2,4.72,t,7.42,-1.6+n*2.1,n*r,J).of();e.of(`metal`).tube([[.3,6.25,-5.8],[.3,6.05,-5.5],[.02,5.9,-5.1],[.02,5.6,-5.08],[.02,.3,-5.08]],.05,`#8d969b`,40).of();for(let t of[.3,.62]){let[n,i]=[8.65-2.3*(1-t),-1.6+4.2*(1-t)];for(let t of[-.3,.3])e.of(`metal`).rod([-5.2,n+.02-t*.548,i+t],[-.45,n+.02-t*.548,i+t],.02,Y).of();for(let t=0;t<3;t++){let a=-4.4+t*1.6;e.of(`metal`).tilted(1.47,.05,1.07,a,n+.08,i,r,`#b9c1c6`).of(`gloss`).tilted(1.4,.02,1,a,n+.108,i+.015,r,`#1c2d49`);for(let t=1;t<6;t++)e.tilted(.012,.004,1,a-.7+t*.2333,n+.121,i+.021,r,`#7d8ea3`);for(let t=1;t<4;t++)e.tilted(1.4,.004,.012,a,n+.121-(t-2)*.13,i+.021+(t-2)*.238,r,`#7d8ea3`);e.of()}}ym(e,-5.48,1.3,-2,-1),ym(e,-.04,4.5,-3,1),e.box(5.6,.35,7,2.7,0,-1.6,al).box(5.4,2.9,.16,2.7,.35,-4.95,el).box(.16,2.9,6.7,5.4,.35,-1.55,el).box(5.7,.2,7.1,2.7,3.25,-1.6,`#d59a68`);for(let t=0;t<6;t++)e.box(5.4,.01,.04,2.7,3.45,-4.6+t*1.1,`#b87f50`);let i=(t,n)=>e.of(`paint`).turned([[.045,0],[.045,.05],[.026,.08],[.05,.22],[.05,.3],[.024,.44],[.026,.53],[.045,.56],[.045,.62]],t,3.47,n,Ec,10).of();for(let e=.3;e<=5.2;e+=.27)i(e,1.85);for(let e=-4.8;e<=1.7;e+=.27)i(5.4,e);for(let[t,n]of[[.05,1.85],[5.4,1.85],[5.4,-4.95]])e.of(`plaster`).box(.22,.86,.22,t,3.45,n,Ec).box(.3,.06,.3,t,4.31,n,Ec).globe(.11,t,4.46,n,Ec).of();e.box(5.3,.08,.16,2.72,4.09,1.85,W).box(.16,.08,6.7,5.4,4.09,-1.55,W),ml(e,4.8,3.45,1.1,.9,ll),ml(e,.6,3.45,1.1,.75,K),ml(e,4.8,3.45,-4.4,1.2);for(let t of[.7,4])e.rod([t,3.45,-4.2],[t,5.15,-4.2],.045,W).box(.06,.05,.5,t,5.06,-4.2,W);e.of(`fabric`).tube([[.7,5.1,-4.2],[1.8,5,-4.2],[2.9,5,-4.2],[4,5.1,-4.2]],.01,J),[[1.2,.56,.84,`#b5372a`,2],[1.92,.62,.62,J,3],[2.66,.52,.92,ol,2],[3.38,.62,.68,K,3]].forEach(([t,n,r,i,a])=>{e.hanging(n,r,t,5.03,-4.18,i,a,.035);for(let r of[-1,1])e.of(`wood`).box(.025,.1,.05,t+r*n*.36,4.98,-4.18,`#d8b483`).of(`fabric`)}),e.of();for(let t of[-3.6,-.6])ym(e,5.46,1.25,t,1)},school:function(e){e.box(21.8,.12,21.8,0,0,0,`#93a35e`),e.box(10.2,.03,13.6,-1.2,.115,3.3,xh).box(16,.028,2.2,-2.7,.115,-3.3,xh).box(2.2,.05,13.2,5.4,.115,4.2,Sh);for(let t of[2.05,2.35,2.65,2.95])ug(e,-1.2,5.1,t,1.5);for(let t=0;t<5;t++)e.of(`paint`).box(.05,.012,1.5,-4.15+t*.3,.151,5.1,gh);for(let t=0;t<10;t++)for(let n of[4.22,6.58])e.of(`plaster`).cylinder(.07,.085,.32,n,.12,-1.6+t*1.24,gh,10).of(`paint`).cylinder(.075,.075,.06,n,.3,-1.6+t*1.24,q,10);for(let t=0;t<7;t++)e.box(.08,.01,.7,5.4,.166,-1.2+t*1.7,gh);e.of();for(let t=0;t<90;t++){let[n,r]=[(e.random()-.5)*21,(e.random()-.5)*21];n>-6.4&&n<10.4&&r>-4.4||r<-4.4||n<-4.6&&r<4||e.of(`leaf`).fronds(4,.2+e.random()*.12,.03,n,.12,r,t%3?`#6d9443`:`#8aae54`,1.3).of()}dg(e),yg(e)},university:e=>{e.box(12,.8,9,0,0,0,.7).box(11,6,6,0,.8,-1).roof(12,2.4,8.6,0,6.8,.2).box(12,.5,8.6,0,6.5,.2,.7);for(let t=0;t<6;t++)e.cylinder(.35,.4,5.7,-5+t*2,.8,3.6,.9,14);e.windows(5,2,10,2.02,1.8)},offices:e=>e.box(6,15,6,-2.6,0,-1.5).box(5,9.5,5.5,3.4,0,.4,.72).box(1,2.4,1,-3.6,15,-2,.6).windows(3,6,5,1.52,1.2,-2.6,2.3).windows(3,4,4.2,3.17,1.2,3.4,2.1),lab:e=>e.box(11,3.6,8).dome(3.4,-2.2,3.6,0,.88).cylinder(.7,.9,6.5,4,0,-2,.66).cylinder(.7,.9,5,4,0,.4,.66).windows(4,1,9.5,4.02,1.3),"coffee-shop":e=>e.box(6,2.8,4,0,0,-1).roof(7.4,1.5,6,0,2.8,-.4,.56).box(5.6,1,.6,0,0,1.4,.6).cylinder(.1,.1,2.8,-3.2,0,2.2,.5,8).cylinder(.1,.1,2.8,3.2,0,2.2,.5,8).cylinder(.7,.7,.8,-4.6,0,4,.7,14).cylinder(.7,.7,.8,4.4,0,4.4,.7,14).window(4.4,1.2,0,1.2,1.02).cylinder(1.25,.9,.16,0,4.2,-.4,.8,24).cylinder(.95,.62,1.3,0,4.36,-.4,.9,24).box(.5,.14,.18,1.05,5.3,-.4,.9).box(.5,.14,.18,.95,4.75,-.4,.9).box(.14,.69,.18,1.32,4.75,-.4,.9),station:e=>e.box(12,.7,4,0,0,3,.7).box(11,3.8,4,0,0,-1.6).roof(12.6,1.8,7.6,0,4,.2,.58).cylinder(.14,.14,3.4,-5,.7,3.4,.5,8).cylinder(.14,.14,3.4,5,.7,3.4,.5,8).cylinder(.14,.14,3.4,0,.7,3.4,.5,8).windows(5,1,10,.42,1.3),"secret-lair":e=>e.cylinder(2.2,2.4,.5,0,0,0,.35,8).box(2.2,.2,.5,0,.5,0,.6).cylinder(1.6,1.6,.16,0,.5,0,.45,8).window(4.6,.12,0,.06,2.4).window(4.6,.12,0,.06,-2.4),"clock-tower":function(e){for(let[t,n]of[[6,0],[5.4,.22],[4.8,.44]])e.box(t,.22,t,0,n,0,xp);e.box(3.7,3,3.7,0,.66,0,Sp);for(let t=0;t<6;t++)e.box(3.96,.42,3.96,0,.7+t*.49,0,t%2?bp:xp);e.box(4.3,.24,4.3,0,3.64,0,xp).box(4,.18,4,0,3.88,0,bp),e.box(1.5,2.05,.2,0,.66,2,Sp).box(1.16,1.8,.16,0,.66,2.1,wp).box(.04,1.8,.04,0,.66,2.19,Ep).ball(.05,.14,1.5,2.22,Tp).ball(.05,-.14,1.5,2.22,Tp),e.box(1.8,.2,.42,0,2.7,2.06,xp);for(let t of[-1.25,1.25])e.rod([t,2.15,1.98],[t,2.25,2.3],.03,Ep).box(.2,.3,.2,t,1.92,2.3,Ep).window(.14,.2,t,1.97,2.41);e.box(2.9,7,2.9,0,4,0,bp);for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])for(let r=0;r<14;r++)e.box(r%2?.62:.44,.44,r%2?.44:.62,t*(r%2?1.2:1.29),4.06+r*.49,n*(r%2?1.29:1.2),xp);e.box(3.2,.2,3.2,0,7.3,0,xp);for(let t of[0,90,180,270])e.at(0,0,0,t,e=>{rm(e,.72,1.45,4.85,1.46),rm(e,.72,1.45,8.2,1.46);for(let t of[-1.35,-.45,.45,1.35])e.box(.24,.34,.62,t,10.66,1.72,xp).box(.24,.3,.34,t,10.38,1.58,xp);for(let t=-1.95;t<=1.96;t+=.3)e.turned([[.05,0],[.09,.14],[.05,.3],[.05,.46]],t,11.28,2.12,bp,8);e.box(4.4,.12,.24,0,11.74,2.12,xp),e.box(.34,.76,.34,2.12,11.24,2.12,xp).ball(.17,2.12,12.12,2.12,xp),e.box(.42,3.9,.42,1.62,11.24,1.62,xp),e.box(.5,2.5,.5,1.3,16,1.3,bp).box(.62,.16,.62,1.3,17.7,1.3,xp);let t=Array.from({length:19},(e,t)=>[Math.cos(t*Math.PI/18)*1.04,17.34+Math.sin(t*Math.PI/18)*.92]);e.board([[1.1,17.34],[1.1,18.4],[-1.1,18.4],[-1.1,17.34],...[...t].reverse()],.4,1.3,bp),e.box(.3,.42,.52,0,18.05,1.32,xp),e.box(2.2,.1,.12,0,16.55,1.3,Ep);for(let t=-.9;t<=.91;t+=.3)e.box(.05,.55,.05,t,16,1.3,Ep);e.turned([[.16,0],[.2,.2],[.08,.4],[.14,.56],[0,.95]],1.75,15.7,1.75,xp,10)});e.box(4.6,.26,4.6,0,11,0,xp),e.box(3.5,3.9,3.5,0,11.24,0,bp),e.box(3.9,.2,3.9,0,15.1,0,xp).box(4.3,.24,4.3,0,15.3,0,bp).box(4,.18,4,0,15.54,0,xp).box(3.2,.3,3.2,0,15.72,0,bp),e.box(3.3,.2,3.3,0,18.4,0,bp).box(3.7,.18,3.7,0,18.6,0,xp),e.at(0,0,0,45,e=>e.cylinder(2,2.75,.55,0,18.78,0,Cp,4).cylinder(.14,2,2.9,0,19.33,0,Cp,4)),e.turned([[.2,0],[.24,.12],[.1,.3],[.2,.5],[.06,.72]],0,22.1,0,Tp,12).rod([0,22.7,0],[0,24,0],.04,Tp),e.rod([-.55,23.4,0],[.55,23.4,0],.03,Tp).rod([.5,23.4,0],[.8,23.4,0],.13,Tp,.01,8).box(.34,.3,.03,-.6,23.25,0,Tp).ball(.1,0,24,0,Tp)},cinema:e=>e.box(10,6.5,8,0,0,-1).box(8,1.4,2,0,2.8,3.4,.9).box(1.2,8.8,1,-3.8,0,3.4,.62).window(7,.8,0,3.1,4.42).windows(4,1,7,3.02,.6),"basketball-court":e=>{e.box(13,.16,8,0,0,0,.66);let t=(t,n,r,i)=>e.box(t,.05,n,r,.16,i,.95);for(let e of[-3.6,3.6])t(12,.12,0,e);for(let e of[-6,0,6])t(.12,7.2,e,0);for(let t=0;t<24;t++)e.at(0,0,0,t*15,e=>e.box(.28,.05,.12,0,.16,1.05,.95));for(let n of[-1,1]){for(let e of[-1.1,1.1])t(2.4,.12,n*4.8,e);t(.12,2.3,n*3.6,0),e.cylinder(.14,.18,3.5,n*6.3,.16,0,.6,10).rod([n*6.3,3.4,0],[n*5.5,3.7,0],.09,.6).box(.1,1.2,1.9,n*5.45,3.1,0,.92);for(let t=0;t<12;t++)e.at(n*5.02,3.3,0,t*30,e=>e.box(.2,.06,.06,0,0,.36,.6))}e.ball(.26,1.7,.42,1.5,.8);for(let t=0;t<3;t++)e.box(9,.5+t*.5,.8,0,0,-4.7-t*.8,.76);for(let t of[-6,6])e.cylinder(.12,.16,8.5,t,0,-4.6,.55,8).window(1.6,.9,t,8.3,-4.5)},"banyan-park":e=>{e.cylinder(6.4,6.4,.2,0,0,0,.62,36).tube([[0,.15,0],[.1,2.2,.06],[-.08,4.6,0]],.95,.5,14);for(let t=0;t<7;t++){let n=t*Math.PI*2/7;e.tube([[0,1.4,0],[Math.cos(n)*1.1,.45,Math.sin(n)*1.1],[Math.cos(n)*2.1,.15,Math.sin(n)*2.1]],.22,.48,10)}for(let[t,n,r]of[[-3.1,5.6,1],[3.1,5.8,-.6],[.6,5.6,2.9],[-.8,5.8,-2.8]])e.tube([[0,3.6,0],[t*.55,4.8,r*.55],[t,n,r]],.34,.5,10),e.rod([t*.92,n-.3,r*.92],[t*.92,.2,r*.92],.13,.5,.18,7),e.rod([t*.62,n-.6,r*.62],[t*.62,1.4,r*.62],.055,.5,.035,6);for(let[t,n,r,i]of[[0,7.1,0,3.3],[-3.1,6,1,2.45],[3.1,6.2,-.6,2.55],[.6,6,2.9,2.15],[-.8,6.2,-2.8,2.25],[1.4,6.9,-1.5,2]])e.bush(i,t,n,r,.72,140,void 0,.76,1);e.box(2.4,.4,.7,3.6,.5,3.6,.85)},museum:e=>{e.box(12,.6,9,0,0,0,.7).box(10.5,5,7,0,.6,-.6).box(11.4,.6,8.2,0,5.6,-.2,.68).dome(2.6,0,6.2,-.6,.86);for(let t of[-4.4,-2.2,2.2,4.4])e.box(.7,5,.7,t,.6,3.4,.9);e.window(2.2,3,0,.7,2.94)},"signal-tower":e=>{e.box(4,2.4,4,0,0,0,.72).cylinder(.16,.9,19,0,2.4,0,.8,6);for(let t of[8,12,16])e.cylinder(1.6-t*.05,1.6-t*.05,.25,0,t,0,.6,12);e.window(.6,.6,0,21.4,0).window(1.6,1,0,.8,2.02)},harbour:e=>e.box(4,1,15,5,-.6,0,.66).box(1.4,7,1.4,5,.4,-4,.6).box(7,.7,.8,2.6,7.2,-4,.6).box(3,1.6,12,-1,-.8,0,.55).cylinder(.1,1.5,3,-1,-.8,0,.55,4).box(2.2,2.2,3,-1,.8,1.4,.78).box(1.4,2.8,1.4,-1,.8,-1.6,.72).box(.24,3,.24,-1,3,1.4,.7).window(1.7,.5,-1,2,2.92),lighthouse:e=>e.cylinder(5,6,1.4,0,-.8,0,.5,9).cylinder(1.2,2,11,0,.6,0,.92).cylinder(1.8,1.8,.3,0,11.6,0,.6).cylinder(.3,1.6,1.4,0,13.7,0,.55).box(3,2.2,2.6,2.6,.6,.6,.8).window(1.5,1.7,0,11.95,0).window(1.5,1.7,0,11.95,0,`side`),airport:function(e){fp(e),Ed(e),af(e),of(e),function(e,t,n){for(let r=0;r<12;r++)e.at(t,.06,n,r*30,e=>e.box(.42,.05,.22,0,0,1.05,r%2?rd:J));e.cylinder(.18,.22,.18,t,.04,n,hu,10),e.cylinder(.038,.065,3.3,t,.22,n,J,10)}(e,vp[0],vp[2]),ap(e,-32.2,-6.5),ap(e,1.8,-6.5),ap(e,16.4,-6.2),e.at(33.4,.09,4.6,180,e=>ep(e)),e.at(-23.5,.07,-19.2,0,e=>np(e)),Tf(e,-14.6,-18.6,0,`#e6b238`,!0),Tf(e,-11.9,-18.6,0,`#e6b238`,!0),[`#c4d2dc`,`#3b6ea5`,`#b8433a`,`#f0ece2`,`#4b5a52`].forEach((t,n)=>n!==3&&Tf(e,8+n*2.2,-22.1,n%2?90:-90,t)),wf(e),i0()&&_p(e)},"night-market":e=>{for(let[t,n]of[[-4.2,-3.6],[0,-3.6],[4.2,-3.6],[-4.2,2.6],[0,2.6],[4.2,2.6]])e.box(3,1.2,2,t,0,n,.7).box(3.4,.24,2.8,t,2.7,n,.56).cylinder(.07,.07,2.7,t-1.4,0,n+1.1,.5,6).cylinder(.07,.07,2.7,t+1.4,0,n+1.1,.5,6).window(2.4,.24,t,2.3,n+1.2)}},g_={university:{wall:`#f0e2c4`,roof:`#b5533a`},offices:{wall:`#a9c4d4`},lab:{wall:`#cfe3dc`},"coffee-shop":{wall:`#f2c572`,roof:`#2f7f7c`},station:{wall:`#e9d3b0`,roof:`#8f3f34`},"secret-lair":{wall:`#8b93a3`},"clock-tower":{wall:`#ffffff`},cinema:{wall:`#d8706a`},"basketball-court":{wall:`#d98a54`},"banyan-park":{wall:`#9dc074`},museum:{wall:`#f1e3cc`},"signal-tower":{wall:`#e2685c`},harbour:{wall:`#d99a63`},lighthouse:{wall:`#f7ece0`},airport:{wall:`#ffffff`},"night-market":{wall:`#ec8a5c`}},__={home:fl,school:tg,"clock-tower":em,airport:ud},v_=e=>e===`clock-tower`||e===`airport`,y_=e=>({home:xm,school:xg})[e]??[],b_=e=>({school:Cg,airport:gp})[e]??[],x_=e=>e===`school`?21.4:13;function S_(e,t){let n=new pu(__[e]);if(n.roofing=g_[e]?.roof??.62,(h_[e]??(e=>e.box(8,5,8)))(n),t){let e=n.height+.6;for(let t of[-6.4,-2.1,2.1,6.4])n.cylinder(.09,.09,e,t,0,5.6,.45,6);for(let t=2.4;t<e;t+=2.4)n.box(13.2,.12,.9,0,t,5.4,.55)}return n}var C_=0xffa850,w_=250,T_=[5,0],E_=[0xff5f7e,0xffc24a,5234881,5941759,0xd077ff,0xff8c42],e1={uLamps:{value:null},uNight:{value:0},uLit:{value:1e3},uHome:{value:new we},uSnow:{value:0},uField:{value:new fe(0,9999,1,0)},uDark:{value:0},uTree:{value:1e3},uTreeA:{value:new F(1,1,1)},uTreeB:{value:new F(1,1,1)},uTreeOwn:{value:1},uWasA:{value:new F(1,1,1)},uWasB:{value:new F(1,1,1)},uWasOwn:{value:1},uSwap:{value:100},uFlash:{value:new F(0,0,0)}};function t1(e,t=1,n=0){let r=e.onBeforeCompile,i=Object.hasOwn(e,`customProgramCacheKey`)?e.customProgramCacheKey():`plain`;return e.onBeforeCompile=(i,a)=>{r.call(e,i,a),Object.assign(i.uniforms,e1,{uKeeps:{value:t},uOwn:{value:n}}),i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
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
uniform vec4 uField;
float paved(vec2 p, vec2 middle, vec2 half_) { vec2 d = abs(p - middle) - half_; return 1.0 - smoothstep(-0.5, 0.15, max(d.x, d.y)); }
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
          // Ploughs keep the runway, its taxiways and the apron clear
          if (white > 0.0 && vInCity.y < 6.0) {
            vec2 off = vInCity.xz - uField.xy;
            vec2 at = vec2(off.x * uField.z - off.y * uField.w, off.x * uField.w + off.y * uField.z);
            float clear = max(paved(at, vec2(21.0, 19.2), vec2(63.4, 5.7)), paved(at, vec2(1.8, -3.1), vec2(35.2, 14.5)));
            clear = max(clear, max(paved(at, vec2(-24.6, 12.9), vec2(2.6, 2.6)), max(paved(at, vec2(-5.2, 12.9), vec2(2.6, 2.6)), paved(at, vec2(11.0, 12.9), vec2(2.6, 2.6)))));
            clear = max(clear, 1.0 - smoothstep(7.4, 8.2, distance(at, vec2(77.0, 19.2))));
            clear = max(clear, paved(at, vec2(12.4, -20.4), vec2(7.4, 3.6)));
            // The planes standing there are swept too, but not the buildings behind them
            if (vInCity.y > 0.6) clear *= step(-5.6, at.y);
            white *= 1.0 - clear * 0.97;
          }
          // The airport's roofs are covered all over, with only small thin places
          if (vInCity.y > 4.0) {
            vec2 off = vInCity.xz - uField.xy;
            float near = 1.0 - smoothstep(36.0, 40.0, length(off - vec2(0.0, -8.0)));
            float even = uSnow * uKeeps * smoothstep(0.35, 0.75, up) * (0.62 + 0.38 * smoothstep(0.3, 0.6, drift(vInCity.xz * 2.3) * 0.6 + drift(vInCity.xz * 7.0) * 0.4));
            white = mix(white, max(white, even), near);
          }
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.83, 0.88, 0.95), white * 0.92);
        }
        totalEmissiveRadiance += diffuseColor.rgb * uOwn * uDark;
        totalEmissiveRadiance += diffuseColor.rgb * uFlash * (0.3 + 0.7 * smoothstep(-0.2, 0.9, up));
        if (uNight > 0.0) {
          vec3 lamps = texture2D(uLamps, (vInCity.xz - vec2(${T_[0]}.0, ${T_[1]}.0)) / ${w_}.0 + 0.5).rgb;
          // The lamps are lower than the roofs, so walls catch the light and roofs stay dark
          float reaches = exp(-max(vInCity.y, 0.0) / 7.5) * (1.0 - 0.85 * smoothstep(0.2, 0.7, up) * smoothstep(2.2, 4.5, vInCity.y));
          float on = 1.0 - smoothstep(uLit - 9.0, uLit, distance(vInCity.xz, uHome));
          totalEmissiveRadiance += diffuseColor.rgb * lamps * reaches * on * uNight * mix(2.6, 1.25, white);
        }`)},e.customProgramCacheKey=()=>`${i}, under lamps`,e}var n1={home:[[-3,7,8,C_,.55],[5,6,7,0xffcf8a,.4],[7,-4,7,0xff9a5c,.35]],school:[[0,9,11,C_,.75],[-7,1,11,0xffb96a,.65],[4,-7,10,0xff9a4c,.55],[9,4,9,0xffc26b,.6]],university:[[-4,6,9,0xffc460,.8],[4,6,9,0xffc460,.8],[0,-6,9,8359423,.6],[7,0,7,0xff9d4d,.5],[-7,0,7,0xff9d4d,.5]],offices:[[-3,3,8,5086719,.9],[4,5,8,5625599,.8],[-7,-2,7,7041791,.7],[7,-2,7,5086719,.6]],lab:[[-3,6,9,4452532,.8],[5,5,8,4966655,.8],[-7,-1,7,4186252,.6],[7,-2,7,8031487,.6]],"coffee-shop":[[0,4,9,0xffa03c,.95],[-5,3,6,0xff6b57,.6],[5,3,6,0xffcf57,.6]],station:[[-4,5,8,0xffc983,.8],[4,5,8,0xffc983,.8],[0,-4,9,0xff8f5a,.5]],"secret-lair":[[0,0,7,0x9a4dff,.8]],"clock-tower":[[0,0,11,0xffb347,.95],[5,5,6,0xff6f91,.5],[-5,5,6,5232352,.5],[5,-5,6,0xb57bff,.5],[-5,-5,6,0xffd24f,.5]],cinema:[[0,6,9,0xff3f8e,1],[-6,2,7,0xb04dff,.8],[6,2,7,0xff5a4f,.8],[0,-6,8,8215551,.5]],"basketball-court":[[0,0,11,0xffd9a0,.6],[0,3,8,0xffb46a,.35]],"banyan-park":[[0,0,9,9305968,.55],[4,4,6,0xffc65c,.6],[-4,3,6,4646576,.5]],museum:[[-4,6,8,0xffd58a,.9],[4,6,8,0xffd58a,.9],[-7,-2,7,0xc77dff,.6],[7,-2,7,0xff8f6b,.6]],"signal-tower":[[0,1,8,0xff5247,.85],[-3,4,6,0xff9b4a,.5]],harbour:[[4,6,8,0xffa24a,.8],[-1,0,8,5233151,.6],[4,-5,7,0xff7a4a,.7]],airport:[[-22,-7.5,15,0xffb866,1.15],[-8,-7.5,15,0xffb866,1.15],[6.8,-10,12,0xcfdcff,.75],[21.6,-8.5,13,0xffc675,1.25],[-29,1,15,0xfff0d4,.6],[-10,3,16,0xfff0d4,.6],[9,3,17,0xfff0d4,.75],[27,2,14,0xfff0d4,.55],[12,-21,9,0xffd9a0,.6],...[-34,-20,-6,8,22,36,50,64,77].map(e=>[e,19.2,13,e>70?0x9fd0ff:0xffe6bd,.4])],"night-market":[[-4,4,6,0xff5f7e,.9],[0,4,6,0xffb63f,.9],[4,4,6,5234881,.8],[-4,-2,6,0xd077ff,.8],[0,-2,6,0xff8c42,.8],[4,-2,6,5941759,.8]]},r1=(e,t)=>`rgba(${e>>16&255},${e>>8&255},${e&255},${t})`;function i1(e){let t=1024,n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`);r.fillStyle=`#000`,r.fillRect(0,0,t,t),r.globalCompositeOperation=`lighter`;let i=t/w_;for(let[t,n,a,o,s]of e){let[e,c,l]=[(t-T_[0]+w_/2)*i,(n-T_[1]+w_/2)*i,a*i],u=r.createRadialGradient(e,c,0,e,c,l);for(let e of[0,.15,.3,.45,.6,.75,.9,1])u.addColorStop(e,r1(o,s*(1-e)**1.5*(1+.4*e)/1.05));r.fillStyle=u,r.fillRect(e-l,c-l,l*2,l*2)}let a=new xt(n);return a.flipY=!1,a.colorSpace=_e,a}function a1(e){let t=new Ee,n=new F;t.setAttribute(`position`,new P(e.flatMap(([e,t,n])=>[e,t,n]),3)),t.setAttribute(`tint`,new P(e.flatMap(([,,,,e])=>n.set(e).convertLinearToSRGB().toArray()),3)),t.setAttribute(`kind`,new P(e.flatMap(([,,,e,,t=0],n)=>[e,t,n*.618%1]),3));let r={value:1},i={value:0},a=new ee({uniforms:{...e1,uHeight:r,uTime:i},vertexShader:`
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
      }`,blending:2,transparent:!0,depthWrite:!1}),o=new b(t,a);o.frustumCulled=!1,o.renderOrder=5;let s=new we;return o.onBeforeRender=e=>{r.value=e.getDrawingBufferSize(s).y},{points:o,move:e=>i.value=e}}var o1=[null,[0xff9a2a,0xffb648],[2059263,8376575],[0xff2a1f,0xffb02a],[0xa03cff,0xff4fb4]];function s1(t,n,r){let i=new ye,a=[...r?.spots??[]],o=[...r?.sparks??[]];e1.uSnow.value=+!!r;let s=t.find(e=>e.id===`airport`);if(s){let e=V.degToRad(s.turn);e1.uField.value.set(...s.position,Math.cos(e),Math.sin(e))}let l=11,u=()=>(l=l*16807%0x7fffffff)/0x7fffffff,d=e=>{let t=V.degToRad(e.turn);return(n,r)=>[e.position[0]+n*Math.cos(t)+r*Math.sin(t),e.position[1]-n*Math.sin(t)+r*Math.cos(t)]},f=[],p=new oe,m=n.rail.getSpacedPoints(300),h=(e,n)=>!m.some(t=>Math.hypot(t.x-e,t.z-n)<2)&&!f.some(t=>Math.hypot(t.elements[12]-e,t.elements[14]-n)<5.5)&&!t.some(t=>{let[r,i]=[e-t.position[0],n-t.position[1]];return t.id===`airport`?r>-46&&r<96&&i>-25&&i<34:Math.hypot(r,i)<(x_(t.id)>13?14:8)}),g=(e,t,n,r)=>{let i=Math.floor(e.getLength()/n);for(let n=0;n<i;n++){let s=(n+.5)/i,c=e.getPointAt(s),l=e.getTangentAt(s),u=r&&n%2?-1:1,[d,m]=[c.x+l.z*t*u,c.z-l.x*t*u];if(!h(d,m))continue;p.position.set(d,0,m),p.rotation.set(0,Math.atan2(c.x-d,c.z-m),0),p.updateMatrix(),f.push(p.matrix.clone());let[g,_]=[V.lerp(d,c.x,.42),V.lerp(m,c.z,.42)];a.push([g,_,8.5,C_,1.05]),o.push([g,3.62,_,3.1,0xffbd6e])}};g(n.ring,2.75,7.5,!0),n.streets.forEach(e=>g(e,1.95,7,!0));let _=nn([new ln(.07,.11,3.7,6).translate(0,1.85,0),new ln(.2,.24,.3,8).translate(0,.15,0),new L(.08,.08,1.15).translate(0,3.7,.5),new L(.34,.08,.6).translate(0,3.74,1.05)]),v=new xe(_,t1(new re({color:4015696,roughness:.6})),f.length);f.forEach((e,t)=>v.setMatrixAt(t,e)),v.frustumCulled=!1,v.castShadow=!0;let y=new c,b=new xe(new L(.28,.08,.52).translate(0,3.66,1.05),y,f.length);f.forEach((e,t)=>b.setMatrixAt(t,e)),b.frustumCulled=!1,i.add(v,b),n.shore.forEach(([e,t,n,r],i)=>{i%5==0&&a.push([n,r,8,2082761,.4]),i%9==4&&h(e,t)&&(a.push([e,t,5,0xffa659,.6]),o.push([e,.7,t,1.5,0xffb56b]))});let x=[],S=[],C=(e,t,n,r=.9)=>{let i=Math.max(3,Math.round(e.distanceTo(t)/r)),a=e;for(let r=1;r<=i;r++){let s=e.clone().lerp(t,r/i);if(s.y-=Math.sin(r/i*Math.PI)*n,S.push(a.x,a.y,a.z,s.x,s.y,s.z),a=s,r===i)break;let c=E_[x.length%E_.length];x.push({at:s,colour:c}),o.push([s.x,s.y-.1,s.z,1.7,c,1])}};for(let e of t){let t=d(e),n=(e,n,r)=>{let[i,a]=t(e,r);return new B(i,n,a)},i=(e,t,r,i,a,s=0)=>{let c=n(e,t,r);o.push([c.x,c.y,c.z,i,a,s])};switch(e.nightOnly||(n1[e.id]??[]).forEach(([n,r,i,o,s])=>a.push([...t(n,r),i,o,s*(e.open?1:.8)])),e.id){case`clock-tower`:for(let e=0;e<8;e++){if(r&&(e<2||e===7))continue;let t=(e+.5)*Math.PI/4,i=n(Math.sin(t)*7.4,3.4,Math.cos(t)*7.4);C(n(Math.sin(t)*1.8,8.6,Math.cos(t)*1.8),i,.9),S.push(i.x,0,i.z,i.x,3.4,i.z)}i(0,17,0,3,0xffa53d);for(let[e,t]of[[2.12,2.12],[-2.12,2.12],[2.12,-2.12],[-2.12,-2.12]])i(e,12.4,t,1.5,0xffc56b);for(let e of[-1.25,1.25])i(e,2.05,2.5,1.6,0xffc56b);break;case`night-market`:for(let e of[-5.9,-2,2,5.9])C(n(e,3.1,-4.6),n(e,3.1,4),.5,.8);for(let e of[-4.8,-.5,4.2])C(n(-6,3.2,e),n(6,3.2,e),.4,.8);break;case`coffee-shop`:C(n(-3.6,2.9,2.6),n(3.6,2.9,2.6),.35,.7),C(n(-3.6,2.9,2.6),n(-5.6,2.6,5.4),.3,.7),C(n(3.6,2.9,2.6),n(5.6,2.6,5.4),.3,.7);break;case`cinema`:for(let e=-4;e<=4;e+=.8)i(e,4.35,4.5,1,e%1.6?0xffd36b:0xff6fae,1);for(let e=1;e<9;e+=.9)i(-3.8,e,4,1,0xff4f9a,1);break;case`banyan-park`:for(let[e,t,n,r]of[[0,7,0,3.5],[-3,6,1,2.6],[3,6.2,-.6,2.7],[.6,6,2.9,2.3]])for(let a=0;a<9;a++){let[o,s]=[u()*6.3,u()*1.3-.45],c=Math.sqrt(1-s*s)*r;i(e+Math.cos(o)*c,t+s*r,n+Math.sin(o)*c,.9,a%3?0xffd27a:0x9dff8a,1)}break;case`basketball-court`:for(let e of[-6,6])i(e,8.75,-4.5,5,0xe9f4ff);break;case`signal-tower`:i(0,21.8,0,3.6,0xff4338,2);for(let e of[8,12,16])i(0,e+.4,1,1.4,0xff6a50);break;case`offices`:for(let e of[-5.6,.4])i(e,15.2,1.5,1.5,0xff5247,2);break;case`harbour`:for(let e of[-6,0,6])i(6.6,1.6,e,1.7,0xffb35c);i(-1,6.2,1.4,1.6,0xff5247,2),i(5,7.8,-4,1.6,0xffd27a);break;case`airport`:for(let e=-39;e<=69;e+=6)for(let t of[14.15,24.25])i(e,.48,t,2.3,e<-30?0xff5a4a:0xffe9c4);for(let e=-36;e<=66;e+=4)i(e,.24,19.2,1.3,e<-28?0xff5a4a:0xf4f8ff);for(let e of[-3.6,-1.8,0,1.8,3.6])i(66.6,.3,19.2+e,2,4849547);for(let e=0;e<12;e++)i(77+Math.cos(e*.5236)*7.8,.3,19.2+Math.sin(e*.5236)*7.8,1.7,4892927);for(let e of[-24.6,-5.2,11])for(let t of[9.6,11.4,13.2,15]){i(e,.24,t,1.2,5963680);for(let n of[-2.7,2.7])t>11&&i(e+n,.3,t,1.5,4892927)}for(let e=0;e<5;e++)for(let t of[-1.4,-.7,0,.7,1.4])i(86+e*3.2,.62,19.2+t*(1-e*.06),2,0xfff6dd,e%2?0:1);for(let e=0;e<4;e++)i(51+e*.85,.36,25.95,1.1,e<2?0xffffff:0xff4b42);i(7.35,19.5,-11.82,2.8,0xff4338,2);for(let e of[-17.35,-12.25])i(e,2.25,-7.25,1.6,0xffc56b);for(let e of[-24.6,-14.8,-5])i(e,5.2,-7.6,2.1,0xffcb7d);for(let e of[18.6,21.6,24.6])i(e,4.3,-9.4,1.8,0xffc470);for(let[e,t]of[[-32.2,-6.2],[1.8,-6.2],[16.4,-5.9]])for(let n of[-.55,0,.55])i(e+n,7.65,t,2.3,0xfff0d4);if(r){for(let e of[-29.6,-10])for(let t=0;t<=18;t++)i(e+t*.55,5.05-Math.abs(Math.sin(t*.7))*.22,-8.1,.8,E_[t%E_.length],+(t%3==0));for(let e=0;e<16;e++)i(-9.2+Math.cos(e*2.4)*.9*(1-e/16),.75+e/16*1.9,-5.4+Math.sin(e*2.4)*.9*(1-e/16),.7,E_[e%E_.length],1);i(-9.2,2.9,-5.4,1.8,0xffd36b)}}}for(let e=0;e<70;e++){let e=n.trees[Math.floor(u()*n.trees.length)];o.push([e.x+u()*2-1,e.y+2.6+u()*1.6,e.z+1.4,1.5,u()>.4?0xd9ff6b:0xffd86b,3])}let w=new xe(new e(.15,7,5),new c({toneMapped:!1}),x.length);x.forEach(({at:e,colour:t},n)=>{w.setMatrixAt(n,new pn().makeTranslation(e.x,e.y-.1,e.z)),w.setColorAt(n,new F(t))}),w.frustumCulled=!1;let T=new ht(new Ee().setAttribute(`position`,new P(S,3)),new tn({color:4869980,transparent:!0,opacity:.45})),ee=a1(o);i.add(w,T,ee.points);let E=t.find(e=>e.id===`home`),D=new we(...E?.position??[0,0]);e1.uHome.value.copy(D);let O=e1.uSnow.value;e1.uLamps.value=i1(a);let k=1,A=[0,1],j=1/0,M=0,te={group:i,dress(){M=(M+1)%o1.length,e1.uWasA.value.copy(e1.uTreeA.value),e1.uWasB.value.copy(e1.uTreeB.value),e1.uWasOwn.value=e1.uTreeOwn.value,e1.uSwap.value=-1;let e=o1[M];e1.uTreeOwn.value=+!e,e&&[e1.uTreeA,e1.uTreeB].forEach((t,n)=>t.value.set(e[n]).convertLinearToSRGB())},climb:e=>void(e1.uSwap.value=e),move:ee.move,thaw:e=>void(e1.uSnow.value=O*e),stage(e,t,n,r=1/0,i){i?e1.uHome.value.set(i.x,i.z):e1.uHome.value.copy(D),k=e,j=r,e1.uTree.value=t,e1.uFlash.value.copy(n),te.set(...A)},set(e,t){A=[e,t],e1.uDark.value=e,e1.uNight.value=e*k,e1.uLit.value=j<1e3?j:t>=1?1e3:V.smoothstep(t,.25,1)*150,y.color.set(0x9aa0a4).lerp(new F(0xffd79a),e*k*(t<.6?0:1)),ee.points.visible=e>.02,w.visible=T.visible=t>.55}};return te}var c1=`#8b5e3c`,l1=`#d42a2f`,u1=`#f4f7fb`,d1=[0,1,2].flatMap(e=>[-.52,.52].map(t=>({x:t,y:.3+e*.1,z:3+e*1.75,late:e*.9+(t>0?.55:0)}))),f1=[[-.12,.36,0],[.12,.36,.5],[-.12,-.34,2.9],[.12,-.34,3.4]];function p1(t=e=>e){let n=new ye,r=t(iu(new re({vertexColors:!0,roughness:.7,emissive:0xffffff,emissiveIntensity:0}))),i=e=>{let t=new pu(fl);return e(t),t.build(r,r).children[0].geometry},a=new ye;a.add(new pe(i(e=>{e.of(`gloss`).soft(1.3,.55,2.2,0,.45,0,`#c4252b`,.4).soft(1.3,1,.3,0,.7,-.95,`#c4252b`,.4).box(1.36,.08,2.1,0,.98,.05,K);for(let t of[-.55,.55])e.of(`metal`).tube([[t,.12,-1.3],[t,.1,.9],[t,.3,1.45],[t,.7,1.45]],.05,K).rod([t,.12,-.6],[t,.5,-.6],.035,K).rod([t,.12,.6],[t,.5,.6],.035,K);e.of(`fabric`).globe(.55,0,1.25,-.55,`#8a5a34`).rod([0,1.6,-.55],[.05,1.95,-.6],.2,`#8a5a34`,.26).of(`paint`).box(.3,.3,.3,.38,1.35,-.6,`#2f7a4b`).box(.32,.06,.32,.38,1.47,-.6,K).box(.26,.34,.26,-.38,1.4,-.5,`#3f6fc0`).box(.28,.36,.06,-.38,1.4,-.5,u1)}),r));let o=new ye;o.position.set(0,1,.3),o.add(new pe(i(e=>{e.of(`fabric`).globe(.44,0,.22,0,l1).of(`paint`).cylinder(.45,.45,.09,0,.1,0,`#2b2f36`,18).box(.14,.11,.05,0,.09,.44,K),e.globe(.23,0,.8,.02,`#d9a07c`).globe(.045,0,.8,.25,`#c9705a`).of(`fabric`).globe(.2,0,.66,.13,u1).globe(.13,-.1,.74,.16,u1).globe(.13,.1,.74,.16,u1),e.of(`gloss`).globe(.026,-.08,.87,.23,`#2b2f36`).globe(.026,.08,.87,.23,`#2b2f36`),e.of(`fabric`).cylinder(.24,.25,.09,0,.92,0,u1,18).rod([0,.98,0],[.12,1.38,-.18],.22,l1,.03).globe(.08,.13,1.39,-.2,u1),e.rod([-.34,.42,.05],[-.28,.2,.5],.12,l1,.1).globe(.12,-.28,.19,.52,u1).globe(.09,-.27,.18,.6,`#2b2f36`)}),r));let s=new ye;s.position.set(.34,.45,.02),s.add(new pe(i(e=>e.of(`fabric`).rod([0,0,0],[.12,.5,.05],.12,l1,.1).globe(.12,.13,.52,.05,u1).globe(.1,.15,.62,.05,`#2b2f36`)),r)),o.add(s),a.add(o),n.add(a);let l=(e,t)=>{let i=new xe(e,r,t);return i.frustumCulled=!1,i.instanceMatrix.setUsage(k),n.add(i),i},u=l(i(e=>e.of(`fabric`).pillow(.36,.42,1,0,0,0,c1,0,.5).globe(.09,0,.12,-.5,u1).of(`gloss`).box(.4,.07,.12,0,.02,.2,`#b5262b`).globe(.05,0,-.18,.28,K)),6),d=l(i(e=>{e.of(`fabric`).rod([0,0,0],[0,.4,.2],.12,c1,.09).pillow(.2,.2,.42,0,.45,.34,c1,.2,.5).of(`gloss`).globe(.045,0,.42,.55,`#2b2f36`).globe(.024,-.09,.52,.34,`#1b1d20`).globe(.024,.09,.52,.34,`#1b1d20`);for(let t of[-1,1])e.of(`fabric`).rod([t*.08,.52,.2],[t*.24,.58,.14],.05,c1,.015,6).of(`wood`).tube([[t*.06,.55,.2],[t*.25,.8,.1],[t*.22,1.05,.2]],.025,`#d9c29a`).rod([t*.22,.77,.12],[t*.36,.92,.26],.02,`#d9c29a`).rod([t*.24,.92,.15],[t*.34,1.05,.05],.016,`#d9c29a`)}),6),f=l(i(e=>e.of(`fabric`).rod([0,.04,0],[0,-.34,0],.085,c1,.05,8)),24),p=l(i(e=>e.of(`fabric`).rod([0,.02,0],[0,-.3,0],.048,`#74492d`,.035,7).of(`gloss`).rod([0,-.29,0],[0,-.36,.02],.045,`#2b2f36`,.05,7)),24),m=new pe(new e(.08,10,8),new c({color:0xff3a30,toneMapped:!1}));n.add(m);let h=new Float32Array(168),g=new ht(new Ee().setAttribute(`position`,new rn(h,3)),new tn({color:7028002}));g.frustumCulled=!1,n.add(g);let[_,v,y,b]=[0,1,2,3].map(()=>new oe),x=(e,t,n,r)=>(e.updateMatrix(),t&&e.matrix.premultiply(t),n.setMatrixAt(r,e.matrix),e.matrix),S=new B,C=!1,[w,T]=[0,0];return{group:n,carry(e){C=e,o.scale.x=e?-1:1},hand:e=>s.localToWorld(e.set(.15,.62,.05)),pose(e,t,n){w+=V.clamp(e-T,0,.1)*(4.2+t*3.6),T=e,d1.forEach(({x:n,y:r,z:i,late:a},o)=>{let s=w+a;_.position.set(n,r+.55+Math.sin(s)*.13*(.35+t*.65),i+Math.cos(s)*.05),_.rotation.set(Math.cos(s)*.17*(.3+t*.7),0,Math.sin(s*.5)*.03);let c=x(_,null,u,o);v.position.set(0,.12,.42),v.rotation.set(-Math.cos(s+.5)*.2*(.4+t*.6)+.06,Math.sin(e*.7+o)*.12,0);let l=x(v,c,d,o);o===5&&m.position.copy(S.set(0,.44,.6).applyMatrix4(l)),f1.forEach(([e,n,r],i)=>{let a=Math.sin(s+r);y.position.set(e,-.14,n),y.rotation.set(-a*(.3+.62*t)-(n>0?.25:-.2)*t,0,0);let l=x(y,c,f,o*4+i);b.position.set(0,-.33,0),b.rotation.set((n>0?1:.8)*Math.max(0,Math.cos(s+r))*(.5+.85*t)+.12,0,0),x(b,l,p,o*4+i)})});for(let e of[u,d,f,p])e.instanceMatrix.needsUpdate=!0;a.rotation.set(Math.sin(e*1.7)*.03,0,Math.sin(e*1.15)*.05),a.position.y=Math.sin(e*1.7+1)*.06,o.rotation.set(Math.sin(e*2.1)*.04,Math.sin(e*.6)*.2*n,Math.sin(e*1.3)*.05),C?s.rotation.set(.15,0,-.62+Math.sin(e*1.9)*.07):s.rotation.set(.5*(1-n),0,V.lerp(-1.5,-.25+Math.sin(e*8.5)*.42,n));let r=0;for(let t of[-1,1]){let n=(n,r)=>r===0?V.lerp(t*.18,t*.5,Math.min(1,n*1.6)):r===1?1.2+a.position.y*(1-n)-Math.sin(n*Math.PI)*(.16+.06*Math.sin(e*9))+Math.sin(n*13-e*11)*.03+n*.12:.9+n*5.9;for(let e=0;e<14;e++)for(let t of[e,e+1])for(let e=0;e<3;e++)h[r++]=n(t/14,e)}g.geometry.attributes.position.needsUpdate=!0}}}function m1(e=260,t=.7){let[n,r]=[new Float32Array(e*3),new Float32Array(e*2).fill(-100)],i=new Ee().setAttribute(`position`,new rn(n,3)).setAttribute(`born`,new rn(r,2)),a={uTime:{value:0},uHeight:{value:1},uSize:{value:t}},o=new b(i,new ee({uniforms:a,vertexShader:`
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
      }`,blending:2,transparent:!0,depthWrite:!1}));o.frustumCulled=!1,o.renderOrder=7;let s=new we;o.onBeforeRender=e=>a.uHeight.value=e.getDrawingBufferSize(s).y;let c=0;return{points:o,drop(t,a,o){for(let e=0;e<3;e++)n[c*3+e]=t.getComponent(e)+(Math.random()-.5)*2*a;r[c*2]=o,r[c*2+1]=Math.random(),c=(c+1)%e,i.attributes.position.needsUpdate=i.attributes.born.needsUpdate=!0},move:e=>a.uTime.value=e}}var h1=.62,g1=2/1.62,_1=e=>{let t=2/1.62,n=V.clamp(e,0,1);return n<h1?t*n:t*(n-(n-h1)**2/.76)},v1=7.5,y1=5,b1=1.15,x1=.4,S1=class{stops;group=new ye;hit;guest=null;sleigh;trail=m1();gift;round=0;began=0;legs;last=-1;bank=0;heading=0;looped=-10;now=0;dropped=!1;constructor(e,t){this.stops=e,this.sleigh=p1(t),this.sleigh.group.scale.setScalar(b1),this.hit=new pe(new L(5,5,11),new c({visible:!1})),this.hit.position.set(0,1,2.6),this.hit.userData.santa=!0,this.sleigh.group.add(this.hit);let n=new pu(fl).of(`paint`).box(.7,.6,.7,0,0,0,`#c62f36`).box(.12,.62,.72,0,0,0,K).box(.72,.62,.12,0,0,0,K).globe(.12,-.1,.68,0,K).globe(.12,.1,.68,0,K),r=t(iu(new re({vertexColors:!0,roughness:.6})));this.gift=n.build(r,r),this.gift.visible=!1,this.group.add(this.sleigh.group,this.trail.points,this.gift),this.plan()}plan(){let e=this.stops[this.round*3%this.stops.length],t=(e,t,n)=>new B(e,t,n),n=t(8,31,-58),r=t(e.x,e.top+2.6,e.z),i=this.round%2?-1:1;this.legs={stop:e,down:new gt([n,t(8-i*52,27,-36),t(8-i*62,24,8),t((e.x-i*40)/2,Math.max(19,e.top+8),Math.max(30,e.z+22)),t(e.x-i*7,e.top+5,e.z+5),r],!1,`centripetal`),off:new gt([r,t(e.x+i*8,e.top+5,e.z-2),t((e.x+i*52)/1.6,22,e.z/2+6),t(8+i*60,27,-20),t(8+i*34,31,-52),n],!1,`centripetal`),downFor:0,offFor:0},this.legs.downFor=this.legs.down.getLength()/v1*g1,this.legs.offFor=this.legs.off.getLength()/v1*g1,this.dropped=!1}greet(){this.now-this.looped>3.4&&(this.looped=this.now)}again(){this.began=this.now,this.plan()}get position(){return this.sleigh.group.position}carry(e){this.sleigh.carry(e)}hand(e){return this.sleigh.group.updateMatrixWorld(),this.sleigh.hand(e)}move(e){let t=this.sleigh.group;this.began||=e-9;let n=Math.min(.1,Math.max(0,e-this.now));this.now=e;let r=new B,i=1,a=V.smoothstep(Math.sin(e*.45),.25,.6),{down:o,off:s,downFor:c,offFor:l,stop:u}=this.legs,d=e-this.began,f=this.guest?.(t.position,r)||0;if(t.scale.setScalar(b1*(f||1)),f)a=1;else if(d<c){let e=_1(d/c);o.getPointAt(e,t.position),r.copy(t.position).add(o.getTangentAt(e)),i=V.lerp(x1,1,V.smoothstep(c-d,0,4))}else if(d<c+y1){let n=(d-c)/y1;t.position.copy(o.getPointAt(1)),t.position.y+=Math.sin(n*Math.PI*2)*Math.sin(n*Math.PI)*.45;let l=V.smootherstep(n,0,1);r.copy(o.getTangentAt(1)).lerp(s.getTangentAt(0),l).add(t.position),i=x1,a=1,this.deliver(n,u,e)}else{let n=1-_1(1-Math.min(1,(d-c-y1)/l));s.getPointAt(n,t.position),r.copy(t.position).add(s.getTangentAt(n)),i=V.lerp(x1,1,V.smoothstep(d-c-y1,0,3)),this.gift.visible=!1,n>=1&&(r.copy(t.position).add(s.getTangentAt(1)),this.round++,this.began=e,this.plan())}let p=Math.atan2(r.x-t.position.x,r.z-t.position.z),m=Math.atan2(Math.sin(p-this.heading),Math.cos(p-this.heading));this.heading=p,n&&(this.bank+=(V.clamp(-m/n*.55,-.42,.42)-this.bank)*Math.min(1,n*2.5)),t.lookAt(r),t.rotateZ(this.bank);let h=(e-this.looped)/2.8;if(h<1){let e=V.smootherstep(h,0,1)*Math.PI*2,n=new B(0,0,1).applyQuaternion(t.quaternion);t.position.addScaledVector(n,Math.sin(e)*5.5).add(new B(0,(1-Math.cos(e))*5.5,0)),t.rotateX(-e),a=1}this.sleigh.pose(e,i,a);let g=1/(h<1?85:20+i*34);for(e-this.last>1&&(this.last=e);this.last<e;)this.last+=g,t.updateMatrixWorld(),this.trail.drop(new B((Math.random()-.5)*1.2,.1,-1.4+(Math.random()<.3?5*Math.random():0)).applyMatrix4(t.matrixWorld),.35,e);this.trail.move(e)}deliver(e,t,n){let r=(e-.3)/.34;if(this.gift.visible=r>0&&r<1,this.gift.visible&&(this.gift.position.set(t.x,V.lerp(t.top+2.7,t.top-.3,r**1.7),t.z),this.gift.rotation.set(r*1.3,r*5,0),this.gift.scale.setScalar(1.15-.45*Math.max(0,r-.7)/.3)),r>=1&&!this.dropped){this.dropped=!0;for(let e=0;e<46;e++)this.trail.drop(new B(t.x,t.top+.5,t.z),1.3,n+Math.random()*.25)}}},C1=[{h:0,sky:1385020,fog:1385020,sun:0x9db4ea,sunPower:1,fill:8360912,fillPower:1.05},{h:5,sky:2043207,fog:2043207,sun:0x9fb4e0,sunPower:1,fill:8820684,fillPower:1.05},{h:6.5,sky:0xd9b7a0,fog:0xd9b7a0,sun:0xffc793,sunPower:2.4,fill:0xd6cfd0,fillPower:1.3},{h:9,sky:0xc4d6de,fog:0xc4d6de,sun:0xfff3df,sunPower:3.1,fill:0xdfe9ee,fillPower:1.7},{h:15.5,sky:0xc4d6de,fog:0xc4d6de,sun:0xfff3df,sunPower:3.1,fill:0xdfe9ee,fillPower:1.7},{h:17.9,sky:9274516,fog:9274516,sun:0xffc08a,sunPower:2.7,fill:0xaebbd6,fillPower:1.75},{h:18.5,sky:4672095,fog:4672095,sun:0xffa877,sunPower:1.5,fill:9411773,fillPower:1.3},{h:19.2,sky:1779524,fog:1779524,sun:0x9db4ea,sunPower:1,fill:8623568,fillPower:1.05},{h:24,sky:1385020,fog:1385020,sun:0x9db4ea,sunPower:1,fill:8360912,fillPower:1.05}],w1=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Colombo`,hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`});function T1(e=new Date){let t=w1.format(e),[n,r]=t.split(`:`).map(Number);return{text:t,hour:n+r/60}}var E1=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Colombo`,day:`numeric`,month:`numeric`,year:`numeric`});function e0(e=new Date){let[t,n,r]=E1.format(e).split(`/`).map(Number);return{day:t,month:n,year:r}}function t0(e){return e===`live`?T1().hour:{evening:18.05,day:11,night:21.5}[e]}var n0=e=>e>=18.5||e<6;function r0(e){let t=C1.findIndex(t=>t.h>e),n=C1[t===-1?C1.length-1:t],r=C1[Math.max(0,(t===-1?C1.length:t)-1)],i=n.h===r.h?0:(e-r.h)/(n.h-r.h),a=(e,t)=>new F(e).lerp(new F(t),i),o=n0(e),s=V.clamp((e-6)/12.5,0,1),c=o?new B(-40,80,45):new B(Math.cos(s*Math.PI)*90,30+Math.sin(s*Math.PI)*70,48),l=V.smoothstep(e,16.6,18.2),u=1-V.smoothstep(e,5.6,7);return{sky:a(r.sky,n.sky),sun:a(r.sun,n.sun),sunPower:V.lerp(r.sunPower,n.sunPower,i),fill:a(r.fill,n.fill),fillPower:V.lerp(r.fillPower,n.fillPower,i),sunAt:c,glow:Math.max(l,u)}}function i0(e=new Date){let{month:t,day:n}=e0(e);return t===12||t===1&&n<=6}var a0=`#1f5f3c`,o0=`#2f7a4b`,s0=`#f4f7fb`,c0=`#dcb863`,l0=[`#d8322f`,`#e8b53a`,`#3f7fd0`,`#c9417f`,`#f1ede0`],u0=[0xff4f4f,0xffc24a,5628042,5941759,0xff7ac8],d0={x:-3.2,z:4,tall:9.4,wide:2.9},f0={x:3,z:4.9,size:1.45};function p0(e,t,n,r,i=!0){let a=t*.1;e.of(`wood`).cylinder(n*.08,n*.11,a*1.6,0,0,0,G,10).of(`leaf`);for(let i=0;i<r;i++){let o=i/r,s=a+(t-a)*o,c=n*(1-o)**.92,l=(t-a)/r*1.75;e.at(0,s,0,i*23,e=>{e.of(`leaf`).cylinder(c*.3,c*.9,Math.min(l,t-s),0,0,0,i%2?a0:`#1b5636`,13);let r=Math.round(9+13*(1-o));for(let t=0;t<r;t++){let i=t/r*Math.PI*2,[a,s]=[Math.cos(i),Math.sin(i)];e.rod([a*c*.62,l*.36,s*c*.62],[a*c*1.08,-l*.07,s*c*1.08],n*.085*(1-o*.5),t%2?o0:a0,.01,5)}})}if(i)for(let i=0;i<r*6;i++){let o=(i+.5)/(r*6),s=i*2.4,c=n*(1-o)**.92*.93+n*.03;e.of(`gloss`).globe(n*.055,Math.cos(s)*c,a+(t-a)*o+t*.02,Math.sin(s)*c,l0[i%l0.length])}e.of()}function m0(e,t,n,r,i,a){e.of(`gloss`);for(let o=0;o<5;o++){let s=Math.PI/2+o*Math.PI*2/5;e.rod([n,r,i],[n+Math.cos(s)*t,r+Math.sin(s)*t,i],t*.3,a,.01,6)}e.of()}function h0(e,t,n,r,i,a,o,s){e.at(t,0,n,s,e=>{e.of(`paint`).box(r,i,r,0,0,0,a).box(r*.16,i+.02,r+.02,0,0,0,o).box(r+.02,i+.02,r*.16,0,0,0,o);for(let t of[-1,1])e.globe(r*.13,t*r*.13,i+r*.1,0,o);e.of()})}function g0(e,t,n,r,i,a,o=0){e.at(t,o,n,i,e=>{let t=e=>e*r;e.of(`paint`).globe(t(.62),0,t(.5),0,s0).globe(t(.45),0,t(1.32),0,s0).globe(t(.32),0,t(1.95),0,s0);for(let n of[1.12,1.34,1.56])e.globe(t(.045),0,t(n),t(.44-Math.abs(n-1.32)*.28),q);for(let n of[-1,1])e.globe(t(.045),t(n*.11),t(2.03),t(.29),q),e.of(`wood`).rod([t(n*.36),t(1.45),0],[t(n*.95),t(1.85),t(.1)],t(.035),G,t(.02),6).rod([t(n*.78),t(1.74),t(.07)],[t(n*.8),t(1.98),t(.1)],t(.02),G,t(.012),5).of(`paint`);e.rod([0,t(1.94),t(.28)],[0,t(1.9),t(.62)],t(.06),`#e8792b`,.004,8),e.of(`fabric`).cylinder(t(.33),t(.35),t(.15),0,t(1.62),0,a,18).box(t(.15),t(.5),t(.07),t(.2),t(1.2),t(.38),a),e.of(`paint`).cylinder(t(.42),t(.42),t(.05),0,t(2.18),0,q,18).cylinder(t(.25),t(.27),t(.4),0,t(2.2),0,q,18).cylinder(t(.275),t(.275),t(.08),0,t(2.23),0,a,18).of()})}function _0(e,t,n,r,i,a,o,s=`hood`,c=0){e.at(t,c,n,r,e=>{let t=e=>e*i;if(e.of(`fabric`).turned([[0,0],[.24,0],[.22,.12],[.15,.5],[.16,.72],[.09,.8],[0,.82]].map(([e,n])=>[t(e),t(n)]),0,0,0,a,14),e.turned([[.25,.02],[.2,.35],[.185,.72],[.08,.81]].map(([e,n])=>[t(e),t(n)]),0,0,t(-.035),o,14),e.of(`paint`).globe(t(.105),0,t(.89),t(.01),`#c48a62`),(s===`veil`||s===`hood`)&&e.of(`fabric`).globe(t(.125),0,t(.915),t(-.035),o),s===`crown`&&e.of(`metal`).cylinder(t(.12),t(.1),t(.1),0,t(.96),0,K,10).of(`gloss`).box(t(.13),t(.11),t(.11),0,t(.5),t(.2),K),s===`angel`){for(let n of[-1,1])e.of(`paint`).pillow(t(.42),t(.62),t(.06),n*t(.27),t(.62),t(-.12),J,0,.5);e.of(`metal`).cylinder(t(.13),t(.13),t(.02),0,t(1.05),0,K,16)}else for(let n of[-1,1])e.of(`fabric`).rod([n*t(.14),t(.68),0],[n*t(.05),t(.52),t(.19)],t(.045),a,t(.04),8);e.of()})}function v0(e,t,n,r,i,a,o){e.at(t,0,n,r,e=>{let t=e=>e*i;e.of(`fabric`).pillow(t(.46),t(.5),t(1),0,t(.62),0,a,0,.5);for(let n of[-1,1])for(let r of[-1,1])e.rod([n*t(.14),0,r*t(.32)],[n*t(.14),t(.45),r*t(.3)],t(.05),o===`sheep`?q:a,t(.07),7);e.rod([0,t(.75),t(.42)],[0,t(1),t(.62)],t(.15),a,t(.12),9).pillow(t(.25),t(.27),t(.44),0,t(1.02),t(.76),o===`sheep`?q:a,.25,.5);for(let n of[-1,1])o===`ox`?e.of(`paint`).rod([n*t(.1),t(1.13),t(.62)],[n*t(.27),t(1.3),t(.66)],t(.035),J,.004,6).of(`fabric`):e.rod([n*t(.08),t(1.12),t(.6)],[n*t(o===`donkey`?.13:.2),t(o===`donkey`?1.42:1.08),t(.55)],t(.045),a,t(.015),6);e.of()})}function y0(e){e.of(`stone`).soft(4.7,.16,3.3,0,0,.25,`#b9a37c`,.3).of(`wood`);for(let t of[-1.75,1.75])for(let n of[-.95,.75])e.rod([t,.1,n],[t,1.75,n],.075,G);for(let t=0;t<9;t++)e.box(.36,1.62+t%2*.05,.05,-1.6+t*.4,.12,-.98,t%3?W:G);for(let t of[-1.75,1.75])for(let n=0;n<3;n++)e.box(.05,.3,1.6,t,.2+n*.36,-.1,n%2?W:G);e.box(3.7,.1,.1,0,1.72,.75,G);for(let t of[-1,1])for(let n=0;n<9;n++)e.of(`fabric`).tilted(.46,.1,1.42,-1.92+n*.48,2.12+n%2*.025,-.1+t*.6,t*.62,n%2?c0:`#c9a352`);e.of(`fabric`).rod([-2.15,2.52,-.1],[2.15,2.52,-.1],.09,`#b98f42`);for(let t=0;t<40;t++)e.of(`leaf`).fronds(3,.22,.025,(e.random()-.5)*3.4,.17,(e.random()-.35)*1.9,c0,.6);e.at(0,.16,.42,0,e=>{e.of(`wood`).tilted(.72,.28,.04,0,.36,.17,.4,W).tilted(.72,.28,.04,0,.36,-.17,-.4,W);for(let t of[-.3,.3])e.rod([t,0,-.2],[t,.4,.16],.03,G).rod([t,0,.2],[t,.4,-.16],.03,G);e.of(`fabric`).pillow(.7,.18,.34,0,.4,0,c0,0,.5).pillow(.42,.16,.2,.05,.52,0,`#ffffff`,0,.6).of(`paint`).globe(.085,-.2,.58,0,`#d39a72`).of()}),_0(e,-.62,.3,50,1.05,`#f3eee2`,`#3a73c4`,`veil`,.16),_0(e,.66,.22,-50,1.28,`#8a6a48`,`#6a4a30`,`hood`,.16),v0(e,-1.2,-.42,40,.8,`#8c5a38`,`ox`),v0(e,1.22,-.45,-40,.8,`#8f8d8c`,`donkey`),_0(e,-1.75,1.35,120,1.15,`#a9713f`,`#5f7f45`),e.of(`wood`).tube([[-1.5,.1,1.55],[-1.5,1.25,1.55],[-1.42,1.42,1.55],[-1.32,1.34,1.55]],.025,G).of(),v0(e,-.95,1.5,65,.55,J,`sheep`),v0(e,-2.1,.5,60,.48,J,`sheep`),_0(e,1.25,1.35,-130,1.2,`#b5322c`,`#7d2a78`,`crown`),_0(e,1.75,1.05,-115,1.2,`#2f7f6d`,`#c9973a`,`crown`),_0(e,2.15,.6,-100,1.2,`#35509a`,`#a8432f`,`crown`),_0(e,0,.45,0,.72,J,`#f4e3b4`,`angel`,2.5),m0(e,.42,0,3.75,-.1,`#ffd35a`)}function b0(e,t){let n=new ye;n.position.copy(e),n.rotation.y=V.degToRad(t+10);let r=t1(iu(new re({vertexColors:!0,roughness:.6})),.2),i=e=>{let t=new pu(fl).of(`paint`);return e(t),t.build(r,r)},a=i(e=>{e.box(1.12,.2,1.12,0,0,0,`#b3262d`).box(.18,.21,1.14,0,0,0,K).box(1.14,.21,.18,0,0,0,K);for(let t of[0,1,2,3])e.at(0,.2,0,t*90+45,e=>e.tube([[0,0,0],[.2,.2,0],[.4,.1,0],[.2,.02,0],[0,0,0]],.045,K))});n.add(i(e=>e.box(1,.75,1,0,0,0,`#c8323a`).box(.18,.76,1.02,0,0,0,K).box(1.02,.76,.18,0,0,0,K).box(.9,.02,.9,0,.75,0,`#ffe7a8`)),a);let o=m1(120,.42),s=new ye;s.add(n,o.points);let c=0,l=-100;return{group:s,at:e.clone().setY(.6),open(){l=c;for(let t=0;t<70;t++)o.drop(e.clone().add(new B(0,.9+Math.random()*1.6,0)),.55,c+.15+Math.random()*.9)},move(e){c=e,o.move(e);let t=e-l,n=V.smootherstep(t,0,1.5),r=l<0||t<0?Math.max(0,Math.sin(e*1.3))**14*Math.sin(e*34)*.03:0;a.position.set(n*.92,.75+Math.sin(n*Math.PI)*1.5-n*.42,n*.1),a.rotation.set(0,n*5.4,r-n*1.05)}}}function x0(){let e=new Float32Array((ou?800:1500)*3),t=new pu;for(let n=0;n<e.length;n++)e[n]=t.random();let n=new Ee().setAttribute(`position`,new rn(e,3)),r={uTime:{value:0},uMiddle:{value:new B},uHeight:{value:1},uShare:{value:1},uTone:{value:new F(1,1,1)}},i=new we,a=new ye,o=[0,1].map(()=>{let e={uBox:{value:100},uPart:{value:1}},t=new b(n,new ee({uniforms:{...r,...e},vertexShader:`
        uniform float uTime, uBox, uHeight, uShare, uPart; uniform vec3 uMiddle; varying float vShow;
        void main() {
          float own = fract(position.x * 91.7);
          vec3 box = uBox * vec3(1.15, 0.6, 1.15);
          vec3 p = position;
          p.y = fract(p.y - uTime * (0.028 + own * 0.022));
          p.xz += vec2(uTime * 0.006 + sin(uTime * (0.4 + own * 0.5) + own * 40.0) * 0.012, cos(uTime * 0.37 + own * 60.0) * 0.012);
          // Each flake has a place in the city, and is drawn in the box around the camera's view
          p.xz = fract(p.xz - uMiddle.xz / box.xz + 0.5) - 0.5;
          float edge = 1.0 - smoothstep(0.42, 0.5, max(abs(p.x), abs(p.z)));
          vec3 at = vec3(uMiddle.x + p.x * box.x, (p.y - 0.06) * box.y, uMiddle.z + p.z * box.z);
          vec4 view = viewMatrix * vec4(at, 1.0);
          gl_Position = projectionMatrix * view;
          gl_PointSize = clamp(uBox * (0.002 + own * 0.0024) * projectionMatrix[1][1] * uHeight * 0.5 / max(-view.z, 0.1), 1.5, uHeight * 0.014);
          vShow = uPart * edge * step(fract(position.z * 57.3), uShare) * smoothstep(0.0, 0.08, p.y) * (1.0 - smoothstep(0.9, 1.0, p.y)) * smoothstep(uBox * 0.03, uBox * 0.12, -view.z);
          if (vShow < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,fragmentShader:`
        uniform vec3 uTone; varying float vShow;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          gl_FragColor = vec4(uTone, 0.85 * vShow * smoothstep(1.0, 0.35, d));
        }`,transparent:!0,depthWrite:!1}));return t.frustumCulled=!1,t.renderOrder=6,t.onBeforeRender=e=>r.uHeight.value=e.getDrawingBufferSize(i).y,a.add(t),{points:t,own:e}});return{flakes:a,u:r,reach:e=>{let t=Math.log2(V.clamp(e*1.5,26,230)/26),n=Math.floor(t),r=t-n;o.forEach(({points:e,own:t},i)=>{let a=(n&1)===i?n:n+1;t.uBox.value=26*2**a;let o=a===n?1-r:r;t.uPart.value=Math.sqrt(o),e.visible=o>.01})}}}function S0(e,t){let n=e.find(e=>e.id===`clock-tower`);if(!i0()||!n)return null;let r=new ye,i=[],a=[],o=t1(iu(new re({vertexColors:!0,roughness:.8})),.55),s=e=>{let t=new pu(fl);return e(t),t.build(o,o)},c=(e,t)=>{let n=s(t);return n.position.set(e.position[0],.1,e.position[1]),n.rotation.y=V.degToRad(e.turn),r.add(n),n.updateMatrixWorld(),(e,t,r)=>new B(e,t,r).applyMatrix4(n.matrixWorld)},{x:l,z:u,tall:d,wide:f}=d0,p=c(n,e=>{e.at(l,0,u,0,e=>{e.of(`stone`).cylinder(1.5,1.6,.28,0,0,0,`#a8362e`,24).of(),p0(e,d,f,9),m0(e,.75,0,d+.5,0,`#ffcf4a`);for(let[t,n,r,i,a,o,s]of[[-1.5,2.2,.8,.6,`#c62f36`,K,12],[-.6,2.6,.6,.75,`#2f7a4b`,J,-14],[.6,2.6,.85,.5,`#e8b53a`,`#c62f36`,24],[1.6,2.1,.7,.7,`#3f6fc0`,J,-8],[2.4,1.2,.6,.45,`#c9417f`,K,30],[-2.4,1.3,.65,.5,J,`#c62f36`,5]])h0(e,t,n,r,i,a,o,s)}),e.at(f0.x,0,f0.z,6,e=>{e.scaled(f0.size,y0)}),g0(e,-.45,6.9,.95,4,`#c62f36`),g0(e,-1.5,7.3,.62,16,`#2f7a4b`),g0(e,-6.7,1.6,1,-25,`#3f6fc0`)});for(let e=0;e<110;e++){let t=(e+.5)/110,n=f*(1-t)**.92+.12,r=t*Math.PI*2*8,i=p(l+Math.cos(r)*n,d*.1+d*.9*t+.1,u+Math.sin(r)*n);a.push([i.x,i.y,i.z,.85,u0[e%u0.length],4])}let m=p(l,d+.5,u+.1);a.push([m.x,m.y,m.z,4.5,0xffd35a,4]);let h=p(l,0,u+1.5);i.push([h.x,h.z,8,0xffb648,.5]);let g=p(f0.x,.1+3.75*f0.size,f0.z);a.push([g.x,g.y,g.z,2.6,0xffe08a]);let _=p(f0.x+.05,1.3,f0.z+.7);a.push([_.x,_.y,_.z,1.1,0xffb860]),i.push([_.x,_.z,5.5,0xffa23c,.5]);let v=b0(p(.55,.02,7.15),n.turn);r.add(v.group);let y=e.find(e=>e.id===`home`);if(y){let e=c(y,e=>g0(e,-1.1,4.7,.72,10,`#c62f36`,.1)),t=(t,n)=>{let r=Math.round(Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2])/.42);for(let i=0;i<=r;i++){let o=i/r,s=e(t[0]+(n[0]-t[0])*o,t[1]+(n[1]-t[1])*o-i%2*.12,t[2]+(n[2]-t[2])*o);a.push([s.x,s.y,s.z,.6,u0[i%u0.length],1])}};t([-6,6.12,2.74],[.4,6.12,2.74]),t([-6.06,6.2,2.6],[-6.06,8.55,-1.6]),t([.48,6.2,2.6],[.48,8.55,-1.6]),t([0,4,1.98],[5.4,4,1.98])}let b=new S1([`home`,`school`,`cinema`,`coffee-shop`,`museum`,`lab`,`station`,`offices`,`university`].flatMap(n=>{let r=e.find(e=>e.id===n),i=r&&t(n);return r&&i?[{x:r.position[0],z:r.position[1],top:i}]:[]}),e=>t1(e,0,.55));r.add(b.group);let{flakes:x,u:S,reach:C}=x0();return r.add(x),{group:r,spots:i,sparks:a,santa:b,gift:v,tree:new bt(p(l,0,u),p(l,d,u)),crib:p(f0.x,1.6,f0.z),move(e){S.uTime.value=e,v.move(e),b.move(e)},follow(e,t,n,r,i){S.uShare.value=i,x.visible=!n,C(e.distanceTo(t)),S.uMiddle.value.copy(t).setY(0),S.uTone.value.setRGB(1-r*.12,1-r*.08,1)}}}var C0=[`The tree is up. Everything after this counts as decorating.`,`Call someone you have been meaning to call. It takes five minutes and lasts all week.`,`A tip for December: hide one biscuit from yourself. You will be so pleased later.`,`Something small you made is worth more than something big you ordered.`,`If the lights are tangled, sit down first. Then blame last year.`,`Good things are often built after everyone else has gone to sleep. So is Christmas.`,`Say thank you to someone who fixes things. Nobody notices when it works.`,`Play one old song today, all the way to the end.`,`You are allowed to leave one thing unfinished. The city is, too.`,`Send a photo to someone who is in it.`,`The best present I know is an afternoon with no plan.`,`Halfway there. Go on, have the cake.`,`Every snowman here was put up by hand. None of them has complained about the heat.`,`Look up tonight. Some of those lights left home before you were born.`,`Wrap it badly. They will know it was you.`,`Ask someone older how they spent Christmas when they were small.`,`Save your work. Then close the laptop.`,`Leave a chair free. Somebody always turns up.`,`Kindness needs no charger.`,`Five days to go, and no, you have not forgotten anything important.`,`Share the last piece. Or eat it quietly in the kitchen. I won't tell.`,`If the year was hard, you still got here. That counts.`,`Tonight, turn off one screen and switch on one string of lights.`,`Nearly midnight. Stay up for this one.`,`Merry Christmas. Thank you for coming to my city.`];function w0(e,t,n,r,i){let a=document.createElement(`canvas`),o=a.getContext(`2d`,{willReadFrequently:!0}),s=`96px ${t}`;o.font=s,a.width=Math.ceil(o.measureText(e).width)+60,a.height=190,o.font=s,o.textBaseline=`middle`,o.fillText(e,30,95);let[c,l]=[a.width,a.height],{data:u}=o.getImageData(0,0,c,l),d=new Uint8Array(c*l),[f,p,m,h,g]=[c,0,l,0,0];for(let e=1;e<l-1;e++)for(let t=1;t<c-1;t++)u[(e*c+t)*4+3]>120&&(d[e*c+t]=1,g++,f=Math.min(f,t),p=Math.max(p,t),m=Math.min(m,e),h=Math.max(h,e));let _=Math.min(n/Math.max(1,p-f),r/Math.max(1,h-m)),[v,y]=[(f+p)/2,(m+h)/2],b=(e,t)=>({x:(e-v)*_,y:(y-t)*_}),x=E0(T0(d.slice(),c,l),c),S=Math.max(2.3,Math.sqrt(g/i)),C=[];for(let e=0,t=m;t<=h;t+=S*.87,e++)for(let n=f+e%2*S*.5;n<=p;n+=S){if(!d[Math.round(t)*c+Math.round(n)])continue;let[e,r]=[0,1/0];for(let i=0;i<x.length;i+=2){let a=(x[i].x-n)**2+(x[i].y-t)**2;a<r&&([r,e]=[a,i])}C.push({...b(n,t),at:e/Math.max(1,x.length-1)})}return{dots:C,path:x.map(e=>({...b(e.x,e.y),lift:e.lift})),gap:S*_}}function T0(e,t,n){let r=[-t,-t+1,1,t+1,t,t-1,-1,-t-1];for(let i=!0;i;){i=!1;for(let a of[0,1]){let o=[];for(let i=1;i<n-1;i++)for(let n=1;n<t-1;n++){let s=i*t+n;if(!e[s])continue;let c=r.map(t=>e[s+t]),l=c.reduce((e,t)=>e+t,0);if(l<2||l>6)continue;let u=0;for(let e=0;e<8;e++)!c[e]&&c[(e+1)%8]&&u++;u===1&&((a?c[0]*c[2]*c[6]||c[0]*c[4]*c[6]:c[0]*c[2]*c[4]||c[2]*c[4]*c[6])||o.push(s))}for(let t of o)e[t]=0;o.length&&(i=!0)}}return e}function E0(e,t){let n=new Set;e.forEach((e,t)=>e&&n.add(t));let r=e=>{let r=0;for(let i of[-1,0,1])for(let a of[-1,0,1])(a||i)&&n.has(e+i*t+a)&&r++;return r},i=[],a=-1,[o,s]=[1,0];for(;n.size;){let e=-1,c=1/0,[l,u]=[a%t,Math.floor(a/t)];if(a>=0)for(let r=-3;r<=3;r++)for(let i=-3;i<=3;i++){let l=a+r*t+i;if(!i&&!r||!n.has(l))continue;let u=Math.hypot(i,r),d=u-1.1*((i*o+r*s)/u);d<c&&([c,e]=[d,l])}let d=e<0;if(d){for(let i of n){let[n,o]=[i%t,Math.floor(i/t)],s=(a<0?n:Math.hypot(n-l,(o-u)*.6)+n*.8)+(r(i)===1?0:14);s<c&&([c,e]=[s,i])}[o,s]=[1,0]}n.delete(e);let[f,p]=[e%t,Math.floor(e/t)];if(!d){let e=Math.hypot(f-l,p-u)||1;[o,s]=[o*.72+(f-l)/e*.28,s*.72+(p-u)/e*.28]}i.push({x:f,y:p,lift:d}),a=e}return i.length?i:[{x:0,y:0,lift:!0}]}var ev=[1e6,1e6+1],tv=(e,t=`christmas`)=>t===`new-year`?nv(e):e?{start:-10,tree:[0,3.6],sky:[3.4,8.4],words:24,santa:[27,35],greeting:31.5,home:37,end:42}:{start:-2.5,tree:[0,2.6],sky:[2,6.4],words:12,santa:[14.5,21.5],greeting:19,home:24,end:28.5},nv=e=>e?{start:-10,tree:ev,sky:[1.2,7.2],before:7.4,words:14,santa:ev,greeting:24,dawn:[26,37],home:35,end:41}:{start:-4,tree:ev,sky:[.8,5.6],before:5.8,words:11,santa:ev,greeting:18,dawn:[19.5,28],home:27,end:32},rv={from:new B(3,27,116),to:new B(3,33.5,0),lens:44},iv=-52,av=5.2;function ov(e,t,n,r){let i=document.createElement(`canvas`),a=i.getContext(`2d`,{willReadFrequently:!0}),o=`700 120px "Hanken Grotesk Variable", sans-serif`;a.font=o,i.width=Math.ceil(Math.max(...e.map(e=>a.measureText(e).width)))+20,i.height=e.length*120*1.08+20,a.font=o,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#fff`,e.forEach((e,t)=>a.fillText(e,i.width/2,(t+.5)*120*1.08+10));let{data:s}=a.getImageData(0,0,i.width,i.height),c=(e,t)=>s[(Math.round(t)*i.width+Math.round(e))*4+3]>120,l=0;for(let e=3;e<s.length;e+=16)s[e]>120&&(l+=4);let u=Math.max(3.2,Math.sqrt(l/r)),d=Math.min(t/i.width,n/i.height),f=[];for(let e=0,t=2;t<i.height-1;t+=u*.87,e++)for(let n=2+e%2*u*.5;n<i.width-1;n+=u)c(n,t)&&f.push([(n-i.width/2)*d,(i.height/2-t)*d]);return{spots:f,gap:u*d,line:120*1.08*d}}function sv({kind:e,before:t,words:n,whole:r,aspect:i,colours:a}){let o=tv(r,e),s=23,c=()=>(s=s*16807%0x7fffffff)/0x7fffffff,l=rv.from.z-iv,u=Math.tan(V.degToRad(rv.lens/2))*l,d=u*i,f=rv.from.x,p=i<.8,m=[],h=[],g=[],_=[],v=[],y=(e,t,n,r,i,a,o,s=0,c=1.1,l=0)=>{m.push(e.x,e.y,e.z),h.push(t.x,t.y,t.z),g.push(n.r,n.g,n.b),_.push(r,i,a,o),v.push(s,c,l)},x=e=>new F().setHex(e,St),S=[],C=[],w=new B,T=(e,t,n)=>{let r=new B(e.x*.86+f*.14,0,e.z+6);for(let i=0;i<12;i++)y(r,e,n.clone().lerp(new F(1,.8,.5),.6),t,1.35,2.3-i*.14,1,i*.028)},E=(e,t,n,r,i,a,o=1)=>{let s=new B(e,t,iv+(c()-.5)*26),[l,u]=[x(i),x(a)];S.push({at:s,when:n,colour:l}),C.push({rise:n-1.35,burst:n,large:o>1}),T(s,n,l);let d=Math.round((r===`ring`?60:r===`willow`?92:132)*(p?.75:1)),f=(r===`willow`?19:r===`ring`?25:29)*o*(p?.55:1),m=new M(.9+c()*.7,c()*.8,c()*3),h=r===`willow`?7:5;for(let e=0;e<d;e++){if(r===`ring`)w.set(Math.cos(e/d*Math.PI*2),0,Math.sin(e/d*Math.PI*2)).applyEuler(m);else{let t=1-2*(e+.5)/d,n=Math.sqrt(1-t*t);w.set(Math.cos(e*2.39996)*n,t,Math.sin(e*2.39996)*n)}let t=r===`double`&&e%3==0;w.multiplyScalar(f*(t?.48:.92+c()*.14));let i=r===`willow`?3.6+c()*.8:2+c()*.6,a=r===`willow`?x(0xffc56a):t||r===`crackle`&&e%2?u:l;for(let e=0;e<h;e++)y(s,w,a,n,i,(r===`willow`?1.9:2.7)*(p?.8:1)*(1-e*.12),0,e*(r===`willow`?.07:.034),r===`willow`?.85:1.2,r===`crackle`?1:r===`willow`?.45:.1)}};if(e===`new-year`){let e=(e,t,n,r,i,o=1)=>{for(let s of[-1,1])E(f+s*e*d,t,n,r,a[i%a.length],0xfff0c0,o)},t=33+u*.02;for(let n=0;n<5;n++)e(.14+n*.17,t+u*.05*n,o.sky[0]+1.9+n*.36,`crackle`,n,.62);let n=o.words-o.before-3.2;for(let t=0;t<3;t++)e(.78-t*.12,33+u*(.5-.1*t),o.before+3+n*t/3,t%2?`double`:`willow`,t+1,1.1);let r=o.greeting-o.words-1,i=Math.round(r/(p?1.7:1.25));for(let t=0;t<i;t++)e(.62+.24*(t*.618%1),33+u*(.12+.6*(t*.382%1)),o.words+1.2+r*t/i,[`willow`,`ball`,`ring`,`double`][t%4],t,t%4==1?1.15:.95)}else{let e=[`ball`,`ring`,`double`,`willow`,`crackle`],[t,n]=[o.sky[0]+(r?2.4:1.7),o.words-1.4],i=Math.round((n-t)*(p?1.7:2.3));for(let r=0;r<i;r++){let o=r/(i-1),s=t+(n-t)*(1-(1-o)**1.35),l=r*.618%1*2-1;E(f+l*d*.74,33+u*(.3+.42*c())*(1-Math.abs(l)*.22),s,e[(r*2+ +(r%5==0))%e.length],a[r%a.length],a[(r*3+1)%a.length],r%6==5?1.25:1)}}let D=(e,t,n,r,i,a,o,s)=>{let{spots:l,gap:m}=ov(e,d*2*i,u*a,o),h=e.flatMap((n,i)=>(p?[-.3,.3]:[-.55,-.18,.18,.55]).map((n,a)=>({x:f+n*d*(p?1:.95),y:r+((e.length-1)/2-i)*u*.2,when:t+a*.16+i*.35})));for(let e of h){let t=new B(e.x,e.y,iv);S.push({at:t,when:e.when,colour:x(s[1])}),C.push({rise:e.when-1.35,burst:e.when,large:!0}),T(t,e.when,x(s[1]))}for(let[e,t]of l){let i=new B(f+e,r+t,iv),a=h.reduce((e,t)=>Math.hypot(e.x-i.x,(e.y-i.y)*1.6)<Math.hypot(t.x-i.x,(t.y-i.y)*1.6)?e:t),o=x(c()<.78?s[0]:c()<.6?s[1]:s[2]);y(new B(a.x,a.y,iv),i,o,a.when,n+c()*1.3,Math.min(3,m*2.7),2,c()*.25,1,.55)}},O=p?n.tall:n.wide,k=33.5+u*(p?.42:.44),A=[0xffb83d,0xffe9b0,0xff7a4a];if(e===`new-year`?(D(t,o.before,o.words-o.before-2.6,k,p?.8:.5,.42,p?800:1100,[0x9fc4ff,0xe8f1ff,7310847]),D(O,o.words,o.dawn[0]+2-o.words,k,p?.88:.66,.62,p?1200:1900,A)):D(O,o.words,o.greeting+(r?3.2:2.6)-o.words,k,p?.86:.74,p?.62:.46,p?1100:1700,A),e===`christmas`)for(let[e,t]of(p?[-.6,.6]:[-.86,.86,-.7,.7]).entries())E(f+t*d,33+u*(.16+e%3*.1),o.words+1.8+e*.7,e%2?`willow`:`crackle`,a[e%a.length],0xfff0c0,.8);let j=new Ee,te=(e,t,n)=>j.setAttribute(e,new P(t,n));te(`position`,m,3),te(`way`,h,3),te(`tint`,g,3),te(`life`,_,4),te(`nature`,v,3);let N={uT:{value:-100},uHeight:{value:1}},ne=new b(j,new ee({uniforms:N,vertexShader:`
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
          p.y -= ${(av/2).toFixed(2)} * held * held * 0.55;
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
      }`,blending:2,transparent:!0,depthWrite:!1}));ne.frustumCulled=!1,ne.renderOrder=8;let re=new we;return ne.onBeforeRender=e=>N.uHeight.value=e.getDrawingBufferSize(re).y,{points:ne,bangs:C,set:e=>N.uT.value=e,flash(e,t){t.setRGB(0,0,0);for(let n of S){let r=e-n.when;if(r<0||r>2.4)continue;let i=Math.exp(-r*2.6)*.24;t.r+=n.colour.r*i,t.g+=n.colour.g*i,t.b+=n.colour.b*i}let n=Math.max(t.r,t.g,t.b);return n>.34?t.multiplyScalar(.34/n):t}}}var cv=`"Yellowtail", "Hanken Grotesk Variable", cursive`;function lv(){let e=document.createElement(`canvas`);[e.width,e.height]=[192,128];let t=e.getContext(`2d`);t.fillStyle=`#f3e4c4`,t.fillRect(0,0,192,128),t.strokeStyle=`#b89a66`,t.lineWidth=4,t.strokeRect(2,2,188,124),t.beginPath(),t.moveTo(0,128),t.lineTo(80,60),t.moveTo(192,128),t.lineTo(112,60),t.stroke(),t.fillStyle=`#e8d3a6`,t.beginPath(),t.moveTo(0,0),t.lineTo(96,76),t.lineTo(192,0),t.fill(),t.stroke(),t.fillStyle=`#b8272f`,t.beginPath(),t.arc(96,72,13,0,7),t.fill();let n=new xt(e);return n.colorSpace=_e,new pe(new L(.98,.65,.04),new c({map:n,color:0xe6e0d4}))}function uv(e){let t=15.1+V.clamp(1.7+.3*[...e].length,2.6,5),n=t+7.4;return{caught:1.5,ride:[0,8.8],drop:[8.7,10.1],tree:[10,12.2],spark:[12.2,15.1],write:[15.1,t],words:t+.2,heart:t+.8,fall:n,from:n+.8,home:[n+1.2,n+6.2],buttons:n+5.6,end:n+32,still:t+3.4}}var dv=-52,fv=new B(0,1,0);function pv({name:e,words:t,aspect:n,home:r,tree:i}){let a=uv(e),o=41,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff,c=Math.tan(V.degToRad(rv.lens/2))*(rv.from.z-dv),l=c*n,u=rv.from.x,d=n<.8,f=(e,t,n)=>new B(e,t,n),p=f(i.start.x-5.5,i.end.y+4,i.start.z+4.5),m=new gt([f(r.x-24,17,r.z+20),f(r.x-5,14.5,r.z+9),f((r.x*2+p.x)/3,13,r.z+5),f((r.x+p.x*2)/3,13.2,r.z+3),p],!1,`centripetal`),h=new gt([p,f(p.x+12,p.y+2.5,p.z+1),f(p.x+34,p.y+14,p.z-14),f(p.x+62,p.y+34,p.z-60)],!1,`centripetal`),g=e=>V.smootherstep(e,a.ride[0]-1.6,a.ride[1]),_=i.end.clone().addScaledVector(fv,.6),v=33.5+c*(d?.24:.23),y=w0(e,cv,l*2*(d?.8:.58),c*(d?.4:.52),d?1200:1900),x=e=>f(u+e.x,v+e.y,dv),S=x(y.path[0]),C=new gt([_,_.clone().add(f(3,9,0)),f(S.x-14,S.y*.62,-18),f(S.x-9,S.y-5,-42),S],!1,`centripetal`),w=e=>{if(e<a.spark[1])return C.getPoint(V.smootherstep(e,...a.spark));let t=V.clamp((e-a.write[0])/(a.write[1]-a.write[0]),0,1);return x(y.path[Math.round(t*(y.path.length-1))])},[T,E,D,O,k]=[[],[],[],[],[]],A=(e,t,n,r,i,a,o,c=0,l=0)=>{T.push(e.x,e.y,e.z),E.push(t.x,t.y,t.z),D.push(n.r,n.g,n.b),O.push(r,i,a,o),k.push(c,l,s())},j=e=>new F().setHex(e,St),te=[0xffb83d,0xffc860,0xffe9b0].map(j),N=f(0,0,0),ne=()=>te[s()<.6?0:s()<.6?1:2],re=a.write[1]-a.write[0];for(let e of y.dots)A(x(e),N,ne(),a.write[0]+e.at*re,0,Math.min(3.1,y.gap*2.6),1);let ie=ov([t],l*2*(d?.74:.36),c*.2,d?700:900),ae=v+c*(d?.4:.42);for(let[e,t]of ie.spots)A(f(u+e,ae+t,dv),N,j(s()<.8?0xffe2b0:0xffffff),a.words+s()*.9,0,Math.min(2,ie.gap*2.4),1);let oe=(e,t,n,r)=>{for(let i=0;i<e;i++){let a=t+(n-t)*(i+s())/e,o=w(a);A(o,f((s()-.5)*r,(s()-.7)*r,(s()-.5)*r),ne(),a,.7+s()*.9,.9+s()*1.3,2)}};oe(320,...a.spark,5),oe(d?420:640,...a.write,8);for(let e of[9,5,2.6])A(N,N,j(0xffdf9a),0,0,e,3);let se=d?[{x:u+l*.5,y:v-c*.33,when:a.heart,reach:11},{x:u-l*.55,y:v-c*.3,when:a.heart+.9,reach:7}]:[{x:u+l*.74,y:v+c*.16,when:a.heart,reach:17},{x:u-l*.76,y:v+c*.02,when:a.heart+.9,reach:10}];for(let{x:e,y:t,when:n,reach:r}of se){let i=f(e,t,dv);for(let e of[1,.62])for(let t=0;t<64*e;t++){let a=t/(64*e)*Math.PI*2,o=f(16*Math.sin(a)**3,13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a),0).multiplyScalar(r/16*e);for(let t=0;t<4;t++)A(i,o,j(e===1?0xff3f68:0xff9ab0),n,3+s()*.7,(d?1.9:2.5)*(1-t*.15),0,t*.045,2.1)}}let ce=[0xff4a3d,4054148,5941759,0xffc24a,0xff6fc3,0xb57bff,4251856],le=[],ue=[],de=(e,t,n,r,i,a,o)=>{let c=f(e,t,-60);ue.push({when:n,colour:a}),le.push({rise:n-1.2,burst:n,large:r>24});for(let r=0;r<26;r++){let i=r/26;A(f(e*.9+u*.1+(e-u)*.1*i+Math.sin(i*16)*.2,t*(1-(1-i)**1.8),-60),f(0,-1.5,0),te[1],n-1.2+i*1.2,.5,1.7,2)}let l=Math.round((i===`ring`?54:i===`willow`?80:112)*(d?.75:1)),p=new M(.9+s()*.6,s()*.8,s()*3),m=i===`willow`?6:4;for(let e=0;e<l;e++){let t=1-2*(e+.5)/l,u=Math.sqrt(1-t*t),h=i===`ring`?f(Math.cos(e/l*Math.PI*2),0,Math.sin(e/l*Math.PI*2)).applyEuler(p):f(Math.cos(e*2.39996)*u,t,Math.sin(e*2.39996)*u),g=i===`double`&&e%3==0;h.multiplyScalar(r*(g?.45:.92+s()*.14));let _=i===`willow`?te[0]:g?o:a;for(let e=0;e<m;e++)A(c,h,_,n,(i===`willow`?3.4:2.1)+s()*.6,(d?1.9:2.5)*(1-e*.13),0,e*(i===`willow`?.07:.04),i===`willow`?1:1.5)}},fe=[`ball`,`willow`,`double`,`ring`],[pe,me]=[a.words+.5,a.fall-.9],he=d?9:13;for(let e=0;e<he;e++){let t=e/(he-1),n=e%2?1:-1,r=e*.618%1,[i,a]=d?[u+n*l*(.25+.5*s()),e%3?v+c*(.52+.18*r):v-c*(.26+.12*r)]:[u+n*l*(.6+.3*s()),v+c*(.02+.52*r)];de(i,a,pe+(me-pe)*t**.9,(d?11:17)*(.85+.35*s()),fe[e%4],j(ce[e%7]),j(ce[(e*3+2)%7]))}for(let[e,t]of(d?[-.45,.45,0]:[-.72,.72,-.3,.32,0]).entries())de(u+t*l,v+c*(d?.34:.3)-Math.abs(t)*c*.12,a.fall+.25+e*.22,d?17:29,e%2?`double`:e===4?`willow`:`ball`,j(ce[e*2%7]),j(0xffe9b0));let ge=new Ee,_e=(e,t,n)=>ge.setAttribute(e,new P(t,n));_e(`position`,T,3),_e(`way`,E,3),_e(`tint`,D,3),_e(`life`,O,4),_e(`nature`,k,3);let ve={uT:{value:-100},uHeight:{value:1},uPen:{value:new B},uPenOn:{value:0},uFall:{value:a.fall}},ye=new b(ge,new ee({uniforms:ve,vertexShader:`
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
      }`,blending:2,transparent:!0,depthWrite:!1}));ye.frustumCulled=!1,ye.renderOrder=8;let be=new we;ye.onBeforeRender=e=>ve.uHeight.value=e.getDrawingBufferSize(be).y;let xe=new B;return{points:ye,cues:a,bangs:le,set(e){ve.uT.value=e,ve.uPenOn.value=V.smoothstep(e,a.spark[0],a.spark[0]+.3)*(1-V.smoothstep(e,a.write[1],a.write[1]+.35)),ve.uPenOn.value&&ve.uPen.value.copy(w(e))},flash(e,t){let n=.07*V.smoothstep(e,a.write[0],a.write[0]+1.5)*(1-V.smoothstep(e,a.fall+4,a.fall+8));t.setRGB(n,n*.72,n*.3);for(let n of se)if(e>n.when){let r=Math.exp(-(e-n.when)*1.6)*.16;t.r+=r,t.g+=r*.25,t.b+=r*.4}for(let n of ue){let r=e-n.when;if(r<0||r>2.4)continue;let i=Math.exp(-r*2.4)*.2;t.r+=n.colour.r*i,t.g+=n.colour.g*i,t.b+=n.colour.b*i}let r=Math.max(t.r,t.g,t.b);return r>.34?t.multiplyScalar(.34/r):t},santa(e,t,n){if(e<a.drop[1]+.2){let r=g(e);return m.getPointAt(r,t),t.y+=Math.sin(e*1.7)*.25,n.copy(t).add(m.getTangentAt(Math.min(1,r+.02))),!0}let r=((e-a.drop[1]-.2)/4.6)**2;return r>=1?!1:(h.getPointAt(r,t),t.y+=Math.sin(e*1.7)*.25*(1-r),n.copy(t).add(h.getTangentAt(r)),!0)},follow(e,t,n){let r=g(e);m.getPointAt(r,xe);let i=m.getTangentAt(r),a=V.smootherstep(e,3.4,7.6),o=V.lerp(.95,2.8,a),s=V.lerp(d?13:9.5,d?17:13.5,a);t.copy(xe).addScaledVector(i,Math.cos(o)*s).add(f(-i.z,0,i.x).multiplyScalar(Math.sin(o)*s)),t.y+=V.lerp(3.2,5.6,a),n.copy(xe).addScaledVector(i,V.lerp(d?.6:2,d?2.6:6,a)).addScaledVector(fv,V.lerp(1.5,-1.4,a))}}}var mv=e=>[...e.normalize(`NFC`).replace(/[^\p{L}\p{M}\u200d .'’-]/gu,``).replace(/\s+/g,` `).trim()].slice(0,18).join(``).trim(),hv=e=>[...e.normalize(`NFC`).replace(/[^\p{L}\p{M}\p{N}\p{Extended_Pictographic}\u200d\ufe0f ,.!?'’&()+-]/gu,``).replace(/\d{5,}/g,``).replace(/([.])(?=[^\s.])/g,`. `).replace(/\s+/g,` `).trim()].slice(0,70).join(``).trim();function gv(){let{year:e,month:t,day:n}=e0();return t===1?{kind:`new-year`,year:e}:n>25?{kind:`new-year`,year:e+1}:{kind:`christmas`,year:e}}function _v({to:e,from:t,line:n,kind:r,year:i},a){let o=new URLSearchParams({wish:e});return t&&o.set(`from`,t),n&&o.set(`line`,n),r===`new-year`&&o.set(`year`,String(i)),`${a}/#${o.toString().replace(/\+/g,`%20`)}`}function vv(e){if(!e.startsWith(`#wish=`))return null;let t=new URLSearchParams(e.slice(1)),n=mv(t.get(`wish`)??``);if(!n)return null;let r=Number(t.get(`year`)),i=Number.isInteger(r)&&r>2025&&r<2100;return{to:n,from:mv(t.get(`from`)??``),line:hv(t.get(`line`)??``),...i?{kind:`new-year`,year:r}:{kind:`christmas`,year:gv().year}}}var yv=(e,t,n)=>Date.UTC(e,t-1,n)-198e5,bv=864e5,xv=3e5;function Sv(e=Date.now()){let t=new Date(e).getUTCFullYear();return[t-1,t,t+1].flatMap(e=>[{kind:`christmas`,at:yv(e,12,25),year:e},{kind:`new-year`,at:yv(e+1,1,1),year:e+1}]).find(t=>e<t.at+bv)}var Cv={christmas:{before:`Christmas in`,words:()=>({wide:[`Merry Christmas`],tall:[`Merry`,`Christmas`]}),greeting:()=>`Merry Christmas, from Sahan`,colours:[0xff4a3d,4054148,0xffc24a,5941759,0xff6fc3,0xf4f7ff]},"new-year":{before:`New Year in`,words:e=>({wide:[`Happy New Year`,String(e)],tall:[`Happy`,`New Year`,String(e)]}),greeting:e=>`Happy ${e}, from Sahan`,colours:[0xffc24a,5941759,0xb57bff,0xf4f7ff,4251856,0xff6fc3]}},Z=e=>document.getElementById(e);function wv({city:e,sound:t,free:n,clear:r,restore:i}){if(!i0())return;let a=document.documentElement,[o,s,c]=[Z(`soon`),Z(`count`),Z(`greeting`)],l=null,u=null,d=e=>`${e.kind}-${e.year}`,f=e=>{try{return localStorage.getItem(`party`)===d(e)}catch{return!1}};function p(n,f,p=null){if(l)return;if(l=n,u=p,!p&&n.at&&Date.now()>n.at-xv)try{localStorage.setItem(`party`,d(n))}catch{}t.carol(!1),t.hush(!0),r(),a.classList.add(`showing`),o.hidden=!0,c.querySelector(`p`).textContent=p?[p.line?`“${p.line}”`:`${m(p)}, ${p.to}.`,p.from&&`From ${p.from}`].filter(Boolean).join(` `):Cv[n.kind].greeting(n.year),Z(`greeting-wish`).textContent=p?.from?`Send one back`:`Send a wish`;let{wide:h,tall:g}=Cv[n.kind].words(n.year),_=n.kind===`new-year`?{wide:[p?.to??String(n.year)],tall:[p?.to??String(n.year)]}:p?{wide:[h[0],p.to],tall:[...g.slice(0,2),p.to]}:{wide:[...h],tall:[...g]},v=``,y=!1;s.classList.toggle(`is-low`,n.kind===`new-year`),e.startShow({kind:n.kind,...n.kind===`new-year`?{before:[p?`Happy ${n.year}`:String(n.year-1)]}:{},words:_,colours:[...Cv[n.kind].colours],whole:f,onTime(e,r){let i=f&&e<0&&e>=-10?String(Math.ceil(-e)):``;i!==v&&(v=i,s.textContent=i,s.getAnimations().forEach(e=>e.cancel()),i&&s.animate([{opacity:0,scale:1.35},{opacity:1,scale:1,offset:.22},{opacity:1,scale:1,offset:.7},{opacity:0,scale:.86}],{duration:1e3,easing:`ease-out`,fill:`forwards`})),!y&&e>=r.words+.8&&(y=!0,t.chorus(n.kind===`new-year`)),c.classList.toggle(`is-on`,e>=r.greeting&&e<r.home+2)},onEnd(){l=null,u=null,Z(`greeting-wish`).textContent=`Send a wish`,t.hush(!1),s.textContent=``,c.classList.remove(`is-on`),a.classList.remove(`showing`),i(),D()}}),Z(`show-stop`).focus({preventScroll:!0})}let m=e=>e.kind===`christmas`?`Merry Christmas`:`Happy ${e.year}`,h=``;try{h=localStorage.getItem(`wish-told`)??``}catch{}function g(e){if(e.kind===`new-year`)return p({kind:e.kind,at:0,year:e.year},!1,e);h=h===`letter`||!h&&Math.random()<.5?`fireworks`:`letter`;try{localStorage.setItem(`wish-told`,h)}catch{}h===`letter`?w(e):p({kind:e.kind,at:0,year:e.year},!1,e)}let[_,v,y,b]=[Z(`post`),Z(`envelope`),Z(`paper`),Z(`show-stop`)],x=matchMedia(`(prefers-reduced-motion: reduce)`).matches,S=e=>new Promise(t=>setTimeout(t,e)),C=0;async function w(n){if(l)return;l={kind:n.kind,at:0,year:n.year},u=n;let s=++C,d=m(n);if(t.carol(!1),t.hush(!0),r(),o.hidden=!0,a.classList.add(`showing`,`telling`),Z(`post-hint`).textContent=`Open your letter`,v.style.transform=``,Z(`envelope-to`).textContent=n.to,Z(`envelope-from`).textContent=n.from?`from ${n.from}`:``,Z(`paper-dear`).textContent=`Dear ${n.to},`,Z(`paper-line`).textContent=n.line||`${d}! Now look up at the sky.`,Z(`paper-from`).textContent=n.from||`A friend`,c.querySelector(`p`).textContent=n.from?`From ${n.from}`:`${d}, ${n.to}`,Z(`greeting-wish`).textContent=n.from?`Send one back`:`Send a wish`,_.className=`post`,_.getAnimations({subtree:!0}).forEach(e=>e.cancel()),await Promise.race([document.fonts.load(`96px ${cv}`,n.to),S(3e3)]).catch(()=>null),s!==C)return;_.hidden=!1,v.focus({preventScroll:!0});let f=!1;e.startTale({name:n.to,words:d,onTime(e,t){c.classList.toggle(`is-on`,e>=t.from||x&&e>0),a.classList.toggle(`told`,e>=t.buttons||x&&e>0),e<t.buttons||f||(f=!0,b.textContent=`Look around the city`)},onEnd(){C++,l=null,u=null,_.hidden=!0,b.textContent=`Skip`,t.hush(!1),c.classList.remove(`is-on`),a.classList.remove(`showing`,`telling`,`told`),Z(`greeting-wish`).textContent=`Send a wish`,i(),D()}})}let T=null;v.addEventListener(`click`,async()=>{if(T)return T();if(_.classList.contains(`is-open`))return;let n=C;_.classList.add(`is-open`),Z(`post-hint`).textContent=``,t.on||Z(`sound`).click(),t.serenade();let r=2600+y.textContent.length*45;if(await Promise.race([S(r),new Promise(e=>setTimeout(()=>T=e,900))]),T=null,n!==C||(_.classList.replace(`is-open`,`is-closed`),await S(x?0:750),n!==C))return;e.sendLetter();let i=v.getBoundingClientRect(),a=performance.now(),o=t=>{if(n!==C)return;let r=x?1:Math.min(1,(t-a)/1500),s=r*r*(3-2*r),{x:c,y:l}=e.santaOnScreen(),[u,d]=[c-(i.left+i.width/2),l-(i.top+i.height/2)];if(v.style.transform=`translate(${u*s}px, ${d*s-Math.sin(s*Math.PI)*60}px) rotate(${s*14}deg) scale(${1-.93*s})`,r<1)return void requestAnimationFrame(o);_.hidden=!0,v.style.transform=``,b.focus({preventScroll:!0})};requestAnimationFrame(o)}),b.addEventListener(`click`,()=>e.stopShow()),addEventListener(`keydown`,t=>t.key===`Escape`&&l&&e.stopShow());let ee=null,E=!1;function D(){if(l)return;if(oe){if(!n()||!a.classList.contains(`arrived`)||document.hidden)return;let e=oe;oe=null,setTimeout(()=>n()&&!l&&g(e),900);return}let e=Date.now(),t=Sv(e),r=t.at-e,i=r<=0;if(r<=1e4&&r>0&&!document.hidden){if(n())return p(t,!0);ee=t}let s=ee&&i&&!n();if(o.hidden=a.classList.contains(`opening`)||!(r>0&&r<=xv||s),!o.hidden){let e=Math.ceil(r/1e3);Z(`soon-text`).textContent=r>0?`${Cv[t.kind].before} ${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`:`It’s midnight`,Z(`soon-watch`).hidden=n(),Z(`soon-watch`).textContent=r>0?`Watch from the city`:`See the fireworks`}i&&!f(t)&&!E&&n()&&a.classList.contains(`arrived`)&&!a.classList.contains(`opening`)&&!document.hidden&&(E=!0,setTimeout(()=>{E=!1,ee=null,n()&&!l&&p(t,!1)},2200))}Z(`soon-watch`).addEventListener(`click`,()=>{let e=ee;ee=null,r(),e&&Date.now()>e.at&&p(e,!1),D()});let O=e=>{let t=Sv();if(t.kind===e)return t;let{year:n,month:r}=e0();return{kind:e,at:0,year:e===`new-year`&&r!==1?n+1:n}};Z(`again`).addEventListener(`click`,()=>p(O(`christmas`),!0)),Z(`again-new-year`).addEventListener(`click`,()=>p(O(`new-year`),!0)),Z(`greeting-again`).addEventListener(`click`,()=>{let[t,n]=[l,u];e.stopShow(),n?g(n):t&&p(t,!1)});let k=Z(`wish`),[A,j,M,te]=[Z(`wish-to`),Z(`wish-from`),Z(`wish-line`),Z(`wish-note`)],[N,ne]=[Z(`wish-letter`),Z(`wish-copy`)],re=(e=``)=>{te.textContent=e||(gv().kind===`christmas`?`It arrives as a letter from Santa or in fireworks.`:`It arrives in the New Year fireworks.`),te.classList.toggle(`is-said`,!!e),te.classList.remove(`is-link`)},ie=()=>{N.classList.remove(`is-sealed`),ne.textContent=`Copy the link`,A.removeAttribute(`aria-invalid`),re()},ae=()=>{let e=mv(A.value);return e||(re(`Write their name first.`),A.setAttribute(`aria-invalid`,`true`),A.focus()),e?{to:e,from:mv(j.value),line:hv(M.value),...gv()}:null};document.querySelectorAll(`[data-wish]`).forEach(t=>t.addEventListener(`click`,()=>{let t=l&&u;l&&e.stopShow(),r(!1),t&&([A.value,j.value]=[t.from,t.to]);let n=gv();M.placeholder=`${n.kind===`christmas`?`Merry Christmas`:`Happy ${n.year}`}! Or write a line of your own.`,ie(),k.showModal(),A.focus()})),Z(`wish-close`).addEventListener(`click`,()=>k.close()),k.addEventListener(`click`,e=>e.target===k&&k.close()),Z(`wish-form`).addEventListener(`input`,()=>{/\n/.test(M.value)&&(M.value=M.value.replace(/\s*\n\s*/g,` `)),ie()}),M.addEventListener(`keydown`,e=>{e.key!==`Enter`||e.isComposing||(e.preventDefault(),j.focus())}),Z(`wish-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=ae();if(!t)return;let n=_v(t,document.body.dataset.site);try{await navigator.clipboard.writeText(n),N.classList.add(`is-sealed`),ne.textContent=`Copied`,re(`Now send it to ${t.to}.`)}catch{re(n),te.classList.add(`is-link`),getSelection()?.selectAllChildren(te)}}),Z(`wish-whatsapp`).addEventListener(`click`,e=>{let t=ae();if(!t)return e.preventDefault();e.currentTarget.href=`https://wa.me/?text=${encodeURIComponent(`${t.kind===`christmas`?`Merry Christmas`:`Happy New Year`}, ${t.to}! ${_v(t,document.body.dataset.site)}`)}`}),Z(`wish-see`).addEventListener(`click`,()=>{let e=ae();e&&(k.close(),g(e))});let oe=vv(location.hash);addEventListener(`hashchange`,()=>oe=vv(location.hash)??oe),setInterval(D,500),D();let se=Z(`carol`),ce=()=>{t.carol(!t.singing,()=>se.textContent=`Play “Silent Night”`),se.textContent=t.singing?`Stop the music`:`Play “Silent Night”`};se.addEventListener(`click`,ce);let{month:P,day:le}=e0(),ue=P===12?Math.min(25,le):25,de=ue,fe=Z(`present`),pe=t=>{de=t,e.openGift(),fe.hidden=!1,Z(`present-day`).textContent=`${t} December`,Z(`present-text`).textContent=C0[t-1],Z(`present-open`).textContent=t>1?`Open the one before`:`Back to today’s`,fe.getAnimations().forEach(e=>e.cancel()),fe.animate([{opacity:0,translate:`0 10px`},{opacity:1,translate:`0 0`}],{duration:700,easing:`ease-out`})},me=()=>pe(fe.hidden?ue:de>1?de-1:ue);return Z(`present-open`).addEventListener(`click`,me),{sing:ce,unwrap:me,leave(){t.singing&&ce(),fe.hidden=!0,Z(`present-open`).textContent=`Open today’s present`},get playing(){return!!l}}}var Tv=864e5,Ev=40,ey=`https://api.github.com`,ty=e=>document.getElementById(e),ny=e=>Math.floor((e+198e5)/Tv),ry=e=>Math.floor((e+3)/7),iy=(e,t)=>new Date(e*Tv).toLocaleDateString(`en-GB`,{timeZone:`UTC`,...t}),ay=(e,t)=>`${e} ${t}${e===1?``:`s`}`;function oy(e){let t=ny(Date.now())-ny(e);return t<=0?`Today`:t===1?`Yesterday`:t<14?`${t} days ago`:t<60?`${Math.round(t/7)} weeks ago`:`${Math.round(t/30.4)} months ago`}var sy=matchMedia(`(prefers-reduced-motion: reduce)`).matches,cy=null,ly=()=>document.querySelectorAll(`#exhibits video`).forEach(e=>e.pause());function uy(){if(cy)return cy();let{owner:e,taken:t,projects:n,history:r}=JSON.parse(ty(`work-data`).textContent),i=ty(`work-list`),a=e=>i.querySelector(`[data-job="${e}"]`),o=()=>[...i.querySelectorAll(`.project`)],s=e=>document.querySelector(`[data-exhibit="${e}"]`),c=``,l=ry(ny(Date.now())),u=``,d=e=>{let t=Array(Ev).fill(0);for(let n of e)for(let[e,i]of r[n].days){let n=ry(e)-l+Ev-1;n>=0&&n<Ev&&(t[n]+=i)}return t},f=e=>e.flatMap(e=>r[e].latest.map(t=>({...t,repo:e}))).sort((e,t)=>t.time-e.time),p=e=>e===0?0:e<3?1:e<8?2:e<20?3:4,m=({id:t,repos:n})=>{let r=a(t),i=f(n);r.querySelector(`.weeks`).replaceChildren(...d(n).map(e=>{let t=document.createElement(`i`);return t.dataset.level=String(p(e)),t})),r.querySelector(`.project-when`).textContent=oy(i[0].time),s(t).querySelector(`ol`).replaceChildren(...i.slice(0,3).map(t=>{let n=document.createElement(`li`),r=document.createElement(`a`);r.href=`https://github.com/${e}/${t.repo}/commit/${t.sha}`,r.target=`_blank`,r.rel=`noopener`,r.textContent=function(e){let t=e.replace(/^\uFEFF/,``).replace(/^\w+(\([^)]*\))?!?:\s+(?=\S)/,e=>/^(feat|fix|docs|chore|refactor|perf|test|style|build|ci)\b/i.test(e)?``:e).replace(/\s*\(#\d+\)$/,``);return t.charAt(0).toUpperCase()+t.slice(1)}(t.words);let i=document.createElement(`time`);return i.dateTime=new Date(t.time).toISOString(),i.textContent=oy(t.time),n.append(r,i),n}))},h=()=>{let e=n.filter(e=>!a(e.id).hidden),t=d(e.flatMap(e=>e.repos)),r=Math.max(1,...t);ty(`work-all`).replaceChildren(...t.map(e=>{let t=document.createElement(`i`);return t.style.height=e?`${Math.max(10,Math.sqrt(e/r)*100)}%`:`2px`,t}));let i=[];for(let e=0;e<Ev;e++){let t=(l-Ev+1+e)*7-3;if(new Date(t*Tv).getUTCDate()>7||e>38)continue;let n=document.createElement(`span`);n.style.gridColumn=`${e+1}`,n.textContent=iy(t,{month:`short`}),i.push(n)}ty(`work-months`).replaceChildren(...i);let o=`${ay(t.reduce((e,t)=>e+t,0),`change`)} in ${ay(e.length,`project`)} since ${iy((l-Ev+1)*7-3,{month:`long`})}`;ty(`work-week`).textContent=o;let s=(e,n=``,r=t)=>{ty(`work`).style.setProperty(`--at`,String(e??0)),ty(`work`).classList.toggle(`pointing`,e!==null),ty(`work-week`).textContent=e===null?o:`${n?`${n}, week`:`Week`} of ${iy((l-Ev+1+e)*7-3,{day:`numeric`,month:`long`})}: ${r[e]?ay(r[e],`change`):`nothing public`}`};ty(`work`).onpointermove=e=>{let t=e.target.closest(`.project`)?.querySelector(`.weeks`)??ty(`work-all`),r=t.getBoundingClientRect();if(e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top-8||e.clientY>r.bottom+8)return s(null);let i=Math.floor((e.clientX-r.left)/r.width*Ev),a=n.find(e=>e.id===t.closest(`.project`)?.dataset.job);s(i,a&&t.closest(`.project`).querySelector(`b`).textContent,a&&d(a.repos))},ty(`work`).onpointerleave=()=>s(null)},g=e=>{u=e,document.querySelectorAll(`.kinds button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.kind===u))),o().forEach(e=>e.hidden=!!u&&e.dataset.kind!==u),h()};document.querySelectorAll(`.kinds button`).forEach(e=>e.addEventListener(`click`,()=>g(e.dataset.kind)));let _=(e,t)=>{let n=s(e),r=[...n.querySelectorAll(`.show-main > *`)];r.forEach((e,n)=>{e.hidden=n!==t,n===t&&!e.src&&(e.src=e.dataset.src),e instanceof HTMLVideoElement&&(e.poster||=e.dataset.poster,n===t&&!sy?e.play().catch(()=>{}):e.pause())}),n.querySelectorAll(`.dots button`).forEach((e,n)=>e.setAttribute(`aria-pressed`,String(n===t))),n.querySelector(`.show-words`).textContent=r[t].getAttribute(`alt`)??r[t].getAttribute(`aria-label`)},v=e=>{c&&(s(c).hidden=!0),ly(),c=e;let t=s(e);t.hidden=!1,o().forEach(t=>t.toggleAttribute(`data-on`,t.dataset.job===e)),ty(`desk`).style.setProperty(`--tint`,t.style.getPropertyValue(`--tint`)),_(e,0)};for(let{id:e}of n){let t=s(e);[...t.querySelectorAll(`.dots button`)].forEach((t,n)=>t.addEventListener(`click`,()=>_(e,n)));let n=t.querySelector(`.show-main`);n.addEventListener(`click`,()=>{let e=t.classList.toggle(`exhibit--close`);n.setAttribute(`aria-pressed`,String(e)),n.setAttribute(`aria-label`,e?`Step back`:`Look closer`)});let r=t.querySelector(`.show-main img`);a(e).querySelector(`img`).src=r.dataset.src,a(e).addEventListener(`click`,()=>{v(e),ty(`desk`).scrollTo({top:Math.max(0,ty(`exhibits`).getBoundingClientRect().top+ty(`desk`).scrollTop-24),behavior:sy?`auto`:`smooth`}),t.querySelector(`h3`).focus({preventScroll:!0})})}n.forEach(m),g(``);let y=n[0].id;v(y),cy=()=>v(c);let b=`As of ${iy(ny(t),{day:`numeric`,month:`long`})}`;ty(`work-fresh`).textContent=b;let x=async e=>{let t=sessionStorage.getItem(e);if(t)return JSON.parse(t);let n=await fetch(ey+e,{headers:{Accept:`application/vnd.github+json`},signal:AbortSignal.timeout(8e3)});if(!n.ok)throw Error(String(n.status));let r=await n.text();try{sessionStorage.setItem(e,r)}catch{}return JSON.parse(r)};(async()=>{let o=await x(`/users/${e}/events/public?per_page=100`),s=new Map;for(let n of o){let i=n.repo.name.split(`/`)[1];n.type===`PushEvent`&&n.actor.login===e&&n.payload.head&&r[i]&&Date.parse(n.created_at)>t&&!s.has(i)&&s.set(i,n.payload.head)}await Promise.all([...s].slice(0,4).map(async([n,i])=>{let a=await x(`/repos/${e}/${n}/commits?sha=${encodeURIComponent(i)}&per_page=30`),o=r[n],s=new Set(o.latest.map(e=>e.sha.slice(0,7))),c=a.map(t=>({sha:t.sha,time:Date.parse(t.commit.committer.date),words:t.commit.message.split(`
`)[0],mine:t.author?.login===e&&t.parents.length<2})).filter(e=>e.mine&&e.time>t&&!s.has(e.sha.slice(0,7)));o.latest=[...c,...o.latest].sort((e,t)=>t.time-e.time),c.forEach(e=>o.days.push([ny(e.time),1]))})),n.sort((e,t)=>f(t.repos)[0].time-f(e.repos)[0].time),s.size&&(n.forEach(e=>(m(e),i.append(a(e.id)))),h(),c===y&&!ty(`exhibits`).matches(`:hover, :focus-within`)&&v(n[0].id)),ty(`work-fresh`).textContent=`Up to date with GitHub`})().catch(()=>ty(`work-fresh`).textContent=b)}var dy={C:[48,60,64,67],F:[41,60,65,69],G:[43,59,62,67],D:[50,60,66,69],A:[45,60,64,69],E:[52,59,64,68]};function fy(e,{eighth:t,each:n,beat:r=2,chorus:i=0}){let a=[],o=e=>a[e]??={at:e,notes:[],shake:0},s=0,c=0;return e.forEach(({line:e,chords:t,shake:a},l)=>{l===i&&(c=s);let u=s;for(let[t,n]of e)t&&o(u).notes.push([t+12,1.5,.05],[t+24,.5,.012]),u+=n;[...t].forEach((e,t)=>{if(e===`-`)return;let[i,...c]=dy[e],l=s+t*n;o(l).notes.push([i+12,1.4,.026]);for(let e=r;e<n;e+=r)if(n%4||e%4==2)for(let t of c)o(l+e).notes.push([t,.7,.011]);else o(l+e).notes.push([i+12,1.4,.017]);if(a)for(let e=0;e<n;e+=r)o(l+e).shake=a*(e?.55:1)}),s=u}),{beats:a.filter(Boolean),length:s,chorus:c,eighth:t}}var py=[[76,2],[76,2],[76,4],[76,2],[76,2],[76,4],[76,2],[79,2],[72,3],[74,1],[76,8],[77,2],[77,2],[77,3],[77,1],[77,2],[76,2],[76,2],[76,1],[76,1]],my=fy([{line:[[67,2],[76,2],[74,2],[72,2],[67,6],[67,1],[67,1],[67,2],[76,2],[74,2],[72,2],[69,8],[69,2],[77,2],[76,2],[74,2],[71,8],[79,2],[79,2],[77,2],[74,2],[76,8],[67,2],[76,2],[74,2],[72,2],[67,8],[67,2],[76,2],[74,2],[72,2],[69,8],[69,2],[77,2],[76,2],[74,2],[79,2],[79,2],[79,2],[79,2],[81,2],[79,2],[77,2],[74,2],[72,4],[79,4]],chords:`CCCFFGGCCCCFFGGC`,shake:.35},{line:[...py,[76,2],[74,2],[74,2],[76,2],[74,4],[79,4],...py,[79,2],[79,2],[77,2],[74,2],[72,8]],chords:`CCCCFCDGCCCCFCGC`,shake:1}],{eighth:.165,each:8,chorus:1}),hy=[[79,3],[77,1],[76,2],[74,2],[72,2],[74,2],[76,2],[72,2],[74,1],[76,1],[77,1],[74,1],[76,3],[74,1],[72,2],[71,2],[72,4]],gy=fy([{line:hy,chords:`CCCCGCGC`,shake:.7},{line:hy,chords:`CCCCGCGC`,shake:.7},{line:[[74,3],[76,1],[77,2],[74,2],[76,3],[77,1],[79,2],[74,2],[76,1],[78,1],[79,2],[81,1],[83,1],[84,2],[83,2],[81,2],[79,4]],chords:`GGCGCCDG`,shake:.35},{line:[[79,3],[77,1],[76,2],[74,2],[72,2],[74,2],[76,2],[72,2],[81,1],[81,1],[81,1],[81,1],[79,3],[77,1],[76,2],[74,2],[72,4]],chords:`CCCCFCGC`,shake:1}],{eighth:.17,each:4}),_y=[[72,2],[72,1],[74,1],[72,1],[71,1],[69,2],[69,2],[69,2],[74,2],[74,1],[76,1],[74,1],[72,1],[71,2],[67,2],[67,2],[76,2],[76,1],[77,1],[76,1],[74,1],[72,2],[69,2],[67,1],[67,1],[69,2],[74,2],[71,2]],vy=fy([{line:[[0,4],[67,2]],chords:`-`,shake:0},{line:[..._y,[72,4],[67,2]],chords:`CFDGEAGC`,shake:.8},{line:[[72,2],[72,2],[72,2],[71,4],[71,2],[72,2],[71,2],[69,2],[67,4],[74,2],[76,2],[74,2],[72,2],[79,2],[67,2],[67,1],[67,1],[69,2],[74,2],[71,2],[72,4],[67,2]],chords:`CGDGCCGC`,shake:.35},{line:[..._y,[72,6]],chords:`CFDGEAGC`,shake:1}],{eighth:.19,each:6}),yy=fy([{line:[[0,6],[67,2]],chords:`-`,shake:0},{line:[[72,3],[72,1],[72,2],[76,2],[74,3],[72,1],[74,2],[76,2],[72,3],[72,1],[76,2],[79,2],[81,6],[81,2],[79,3],[76,1],[76,2],[72,2],[74,3],[72,1],[74,2],[76,2],[72,3],[69,1],[69,2],[67,2],[72,6],[81,2]],chords:`CGCFCGFC`,shake:0},{line:[[79,3],[76,1],[76,2],[72,2],[74,3],[72,1],[74,2],[81,2],[79,3],[76,1],[76,2],[79,2],[81,6],[84,2],[79,3],[76,1],[76,2],[72,2],[74,3],[72,1],[74,2],[76,2],[72,3],[69,1],[69,2],[67,2],[72,8]],chords:`CGCFCGFC`,shake:0}],{eighth:.27,each:8}),by=fy([{line:[[67,3],[67,1]],chords:`-`,shake:0},{line:[[69,4],[67,4],[72,4],[71,8],[67,3],[67,1],[69,4],[67,4],[74,4],[72,8],[67,3],[67,1],[79,4],[76,4],[72,4],[71,4],[69,4],[77,3],[77,1],[76,4],[72,4],[74,4],[72,12]],chords:`CGGCCFCC`,shake:0}],{eighth:.135,each:12,beat:4}),xy=[my,gy,vy],Sy=e=>440*2**((e-69)/12),Cy=9,wy=class{on=!1;playing=!1;audio=null;air;muffle;near;radio;song;songMuffle;songFrom=0;songNext=0;tune=xy[0];closeness=.7;nearby={};round=null;waiting=!1;hiss;dark=!1;where=`out`;timers={};beat=0;nextBeat=0;boil=null;away=!1;engine=null;constructor(){document.addEventListener(`visibilitychange`,()=>{document.hidden?this.audio?.suspend():(this.on||this.playing||this.singing)&&this.audio?.resume()})}ready(){if(this.audio)return void this.audio.resume();let e=this.audio=new AudioContext,t=e.createDynamicsCompressor();t.connect(e.destination),this.air=new GainNode(e,{gain:0}),this.muffle=new BiquadFilterNode(e,{type:`lowpass`,frequency:9e3}),this.air.connect(this.muffle).connect(t),this.near=new GainNode(e,{gain:0}),this.near.connect(t),this.song=new GainNode(e,{gain:0}),this.songMuffle=new BiquadFilterNode(e,{type:`lowpass`,frequency:12e3}),this.song.connect(this.songMuffle).connect(t),this.radio=new GainNode(e,{gain:0}),this.radio.connect(new BiquadFilterNode(e,{type:`highpass`,frequency:170})).connect(new BiquadFilterNode(e,{type:`lowpass`,frequency:2900})).connect(t),this.hiss=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.hiss.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let r=new AudioBufferSourceNode(e,{buffer:this.hiss,loop:!0}),i=new GainNode(e,{gain:.018}),a=new OscillatorNode(e,{frequency:.09});a.connect(new GainNode(e,{gain:.009})).connect(i.gain),r.connect(new BiquadFilterNode(e,{type:`lowpass`,frequency:420})).connect(i).connect(this.air),r.start(),a.start()}turn(e){this.on=e,e&&this.ready(),e&&this.away&&this.hum(),e?this.jingle():clearInterval(this.timers.song),clearInterval(this.timers.air),clearInterval(this.timers.places),e&&(this.timers.places=setInterval(()=>this.audio?.state===`running`&&!this.away&&this.life(),260)),e&&(this.timers.air=setInterval(()=>this.audio?.state===`running`&&(this.dark?this.cricket():Math.random()<.42&&this.bird()),900)),this.level(),!e&&!this.playing&&setTimeout(()=>!this.on&&!this.playing&&!this.singing&&void this.audio?.suspend(),700)}night(e){this.dark=e}place(e,t){this.where=e,this.playing&&!t&&this.play(!1),this.level()}level(){if(!this.audio)return;let e=this.audio.currentTime,t=this.where===`in`;this.air.gain.setTargetAtTime(this.on&&!this.away?t?.45:1:0,e,this.away?.25:.6),this.engine?.gain.gain.setTargetAtTime(this.on&&this.away?1:0,e,.5),this.muffle.frequency.setTargetAtTime(t?1900:9e3,e,.25),this.near.gain.setTargetAtTime(+!!this.on,e,.1);let n=!this.on||this.playing||this.singing||this.waiting?0:this.away?.6:this.where===`out`?this.closeness:this.where===`open`?.6:.4;this.song.gain.setTargetAtTime(n,e,n?.5:.2),this.songMuffle.frequency.setTargetAtTime(t&&!this.away?2400:12e3,e,.25),this.radio.gain.setTargetAtTime(this.playing?t?.5:.18:0,e,.2)}note(e,t,n,r,i,a=`sine`,o=t){let s=this.audio,c=new OscillatorNode(s,{type:a,frequency:t}),l=new GainNode(s,{gain:0});c.frequency.setValueAtTime(t,n),o!==t&&c.frequency.exponentialRampToValueAtTime(o,n+r),l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(i,n+Math.min(.012,r/4)),l.gain.exponentialRampToValueAtTime(1e-4,n+r),c.connect(l).connect(e),c.start(n),c.stop(n+r+.02)}puff(e,t,n,r,i,a=`lowpass`){let o=this.audio,s=new AudioBufferSourceNode(o,{buffer:this.hiss}),c=new GainNode(o,{gain:0});c.gain.setValueAtTime(r,t),c.gain.exponentialRampToValueAtTime(1e-4,t+n),s.connect(new BiquadFilterNode(o,{type:a,frequency:i})).connect(c).connect(e),s.start(t,Math.random()),s.stop(t+n)}bird(){let e=this.audio.currentTime+Math.random()*.4,t=2100+Math.random()*1700,n=.012+Math.random()*.02,r=2+Math.floor(Math.random()*4);for(let i=0;i<r;i++)this.note(this.air,t*(1+i%2*.12),e+i*.15,.1,n,`sine`,t*(i%2?.86:1.3))}cricket(){let e=this.audio.currentTime+Math.random()*.15;for(let[t,n,r]of[[4300,.011,0],[4750,.005,.4]])for(let i=0;i<4;i++)this.note(this.air,t,e+r+i*.055,.045,n)}space(e){this.away=e,e&&this.on&&this.hum(),e||this.rush(0),this.level()}hum(){if(this.engine||!this.audio)return;let e=this.audio,t=new GainNode(e,{gain:0});t.connect(e.destination);let n=new BiquadFilterNode(e,{type:`lowpass`,frequency:260});n.connect(t);for(let[t,r]of[[55,.05],[82.6,.035],[110.4,.02],[164.8,.012]]){let i=new OscillatorNode(e,{type:`triangle`,frequency:t});i.connect(new GainNode(e,{gain:r})).connect(n),i.start()}let r=new GainNode(e,{gain:0}),i=new AudioBufferSourceNode(e,{buffer:this.hiss,loop:!0});i.connect(new BiquadFilterNode(e,{type:`bandpass`,frequency:620,Q:.5})).connect(r).connect(t),i.start(),this.engine={gain:t,wind:r},this.level()}rush(e){this.engine&&this.audio&&this.engine.wind.gain.setTargetAtTime(e*e*.22,this.audio.currentTime,.12)}ping(){if(!this.on||!this.audio)return;let e=this.audio.currentTime+.02;this.note(this.near,880,e,1.6,.06),this.note(this.near,1320,e,1.1,.02)}step(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;this.puff(this.near,e,.09,.16,300+Math.random()*120),this.note(this.near,95+Math.random()*20,e,.08,.06,`sine`,60)}purr(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;for(let t=0;t<90;t++)this.puff(this.near,e+t*.042,.036,.05*Math.sin(t/90*Math.PI)*(Math.floor(t/22)%2?.65:1)+.001,210)}post(){if(!this.on||!this.audio)return;let e=this.audio.currentTime+1.3;this.puff(this.near,e,.16,.12,2600,`bandpass`),this.note(this.near,130,e+.42,.16,.12,`sine`,70)}jingle(e=this.tune,t=0){if(clearInterval(this.timers.song),this.round?.disconnect(),!i0())return;let n=this.audio,r=this.round=new GainNode(n);r.connect(this.song),this.tune=e,this.songFrom=n.currentTime+.25-t*e.eighth,this.songNext=e.beats.findIndex(e=>e.at>=t);let i=()=>{if(n.state===`running`)for(;;){let e=this.tune.beats[this.songNext],t=this.songFrom+e.at*this.tune.eighth;if(t>n.currentTime+3)return;if(t>=n.currentTime&&!this.waiting){for(let[n,i,a]of e.notes)this.note(r,Sy(n),t,i,a);if(e.shake){for(let n of[3136,3951,5274])this.note(r,n*(.99+Math.random()*.02),t+Math.random()*.012,.15,.0045*e.shake);this.puff(r,t,.05,.011*e.shake,7e3,`highpass`)}}++this.songNext===this.tune.beats.length&&(this.songNext=0,this.songFrom+=this.tune.length*this.tune.eighth+Cy,this.tune=xy[(xy.indexOf(this.tune)+1)%xy.length])}};i(),this.timers.song=setInterval(i,300)}hear(e,t){if(!this.on||!this.audio)return;let n=this.audio.currentTime;for(let[t,r]of Object.entries(e)){let e=this.nearby[t];if(!e&&r<.02)continue;let i=e??this.open(t);Math.abs(i.level-r)>.01&&i.gain.gain.setTargetAtTime(i.level=r,n,.5)}Math.abs(t-this.closeness)>.01&&(this.closeness=t,this.level())}open(e){let t=this.audio,n=new GainNode(t,{gain:0});n.connect(this.air);let r=(e,r,i,a,o=.7)=>{let s=new AudioBufferSourceNode(t,{buffer:e,loop:!0}),c=new GainNode(t,{gain:a});return s.connect(new BiquadFilterNode(t,{type:r,frequency:i,Q:o})).connect(c).connect(n),s.start(0,Math.random()),c};if(e===`waves`)for(let[e,n,i]of[[520,.1,.105],[1500,.035,.137]]){let a=r(this.hiss,`lowpass`,e,n*.55),o=new OscillatorNode(t,{frequency:i});o.connect(new GainNode(t,{gain:n*.45})).connect(a.gain),o.start()}else if(e===`market`)r(this.hiss,`bandpass`,520,.05,.9);else if(e===`jet`)r(this.hiss,`lowpass`,320,.2),r(this.hiss,`bandpass`,1250,.03,5);else if(e===`train`)r(this.hiss,`lowpass`,150,.4);else if(e===`projector`){let e=t.createBuffer(1,Math.round(t.sampleRate/18),t.sampleRate),n=e.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=(Math.random()*2-1)*(Math.exp(-e/160)+.35*Math.exp(-Math.abs(e-n.length*.45)/120)+.03);r(e,`bandpass`,2300,.16,.8)}return this.nearby[e]={gain:n,level:0}}life(){let e=this.audio.currentTime+.03,t=e=>{let t=this.nearby[e];return t&&t.level>.03?t.gain:null},n=t(`market`);if(n){for(let t=0;t<2;t++)if(Math.random()<.75){let t=120+Math.random()*150,r=e+Math.random()*.2;for(let[e,i]of[[1,.016],[2,.012],[3.1,.009],[5,.004]])this.note(n,t*e,r,.13+Math.random()*.14,i,`triangle`,t*e*(.86+Math.random()*.25))}}n&&Math.random()<.03&&this.note(n,1900,e,.5,.012);let r=t(`train`);if(r&&e>this.nextJoint){this.nextJoint=e+.76;for(let t of[0,.11,.3,.41])this.puff(r,e+t,.07,t===.11||t===.41?.2:.3,420)}let i=t(`court`);if(i&&e>this.nextBall){this.nextBall=e+5+Math.random()*5;let t=3+Math.floor(Math.random()*3);for(let n=0;n<t;n++)this.note(i,150,e+n*.42,.11,.16,`sine`,78),this.puff(i,e+n*.42,.05,.16,520);Math.random()<.6&&this.puff(i,e+t*.42+.7,.22,.14,2600,`bandpass`)}}nextJoint=0;nextBall=0;tick(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;this.note(this.near,1250,e,.05,.016,`triangle`,900)}tock(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;this.note(this.near,880,e,.09,.05,`triangle`,900),this.note(this.near,440,e,.14,.04,`triangle`,700)}whoosh(e){if(!this.on||!this.audio)return;let t=this.audio,n=t.currentTime,r=new AudioBufferSourceNode(t,{buffer:this.hiss,loop:!0}),i=new BiquadFilterNode(t,{type:`bandpass`,frequency:260,Q:.8}),a=new GainNode(t,{gain:0});i.frequency.setValueAtTime(260,n),i.frequency.exponentialRampToValueAtTime(850,n+e*.45),i.frequency.exponentialRampToValueAtTime(240,n+e),a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(.075,n+e*.42),a.gain.linearRampToValueAtTime(0,n+e),r.connect(i).connect(a).connect(this.near),r.start(n,Math.random()),r.stop(n+e+.05)}chime(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;[72,76,79,84,88,91].forEach((t,n)=>this.note(this.near,Sy(t+12),e+n*.085,1.1,.03))}dingDong(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;[76,72].forEach((t,n)=>[1,2,3].forEach(r=>this.note(this.near,Sy(t)*r,e+n*.55,1.6/r,.045/r**1.6)))}twinkle(e){if(!this.on||!this.audio)return;let t=[84,88,91,93,96,100,103];this.note(this.near,Sy(t[(e*3+(e>>2))%t.length]),this.audio.currentTime+Math.random()*.03,.7,.014)}serenade(){this.waiting=!1,this.on&&this.jingle(xy[2]),this.level()}birthday(){if(!this.on||!this.audio)return()=>{};let e=new GainNode(this.audio,{gain:1.5});e.connect(this.near);let t=this.audio.currentTime+.1;for(let n of by.beats)for(let[r,i,a]of n.notes)this.note(e,Sy(r),t+n.at*by.eighth,i,a);return()=>e.disconnect()}hush(e){this.waiting=e,this.level()}chorus(e=!1){this.waiting=!1;let t=e?yy:xy[0];this.on&&this.jingle(t,t.chorus),this.level()}bell(e){if(!this.on||!this.audio||e<.02)return;let t=this.audio.currentTime+Math.random()*.03;for(let n of[2637,3136,3951,5274])this.note(this.near,n*(.99+Math.random()*.02),t+Math.random()*.02,.16+Math.random()*.1,.007*e);this.puff(this.near,t,.05,.014*e,7e3,`highpass`)}hoHoHo(){if(!this.on||!this.audio)return;let e=this.audio.currentTime+.05;for(let[t,n]of[196,175,156].entries())for(let[r,i]of[[1,.1],[2,.05],[3,.03],[4.1,.012]])this.note(this.near,n*r,e+t*.42,.34,i,`triangle`,n*r*.8)}strike(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;for(let[t,n,r]of[[.5,.05,5],[1,.09,4.2],[1.19,.05,3],[1.5,.035,2.4],[2,.04,2],[2.52,.02,1.2],[4.1,.012,.6]])this.note(this.near,233*t,e,r,n)}whistle(){if(!this.on||!this.audio)return;let e=700+Math.random()*500;this.note(this.near,e,this.audio.currentTime,1.1,.008,`sine`,e*2.1)}boom(e){if(!this.on||!this.audio)return;let t=this.audio.currentTime;this.puff(this.near,t,e?1.5:.9,e?.42:.26,e?260:380),this.note(this.near,85,t,.6,e?.2:.12,`sine`,34);for(let e=0;e<14;e++)this.puff(this.near,t+.45+Math.random()*1.1,.03,.018,4200,`highpass`)}carol(e,t){if(clearTimeout(this.timers.carol),this.box?.gain.setTargetAtTime(0,this.audio.currentTime,.15),this.box=null,this.singing=e,this.level(),!e){!this.on&&!this.playing&&setTimeout(()=>!this.on&&!this.playing&&!this.singing&&void this.audio?.suspend(),900);return}this.ready();let n=this.audio,r=this.box=new GainNode(n,{gain:.9});r.connect(n.destination);let i=e=>440*2**((e-69)/12),a=.31,o=[[67,3],[69,1],[67,2],[64,6],[67,3],[69,1],[67,2],[64,6],[74,4],[74,2],[71,6],[72,4],[72,2],[67,6],[69,4],[69,2],[72,3],[71,1],[69,2],[67,3],[69,1],[67,2],[64,6],[69,4],[69,2],[72,3],[71,1],[69,2],[67,3],[69,1],[67,2],[64,6],[74,4],[74,2],[77,3],[74,1],[71,2],[72,6],[76,6],[72,3],[67,1],[64,2],[67,3],[65,1],[62,2],[60,6]],s=[48,55,60,64],[c,l]=[[43,55,59,65],[41,53,57,60]],u=[s,s,s,s,c,c,s,s,l,l,s,s,l,l,s,s,c,c,s,s,s,c,s],d=n.currentTime+.15,f=d;for(let[e,t]of o)this.note(r,i(e+12),d,1.9,.085),this.note(r,i(e+24),d,.7,.022),d+=t*a;u.forEach((e,t)=>[0,1,2,3,2,1].forEach((n,o)=>this.note(r,i(e[n]+12),f+(t*6+o)*a,1.3,o?.02:.034))),this.timers.carol=setTimeout(()=>{this.carol(!1),t?.()},(d-f+1.6)*1e3)}singing=!1;box=null;bubble(e){if(this.boil?.stop(),this.boil=null,!e||!this.on||!this.audio)return;let t=new AudioBufferSourceNode(this.audio,{buffer:this.hiss,loop:!0}),n=new GainNode(this.audio,{gain:0});n.gain.linearRampToValueAtTime(.02,this.audio.currentTime+3),t.connect(new BiquadFilterNode(this.audio,{type:`bandpass`,frequency:1300,Q:.7})).connect(n).connect(this.near),t.start(),this.boil={stop:()=>t.stop()}}play(e){if(this.playing=e,e&&this.ready(),clearInterval(this.timers.radio),this.level(),!e){this.on||setTimeout(()=>!this.on&&!this.playing&&!this.singing&&void this.audio?.suspend(),900);return}this.nextBeat=this.audio.currentTime+.1;let t=()=>{for(this.nextBeat<this.audio.currentTime&&(this.nextBeat=this.audio.currentTime+.05);this.nextBeat<this.audio.currentTime+.5;)this.bar()};t(),this.timers.radio=setInterval(t,180)}bar(){let e=[[50,57,61,66],[47,54,57,62],[43,55,59,66],[45,55,59,64]],t=[74,76,78,81,83,81,78,76],n=e=>440*2**((e-69)/12),{beat:r,nextBeat:i}=this,a=e[Math.floor(r/8)%4],o=r%8;if((o===0||o===5)&&this.note(this.radio,n(a[0]),i,1.1,.2,`triangle`),o===0||o===3)for(let e of a.slice(1))this.note(this.radio,n(e),i+Math.random()*.012,1.6,.075,`triangle`);o%4==2&&this.puff(this.radio,i,.13,.06,1900,`highpass`),(o%2==0?Math.random()<.55:Math.random()<.25)&&this.note(this.radio,n(t[Math.floor(Math.random()*t.length)]),i,.9,.1,`sine`),this.beat++,this.nextBeat+=o%2?.36:.44}},Ty=`hello@sahanpramuditha.com`,Ey=e=>document.getElementById(e),e2=`8tkv3z 4ifn0h 6hdqhp 6gv78d 6h8zml 4j7o01 8tz2pr os8w 6lirng 5arpip cls34 5g1h3u 1crz0s 2xdwmp 34omn0 8mkltu 4enxn0 7ysmlx 4to62c 6amqj6 59plh3 s00v 8toqxo 4ja2oh 6h3zzr 6h5v64 6h3uv2 4ix9re 8u1jbw`.split(` `).map(e=>parseInt(e,36).toString(2).padStart(29,`0`));function t2(e,t,n,r,i){let a=r/(e2.length+6);e.fillStyle=`#ffffff`,e.beginPath(),e.roundRect(t,n,r,r,a*1.5),e.fill(),e.fillStyle=i,e2.forEach((r,i)=>[...r].forEach((r,o)=>r===`1`&&e.fillRect(t+(o+3)*a,n+(i+3)*a,a+.4,a+.4)))}function n2(e){let{width:t,height:n}=e,r=Object.assign(document.createElement(`canvas`),{width:t,height:n}),i=r.getContext(`2d`);i.fillStyle=`#ffffff`,i.fillRect(0,0,t,n),i.drawImage(e,0,0);let a=atob(r.toDataURL(`image/jpeg`,.95).split(`,`)[1]),[o,s]=[567,Math.round(567*n/t)],c=`q ${o} 0 0 ${s} 0 0 cm /Pass Do Q`,l=[`<< /Type /Catalog /Pages 2 0 R >>`,`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${o} ${s}] /Resources << /XObject << /Pass 4 0 R >> >> /Contents 5 0 R /Annots [6 0 R] >>`,`<< /Type /XObject /Subtype /Image /Width ${t} /Height ${n} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${a.length} >>
stream
${a}
endstream`,`<< /Length ${c.length} >>
stream
${c}
endstream`,`<< /Type /Annot /Subtype /Link /Rect [0 0 ${o} ${s}] /Border [0 0 0] /A << /S /URI /URI (https://sahanpramuditha.com) >> >>`,`<< /Title (Boarding pass) >>`],u=`%PDF-1.4
`,d=l.map((e,t)=>{let n=u.length;return u+=`${t+1} 0 obj
${e}
endobj
`,n}),f=u.length;return u+=`xref
0 ${l.length+1}
0000000000 65535 f 
${d.map(e=>`${String(e).padStart(10,`0`)} 00000 n 
`).join(``)}trailer
<< /Size ${l.length+1} /Root 1 0 R /Info ${l.length} 0 R >>
startxref
${f}
%%EOF`,new Blob([Uint8Array.from(u,e=>e.charCodeAt(0))],{type:`application/pdf`})}var r2={words:`A light sea breeze`,clouds:.3,rain:0,wind:14,from:45},i2=[[0,`Clear sky`],[1,`Mostly clear`],[2,`Some clouds`],[3,`Cloudy`],[48,`Misty`],[57,`Drizzle`],[61,`Light rain`],[63,`Rain`],[67,`Heavy rain`],[80,`Showers`],[82,`Heavy showers`],[99,`Thunderstorm`]],a2=e=>[`north`,`north-east`,`east`,`south-east`,`south`,`south-west`,`west`,`north-west`][Math.round(e/45)%8],o2=null;function s2(){return o2??=(async()=>{try{let e=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=7.87&longitude=80.77&current=temperature_2m,weather_code,cloud_cover,precipitation,wind_speed_10m,wind_direction_10m`,{signal:AbortSignal.timeout(6e3),credentials:`omit`,referrerPolicy:`no-referrer`});if(!e.ok)return r2;let{current:t}=await e.json(),n=[t.temperature_2m,t.weather_code,t.cloud_cover,t.precipitation,t.wind_speed_10m,t.wind_direction_10m];if(n.some(e=>!Number.isFinite(e)))return r2;let[r,i,a,o,s,c]=n,l=i>=51?V.clamp(.25+o/5,.25,1):0;return{warm:r,words:i2.find(([e])=>i<=e)?.[1]??`Changeable`,clouds:a/100,rain:l,wind:s,from:c}}catch{return r2}})()}var c2=class{dry;group=new ye;now=r2;clouds=[];rain;gone=0;last=0;cover=0;wet=0;constructor(e){this.dry=e;let t=l2();for(let e=0;e<9;e++){let n=new z(new Tt({map:t,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),r=e*.618%1,i=26+r*22;n.scale.set(i,i*.46,1),this.clouds.push({sprite:n,own:r,size:i,x:-110+e*97%240,z:-95+e*53%190,y:44+r*12}),this.group.add(n)}let n=1100,r=new Float32Array(n*6),i=new Float32Array(n*2);for(let e=0;e<n;e++){let t=[Math.random(),Math.random(),Math.random()];r.set([...t,...t],e*6),i[e*2+1]=1}let a=new Ee;a.setAttribute(`position`,new rn(r,3)),a.setAttribute(`end`,new rn(i,1)),this.rain=new ht(a,new ee({uniforms:{uTime:{value:0},uMiddle:{value:new B},uLean:{value:new we},uWet:{value:0},uNight:{value:0}},vertexShader:`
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
        }`,fragmentShader:`uniform float uWet, uNight; varying float vFade; void main() { gl_FragColor = vec4(mix(vec3(0.82, 0.88, 0.94), vec3(0.55, 0.66, 0.85), uNight), vFade * uWet * 0.42); }`,transparent:!0,depthWrite:!1})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.group.add(this.rain)}get blows(){return V.degToRad(-(this.now.from+90))}move(e,t,n,r,i){let a=V.clamp(e-this.last,0,.1);this.last=e;let o=1-Math.exp(-a*.5);this.cover+=(this.now.clouds-this.cover)*o,this.wet+=((this.dry?0:this.now.rain)-this.wet)*o,this.gone+=a*(.5+this.now.wind*.05);let[s,c]=[Math.cos(this.blows),-Math.sin(this.blows)],l=e=>((e+150)%300+300)%300-150;this.clouds.forEach(({sprite:e,own:a,x:o,y:u,z:d},f)=>{e.position.set(l(o+s*this.gone),u,l(d+c*this.gone));let p=Math.max(Math.abs(e.position.x),Math.abs(e.position.z)),m=V.smoothstep(e.position.distanceTo(t),45,95),h=1-V.smoothstep(Math.hypot(e.position.x-n.x,e.position.z-n.z),34,70),g=V.smoothstep(this.cover*1.15,f/9-.05,f/9+.12)*m*i*(1-.8*h)*(1-V.smoothstep(p,105,145))*(.5+.2*a)*(1-.55*r);e.visible=g>.01,e.material.opacity=g;let _=1-.32*this.wet;e.material.color.setRGB(_*(1-.62*r),_*(1-.56*r),_*(1-.4*r))});let{uniforms:u}=this.rain.material;this.rain.visible=this.wet*i>.02,u.uTime.value=e%1e3,u.uMiddle.value.set(n.x,0,n.z),u.uLean.value.set(s,c).multiplyScalar(this.now.wind*.006),u.uWet.value=Math.min(1,.4+this.wet)*Math.min(1,this.wet*4)*i,u.uNight.value=r}};function l2(){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`);for(let e=0;e<46;e++){let[n,r]=[e*.618%1,e*.755%1],i=34+n*188,a=1-((i-128)/104)**2,o=14+a*20+r*8,s=92-r*a*46,c=t.createRadialGradient(i,s-o*.2,0,i,s,o),l=Math.round(246-s/128*26);c.addColorStop(0,`rgba(${l},${l+2},${l+6},0.5)`),c.addColorStop(1,`rgba(${l},${l+2},${l+6},0)`),t.fillStyle=c,t.fillRect(0,0,256,128)}let n=new xt(e);return n.colorSpace=_e,n}var u2=e=>document.getElementById(e),d2=e=>document.getElementById(e),f2=e=>[...hv(e.replace(/\p{Extended_Pictographic}|\ufe0f/gu,``))].slice(0,40).join(``).trim();function p2({words:e,birthday:t,from:n,line:r},i){let a=new URLSearchParams({[t?`birthday`:`sky`]:e});return n&&a.set(`from`,n),t&&r&&a.set(`line`,r),`${i}/#${a.toString().replace(/\+/g,`%20`)}`}function m2(e){let t=e.startsWith(`#birthday=`);if(!t&&!e.startsWith(`#sky=`))return null;let n=new URLSearchParams(e.slice(1)),r=t?mv(n.get(`birthday`)??``):f2(n.get(`sky`)??``);return r?{words:r,birthday:t,from:mv(n.get(`from`)??``),line:t?hv(n.get(`line`)??``):``}:null}function h2({city:e,sound:t,free:n,clear:r}){let i=document.documentElement,a=d2(`message`),[o,s,c,l]=[d2(`message-words`),d2(`message-line`),d2(`message-from`),d2(`message-note`)],[u,d,f]=[d2(`sky-greeting`),d2(`show-stop`),d2(`message-copy`)],p=[...a.querySelectorAll(`[name="message-kind"]`)],m=document.body.dataset.site,h=null,g=null;function _(n){if(h)return;h=g=n,t.hush(!0),r(),i.classList.add(`showing`);let{birthday:a,from:o,line:s}=n;u.querySelector(`p`).textContent=a?[s?`“${s}”`:`Happy birthday, ${n.words}.`,o&&`From ${o}`].filter(Boolean).join(` `):o?`From ${o}`:``,e.startSky({words:n.words,birthday:a,onTime:(e,t)=>u.classList.toggle(`is-on`,e>=t.greeting&&e<t.home+1.5),onEnd(){h=null,t.hush(!1),u.classList.remove(`is-on`),i.classList.remove(`showing`)}}),d.focus({preventScroll:!0})}d.addEventListener(`click`,()=>h&&e.stopShow()),addEventListener(`keydown`,t=>t.key===`Escape`&&h&&e.stopShow()),d2(`sky-again`).addEventListener(`click`,()=>{e.stopShow(),g&&_(g)});let v=()=>p.find(e=>e.checked).value===`birthday`,y=(e,t=!1)=>{l.textContent=e,l.classList.toggle(`is-said`,!!e),l.classList.toggle(`is-link`,t)},b=()=>{let e=v();d2(`message-ask`).textContent=e?`Your friend’s name`:`Your words`,o.placeholder=e?`Their name`:`Up to 40 letters`,o.maxLength=e?18:40,o.autocapitalize=e?`words`:`sentences`,d2(`message-extra`).hidden=!e,d2(`message-title`).textContent=e?`Send a birthday flight`:`Write in the sky`,f.textContent=`Copy the link`,o.removeAttribute(`aria-invalid`),y(``)},x=()=>{let e=v(),t=e?mv(o.value):f2(o.value);return t?{words:t,birthday:e,from:mv(c.value),line:e?hv(s.value):``}:(y(e?`Write their name first.`:`Write a few words first.`),o.setAttribute(`aria-invalid`,`true`),o.focus(),null)},S=t=>{h&&e.stopShow(),r(),p.forEach(e=>e.checked=e.value===`birthday`===t),b(),a.showModal(),o.focus()};document.querySelectorAll(`[data-message]`).forEach(e=>e.addEventListener(`click`,()=>S(e.dataset.message===`birthday`))),d2(`sky-write`).addEventListener(`click`,()=>S(!!g?.birthday)),d2(`message-close`).addEventListener(`click`,()=>a.close()),a.addEventListener(`click`,e=>e.target===a&&a.close()),d2(`message-form`).addEventListener(`input`,b),d2(`message-form`).addEventListener(`submit`,e=>{e.preventDefault();let t=x();t&&(a.close(),_(t))}),f.addEventListener(`click`,async()=>{let e=x();if(!e)return;let t=p2(e,m);try{await navigator.clipboard.writeText(t),f.textContent=`Copied`,y(e.birthday?`Now send it to ${e.words}.`:`Now send it to someone.`)}catch{y(t,!0),getSelection()?.selectAllChildren(l)}}),d2(`message-whatsapp`).addEventListener(`click`,e=>{let t=x();if(!t)return e.preventDefault();e.currentTarget.href=`https://wa.me/?text=${encodeURIComponent(`${t.birthday?`Happy birthday, ${t.words}!`:`I wrote you something in the sky.`} ${p2(t,m)}`)}`});let C=m2(location.hash);addEventListener(`hashchange`,()=>C=m2(location.hash)??C),setInterval(()=>{if(!C||!n()||!i.classList.contains(`arrived`)||document.hidden)return;let e=C;C=null,_(e)},700)}var g2=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),_2=function(e){return`/`+e},v2={},y2={},b2=function(e){return e.pathname.endsWith(`.css`)},x2=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},S2=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{t=_2(t,n);let r=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}(t),i=b2(r);return x2(v2,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?y2[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:g2,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete y2[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(y2[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Q=e=>document.getElementById(e),C2=document.documentElement,w2=JSON.parse(Q(`city-data`).textContent),T2=w2.filter(e=>e.tour&&e.open).sort((e,t)=>e.order-t.order),E2=new Map(w2.map(e=>[e.id,e])),e4=Q(`panel`),t4=Q(`places`),n4=Q(`search`),r4=Q(`card`),i4=Q(`desk`),a4=new wy,o4=matchMedia(`(prefers-reduced-motion: reduce)`).matches,s4=`Sahan Pramuditha`,$=null,c4,l4=null,u4=null,d4=e=>e?`/${e}/`:`/`,f4=()=>{let e=location.pathname.replace(/^\/|\/$/g,``);return E2.has(e)?e:null};function p4(){if(t3)return{left:0,right:0,bottom:innerHeight-Q(`photo`).getBoundingClientRect().top};if(y4&&innerWidth>760)return{left:innerWidth*.06,right:r4.offsetWidth+30,bottom:innerHeight*.14};if(innerWidth<=760){let e=e4.hidden?Q(`intro`):r4.hidden?e4:r4;return{left:0,right:0,bottom:Math.max(0,innerHeight-e.getBoundingClientRect().top-30)}}return e4.hidden?{left:innerWidth*.08,right:0,bottom:innerHeight*.08}:{left:innerWidth*.2,right:0,bottom:innerHeight*.14}}function m4(e){let t=T2.findIndex(e=>e.id===l4);return t<0?T2[e>0?0:T2.length-1]:T2[(t+e+T2.length)%T2.length]}function h4(){for(let[e,t]of[[`previous`,-1],[`next`,1]]){let n=m4(t),r=Q(e);r.href=d4(n.id),r.dataset.place=n.id,delete r.dataset.room,r.querySelector(`b`).textContent=n.name;let i=E2.get(l4??``)?.open;r.hidden=T2.length<2&&(i||t<0)||T2.length===2&&t<0,t>0&&(r.querySelector(`span`).textContent=i?`Next`:`Open now`)}}function g4(e,{push:t=!0,focus:n=!0,outside:r=!1}={}){e&&C2.classList.contains(`opening`)&&(v3++,_3?.clear(),_3=null,$?.rest(!1),C2.classList.remove(`opening`,`landed`),C2.classList.add(`arrived`)),l4===`clock-tower`&&e!==l4&&c4?.leave(),l4=e,u4=null,c3(!1);let i=e?E2.get(e):null;document.querySelectorAll(`[data-article]`).forEach(t=>t.hidden=t.dataset.article!==e),e4.hidden=!i,e4.scrollTop=0,Q(`intro`).hidden=!!i,C2.classList.toggle(`visiting`,!!i),document.title=i?`${i.name} · ${s4}`:s4,t&&history.pushState(null,``,d4(e)),_4(),h4(),function(){let e=f3??`live`;e!==p3&&m3(e)}(),i?($?.showPlace(i.id,p4(),r),n&&e4.querySelector(`[data-article="${e}"] :is(h1, h2)`)?.focus({preventScroll:!0})):$?.showOverview(p4())}function _4(){let e=e4.querySelector(`[data-article="${l4}"]`);e?.classList.toggle(`is-in-room`,!!u4),e?.querySelectorAll(`[data-in-room]`).forEach(e=>e.classList.toggle(`is-here`,e.dataset.inRoom===u4)),Q(`leave`).textContent=u4?`Go outside`:`Back to the city`}function v4(e){if(u4!==e){if(c3(!1),u4=e,_4(),E2.get(l4).things.some(t=>t.view===`sky`&&t.room===e)&&C4().catch(()=>S4=null),e){let t=E2.get(l4).rooms,n=t.findIndex(t=>t.id===e);for(let[e,r]of[[`previous`,-1],[`next`,1]]){let i=t[(n+r+t.length)%t.length],a=Q(e);a.dataset.room=i.id,a.hidden=!1,a.querySelector(`span`).textContent=r>0?`Next`:`Previous`,a.querySelector(`b`).textContent=i.name}}else h4();$?.enterRoom(e,p4()),e&&!b4&&C2.classList.add(`new-here`),e?e4.querySelector(`[data-article="${l4}"] .is-here h3`)?.focus({preventScroll:!0}):e4.querySelector(`#things .tag--door`)?.focus({preventScroll:!0})}}var y4=null,b4=!1;function x4(){C2.classList.contains(`new-here`)&&(b4=!0,C2.classList.remove(`new-here`))}var S4=null,C4=()=>S4??=S2(()=>import(`./telescope.BrDwNHOu.js`).then(e=>new e.Telescope(o4)),[]);function w4(e){let t=C4();C2.classList.add(`reading`);let n=[...e4.querySelectorAll(`#things button`)].find(e=>e===document.activeElement),r=async()=>{let r=await t.catch(()=>null);if(y4===e){if(!r)return s3(e);$?.rest(!0),E4=!0,r.show(()=>{E4=!1,y4=null,C2.classList.remove(`reading`),$?.rest(!1),$?.focusThing(null),n?.focus({preventScroll:!0})})}};y4=e,$?.lookThrough(e,()=>void r())||r()}function T4(e){C2.classList.add(`reading`),y4=e;let t=[...e4.querySelectorAll(`#things button`)].find(e=>e===document.activeElement),n=()=>{y4===e&&($?.rest(!0),uy(),i4.showModal(),Q(`desk-title`).focus({preventScroll:!0}))};i4.onclose=()=>{ly(),y4=null,C2.classList.remove(`reading`),$?.rest(!1),$?.focusThing(null),t?.focus({preventScroll:!0})},$?.lookThrough(e,n)||n()}Q(`desk-close`).addEventListener(`click`,()=>i4.close());var E4=!1;function e3(e,t){let n=E2.get(l4)?.things.find(t=>t.id===e)?.view;if(n===`photos`||t)return n3(e,t);if(t3&&a3(),n===`letter`)return y4===e?c3():s3(e);if(n)return void(y4===e||(n===`sky`?w4:T4)(e));let r=$?.press(e);if(y4===e)return r?o3():c3();s3(e)}var t3=null;function n3(e,t){let{pictures:n}=E2.get(l4),r=Object.keys(n).filter(t=>n[t].thing===e);if(!r.length)return y4===e?c3():s3(e);if(t3&&(!t||t3.list[t3.at]===t))return c3();r4.hidden=!0,y4=e,t3={list:r,at:t?r.indexOf(t):0},Q(`photo`).hidden=!1,C2.classList.add(`reading`,`viewing`),r3(),Q(`photo-words`).focus({preventScroll:!0})}function r3(){let{list:e,at:t}=t3,{caption:n}=E2.get(l4).pictures[e[t]],r=e.length<2;Q(`photo-caption`).textContent=n,Q(`photo-count`).textContent=r?``:`${t+1} of ${e.length}`,Q(`photo-count`).hidden=Q(`photo-previous`).hidden=Q(`photo-next`).hidden=r,$?.focusThing(y4,p4(),e[t])}function i3(e){!t3||t3.list.length<2||(t3.at=(t3.at+e+t3.list.length)%t3.list.length,r3())}function a3(){y4=t3=null,Q(`photo`).hidden=!0,C2.classList.remove(`viewing`)}Q(`photo-close`).addEventListener(`click`,()=>c3()),Q(`photo-previous`).addEventListener(`click`,()=>i3(-1)),Q(`photo-next`).addEventListener(`click`,()=>i3(1));function o3(){let e=y4?$?.offers(y4):void 0;Q(`card-do`).hidden=!e,Q(`card-do`).textContent=e??``}Q(`card-do`).addEventListener(`click`,()=>y4&&$?.press(y4)&&o3());function s3(e){let t=e4.querySelector(`[data-article="${l4}"] [data-thing="${e}"]`);if(!t)return;y4=e,Q(`card-title`).textContent=t.querySelector(`summary`).textContent;let n=E2.get(l4).things.find(t=>t.id===e)?.view===`letter`;r4.classList.toggle(`is-letter`,n),Q(`letter-box`).hidden=!n,n&&l3.open(),Q(`card-body`).replaceChildren(...[...t.querySelectorAll(`:scope > :is(p, ol)`)].slice(0,n?1:void 0).map(e=>e.cloneNode(!0))),o3(),r4.scrollTop=0,r4.hidden=!1,C2.classList.add(`reading`),$?.focusThing(e,p4()),r4.focus({preventScroll:!0})}function c3(e=!0){if(!y4)return;let t=e4.querySelector(`#things [aria-expanded="true"]`);t3&&a3(),y4=null,r4.hidden=!0,C2.classList.remove(`reading`),e&&($?.focusThing(null,p4()),t?.focus({preventScroll:!0}))}Q(`card-close`).addEventListener(`click`,()=>c3());var l3=function(e){let t=Ey(`letter`);Ey(`letter-send`);let n=Ey(`letter-note`),r=e=>n.textContent=e,i=()=>{let e=new FormData(t),n=t=>String(e.get(t)??``).trim();return{fullName:n(`fullName`),email:n(`email`),category:n(`category`),message:n(`message`),website:n(`website`)}};function a(){t.hidden=!1,Ey(`letter-sent`).hidden=!0,r(``)}return t.addEventListener(`submit`,async e=>{e.preventDefault();let t=i();if(t.fullName.length<2)return r(`Please add your name.`);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t.email))return r(`Please check your email address, so I can write back.`);if(t.message.length<10)return r(`Please write a little more, at least 10 letters.`);{let e=`${t.message}

${t.fullName}
${t.email}`;return location.href=`mailto:${Ty}?subject=${encodeURIComponent(t.category)}&body=${encodeURIComponent(e)}`,r(`Your email app should open with the letter ready to send.`)}}),Ey(`letter-again`).addEventListener(`click`,a),{open:a}}(()=>y4&&$?.press(y4));function u3(e){let{offsetWidth:t,offsetHeight:n}=r4,r=Math.max(20,Math.min(e.right+16,innerWidth-t-20)),i=Math.max(84,Math.min(e.top,innerHeight-n-110));r4.style.transform=`translate(${Math.round(r)}px, ${Math.round(i)}px)`}document.addEventListener(`click`,e=>{if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let t=e.target.closest(`a[data-place], a[data-home], a[data-letter]`);if(!t||t.dataset.letter&&!$)return;if(e.preventDefault(),t4.open&&t4.close(),i4.open&&i4.close(),t.dataset.letter)return g4(t.dataset.letter,{outside:!0}),e3(`letterbox`);if(u4&&t.dataset.room)return v4(t.dataset.room);if(u4&&t.id===`leave`)return v4(null);let n=t.dataset.place??null;n===l4&&u4?v4(null):(n!==l4||n===null)&&g4(n)}),Q(`city`).addEventListener(`pointerdown`,x4),Q(`hint`).addEventListener(`animationend`,x4),addEventListener(`popstate`,()=>{let e=f4();e!==l4&&g4(e,{push:!1})}),addEventListener(`keydown`,e=>{if(!u4||t4.open||i4.open||E4||y4&&!t3||e.ctrlKey||e.metaKey||e.altKey)return;let t={ArrowRight:1,ArrowLeft:-1}[e.key];t&&t3?i3(t):t&&Q(e.key===`ArrowRight`?`next`:`previous`).click()}),addEventListener(`keydown`,e=>{e.key!==`Escape`||c4?.playing||t4.open||i4.open||!l4||E4||(y4?c3():u4?v4(null):g4(null))}),Q(`menu-open`).addEventListener(`click`,()=>{n4.value=``,d3(),t4.showModal(),$?.rest(!0)}),Q(`menu-close`).addEventListener(`click`,()=>t4.close()),t4.addEventListener(`click`,e=>e.target===t4&&t4.close()),t4.addEventListener(`close`,()=>C2.classList.contains(`opening`)||$?.rest(!1));function d3(){let e=n4.value.toLowerCase().split(/\s+/).filter(Boolean),t=0;t4.querySelectorAll(`[data-area]`).forEach(n=>{let r=0;n.querySelectorAll(`[data-find]`).forEach(t=>{t.hidden=!e.every(e=>t.dataset.find.includes(e)),t.hidden||r++}),n.hidden=!r,t+=r}),Q(`no-match`).hidden=t>0}n4.addEventListener(`input`,d3),n4.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),t4.querySelector(`[data-find]:not([hidden]) :is(a, button)`)?.click())});var f3=null,p3=`live`;function m3(e){p3=e,document.querySelectorAll(`[data-time]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.time===e))),$?.setTime(e)}Q(`sound`).addEventListener(`click`,()=>{if(a4.turn(!a4.on),Q(`sound`).setAttribute(`aria-pressed`,String(a4.on)),Q(`sound`).title=a4.on?`Turn sound off`:`Turn sound on`,!h3.hidden){h3.hidden=!0,Q(`sound`).setAttribute(`aria-label`,`Sound`);try{localStorage.setItem(`sound`,`found`)}catch{}}}),C2.classList.toggle(`in-christmas`,i0());var h3=Q(`sound-ask`);try{h3.hidden=!i0()||!!localStorage.getItem(`sound`)}catch{h3.hidden=!i0()}h3.hidden||Q(`sound`).setAttribute(`aria-label`,`Play the music`);var g3=Q(`opening`),_3=null,v3=0;async function y3(){let e=++v3;C2.classList.remove(`arrived`,`landed`),C2.classList.add(`opening`);let t=T1(),n=n0(t.hour);g3.style.setProperty(`--cloud`,n?`#1b2533`:`#dfe8ee`),$.warm(),$.rest(!0);try{let{Opening:r}=await S2(async()=>{let{Opening:e}=await import(`./opening.Cq_lHE4Z.js`);return{Opening:e}},__vite__mapDeps([0,1,2]));if(e!==v3)return;_3=new r({layer:g3,sound:a4,dark:n,time:t.text}),$.prepare(),await _3.play(),e===v3&&await _3.cover()}catch(e){console.warn(`The flight from space could not play.`,e)}e===v3&&($.rest(!1),await b3())}async function b3(){let e=v3,t=_3;_3=null,$.playIntro(p4()),$.warm(),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),setTimeout(()=>t?.clear(),4200),e===v3&&(C2.classList.add(`landed`),setTimeout(()=>e===v3&&C2.classList.remove(`opening`,`landed`),3600))}Q(`skip`).addEventListener(`click`,()=>_3?.end()),Q(`replay`).addEventListener(`click`,()=>{$&&!_3&&(t4.close(),l4&&g4(null),y3(),Q(`skip`).focus({preventScroll:!0}))}),addEventListener(`keydown`,e=>e.key===`Escape`&&_3?.end());var x3=function(e){let t=u2(`board`),n=u2(`pass-name`),r=u2(`pass`),i=matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=0,o=!1,s=()=>{let[e,t]=T1().text.match(/\d+/g).map(Number),n=(((e+(/pm/i.test(T1().text)&&e<12?12:/am/i.test(T1().text)&&e===12?-12:0))*60+t)%1440+1440)%1440;return`${String(Math.floor(n/60)).padStart(2,`0`)}:${String(n%60).padStart(2,`0`)}`};function c(){cancelAnimationFrame(a);let e=[...t.querySelectorAll(`[data-flap]`)].map((e,t)=>({el:e,i:t,text:e.dataset.flap}));if(i)return e.forEach(({el:e,text:t})=>e.textContent=t);let n=performance.now(),r=i=>{let o=!0;e.forEach(({el:e,i:t,text:r})=>{let a=(i-n-t*22)/34;a<r.length&&(o=!1),e.textContent=[...r].map((e,t)=>t<a||e===` `?e:t<a+5?`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`[Math.floor(Math.random()*36)]:`\xA0`).join(``)}),!o&&t.open?a=requestAnimationFrame(r):e.forEach(({el:e,text:t})=>e.textContent=t)};a=requestAnimationFrame(r)}async function l(){await Promise.all([`700 40px`,`500 24px`].map(e=>document.fonts.load(`${e} "Hanken Grotesk Variable"`))).catch(()=>null);let e=r.getContext(`2d`),[t,i]=[1600,640];r.width=t,r.height=i;let a=(t,n=700)=>e.font=`${n} ${t}px "Hanken Grotesk Variable", sans-serif`,s=(t,n,r,i,o,s=700,c=900)=>{for(a(i,s);e.measureText(t).width>c&&i>14;)a(i-=2,s);e.fillStyle=o,e.fillText(t,n,r)},[c,l,u]=[`#1c2a30`,`#6a7478`,`#0f5a63`];e.clearRect(0,0,t,i),e.save(),e.beginPath(),e.roundRect(0,0,t,i,44),e.clip(),e.fillStyle=`#fbf6ea`,e.fillRect(0,0,t,i),e.fillStyle=u,e.fillRect(0,0,t,128),e.fillStyle=`rgb(15 90 99 / 0.09)`;for(let t=0;t<26;t++){let n=50+t*73%150;e.fillRect(t*44,i-n,36,n),t%5==2&&(e.beginPath(),e.moveTo(t*44-4,i-n),e.lineTo(t*44+18,i-n-44),e.lineTo(t*44+40,i-n),e.fill())}e.restore(),s(`SAHAN AIR`,60,84,52,`#fffaf0`),s(`Boarding pass`,830,82,34,`#e8c67f`,500),s(`Boarding pass`,1230,82,34,`#e8c67f`,500);let d=o?`Sahan Pramuditha`:n.value.trim()||`A welcome visitor`,[f,p]=o?[`University`,`IT internship`]:[`Space`,`Sahan’s city`],m=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Colombo`,day:`numeric`,month:`short`,year:`numeric`}).format(new Date),h=(e,t,n)=>s(e,t,n,25,l,500);h(`Passenger`,60,194),s(d,60,248,48,c,700,1010),h(`From`,60,326),s(f,60,392,66,u,700,o?330:240),h(`To`,560,326),s(p,560,392,66,u,700,540),e.strokeStyle=`#c9a860`,e.lineWidth=4,e.setLineDash([3,13]),e.lineCap=`round`,e.beginPath(),e.moveTo(o?412:300,372),e.quadraticCurveTo(o?470:405,o?340:316,o?528:510,372),e.stroke(),e.setLineDash([]),e.save(),e.translate(o?470:405,o?354:344),e.scale(o?1.6:1.9,o?1.6:1.9),e.fillStyle=`#b8873a`,e.fill(new Path2D(`M20 0c0-1.700-1.800-2.600-4-2.600H7.500L-1.500-15h-4.200l4.600 12.400h-8.400l-3.600-4.700h-3L-13.800 0l-2.300 7.300h3l3.600-4.700h8.400L-5.700 15h4.200L7.500 2.600H16c2.200 0 4-.9 4-2.600z`)),e.restore();let g=o?`SP 101`:`SP ${String(new Date().getFullYear())}`;(o?[[`Studying`,`ICT degree, third year`,60],[`Interested in`,`Networks and security`,610]]:[[`Flight`,g,60],[`Date`,m,300],[`Gate`,`1`,610],[`Seat`,`1A, window`,740]]).forEach(([e,t,n])=>{h(e,n,474),s(t,n,518,36,c)}),s(o?`hello@sahanpramuditha.com · sahanpramuditha.com`:`sahanpramuditha.com`,60,594,28,u,500),e.strokeStyle=`#cdbf9f`,e.lineWidth=3,e.setLineDash([10,12]),e.beginPath(),e.moveTo(1160,128),e.lineTo(1160,i),e.stroke(),e.setLineDash([]),e.globalCompositeOperation=`destination-out`;for(let t of[0,i])e.beginPath(),e.arc(1160,t,26,0,Math.PI*2),e.fill();e.globalCompositeOperation=`source-over`,s(d,1230,210,36,c,700,320),s(o?`Now boarding`:`Space to Sahan’s city`,1230,258,27,l,500,320),s(o?`Seat for one, please`:m,1230,302,27,l,500),t2(e,1230,330,224,c),s(`Scan to`,1476,424,24,l,500,100),s(`visit me`,1476,456,24,l,500,100),s(o?g:`${g} · 1A`,1230,594,27,l,500),r.setAttribute(`aria-label`,`Boarding pass for ${d}, from ${f.toLowerCase()} to ${p}, with a QR code for sahanpramuditha.com`)}async function u(){let e=await s2();u2(`board-weather`).textContent=e.warm===void 0?`Sri Lanka time`:`${e.words} in Sri Lanka, ${Math.round(e.warm)}°, wind from the ${a2(e.from)}`,u2(`board-source`).hidden=e.warm===void 0}n.addEventListener(`input`,()=>void l()),u2(`board-close`).addEventListener(`click`,()=>t.close()),t.addEventListener(`click`,e=>e.target===t&&t.close());let d=u2(`postcard-link`);d.addEventListener(`click`,n=>{let r=/^\/([\w-]+)\/$/.exec(d.getAttribute(`href`))?.[1];r&&(n.preventDefault(),t.close(),e(r))});let f=(e,t)=>{let n=Object.assign(document.createElement(`a`),{href:URL.createObjectURL(e),download:`${o?`sahan-pramuditha-it-internship`:`boarding-pass-sahans-city`}.${t}`});n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)};u2(`pass-image`).addEventListener(`click`,()=>r.toBlob(e=>e&&f(e,`png`))),u2(`pass-pdf`).addEventListener(`click`,()=>f(n2(r),`pdf`));let p=u2(`postcard`),m=null,h=e=>{if(p.hidden=!e,t.classList.toggle(`is-reading`,!!e),u2(`board-body`).scrollTop=0,o=e?.dataset.hiring!==void 0,t.classList.toggle(`is-hiring`,o),u2(`postcard-hire`).hidden=!o,l(),e){let t=e.dataset.to,n=e.dataset.trip!==void 0,r=u2(`postcard-photo`);if(e.dataset.photo?r.src=e.dataset.photo:r.removeAttribute(`src`),r.alt=e.dataset.photo?t:``,u2(`postcard-to`).textContent=n?t:``,u2(`postcard-title`).textContent=n?``:t,u2(`postcard-note`).textContent=e.dataset.card,u2(`postcard-from`).textContent=e.dataset.from,d.hidden=!e.dataset.link,e.dataset.link){d.href=e.dataset.link,d.textContent=e.dataset.linkSays;let t=e.dataset.link.startsWith(`https:`);d.target=t?`_blank`:``,d.rel=t?`noopener`:``}u2(`postcard-back`).focus()}else m?.focus();m=e};t.querySelectorAll(`[data-card]`).forEach(e=>e.addEventListener(`click`,()=>h(e))),u2(`postcard-back`).addEventListener(`click`,()=>h(null));let g=u2(`next-form`);return g.addEventListener(`submit`,e=>{e.preventDefault();let t=u2(`next-place`).value.trim();if(t.length<2)return void(u2(`next-note`).textContent=`Please write a place first.`);location.href=`mailto:${g.dataset.mail}?subject=Where%20to%20go%20next&body=${encodeURIComponent(`You should go to ${t}, because `)}`,u2(`next-note`).textContent=`Your email app should open. Tell me why I should go!`}),{news:e=>void(u2(`board-news`).textContent=e),open(){t.open||(h(null),u2(`next-note`).textContent=``,u2(`board-now`).textContent=s(),t.showModal(),u2(`board-body`).scrollTop=0,c(),u())}}}(e=>g4(e));Q(`board-open`)?.addEventListener(`click`,()=>x3.open()),l4=f4(),e4.querySelectorAll(`article a[href^="/"]`).forEach(e=>{let t=e.getAttribute(`href`).replace(/\//g,``);E2.has(t)&&(e.dataset.place=t)}),g4(l4,{push:!1,focus:!1}),async function(){let{City:e}=await S2(async()=>{let{City:e}=await import(`./city.B52k2v-8.js`);return{City:e}},__vite__mapDeps([3,2,1]));$=new e({canvas:Q(`city`),labels:Q(`tags`),things:Q(`things`),places:w2,sound:a4,reducedMotion:o4,onPlace:e=>g4(e),onThing:(e,t)=>e?e3(e,t):c3(),onSwipe:i3,onRoom:v4,onChangeTime:m3,onAnchor:u3,onTime:({text:e,dark:t,live:n})=>{Q(`now`).textContent=e,document.querySelectorAll(`.here-now`).forEach(t=>{t.hidden=!n,t.textContent=`${e} in Sri Lanka`}),y4&&o3(),C2.dataset.sky=t?`dark`:`light`},onArrive:()=>C2.classList.add(`arrived`),onSanta(){a4.hoHoHo();let e=Q(`ho`),{x:t,y:n}=$.santaOnScreen();e.style.transform=`translate(${Math.round(Math.max(70,Math.min(innerWidth-70,t)))}px, ${Math.round(Math.max(110,n-40))}px) translate(-50%, -100%)`,e.animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.75},{opacity:0}],2400)},onCrib:()=>c4?.sing(),onGift:()=>c4?.unwrap(),onAirport(e,t){if(e===`board`)return x3.open();e===`call`&&x3.news(t);let n=Q(`tower-says`);n.textContent=t??``;let{x:r,y:i}=$.towerOnScreen(),a=n.offsetWidth/2+12;n.style.transform=`translate(${Math.round(Math.max(a,Math.min(innerWidth-a,r)))}px, ${Math.round(Math.max(120,i-24))}px) translate(-50%, -100%)`,n.getAnimations().forEach(e=>e.cancel()),n.animate([{opacity:0},{opacity:1,offset:.08},{opacity:1,offset:.85},{opacity:0}],e===`call`?4600:3200)}});for(let e of[`pointermove`,`pointerdown`,`wheel`,`keydown`])addEventListener(e,()=>$.wake(),{passive:!0});document.querySelectorAll(`[data-time]`).forEach(e=>e.addEventListener(`click`,()=>m3(f3=e.dataset.time)));let t=0;addEventListener(`resize`,()=>{clearTimeout(t),t=window.setTimeout(()=>$.refit(p4()),120)}),C2.classList.add(`ready`),l4?(C2.classList.add(`arrived`),$.showPlace(l4,p4())):o4?(C2.classList.remove(`opening`),$.playIntro(p4())):y3(),Object.assign(window,{__city:$}),s2().then(e=>$.setWeather(e));let n=null,r=()=>!l4&&!t4.open&&!i4.open&&[`wish`,`board`,`message`].every(e=>!Q(e).open)&&!C2.classList.contains(`opening`)&&!C2.classList.contains(`showing`);h2({city:$,sound:a4,free:r,clear(){t4.open&&t4.close(),i4.open&&i4.close(),Q(`board`).open&&Q(`board`).close(),l4&&g4(null)}}),c4=wv({city:$,sound:a4,free:r,clear(e=!0){t4.open&&t4.close(),i4.open&&i4.close(),Q(`board`).open&&Q(`board`).close(),l4&&g4(null),e&&(n??=p3,n0(T1().hour)&&p3===`live`||m3(`night`))},restore(){n&&m3(n),n=null}})}().catch(async e=>{let t=performance.getEntriesByType(`resource`).filter(e=>/\/_astro\/.*\.js$/.test(e.name)&&(e.responseStatus??0)>=400);if(t.length&&!/[?&]again/.test(location.search)&&(await Promise.all(t.map(e=>fetch(e.name,{cache:`reload`}).then(e=>e.ok,()=>!1)))).every(Boolean))return location.replace(`${location.pathname}?again${location.hash}`);console.warn(`The 3D city could not start.`,e),C2.classList.remove(`opening`),C2.classList.add(`no3d`,`arrived`),l4||t4.show()});export{Ef as $,om as A,rp as B,v_ as C,ph as D,m_ as E,sp as F,lf as G,tp as H,vp as I,uf as J,df as K,cp as L,am as M,ef as N,tm as O,pp as P,_f as Q,mp as R,y_ as S,b_ as T,pf as U,tf as V,mf as W,vf as X,xf as Y,gf as Z,s1 as _,rv as a,fu as at,__ as b,ov as c,br as ct,T1 as d,Sf as et,t0 as f,m1 as g,p1 as h,lv as i,pu as it,sm as j,im as k,S0 as l,Tc as lt,r0 as m,c2 as n,yp as nt,sv as o,su as ot,n0 as p,ff as q,pv as r,ou as rt,tv as s,iu as st,S2 as t,sf as tt,i0 as u,t1 as v,x_ as w,S_ as x,g_ as y,ip as z};