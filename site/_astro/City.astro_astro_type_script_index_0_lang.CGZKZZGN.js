const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/undersea.6Z3X-_PN.js","_astro/BufferGeometryUtils.BQquOjO8.js","_astro/lair.uwxiMelW.js","_astro/land.DEdXmWtj.js","_astro/rocket.CSnkiPpz.js","_astro/orbit.CLwJF-ZT.js","_astro/opening.BFWiTXmJ.js","_astro/RoomEnvironment.D3ZPK_L_.js","_astro/city.MtjFsCs2.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,$t as n,A as r,Ar as i,At as a,B as o,Bn as s,Br as c,Bt as l,C as u,Cr as d,Ct as f,D as p,Dr as m,Dt as h,E as g,Er as _,Et as v,F as y,Fn as b,Fr as x,Ft as S,Hr as C,Ht as w,I as T,In as ee,Ir as E,It as D,K as O,Kt as te,L as k,Lr as A,M as j,Mr as ne,Mt as M,Nr as re,Nt as ie,O as ae,Or as oe,Ot as se,P as ce,Pn as le,Pr as ue,Pt as de,Qn as fe,R as pe,Rr as me,Rt as he,S as ge,Sr as _e,T as ve,Tr as ye,Tt as be,U as xe,Un as Se,Ur as Ce,Ut as we,V as Te,Vn as Ee,Vr as et,Vt as tt,W as nt,Wn as rt,Wr as it,Wt as at,Xn as ot,Xt as st,Y as ct,Yn as lt,_ as ut,_r as dt,_t as ft,ar as pt,b as mt,br as ht,cr as gt,d as N,dr as _t,dt as vt,g as yt,gr as P,gt as bt,h as F,hr as xt,ht as St,in as Ct,ir as wt,j as Tt,jr as Et,k as en,kt as tn,l as nn,lr as rn,lt as an,m as on,mr as sn,mt as cn,n as ln,o as un,ot as dn,p as fn,pr as I,pt as pn,q as mn,rn as hn,st as gn,t as _n,u as vn,ut as yn,v as L,vr as bn,vt as xn,w as Sn,wr as Cn,wt as wn,y as Tn,zr as En,zt as er}from"./BufferGeometryUtils.BQquOjO8.js";function tr(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function nr(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var rr={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ir=class extends Et{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Sn(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nn(5,5,5),i=new fe({name:`CubemapFromEquirect`,uniforms:re(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new v(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=cn),new ge(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ar=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ge(1,10,null),this._boxMesh=new v(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=lr(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cr(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lr(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cr(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function or(e,t,n){return new ir(e,{minFilter:St,generateMipmaps:t,type:mn,colorSpace:ft,depthBuffer:n})}function sr(e,t,n){return new fe({name:e,uniforms:t,vertexShader:rr.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function cr(e){return sr(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function lr(e){return sr(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ur=256,dr=256,fr=512,pr=class{constructor(e){this._cubeMapGenerator=new ar(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(A(6/i),16),ur),o=Math.min(2*a,dr),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=or(a,!1,!1),n.texture.minFilter=cn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mr());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(A(n),dr),fr);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=or(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function mr(){return sr(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var R={common:{diffuse:{value:new L(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new wn},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wn}},envmap:{envMap:{value:null},envMapRotation:{value:new wn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wn},normalScale:{value:new _(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new L(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new L(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0},uvTransform:{value:new wn}},sprite:{diffuse:{value:new L(0xffffff)},opacity:{value:1},center:{value:new _(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wn},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0}}},hr={basic:{uniforms:et([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.fog]),vertexShader:rr.meshbasic_vert,fragmentShader:rr.meshbasic_frag},lambert:{uniforms:et([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new L(0)},envMapIntensity:{value:1}}]),vertexShader:rr.meshlambert_vert,fragmentShader:rr.meshlambert_frag},phong:{uniforms:et([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new L(0)},specular:{value:new L(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rr.meshphong_vert,fragmentShader:rr.meshphong_frag},standard:{uniforms:et([R.common,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.roughnessmap,R.metalnessmap,R.fog,R.lights,{emissive:{value:new L(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rr.meshphysical_vert,fragmentShader:rr.meshphysical_frag},toon:{uniforms:et([R.common,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.gradientmap,R.fog,R.lights,{emissive:{value:new L(0)}}]),vertexShader:rr.meshtoon_vert,fragmentShader:rr.meshtoon_frag},matcap:{uniforms:et([R.common,R.bumpmap,R.normalmap,R.displacementmap,R.fog,{matcap:{value:null}}]),vertexShader:rr.meshmatcap_vert,fragmentShader:rr.meshmatcap_frag},points:{uniforms:et([R.points,R.fog]),vertexShader:rr.points_vert,fragmentShader:rr.points_frag},dashed:{uniforms:et([R.common,R.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rr.linedashed_vert,fragmentShader:rr.linedashed_frag},depth:{uniforms:et([R.common,R.displacementmap]),vertexShader:rr.depth_vert,fragmentShader:rr.depth_frag},normal:{uniforms:et([R.common,R.bumpmap,R.normalmap,R.displacementmap,{opacity:{value:1}}]),vertexShader:rr.meshnormal_vert,fragmentShader:rr.meshnormal_frag},sprite:{uniforms:et([R.sprite,R.fog]),vertexShader:rr.sprite_vert,fragmentShader:rr.sprite_frag},background:{uniforms:{uvTransform:{value:new wn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rr.background_vert,fragmentShader:rr.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wn}},vertexShader:rr.backgroundCube_vert,fragmentShader:rr.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rr.cube_vert,fragmentShader:rr.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rr.equirect_vert,fragmentShader:rr.equirect_frag},distance:{uniforms:et([R.common,R.displacementmap,{referencePosition:{value:new m},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rr.distance_vert,fragmentShader:rr.distance_frag},shadow:{uniforms:et([R.lights,R.fog,{color:{value:new L(0)},opacity:{value:1}}]),vertexShader:rr.shadow_vert,fragmentShader:rr.shadow_frag}};hr.physical={uniforms:et([hr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wn},clearcoatNormalScale:{value:new _(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wn},sheen:{value:0},sheenColor:{value:new L(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wn},transmissionSamplerSize:{value:new _},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wn},attenuationDistance:{value:0},attenuationColor:{value:new L(0)},specularColor:{value:new L(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wn},anisotropyVector:{value:new _},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wn}}]),vertexShader:rr.meshphysical_vert,fragmentShader:rr.meshphysical_frag};var gr={r:0,b:0,g:0},_r=new be,vr=new wn;vr.set(-1,0,0,0,1,0,0,0,1);function yr(e,t,n,r,i,a){let o=new L(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new pr(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(gr,En(e)),n.buffers.color.setClear(gr.r,gr.g,gr.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new v(new nn(1,1,1),new fe({name:`BackgroundCubeMaterial`,uniforms:re(hr.backgroundCube.uniforms),vertexShader:hr.backgroundCube.vertexShader,fragmentShader:hr.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_r.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vr),l.material.toneMapped=Tn.getTransfer(i.colorSpace)!==ot,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new v(new at(2,2),new fe({name:`BackgroundMaterial`,uniforms:re(hr.background.uniforms),vertexShader:hr.background.vertexShader,fragmentShader:hr.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Tn.getTransfer(i.colorSpace)!==ot,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function br(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function xr(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Sr(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(Ce(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&Ce(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&Ce(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Cr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new we,s=new wn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var wr=256,Tr=3,Er=20,ei=256,ti=16,ni=3,ri=new m,ii=new L,ai=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ar(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ri}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ii));let h=new ge(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wr,A(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?wr:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=or(e,!1,!1),n=Math.log2(e)-Tr;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=or(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=oi(),this._integrationMaterial=si());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ti);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ni)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ei*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ci());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function oi(){return sr(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ei}u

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
	`)}function si(){return sr(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ti}},`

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
	`)}function ci(){return sr(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Er}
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
	`)}function li(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ir(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ai(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ai(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ui(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&it(`WebGLRenderer: `+e+` extension not supported.`),t}}}function di(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?P:xt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function fi(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function pi(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:E(`WebGLInfo: Unknown draw mode:`,r)}}}}function mi(e,t,n){let r=new WeakMap,i=new oe;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ae(h,p,m,u);g.type=Te,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new _(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hi(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var gi={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _i(e,t,n,r,i,a){let s=new Et(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,u=null,d=null,f=new N;f.setAttribute(`position`,new o([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new o([0,2,0,0,2,0],2));let p=new ee({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new v(f,p),h=new l(-1,1,1,-1,0,1),g=null,_=null,y=!1,b,x=null,S=[],C=!1,w=performance.now();this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),u!==null&&u.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=s.width,n=s.height;S.length>0&&c===null&&(c=new Et(t,n,{type:mn,depthBuffer:!1,stencilBuffer:!1}),u=new Et(t,n,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&d===null&&(d=new j(t,n),a===!0&&(d.format=Tt,d.type=ht)),s.dispose(),s.depthTexture=r?d:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(d)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(s),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e){e.toneMapping=b,y=!0;let t=performance.now(),n=(t-w)/1e3;w=t;let r=s,i=c;for(let t=0;t<S.length;t++){let a=S[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?u:c))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},Tn.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=gi[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(m,h),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f.dispose(),p.dispose()}}var vi=new _t,yi=new j(1,1),bi=new u(1),xi=new ae,Si=new p,Ci=new Sn,wi=[],Ti=[],Ei=new Float32Array(16),ea=new Float32Array(9),ta=new Float32Array(4);function na(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=wi[i];if(a===void 0&&(a=new Float32Array(i),wi[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ra(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ia(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function aa(e,t){let n=Ti[t];n===void 0&&(n=new Int32Array(t),Ti[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function oa(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ra(n,t))return;e.uniform2fv(this.addr,t),ia(n,t)}}function ca(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ra(n,t))return;e.uniform3fv(this.addr,t),ia(n,t)}}function la(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ra(n,t))return;e.uniform4fv(this.addr,t),ia(n,t)}}function ua(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ra(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ia(n,t)}else{if(ra(n,r))return;ta.set(r),e.uniformMatrix2fv(this.addr,!1,ta),ia(n,r)}}function da(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ra(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ia(n,t)}else{if(ra(n,r))return;ea.set(r),e.uniformMatrix3fv(this.addr,!1,ea),ia(n,r)}}function fa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ra(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ia(n,t)}else{if(ra(n,r))return;Ei.set(r),e.uniformMatrix4fv(this.addr,!1,Ei),ia(n,r)}}function pa(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ma(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ra(n,t))return;e.uniform2iv(this.addr,t),ia(n,t)}}function ha(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ra(n,t))return;e.uniform3iv(this.addr,t),ia(n,t)}}function ga(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ra(n,t))return;e.uniform4iv(this.addr,t),ia(n,t)}}function _a(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function va(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ra(n,t))return;e.uniform2uiv(this.addr,t),ia(n,t)}}function ya(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ra(n,t))return;e.uniform3uiv(this.addr,t),ia(n,t)}}function ba(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ra(n,t))return;e.uniform4uiv(this.addr,t),ia(n,t)}}function xa(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Sa(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?xa(yi):vi,n.setTexture2D(t||a,i)}function Ca(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Si,i)}function wa(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?xa(bi):Ci,n.setTextureCube(t||a,i)}function Ta(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||xi,i)}function Ea(e){switch(e){case 5126:return oa;case 35664:return sa;case 35665:return ca;case 35666:return la;case 35674:return ua;case 35675:return da;case 35676:return fa;case 5124:case 35670:return pa;case 35667:case 35671:return ma;case 35668:case 35672:return ha;case 35669:case 35673:return ga;case 5125:return _a;case 36294:return va;case 36295:return ya;case 36296:return ba;case 35678:case 36198:case 36298:case 36306:case 35682:return Sa;case 35679:case 36299:case 36307:return Ca;case 35680:case 36300:case 36308:case 36293:return wa;case 36289:case 36303:case 36311:case 36292:return Ta}}function eo(e,t){e.uniform1fv(this.addr,t)}function to(e,t){let n=na(t,this.size,2);e.uniform2fv(this.addr,n)}function no(e,t){let n=na(t,this.size,3);e.uniform3fv(this.addr,n)}function ro(e,t){let n=na(t,this.size,4);e.uniform4fv(this.addr,n)}function io(e,t){let n=na(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ao(e,t){let n=na(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function oo(e,t){let n=na(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function so(e,t){e.uniform1iv(this.addr,t)}function co(e,t){e.uniform2iv(this.addr,t)}function lo(e,t){e.uniform3iv(this.addr,t)}function uo(e,t){e.uniform4iv(this.addr,t)}function fo(e,t){e.uniform1uiv(this.addr,t)}function po(e,t){e.uniform2uiv(this.addr,t)}function mo(e,t){e.uniform3uiv(this.addr,t)}function ho(e,t){e.uniform4uiv(this.addr,t)}function go(e,t,n){let r=this.cache,i=t.length,a=aa(n,i),o;ra(r,a)||(e.uniform1iv(this.addr,a),ia(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?xa(yi):vi;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _o(e,t,n){let r=this.cache,i=t.length,a=aa(n,i);ra(r,a)||(e.uniform1iv(this.addr,a),ia(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Si,a[e])}function vo(e,t,n){let r=this.cache,i=t.length,a=aa(n,i),o;ra(r,a)||(e.uniform1iv(this.addr,a),ia(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?xa(bi):Ci;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function yo(e,t,n){let r=this.cache,i=t.length,a=aa(n,i);ra(r,a)||(e.uniform1iv(this.addr,a),ia(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||xi,a[e])}function bo(e){switch(e){case 5126:return eo;case 35664:return to;case 35665:return no;case 35666:return ro;case 35674:return io;case 35675:return ao;case 35676:return oo;case 5124:case 35670:return so;case 35667:case 35671:return co;case 35668:case 35672:return lo;case 35669:case 35673:return uo;case 5125:return fo;case 36294:return po;case 36295:return mo;case 36296:return ho;case 35678:case 36198:case 36298:case 36306:case 35682:return go;case 35679:case 36299:case 36307:return _o;case 35680:case 36300:case 36308:case 36293:return vo;case 36289:case 36303:case 36311:case 36292:return yo}}var xo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ea(t.type)}},So=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bo(t.type)}},Co=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},wo=/(\w+)(\])?(\[|\.)?/g;function To(e,t){e.seq.push(t),e.map[t.id]=t}function Eo(e,t,n){let r=e.name,i=r.length;for(wo.lastIndex=0;;){let a=wo.exec(r),o=wo.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){To(n,l===void 0?new xo(s,e,t):new So(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Co(s),To(n,e)),n=e}}}var es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Eo(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ts(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ns=37297,rs=0;function is(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var as=new wn;function os(e){Tn._getMatrix(as,Tn.workingColorSpace,e);let t=`mat3( ${as.elements.map(e=>e.toFixed(4))} )`;switch(Tn.getTransfer(e)){case xn:return[t,`LinearTransferOETF`];case ot:return[t,`sRGBTransferOETF`];default:return Ce(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ss(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+is(e.getShaderSource(t),r)}return i}var cs={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ls=new m;function us(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ds(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function fs(e){return e!==``}function ps(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ms(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hs=/^[ \t]*#include +<([\w\d./]+)>/gm;function gs(e){return e.replace(hs,_s)}function _s(e,t){let n=rr[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return gs(n)}var vs=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ys(e){return e.replace(vs,bs)}function bs(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function xs(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Ss={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Cs={302:`ENVMAP_MODE_REFRACTION`},ws={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ts(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Ss[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=function(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Cs[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}(n),d=function(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ws[e.combine]||`ENVMAP_BLENDING_NONE`}(n),f=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fs).join(`
`)}(n),p=us(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fs).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fs).join(`
`)).length>0&&(g+=`
`)):(h=[xs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fs).join(`
`),g=[xs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:rr.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=cs[t];return n===void 0?(Ce(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,rr.colorspace_pars_fragment,function(e,t){let n=os(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Tn.getLuminanceCoefficients(ls),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ls.x.toFixed(4)}, ${ls.y.toFixed(4)}, ${ls.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fs).join(`
`)),o=gs(o),o=ps(o,n),o=ms(o,n),s=gs(s),s=ps(s,n),s=ms(s,n),o=ys(o),s=ys(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ts(i,i.VERTEX_SHADER,v),x=ts(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ss(i,b,`vertex`),n=ss(i,x,`fragment`);E(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Ce(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new es(i,m),w=ds(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ns)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rs++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Es=0,ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tc(e),t.set(e,n)),n}},tc=class{constructor(e){this.id=Es++,this.code=e,this.usedTimes=0}};function nc(e,t,n,r,i,a){let o=new gn,s=new ec,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision))!==i.precision&&Ce(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`);let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0,ee,E,D,O;if(_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3),x){let e=hr[x];ee=e.vertexShader,E=e.fragmentShader}else{ee=i.vertexShader,E=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),D=e.id,O=t.id}let te=e.getRenderTarget(),k=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,ne=!!i.map,M=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,we=me&&!!i.clearcoatNormalMap,Te=me&&!!i.clearcoatRoughnessMap,Ee=he&&!!i.diffuseRoughnessMap,et=ve&&!!i.iridescenceMap,tt=ve&&!!i.iridescenceThicknessMap,nt=ye&&!!i.sheenColorMap,rt=ye&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=be&&!!i.transmissionMap,ct=be&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,ft=!!i.alphaHash,pt=!!i.extensions,mt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(mt=e.toneMapping);let ht=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,gt={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:ee,fragmentShader:E,defines:i.defines,customVertexShaderID:D,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Tn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:M,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?ht.length-1:null,envMapSize:ie?ht[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&function(e){return e===1030||e===37490||e===36285}(i.normalMap.format),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:he,diffuseRoughnessMap:Ee,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:ye,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:be,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:ft,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||pe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ne||ut),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Tn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Tn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=hr[t];n=dt.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Ts(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function rc(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ic(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ac(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function oc(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ic),r.length>1&&r.sort(t||ac),i.length>1&&i.sort(t||ac)}}}function sc(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new oc,e.set(t,[i])):n>=r.length?(i=new oc,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function cc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new m,color:new L};break;case`SpotLight`:n={position:new m,direction:new m,color:new L,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new m,color:new L,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new m,skyColor:new L,groundColor:new L};break;case`RectAreaLight`:n={color:new L,position:new m,halfWidth:new m,halfHeight:new m}}return e[t.id]=n,n}}}function lc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var uc=0;function dc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function fc(e){let t=new cc,n=lc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new m,a=new be,o=new be;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(dc);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=R.LTC_FLOAT_1,r.rectAreaLTC2=R.LTC_FLOAT_2):(r.rectAreaLTC1=R.LTC_HALF_1,r.rectAreaLTC2=R.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=uc++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function pc(e){let t=new fc(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function mc(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new pc(e),t.set(n,[a])):r>=i.length?(a=new pc(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var hc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gc=`uniform sampler2D shadow_pass;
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
}`,_c=[new m(1,0,0),new m(-1,0,0),new m(0,1,0),new m(0,-1,0),new m(0,0,1),new m(0,0,-1)],vc=[new m(0,-1,0),new m(0,-1,0),new m(0,0,1),new m(0,0,-1),new m(0,-1,0),new m(0,-1,0)],yc=new be,bc=new m,xc=new m;function Sc(e,t,n){let i=new xe,a=new _,o=new _,s=new oe,c=new se,l=new tn,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _},radius:{value:4}},vertexShader:hc,fragmentShader:gc}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new N;g.setAttribute(`position`,new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new v(g,m),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(Ce(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=x!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,d=t.length;l<d;l++){let d=t[l],p=d.shadow;if(p===void 0){Ce(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let g=p.getFrameExtents();a.multiply(g),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/g.x),a.x=o.x*g.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/g.y),a.y=o.y*g.y,p.mapSize.y=o.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){Ce(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Et(a.x,a.y,{format:le,type:mn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new j(a.x,a.y,Te),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=r,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=de,p.map.depthTexture.magFilter=de}else d.isPointLight?(p.map=new ir(a.x),p.map.depthTexture=new u(a.x,_e)):(p.map=new Et(a.x,a.y),p.map.depthTexture=new j(a.x,a.y,_e)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=r,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=cn,p.map.depthTexture.magFilter=cn):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=de,p.map.depthTexture.magFilter=de);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let v=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let y=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<v;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),bc.setFromMatrixPosition(d.matrixWorld),e.position.copy(bc),xc.copy(e.position),xc.add(_c[t]),e.up.copy(vc[t]),e.lookAt(xc),e.updateMatrixWorld(),n.makeTranslation(-bc.x,-bc.y,-bc.z),yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(yc,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}i=p.getFrustum(t),w(n,c,r,d,y,this.type)}p.isPointLightShadow!==!0&&this.type===3&&S(p,c),p.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,d,p)};function S(n,r){let i=t.update(y);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Et(a.x,a.y,{format:le,type:mn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,y,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,h,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],r,a,o,s,c)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Cc(e,t){let n=new function(){let t=!1,n=new oe,r=null,i=new oe(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Se[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new L(0,0,0),S=0,C=!1,w=null,T=null,ee=null,D=null,O=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=A>=1);let ne=null,M={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new oe().fromArray(re),se=new oe().fromArray(ie);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ue(e.DEPTH_TEST),r.setFunc(3),he(!1),ge(1),ue(e.CULL_FACE),me(0);function ue(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function de(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(de(e.BLEND),p=!1);else if(p===!1&&(ue(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:E(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:E(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:E(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:E(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(fe[n],fe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function he(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ge(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function _e(t,n,i){t?(ue(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):de(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ue,disable:de,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:me,setMaterial:function(t,a){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let o=t.side===1;a&&(o=!o),he(o),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:he,setCullFace:ge,setLineWidth:function(t){t!==ee&&(k&&e.lineWidth(t),ee=t)},setPolygonOffset:_e,setScissorTest:function(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+te-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+te-1:ne);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){E(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){E(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){E(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){E(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){E(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){E(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){E(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){E(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){E(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){E(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new L(0,0,0),S=0,C=!1,w=null,T=null,ee=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function wc(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function v(e,t){return g?new OffscreenCanvas(e,t):x(`canvas`)}function y(e,t,n){let r=1,i=ot(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=v(n,a));let o=t?v(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Ce(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Ce(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function b(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Ce(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||Ce(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?xn:Tn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Ce(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return b(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function A(e){ne(e.target)}function j(e){M(e.target)}function ne(e){e.removeEventListener(`dispose`,A),k(e),re(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function M(e){e.removeEventListener(`dispose`,j),k(e),oe(e)}function re(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function oe(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let se=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Ce(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Ce(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let fe={[Ee]:e.REPEAT,[ut]:e.CLAMP_TO_EDGE,[ie]:e.MIRRORED_REPEAT},pe={[de]:e.NEAREST,[D]:e.NEAREST_MIPMAP_NEAREST,[S]:e.NEAREST_MIPMAP_LINEAR,[cn]:e.LINEAR,[bt]:e.LINEAR_MIPMAP_NEAREST,[St]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&it(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=de,s=s!==1003&&s!==1006&&a.mipmaps.length>0?D:de),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),te(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ce(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ve(n.start,r.width,4),c=ve(t.start,r.width,4);n.start<=i+1&&a===c&&ve(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function be(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=_e(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Tn.getPrimaries(Tn.workingColorSpace),r=o.colorSpace===``?null:Tn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=y(o.image,!1,i.maxTextureSize);r=at(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=T(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ge(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,S=u.dataReady,w=O(o,r);if(o.isDepthTexture)h=ee(o.format===Tt,o.type),x&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&x&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(x&&n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height),S&&ye(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(S){if(o.layerUpdates.size>0){let r=me(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else Ce(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&x&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?Ce(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,r.width,r.height,r.depth),S){if(o.layerUpdates.size>0){let t=me(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(x&&n.texStorage3D(e.TEXTURE_3D,w,h,r.width,r.height,r.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(x){if(v)n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<w;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(x||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&x){let t=ot(_[0]);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(x){let t=ot(r);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);b(o)&&o.mipmapsAutoUpdate===!0&&C(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,o,s){if(o.image.length!==6)return;let c=_e(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Tn.getPrimaries(Tn.workingColorSpace),r=o.colorSpace===``?null:Tn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=y(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=at(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=T(o.internalFormat,g,_,o.normalized,o.colorSpace),x=o.isVideoTexture!==!0,S=u.__version===void 0||c===!0,w=l.dataReady,E=O(o,h),D;if(ge(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=ee(o.format===Tt,o.type),S){if(x)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){x&&S&&n.texStorage2D(e.TEXTURE_CUBE_MAP,E,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let i=D[r];o.format===1023?x?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?Ce(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):x?w&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(D=o.mipmaps,x&&S){D.length>0&&E++;let t=ot(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,E,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){x?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;x?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{x?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];x?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}b(o)&&o.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=T(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),rt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,nt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;rt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=T(o.internalFormat,c,l,o.normalized,o.colorSpace);rt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ue(i.depthTexture,0):le(i.depthTexture,0);let u=c.__webglTexture,d=nt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)rt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)rt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function et(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Te(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(i.__webglFramebuffer[0],t,0):Te(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),we(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),we(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let tt=[];function nt(e){return Math.min(i.maxSamples,e.samples)}function rt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function at(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Tn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Ce(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):E(`WebGLTextures: Unsupported texture color space:`,n)),t}function ot(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=se;return e>=i.maxTextures&&Ce(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=le,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ue,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&et(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,j),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&rt(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=T(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=nt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),we(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ge(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);b(i)?C(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ge(c,a),Se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),b(a)&&C(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ge(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);b(i)?C(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&et(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(b(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(rt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(tt.length=0,tt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&tt.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=rt,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?M(t):ne(t))}m.clear(),d.clear()}}function Tc(e,t){return{convert:function(n,r=``){let i,a=Tn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Ec=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,el=`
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

}`,tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new k(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fe({vertexShader:Ec,fragmentShader:el,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new v(new at(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nl=class extends T{constructor(e,t){super();let i=this,a=null,o=1,s=null,c=`local-floor`,l=1,u=null,d=null,f=null,p=null,m=null,h=null,g=typeof XRWebGLBinding<`u`,v=new tl,y={},b=t.getContextAttributes(),x=null,S=null,C=[],T=[],ee=new _,E=null,D=null,O=new w;O.viewport=new oe;let te=new w;te.viewport=new oe;let A=[O,te],M=new un,re=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ne,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ne,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ne,C[e]=t),t.getHandSpace()};function ae(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){a.removeEventListener(`select`,ae),a.removeEventListener(`selectstart`,ae),a.removeEventListener(`selectend`,ae),a.removeEventListener(`squeeze`,ae),a.removeEventListener(`squeezestart`,ae),a.removeEventListener(`squeezeend`,ae),a.removeEventListener(`end`,se),a.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<C.length;e++){let t=T[e];t!==null&&(T[e]=null,C[e].disconnect(t))}re=null,ie=null,v.reset();for(let e in y)delete y[e];if(e.setRenderTarget(x),m=null,p=null,f=null,a=null,S=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(ee.width,ee.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}i.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){o=e,i.isPresenting===!0&&Ce(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,i.isPresenting===!0&&Ce(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(a,t)),f},this.getFrame=function(){return h},this.getSession=function(){return a},this.setSession=async function(n){if((a=n)!==null){if(x=e.getRenderTarget(),a.addEventListener(`select`,ae),a.addEventListener(`selectstart`,ae),a.addEventListener(`selectend`,ae),a.addEventListener(`squeeze`,ae),a.addEventListener(`squeezestart`,ae),a.addEventListener(`squeezeend`,ae),a.addEventListener(`end`,se),a.addEventListener(`inputsourceschange`,ce),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,i=null,s=null;b.depth&&(s=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?Tt:r,i=b.stencil?ht:_e);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:o};f=this.getBinding(),p=f.createProjectionLayer(c),a.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new Et(p.textureWidth,p.textureHeight,{format:hn,type:bn,depthTexture:new j(p.textureWidth,p.textureHeight,i,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(a,t,n),a.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Et(m.framebufferWidth,m.framebufferHeight,{format:hn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,s=await a.requestReferenceSpace(c),fe.setContext(a),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(a===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),M.near=te.near=O.near=t,M.far=te.far=O.far=n,(re!==M.near||ie!==M.far)&&(a.updateRenderState({depthNear:M.near,depthFar:M.far}),re=M.near,ie=M.far),M.layers.mask=e.layers.mask|6,O.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let r=e.parent,i=M.cameras;le(M,r);for(let e=0;e<i.length;e++)le(i[e],r);M.projectionMatrix.copy(O.projectionMatrix),M.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),ue(e,M,r)};function ue(e,t,r){r===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(r.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=n*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(p!==null||m!==null)return l},this.setFoveation=function(e){l=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)},this.getCameraTexture=function(e){return y[e]};let de=null,fe=new tr;fe.setAnimationLoop(function(t,n){if(d=n.getViewerPose(u||s),h=n,d!==null){let t=d.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let n=!1;t.length!==M.cameras.length&&(M.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(m!==null)a=m.getViewport(i);else{let t=f.getViewSubImage(p,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[r];o===void 0&&(o=new w,o.layers.enable(r),o.viewport=new oe,A[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),n===!0&&M.cameras.push(o)}let r=a.enabledFeatures;if(r&&r.includes(`depth-sensing`)&&a.depthUsage==`gpu-optimized`&&g){f=i.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,a.renderState)}if(r&&r.includes(`camera-access`)&&g){e.state.unbindTexture(),f=i.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new k,y[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=T[e],r=C[e];t!==null&&r!==void 0&&r.update(t,n,u||s)}de&&de(t,n),n.detectedPlanes&&i.dispatchEvent({type:`planesdetected`,data:n}),h=null}),this.setAnimationLoop=function(e){de=e},this.dispose=function(){}}},rl=new be,il=new wn;il.set(-1,0,0,0,1,0,0,0,1);function al(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(rl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(il),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,En(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function ol(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Ce(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Ce(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var sl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cl=null;function ll(){return cl===null&&(cl=new en(sl,16,16,le,mn),cl.name=`DFG_LUT`,cl.minFilter=cn,cl.magFilter=cn,cl.wrapS=ut,cl.wrapT=ut,cl.generateMipmaps=!1,cl.needsUpdate=!0),cl}var ul=class{constructor(e={}){let{canvas:t=ue(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1,outputBufferType:_=bn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=o;let y=_,x=new Set([Ct,b,s]),S=new Set([bn,_e,ye,ht,d,Cn]),w=new Uint32Array(4),T=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,O=null,te=[],k=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ne=!1,M=null,re=null,ie=null,ae=null;this._outputColorSpace=lt;let se=0,ce=0,le=null,de=-1,fe=null,pe=new oe,me=new oe,he=null,ge=new L(0),ve=0,Se=t.width,we=t.height,Te=1,Ee=null,et=null,tt=new oe(0,0,Se,we),rt=new oe(0,0,Se,we),it=!1,at=new xe,ot=new nt,st=!1,ct=!1,ut=new be,dt=new m,ft=new oe,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function gt(){return le===null?Te:1}let N=n;function _t(e,n){return t.getContext(e,n)}let vt,yt,P,bt,F,xt,wt,Tt,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,I,pn,hn;try{let e={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,vn,!1),t.addEventListener(`webglcontextrestored`,yn,!1),t.addEventListener(`webglcontextcreationerror`,xn,!1),N===null){let t=`webgl2`;if((N=_t(t,e))===null)throw _t(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}gn()}catch(e){throw t.removeEventListener(`webglcontextlost`,vn,!1),t.removeEventListener(`webglcontextrestored`,yn,!1),t.removeEventListener(`webglcontextcreationerror`,xn,!1),E(`WebGLRenderer: `+e.message),e}function gn(){vt=new ui(N),vt.init(),I=new Tc(N,vt),yt=new Sr(N,vt,e,I),P=new Cc(N,vt),yt.reversedDepthBuffer&&g&&P.buffers.depth.setReversed(!0),re=N.createFramebuffer(),ie=N.createFramebuffer(),ae=N.createFramebuffer(),bt=new pi(N),F=new rc,xt=new wc(N,vt,P,F,yt,I,bt),wt=new li(j),Tt=new nr(N),pn=new br(N,Tt),en=new di(N,Tt,bt,pn),tn=new hi(N,en,Tt,pn,bt),un=new mi(N,yt,xt),sn=new Cr(F),nn=new nc(j,wt,vt,yt,pn,sn),rn=new al(j,F),an=new sc,on=new mc(vt),ln=new yr(j,wt,P,tn,v,u),cn=new Sc(j,tn,yt),hn=new ol(N,bt,yt,P),dn=new xr(N,vt,bt),fn=new fi(N,vt,bt),bt.programs=nn.programs,j.capabilities=yt,j.extensions=vt,j.properties=F,j.renderLists=an,j.shadowMap=cn,j.state=P,j.info=bt}y!==1009&&(A=new _i(y,t.width,t.height,l,r,a));let _n=new nl(j,N);this.xr=_n,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=vt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=vt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(e){e!==void 0&&e!==Te&&(Te=e,this.setSize(Se,we,!1))},this.getSize=function(e){return e.set(Se,we)},this.setSize=function(e,n,r=!0){_n.isPresenting?Ce(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,we=n,t.width=Math.floor(e*Te),t.height=Math.floor(n*Te),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*Te,we*Te).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,we=n,Te=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009)E(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Ce(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(tt)},this.setViewport=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),P.viewport(pe.copy(tt).multiplyScalar(gt()).round())},this.getScissor=function(e){return e.copy(rt)},this.setScissor=function(e,t,n,r){e.isVector4?rt.set(e.x,e.y,e.z,e.w):rt.set(e,t,n,r),P.scissor(me.copy(rt).multiplyScalar(gt()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(e){P.setScissorTest(it=e)},this.setOpaqueSort=function(e){Ee=e},this.setTransparentSort=function(e){et=e},this.getClearColor=function(e){return e.copy(ln.getClearColor())},this.setClearColor=function(){ln.setClearColor(...arguments)},this.getClearAlpha=function(){return ln.getClearAlpha()},this.setClearAlpha=function(){ln.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=x.has(t)}if(e){let e=le.texture.type,t=S.has(e),n=ln.getClearColor(),r=ln.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(w[0]=i,w[1]=a,w[2]=o,w[3]=r,N.clearBufferuiv(N.COLOR,0,w)):(T[0]=i,T[1]=a,T[2]=o,T[3]=r,N.clearBufferiv(N.COLOR,0,T))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vn,!1),t.removeEventListener(`webglcontextrestored`,yn,!1),t.removeEventListener(`webglcontextcreationerror`,xn,!1),A!==null&&A.dispose(),ln.dispose(),an.dispose(),on.dispose(),xt.dispose(),F.dispose(),wt.dispose(),tn.dispose(),en.dispose(),pn.dispose(),hn.dispose(),nn.dispose(),_n.dispose(),_n.removeEventListener(`sessionstart`,er),_n.removeEventListener(`sessionend`,rr),ir.stop()};function vn(e){e.preventDefault(),c(`WebGLRenderer: Context Lost.`),ne=!0}function yn(){c(`WebGLRenderer: Context Restored.`),ne=!1;let e=bt.autoReset,t=cn.enabled,n=cn.autoUpdate,r=cn.needsUpdate,i=cn.type;gn(),bt.autoReset=e,cn.enabled=t,cn.autoUpdate=n,cn.needsUpdate=r,cn.type=i}function xn(e){E(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Sn(e){let t=e.target;t.removeEventListener(`dispose`,Sn),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){nn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&nn.releaseShaderCache(e)})(e),F.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=pt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=R(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=en.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;pn.setup(i,r,s,n,c);let h,g=dn;if(c!==null&&(h=Tt.get(c),(g=fn).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*gt()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*gt()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(vt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Tt.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function wn(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),st===!0&&sn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,dr(e,t,r),e.side=0,e.needsUpdate=!0,dr(e,t,r),e.side=2):dr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),O=on.get(n),O.init(t),k.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),M!==null&&M.updateLights(O.state.lightsArray),ct=this.localClippingEnabled,(st=sn.init(this.clippingPlanes,ct))===!0&&sn.setGlobalState(this.clippingPlanes,t),M!==null&&cn.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];wn(o,n,t,e),r.add(o)}else wn(i,n,t,e),r.add(i)}}),O=k.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}vt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let En=null;function er(){ir.stop()}function rr(){ir.start()}let ir=new tr;ir.setAnimationLoop(function(e){En&&En(e)}),typeof self<`u`&&ir.setContext(self),this.setAnimationLoop=function(e){En=e,_n.setAnimationLoop(e),e===null?ir.stop():ir.start()},_n.addEventListener(`sessionstart`,er),_n.addEventListener(`sessionend`,rr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){E(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;M!==null&&M.renderStart(e,t);let n=_n.enabled===!0&&_n.isPresenting===!0,r=A!==null&&(le===null||n)&&A.begin(j,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_n.enabled===!0&&_n.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(_n.cameraAutoUpdate===!0&&_n.updateCamera(t),t=_n.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,le),O=on.get(e,k.length),O.init(t),O.state.textureUnits=xt.getTextureUnits(),k.push(O),ut.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ot.setFromArrayCamera(t):at.setFromProjectionMatrix(ut,i,t.reversedDepth),ct=this.localClippingEnabled,st=sn.init(this.clippingPlanes,ct),D=an.get(e,te.length),D.init(),te.push(D),this.info.render.frame++,_n.enabled===!0&&_n.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&ar(e,t,-1/0,j.sortObjects)}ar(e,t,0,j.sortObjects),D.finish(),M!==null&&M.updateLights(O.state.lightsArray),j.sortObjects===!0&&D.sort(Ee,et),(mt=_n.enabled===!1||_n.isPresenting===!1||_n.hasDepthSensing()===!1)&&ln.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),st===!0&&sn.beginShadows();let a=O.state.shadowsArray;if(cn.render(a,e,t),st===!0&&sn.endShadows(),(r&&A.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)sr(n,r,e,i[t]);mt&&ln.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];or(D,e,n,n.viewport)}}else r.length>0&&sr(n,r,e,t),mt&&ln.render(e),or(D,e,t)}le!==null&&ce===0&&(xt.updateMultisampleRenderTarget(le),xt.updateRenderTargetMipmap(le)),r&&A.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),pn.resetDefaultState(),de=-1,fe=null,k.pop(),k.length>0?(O=k[k.length-1],xt.setTextureUnits(O.state.textureUnits),st===!0&&sn.setGlobalState(j.clippingPlanes,O.state.camera)):O=null,te.pop(),D=te.length>0?te[te.length-1]:null,M!==null&&M.renderEnd()};function ar(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ot:at;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ft.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ut);let i=tn.update(e),a=e.material;a.visible&&D.push(e,i,a,n,ft.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ot:at;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=tn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ft.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ft.copy(e.boundingSphere.center)),ft.applyMatrix4(e.matrixWorld).applyMatrix4(ut)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,ft.z,s,t)}}else a.visible&&D.push(e,i,a,n,ft.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ar(i[e],t,n,r)}function or(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),st===!0&&sn.setGlobalState(j.clippingPlanes,n),r&&P.viewport(pe.copy(r)),i.length>0&&cr(i,t,n),a.length>0&&cr(a,t,n),o.length>0&&cr(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function sr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[r.id]===void 0){let e=vt.has(`EXT_color_buffer_half_float`)||vt.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[r.id]=new Et(1,1,{generateMipmaps:!0,type:e?mn:bn,minFilter:St,samples:Math.max(4,yt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tn.workingColorSpace})}let i=O.state.transmissionRenderTarget[r.id],o=r.viewport||pe;i.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(i),j.getClearColor(ge),(ve=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),mt&&ln.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),O.setupLightsView(r),st===!0&&sn.setGlobalState(j.clippingPlanes,r),cr(e,n,r),xt.updateMultisampleRenderTarget(i),xt.updateRenderTargetMipmap(i),vt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,lr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(xt.updateMultisampleRenderTarget(i),xt.updateRenderTargetMipmap(i))}j.setRenderTarget(s,c,l),j.setClearColor(ge,ve),d!==void 0&&(r.viewport=d),j.toneMapping=u}function cr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&lr(o,t,n,s,l,c)}}function lr(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function ur(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function dr(e,t,n){t.isScene!==!0&&(t=pt);let r=F.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=nn.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=nn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=wt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Sn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return mr(e,s),d}else s.uniforms=nn.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,j),d=nn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=sn.uniform),mr(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ur(O.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function fr(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=dr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function pr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=es.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function mr(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function R(e,t,n,r,i){t.isScene!==!0&&(t=pt),xt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?j.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Tn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=wt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),y=O.state.lights;if(st===!0&&(ct===!0||e!==fe)){let t=e===fe&&r.id===de;sn.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==sn.numPlanes||v.numIntersection!==sn.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ur(O.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?fr(r,t,i,s,h):dr(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(P.useProgram(S.program)&&(T=w=C=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(N,`projectionMatrix`,e.projectionMatrix),E.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(N,dt.setFromMatrixPosition(e.matrixWorld)),yt.logarithmicDepthBuffer&&E.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(N,`sunShadowMap`,y.state.sunShadowMap,xt),y.state.directionalShadowMap.length>0&&E.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,xt),y.state.spotShadowMap.length>0&&E.setValue(N,`spotShadowMap`,y.state.spotShadowMap,xt),y.state.pointShadowMap.length>0&&E.setValue(N,`pointShadowMap`,y.state.pointShadowMap,xt)),i.isSkinnedMesh){E.setOptional(N,i,`bindMatrix`),E.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(N,`boneTexture`,e.boneTexture,xt))}i.isBatchedMesh&&(E.setOptional(N,i,`batchingTexture`),E.setValue(N,`batchingTexture`,i._matricesTexture,xt),E.setOptional(N,i,`batchingIdTexture`),E.setValue(N,`batchingIdTexture`,i._indirectTexture,xt),E.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(N,`batchingColorTexture`,i._colorsTexture,xt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&un.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=ll()),w){if(E.setValue(N,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&hr(D,T),a&&r.fog===!0&&rn.refreshFogUniforms(D,a),rn.refreshMaterialUniforms(D,r,Te,we,O.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=ee,t=0;for(let n of O.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution,D.probesIntensity.value=e.intensity}es.upload(N,pr(v),D,xt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(es.upload(N,pr(v),D,xt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(N,`center`,i.center),E.setValue(N,`modelViewMatrix`,i.modelViewMatrix),E.setValue(N,`normalMatrix`,i.normalMatrix),E.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];hn.update(n,S),hn.bind(n,S)}}return S}function hr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,P.viewport(pe),P.scissor(me),P.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)xt.setupRenderTarget(e);else if(o.__hasExternalTextures)xt.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);xt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&xt.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(tt).multiplyScalar(Te).round(),me.copy(rt).multiplyScalar(Te).round(),he=it;if(n!==0&&(r=re),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(pe),P.scissor(me),P.setScissorTest(he),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}de=-1};function gr(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=yt.textureFormatReadable(e.format),t.__typeReadable=yt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){E(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=gr(o);if(u.__formatReadable===!1){E(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){E(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,I.convert(c),I.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=gr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,I.convert(u),I.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await C(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;xt.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=I.convert(t.format),_=I.convert(t.type),v;t.isData3DTexture?(xt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(xt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(xt.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,ie),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&xt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?xt.setTextureCube(e,0):e.isData3DTexture?xt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?xt.setTexture2DArray(e,0):xt.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,P.reset(),pn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tn._getUnpackColorSpace()}},z=`#f6efe0`,dl=`#eab65a`,fl=`#c4552f`,pl=`#efe6d3`,B=`#9a6236`,V=`#623d24`,ml=`#5f8f3c`,hl=`#7fae4c`,gl=`#c3b9a6`,_l=`#2f7f7c`,vl=`#26384f`,yl=`#c23a2c`,bl=`#d8487f`,H=`#dca83f`,U=`#2b2f36`,W=`#f7f1e2`,G=`#aab2b7`,xl=`#b5623d`,Sl=`#7fa353`,Cl={bevel:.035,colours:{[B]:`wood`,[V]:`wood`,[z]:`plaster`,[dl]:`plaster`,[pl]:`plaster`,[fl]:`tiles`,[gl]:`stone`,[ml]:`leaf`,[hl]:`leaf`,[G]:`metal`,[xl]:`stone`,[Sl]:`grass`}},wl=(e,t,n,r,i,a=xl)=>e.of(`stone`).turned([[0,0],[.2,0],[.23,.05],[.31,.42],[.36,.42],[.37,.52],[.32,.53],[.3,.46]].map(([e,t])=>[e*i,t*i]),t,n,r,a).cylinder(.3*i,.3*i,.02*i,t,n+.46*i,r,`#4a3524`,16).turned([[0,0],[.33,0],[.38,.05]].map(([e,t])=>[e*i,t*i]),t,n-.005,r,a).of(),Tl=(e,t,n,r,i=1,a)=>{wl(e,t,n,r,i),e.of(`leaf`).rod([t,n+.45*i,r],[t+.03,n+.75*i,r],.04*i,V).bush(.45*i,t,n+.92*i,r,ml,190,a).bush(.28*i,t+.24*i,n+1.2*i,r+.08,hl,100,a).of()},El=(e,t,n,r,i=1,a=16)=>{wl(e,t,n,r,i,`#e9e2d2`),eu(e,t,n+.45*i,r,i,a)},eu=(e,t,n,r,i=1,a=16)=>e.of(`leaf`).fronds(a,1.7*i,.2*i,t,n,r,ml).fronds(Math.round(a/2),1.2*i,.17*i,t,n,r,hl,1.25).of(),tu=(e,t,n,r,i=_l,a=0)=>e.at(t,n,r,a,e=>{for(let t of[-1,1])e.rod([t*.33,0,.32],[t*.31,.66,.3],.032,B,.045).rod([t*.33,0,-.38],[t*.31,.66,-.31],.032,B,.042).rod([t*.31,.62,-.31],[t*.29,1.5,-.46],.042,B,.03),e.rod([t*.32,.26,.3],[t*.32,.26,-.34],.02,B);e.box(.76,.07,.74,0,.64,0,B).tilted(.62,.17,.05,0,1.4,-.445,-.16,B).tilted(.58,.1,.035,0,1.13,-.4,-.16,B).tilted(.58,.1,.035,0,.93,-.365,-.16,B),e.of(`fabric`).pillow(.68,.13,.64,0,.76,.02,i).of()}),nu=[`#a63a30`,`#2f6f6d`,`#c9973a`,`#2f4258`,`#c27a55`,`#e6dcc5`,`#5f7f45`,`#6d5380`,`#3f5f86`,`#8a4a3a`];function ru(e,t,n,r,i,a=.56){let o=t;for(;o<n-.12;){let t=.07+e.random()*.075,n=a*(.66+e.random()*.34),s=.3+e.random()*.09,c=nu[Math.floor(e.random()*nu.length)],l=i+.19;e.of(`fabric`).box(t,n,s,o+t/2,r,l-s/2,c).of(`paint`).box(t*.72,n-.035,s-.02,o+t/2,r+.025,l-s/2-.018,W);let u=e.random()>.5?`#e3c272`:W;e.box(t*.7,.025,.006,o+t/2,r+n*.78,l+.002,u).box(t*.7,.012,.006,o+t/2,r+n*.16,l+.002,u).of(),o+=t+.006}}function iu(e,t,n,r){e.box(t,n,.04,0,0,-.28,V);for(let r of[-1,1])e.box(.07,n,.58,r*(t-.07)/2,0,0,B);let i=(n-.13)/(r-1);for(let n=0;n<r;n++)e.box(t-.14,.055,.55,0,.07+n*i,0,B);return e.box(t-.14,.07,.03,0,0,.2,V).box(t+.08,.05,.64,0,n,0,B),e=>.125+e*i}var au=(e,t,n,r,i,a,o=V,s=.09)=>e.of(`wood`).box(t,s,.08,r,i,a,o).box(t,s,.08,r,i+n-s,a,o).box(s,n-s*1.6,.08,r-t/2+s/2,i+s*.8,a,o).box(s,n-s*1.6,.08,r+t/2-s/2,i+s*.8,a,o).of(`paint`).box(t-s,n-s,.03,r,i+s/2,a-.01,W).of(),ou=(e,t,n,r,i=W,a=i,o=1)=>{e.of(`gloss`),a&&e.turned([[0,0],[.08,0],[.17,.025],[.18,.035],[.1,.015]],t,n,r,a);let s=a?.02:0;e.turned([[.05,0],[.065,.01],[.1,.07],[.11,.15],[.1,.15],[.09,.075],[0,.03]],t,n+s,r,i).tube([[t+o*.1,n+s+.125,r],[t+o*.17,n+s+.115,r],[t+o*.165,n+s+.055,r],[t+o*.085,n+s+.045,r]],.013,i).cylinder(.097,.097,.004,t,n+s+.125,r,`#7d4320`,16).of()},su=(e,t,n,r,i=.27)=>{e.of(`paint`).globe(i,t,n,r,`#f2efe6`);let a=(1+Math.sqrt(5))/2,o=Math.hypot(1,a);for(let s of[-1,1])for(let c of[-a,a])for(let[a,l,u]of[[0,s,c],[s,c,0],[c,0,s]])e.globe(i*.34,t+a/o*i*.71,n+l/o*i*.71,r+u/o*i*.71,U);e.of()},cu=new m;function lu(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;cu.copy(t),cu[r]=0,cu.normalize();let l=.5*o/(o+s),u=1-cu.angleTo(e)/c;return Math.sign(cu[n])===1?u*l:s/(o+s)+l+l*(1-u)}var uu=class e extends nn{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new m,c=new m,l=new m(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,h=new m,g=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:h.set(1,0,0),f[a+0]=lu(h,c,`z`,`y`,i,n),f[a+1]=1-lu(h,c,`y`,`z`,i,t);break;case 1:h.set(-1,0,0),f[a+0]=1-lu(h,c,`z`,`y`,i,n),f[a+1]=1-lu(h,c,`y`,`z`,i,t);break;case 2:h.set(0,1,0),f[a+0]=1-lu(h,c,`x`,`z`,i,e),f[a+1]=lu(h,c,`z`,`x`,i,n);break;case 3:h.set(0,-1,0),f[a+0]=1-lu(h,c,`x`,`z`,i,e),f[a+1]=1-lu(h,c,`z`,`x`,i,n);break;case 4:h.set(0,0,1),f[a+0]=1-lu(h,c,`x`,`y`,i,e),f[a+1]=1-lu(h,c,`y`,`x`,i,t);break;case 5:h.set(0,0,-1),f[a+0]=lu(h,c,`x`,`y`,i,e),f[a+1]=1-lu(h,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},du=rr.lights_fragment_begin.replace(`getPointLightInfo( pointLight, geometryPosition, directLight );`,`$& directLight.color *= smoothstep( 0.0, 0.08, dot( directLight.direction, nonPerturbedNormal ) );`),fu=[`paint`,`wood`,`fabric`,`plaster`,`tiles`,`stone`,`grass`,`leaf`,`gloss`,`metal`],pu=`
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
`,mu=`
  if (uCorners > 0.5) {
    vec3 open = 1.0 - abs(normalize(vRoomFace));
    vec3 edge = vec3(4.0 - abs(vInRoom.x), min(vInRoom.y, 4.5 - vInRoom.y), vInRoom.z + 4.0);
    vec3 dim = 1.0 - 0.42 * open * exp(-max(edge, 0.0) * 2.1);
    diffuseColor.rgb *= dim.x * dim.y * dim.z;
  }
`;function hu(e,t){return e.onBeforeCompile=e=>{e.uniforms.uInRoom={value:t??new be},e.uniforms.uCorners={value:+!!t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
${pu}`).replace(`#include <color_fragment>`,`#include <color_fragment>
vec3 made = surfaceAt(vSpot, normalize(vFace));
diffuseColor.rgb *= made.x;
${mu}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = made.z;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = is(9.0) ? 0.55 : 0.0;`).replace(`#include <lights_fragment_begin>`,du).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec3 dx = dFdx(-vViewPosition); vec3 dy = dFdy(-vViewPosition);
          vec3 r1 = cross(dy, normal); vec3 r2 = cross(normal, dx);
          float det = dot(dx, r1);
          // A step between two tiles is no steeper than this, or single dots would sparkle
          vec2 rise = clamp(vec2(dFdx(made.y), dFdy(made.y)), vec2(-0.7 * length(dx), -0.7 * length(dy)), vec2(0.7 * length(dx), 0.7 * length(dy)));
          vec3 slope = sign(det) * (rise.x * r1 + rise.y * r2);
          normal = normalize(max(abs(det), 1e-9) * normal - slope);
        }`)},e.customProgramCacheKey=()=>`finished`,e}function gu(e){let t=e.index?e.toNonIndexed():e,n=t.clone();for(let e of Object.keys(n.attributes)){let t=n.attributes[e],r=e===`normal`?-1:1;for(let e=0;e<t.count;e+=3){let[n,r]=[e+1,e+2],[i,a,o]=[t.getX(n),t.getY(n),t.getZ(n)];t.setXYZ(n,t.getX(r),t.getY(r),t.getZ(r)),t.setXYZ(r,i,a,o)}if(r<0)for(let e=0;e<t.count;e++)t.setXYZ(e,-t.getX(e),-t.getY(e),-t.getZ(e))}return _n([t,n])}var _u=matchMedia(`(pointer: coarse)`).matches||Math.min(innerWidth,innerHeight)<600;function vu(e){if(e.index)return e;let t=Object.values(e.attributes),n=t[0].count,r=t.reduce((e,t)=>e+t.itemSize,0),i=new Int32Array(n*r),a=0;for(let e of t){let{array:t,itemSize:o}=e;for(let e=0;e<n;e++)for(let n=0;n<o;n++)i[e*r+a+n]=Math.round(t[e*o+n]*4096);a+=o}let o=2**Math.ceil(Math.log2(n*2)),s=new Int32Array(o).fill(-1),c=new Uint32Array(n),l=new Uint32Array(n),u=0;for(let e=0;e<n;e++){let t=0;for(let n=0;n<r;n++)t=Math.imul(t^i[e*r+n],0x9e3779b1)+(t>>>13);let n=(t^t>>>15)&o-1;for(;;){let t=s[n];if(t<0){s[n]=u,l[u]=e,c[e]=u++;break}let a=l[t]*r,d=!0;for(let t=0;d&&t<r;t++)d=i[a+t]===i[e*r+t];if(d){c[e]=t;break}n=n+1&o-1}}let d=new N;for(let[t,n]of Object.entries(e.attributes)){let e=new Float32Array(u*n.itemSize);for(let t=0;t<u;t++)for(let r=0;r<n.itemSize;r++)e[t*n.itemSize+r]=n.array[l[t]*n.itemSize+r];d.setAttribute(t,new vn(e,n.itemSize))}return d.setIndex(new vn(u<65536?new Uint16Array(c):c,1))}var yu=.62,bu=[],xu=new wt,Su=_u?34:62;function Cu(e){for(let t of bu){if(!t.mesh.parent?.parent)continue;t.mesh.geometry.boundingSphere||t.mesh.geometry.computeBoundingSphere(),xu.copy(t.mesh.geometry.boundingSphere).applyMatrix4(t.mesh.matrixWorld);let n=xu.center.distanceTo(e)-xu.radius,r=t.mesh.geometry.drawRange.count===t.large,i=n>Su+(r?-4:4);i!==r&&t.mesh.geometry.setDrawRange(0,i?t.large:1/0)}}function wu(e){let t=new Set;e.traverse(e=>t.add(e));for(let e=bu.length-1;e>=0;e--)t.has(bu[e].mesh)&&bu.splice(e,1)}var Tu=class{finish;body=[];glass=[];height=0;roofing=.62;frame=new be;made=null;dice=7;constructor(e){this.finish=e}random(){return this.dice=this.dice*16807%0x7fffffff,this.dice/0x7fffffff}of(e=null){return this.made=e,this}at(e,t,n,r,i){let a=this.frame.clone();return this.frame.multiply(new be().makeRotationY(f.degToRad(r)).setPosition(e,t,n)),i(this),this.frame.copy(a),this}add(e,t,n,r,i,a=!1){let o=e.index?e.toNonIndexed():e;o.deleteAttribute(`uv`),o.translate(t,n,r),this.finish&&!a&&this.describe(o,i),o.applyMatrix4(this.frame);let s=o.attributes.position.count;return o.attributes.color||this.paint(o,s,i),(a?this.glass:this.body).push(o),o.computeBoundingBox(),this.height=Math.max(this.height,o.boundingBox.max.y),this}describe(e,t){e.computeBoundingBox();let n=e.boundingBox.getSize(new m),r=n.x>=n.y&&n.x>=n.z?0:n.y>=n.z?1:2,i=fu.indexOf(this.made??this.finish.colours[t]??`paint`),a=Math.floor(this.random()*90),o=e.attributes.position.count,s=new Float32Array(o*3);for(let e=0;e<o;e++)s.set([i,r,a],e*3);e.setAttribute(`surface`,new vn(s,3))}paint(e,t,n){let{r,g:i,b:a}=typeof n==`number`?new L().setRGB(n,n,n,ft):new L(n),o=new Float32Array(t*3);for(let e=0;e<t;e++)o.set([r,i,a],e*3);e.setAttribute(`color`,new vn(o,3))}block(e,t,n){let r=Math.min(e,t,n),i=Math.min(this.finish?.bevel??0,r*.3);return i<.012||_u&&r<1||r<(this.finish?.plain??0)||Math.max(e,t,n)>4.3&&r<.2?new nn(e,t,n):new uu(e,t,n,1,i)}mesh(e,t,n,r,i,a=!1){return this.add(e,t,n,r,i,a)}loft(e,t,n=!0,r=!0,i=!1){let a=e[0].length,s=[],c=(e,t,n)=>{s.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2])};for(let t=0;t<e.length-1;t++){let n=e[t],r=e[t+1];for(let e=0;e<a;e++){let t=(e+1)%a;c(n[e],r[e],r[t]),c(n[e],r[t],n[t])}}let l=(e,t)=>{let n=[e.reduce((e,t)=>e+t[0],0)/a,e.reduce((e,t)=>e+t[1],0)/a,e.reduce((e,t)=>e+t[2],0)/a];for(let r=0;r<a;r++){let i=(r+1)%a;t?c(n,e[i],e[r]):c(n,e[r],e[i])}};n&&l(e[0],!0),r&&l(e[e.length-1],!1);let u=new N;u.setAttribute(`position`,new o(s,3));let d=ln(u,1e-4);return d.computeVertexNormals(),u.dispose(),this.add(d,0,0,0,t,i)}scaled(e,t){let n=this.frame.clone();return this.frame.scale(new m(e,e,e)),t(this),this.frame.copy(n),this}box(e,t,n,r=0,i=0,a=0,o=.8){return this.add(this.block(e,t,n),r,i+t/2,a,o)}tilted(e,t,n,r,i,a,o,s){return this.add(this.block(e,t,n).rotateX(o),r,i,a,s)}cylinder(e,t,n,r=0,i=0,a=0,o=.8,s=24){return this.add(new g(e,t,n,s),r,i+n/2,a,o)}dome(e,t=0,n=0,r=0,i=.8){return this.add(new pt(e,24,10,0,Math.PI*2,0,Math.PI/2),t,n,r,i)}ball(e,t=0,n=0,r=0,i=.8){return this.add(new pt(e,14,10),t,n,r,i)}globe(e,t,n,r,i){return this.add(new pt(e,24,18),t,n,r,i)}roof(e,t,n,r=0,i=0,a=0,o=this.roofing){let s=new g(1,1,1,3,1);s.rotateZ(Math.PI/2).rotateX(-Math.PI/2),s.computeBoundingBox();let c=s.boundingBox.getSize(new m);s.translate(0,-s.boundingBox.min.y,0).scale(e/c.x,t/c.y,n/c.z);let l=s.toNonIndexed();return l.computeVertexNormals(),this.add(l,r,i,a,o)}soft(e,t,n,r,i,a,o,s=.45){return this.add(new uu(e,t,n,3,Math.min(e,t,n)*s),r,i+t/2,a,o)}pillow(e,t,n,r,i,a,o,s=0,c=.5){let l=new pt(1,20,14);l.deleteAttribute(`uv`),l.deleteAttribute(`normal`);let u=l.attributes.position,d=(e,t)=>Math.sign(e)*Math.abs(e)**t,f=t<=n&&t<=e?1:n<=e?2:0;for(let r=0;r<u.count;r++){let i=[u.getX(r),u.getY(r),u.getZ(r)].map((e,t)=>d(e,t===f?.9:c));u.setXYZ(r,i[0]*e/2,i[1]*t/2,i[2]*n/2)}let p=ln(l,1e-4);return p.computeVertexNormals(),this.add(p.rotateX(s),r,i,a,o)}turned(e,t,n,r,i,a=22){return this.add(new dn(e.map(([e,t])=>new _(e,t)),a),t,n,r,i)}rod(e,t,n,r,i=n,a=10){let[o,s]=[new m(...e),new m(...t)],c=new g(i,n,o.distanceTo(s),a);c.applyQuaternion(new st().setFromUnitVectors(new m(0,1,0),s.clone().sub(o).normalize()));let l=o.add(s).multiplyScalar(.5);return this.add(c,l.x,l.y,l.z,r)}tube(e,t,n,r=e.length*5){return this.add(new sn(new F(e.map(e=>new m(...e))),r,t,7),0,0,0,n)}hanging(e,t,n,r,i,a,o=4,s=.05){let c=new at(e,t,Math.max(10,o*8),8),l=c.attributes.position;for(let n=0;n<l.count;n++){let[r,i]=[l.getX(n)/e+.5,.5-l.getY(n)/t];l.setXYZ(n,l.getX(n)*(1-.06*Math.sin(i*Math.PI)),l.getY(n)+.015*Math.sin(r*9)*i,Math.sin(r*o*Math.PI*2+i*.7)*s*(.55+.45*i)+Math.sin(r*5+i*4)*s*.4*i)}return c.computeVertexNormals(),this.add(gu(c),n,r-t/2,i,a)}draped(e,t,n,r,i,a,o,s=.03,c=!0){let[l,u]=[30,30],d=t+n*(c?2:1),p=new at(1,1,l,u).rotateX(-Math.PI/2),m=p.attributes.position;for(let r=0;r<m.count;r++){let i=m.getX(r)*(e+n*2),a=m.getZ(r)*d+(c?0:n/2),o=[Math.max(0,Math.abs(i)-e/2),Math.max(0,a>0?a-t/2:c?-a-t/2:0)],l=Math.max(...o),u=Math.sin(i*2.1+a*1.3)*.5+Math.sin(i*4.7-a*3.1+1)*.3+Math.sin(a*6.3+i*1.7)*.2,p=l>0?.03+Math.min(1,l*3)*.035*(1+Math.sin((o[0]>o[1]?a:i)*9)):0;m.setXYZ(r,f.clamp(i,-e/2,e/2)+(o[0]?Math.sign(i)*p:0),.015+(l?-l:s*(.6+u)),f.clamp(a,-t/2,t/2)+(o[1]?Math.sign(a)*p:0))}return p.computeVertexNormals(),this.add(gu(p),r,i,a,o)}sling(e,t,n,r){let i=new F(e.map(([e,t])=>new m(0,t,e))),a=new at(1,1,1,24),o=a.attributes.position;for(let e=0;e<o.count;e++){let n=i.getPoint(.5-o.getY(e));o.setXYZ(e,o.getX(e)*t,n.y,n.z)}return a.computeVertexNormals(),this.add(gu(a),n,0,0,r)}board(e,n,r,i){let a=new pe(new t(e.map(([e,t])=>new _(e,t))),{depth:n,bevelEnabled:!1});return this.add(a.rotateY(-Math.PI/2),r+n/2,0,0,i)}bush(e,t,n,r,i,a=110,s,c=1,l=2){let u=this.made;this.made=`leaf`;let d=typeof i==`number`?new L().setRGB(i,i,i,ft):new L(i),f=s?new L(s):d,p=new ct(e*.78,l),h=p.attributes.position,g=new m;for(let n=0;n<h.count;n++)g.fromBufferAttribute(h,n),g.multiplyScalar(1+.16*Math.sin(g.x/e*5+t*3)*Math.cos(g.z/e*4+r)+.08*Math.sin(g.y/e*7)),h.setXYZ(n,g.x,g.y*c,g.z);p.computeVertexNormals(),this.add(p,t,n,r,`#${d.clone().multiplyScalar(.62).getHexString()}`);let _=[],v=[],y=[],[b,x,S,C]=[new m,new m,new m,new L];for(let t=0;t<a;t++){let n=1-2*(t+.5)/a,r=t*2.39996+this.random()*.5,i=Math.sqrt(1-n*n);b.set(Math.cos(r)*i,n,Math.sin(r)*i);let o=!!s&&this.random()<.55,l=e*(o?2:3)*Math.max(.055,Math.min(.12,1/Math.sqrt(a)))*(.7+this.random()*.6);S.set(this.random()-.5,this.random()*.7-.45,this.random()-.5).multiplyScalar(1.5).add(b).normalize(),x.crossVectors(S,b).normalize().multiplyScalar(l*(o?.55:.34)),x.lengthSq()<1e-8&&x.set(l*.3,0,0);let u=b.clone().multiplyScalar(e*(.72+this.random()*.2)),p=u.clone().addScaledVector(S,l*1.5),m=u.clone().addScaledVector(S,l*.65).addScaledVector(b,l*.12),[h,g]=[m.clone().add(x),m.clone().sub(x)];C.copy(o?f:d).multiplyScalar(.78+this.random()*.5);for(let e of[u,h,p,u,p,g,u,p,h,u,g,p])_.push(e.x,e.y*c,e.z),v.push(b.x,b.y*.8+.25,b.z),y.push(C.r,C.g,C.b)}let w=new N;return w.setAttribute(`position`,new o(_,3)),w.setAttribute(`normal`,new o(v,3)),w.setAttribute(`color`,new o(y,3)),this.add(w,t,n,r,i),this.made=u,this}fronds(e,t,n,r,i,a,o,s=1){for(let c=0;c<e;c++){let e=c*2.39996,l=.35+.65*(c*.618%1),u=t*(.75+this.random()*.35),d=new at(1,1,2,7),f=d.attributes.position;for(let e=0;e<f.count;e++){let t=f.getY(e)+.5,r=Math.sin(Math.min(1,t*.92+.08)*Math.PI)**.7*n,i=Math.abs(f.getX(e))*r*.5;f.setXYZ(e,f.getX(e)*r,u*s*(t*1.15-t*t*l*.95)+i,u*l*t*.95)}d.computeVertexNormals(),this.add(gu(d).rotateY(e),r,i,a,o)}return this}footprints(){return this.body.map(e=>e.boundingBox).filter(e=>e.min.y<.32&&e.max.y-e.min.y>.12&&e.max.x-e.min.x<6&&e.max.z-e.min.z<6)}leaf(e,t,n=.66){let r=new nn(.42,.07,1.7).translate(0,0,.8).rotateX(.42).rotateY(e);return this.add(r,0,t,0,n)}window(e,t,n,r,i,a=`front`){let o=a===`front`?new nn(e,t,.12):new nn(.12,t,e);return this.add(o,n,r+t/2,i,1,!0)}windows(e,t,n,r,i=1,a=0,o=2.2){for(let s=0;s<t;s++)for(let t=0;t<e;t++){let c=n/e;this.window(c*.55,1.1,a-n/2+c*(t+.5),i+s*o,r)}return this}build(e,t){let n=new O,r=new m,i=new Set(this.body.filter(e=>e.boundingBox.getSize(r).length()<yu));this.body=[...this.body.filter(e=>!i.has(e)),...i];let a=this.body.reduce((e,t)=>e+(i.has(t)?0:t.attributes.position.count),0);for(let[r,o]of[[this.body,e],[this.glass,t]]){if(!r.length)continue;let t=new v(vu(_n(r)),o);t.castShadow=o===e,t.receiveShadow=!0,r===this.body&&i.size>20&&bu.push({mesh:t,large:a}),n.add(t),r.forEach(e=>e.dispose())}return n}},Eu=`#f2e6cf`,ed=`#cbb592`,td=`#b29870`,nd=`#7d4634`,rd=`#525d68`,id=`#3d4650`,ad=`#b85233`,K=`#363c44`,od=`#8d969b`,sd=`#d9a441`,cd=`#33373e`,ld=`#4b5058`,ud=`#9d988e`,dd=`#787774`,fd=`#f5f2ea`,pd=`#246f78`,md=`#a83338`,hd=`#dc5a2c`,gd=`#c43a2e`,_d=`#e6b238`,vd=`#23262b`,yd=`#233342`,bd=`#1c2d49`,xd=`#2da85c`,Sd={bevel:.03,plain:.24,colours:{[Eu]:`plaster`,"#efe5d2":`plaster`,[z]:`plaster`,[W]:`paint`,[fd]:`paint`,[ed]:`stone`,[td]:`stone`,[nd]:`plaster`,[B]:`wood`,[V]:`wood`,[rd]:`paint`,[id]:`metal`,[ad]:`tiles`,[K]:`metal`,[G]:`metal`,[od]:`metal`,[sd]:`metal`,[cd]:`stone`,[ld]:`stone`,[ud]:`stone`,[dd]:`stone`,[vd]:`stone`,[pd]:`paint`,[md]:`paint`,[hd]:`paint`,[gd]:`paint`,[_d]:`paint`,[H]:`paint`,[U]:`paint`,[yd]:`gloss`,[bd]:`gloss`,[ml]:`leaf`,[hl]:`leaf`,[bl]:`leaf`,[xd]:`gloss`}};function Cd(e,t,n,r,i,a,o=28){let s=new dn(t.map(([e,t])=>new _(Math.max(.001,e),t)),o);s.rotateZ(-Math.PI/2),s.computeVertexNormals(),e.mesh(s,n,r,i,a)}function wd(e,t,n,r,[i,a],[s,c],l,u=0,d=.012,p=!1){let m=e=>{let n=t.findIndex(t=>t[1]>=e);if(n<=0)return t[n<0?t.length-1:0][0];let[[r,i],[a,o]]=[t[n-1],t[n]];return r+(a-r)*(e-i)/(o-i)},h=Math.ceil((a-i)/.3-.01),g=Math.ceil((c-s)/14),_=(e,t)=>{let o=f.degToRad(s+(c-s)*t/g),l=i+(a-i)*e/h+u*t/g,p=m(l)+d;return[l,n+p*Math.cos(o),r*p*Math.sin(o)]},v=[];for(let e=0;e<h;e++)for(let t=0;t<g;t++){let[n,i,a,o]=[_(e,t),_(e+1,t),_(e+1,t+1),_(e,t+1)];v.push(...(r>0?[n,a,i,n,o,a]:[n,i,a,n,a,o]).flat())}let y=new N;y.setAttribute(`position`,new o(v,3)),y.computeVertexNormals(),e.mesh(y,0,0,0,l,p)}function Td(e,t,n,r,i,a,[o,s]){for(let c of i)wd(e,t,n,r,[c-a/2-.018,c+a/2+.018],[o-1.6,s+1.6],G,0,.016),wd(e,t,n,r,[c-a/2,c+a/2],[o,s],1,0,.022,!0)}function Ed(e,t,n,r,i,a,[o,s]){let c=s-o;wd(e,t,n,r,[i-a/2-.022,i+a/2+.022],[o-1.6,s+1.6],K,0,.018),wd(e,t,n,r,[i-a/2,i+a/2],[o,s],fd,0,.026),wd(e,t,n,r,[i-a*.22,i+a*.22],[o+c*.2,o+c*.42],1,0,.032,!0),wd(e,t,n,r,[i+a*.16,i+a*.36],[o+c*.55,o+c*.6],K,0,.032)}function ef(e,t,n,r){let i=t.map(e=>(n===1?e:[...e].reverse()).slice(6).concat([n===1?e[0]:e[e.length-1]]).map(e=>new m(...e))),a=[1,.78,.54,.32,.15,.05,0],s=(e,t)=>{let n=Math.min(i.length-2,Math.floor(e*(i.length-1))),r=e*(i.length-1)-n,o=Math.max(0,a.findIndex((e,n)=>n<6&&t<=e&&t>=a[n+1])),s=(a[o]-t)/(a[o]-a[o+1]),c=e=>e[o].clone().lerp(e[o+1],s);return c(i[n]).lerp(c(i[n+1]),r).add(new m(0,.012,0))},c=[],l=(e,t,n)=>{let[r,i,a,o]=[e.clone().sub(n),e.clone().add(n),t.clone().add(n),t.clone().sub(n)],s=i.clone().sub(r).cross(a.clone().sub(r)).y>0;for(let e of s?[r,i,a,r,a,o]:[r,a,i,r,o,a])c.push(e.x,e.y,e.z)},u=(t.length-1)*2;for(let e of[.16,.74])for(let t=0;t<u;t++)l(s((t+.02)/u,e),s((t+1)/u-.001,e),new m(.011,0,0));for(let e of r)l(s(e,.74),s(e,.985),new m(0,0,.011));let d=new N;d.setAttribute(`position`,new o(c,3)),d.computeVertexNormals(),e.mesh(d,0,0,0,`#8f989e`)}function tf(e,t,n,r=!0,i=!0){let a=t[0].length,s=[],c=(e,t,n)=>s.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2]);for(let e=0;e<t.length-1;e++){let n=t[e],r=t[e+1];for(let e=0;e<a;e++){let t=(e+1)%a;c(n[e],r[e],r[t]),c(n[e],r[t],n[t])}}let l=(e,t)=>{let n=[e.reduce((e,t)=>e+t[0],0)/a,e.reduce((e,t)=>e+t[1],0)/a,e.reduce((e,t)=>e+t[2],0)/a];for(let r=0;r<a;r++){let i=(r+1)%a;t?c(n,e[i],e[r]):c(n,e[r],e[i])}};r&&l(t[0],!0),i&&l(t[t.length-1],!1);let u=new N;u.setAttribute(`position`,new o(s,3)),u.computeVertexNormals(),e.mesh(u,0,0,0,n)}function nf(e,t,n,r,i,a){let o=[0,.05,.15,.32,.54,.78,1,.78,.54,.32,.15,.05],s=[0,-.3,-.42,-.4,-.3,-.15,0,.22,.46,.6,.54,.34],c=o.map((a,o)=>[e+a*t,n+s[o]*r,i]);return a===1?c:c.reverse()}function rf(e,t,n,r){let i=[1,.72,.44,.18,.05,0,.05,.18,.44,.72],a=[0,.25,.45,.5,.34,0,-.34,-.5,-.45,-.25];return i.map((i,o)=>[e+i*t,n,a[o]*r])}function af(e,n,r,i,a,o,s,c,l){let[u,d]=[n/2,r/2],f=new t;f.moveTo(-u+i,-d).lineTo(u-i,-d).quadraticCurveTo(u,-d,u,-d+i).lineTo(u,d-i).quadraticCurveTo(u,d,u-i,d).lineTo(-u+i,d).quadraticCurveTo(-u,d,-u,d-i).lineTo(-u,-d+i).quadraticCurveTo(-u,-d,-u+i,-d);let p=new pe(f,{depth:a,bevelEnabled:!1,curveSegments:10});p.rotateX(Math.PI/2),p.computeVertexNormals(),e.mesh(p,o,s+a,c,l)}function of(e,n,r,i,a,o,s,c){let l=a/2,u=1.6,d=i-r,f=new t;f.moveTo(-l-u,0).quadraticCurveTo(-l,0,-l,u).lineTo(-l,d-u).quadraticCurveTo(-l,d,-l-u,d).lineTo(l+u,d).quadraticCurveTo(l,d,l,d-u).lineTo(l,u).quadraticCurveTo(l,0,l+u,0).closePath();let p=new pe(f,{depth:s,bevelEnabled:!1,curveSegments:8});p.rotateX(Math.PI/2),p.computeVertexNormals(),e.mesh(p,n,o+s,r,c)}function sf(e,t,n,r,i,a){let o=i*1.56;for(let i of[-.32,.32])e.of(`metal`).rod([t-o/2,n+.02-i*Math.sin(a),r+i],[t+o/2,n+.02-i*Math.sin(a),r+i],.022,G).of();for(let s=0;s<i;s++){let i=t-o/2+.78+s*1.56;e.of(`metal`).tilted(1.46,.045,1.06,i,n+.07,r,a,`#b9c1c6`).of(`gloss`).tilted(1.38,.02,.98,i,n+.096,r+.012,a,bd);for(let t=1;t<6;t++)e.tilted(.012,.004,.98,i-.69+t*.23,n+.11,r+.018,a,`#7d8ea3`);for(let t=1;t<4;t++)e.tilted(1.38,.004,.012,i,n+.11-(t-2)*.11,r+.018+(t-2)*.23,a,`#7d8ea3`);e.of()}}function cf(e,t,n,r,i,a,o,s=2){e.window(t,n,r,i,a+o*.02),e.box(t+.24,.09,.22,r,i-.09,a+o*.05,ed),e.box(t+.2,.1,.18,r,i+n,a+o*.04,ed);for(let s of[-t/2-.05,t/2+.05])e.box(.1,n,.14,r+s,i,a+o*.03,W);for(let c=1;c<s;c++)e.box(.04,n,.05,r-t/2+t*c/s,i,a+o*.05,K);e.box(t,.04,.05,r,i+n*.58,a+o*.05,K)}function lf(e,t,n,r,i,a,o=.68,s=B){let c=Math.hypot(r-t,i-n),l=Math.max(2,Math.round(c/.28));for(let s=0;s<=l;s++){let c=s/l;e.cylinder(.02,.022,o-.05,t+(r-t)*c,a,n+(i-n)*c,K,6)}e.rod([t,a+o-.04,n],[r,a+o-.04,i],.035,s,.035,8),e.rod([t,a+.12,n],[r,a+.12,i],.02,K,.02,6)}function uf(e,t,n,r,i=0){e.at(t,n,r,i,e=>{for(let t of[-.52,.52])e.box(.06,.34,.38,t,0,0,K),e.rod([t,.32,-.16],[t,.68,-.22],.028,K);for(let t of[-.12,0,.12])e.box(1.3,.04,.09,0,.34,t,B);for(let t of[.48,.62])e.tilted(1.3,.08,.035,0,t,-.19,-.16,B)})}function df(e,t,n,r,i,a=U){let o=.85,s=Math.floor((n-t)/o);for(let n=0;n<s;n++)e.box(.83,.1,.16,t+(n+.5)*o,r,i,n%2?W:a)}function ff(e){let[t,n]=[-14.8,-11.5];af(e,32.4,10.6,1,.24,t,0,n,ed),df(e,t-15.2,t+15.2,.18,n+5.22,_d),df(e,t-15.2,t+15.2,.18,n-5.22,U);for(let r of[-1,1]){let i=t+r*9.85;e.box(10.5,4.05,6.4,i,.24,n,Eu),e.box(10.58,.34,6.52,i,.24,n,nd),e.box(10.62,.18,6.56,i,4.15,n,ed);for(let t of[-1,1])for(let a=0;a<7;a++)e.box(a%2?.5:.34,.44,a%2?.34:.5,i+r*5.08,.62+a*.5,n+t*3.08,ed);for(let t=0;t<4;t++){let r=i-3.6+t*2.4;for(let i of[1,-1]){e.window(1.86,2.75,r,.76,n+i*3.21),e.box(1.96,.1,.2,r,.66,n+i*3.24,ed);for(let t of[-.46,.46])e.box(.045,2.75,.06,r+t,.76,n+i*3.25,K);for(let t of[1.68,2.62])e.box(1.86,.045,.06,r,t,n+i*3.25,K);t<3&&e.box(.34,3.55,.26,r+1.2,.58,n+i*3.18,ed)}}e.box(10.55,.16,6.7,i+r*.05,4.28,n,`#c89b6e`);let a=t+r*4.85,o=i+r*5.18;lf(e,Math.min(a,o),n+3.22,Math.max(a,o),n+3.22,4.44,.68,B),lf(e,o,n-3.1,o,n+3.22,4.44,.68,B);for(let t of[i,o])e.box(.28,.82,.28,t,4.44,n+3.22,W).box(.36,.07,.36,t,5.26,n+3.22,ed).globe(.13,t,5.44,n+3.22,W);uf(e,i-r*1.4,4.44,n+2.35,0),Tl(e,i+r*3.8,4.44,n+2.6,.9,bl),El(e,i-r*3.2,4.44,n+2.6,.82,12);let s=n-.7,c=10.1,l=t+r*9.77;e.box(9.9,1.15,4.1,l,4.44,s,Eu);for(let t=0;t<4;t++)cf(e,1.32,.68,l-3.45+t*2.3,4.720000000000001,s+2.06,1,2);e.roof(c,1.5,5.2,l,5.59,s,ad);for(let t=0;t<22;t++)e.rod([l-c/2+.2+t*.44,7.07,s],[l-c/2+.58+t*.44,7.09,s],.12,`#9e4124`,.135,10);for(let t of[s+2.58,s-2.58]){e.box(c,.16,.06,l,5.48,t,W),e.rod([l-c/2,5.5600000000000005,t+Math.sign(t-s)*.08],[l+c/2,5.5600000000000005,t+Math.sign(t-s)*.08],.065,od);for(let n=0;n<10;n++)e.box(.08,.1,.42,l-4.3+n*.95,5.460000000000001,t-Math.sign(t-s)*.18,V)}let u=Math.atan2(1.5,2.6),d=l+r*(c/2-.03);for(let t of[-1,1])e.tilted(.07,.18,3,d,6.32,s+t*1.3,t*u,W);let f=i+r*5.18;e.tube([[f,5.5200000000000005,s-2.65],[f,5.24,s-2.35],[f,.3,s-2.2]],.048,od,20),sf(e,l,6.380000000000001,s+1.2,4,u)}e.box(9.2,6.25,7.6,t,.24,n,Eu),e.box(9.36,.38,7.8,t,.24,n,nd),e.box(9.44,.22,7.9,t,3.55,n,ed),e.box(9.52,.26,8,t,6.36,n,ed);for(let r of[1,-1]){for(let i of[-2.75,0,2.75]){e.window(2.05,2.55,t+i,.78,n+r*3.81),e.box(2.2,.12,.24,t+i,.68,n+r*3.84,ed);for(let a of[-.66,0,.66])e.box(.045,2.55,.06,t+i+a,.78,n+r*3.85,K);e.box(2.05,.05,.06,t+i,2.1,n+r*3.85,K);let a=4.08,o=.88;e.window(o*2,1.15,t+i,a,n+r*3.81),e.window(o*1.45,o*.68,t+i,5.23,n+r*3.81),e.box(2.06,.12,.24,t+i,3.96,n+r*3.84,ed);for(let o of[-.96,.96])e.box(.16,1.15,.18,t+i+o,a,n+r*3.84,ed);for(let a=0;a<7;a++){let o=Math.PI*(a+.5)/7;e.box(.22,.22,.2+(a===3?.07:0),t+i+Math.cos(o)*.96,5.13+Math.sin(o)*.96,n+r*3.84,ed)}e.box(.045,1.678,.06,t+i,a,n+r*3.86,K),e.box(o*2,.045,.06,t+i,4.8,n+r*3.86,K)}for(let i of[-4.25,-1.38,1.38,4.25])e.box(.42,5.8,.32,t+i,.6,n+r*3.78,ed)}e.roof(9.42,2.35,9.4,t,6.62,n,ad);let r=Math.atan2(2.35,4.7);for(let i of[t-4.68,t+4.68])for(let t of[-1,1])e.tilted(.08,.2,5.26,i,7.76,n+t*2.35,t*r,W);for(let r=0;r<21;r++)e.rod([t-4.5+r*.43,8.95,n],[t-4.12+r*.43,8.97,n],.14,`#9e4124`,.155,12);for(let r of[n+4.68,n-4.68]){e.box(9.42,.2,.07,t,6.48,r,W),e.rod([t-4.74,6.58,r+Math.sign(r-n)*.09],[t+4.74,6.58,r+Math.sign(r-n)*.09],.075,od);for(let i=0;i<11;i++)e.box(.09,.12,.55,t-4.5+i*.9,6.44,r-Math.sign(r-n)*.22,V)}e.box(2.5,.72,1.8,t,8.62,n,Eu).box(2.7,.12,2,t,8.6,n,ed),e.window(1.8,.4,t,8.78,n+.91).window(1.8,.4,t,8.78,n-.91),e.roof(3,.65,2.3,t,9.34,n,ad),e.turned([[.12,0],[.15,.1],[.06,.28],[.02,.55]],t,9.96,n,sd,10).ball(.08,t,10.54,n,sd);for(let r of[1,-1]){let i=n+r*4.75;e.box(8.8,.14,1.9,t,3.32,i,id),e.box(8.5,.08,1.7,t,3.24,i,B),e.box(8.9,.12,.08,t,3.34,i+r*.95,W),e.box(6.7,.74,.1,t,3.48,i+r*.97,pd).box(6.8,.06,.14,t,4.22,i+r*.97,sd);for(let a of[-3.8,-1.35,1.35,3.8])e.cylinder(.1,.12,3,t+a,.24,i+r*.72,K,10),e.cylinder(.16,.18,.35,t+a,.24,i+r*.72,ed,10),e.rod([t+a,3.44,i+r*.78],[t+a,4.35,n+r*3.85],.028,K);for(let i of[-.58,.58])e.box(1.05,2.25,.12,t+i,.24,n+r*3.88,B),e.window(.76,1.65,t+i,.62,n+r*3.93),e.ball(.045,t+i-Math.sign(i)*.38,1.25,n+r*3.98,sd);for(let i of[-2.55,2.55])e.rod([t+i,2.35,n+r*3.86],[t+i,2.45,n+r*4.12],.025,K),e.box(.18,.28,.18,t+i,2.12,n+r*4.12,K).window(.12,.18,t+i,2.17,n+r*4.22)}for(let r of[t-14.8,t-5.2,t+5.2,t+14.8])El(e,r,.24,n+4.35,1,14),Tl(e,r+(r<t?.85:-.85),.24,n+4.55,.82,H);uf(e,t-11.4,.24,n+4.2,0),uf(e,t+11.4,.24,n+4.2,0);let i=t=>{let r=n+3.95;e.box(1.1,2.6,.9,t,.8,n+3.45,Eu),e.cylinder(.92,.98,3.55,t,.24,r,Eu,16),e.cylinder(1,1,.32,t,.24,r,nd,16);for(let n=0;n<5;n++)e.at(t,2,r,-60+n*30,e=>e.window(.4,.8,0,0,.94));e.cylinder(1.08,1.04,.18,t,3.78,r,id,16),e.turned([[1.08,0],[.2,.32],[0,.35]],t,3.96,r,rd,16)};i(pf.jet.at[0]),i(pf.prop.at[0]),e.box(1.25,2.3,.1,-1.7,.24,n+3.28,B).window(.85,1.5,-1.7,.6,n+3.35),e.box(1.9,.09,.95,-1.7,2.66,n+3.66,pd).box(1.9,.04,.97,-1.7,2.75,n+3.66,W)}var pf={jet:{at:[-7.75,-7.2],turn:31,reach:3.55},prop:{at:[-21.85,-7.2],turn:-35,reach:3.6}};function mf(e,t){e.box(1.12,1.32,t*.55,0,1.15,t*.28,fd),e.box(1.22,1.4,t*.52,0,1.11,t*.74,G),e.box(1.28,.09,t+.08,0,2.49,t*.5,id);for(let n=.35;n<t-.15;n+=.42)e.box(1.27,1.42,.045,0,1.1,n,K);for(let n of[t*.3,t*.62,t*.84])e.window(.3,.48,.62,1.52,n,`side`),e.window(.3,.48,-.62,1.52,n,`side`);for(let n=0;n<6;n++)e.box(.28,.05,.2,-.8,.22+n*.18,t-1.45+n*.18,K);e.rod([-.93,.22,t-1.5],[-.93,1.28,t-.38],.024,K),e.rod([-.93,.68,t-1.5],[-.93,1.76,t-.38],.024,_d);for(let n of[.04,.14,.24])e.box(1.28,1.44,.07,0,1.09,t+n,vd);for(let n of[-.32,.32])e.cylinder(.085,.1,1.02,n,.16,t-.45,K,10);e.box(1.1,.12,.4,0,.14,t-.45,_d);for(let n of[-.44,.44])for(let[r,i,a]of[[.17,.13,vd],[.085,.15,G]])e.mesh(new g(r,r,i,14).rotateZ(Math.PI/2),n,.18,t-.45,a)}var[hf,gf]=[6.8,-11.3];function _f(e){let[t,n]=[hf,gf];for(let[r,i,a]of[[7.6,6.4,0],[7,5.8,.18]])e.box(r,.18,i,t,a,n,ed);e.box(6.2,2.85,5,t,.36,n,Eu),e.box(6.26,.34,5.06,t,.36,n,nd);for(let[r,i]of[[-1,-1],[1,-1],[-1,1],[1,1]])for(let a=0;a<5;a++)e.box(a%2?.48:.34,.42,a%2?.34:.48,t+r*2.94,.74+a*.48,n+i*2.34,ed);e.box(6.55,.2,5.35,t,3.2,n,ed).box(6.35,.14,5.15,t,3.4,n,Eu);for(let r of[-1.85,0,1.85]){cf(e,1.15,1.25,t+r,1.22,n+2.5,1,2),e.tilted(1.45,.06,.55,t+r,2.66,n+2.74,.38,ad);for(let i of[-.58,.58])e.box(.08,.24,.34,t+r+i,2.42,n+2.62,ed)}for(let r of[-1.6,1.6])cf(e,1.15,1.25,t+r,1.22,n-2.5,-1,2);e.box(1.15,2,.16,t,.36,n-2.52,B).box(1.36,.16,.32,t,2.36,n-2.56,ed),e.ball(.045,t+.12,1.3,n-2.62,sd).ball(.045,t-.12,1.3,n-2.62,sd),lf(e,t-3,n+2.45,t+3,n+2.45,3.54,.58,K);for(let r of[-1.2,.2])e.box(.75,.58,.52,t+2.35,3.54,n+r,W),e.cylinder(.2,.2,.04,t+2.35,4.12,n+r,K,12);e.turned([[1.75,0],[1.52,.8],[1.36,2.6],[1.28,4.8],[1.34,6.8],[1.62,8.2],[2.05,8.85]],t,3.54,n,Eu,16);for(let r=0;r<8;r++){let i=r*Math.PI/4,[a,o]=[Math.cos(i),Math.sin(i)];e.tube([[t+a*1.72,3.6,n+o*1.72],[t+a*1.32,8.3,n+o*1.32],[t+a*1.98,12.3,n+o*1.98]],.075,ed,16)}for(let r of[4.8,6.5,8.2,10.4])cf(e,.44,.95,t,r,n+1.36,1,1);e.cylinder(2.08,1.48,.24,t,9.45,n,ed,16),e.cylinder(2.14,2.14,.12,t,9.69,n,Eu,16);for(let r=0;r<16;r++){let i=r*Math.PI/8,a=(r+1)*Math.PI/8;lf(e,t+Math.cos(i)*2.04,n+Math.sin(i)*2.04,t+Math.cos(a)*2.04,n+Math.sin(a)*2.04,9.81,.56,K)}for(let r of[35,-55])e.at(t,10.1,n,r,e=>{e.at(0,0,2.18,0,e=>{e.tilted(.52,.52,.18,0,0,0,0,W),e.cylinder(.28,.28,.14,0,-.07,.08,W,14)})});for(let r=0;r<8;r++)e.at(t,12,n,r*45,e=>e.box(.22,.36,.72,0,0,2.05,ed).box(.22,.28,.42,0,-.26,1.85,ed));e.cylinder(2.85,2.1,.24,t,12.32,n,ed,16),e.cylinder(2.94,2.94,.14,t,12.56,n,Eu,16);for(let r=0;r<16;r++){let i=r*Math.PI/8,a=(r+1)*Math.PI/8;lf(e,t+Math.cos(i)*2.82,n+Math.sin(i)*2.82,t+Math.cos(a)*2.82,n+Math.sin(a)*2.82,12.7,.62,K)}e.cylinder(1.94,1.94,.1,t,12.7,n,`#4a4f57`,8).cylinder(.32,.32,1.95,t,12.7,n,`#5d646d`,8);for(let r=0;r<8;r++)e.at(t,12.8,n,r*45+22.5,e=>{if(e.box(1.2,.46,.5,0,0,1.44,`#6b4a33`).box(1.26,.05,.56,0,.46,1.44,`#cfc6b4`),r%2==0)for(let t of[-.32,.26])e.box(.44,.32,.04,t,.54,1.5,U).window(.38,.26,t,.57,1.47);e.rod([0,.1,1.84],[0,1.8,2.24],.022,K,.022,5).rod([.78,-.06,1.8],[.98,1.94,2.28],.05,K,.05,6),e.box(1.6,.06,.2,0,1.6,2.2,K)});e.window(1.5,.06,t,14.5,n+.5).window(1.5,.06,t,14.5,n-.5),op(e,t+.62,12.8,n+.72,20,W),op(e,t-.7,12.8,n+.62,-40,`#3b7dd8`,`#39424f`,!0),e.cylinder(3.18,3.12,.12,t,14.72,n,W,8),e.cylinder(3.05,3.05,.08,t,14.66,n,B,8),e.cylinder(1.55,3.22,.68,t,14.84,n,rd,8);for(let r=0;r<8;r++)e.at(t,14.84,n,r*45,e=>e.rod([0,.04,3.18],[0,.7,1.52],.035,id));e.cylinder(1.62,1.62,.16,t,15.5,n,ed,8);let r=t-.55,i=n+.15;for(let[t,n]of[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]])e.rod([r+t,15.66,i+n],[r+t*.7,16.55,i+n*.7],.025,K);e.box(.42,.12,.42,r,16.55,i,K),e.cylinder(.38,.42,.26,t+.58,15.66,n+.48,ed,14),e.globe(.48,t+.58,16.28,n+.48,fd);let a=t+.55,o=n-.52;for(let t=0;t<6;t++)e.cylinder(.055-t*.006,.062-t*.006,.62,a,15.66+t*.62,o,t%2?gd:fd,8);for(let t of[16.9,18.1])e.rod([a-.38,t,o],[a+.38,t,o],.016,K),e.rod([a,t-.14,o-.38],[a,t+.14,o-.38],.014,K),e.rod([a,t-.14,o+.38],[a,t+.14,o+.38],.014,K);e.globe(.1,a,19.44,o,gd)}function vf(e){let[n,r]=[21.6,-11.3];af(e,15.6,9.8,.7,.2,n,0,r,ed);let i=3.7,a=(e,n,r)=>new t().moveTo(-e,0).lineTo(-e,n).quadraticCurveTo(0,n+r*2,e,n).lineTo(e,0).closePath(),o=(t,r,i,a)=>{let o=new pe(t,{depth:r,bevelEnabled:!1,curveSegments:24});o.computeVertexNormals(),e.mesh(o,n,.2,i,a)},s=a(7,i,2.3);s.holes.push(new tt(a(6.8,i,2.1799999999999997).getPoints(24))),o(s,8.3,r-4.15,Eu),o(a(6.9,i,2.2399999999999998),.15,r-4.15,Eu),o(new t().moveTo(-6.9,i).quadraticCurveTo(0,8.3-.12,6.9,i).closePath(),.15,r+4,Eu);for(let t of[-1,1])e.box(.12,.55,8.36,n+t*7.02,.2,r,nd),e.box(.9,.55,.12,n+t*6.6,.2,r+4.12,nd);e.box(13.6,.04,8.1,n,.2,r,ud);let c=new t;c.moveTo(-7.28,3.58).quadraticCurveTo(0,8.64,7.28,3.58).lineTo(7.06,3.4400000000000004).quadraticCurveTo(0,8.34,-7.06,3.4400000000000004).closePath();let l=new pe(c,{depth:8.8,bevelEnabled:!1,curveSegments:24});l.translate(0,0,-4.4),l.computeVertexNormals(),e.mesh(l,n,.2,r,rd);for(let t=0;t<9;t++){let i=r-4.2+t/8*8.4,a=new pe(c,{depth:.12,bevelEnabled:!1,curveSegments:20});a.translate(0,0,-.06),a.computeVertexNormals(),e.mesh(a,n,.25,i,id)}for(let t of[-1,1]){let i=n+t*7.26;e.rod([i,3.7800000000000002,r-4.4],[i,3.7800000000000002,r+4.4],.07,od),e.tube([[i,3.74,r-4.1],[i-t*.18,3.4000000000000004,r-4.1],[i-t*.2,.25,r-4.1]],.048,od,16);for(let i of[-2.4,0,2.4])cf(e,1.35,1.15,n+t*7.01,1.45,r+i,1,2)}e.box(14.4,.18,.32,n,3.92,r+4.26,K);for(let t of[-1,1])for(let i of[0,1]){let a=n+t*(4.55+i*1.35),o=r+4.24+i*.17;e.box(2.1,3.68,.1,a,.2,o,pd),e.box(2.12,.28,.12,a,1.72,o,hd),e.window(.55,.42,a,2.45,o+.06);for(let t of[-.8,-.4,0,.4,.8])e.box(.05,3.62,.14,a+t,.22,o,`#2f818a`)}for(let t of[-4.2,0,4.2])e.window(2.4,1.1,n+t,2.5,r-3.98);for(let t of[-3,0,3])for(let i of[-1.8,1.6])e.box(1.5,.08,.3,n+t,4.5,r+i,K).window(1.4,.26,n+t,4.3,r+i+.16);e.box(4.4,.1,.8,n-4,1.06,r-3.4,B).box(.1,.86,.7,n-6,.2,r-3.4,K).box(.1,.86,.7,n-2,.2,r-3.4,K);for(let t of[.5,1.15,1.8])e.box(2.6,.07,.6,n+4.6,t,r-3.5,G);for(let[t,i,a]of[[3.7,.57,hd],[4.5,.57,_d],[5.3,.57,pd],[4,1.22,gd],[5,1.22,hd]])e.box(.6,.45,.45,n+t,i,r-3.5,a);e.box(.85,.68,.42,n-2.7,.24,r+2.7,gd).box(.87,.06,.44,n-2.7,.92,r+2.7,G);let u=33.4;af(e,5.8,5.6,.5,.18,u,0,-11.3,ed);for(let t of[-8.6,-14])e.box(5.8,.48,.2,u,.18,t,td).box(5.86,.07,.26,u,.66,t,ed);for(let t of[30.599999999999998,36.199999999999996])e.box(.2,.48,5.6,t,.18,-11.3,td).box(.26,.07,5.66,t,.66,-11.3,ed);for(let t of[-12.4,-10.2]){for(let n of[-1.25,1.25])e.box(.36,.64,1.32,u+n,.18,t,ed);Cd(e,[[.02,-2.18],[.46,-1.96],[.68,-1.62],[.68,1.62],[.46,1.96],[.02,2.18]],u,1.38,t,fd,22),Cd(e,[[.695,-.26],[.695,.26]],u,1.38,t,hd,22);for(let n of[-1.55,1.55])Cd(e,[[.692,n-.04],[.692,n+.04]],u,1.38,t,od,22);e.cylinder(.2,.2,.18,34.05,2.04,t,K,10).cylinder(.24,.24,.05,34.05,2.22,t,gd,10)}e.box(.46,.05,2.8,32.75,2.12,-11.3,K),lf(e,32.54,-12.7,32.54,-9.9,2.17,.45,_d);for(let t of[-.82,-.48])e.rod([u+t,.66,-8.55],[u+t,2.18,-9.85],.022,K);for(let t=0;t<6;t++){let n=(t+.5)/6;e.rod([32.58,.66+n*1.52,-8.55-n*1.3],[32.92,.66+n*1.52,-8.55-n*1.3],.016,K)}e.tube([[33.6,2.05,-12.4],[33.6,2.38,-12.4],[33.6,2.38,-10.2],[33.6,2.05,-10.2]],.055,od,16)}function yf(e){Cd(e,[[.06,-2.1],[.3,-1.95],[.42,-1.3],[.44,0],[.3,1.3],[.1,2.5]],0,1,0,fd,18),Cd(e,[[.31,-1.96],[.432,-1.3],[.435,-1.15]],0,1,0,gd,18),Cd(e,[[.02,-2.4],[.13,-2.1]],0,1,0,sd,12),e.box(.05,2,.13,-2.22,0,0,V),e.box(1.3,.5,.72,-.35,1.3,0,yd),e.box(1.05,.1,6,-.4,1.8,0,fd);for(let t of[-1,1])e.box(1.07,.11,.8,-.4,1.8,t*2.62,gd),e.rod([-.4,.85,t*.4],[-.4,1.82,t*1.8],.035,G),e.rod([-.6,.7,t*.3],[-.6,.26,t*.85],.04,G),ip(e,-.6,.25,t*.92,.25,.13);e.box(.6,.07,2.1,2.2,1.1,0,fd).box(.62,.95,.08,2.3,1.1,0,gd),ip(e,2.3,.12,0,.12,.07),e.rod([2.3,.12,0],[2.2,.95,0],.03,G)}function bf(e,t,n,r,i,a){e.rod([t,n,r-a],[t,n,r+a],.04,K);for(let o of[-a,a])ip(e,t,n,r+o,i,.11)}function xf(e){let t=[[.02,-7.15],[.18,-6.98],[.38,-6.68],[.6,-6.22],[.79,-5.62],[.91,-4.9],[.95,-4],[.95,2.85],[.88,3.85],[.72,4.95],[.5,6],[.26,6.88],[.11,7.36]];Cd(e,t,0,1.92,0,fd,32),Cd(e,[[.11,7.35],[.085,7.58],[.055,7.66]],0,1.92,0,K,16);for(let n of[-1,1])wd(e,t,1.92,n,[-6.95,6.6],[94,104],pd),wd(e,t,1.92,n,[-6.9,6.6],[89,93],H);Cd(e,[[.12,-2.75],[.58,-1.95],[.64,1.85],[.12,2.85]],0,1.26,0,pd,20);for(let n of[-1,1])wd(e,t,1.92,n,[-6.12,-5.62],[3,27],yd,.04),wd(e,t,1.92,n,[-6.06,-5.56],[31,53],yd,.12),wd(e,t,1.92,n,[-5.88,-5.34],[57,75],yd,.14);Cd(e,[[.02,-1.35],[.22,-.95],[.24,.15],[.02,.55]],0,2.86,0,fd,14),e.ball(.065,-2.4,2.9,0,gd);for(let t of[-3.4,2.1])e.box(.24,.24,.03,t,2.86,0,fd);for(let n of[-1,1]){for(let r of[-4.25,.35,3.15])Ed(e,t,1.92,n,r,.36,[54,98]);Td(e,t,1.92,n,Array.from({length:17},(e,t)=>-3.65+t*.38).filter(e=>Math.abs(e-.35)>.36),.14,[69,79.5])}for(let t of[-1,1]){let n=[nf(-1.65,3.35,1.42,.42,t*.75,t),nf(-.92,2.68,1.56,.32,t*2.45,t),nf(.08,1.96,1.78,.23,t*4.55,t),nf(1.22,1.14,2.02,.14,t*6.85,t),nf(1.52,.9,2.24,.11,t*7.22,t),nf(1.82,.66,2.74,.08,t*7.46,t),nf(2.08,.44,3.22,.055,t*7.56,t)];tf(e,n.slice(0,5),`#d8dde2`),ef(e,n.slice(0,4),t,[.3,.62,.95]),tf(e,n.slice(4,6),pd),tf(e,n.slice(5),H),e.ball(.075,1.35,2.08,t*7.05,t>0?gd:xd);for(let[n,r,i]of[[-.15,1.5,2.85],[.58,1.68,4.15],[1.24,1.85,5.45]])Cd(e,[[.02,-.58],[.095,-.15],[.085,.28],[.02,.66]],n+.88,r-.1,t*i,fd,10);let[r,i,a]=[-1.48,.98,t*2.68];tf(e,[rf(-1.55,1.85,1.15,.2).map(([e,t,n])=>[e,t,n+a]),rf(-1.12,1.92,1.42,.16).map(([e,t,n])=>[e,t,n+a])],G),Cd(e,[[.45,-1.06],[.53,-.9],[.56,-.42],[.52,.28],[.42,.7]],r,i,a,fd,24),Cd(e,[[.564,-.55],[.552,-.18]],r,i,a,pd,24),Cd(e,[[.43,-1.11],[.49,-1.04],[.45,-.94]],r,i,a,G,24),Cd(e,[[.02,-.84],[.42,-.84]],r,i,a,K,20),Cd(e,[[.35,.66],[.27,1.02],[.15,1.24]],r,i,a,K,18)}tf(e,[rf(3.45,3.3,2.35,.26),rf(4.55,2.58,3.45,.2),rf(5.45,2.02,4.35,.16)],pd),tf(e,[rf(5.45,2.02,4.35,.16),rf(6.18,1.5,5.15,.11)],H);for(let t of[-1,1])tf(e,[nf(4.85,1.85,2.06,.2,t*.25,t),nf(5.78,1.25,2.22,.13,t*1.65,t),nf(6.62,.72,2.38,.075,t*2.92,t)],`#d8dde2`)}function Sf(e){e.cylinder(.075,.085,.88,-4.65,.24,0,G,10),e.rod([-4.65,.58,0],[-4.82,.44,0],.025,K).rod([-4.82,.44,0],[-4.65,.3,0],.025,K),bf(e,-4.65,.21,0,.2,.14);for(let t of[-1,1])e.box(.56,.32,.04,-4.65,.78,t*.24,fd);for(let t of[-1,1]){let n=t*1.48;e.cylinder(.095,.11,1.04,.42,.26,n,G,10),e.rod([.42,.82,n],[.42,1.22,t*.88],.05,K),e.rod([.42,.65,n],[.12,1.18,n],.04,K),e.box(.76,.08,.14,.42,.22,n,K),bf(e,.16,.23,n,.23,.17),bf(e,.68,.23,n,.23,.17),e.box(.85,.52,.045,.42,.86,t*1.72,fd)}}function Cf(e){for(let t=0;t<16;t++){let n=t*Math.PI*2/16;e.rod([-.01,Math.sin(n)*.11,Math.cos(n)*.11],[.01,Math.sin(n+.18)*.41,Math.cos(n+.18)*.41],.02,G,.026,4)}Cd(e,[[.01,-.16],[.13,.02]],0,0,0,fd,14),e.box(.05,.11,.035,-.07,.02,0,pd)}function wf(e){e.box(.72,.05,3.3,.2,-.04,0,`#c9d0d6`).box(.05,.055,3.3,.54,-.042,0,G)}function Tf(e){let t=[[.02,-4.85],[.22,-4.52],[.44,-3.96],[.55,-3.2],[.55,2.1],[.43,3.3],[.21,4.45],[.07,4.96]];Cd(e,t,0,1.24,0,fd,26);for(let n of[-1,1]){wd(e,t,1.24,n,[-4.4,3.9],[98,109],md),wd(e,t,1.24,n,[-4.2,-3.86],[4,36],yd,.05),wd(e,t,1.24,n,[-4.08,-3.66],[41,72],yd,.12),Td(e,t,1.24,n,Array.from({length:13},(e,t)=>-2.55+t*.34),.13,[68,82]),Ed(e,t,1.24,n,-3.05,.3,[46,104]);let r=[nf(-1.05,1.98,.92,.22,n*.45,n),nf(-.2,1.34,1.04,.15,n*2.2,n),nf(.75,.72,1.18,.085,n*4.2,n),nf(1.05,.45,1.56,.055,n*4.45,n)];tf(e,r.slice(0,3),`#d8dde2`),ef(e,r.slice(0,3),n,[.36,.72,.96]),tf(e,r.slice(2),md);let[i,a,o]=[2.65,1.46,n*.82];e.box(.56,.09,.34,i,1.42,n*.54,K),Cd(e,[[.24,-.68],[.29,-.54],[.29,.22],[.2,.56]],i,a,o,fd,18),Cd(e,[[.23,-.72],[.27,-.64]],i,a,o,G,18),Cd(e,[[.01,-.68],[.21,-.6]],i,a,o,K,14),ep(e,i-.69,a,o,.07),Cd(e,[[.18,.54],[.12,.74]],i,a,o,K,14)}tf(e,[rf(2.45,1.95,1.45,.15),rf(3.35,1.45,2.45,.11),rf(3.95,1.1,3.16,.08)],md);for(let t of[-1,1])tf(e,[nf(3.85,1.15,3.12,.1,t*.06,t),nf(4.5,.64,3.08,.055,t*1.65,t)],fd)}function Ef(e){e.cylinder(.055,.065,.62,-3.15,.16,0,G,8),bf(e,-3.15,.15,0,.15,.09);for(let t of[-1,1])e.cylinder(.065,.075,.66,.25,.18,t*.88,G,8),bf(e,.25,.16,t*.88,.17,.11)}function ep(e,t,n,r,i){Cd(e,[[.008,-i*1.4],[i,0]],t,n,r,G,12)}function tp(e){let t=[[.02,-3.15],[.22,-2.82],[.41,-2.22],[.42,1.6],[.24,2.65],[.07,3.32]];Cd(e,t,0,1,0,fd,22);for(let n of[-1,1]){wd(e,t,1,n,[-2.7,2.4],[96,108],hd),wd(e,t,1,n,[-2.62,-2.34],[4,36],yd,.05),wd(e,t,1,n,[-2.52,-2.18],[41,72],yd,.1),Td(e,t,1,n,Array.from({length:7},(e,t)=>-1.6+t*.38),.14,[63,81]),Ed(e,t,1,n,1.18,.28,[44,106]);let r=[nf(-.65,1.22,1.38,.15,n*.12,n),nf(-.48,.8,1.42,.09,n*3.55,n)];tf(e,r,fd),ef(e,r,n,[.4,.7,.96]),Cd(e,[[.14,-.66],[.19,-.4],[.18,.36],[.1,.64]],-.45,1.26,n*1.35,G,14)}tf(e,[rf(1.9,1.25,1.15,.12),rf(2.65,.88,2.55,.08)],hd);for(let t of[-1,1])tf(e,[nf(2.6,.86,2.52,.085,t*.05,t),nf(2.85,.55,2.52,.05,t*1.25,t)],fd)}function np(e){e.cylinder(.05,.055,.56,-2.15,.14,0,G,8),bf(e,-2.15,.13,0,.13,.07);for(let t of[-1,1])e.cylinder(.055,.065,.58,.18,.16,t*.78,G,8),bf(e,.18,.14,t*.78,.15,.08)}function rp(e){ep(e,.04,0,0,.09),e.box(.03,1.04,.09,0,-.52,0,K).box(.03,.09,1.04,0,-.045,0,K);for(let t of[-.47,.47])e.box(.032,.1,.092,0,t-.05,0,_d).box(.032,.092,.1,0,-.046,t,_d)}function ip(e,t,n,r,i,a=.14){let o=(i,a,o,s)=>e.mesh(new g(i,i,a,s).rotateX(Math.PI/2),t,n,r,o);o(i,a,vd,16),o(i*.55,a+.02,G,10)}var ap=[`#8a5a3c`,`#a06a47`,`#6f452d`];function op(e,t,n,r,i,a,o=`#39424f`,s=!1,c){let l=ap[Math.abs(Math.round(t*7+r*3))%3];e.at(t,n,r,i,e=>{for(let t of[-1,1])e.box(.09,.36,.1,t*.06,0,0,o).box(.1,.05,.16,t*.06,0,.03,U);e.of(`fabric`).turned([[.11,0],[.13,.16],[.14,.27],[.05,.34]],0,.34,0,a,9),e.rod([-.14,.62,0],[-.18,.36,.03],.035,a,.03,5),s?e.rod([.14,.62,0],[.26,.88,.04],.035,a,.03,5).of(`paint`).box(.06,.06,.06,.27,.88,.04,l):e.rod([.14,.62,0],[.18,.36,.03],.035,a,.03,5),e.of(`paint`).mesh(new ct(.1,2),0,.79,0,l).mesh(new pt(.108,9,6,0,Math.PI*2,0,1.45),0,.805,-.012,`#1d1512`),e.of(),c?.(e)})}var sp=e=>t=>t.box(.12,.26,.2,.27,.04,0,e).rod([.27,.3,.07],[.22,.42,.04],.01,G),cp=`#d7e04a`;function lp(e){op(e,-9.4,.09,1.8,120,cp,`#2f4858`),op(e,4.4,.09,3.4,40,cp,`#2f4858`),op(e,24.4,.29,-8.4,10,`#3f6f8f`,`#2f4858`),op(e,28.6,.09,.8,-60,cp,`#2f4858`),op(e,-13.2,.24,-6.9,30,md,`#39424f`,!1,sp(pd)),op(e,-16.6,.24,-7,-20,`#3b7dd8`,`#e8dcc6`,!1,sp(hd)),op(e,-17.3,.24,-6.8,-30,`#e08aa8`,`#5b4a7a`);for(let[t,n,r]of[[-27.4,hd,!0],[-26.7,`#5b8f54`,!1],[-23.2,`#3b7dd8`,!0],[-7.4,`#e0a33a`,!0],[-6.6,md,!1],[-3.2,`#7a5fb0`,!0]])op(e,t,4.35,-8.75,t*9,n,`#39424f`,r);op(e,-11.6,.24,-16.4,160,`#5b8f54`,`#39424f`,!1,sp(md)),op(e,-19.4,.24,-16.5,200,`#e0a33a`,`#39424f`,!0)}function up(e,t,n,r,i,a=!1){e.at(t,.07,n,r,e=>{e.soft(1.9,.36,.86,0,.14,0,i,.3).soft(1.05,.34,.76,.08,.44,0,yd,.35).soft(.8,.06,.7,.08,.75,0,i,.4);for(let t of[-.58,.58])for(let n of[-.4,.4])ip(e,t,.15,n,.15,.1);for(let t of[-.28,.28])e.window(.05,.08,-.95,.3,t,`side`).box(.04,.08,.14,.94,.3,t,gd);a&&e.box(.16,.12,.36,.08,.81,0,W)})}function dp(e){e.soft(1.7,.42,1,0,.16,0,_d,.2).box(1.74,.09,1.04,0,.26,0,U),e.box(.6,.06,.8,.34,.98,0,_d);for(let t of[.1,.58])for(let n of[-.34,.34])e.rod([t,.56,n],[t,.98,n],.025,K,.025,5);op(e,.34,.3,0,-90,hd),e.box(.05,.3,.66,.02,.56,0,yd),e.rod([-.85,.24,0],[-1.7,.2,0],.045,gd).box(.08,.12,.4,-1.72,.14,0,K);for(let t of[-.52,.52])for(let n of[-.48,.48])ip(e,t,.22,n,.22,.16);for(let t of[-.32,.32])e.window(.05,.1,-.86,.4,t,`side`);e.ball(.06,.34,1.07,0,hd)}function fp(e){e.box(3.15,.14,1.16,0,.24,0,K),e.soft(3.1,.82,1.16,0,.34,0,gd,.16),e.box(3.14,.14,1.19,0,.64,0,_d);for(let t of[-1,1]){for(let n of[.05,.88])e.box(.68,.48,.03,n,.44,t*.58,G);e.window(.56,.34,-1.02,.94,t*.58),e.rod([-1.46,1.05,t*.58],[-1.52,1.05,t*.68],.015,K).box(.04,.18,.08,-1.52,.96,t*.68,K)}e.soft(1.06,.58,1.12,-.96,.82,0,gd,.18),e.tilted(.08,.42,.98,-1.49,1.06,0,.18,yd),e.box(.22,.1,.76,-.92,1.4,0,hd);for(let t of[.28,.44])e.rod([0,1.2,t],[1.45,1.2,t],.018,G);for(let t=0;t<6;t++)e.rod([.12+t*.24,1.2,.28],[.12+t*.24,1.2,.44],.014,G);e.cylinder(.14,.16,.2,-.15,1.16,-.1,K,10).rod([-.15,1.34,-.1],[-.82,1.52,-.1],.048,G);for(let t of[-.96,.18,1])for(let n of[-.58,.58])ip(e,t,.26,n,.25,.15)}function pp(e){for(let t of[-1,1])e.window(.5,.3,-1.6,.76,t*.5).box(.06,.2,.05,-2.02,.7,t*.6,U).window(.05,.11,-2.07,.42,t*.36,`side`),e.box(2.5,.05,.07,.45,.42,t*.48,_d),e.box(.04,.1,.12,1.64,.34,t*.36,gd);e.of(`metal`).tube([[1.3,.55,.52],[1.45,.7,.52],[1.3,.85,.52],[1.15,.7,.52],[1.3,.56,.52]],.045,U).of();for(let t of[-.16,.16])e.rod([1.78,.35,t],[1.78,1.45,t],.02,G,.02,5);for(let t=0;t<5;t++)e.rod([1.78,.5+t*.2,-.16],[1.78,.5+t*.2,.16],.015,G,.015,5);e.box(3.8,.14,.94,-.25,.22,0,K),e.soft(1.12,.88,1,-1.5,.28,0,fd,.2),e.box(.08,.34,.88,-2.06,.74,0,yd),e.box(.18,.08,.46,-1.5,1.16,0,hd),Cd(e,[[.04,-1.26],[.45,-1.08],[.48,1.08],[.04,1.26]],.48,.94,0,fd,20),Cd(e,[[.492,-.24],[.492,.24]],.48,.94,0,gd,20),e.box(2.1,.04,.24,.48,1.43,0,K);for(let t of[-1.5,.08,1.18])for(let n of[-.5,.5])ip(e,t,.23,n,.22,.13)}function mp(e){for(let t of[-1,1])e.box(.05,.24,.08,-1.82,.86,t*.64,U).window(.05,.12,-1.77,.52,t*.4,`side`).box(.04,.12,.12,1.76,.5,t*.42,gd);e.box(.56,.86,.02,1.22,.3,.575,yd).box(.03,.86,.03,1.22,.3,.585,G),e.soft(3.5,1.14,1.14,0,.24,0,fd,.18),e.box(3.53,.22,1.16,0,.46,0,pd);for(let t of[-1,1])for(let n=0;n<4;n++)e.window(.62,.42,-1.05+n*.72,.78,t*.57);e.box(.08,.46,.98,-1.75,.76,0,yd),e.box(1.1,.12,.68,.3,1.38,0,W);for(let t of[-1.08,1.08])for(let n of[-.56,.56])ip(e,t,.23,n,.22,.13)}function hp(e){e.box(1.58,.12,.74,0,.14,0,fd);for(let[t,n]of[[-.55,.35],[.55,.35],[-.55,-.35],[.55,-.35]])ip(e,t,.14,n,.13,.08);for(let t=0;t<8;t++)e.box(.18,.05,.58,.62-t*.17,.24+t*.125,0,G);e.box(.42,.08,.64,-.72,1.18,0,G);for(let t of[-.31,.31])e.box(.04,.24,.04,-.9,1.24,t,_d),e.rod([.66,.26,t],[.66,.58,t],.025,_d),e.rod([-.72,1.24,t],[-.72,1.58,t],.025,_d),e.rod([.66,.56,t],[-.72,1.56,t],.025,_d)}function gp(e){op(e,.3,.32,0,-90,cp);for(let t of[-.22,.22])e.window(.05,.09,-.585,.32,t,`side`);e.soft(1.14,.44,.68,0,.14,0,_d,.18),e.box(.56,.44,.6,-.12,.56,0,K),e.window(.42,.28,-.12,.62,.31),e.ball(.065,-.12,1.04,0,hd);for(let[t,n]of[[-.36,.34],[.36,.34],[-.36,-.34],[.36,-.34]])ip(e,t,.14,n,.14,.08);for(let t of[1.46,2.86,4.26]){e.rod([t-.72,.2,0],[t-.48,.2,0],.025,K),e.box(.98,.08,.62,t,.16,0,G);for(let[n,r]of[[-.46,.28],[.46,.28],[-.46,-.28],[.46,-.28]])e.rod([t+n,.24,r],[t+n,.74,r],.02,K);e.box(1.02,.05,.64,t,.74,0,K),e.box(.32,.24,.44,t-.22,.24,.02,pd).box(.33,.25,.04,t-.22,.24,.12,sd),e.box(.28,.22,.4,t+.16,.24,-.02,md).box(.29,.23,.04,t+.16,.24,-.1,W),e.box(.26,.16,.34,t-.04,.48,0,H);for(let[n,r]of[[-.32,.28],[.32,.28],[-.32,-.28],[.32,-.28]])ip(e,t+n,.11,r,.11,.06)}}function _p(e,t,n){e.box(.56,.22,.56,t,0,n,ed).cylinder(.22,.26,.28,t,.22,n,K,10),e.cylinder(.07,.14,7.1,t,.5,n,od,10),e.rod([t-.75,7.55,n],[t+.75,7.55,n],.045,K);for(let r of[-.55,0,.55])e.box(.36,.22,.24,t+r,7.58,n+.14,K),e.window(.3,.16,t+r,7.6,n+.27)}function vp(e,t,n,r,i,a){for(let[o,s,c,l]of{0:[[-.85,0,.24,.96],[.85,0,.24,.96],[0,-.38,1.88,.22],[0,.38,1.88,.22]],9:[[-.85,0,.24,.96],[.02,0,.22,.96],[.85,0,.24,.96],[.42,-.38,1.04,.22],[0,.38,1.88,.22]],2:[[-.85,0,.24,.96],[0,0,.22,.96],[.85,0,.24,.96],[.42,.38,1.02,.22],[-.42,-.38,1.02,.22]],7:[[.85,0,.24,.96],[0,.38,1.88,.22]]}[t])e.box(c,.025,l,n+o*a,r,i+s*a,W)}var yp={from:-41,to:83,z:19.2},bp={prop:[-24.6,-1.5],jet:[-5.2,-.7],liner:[11,3.4]},xp=11.4,Sp={z0:yp.z-5.05,z1:yp.z+5.05};function Cp(e){let{from:t,to:n,z:r}=yp,[i,a]=[(t+n)/2,n-t];af(e,a+2.4,11.4,.9,.09,i,0,r,ld),e.box(a,.12,9,i,0,r,cd),e.cylinder(8.2,8.2,.1,n-6,0,r,ld,40).cylinder(7.4,7.4,.122,n-6,0,r,cd,40);for(let t of[-4.1,4.1])e.box(a-18,.025,.2,i-6.5,.12,r+t,W);for(let i of[t+4,n-18])for(let t of[-3.1,-2.25,-1.4,-.55,.55,1.4,2.25,3.1])e.box(3.2,.025,.44,i,.12,r+t,W);vp(e,`0`,t+8.4,.12,r-.82,1),vp(e,`9`,t+8.4,.12,r+.82,1),vp(e,`2`,n-22.4,.12,r+.82,-1),vp(e,`7`,n-22.4,.12,r-.82,-1);for(let i of[t+16,n-30])for(let t of[-2.05,2.05])e.box(4.4,.025,.76,i,.12,r+t,W);for(let i=t+13;i<n-26;i+=5.76)e.box(3,.025,.32,i,.12,r,W);for(let t=0;t<20;t++){let i=t/20*Math.PI*2;e.at(n-6+Math.cos(i)*3.6,.122,r+Math.sin(i)*3.2,-i*180/Math.PI+90,e=>e.box(.8,.02,.16,0,0,0,_d))}for(let t=0;t<34;t++){let i=t%2?1:-1;e.box(2.5+e.random()*6,.004,.1+e.random()*.1,n-24-e.random()*16,.1225+t*2e-4,r+i*(.95+e.random()*.7),`#22252b`)}for(let r=t+2;r<=n-14;r+=6)for(let t of[Sp.z0,Sp.z1])e.cylinder(.09,.11,.1,r,.08,t,K,6).cylinder(.035,.04,.22,r,.18,t,_d,6).box(.11,.11,.11,r,.38,t,W);for(let t=0;t<4;t++)e.box(.42,.22,.34,n-32+t*.85,.2,r+6.6,hd).box(.05,.14,.05,n-32+t*.85,.08,r+6.6,K);for(let t=0;t<5;t++){let i=n+3+t*3.2;e.box(.1,.5,3.4-t*.2,i,.02,r,K);for(let n of[-1.4,-.7,0,.7,1.4])e.box(.14,.12,.14,i,.5,r+n*(1-t*.06),W)}}function wp(e){let t=yp.z;af(e,70.4,29,2.2,.09,1.8,0,-3.1,ud);for(let t=-28;t<=34;t+=6.2)e.box(.06,.004,17.4,t,.09,2.4,`#8b867c`);for(let t of[-1.4,4.4])e.box(68,.004,.06,1.8,.09,t,`#8b867c`);af(e,38,3.6,1.4,.07,-14,0,-19.2,dd);for(let t=-30;t<=2;t+=3.4)e.box(1.5,.02,.14,t,.075,-19.2,W);af(e,15,7.4,.9,.07,12.4,0,-20.4,dd);for(let t=0;t<6;t++)e.box(.09,.02,2.5,6.9+t*2.2,.075,-22.2,W);Cp(e);for(let[n]of Object.values(bp)){of(e,n,11.1,t-4.4,5,0,.1,cd),e.box(.22,.025,t-xp-1,n,.105,(xp+t)/2-1.6,_d),e.box(4.2,.025,.16,n,.105,t-5.9,_d);for(let r=-1.8;r<=1.81;r+=.72)e.box(.42,.025,.12,n+r,.105,t-6.2,_d);for(let t of[-.36,.36])e.cylinder(.03,.03,.22,n-3.7+t,.09,13.2,K,6);e.box(1.02,.38,.14,n-3.7,.26,13.2,gd).box(.84,.18,.16,n-3.7,.36,13.2,W)}e.box(62,.025,.2,-1,.1,9.4,_d);for(let[t,n,r]of[[bp.prop[0],-4.8,7.6],[bp.jet[0],-5.8,9.6],[bp.liner[0],-4.2,16]]){e.box(.18,.025,xp-n,t,.1,(xp+n)/2,_d).box(1.8,.025,.18,t,.1,n,_d);for(let n of[-1,1])e.box(.1,.02,10.4,t+n*r/2,.095,1.6,gd);for(let[n,i]of[[-r/2+.4,6.4],[r/2-.4,6.4]])e.turned([[.2,0],[.2,.05],[.13,.05],[.09,.22]],t+n,.09,i,hd,8).turned([[.092,0],[.07,.1]],t+n,.31,i,W,8).turned([[.07,0],[.02,.16]],t+n,.41,i,hd,8)}for(let t=0;t<26;t++){let[n,r]=Object.values(bp)[t%3],i=.16+e.random()*.42;e.cylinder(i,i,.004,n+(e.random()-.5)*5,.0905+t*3e-4,r+(e.random()-.4)*7,t%2?`#87827a`:`#7b766e`,11)}for(let n=0;n<95;n++){let r=e.random()>.4,i=r?yp.from+e.random()*(yp.to-yp.from):-32+e.random()*66,a=r?t+6.6+e.random()*2.2:12+e.random()*1.4;(r||!Object.values(bp).some(([e])=>Math.abs(i-e)<5))&&e.of(`leaf`).fronds(4,.22+e.random()*.14,.032,i,.08,a,n%3?`#6d9443`:`#8aae54`,1.3).of()}for(let n=yp.from;n<=yp.to-14;n+=4)e.cylinder(.035,.035,.95,n,.02,t+9.6,od,5);for(let n of[.35,.65,.92])e.rod([yp.from,n,t+9.6],[yp.to-15,n,t+9.6],.014,od,.014,4);for(let t of[-27.5,-2.5])wl(e,t,.08,-17.1,.95);let n=(t,n,r,i)=>{e.at(t,.06,n,t*29,e=>{e.of(`wood`).tube([[0,-.1,0],[.05,.8*r,.03],[-.04,1.6*r,0]],.22*r,V,10);for(let t=0;t<4;t++){let n=t*1.57+.3;e.rod([0,.35*r,0],[Math.cos(n)*.5*r,-.05,Math.sin(n)*.5*r],.08*r,V,.04*r,6)}for(let[t,n,i]of[[.9,2.3,.35],[-.88,2.25,.28],[.1,2.4,-.85]])e.rod([0,1.3*r,0],[t*r,n*r,i*r],.11*r,V,.06*r,6);e.of(),e.bush(1.15*r,0,2.8*r,0,ml,110,i,.76,1).bush(.92*r,.88*r,2.45*r,.35*r,hl,85,i,.76,1).bush(.9*r,-.86*r,2.4*r,.3*r,ml,82,i,.76,1).bush(.88*r,.1*r,2.5*r,-.85*r,hl,80,i,.78,1)})};n(-33.8,-16.8,.95,H),n(1.8,-16.2,.92,bl)}var Tp=[hf-.55,16.95,gf+.15];function Ep(e){for(let t of[-2,-1,0,1,2]){let n=t*.42,r=t*t*.045;e.at(n,0,r,-t*11,e=>{e.box(.44,.68,.05,0,-.34,0,fd),e.box(.45,.08,.07,0,.28,0,hd),e.box(.45,.08,.07,0,-.34,0,hd)})}e.rod([-.38,-.1,.04],[0,-.05,.72],.022,K),e.rod([.38,-.1,.04],[0,-.05,.72],.022,K),e.box(.14,.14,.16,0,-.12,.72,hd)}var em=[-14.8,-11.5],tm=[{text:`SAHAN INTERNATIONAL`,at:[em[0],3.86,em[1]+5.79],size:[6.4,.6],colour:`#fff3d8`},{text:`SAHAN INTERNATIONAL`,at:[em[0],3.86,em[1]-5.79],size:[6.4,.6],colour:`#fff3d8`,turn:180},...Object.values(bp).map(([e,t],n)=>({text:String(n+1),at:[e-1.7,.125,t+5.4],size:[1.5,1.7],colour:`#e6b238`,lying:!0})),{text:`HANGAR 1`,at:[21.6,4.85,-7.13],size:[4.2,.86],colour:`#246f78`}];function nm(e){let[t,n]=[-9.2,-5.4];e.cylinder(.34,.28,.42,t,.09,n,md,12);for(let[r,i,a]of[[.95,.5,.95],[.75,1.05,.9],[.54,1.6,.8],[.32,2.1,.62]])e.of(`leaf`).cylinder(.04,r,a,t,i,n,`#2f6f45`,11).of();for(let r=0;r<22;r++){let[i,a]=[r/22,r*2.4];e.of(`gloss`).mesh(new ct(.075,1),t+Math.cos(a)*.82*(1-i),.72+i*1.85,n+Math.sin(a)*.82*(1-i),[H,md,`#3b7dd8`,W][r%4]).of()}e.of(`gloss`).mesh(new er(.17),t,2.85,n,H).of()}var rm=[37.6,3.35,7.6];function im(e){e.rod([0,.1,0],[.22,.1,0],.02,K);for(let[t,n,r,i,a]of[[.23,.19,0,.56,hd],[.19,.14,.56,1.1,W],[.14,.09,1.1,1.62,hd]])Cd(e,[[t,r],[n,i]],.2,.02-r*.07,0,a,14)}var am=-1.82,om={x:-15,wide:2.6,to:27},sm={x:-11.9,z:15},cm={x:-18.9,z:16.5},lm={x:8,z:2.7},um=[2,12.4],dm=[[-5,37.5],[43,25]],fm=(e,t)=>e>-66&&e<-48&&t>17.5&&t<66,pm=`#b7b0a2`,mm=`#d6cfbf`,hm=`#8b8578`,gm=`#7f7b74`,_m=`#969187`,vm=`#e6b238`,ym=`#dc6a2c`,bm=`#24272c`,xm=`#f2e6cf`,Sm=`#a87547`,Cm=`#c9ced0`,wm=`#7d868c`,Tm=`#9a3529`,Em=`#24425e`,q=`#3a4148`,eh=`#2da85c`,th=[`#b8433a`,`#246f78`,`#d9a441`,`#3b5f8a`,`#cfc8b8`,`#5b8f54`,`#dc6a2c`,`#6d5a86`],nh={bevel:.03,plain:.3,colours:{[pm]:`stone`,[mm]:`stone`,[hm]:`stone`,[gm]:`stone`,[_m]:`stone`,[bm]:`stone`,[xm]:`plaster`,[z]:`plaster`,[fl]:`tiles`,[Sm]:`wood`,[B]:`wood`,[V]:`wood`,[q]:`metal`,[G]:`metal`}};function rh(e,{length:t,beam:n,deck:r,stern:i=.72,bow:a=.62,rake:o=1.6,side:s,band:c=Tm,top:l}){let{smoothstep:u}=f,d=e=>{let t=i+(1-i)*u(e,0,.22),r=e>a?Math.max(.012,(1-((e-a)/(1-a))**2.1)**.86):1;return n/2*t*r},p=(e,n)=>-t/2+t*e+o*u(e,.72,1)*(n/r(1)),m=[0,.03,.09,.18,.3,.44,.56,.64,.72,.79,.85,.9,.94,.97,.99,1],h=(e,t,n=0)=>m.map(i=>{let a=d(i)+n,o=.08+.42*u(i,.6,1),s=e=>[a*(1-o*(1-Math.max(-.6,e/r(i)))),e,p(i,e)],c=[0,.33,.66,1].map(n=>s(f.lerp(e(i),t(i),n))),l=c.map(([e,t,n])=>[-e,t,n]).reverse(),[m,h,g,_]=[c[3],l[0],l[3],c[0]];return[...c,[m[0]-.004,m[1],m[2]],[h[0]+.004,h[1],h[2]],...l,[g[0]+.004,g[1],g[2]],[_[0]-.004,_[1],_[2]]]}).reverse();return e.of(`paint`).loft(h(()=>.16,r),s).loft(h(()=>-.7,()=>.18,.012),c).of(),e.of(`paint`).loft(m.map(e=>{let[t,n,i]=[Math.max(.01,d(e)-.09),r(e)+.012,p(e,r(e))-.05];return[[t,n,i],[-t,n,i],[-t,n-.03,i],[t,n-.03,i]]}).reverse(),l).of(),{half:d,along:p,deck:r,edge:(e,t)=>{let n=.08+.42*u(e,.6,1);return[d(e)*(1-n*(1-Math.max(-.6,t/r(e)))),t,p(e,t)]}}}function ih(e,t,n,r,i,a=.004,o=.985,s=_u?12:22){for(let c of[-1,1]){let l=e=>{let i=a+(o-a)*(1-(1-e/s)**1.5),[l,u,d]=t.edge(i,n(i));return[c*(l+r*.3),u,d]};for(let t=0;t<s;t++)e.rod(l(t),l(t+1),r,i,r,5)}}function ah(e,t,n,r){let[i,a]=[e.edge(t-.01,n),e.edge(t+.01,n)],o=f.radToDeg(Math.atan2(i[0]-a[0],a[2]-i[2]));for(let e of[-1,1])r([e*(i[0]+a[0])/2,n,(i[2]+a[2])/2],e>0?-o:180+o,e)}var oh=(e,t,n,r,i=1)=>{for(let a of[-.11,.11])e.cylinder(.05*i,.05*i,.2*i,t,n,r+a*i,q,8).cylinder(.065*i,.065*i,.03*i,t,n+.18*i,r+a*i,q,8);e.box(.16*i,.03*i,.42*i,t,n,r,q)},sh=(e,t,n,r,i,a=.13)=>e.at(t,n,r,i,e=>{e.mesh(new I(a,a*.3,7,18),0,0,0,ym);for(let t=0;t<4;t++)e.mesh(new I(a,a*.33,6,3,.36).rotateZ(Math.PI/2*t+.6),0,0,0,z)}),ch=(e,[t,n,r],i,a,o=Cm,s=.2,c=0)=>e.at(t,n,r,a,e=>{for(let t of[-1,1])e.rod([t*s/2,0,c],[t*s/2,i,0],.012,o,.012,4);let t=Math.max(2,Math.round(i/(_u?.28:.13)));for(let n=1;n<t;n++)e.box(s,.014,.03,0,i*n/t,c*(1-n/t),o)}),lh=(e,t,n,r,i,a=`#c9a869`)=>{for(let o=0;o<3;o++)e.mesh(new I(i*(1-o*.12),i*.16,5,14).rotateX(Math.PI/2),t,n+i*.16+o*i*.26,r,a)};function uh(e,t,n,r,i,a=14,o=.34){for(let s of[-1,1]){let c=Array.from({length:a+1},(e,i)=>{let o=n+(r-n)*i/a;return[s*(t.half(o)-.05),t.deck(o),t.along(o,t.deck(o))]});c.forEach(([t,n,r],a)=>{e.rod([t,n,r],[t,n+o,r],.012,i,.012,4);let s=c[a+1];if(s)for(let a of[.5,1])e.rod([t,n+o*a,r],[s[0],s[1]+o*a,s[2]],.011,i,.011,4)})}}var dh=(e,t,n,r,i,a=0)=>e.at(t,n,r,a,e=>{e.of(`paint`).box(2.44,.98,.98,0,0,0,i);for(let t=0;t<7;t++)for(let n of[-1,1])e.box(.1,.84,.03,-1.02+t*.34,.07,n*.5,i);for(let t of _u?[-.22,.22]:[-.36,-.14,.14,.36])e.box(.03,.86,.03,1.235,.06,t,W);if(!_u){for(let t of[-1.18,1.18])for(let n of[-.46,.46])e.box(.09,.99,.09,t,0,n,i).box(.12,.07,.11,t,0,n,wm).box(.12,.07,.11,t,.925,n,wm);e.box(.012,.86,.018,1.222,.06,0,q).box(.012,.13,.26,1.226,.72,.25,W).box(.5,.17,.012,.78,.68,.518,W).box(.5,.17,.012,-.78,.68,-.518,W)}e.of()});function fh(e){let t=rh(e,{length:25,beam:4.3,deck:e=>1.35+.55*Math.max(0,(e-.75)/.25)**1.6+.12*Math.max(0,1-e*6),stern:.86,bow:.74,rake:1.2,side:Em,top:`#7a5548`});uh(e,t,.8,.985,W,8),uh(e,t,.012,.79,W,_u?14:26,.28),e.of(`paint`),ph(e,t);for(let t=0;t<6;t++)e.box(3.9,.1,.12,0,1.36,-5.6+t*2.6-.12,`#5e3f36`);[1,2,2,2,1].forEach((t,n)=>{let r=-4.4+n*2.6;for(let i=0;i<3;i++)for(let a=0;a<t;a++)dh(e,-1.18+i*1.18,1.46+a,r,th[(n*5+i*3+a*7)%th.length],90)}),mh(e),e.of()}function ph(e,t){if(ih(e,t,()=>.24,.028,`#e9e4d4`),ih(e,t,e=>t.deck(e)-.03,.04,Em),ih(e,t,e=>t.deck(e)-.34,.018,`#31536f`,.02,.96),!_u)for(let n=1;n<14;n++)ah(t,n/15,.7,([t,n,r],i)=>e.at(t,n,r,i,e=>e.box(.012,.82,.014,.002,-.4,0,`#1d364e`)));for(let n=0;n<6;n++)ah(t,.075+n*.03,.98,([t,n,r],i)=>e.at(t,n,r,i,e=>e.mesh(new I(.085,.02,6,14).rotateY(Math.PI/2),.02,0,0,G).mesh(new g(.075,.075,.02,14).rotateZ(Math.PI/2),.015,0,0,1,!0)));for(let n of[.03,.5,.93])ah(t,n,.32,([t,r,i],a)=>e.at(t,r,i,a,e=>{for(let t=0;t<5;t++)e.box(.02,.03,t%2?.08:.15,.03+(n>.9?t*.02:0),t*.09,0,W)}));ah(t,.555,.62,([t,n,r],i)=>e.at(t,n,r,i,e=>e.mesh(new I(.1,.014,5,18).rotateY(Math.PI/2),.012,0,0,W).box(.02,.02,.32,.012,-.01,0,W))),ah(t,.925,1.12,([t,n,r],i)=>e.at(t,n,r,i,e=>e.cylinder(.15,.15,.04,0,.2,0,q,12).box(.09,.5,.07,.07,-.26,0,q).rod([.09,-.26,-.21],[.09,-.08,-.26],.05,q,.02,6).rod([.09,-.26,.21],[.09,-.08,.26],.05,q,.02,6).box(.1,.09,.44,.09,-.31,0,q)));for(let n of[-1,1]){e.at(n*.62,t.deck(.9)-.04,9.45,0,e=>{e.box(.62,.08,.5,0,0,0,`#3f7a56`).mesh(new g(.15,.15,.42,14).rotateZ(Math.PI/2),0,.24,0,`#3f7a56`);for(let t of[-.22,0,.22])e.mesh(new g(.2,.2,.03,14).rotateZ(Math.PI/2),t,.24,0,q);for(let t=0;t<6;t++)e.mesh(new I(.045,.014,4,7).scale(1,1,1.5).rotateX(t%2?0:Math.PI/2),0,.08-t*.008,.3+t*.09,q)}),oh(e,n*1.35,t.deck(.84),8.3,1.2),oh(e,n*.82,t.deck(.94),10.8),oh(e,n*1.72,t.deck(.02),-11.7,1.2),lh(e,n*1.1,t.deck(.86),9,.17),e.tilted(1.7,.42,.05,n*.8,1.72,7.95,.25,Em),e.rod([n*1.93,1.5,-6.8],[n*1.93,1.5,7.4],.035,`#a8432f`,.035,6).rod([n*1.84,1.47,-6.8],[n*1.84,1.47,7.4],.022,Cm,.022,5);for(let t=-6;t<7.4;t+=2.6)e.cylinder(.05,.05,.1,n*1.93,1.5,t,`#3f7a56`,8).cylinder(.14,.18,.05,n*1.9,1.36,t-.9,q,10)}ch(e,[0,1.85,10.95],1.3,0,Cm,.18),e.cylinder(.2,.2,.03,0,3.1,10.72,Cm,10).ball(.055,0,3.24,10.78,`#fff3cf`).cylinder(.12,.14,.3,.9,1.76,8.6,mm,10).mesh(new pt(.17,10,6,0,Math.PI*2,0,Math.PI/2),.9,2.06,8.6,mm);let n=[1,2,2,2,1];for(let t=0;t<=5;t++){let r=-4.4+t*2.6-1.3,i=1.42+Math.max(n[t-1]??1,n[t]??1)*.92;for(let t of[-1.77,-.59,.59,1.77])e.box(.055,i-1.36,.05,t,1.36,r,`#b9583e`);if(e.box(3.62,.05,.07,0,i,r,`#b9583e`).box(3.62,.03,.05,0,2.38,r,`#b9583e`),!_u)for(let t of[-1.18,0,1.18])for(let n of[-1,1])e.rod([t-n*.42,1.44,r+.035],[t+n*.42,2.36,r+.035],.01,Cm,.01,4)}}function mh(e){e.box(3.7,1,3,0,1.38,-8.7,W).box(3.4,.9,2.5,0,2.38,-8.6,W).box(3.2,.9,2.2,0,3.28,-8.5,W).box(4.5,.1,1.5,0,4.16,-8,mm).box(3,.82,1.8,0,4.24,-8.4,W).box(3.3,.09,2.1,0,5.06,-8.4,wm);let t=(t,n,r,i)=>{e.box(t,.05,i,0,n,r,mm);let a=[[t/2-.04,n,r+i/2-.04],[t/2-.04,n,r-i/2+.04],[-t/2+.04,n,r-i/2+.04],[-t/2+.04,n,r+i/2-.04]];a.forEach((t,r)=>{let i=a[(r+1)%4],o=Math.round(Math.hypot(i[0]-t[0],i[2]-t[2])/(_u?.9:.45));for(let r=0;r<o;r++)e.rod([t[0]+(i[0]-t[0])*r/o,n,t[2]+(i[2]-t[2])*r/o],[t[0]+(i[0]-t[0])*r/o,n+.3,t[2]+(i[2]-t[2])*r/o],.011,z,.011,4);for(let r of[.16,.3])e.rod([t[0],n+r,t[2]],[i[0],n+r,i[2]],.011,z,.011,4)})};t(4,2.36,-8.75,3.3),t(3.8,3.26,-8.65,2.9);let n=(t,n,r,i,a,o)=>{o?e.box(.03,a+.09,i+.09,t,n-.045,r,wm).window(i,a,t+o*.012,n,r,`side`):e.box(i+.09,a+.09,.03,t,n-.045,r,wm).window(i,a,t,n,r+.012)};for(let[e,t]of[[1.75,-7.2],[2.68,-7.35],[3.58,-7.4]])for(let r of[-1.05,-.35,.35,1.05])n(r,e,t,.36,.28,0);for(let e=0;e<6;e++)n(-1.2+e*.48,4.48,-7.5,.4,.4,0);for(let t of[-1,1]){for(let[e,r,i]of[[1.75,1.85,4],[2.68,1.7,4],[3.58,1.6,3]])for(let a=0;a<i;a++)n(t*r,e,-7.75-a*.52,.28,.26,t);for(let e=0;e<3;e++)n(t*1.5,4.48,-7.85-e*.5,.42,.38,t);e.box(.72,.34,.04,t*1.87,4.26,-7.28,W).box(.04,.34,1.4,t*2.23,4.26,-7.98,W).cylinder(.05,.06,.34,t*1.9,4.26,-7.6,q,8).box(.12,.16,.24,t*2.28,4.3,-7.5,t>0?`#e8352a`:`#2bd17a`).box(.16,.03,.3,t*2.28,4.47,-7.5,q),e.rod([t*2.05,3.32,-8.6],[t*2.05,4.16,-8.4],.03,Cm,.03,5),e.box(.03,.72,.36,t*1.86,1.4,-10,`#8f5a3c`).cylinder(.018,.018,.03,t*1.885,1.74,-9.9,Cm,6).box(.03,.66,.34,t*1.71,2.41,-9.68,`#8f5a3c`),ch(e,[t*1.2,1.38,-10.42],.98,t*90,Cm,.28,.62),ch(e,[+t,2.41,-10.06],.86,t*-90,Cm,.26,.5),ch(e,[t*1.1,3.31,-9.62],1.76,180,Cm,.2),sh(e,t*1.64,3.62,-9.4,90),sh(e,t*.7,2.06,-7.17,0,.11);for(let n of[-7.35,-7.75])e.mesh(new g(.11,.11,.32,12).rotateX(Math.PI/2),t*1.8,3.42,n-.4,z);e.at(t*2,2.62,-9.75,0,e=>{e.mesh(new pt(1,16,10).scale(.23,.24,.72),0,.12,0,ym).mesh(new pt(1,12,8).scale(.17,.15,.3),0,.3,-.18,`#e8874a`).mesh(new I(1,.03,5,26).scale(.235,.73,1).rotateX(Math.PI/2),0,.14,0,z).box(.02,.07,.36,t*.165,.28,-.16,q);for(let n of[-.5,.5])e.tube([[-t*.3,-.2,n],[-t*.24,.5,n],[-t*.02,.62,n]],.026,z,8).rod([0,.62,n],[0,.26,n],.008,q,.008,3)})}e.box(.5,.05,.5,0,5.9,-8.5,wm).rod([0,5.1,-8.5],[0,7,-8.5],.055,Cm,.025,8).rod([-.4,5.1,-8.8],[0,6,-8.5],.025,Cm,.025,5).rod([.4,5.1,-8.8],[0,6,-8.5],.025,Cm,.025,5).rod([-.62,6.35,-8.5],[.62,6.35,-8.5],.018,wm,.018,5),e.cylinder(.06,.06,.12,0,5.95,-8.3,q,8).box(.95,.09,.08,0,6.07,-8.3,W).box(.6,.07,.07,0,6.6,-8.42,W).ball(.05,0,7.02,-8.5,`#fff3cf`);for(let[t,n,r]of[[-1.1,-8.9,.2],[1.1,-8.9,.15]])e.cylinder(.06,.08,.2,t,5.15,n,Cm,8).globe(r,t,5.35+r*.8,n,z);e.cylinder(.05,.07,.24,0,5.15,-7.7,`#c79a45`,8);for(let t of[-1.4,1.4])e.rod([t,5.15,-7.6],[t,6.3,-7.7],.01,Cm,.006,4);e.box(1.5,.6,1,0,1.38,-10.75,W).rod([0,1.9,-10.68],[0,5.3,-10.7],.5,Em,.46,24).rod([0,4.3,-10.7],[0,4.85,-10.7],.495,vm,.49,24).rod([0,5.12,-10.7],[0,5.36,-10.7],.49,q,.48,24);for(let[t,n]of[[-.17,-10.6],[.17,-10.6],[0,-10.88]])e.cylinder(.08,.08,.3,t,5.3,n,q,10).cylinder(.06,.06,.01,t,5.6,n,`#0e1012`,10);for(let t of[-1,1]){e.mesh(new g(.17,.17,.02,6).rotateZ(Math.PI/2),t*.495,4.58,-10.7,Em);for(let n=0;n<4;n++)e.box(.02,.035,.34,t*.495,2.6+n*.08,-10.7,q)}ch(e,[0,1.98,-11.22],3.1,180,Cm,.2),e.box(.7,.07,.4,0,1.46,-11.85,q).mesh(new g(.14,.14,.5,12).rotateZ(Math.PI/2),0,1.66,-11.85,`#3f7a56`);for(let t of[-1,1])lh(e,t*1.2,1.46,-11.3,.19),e.cylinder(.09,.1,.34,t*1.5,1.42,-10.6,W,10).mesh(new pt(.15,10,8),t*1.5,1.82,-10.56,W).mesh(new g(.11,.11,.03,12).rotateX(Math.PI/2),t*1.5,1.83,-10.42,q);e.scaled(.62,e=>{op(e,2.3/.62,1.42/.62,7.6/.62-1,60,ym,`#2f4858`),op(e,-1.95/.62,4.27/.62,-7.7/.62,0,z,`#26384f`,!0),op(e,.9/.62,1.42/.62,-11.6/.62,-120,ym,`#2f4858`)})}var hh=[[0,2.46,6],[0,2.46,-4.4]];function gh(e,t){let n=rh(e,{length:4.4,beam:1.75,deck:e=>.42+.34*e**2,stern:.82,bow:.42,rake:.35,side:U,band:Tm,top:`#8a5b48`});e.of(`paint`),ih(e,n,e=>n.deck(e)-.02,.045,bm),ih(e,n,()=>.2,.014,W),ih(e,n,e=>n.deck(e)-.11,.016,t,.02,.95),e.box(1.05,.62,1.7,0,.5,.35,W).box(1.07,.07,1.72,0,.56,.35,t).box(1.2,.045,1.9,0,1.1,.36,mm).box(.86,.6,.9,0,1.12,.55,W).box(1.04,.05,1.1,0,1.72,.55,t).box(.94,.04,1,0,1.77,.55,W);for(let t of[-.28,0,.28])e.box(.27,.35,.03,t,1.265,1,wm).window(.22,.3,t,1.29,1.01).box(.25,.3,.02,t,1.27,.1,wm);for(let r of[-1,1]){for(let t of[.82,.52])e.box(.03,.35,.29,r*.43,1.265,t,wm).window(.24,.3,r*.44,1.29,t,`side`);e.box(.03,.5,.2,r*.432,1.14,.22,`#8f5a3c`).box(.03,.5,.26,r*.53,.55,-.2,`#8f5a3c`).cylinder(.014,.014,.03,r*.55,.8,-.12,Cm,6);for(let t of[.22,.6,.98])e.mesh(new I(.075,.016,6,14).rotateY(Math.PI/2),r*.53,.85,t,G).mesh(new g(.068,.068,.02,14).rotateZ(Math.PI/2),r*.532,.85,t,1,!0);sh(e,r*.5,1.33,-.02,0,.09),e.box(.09,.09,.14,r*.52,1.6,.92,r>0?`#e8352a`:`#2bd17a`);for(let t=0;t<5;t++)e.rod([r*.58,1.14,-.55+t*.4],[r*.58,1.34,-.55+t*.4],.009,Cm,.009,4);e.rod([r*.58,1.34,-.55],[r*.58,1.34,1.05],.009,Cm,.009,4).rod([r*.58,1.24,-.55],[r*.58,1.24,1.05],.007,Cm,.007,4),e.cylinder(.12,.13,.75,r*.3,1.14,-.32,t,14).cylinder(.125,.125,.1,r*.3,1.72,-.32,W,14).cylinder(.13,.13,.12,r*.3,1.86,-.32,q,14).cylinder(.055,.055,.12,r*.3,1.95,-.32,q,8),oh(e,r*.62,n.deck(.2)+.01,-1.2,.7),oh(e,r*.36,n.deck(.86)+.01,1.62,.7)}uh(e,n,.55,.97,Cm,7,.24),ch(e,[.38,.5,-.5],.64,180,Cm,.18,.2),e.rod([0,1.78,.3],[0,2.85,.24],.03,Cm,.015,6).rod([-.22,2.42,.27],[.22,2.42,.27],.012,Cm,.012,5).cylinder(.05,.05,.08,0,2.08,.42,q,8).box(.44,.055,.05,0,2.16,.42,W);for(let t of[2.5,2.64,2.78])e.ball(.03,0,t,.29,`#fff3cf`);e.cylinder(.05,.06,.08,.32,1.8,.9,q,8).mesh(new g(.075,.06,.12,12).rotateX(Math.PI/2),.32,1.94,.94,q).mesh(new g(.066,.066,.02,12).rotateX(Math.PI/2),.32,1.94,1.005,1,!0).cylinder(.05,.06,.1,-.3,1.8,.8,`#a8432f`,8).rod([-.3,1.93,.78],[-.3,2.04,1.12],.035,`#a8432f`,.022,8).rod([.36,1.8,.2],[.36,2.7,.14],.007,Cm,.004,4),e.box(.6,.06,.4,0,.45,-1.02,q).mesh(new g(.15,.15,.36,14).rotateZ(Math.PI/2),0,.66,-1.02,`#c9a869`);for(let t of[-1,1])e.mesh(new g(.21,.21,.04,14).rotateZ(Math.PI/2),t*.2,.66,-1.02,vm);e.cylinder(.07,.09,.32,0,.43,-1.55,vm,10).mesh(new I(.075,.024,6,12,4.4).rotateX(Math.PI/2),0,.68,-1.68,q).box(.3,.05,.3,.42,.44,-1.72,q),lh(e,-.42,.43,-1.75,.13);for(let t of[-1,1])for(let r of[.12,.26,.4,.54,.67]){let[i,,a]=n.edge(r,.32),o=n.deck(r);e.mesh(new I(.16,.062,7,14).rotateY(Math.PI/2),t*(i+.06),o-.16,a,bm).rod([t*(i+.03),o+.02,a-.05],[t*(i+.07),o-.02,a-.03],.012,G,.012,4).rod([t*(i+.03),o+.02,a+.05],[t*(i+.07),o-.02,a+.03],.012,G,.012,4)}let r=[.86,.93,.975].map(e=>n.edge(e,n.deck(e)-.12)),[,i,a]=n.edge(.995,n.deck(1)-.12);e.tube([...r.map(([e,t,n])=>[-e,t,n]),[0,i,a+.06],...r.reverse()],.13,bm,_u?16:30),e.scaled(.6,e=>op(e,-.7,.44/.6,-1.2,150,ym,`#2f4858`)).of()}function _h(e,t,n){let r=rh(e,{length:5.2,beam:1.55,deck:e=>.44+.75*Math.max(0,(e-.4)/.6)**2+.12*Math.max(0,1-e*4),stern:.8,bow:.5,rake:.7,side:t,band:n,top:B});if(e.of(`paint`),ih(e,r,e=>r.deck(e)+.03,.036,n),ih(e,r,e=>r.deck(e)-.14,.018,W,.01,.97),ih(e,r,e=>r.deck(e)-.21,.014,n,.01,.96),ah(r,.9,r.deck(.9)-.3,([t,n,r],i)=>e.at(t,n,r,i,e=>e.mesh(new g(.1,.1,.02,16).rotateZ(Math.PI/2).scale(1,.72,1.25),.025,0,0,z).mesh(new g(.045,.045,.03,12).rotateZ(Math.PI/2),.03,0,0,U))),!_u)for(let t=0;t<9;t++)e.box(Math.max(.1,r.half(.12+t*.09)*1.86),.012,.018,0,r.deck(.12+t*.09)+.012,r.along(.12+t*.09,r.deck(.12+t*.09)),V);e.box(.95,.72,1.05,0,.45,-1.05,W).box(.97,.12,1.07,0,.45,-1.05,t).box(1.15,.05,1.35,0,1.17,-1.02,n).box(1.03,.04,1.22,0,1.21,-1.02,t);for(let t of[-.23,.23])e.box(.38,.35,.03,t,.745,-.52,V).window(.31,.28,t,.78,-.512);for(let t of[-1,1]){for(let n of[-.8,-1.22])e.box(.03,.33,.35,t*.475,.745,n,V).window(.28,.26,t*.482,.78,n,`side`);sh(e,t*.5,.62,-1.47,90,.09),e.rod([t*.42,1.25,-1.5],[t*.42,1.25,-.55],.014,V,.014,4)}e.box(.34,.6,.03,0,.47,-1.585,V).cylinder(.05,.05,.42,.34,1.2,-1.42,q,8).rod([-.36,1.24,-1.45],[-.36,2.15,-1.5],.01,Cm,.006,4).mesh(new g(.16,.16,.36,12).rotateX(Math.PI/2),-.05,1.41,-1.05,`#3b7dd8`).pillow(.34,.14,.34,.1,1.3,-.62,`#d9a441`),e.rod([0,.6,.5],[0,2.5,.4],.042,V,.025,7).rod([0,2.4,.4],[0,1.15,2.7],.008,q,.008,4).rod([0,2.4,.4],[0,1.24,-1.6],.008,q,.008,4).rod([0,1,.45],[.2,1.7,1.6],.028,V,.02,6).rod([0,2.3,.4],[.2,1.7,1.6],.006,q,.006,3).rod([.2,1.7,1.6],[.2,1.02,1.6],.006,q,.006,3).mesh(new I(.035,.011,5,10),.2,.99,1.6,q);for(let t of[-1,1])e.rod([0,2.35,.4],[t*.72,.52,.2],.006,q,.006,3);e.ball(.045,0,2.55,.4,`#fff3cf`).cylinder(.05,.06,.1,0,1.9,.5,`#c79a45`,8).of(`fabric`);for(let t=1;t<9;t++){let n=t/9;e.box(.012,.13,.12,0,2.4-1.25*n-.15,.4+2.3*n,[yl,vm,_l,W][t%4])}if(e.box(.02,.24,.38,0,2.62,.2,t).of(`paint`).rod([0,2.5,.4],[0,2.9,.4],.012,V,.01,4),e.of(`fabric`).pillow(.85,.3,.8,-.02,.66,1.15,_l).pillow(.6,.24,.5,.08,.84,1.2,`#2c8a8f`).of(`paint`),!_u)for(let t=0;t<7;t++)e.tube([[-.42+t*.13,.74,.8],[-.38+t*.13,.9+t%3*.03,1.12],[-.42+t*.13,.76,1.5]],.009,`#1c5c60`,6);for(let t=0;t<8;t++)e.ball(.062,-.4+t*.115,.86+t%3*.05,.86+t*.37%1*.62,t%3?ym:W);for(let[t,n,r]of[[-.4,.05,`#3b7dd8`],[.38,-.1,`#e8b23c`],[.4,.28,`#3b7dd8`]])e.at(t,.46,n,6,e=>{e.box(.34,.03,.26,0,0,0,r);for(let t of[-1,1])e.box(.34,.14,.02,0,0,t*.13,r).box(.02,.14,.26,t*.17,0,0,r);for(let t=0;t<(_u?4:8);t++)e.mesh(new pt(1,7,5).scale(.028,.02,.085),-.12+t%4*.08,.12+(t>3?.02:0),t>3?.05:-.05,t%3?`#b9cdd6`:`#8fa9b5`)});e.cylinder(.13,.13,.36,-.46,.5,-1.98,`#2f6f9c`,12).mesh(new I(.132,.01,4,14).rotateX(Math.PI/2),-.46,.68,-1.98,`#255a80`),lh(e,.35,.52,-2.05,.13),e.rod([0,.98,2.2],[0,1.03,1.86],.022,q,.022,5).rod([-.13,1.03,2.12],[0,.99,2.24],.02,q,.024,5).rod([.13,1.03,2.12],[0,.99,2.24],.02,q,.024,5),e.rod([0,.5,-2.62],[0,1,-2.45],.024,V,.024,5).box(.05,.7,.3,0,-.4,-2.68,n).of()}function vh(e){rh(e,{length:5,beam:.62,deck:e=>.4+.3*(2*e-1)**4,stern:.3,bow:.55,rake:.3,side:V,band:V,top:B}),e.of(`wood`).rod([1.9,.08,-1.7],[1.9,.1,1.5],.11,B,.07,8).tube([[0,.45,.9],[1,.72,.85],[1.9,.14,.8]],.035,B,8).tube([[0,.45,-.9],[1,.72,-.95],[1.9,.14,-1]],.035,B,8).rod([0,.4,.5],[0,4,.2],.05,B,.03,6).rod([0,.7,.4],[.2,4.3,-1.7],.04,B,.025,6);let t=new at(1,1,8,8),n=t.attributes.position;for(let e=0;e<n.count;e++){let[t,r]=[n.getX(e)+.5,n.getY(e)+.5];n.setXYZ(e,.12+.55*Math.sin(t*Math.PI)*Math.sin(r*Math.PI*.9+.2),.95+r*2.95+.25*t*r,.35-t*2.1-r*.05)}t.computeVertexNormals();let r=t.clone();r.index.array.reverse(),r.computeVertexNormals(),e.of(`fabric`).mesh(t,0,0,0,`#b5623d`).mesh(r,.012,0,0,`#a65735`);let i=(e,t,n=.02)=>[.12+.55*Math.sin(e*Math.PI)*Math.sin(t*Math.PI*.9+.2)+n,.95+t*2.95+.25*e*t,.35-e*2.1-t*.05];for(let t of[.25,.5,.75])for(let n of[.014,-.008])e.tube([i(.02,t,n),i(.25,t,n),i(.5,t,n),i(.75,t,n),i(.98,t,n)],.008,`#7d3f25`,12);e.of(`wood`).tube([i(0,0),i(.5,0),i(1,0)],.022,B,8).rod(i(1,0),[0,.55,-2.1],.008,`#c9a869`,.008,3).rod([0,3.9,.2],[0,.6,2.3],.008,`#c9a869`,.008,3).rod([0,3.9,.2],[1.8,.2,.2],.008,`#c9a869`,.008,3);for(let t of[.82,-1])for(let n=0;n<3;n++)e.mesh(new I(.115,.014,5,10),1.9,.1,t-.05+n*.05,`#c9a869`).mesh(new I(.05,.012,5,8).rotateY(Math.PI/2),.06+n*.04,.47,t>0?.9:-.9,`#c9a869`);for(let t of[1.5,-1.5])e.box(.5,.035,.18,0,.44,t,B);e.rod([.2,.5,-1.9],[.34,.62,-.6],.018,B,.018,5).mesh(new pt(1,8,6).scale(.02,.08,.22),.18,.49,-2.05,B),e.turned([[.1,0],[.15,.08],[.14,.17],[.12,.17],[.11,.05]],0,.43,1.12,`#c9a869`,12).of(`fabric`).pillow(.34,.16,.4,0,.5,-.45,_l).of(),e.scaled(.72,e=>{op(e,0,.44/.72,-1.72/.72,10,W,`#8a3b5c`),op(e,0,.46/.72,1.78/.72,160,`#5f8f6a`,`#2f5b8a`)})}function yh(e,t,n){e.at(t,0,0,0,e=>{e.of(`paint`);for(let t of[-1.9,1.9]){for(let r of[-.9,-5.1])e.box(.34,7.6,.34,t,.45,r,n).box(.9,.42,.46,t,.05,r,q).cylinder(.16,.16,.08,t,0,r,bm,10);e.box(.28,.34,4.4,t,3.1,-3,n).box(.3,.4,4.6,t,7.7,-3,n).rod([t,3.4,-.9],[t,7.7,-5.1],.09,n,.09,6),e.box(.2,.42,15.4,t*.42,8.1,-.2,n),e.rod([t*.42,8.3,-5],[t*.2,11.2,-1.4],.11,n,.08,6).rod([t*.42,8.3,-.9],[t*.2,11.2,-1.4],.11,n,.08,6),e.rod([t*.2,11.1,-1.4],[t*.42,8.5,6.6],.035,q,.035,5).rod([t*.2,11.1,-1.4],[t*.42,8.5,3],.035,q,.035,5).rod([t*.2,11.1,-1.4],[t*.42,8.5,-7.4],.035,q,.035,5)}for(let t of[-.9,-5.1])e.box(4.1,.36,.32,0,7.72,t,n).box(4.1,.24,.26,0,3.12,t,n);for(let t of[-7.8,-4,-1.6,1.4,4.4,7.4])e.box(1.8,.16,.16,0,8.22,t,n);e.box(1.7,.95,2,0,8.56,-5.6,W).box(1.8,.08,2.1,0,9.5,-5.6,q).box(.5,.18,.18,0,11.14,-1.4,yl).box(1.9,.24,.2,0,8.18,7.5,yl).window(1.1,.34,0,8.86,-4.6);for(let t=0;t<4;t++)e.rod([2.12,.5+t*1.8,t%2?-4.6:-5.6],[2.12,2.3+t*1.8,t%2?-5.6:-4.6],.03,G,.03,4);e.of()})}var bh=e=>e.of(`paint`).box(1.7,.22,1,0,7.72,0,q).box(.6,.66,.7,.6,7.06,.7,W).window(.5,.36,.6,7.2,1.06).window(.5,.36,.9,7.2,.7,`side`).of(),xh=e=>e.of(`paint`).box(2.4,.12,.14,0,-.14,-.42,vm).box(2.4,.12,.14,0,-.14,.42,vm).box(.5,.16,1,0,-.1,0,vm).of(),Sh=(e,t)=>dh(e,0,-1.12,0,th[t%th.length]);function Ch(e){e.of(`paint`).box(1.05,.12,3,0,.34,-.3,q).box(1.05,.9,.8,0,.34,1.7,`#e9e2d2`).box(1.07,.1,.82,0,1.24,1.7,_l).window(.86,.36,0,.72,2.1).window(.44,.32,.53,.76,1.76,`side`).window(.44,.32,-.53,.76,1.76,`side`);for(let t of[-1,1])for(let n of[-1.4,-.9,1.6])e.mesh(new g(.22,.22,.18,12).rotateZ(Math.PI/2),t*.46,.22,n,bm);e.of()}var wh=(e,n)=>new pe(new t(e.map(([e,t])=>new _(e,-t))),{depth:n,bevelEnabled:!1}).rotateX(-Math.PI/2);function Th(e){e.mesh(wh([[-22,0],[21,0],[21,-16.5],[7,-16.5],[1,-12.6],[-22,-12.2]],2.5),0,-2.42,0,pm),e.box(43.2,.16,.7,-.5,.02,-.3,mm).box(43,.02,.14,-.5,.085,-1.5,vm).box(.7,.16,12,-21.7,.02,-6.2,mm).box(.7,.16,16,20.7,.02,-8.4,mm);for(let t=-20;t<21;t+=2.9)Math.abs(t-om.x)<1.9||(e.of(`paint`).cylinder(.13,.16,.34,t,.16,-.36,q,10).cylinder(.2,.2,.08,t,.46,-.36,q,10),e.mesh(new I(.34,.14,6,14),t+1.3,-.75,.12,bm).of());for(let t of[-.9,-5.1])e.of(`metal`).box(26,.05,.1,7.6,.08,t,G).of();for(let t=-19;t<20;t+=2.2)e.of(`paint`).box(1.1,.015,.09,t,.082,-6.6,W).of();e.box(27,.05,4.6,7,.04,-10.2,`#a29c90`)}function Eh(e){[[-3,1],[-.4,2],[2.2,3],[4.8,2],[7.4,3],[10,1],[12.6,2],[15.2,3],[17.8,2]].forEach(([t,n],r)=>{for(let i=0;i<3;i++)for(let a=0;a<Math.max(1,n-(i===1?0:(r+i)%2));a++)dh(e,t,.09+a,-9-i*1.12,th[(r*3+i*5+a*2)%th.length])}),e.at(14,.04,-14.6,0,e=>{e.box(12.6,2.9,3,0,0,0,xm).box(12.8,.4,3.2,0,0,0,`#8a5b48`).roof(13.4,1.2,4,0,2.86,0,fl);for(let t of[-4.4,-1.5,1.5,4.4])e.of(`paint`).box(1.9,2.1,.08,t,.05,1.52,_l).box(2.1,.12,.14,t,2.16,1.53,mm).of();for(let t=-5.6;t<6;t+=1.4)e.window(.6,.26,t,2.42,1.5)})}function eg(e){e.at(-6.6,.04,-8.7,0,e=>{e.box(6.4,.26,4.6,0,0,0,mm).box(5.4,2.1,3,0,.26,-.5,xm).box(5.6,.12,3.2,0,2.3,-.5,mm).box(5.2,1.9,2.8,0,2.42,-.5,xm).roof(6.4,1.3,4.2,0,4.3,-.5,fl),e.of(`wood`).box(6.2,.12,1.5,0,2.2,1.65,B).of();for(let t of[-2.9,-1.45,0,1.45,2.9])e.of(`wood`).box(.13,1.96,.13,t,.26,2.2,B).box(.09,.62,.09,t,2.32,2.2,z).of();e.box(6,.06,.06,0,2.92,2.2,z).box(6,.04,.04,0,2.62,2.2,z);for(let t of[-1.9,1.9])e.window(1,1.1,t,.85,1).window(.9,1,t,2.95,.9).of(`wood`).box(1.16,.09,.1,t,1.98,1.03,B).of();e.of(`wood`).box(1,1.7,.09,0,.26,1.02,V).box(1,1.4,.09,0,2.44,.92,V).of(),e.box(1.8,1.9,1.8,0,4.4,-.5,xm).box(2.1,.1,2.1,0,6.2,-.5,mm).mesh(new mt(1.6,1.1,4,1).rotateY(Math.PI/4).toNonIndexed(),0,6.84,-.5,fl).window(1.3,.62,0,5.4,.4).window(1.2,.62,.9,5.4,-.5,`side`).window(1.2,.62,-.9,5.4,-.5,`side`),e.of(`metal`).rod([0,7.3,-.5],[0,8.5,-.5],.03,G).of(),wl(e,-2.5,.26,1.7,.9),wl(e,2.5,.26,1.7,.9)})}function tg(e){e.at(om.x,.04,-5,0,e=>{e.cylinder(3.4,3.5,.24,0,0,0,mm,36).of(`paint`);for(let t=0;t<12;t++){let n=t/12*Math.PI*2+.26;e.cylinder(.08,.08,2.35,Math.sin(n)*2.5,.24,Math.cos(n)*2.5,W,8),t!==11&&t!==0&&e.at(Math.sin(n+.26)*2.42,.3,Math.cos(n+.26)*2.42,f.radToDeg(n+.26),e=>e.window(1.14,2.1,0,0,0))}let t=new g(3.3,3.3,.2,48,1).toNonIndexed(),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=Math.atan2(n.getX(e),n.getZ(e)),r=Math.hypot(n.getX(e),n.getZ(e))/3.3;n.setY(e,n.getY(e)+r*(.34*Math.sin(t*4)-.1))}t.computeVertexNormals(),e.mesh(t,0,2.9,0,_l).turned([[0,.9],[.9,.72],[1.7,.3],[2.2,0],[2.3,-.12]],0,2.95,0,`#2f8f97`,32).ball(.16,0,3.95,0,vm),e.of(`wood`).box(1.6,.8,.5,0,.24,-1.1,B).of(),e.of(`metal`).globe(.36,2.9,.98,1.5,`#b8863b`).cylinder(.3,.42,.24,2.9,.52,1.5,`#a87832`,18).of(`stone`).cylinder(.4,.46,.5,2.9,.1,1.5,hm,14).of(),e.mesh(new g(.16,.16,.1,14).rotateX(Math.PI/2),2.9,1.02,1.84,`#2b3a44`)}),e.of(`wood`).box(.2,3.5,.2,om.x-1.9,0,-.9,V).box(.2,3.5,.2,om.x+1.9,0,-.9,V).box(5,.86,.14,om.x,2.74,-.9,V).box(5.3,.12,.24,om.x,3.6,-.9,B).of()}function ng(e){let{x:t,wide:n,to:r}=om;e.of(`wood`);for(let i=.2;i<r;i+=.42)e.box(n,.09,.38,t,0,i,i*10%3<1?`#9c6b40`:Sm);for(let i of[-1,1])e.box(.16,.2,r,t+i*(n/2-.12),-.2,r/2,V);for(let i=1.5;i<r+.5;i+=3.2)for(let r of[-1,1])e.cylinder(.13,.15,2.9,t+r*(n/2-.05),-2.6,i,V,9).cylinder(.15,.13,.08,t+r*(n/2-.05),.3,i,mm,9);for(let i=1.5;i<r-3;i+=3.2)for(let r of[-1,1]){if(i>10&&i<15)continue;let a=t+r*(n/2-.05);e.of(`fabric`).tube([[a,.28,i],[a,.1,i+1.6],[a,.28,i+3.2]],.025,mm,6).of(`wood`)}e.of(`paint`).tilted(.7,.05,1,t+1.9,-.02,13.4,0,G).box(1.5,.05,.7,t+2,-.04,13.4,G).box(2.3,.05,.7,t-2.2,-.02,13,G);for(let[n,r,i]of[[1.3,2.7,13.4],[-3.3,-1.1,13]])for(let a of[-.34,.34])e.rod([t+n,.42,i+a],[t+r,.42,i+a],.018,W).rod([t+n,0,i+a],[t+n,.42,i+a],.018,W).rod([t+r,0,i+a],[t+r,.42,i+a],.018,W);e.of();for(let[n,r]of[[4.6,1],[11,-1],[17.4,1],[23.8,-1]])e.of(`paint`).cylinder(.05,.07,2.2,t+r*1.06,.09,n,q,8).cylinder(.02,.16,.16,t+r*1.06,2.5,n,q,8).of().window(.15,.24,t+r*1.06,2.27,n),e.of(`paint`).mesh(new I(.17,.05,7,16).rotateY(Math.PI/2),t+r*1,.95,n,ym).of();for(let[n,r]of[[7.8,-1],[20.4,1]])e.of(`wood`).box(.34,.06,1.3,t+r*.85,.44,n,B).box(.06,.4,1.3,t+r*1.04,.56,n,B).box(.3,.36,.08,t+r*.85,.09,n-.5,q).box(.3,.36,.08,t+r*.85,.09,n+.5,q).of();e.of(`wood`).cylinder(2.5,2.5,.14,t,-.05,r+1,Sm,28).cylinder(.16,.18,2.6,t,-2.6,r+2.6,V,9).of(`paint`);for(let n=0;n<=10;n++){let i=-1.9+n*.38;if(e.cylinder(.035,.035,.8,t+Math.sin(i)*2.35,.08,r+1+Math.cos(i)*2.35,W,6),n<10)for(let n of[.5,.86])e.rod([t+Math.sin(i)*2.35,n,r+1+Math.cos(i)*2.35],[t+Math.sin(i+.38)*2.35,n,r+1+Math.cos(i+.38)*2.35],.02,W,.02,5)}e.cylinder(.05,.08,.85,t+.6,.09,r+2,q,8).rod([t+.5,.94,r+1.7],[t+.7,1.1,r+2.4],.07,`#b8863b`,.1,10).of()}function rg(e,t,n){let r=new F(t.map(([e,t])=>new m(e,0,t)),!1,`centripetal`),i=Math.round(r.getLength()/1.25),a=Math.round(r.getLength()/1.9);for(let t=0;t<=i;t++){let n=r.getPointAt(t/i),a=r.getTangentAt(t/i);for(let t of[-1,0,1,1.9,-1.9]){let r=.75+e.random()*.55,i=new ct(r,0).scale(1+e.random()*.4,.75,1).rotateY(e.random()*6).rotateX(e.random()),o=t*1.25+(e.random()-.5)*.5;e.of(`stone`).mesh(i,n.x+a.z*o,-1.1-Math.abs(t)*.52+e.random()*.2,n.z-a.x*o,e.random()>.5?gm:_m).of()}}for(let t=0;t<a;t++){let n=r.getPointAt((t+.5)/a),i=r.getTangentAt((t+.5)/a);e.at(n.x,-.6200000000000001,n.z,f.radToDeg(Math.atan2(i.x,i.z)),e=>e.box(1.3,.34,1.86,0,0,0,pm))}let[o,s]=t.at(-1);e.of(`stone`).cylinder(1.7,2.2,1.7,o,am,s,pm,20).of(`paint`).cylinder(.62,.85,3.6,o,-.1200000000000001,s,z,20).cylinder(.71,.77,.9,o,1.18,s,n,20).cylinder(.95,.95,.1,o,3.4799999999999995,s,q,20).cylinder(.08,.6,.5,o,4.38,s,n,16).of().window(.6,.7,o,3.63,s).window(.6,.7,o,3.63,s,`side`)}var ig=[{text:`UNDERSEA TOUR`,at:[om.x,3.17,-.81],size:[4.6,.62],colour:`#f7f1e2`},{text:`HARBOUR MASTER`,at:[-6.6,2.62,-6.43],size:[3,.34],colour:`#623d24`}],ag=[-1,1].map(e=>({text:`SERENDIB`,at:[e*2.155,.92,-2],size:[6.4,.72],colour:`#f2efe6`,turn:e*90})),og=`#a7a9b2`,sg=`#8b8d97`,cg=`#76809a`,lg=`#a9b3c8`,ug=`#23262f`,dg=`#f2bd45`,fg=`#cf4335`,pg=`#b5a57d`,mg=`#8a6340`,hg=.95,gg=1.32,_g={target:[.35,.95,.25],from:[.16,.62,1],size:[7.4,5.6]},vg={bevel:.03,colours:{[og]:`stone`,[sg]:`stone`,[cg]:`metal`,[lg]:`metal`,[ug]:`metal`,[dg]:`paint`,[fg]:`gloss`,[pg]:`fabric`,[mg]:`wood`}},yg=e=>{e.turned([[0,.2],[1.1,.2],[1.5,.13],[1.66,0],[1.6,-.06],[0,-.06]].reverse(),0,0,1.66,cg,40);for(let t=0;t<8;t++)e.at(0,0,1.66,t*45,e=>e.tilted(.14,.06,.95,0,.19,.94,.12,lg));e.cylinder(.3,.36,.2,0,.18,1.66,lg,20);for(let t=0;t<16;t++)e.at(0,0,1.66,t*22.5+11,e=>e.cylinder(.035,.035,.04,0,.09,1.52,lg,6));e.turned([[0,-.3],[.96,-.3],[1.14,-.24],[1.22,-.06]],0,0,1.66,ug,40),e.mesh(new I(1.4,.05,8,48).rotateX(Math.PI/2),0,-.07,1.66,sg).mesh(new I(.98,.035,6,40).rotateX(Math.PI/2),0,-.3,1.66,lg);for(let t=0;t<8;t++)e.at(0,0,1.66,t*45+22.5,e=>{e.box(.1,.09,.62,0,-.38,.6,cg).box(.2,.12,.2,0,-.2,1.24,cg),e.mesh(new g(.055,.055,.36,12).rotateX(Math.PI/2),0,-.15,1.4,lg)});e.cylinder(.16,.2,.16,0,-.45,1.66,lg,18).mesh(new I(.4,.04,8,32).rotateX(Math.PI/2),0,-.5,1.66,fg);for(let t=0;t<3;t++)e.at(0,0,1.66,t*120,e=>e.rod([0,-.5,0],[0,-.5,.4],.028,fg,.028,6))},bg=e=>e.box(.26,.3,.42,0,0,.06,cg).box(.32,.05,.5,0,.3,.08,lg).mesh(new nn(.17,.16,.03),0,.16,.28,1,!0),xg=`
  varying vec3 vSpot; varying vec3 vFrom;
  void main() { vSpot = position; vFrom = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,Sg=`
  uniform float uOpen; uniform float uT; uniform float uDim;
  varying vec3 vSpot; varying vec3 vFrom;
  const float R = ${gg.toFixed(2)}; const float DEEP = 9.0;
  float line(float v, float w) { return smoothstep(w + fwidth(v), w, abs(v)); }
  /** A thin line at every whole number of v. It fades where the lines come too close together to draw. */
  float comb(float v, float w) {
    float f = fwidth(v);
    return smoothstep(w + f, w, abs(fract(v + 0.5) - 0.5)) * (1.0 - smoothstep(0.15, 0.45, f));
  }
  void main() {
    vec3 d = normalize(vSpot - vFrom);
    float a = max(dot(d.xz, d.xz), 1e-5), b = dot(vSpot.xz, d.xz), c = dot(vSpot.xz, vSpot.xz) - R * R;
    float t = (-b + sqrt(max(b * b - a * c, 0.0))) / a;
    vec3 p = vSpot + d * t;
    float low = -p.y;
    vec3 violet = vec3(0.55, 0.2, 1.0), cyan = vec3(0.12, 0.72, 1.0);
    vec3 col;
    if (low > DEEP) {
      p = vSpot + d * (DEEP / max(-d.y, 1e-4));
      float r = length(p.xz);
      float grate = max(comb(p.x * 4.0, 0.06), comb(p.z * 4.0, 0.06));
      col = (1.0 - 0.6 * uDim) * cyan * (0.85 - 0.4 * r / R) * (0.5 + 0.5 * grate) + (1.0 - uDim) * cyan * line(r - R * 0.86, 0.03);
    } else {
      float turn = atan(p.x, p.z);
      // Every light ring shines on the wall above and below it
      float k = low / 2.43 - 0.82;
      float off = (fract(k + 0.5) - 0.5) * 2.43;
      float wide = fwidth(k) * 2.43;
      vec3 tone = mix(violet, cyan, smoothstep(2.0, DEEP, low) * (1.0 - uDim));
      float lamp = 1.0 - 0.25 * step(0.97, fract(uT * 0.13 + floor(k + 0.5) * 0.37));
      float plate = 0.82 + 0.18 * fract(sin(floor(turn * 3.82) * 12.9 + floor(low / 0.75) * 78.2) * 43758.5);
      float seam = max(comb(low / 0.75, 0.012), comb(turn * 3.82, 0.012));
      col = tone * (0.07 + 0.42 * exp(-abs(off) * (2.2 + 1.6 * uDim))) * (1.0 - 0.35 * uDim) * plate * (1.0 - 0.6 * seam) * lamp;
      col += mix(tone, vec3(1.0), 0.55) * smoothstep(0.03 + wide, 0.03, abs(off)) * 1.1 * lamp;
      // The ladder on this side, as it is further down, and thick cables across from it
      if (p.z > 0.0) {
        float bar = max(line(abs(p.x) - 0.27, 0.03), comb(low / 0.3, 0.075) * step(abs(p.x), 0.27));
        col = mix(col, vec3(0.75, 0.55, 0.25) * (0.25 + 0.7 * exp(-abs(off) * 2.2)), bar);
      }
      float wire = max(line(turn - 2.06, 0.05), line(turn - 1.9, 0.032));
      col = mix(col, vec3(0.02, 0.02, 0.03), wire * 0.85);
      col += tone * 0.35 * smoothstep(0.7, 0.0, low);
    }
    gl_FragColor = vec4(col * uOpen, 1.0);
    #include <colorspace_fragment>
  }`;function Cg(e){let t=document.createElement(`canvas`);[t.width,t.height]=[512,208];let n=new fn(t);n.colorSpace=lt,n.anisotropy=8;let r=()=>{let r=t.getContext(`2d`);r.fillStyle=`#e0ddd0`,r.fillRect(0,0,512,208),r.strokeStyle=`#a8392f`,r.lineWidth=12,r.strokeRect(12,12,488,184),r.fillStyle=`#26272c`,r.textAlign=`center`,r.font=`700 56px "Hanken Grotesk Variable", system-ui, sans-serif`,e.forEach((e,t)=>r.fillText(e,256,92+t*64,450)),n.needsUpdate=!0};return r(),document.fonts.load(`700 56px "Hanken Grotesk Variable"`).then(r,()=>null),n}var wg=e=>{e.mesh(new I(.72,.065,10,44).rotateX(Math.PI/2),0,0,0,fg);for(let t=0;t<5;t++)e.at(0,0,0,t*72,e=>e.rod([0,0,0],[0,0,.7],.045,fg));e.cylinder(.13,.13,.14,0,-.05,0,lg,16)};function Tg(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`),r=n.createRadialGradient(64,64,0,64,64,64);return e.forEach(([e,t])=>r.addColorStop(e,`rgba(255,255,255,${t})`)),n.fillStyle=r,n.fillRect(0,0,128,128),new fn(t)}function Eg(e,t){let n=new O,r=n=>{let r=new Tu(vg);return n(r),r.build(e,t)},i=r(yg);i.position.set(0,1.05,-1.66);let a=r(wg);a.position.set(0,.46,1.66),i.add(a);let o=Tg([[0,1],[.3,.55],[.65,.14],[1,0]]),s=(e,t,n,r=n)=>{let i=new h({map:e,color:t,transparent:!0,blending:2,depthWrite:!1,fog:!1,opacity:0});return{material:i,mesh:new v(new at(n,r),i)}},c=s(o,9059839,15);c.mesh.rotation.x=-Math.PI/2,c.mesh.position.y=.24;let l=new v(new I(1.66,.035,8,60).rotateX(Math.PI/2),new h({color:0xb06bff,fog:!1}));l.position.y=1.02;let[u,d,p]=[{value:.3},{value:0},{value:0}],_=new v(new yt(1.33,44).rotateX(-Math.PI/2),new fe({uniforms:{uOpen:u,uT:d,uDim:p},vertexShader:xg,fragmentShader:Sg}));_.position.y=.9299999999999999,_.visible=!1;let y=new M({color:0xb9c0cc,roughness:.25,metalness:.7}),b=new M({color:3817552,roughness:.5,metalness:.5}),x=(e,t)=>new v(new g(e,e,1,12).translate(0,.5,0),t),S=[-1,1].map(e=>{let[t,r]=[x(.075,b),x(.04,y)];return n.add(t,r),{side:e,tube:t,rod:r}}),[C,w,T]=[new m,new m,new m],ee=()=>S.forEach(({side:e,tube:t,rod:n})=>{C.set(e*1.42,.97,-.62),w.set(e*1.3,-.1,1.25).applyEuler(i.rotation).add(i.position),T.copy(w).sub(C);let r=T.length();for(let e of[t,n])e.position.copy(C),e.quaternion.setFromUnitVectors(new m(0,1,0),T.clone().normalize()),e.visible=i.rotation.x<-.05;t.scale.y=Math.min(.95,r*.62),n.scale.y=r});ee();let E=r(bg);E.position.set(2.35,1.92,-1.55);let D=new v(new at(1.16,.44),new M({map:Cg([`Nothing to`,`see here`]),roughness:.8}));D.rotation.y=f.degToRad(24),D.position.set(-1.75,.85,2.55),D.translateZ(.062);let te=[80,135,225,280].map(e=>{let t=s(o,0xffb35c,2.3);return t.mesh.rotation.x=-Math.PI/2,t.mesh.position.set(Math.sin(f.degToRad(e))*1.86,1.05,Math.cos(f.degToRad(e))*1.86),t}),[k,A]=[s(o,5233151,4.2),s(o,0xffc27a,6.5,4.6)];k.mesh.rotation.x=A.mesh.rotation.x=-Math.PI/2,k.mesh.position.set(2.5,.27,2.2),A.mesh.position.set(-.3,.26,3.4);let j=new gt(new rn({map:o,color:0x9a4dff,transparent:!0,blending:2,depthWrite:!1,fog:!1,opacity:0}));j.scale.setScalar(9),j.position.y=1.4;let ne=document.createElement(`canvas`);[ne.width,ne.height]=[96,128];let re=new fn(ne);re.colorSpace=lt;let ie=new v(new at(.7,.9),new h({map:re,fog:!1}));ie.position.set(2.55,1.735,1.25),ie.rotation.set(-.24,f.degToRad(-14),0,`YXZ`),ie.translateZ(.19);let ae=new gt(new rn({map:o,transparent:!0,blending:2,depthWrite:!1,fog:!1,opacity:.35}));ae.scale.setScalar(2.1),ae.position.copy(ie.position);let oe=e=>{let t=ne.getContext(`2d`),n={wait:`#4fd9ff`,wrong:`#ff4b3e`,right:`#54f09a`}[e];t.fillStyle=`#0b0e15`,t.fillRect(0,0,96,128),t.fillStyle=n,t.fillRect(10,8,76,18);for(let e=0;e<12;e++)t.fillRect(12+e%3*26,36+Math.floor(e/3)*22,20,15);re.needsUpdate=!0,ae.material.color.set(n)};oe(`wait`),n.add(...[...te,k,A].map(e=>e.mesh),E,D,i,c.mesh,l,_,j,ie,ae);let se=0;return{group:n,lamp:oe,open(e,t){se=t,a.rotation.y=-e*Math.PI*3,i.rotation.x=-t*1.95,l.visible=t<.02,_.visible=t>.01,u.value=.35+.75*t,ee()},dim:e=>void(p.value=e),move(e,t,n){d.value=e,E.rotation.y=Math.sin(e*.35)*1.3+Math.sin(e*.13)*.8;let r=.5+.5*Math.sin(e*Math.PI*2/5.2),i=Math.max(t,se);te.forEach(e=>e.material.opacity=.55*t),[k.material.opacity,A.material.opacity]=[.3*t,.26*t],c.material.opacity=i*(.16+.24*r+se*.25),j.material.opacity=i*(.1+.3*r)*(1-n*.75)+se*.2,l.material.color.setHex(0xb06bff).multiplyScalar(.45+.75*r)}}}var e_=`#ecd9b4`,t_=`#cdb48a`,n_=`#b2946a`,r_=`#a8482f`,i_=`#5f3a26`,a_=`#d9a441`,o_=`#3a3f46`,s_={bevel:.05,plain:.12,colours:{[e_]:`plaster`,[t_]:`stone`,[n_]:`stone`,[r_]:`tiles`,[i_]:`wood`,[a_]:`metal`,[o_]:`metal`}},c_={y:13.75,out:1.84,r:1.34},l_=18.25;function u_(e,t,n,r,i){let a=t/2;e.box(t+.34,.16,.3,0,r-.16,i,t_);for(let t of[-a-.09,a+.09])e.box(.18,n,.2,t,r,i,t_);for(let t=0;t<7;t++){let o=Math.PI*(t+.5)/7;e.at(Math.cos(o)*(a+.09),r+n+Math.sin(o)*(a+.09),0,0,e=>e.box(.24,.24,.2+(t===3?.08:0),0,-.12,i,t_))}e.window(t,n,0,r,i+.02).window(t*.72,a*.72,0,r+n,i+.02),e.box(.05,n+a*.6,.06,0,r,i+.06,o_).box(t,.05,.06,0,r+n*.55,i+.06,o_)}function d_(){let e=new O,t=new M({color:0xd9a441,metalness:.35,roughness:.4,emissive:0xffa53d,emissiveIntensity:0,side:2}),n=[[0,0],[.24,-.02],[.36,-.14],[.42,-.5],[.5,-.82],[.68,-1.04],[.64,-1.06]].map(([e,t])=>new _(e,t)),r=new v(new dn(n,28),t),i=new v(new pt(.13,12,8),t);return i.position.y=-1.08,e.add(r,i),e.position.y=l_,{bell:e,brass:t}}var f_=()=>new I(c_.r+.07,.11,10,72);function p_(){let e=1024,t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`),r=n.createRadialGradient(512,512,60,512,512,512);r.addColorStop(0,`#fff6dd`),r.addColorStop(.75,`#fbe6b8`),r.addColorStop(1,`#eccb8a`),n.fillStyle=r,n.fillRect(0,0,e,e),n.strokeStyle=n.fillStyle=`#2b211a`;let i=(e,t)=>{n.lineWidth=t,n.beginPath(),n.arc(512,512,e,0,Math.PI*2),n.stroke()};i(486,12),i(436,5),i(286,5);for(let e=0;e<60;e++)n.save(),n.translate(512,512),n.rotate(e*Math.PI/30),n.fillRect(e%5?-3:-9,-482,e%5?6:18,44),n.restore();n.textAlign=`center`,n.textBaseline=`middle`,n.font=`700 116px Georgia, "Times New Roman", serif`,[`XII`,`I`,`II`,`III`,`IIII`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`].forEach((e,t)=>{n.save(),n.translate(512,512),n.rotate(t*Math.PI/6),n.translate(0,-360),n.scale(e.length>3?.72:.9,1),n.fillText(e,0,4),n.restore()}),n.fillStyle=`#c98f35`;for(let e=0;e<16;e++)n.save(),n.translate(512,512),n.rotate(e*Math.PI/8),n.beginPath(),n.moveTo(-16,-70),n.lineTo(0,e%2?-150:-200),n.lineTo(16,-70),n.fill(),n.restore();n.beginPath(),n.arc(512,512,82,0,Math.PI*2),n.fill();let a=new fn(t);return a.colorSpace=lt,a.anisotropy=8,new M({map:a,emissiveMap:a,emissive:0xffffff,emissiveIntensity:0,roughness:.5})}function m_(e,n){let r=new t;return r.moveTo(-n*.35,-e*.22),r.lineTo(-n*.3,e*.55),r.lineTo(-n,e*.72),r.lineTo(0,e),r.lineTo(n,e*.72),r.lineTo(n*.3,e*.55),r.lineTo(n*.35,-e*.22),new pe(r,{depth:.04,bevelEnabled:!1})}var h_=(e={})=>new h({vertexColors:!0,...e}),g_=e=>(e.children.forEach(e=>e.castShadow=e.receiveShadow=!1),e),__=null;function v_(){if(__)return __;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,0.85)`),n.addColorStop(.5,`rgba(255,255,255,0.3)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),__=new fn(e)}var y_={build(e){e.soft(.66,.38,.28,0,0,0,`#8a5430`,.16).of(`fabric`).box(.32,.25,.01,-.15,.06,.143,`#d9b878`);for(let t=0;t<6;t++)e.box(.3,.008,.008,-.15,.09+t*.036,.15,`#a9854a`);e.of(`metal`);for(let t of[.12,.23])e.rod([t,.12,.14],[t,.12,.18],.035,H,.032,18);e.rod([.27,.37,-.07],[.47,.9,-.1],.008,G).of()},alive({part:e,every:t,sound:n}){let r=h_(),i=new L(0xbdb196),a=new L(0xffffff);r.color.copy(i),g_(e([.17,.23,.143],e=>e.box(.2,.07,.01,0,0,0,`#ffe3a0`).box(.16,.005,.004,0,.018,.006,U),r));let o=g_(e([.15,.235,.152],e=>e.box(.007,.06,.006,0,0,0,yl),h_())),s=h_({transparent:!0}),c=[0,1,2].map(t=>{let n=g_(e([0,.5,.1],e=>e.pillow(.075,.055,.02,0,0,0,t%2?`#fff4d6`:H,0,.9).box(.011,.16,.012,.03,0,0,t%2?`#fff4d6`:H).box(.055,.018,.012,.055,.145,0,t%2?`#fff4d6`:H),s));return n.scale.setScalar(.001),n});return t(e=>{r.color.copy(n.playing?a:i),o.position.x=.15+(n.playing?.004*Math.sin(e*5):0),c.forEach((t,r)=>{let i=(e*.28+r/3)%1;t.position.set(-.15+r*.16+.08*Math.sin(e*1.5+r*2),.42+i*.75,.12),t.rotation.z=.25*Math.sin(e*1.9+r),t.scale.setScalar(n.playing?Math.max(.001,Math.sin(i*Math.PI)*1.15):.001)})}),{press:()=>n.play(!n.playing),say:()=>n.playing?`Turn it off`:`Turn it on`}}},b_=`#d58a42`,x_=`#a95f28`,S_=`#f3dfbd`,C_={build(e){e.of(`fabric`).pillow(.13,.075,.2,.1,.045,.22,S_,0,.8).pillow(.13,.075,.2,.25,.045,.2,S_,0,.8).of()},alive({part:e,every:t,sound:n}){let r=e([0,0,0],e=>{e.of(`fabric`).pillow(.68,.36,.46,-.02,.17,0,b_,0,.82).pillow(.36,.33,.4,-.22,.17,.07,b_,0,.88).pillow(.3,.12,.13,-.12,.06,.27,b_,0,.85);for(let[t,n]of[[-.27,.165],[-.15,.18],[-.03,.18],[.09,.17]])e.tube(Array.from({length:7},(e,r)=>{let i=.45+r*.37;return[t+.02*Math.sin(r),.17+Math.sin(i)*n*1.02,Math.cos(i)*n*1.27]}),.016,x_,16);e.of()}),i=e([-.33,.07,-.05],e=>e.of(`fabric`).tube([[0,0,0],[-.1,-.01,.12],[-.06,-.015,.29],[.1,-.02,.38],[.26,-.02,.4]],.043,b_,26).globe(.046,.26,-.02,.4,S_).of()),a=e([.2,.16,.14],e=>{e.of(`fabric`).pillow(.3,.25,.25,0,0,0,b_,0,.95).pillow(.16,.1,.08,0,-.045,.105,S_,0,.95).pillow(.036,.024,.02,0,-.012,.146,`#c9606a`,0,.9);for(let t of[-1,1]){e.rod([t*.09,.08,-.01],[t*.115,.19,-.015],.055,b_,.006,12).rod([t*.09,.085,.014],[t*.112,.168,.006],.034,`#e8a99a`,.004,10);for(let n of[-.045,-.06])e.rod([t*.05,n,.13],[t*.2,n*1.4+.02,.1],.0025,W,.001,5)}for(let t of[-.035,0,.035])e.tube([[t,.07,.108],[t*1.1,.115,.06],[t*1.1,.126,0]],.009,x_,8);e.of()}),o=t=>{let n=g_(e([0,0,0],e=>{for(let n of[-1,1])t?e.pillow(.058,.052,.02,n*.066,.022,.118,`#9fc25a`,0,.95).pillow(.017,.044,.02,n*.066,.022,.125,U,0,.95):e.tube([[n*.04,.02,.123],[n*.066,.008,.124],[n*.092,.022,.112]],.006,`#4a2c16`,8)},h_()));return a.add(n),n},[s,c]=[o(!1),o(!0)];c.visible=!1;let l=e=>{a.position.y=.16+.13*e,a.rotation.set(.24-.3*e,.2-.25*e,-.2*(1-e)),s.visible=e<.5,c.visible=e>=.5};l(0);let u=0;return t(e=>{let t=Math.sin(e*1.5);r.scale.set(1+.006*t,1+.028*t,1+.012*t),i.rotation.y=u?.14*Math.sin(e*3.2):.03*Math.sin(e*.5)}),{press(){return n.purr(),e=>{let t=f.smoothstep(e,.1,.8)*(1-f.smoothstep(e,5.2,6.6));return u=t,l(t),e>2.3&&e<2.6&&([s.visible,c.visible]=[!0,!1]),a.rotation.y+=t*.3*Math.sin(e*1.3),e<6.7}},say:()=>`Stroke it again`}}},w_=1.8,T_={z:-1.68,w:1.09,h:2.15};function E_(e,t,n,r,i){e.window(1.2,1.2,t-i*.01,n,r,`side`).of(`paint`);for(let a of[-.64,.64])e.box(.16,1.4,.1,t+i*.03,n-.08,r+a,z);e.box(.16,.1,1.38,t+i*.03,n+1.2,r,z).box(.24,.08,1.5,t+i*.06,n-.1,r,z).box(.05,1.2,.05,t+i*.06,n,r,z).box(.05,.05,1.2,t+i*.06,n+.72,r,z).of()}function e1(e,t,n){e.window(1.1,1.32,t,n,.05).of(`paint`);for(let r of[-1,1]){e.box(.09,1.5,.14,t+r*.58,n-.08,.12,z);let i=t+r*.86;e.box(.06,1.46,.06,i-.19,n-.05,.13,_l).box(.06,1.46,.06,i+.19,n-.05,.13,_l);for(let t of[0,.7,1.39])e.box(.36,.07,.05,i,n-.05+t,.13,_l);for(let t=0;t<18;t++)t!==8&&t!==9&&e.tilted(.33,.012,.055,i,n+.05+t*.073,.125,.7,`#3a918d`)}e.box(1.25,.1,.14,t,n+1.31,.12,z).box(1.4,.08,.28,t,n-.12,.17,z).box(.05,1.32,.05,t,n,.13,z).box(1.1,.045,.05,t,n+.86,.13,z).of()}var t1=[{at:[-5.4,0,w_],build(e){e.box(5.4,6,.16,2.6,.35,0,z).box(5.1,2.8,.04,2.6,3.4,-.1,`#4a6a86`).box(5.1,2.8,.04,2.6,.4,-.1,`#8dbcb0`).box(5.42,.55,.18,2.6,.35,.01,_l).box(5.44,.16,.2,2.6,3.25,.01,pl);for(let t of[1.3,3.9])for(let n of[1.25,4.35])e1(e,t,n);for(let t of[1.3,3.9])for(let n of[1.25,4.35])e.box(1.35,1.55,.04,t,n-.1,-.13,z).box(1.15,1.35,.04,t,n,-.15,`#a9c4d4`).box(.06,1.35,.04,t,n,-.17,z);for(let t of[1.3,3.9]){e.box(1.4,.24,.3,t,3.93,.32,B);for(let n=0;n<5;n++)e.bush(.18,t-.52+n*.26,4.24+n%2*.05,.34,n%2?hl:ml,48,n%2?bl:`#f0e3c4`);for(let n=0;n<4;n++)e.of(`leaf`).fronds(3,.42,.06,t-.45+n*.3,4.12,.44,ml,.35).of()}}},{at:[5.4,0,w_],build(e){for(let[t,n]of[[1.48,-4.66],[2.68,-1.34]])e.box(t,2.9,.16,n,.35,0,dl).box(t+.01,.55,.18,n,.35,.01,_l).box(t-.1,2.8,.04,n,.4,-.1,`#e9c98b`);e.box(1.24,.65,.16,-3.3,2.6,0,dl).box(1.44,.12,.24,-3.3,2.56,0,z).box(.1,2.25,.24,-3.95,.35,0,z).box(.1,2.25,.24,-2.65,.35,0,z),e.box(5.6,.3,1.9,-2.7,0,1,gl).box(1.6,.15,.5,-3.3,0,2.15,gl).tilted(6,.14,2.3,-2.7,2.85,1.05,.24,fl);for(let t of[-5.2,-2,-.2])e.of(`stone`).box(.32,.22,.32,t,.3,1.75,gl).of(`wood`).turned([[.12,0],[.12,.12],[.085,.2],[.105,.6],[.085,1.5],[.12,1.62],[.12,1.9],[.15,2]],t,.52,1.75,B,16).of();e.box(5.4,.13,.13,-2.7,2.5,1.75,B);for(let t=0;t<9;t++)e.tilted(.07,.09,2.2,-5.2+t*.63,2.74,1.05,.24,V);e.of(`metal`).rod([-5.7,2.6,2.22],[.3,2.6,2.22],.06,`#8d969b`).of(),e1(e,-1.1,1.25),tu(e,-.95,.3,.75,yl,-14),e.of(`wood`).cylinder(.26,.26,.04,-1.72,.86,.8,B,24).rod([-1.72,.3,.8],[-1.72,.86,.8],.03,V,.03).cylinder(.12,.17,.05,-1.72,.3,.8,V,18).of(),ou(e,-1.72,.9,.82,W,_l),e.of(`metal`).box(.1,.16,.04,-2.36,2.05,.1,U).tube([[-2.36,2.13,.12],[-2.36,2.26,.2],[-2.36,2.2,.28]],.014,U).turned([[.03,.12],[.12,.02],[.11,.02],[.03,.1]],-2.36,2.09,.28,U,18).of(),e.window(.1,.12,-2.36,1.99,.28),e.of(`fabric`).box(1.05,.03,.55,-3.3,.3,.55,`#8a6a45`).box(.92,.035,.42,-3.3,.3,.55,`#a8855a`).of(`stone`).turned([[0,0],[.12,0],[.14,.45],[.12,.45],[.1,.03]],-2.35,.3,.32,`#3f86a0`,20).of(`fabric`).rod([-2.37,.34,.32],[-2.31,1.05,.26],.045,yl,.02).of(`wood`).tube([[-2.31,1.03,.26],[-2.3,1.16,.25],[-2.24,1.2,.25],[-2.21,1.13,.25]],.014,V).of(),Tl(e,-4.65,.3,.8,.8,H),El(e,-.35,.3,.55,.6,12),e.of(`wood`).tube([[-5.45,0,1.95],[-5.3,.9,1.88],[-5.42,1.7,1.92],[-5.2,2.6,1.95],[-4.7,2.85,1.7]],.045,V).of();for(let[t,n,r,i]of[[-5.35,2.55,1.95,.42],[-4.9,2.82,1.8,.38],[-5.42,1.95,1.92,.32],[-4.4,2.88,1.62,.3],[-5.3,3.02,1.4,.36],[-5.5,1.4,1.92,.22],[-3.95,2.92,1.5,.2]])e.bush(i,t,n,r,ml,170,bl,.9)}},{at:[-3.9,.35,.03],swing:104,door:{on:1},build(e){e.of(`paint`).box(1.2,2.2,.07,.6,0,0,_l);for(let t of[.34,.86])for(let[n,r]of[[.16,.62],[.96,.72],[1.8,.28]])e.box(.38,r,.11,t,n,0,`#276a68`).box(.29,r-.1,.135,t,n+.05,0,`#348a86`);e.of(`metal`).rod([1.09,1.04,-.12],[1.09,1.04,.12],.025,H).globe(.055,1.09,1.04,.13,H).globe(.055,1.09,1.04,-.13,H).box(.1,.24,.085,1.09,.92,0,H).box(.26,.06,.09,.6,.85,0,H).tube([[.54,1.5,.06],[.55,1.4,.075],[.6,1.37,.08],[.65,1.4,.075],[.66,1.5,.06]],.014,H).of()}},{at:[0,0,0],build(e){for(let[t,n]of[[7.2,-2.7],[3,4.8]])e.box(t,.85,.24,n,0,6.15,z).box(t,.2,.3,n,0,6.15,gl).of(`tiles`).tilted(t,.05,.26,n,.9,6.26,.45,fl).tilted(t,.05,.26,n,.9,6.04,-.45,fl).of();for(let t of[-6.15,6.15])e.box(.24,.85,12.3,t,0,0,z).box(.3,.2,12.3,t,0,0,gl).of(`stone`).box(.4,.09,12.3,t,.85,0,`#b5532f`).of();for(let t of[1.05,3.15])e.box(.45,1.35,.45,t,0,6.15,z).box(.52,.22,.52,t,0,6.15,gl).box(.58,.09,.58,t,1.35,6.15,z).of(`stone`).globe(.17,t,1.58,6.15,`#b5532f`).of();for(let[t,n]of[[1.27,82],[2.93,98]])e.at(t,.12,6.1,n,e=>{e.of(`metal`).box(.8,.035,.035,.4,.08,0,U).box(.8,.035,.035,.4,.78,0,U);for(let t=0;t<8;t++)e.rod([.02+t*.109,0,0],[.02+t*.109,.88+Math.sin(t/7*Math.PI)*.16,0],.012,U).globe(.024,.02+t*.109,.9+Math.sin(t/7*Math.PI)*.16,0,H);e.of()});e.of(`gloss`).cylinder(.27,.29,.14,4.1,.08,5.4,U,26).cylinder(.235,.235,.95,4.1,.22,5.4,yl,28).turned([[.235,0],[.29,.02],[.29,.07],[.24,.12],[.13,.2],[0,.23]],4.1,1.17,5.4,yl,28).cylinder(.25,.25,.03,4.1,.3,5.4,`#a52e22`,28).box(.24,.03,.03,4.1,1.03,5.63,U).box(.16,.12,.012,4.1,.8,5.636,W).box(.11,.012,.004,4.1,.87,5.644,U).box(.08,.012,.004,4.1,.84,5.644,U).of(),e.of(`wood`).tube([[-4.75,0,4.7],[-4.6,.7,4.6],[-4.66,1.5,4.55],[-4.55,2.5,4.6]],.2,V,14).tube([[-4.62,1.4,4.56],[-4.2,2,4.8],[-3.85,2.6,4.9]],.1,V).tube([[-4.64,1.5,4.56],[-4.95,2.3,4.35],[-5.1,3.2,4.2]],.1,V);for(let[t,n]of[[-5.15,4.85],[-4.4,5.05],[-4.55,4.25]])e.tube([[-4.7,.35,4.65],[(t-4.7)/2,.16,(n+4.65)/2],[t,.08,n]],.07,V);e.of();for(let[t,n,r,i,a]of[[-4.6,3.05,4.6,1.1,ml],[-3.75,2.75,4.95,.78,hl],[-5.2,3.55,4.2,.78,hl],[-5.35,2.7,4.8,.62,ml],[-4.3,3.75,4.5,.7,ml]])e.bush(i,t,n,r,a,300,void 0,.88);for(let[t,n,r]of[[-3.55,2.3,5.55],[-4.7,2.5,5.55],[-5.35,3.1,5],[-4.05,3.35,5.45],[-3.15,2.9,5.35],[-4.95,3.5,5],[-4.3,2.85,5.6]])e.of(`leaf`).globe(.12,t,n,r,`#e59a2e`).of();e.of(`stone`).box(6.4,.08,.6,-2.9,.1,5.62,`#5a4030`).of();for(let t=0;t<14;t++)e.bush(.24+t%3*.05,-5.8+t*.45,.36,5.6+t%2*.1,t%2?ml:hl,70,[bl,`#f0e3c4`,H,void 0][t%4],.9)}}],n1=[{rooms:[`living-room`,`kitchen`],names:[`To the kitchen`,`To the living room`],gap:{at:[-.07,1.4,T_.z],size:[.7,2.1,T_.w]},path:[[1.5,1.85,-1.3,75,-65],[-.07,1.85,T_.z,90,-90],[-1.4,1.85,-1.75,80,-80]]},{rooms:[`kitchen`,`my-room`],names:[`Upstairs to my room`,`Down to the kitchen`],gap:{at:[-4.87,1.5,-.9],size:[.85,2,2.8]},back:{at:[-4.87,3.8,.45],size:[.95,1.1,1.9]},path:[[-3.45,1.85,-1.9,55,-125],[-4.08,1.85,-2.6,70,-110],[-4.76,1.88,-2.85,140,-50],[-4.87,2.02,-2.2,180,0],[-4.87,2.35,-1.6,180,0],[-4.87,3.1,-.4,180,0],[-4.87,4.35,.85,195,0],[-4.45,4.86,1.3,260,25],[-3.5,4.86,1.1,320,45]]},{rooms:[`my-room`,`terrace`],names:[`To the terrace`,`To my room`],gap:{at:[-.07,4.5,T_.z],size:[.7,2.1,T_.w]},path:[[-1.6,4.86,-1.6,-75,75],[-.07,4.9,T_.z,-90,90],[1.1,4.96,-1.6,-70,80]]}],r1=.64,i1=4.5;function a1(e,t,n,r,i){let a=i===`left`?-1:1;e.of(`plaster`).box(8,i1,.1,0,0,-4,t).box(.1,i1,8,-3.98*a,0,0,n),e.box(.1,i1,1.85,3.98*a,0,-3.075,n).box(.1,i1,4.45,3.98*a,0,1.775,n).box(.1,1.1400000000000001,1.7,3.98*a,3.36,-1.3,n),e.of(`paint`).box(7.9,.24,.05,0,0,-3.93,r).box(7.9,.04,.08,0,.22,-3.92,r).box(.05,.24,7.9,-3.91*a,0,0,r).box(.05,.24,1.75,3.91*a,0,-3.025,r).box(.05,.24,4.35,3.91*a,0,1.725,r),e.box(7.9,.1,.1,0,4.4,-3.92,r).box(7.9,.05,.16,0,4.45,-3.9,r).box(.1,.1,7.9,-3.9*a,4.4,0,r),e.of(`gloss`).box(.03,.22,.16,3.92*a,2,-.12,`#fbf8ef`).box(.03,.09,.06,3.9*a,2.07,-.12,`#e6dfce`).box(.2,.14,.03,.2*a,.42,-3.93,`#fbf8ef`).of()}function o1(e){let[t,n,r]=[.427,.511,-2.05],i=t/n,a=e=>t+(e-r+.3)*i,[o,s,c]=[-2.42,3.4,4.68],l=e=>r-.3+(e-t)/i;for(let i=0;i<11;i++){let[a,o]=[(i+1)*t,r+i*n];e.of(`wood`).box(1.2,.07,.62,-3.31,a-.07,o,B).of(`paint`).box(1.2,.37,.04,-3.31,a-t,o-.23,W),e.of(`fabric`).box(.72,.014,.6,-3.31,a,o,`#e9d7b0`).box(.6,.018,.61,-3.31,a,o,_l).box(.72,.36,.014,-3.31,a-t,o-.257,`#e9d7b0`).box(.6,.36,.018,-3.31,a-t,o-.26,_l).of()}let[u,d]=[.1,-.56],f=[[o,0],[o,a(o)+u],[l(c-u),c],[s,c],[s,a(s)+d],[l(-d),0]];e.of(`paint`).board(f,.08,-3.94,W).board(f,.09,-2.68,W),e.board([[l(-d),0],[s,a(s)+d],[s,0]],.05,-2.7,`#d9e6dc`),e.box(.05,.16,s-l(-d)-.35,-2.66,.06,(s+l(-d)+.35)/2,W),e.box(1.3,4.5,.05,-3.31,0,s,`#d9e6dc`).box(1.3,.16,.05,-3.31,.06,s+.03,W),e.box(.05,2.16,1.16,-2.665,.06,1.95,W).box(.05,2.04,.98,-2.64,.08,1.95,`#8dbcb0`);for(let[t,n]of[[.24,.78],[1.16,.8]])e.box(.03,n,.72,-2.615,t,1.95,`#7fafa3`).box(.03,n-.1,.62,-2.608,t+.05,1.95,`#9ac7bb`);e.of(`metal`).globe(.045,-2.57,1.08,1.55,H).of(`wood`);let p=(t,n,r,o,s)=>e.tilted(o,s,Math.hypot(n-t,(n-t)*i),-2.68,a((t+n)/2)+r,(t+n)/2,-Math.atan(i),B),m=1.52;p(o,l(c-u),u+.02,.15,.05),p(o,m,1.08,.11,.09);for(let t=1;t<16;t++){let n=o+(m-o)*t/16;e.of(`paint`).rod([-2.68,a(n)+u,n],[-2.68,a(n)+1.06,n],.026,W).globe(.042,-2.68,a(n)+.58,n,W)}e.of(`wood`).box(.18,1.62,.18,-2.68,0,o-.04,B).box(.24,.06,.24,-2.68,1.62,o-.04,V).box(.22,.2,.22,-2.68,0,o-.04,V).globe(.11,-2.68,1.78,o-.04,B),e.box(.15,1.25,.15,-2.68,a(m)+u-.1,1.57,B).of()}var s1=(e,t,n=!1)=>{e.of(`wood`);for(let r=0;r<24;r++){let i=-3.83+r*.333,a=n&&i>.66&&i<3.32?-2.55:-4,o=r;for(;a<4;){let n=Math.min(4-a,o===r?.9+r*5%7*.3:2.6);e.box(n-.012,.06,.322,a+n/2,0,i,t[(o*7+r)%t.length]),a+=n,o++}}e.of()},c1=(e,t,n,r)=>Array.from({length:n},(i,a)=>{let o=a/(n-1),s=n=>e[n]+(t[n]-e[n])*o;return[s(0),s(1)-4*o*(1-o)*r,s(2)]}),l1=e=>[e,4.12,-3.8],u1=[c1(l1(-3.6),l1(-1.2),7,.24),c1(l1(-1.2),l1(1.2),7,.24),c1(l1(1.2),l1(3.6),7,.24)],[d1,f1,p1]=[[-4.18,4.1,-5.85],[4.02,4.3,-6.02],[4.02,4.3,3.7]],m1=[c1(d1,f1,15,.42),c1(f1,p1,17,.5)],h1=(e,t,n)=>{for(let r of t){e.of().tube(r,.013*n,U,60);for(let[t,i,a]of r.slice(1,-1))e.of(`metal`).cylinder(.022*n,.026*n,.07*n,t,i-.075*n,a,U,12)}e.of()},g1=(e,t,n)=>{let r=[[0,0],[.03,.008],[.052,.035],[.056,.065],[.044,.1],[.024,.13],[.022,.145]].map(([e,t])=>[e*n,t*n]);for(let i of t)for(let[t,a,o]of i.slice(1,-1))e.turned(r,t,a-.215*n,o,`#ffffff`,16)},_1=.075,v1=[{name:`wall-1`,x:-.25,y:0,w:1.12,h:1.4933,wood:B,colours:[`#9ccbd6`,`#5f8f7a`,`#f7e2a0`]},{name:`wall-2`,x:-1.49,y:.8667,w:.8356,h:.6267,wood:H,colours:[`#e6d3a8`,`#4f8f8b`,`#e08a4f`]},{name:`wall-3`,x:-1.49,y:0,w:.8356,h:.6267,wood:B,colours:[`#f0c79a`,`#8a4a3a`,`#cf5c48`]},{name:`wall-4`,x:.8883,y:.8667,w:.6267,h:.6267,wood:H,colours:[`#cfe0dc`,`#3c5d8a`,`#e6dcc5`]},{name:`wall-5`,x:1.255,y:0,w:1.36,h:.6267,wood:B,colours:[`#f3b98a`,`#2f6f7d`,`#fff0c4`]},{name:`wall-6`,x:1.6883,y:.8667,w:.4933,h:.6267,wood:V,colours:[`#e8dcc0`,`#5c7f4c`,`#d98b4a`]}],y1=e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e),b1={wall:`#ffffff`,finish:Cl,ways:n1,entry:{gate:{at:[4.2,3.4,17],look:[1.6,2.4,1.8]},in:{at:[2.1,1.85,1.5],look:[2.3,1.55,-3.5]},out:[[2.4,1.85,-.5,100],[2.1,1.85,.7,178],[2.1,1.85,2.4,180],[2.4,1.95,5.4,190],[3.8,2.8,9,290]],front:1.45,door:[2.1,2.5,2],view:{target:[0,4.1,0],size:[15.5,11.5],from:[.24,.24,1]}},yard:{letterbox:{at:[4.1,.75,5.4],size:[.75,1.45,.75],alive({part:e,sound:t}){let n=e([0,0,0],e=>e.box(.21,.14,.008,0,-.07,0,W).tilted(.004,.12,.004,0,0,.006,0,`#cbb98c`).box(.036,.036,.004,0,-.018,.006,yl));return n.visible=!1,{press(){return t.post(),e=>{let t=y1(e/1.1),r=y1((e-1.25)/.45);return n.visible=e<1.7,n.position.set(.5*(1-t),.295+.55*(1-t)+.04*Math.sin(t*Math.PI*2),.27+.75*(1-t)-.24*r),n.rotation.set(-1.45*t,.5*(1-t),-.35*(1-t)),e<1.7}}}}}},rooms:[{id:`my-room`,at:[-2.76,3.36,-.85],scale:r1,sun:[{at:[-2.6,2.12,-3.82],size:[1.65,1.5],reach:[1.9,-2.1,3.6]}],shell(e){a1(e,`#35506b`,`#4a6a86`,W,`right`),s1(e,[`#b98553`,`#ad7a4a`,`#c08d5c`],!0);for(let t=0;t<9;t++)e.rod([-2.48,0,.62+t*.32],[-2.48,1.12,.62+t*.32],.028,W);for(let t=1;t<5;t++)e.rod([-2.48-t*.3,0,.62],[-2.48-t*.3,1.12,.62],.028,W);for(let t of[.62,3.24])e.box(.14,1.24,.14,-2.48,0,t,B).globe(.09,-2.48,1.3,t,B);e.box(.13,.08,2.7,-2.48,1.12,1.93,B).box(1.42,.08,.13,-3.2,1.12,.62,B),e.of(`plaster`).box(3.1,2.9,.04,-2.35,.26,-3.93,`#e08a4f`).of();for(let t of[-3.72,-1.48])e.box(.12,.34,4,t,.3,-1.75,B).box(.15,.36,.15,t,0,.2,B).box(.15,1.85,.13,t,0,-3.78,B);e.box(2.3,.34,.12,-2.6,.3,.22,B).box(2.36,.12,.17,-2.6,1.8,-3.78,B).box(2.2,.1,.09,-2.6,.95,-3.78,B);for(let t=0;t<9;t++)e.box(.09,.78,.05,-3.48+t*.22,1.03,-3.78,B);e.of(`fabric`).soft(2.16,.46,3.9,-2.6,.52,-1.75,W,.3),e.draped(2.2,2.55,.42,-2.6,.99,-1.08,_l,.055,!1).soft(2.34,.13,.5,-2.6,.99,-2.25,`#f0d9a6`,.5),e.draped(2.3,.7,.36,-2.6,1.07,-.35,`#8fc0b8`,.02).draped(2.32,.1,.05,-2.6,1.1,-.35,`#f0d9a6`,.01);for(let[t,n]of[[-3.12,.42],[-2.08,.36]])e.pillow(.96,.62,.3,t,1.24,-3.3,`#fbf6ea`,-n-.55);e.pillow(.62,.5,.24,-2.56,1.22,-2.92,`#e08a4f`,-.85).of();for(let t of[-1.24,-.66])for(let n of[-3.76,-3.24])e.rod([t,0,n],[t,.4,n],.03,V,.045);e.box(.76,.52,.72,-.95,.36,-3.5,B).box(.64,.19,.03,-.95,.63,-3.13,`#a86d3f`).box(.64,.19,.03,-.95,.4,-3.13,`#a86d3f`).globe(.032,-.95,.73,-3.1,H).globe(.032,-.95,.5,-3.1,H),e.of(`gloss`).at(-1.08,.88,-3.42,14,e=>e.cylinder(.13,.13,.1,0,0,0,yl,6).at(0,.17,0,0,e=>e.rod([0,0,-.05],[0,0,.05],.15,yl,.15,24).rod([0,0,.045],[0,0,.06],.125,W,.125,24).box(.015,.09,.01,0,0,.062,U).box(.06,.015,.01,.03,0,.062,U).globe(.05,-.1,.15,0,G).globe(.05,.1,.15,0,G))),e.turned([[0,0],[.055,0],[.07,.2],[.062,.2],[.05,.02]],-.72,.88,-3.32,`#bfdbe2`).of(),e.of(`fabric`);for(let[t,n,r]of[[1.75,.02,`#e9d7b0`],[1.42,.026,`#c9633f`],[1.36,.028,`#d8724c`],[.98,.034,`#e9d7b0`],[.54,.04,_l],[.3,.044,`#3f938f`]])e.cylinder(t,t,n,.7,.06,.6,r,48);for(let t=0;t<72;t++)e.box(.022,.012,.13,.7+Math.cos(t*.08727)*1.79,.06,.6+Math.sin(t*.08727)*1.79,`#d9c69c`);for(let[t,n,r]of[[-1.12,-.35,8],[-.84,-.22,-14]])e.at(t,.06,n,r,e=>e.pillow(.21,.05,.5,0,.03,0,`#8d2f26`).sling([[.02,.05],[.08,.15],[.2,.16],[.25,.05]],.2,0,yl));e.at(2.62,.05,.05,0,e=>e.turned([[0,0],[.42,0],[.62,.1],[.68,.3],[.6,.52],[.44,.74],[.3,.94],[.17,1.06],[.07,1.1],[0,1.1]],0,0,0,`#d99a2b`,30).pillow(.86,.2,.7,0,.62,.3,`#e0a437`,.75,.9).tube([[-.05,1.08,0],[-.05,1.2,0],[.05,1.2,0],[.05,1.08,0]],.018,`#b87f1f`)).of(),e.of(`fabric`).at(-1.08,.06,.78,8,e=>{e.soft(.72,.92,.36,0,0,0,`#3c5d8a`,.42).soft(.54,.42,.2,0,.08,.2,`#34517a`,.45).pillow(.66,.16,.34,0,.84,.03,`#2d476b`).tube([[-.1,.9,-.05],[-.07,1.04,-.04],[.07,1.04,-.04],[.1,.9,-.05]],.022,U);for(let t of[-.2,.2])e.box(.05,.4,.03,t,.5,.19,U);e.of(`metal`).box(.36,.02,.02,0,.42,.3,H).box(.03,.07,.02,.15,.36,.305,H).of(`fabric`)}).of(),su(e,-1.75,.33,1.7),e.at(.72,.06,-1.82,24,e=>{for(let t=0;t<5;t++){let[n,r]=[Math.sin(t*1.2566)*.48,Math.cos(t*1.2566)*.48];e.of(`metal`).rod([0,.16,0],[n,.1,r],.045,`#3a4048`,.028).of(`gloss`).globe(.055,n,.055,r,U)}e.of(`metal`).rod([0,.12,0],[0,.66,0],.045,G).of(`fabric`).pillow(.92,.2,.88,0,.74,0,`#30363f`,0,.55).pillow(.86,.98,.17,0,1.42,.42,`#30363f`,.14,.55).pillow(.56,.32,.14,0,1.18,.35,yl,.12),e.of(`gloss`).tube([[0,.68,.2],[0,.72,.46],[0,1.05,.5]],.035,U);for(let t of[-.5,.5])e.tube([[t*.8,.7,.05],[t,.78,.05],[t,1.02,.05],[t,1.06,-.2]],.026,U).soft(.1,.05,.42,t,1.05,-.06,U);e.of()}),h1(e,u1,.85),e.at(3.72,.06,-2.28,-76,e=>{e.of(`wood`).at(0,.02,0,0,e=>e.pillow(.72,.68,.2,0,.36,0,`#c98440`,-.13,.85).pillow(.54,.52,.19,0,.82,-.06,`#c98440`,-.13,.9).rod([0,.62,.075],[0,.625,.085],.11,U,.11,20).tilted(.09,1.15,.05,0,1.45,-.11,-.13,V).tilted(.15,.26,.05,0,2.12,-.2,-.13,V).tilted(.24,.05,.03,0,.3,.115,-.13,V)),e.of()})},lights(e){g1(e,u1,.85),e.box(2.9,.025,.03,2.1,1.22,-2.54,`#ffffff`)},things:{window:{at:[-2.6,2,-3.9],changesTime:!0,build(e){e.window(1.65,1.5,0,.12,0);for(let t of[-.9,.9])e.box(.13,1.72,.14,t,0,.03,W);e.box(1.93,.13,.14,0,1.62,.03,W).box(1.93,.12,.14,0,0,.03,W).box(.07,1.5,.08,0,.12,.05,W).box(1.7,.05,.07,0,.85,.05,W).box(2.15,.07,.34,0,-.06,.13,W),e.of(`metal`).rod([-1.45,1.98,.2],[1.45,1.98,.2],.03,H).globe(.06,-1.47,1.98,.2,H).globe(.06,1.47,1.98,.2,H);for(let t of[-1,1])for(let n=0;n<6;n++)e.rod([t*(.85+n*.1),1.98,.18],[t*(.85+n*.1),1.98,.22],.045,H);e.of(),Tl(e,.6,.02,.18,.3)},alive({part:e,every:t}){for(let n of[-1,1]){let r=e([n*1.1,1.95,.2],e=>e.of(`fabric`).hanging(.62,2.12,0,0,0,`#e3ad38`,5,.06).soft(.6,.09,.2,n*.02,-1.29,0,`#c98f22`).of());t(e=>{let t=.5+.5*Math.sin(e*.23);r.rotation.x=-(.02+.055*t*(.5+.5*Math.sin(e*1.1+n))),r.rotation.z=.012*Math.sin(e*.8+n*2)})}}},poster:{at:[-.05,2.15,-3.9],pictures:{poster:{at:[0,.8,.04],size:[1.2,1.2]}},build(e,t){if(t(`poster`))return void au(e,1.36,1.36,0,.12,.02,U,.05);e.box(1.13,1.58,.02,0,.06,.02,`#12172a`),e.of(`wood`).box(1.25,.06,.07,0,0,.02,U).box(1.25,.06,.07,0,1.64,.02,U).box(.06,1.68,.07,-.6,.01,.02,U).box(.06,1.68,.07,.6,.01,.02,U).of();let n=(t,n,r)=>e.rod([0,.94,n],[0,.94,n+.004],t,r,t,40);n(.33,.032,`#8a4a22`),n(.29,.036,`#e39a3c`),n(.255,.04,`#f6d58c`),n(.225,.044,`#07090f`);for(let[t,n,r,i]of[[.98,.022,.905,`#8a4a22`],[.92,.03,.92,`#e39a3c`],[.8,.018,.93,`#fbe6b0`]])e.pillow(t,n,.006,0,r,.052,i,0,.9);for(let t=0;t<34;t++){let[t,n]=[(e.random()-.5)*1.05,.12+e.random()*1.46];Math.hypot(t,n-.94)>.4&&e.globe(.005+e.random()*.007,t,n,.032,W)}e.box(.6,.045,.006,0,.24,.032,W).box(.36,.02,.006,0,.17,.032,`#e39a3c`)}},computer:{at:[2.1,.06,-3.2],build(e){e.box(3.35,.09,1.42,0,1.23,0,B);for(let t of[-.6,.6])e.rod([-1.55,0,t],[-1.5,1.23,t*.95],.04,V,.06);e.box(.72,1.1,1.24,1.25,.1,0,B).box(.8,.1,1.2,1.25,0,0,V);for(let[t,n]of[[-.55,1.5],[.95,1.05]])e.of(`gloss`).box(n,.93,.045,t,1.56,-.235,U).soft(n*.6,.5,.09,t,1.72,-.28,U).of(`metal`).rod([t,1.33,-.34],[t,1.8,-.31],.035,G).soft(.5,.025,.3,t,1.32,-.3,G,.5).of(),e.window(n-.08,.82,t,1.61,-.27);e.of(`fabric`).box(1.75,.012,.52,-.38,1.32,.36,`#3a424e`).of(`gloss`).box(1.08,.035,.34,-.55,1.33,.35,`#e8e2d3`);for(let t=0;t<4;t++)for(let n=0;n<13;n++)e.box(.064,.022,.06,-1.02+n*.078,1.363,.235+t*.072,n===12&&t===2?`#e08a4f`:n===0&&t===0?_l:`#fbf8ef`);e.box(.42,.022,.05,-.58,1.363,.508,`#fbf8ef`).pillow(.13,.08,.21,.27,1.36,.37,`#fbf8ef`,0,.8).box(.012,.02,.05,.27,1.392,.32,U),e.tube([[1.03,1.42,.42],[1.02,1.42,.2],[1.18,1.42,.06],[1.36,1.42,.18],[1.36,1.42,.42]],.022,U).pillow(.09,.2,.2,1.04,1.42,.46,yl,0,.8).pillow(.09,.2,.2,1.35,1.42,.46,yl,0,.8).of(),ou(e,.62,1.32,.38,_l,null),e.at(-1.36,1.32,.34,12,e=>e.of(`fabric`).box(.34,.03,.46,0,0,0,`#8a3a2f`).of(`paint`).box(.31,.012,.43,0,.03,0,W).rod([-.08,.055,.14],[.1,.055,-.12],.012,vl)),e.of(`metal`).cylinder(.13,.15,.035,-1.4,1.32,-.42,`#e0a437`,20).rod([-1.4,1.34,-.42],[-1.55,1.85,-.42],.018,`#e0a437`).rod([-1.55,1.85,-.42],[-1.22,2.18,-.3],.018,`#e0a437`).at(-1.14,2.06,-.26,0,e=>e.turned([[.04,.16],[.06,.14],[.15,0],[.14,0],[.05,.13]],0,0,0,`#e0a437`)).of(),e.of(`gloss`).box(.42,.86,.9,.62,.04,-.05,U).box(.34,.74,.01,.62,.1,.405,`#1a1e26`).of();for(let[t,n]of[[.26,`#58d0c8`],[.52,bl]])e.tube(Array.from({length:9},(e,n)=>[.62+Math.cos(n*.7854)*.1,t+Math.sin(n*.7854)*.1,.415]),.012,n);e.tube([[-.55,1.4,-.4],[-.5,1.1,-.62],[.1,.85,-.6],[.6,.8,-.52]],.014,U).tube([[.95,1.4,-.4],[.9,1.1,-.64],[.7,.8,-.52]],.014,U)},eyepiece:[[-.55,2.03,1.25],[-.55,2.03,-.2]],alive:function({part:e,every:t}){let n=h_();g_(e([0,0,0],e=>{e.box(1.42,.82,.01,-.55,1.61,-.19,`#1b2230`).box(.97,.82,.01,.95,1.61,-.19,`#3f86a0`),e.box(.62,.42,.01,.95,1.8,-.18,`#e2cf9f`).box(.52,.32,.01,.95,1.85,-.17,ml).box(.08,.2,.01,.85,1.95,-.16,W).box(.08,.12,.01,1.05,1.95,-.16,yl)},n));let r=[`#58d0c8`,`#f2c14e`,`#d8487f`,`#c9d3df`],i=[[0,.5],[.1,.7],[.1,.4],[.2,.8],[.2,.55],[.1,.3],[0,.45]].map(([t,i],a)=>g_(e([-1.15+t,2.31-a*.1,-.18],e=>e.box(i,.045,.01,i/2,0,0,r[a%4]),n)));t(e=>{let t=e*.7%(i.length+5);i.forEach((e,n)=>e.scale.x=f.clamp(t-n,.001,1))})}},notes:{at:[2.1,2.78,-3.9],build(e){e.of(`stone`).box(2.16,1,.03,0,.075,.01,`#c4925c`).of(`wood`).box(2.3,.08,.08,0,0,.02,B).box(2.3,.08,.08,0,1.07,.02,B).box(.08,1.1,.08,-1.11,.02,.02,B).box(.08,1.1,.08,1.11,.02,.02,B).of(),[[-.8,.86,`#f2c14e`,.05],[-.34,.9,W,-.03],[.12,.84,`#f0a3b8`,.04],[.64,.88,`#9fd0c8`,-.05],[-.7,.42,W,-.04],[-.2,.4,`#9fd0c8`,.03],[.35,.42,`#f2c14e`,-.03],[.84,.43,W,.05]].forEach(([t,n,r,i],a)=>{e.sling([[.035,n],[.04,n-.16],[.075+a%3*.012,n-.34]],.34+i,t,r).globe(.028,t,n-.02,.06,a%2?yl:vl);for(let r=0;r<3;r++)e.box(.22-r*.05,.012,.006,t-r*.02,n-.12-r*.055,.05,`#6c6a66`)}),e.tube([[-.78,.86,.07],[-.3,.72,.09],[.12,.82,.07],[.4,.62,.09],[.84,.41,.07]],.007,yl,40)}},shelf:{at:[3.6,.06,1.65],turn:-86,look:-62,build(e){let t=iu(e,1.8,3,5);ru(e,-.8,.12,t(0),0),ru(e,-.8,-.05,t(1),0),ru(e,.05,.8,t(2),0,.5),e.at(.45,t(0),.05,-14,e=>e.box(.34,.24,.28,0,0,0,W).roof(.42,.18,.38,0,.24,0,`#b8492a`).box(.07,.13,.02,.05,0,.14,_l).box(.06,.06,.02,-.08,.09,.14,vl).box(.05,.14,.05,.1,.3,-.04,`#a8664a`)),e.at(.37,t(1),.06,82,e=>{let[t,n]=[`#7d8a94`,`#3f474f`];e.of(`wood`).box(.1,.035,.07,0,0,-.17,V).box(.1,.035,.07,0,0,.17,V).of(`paint`),e.board([[-.3,.035],[.22,.035],[.31,.13],[-.32,.13]],.11,0,t).box(.19,.014,.66,0,.13,0,n).at(-.04,.131,.02,9,e=>e.box(.14,.014,.42,0,0,0,n).box(.006,.003,.38,0,.014,0,W)),e.box(.045,.075,.13,.068,.144,-.03,t).box(.05,.02,.07,.066,.219,-.02,W).of(`metal`).rod([.068,.235,-.03],[.068,.34,-.03],.006,G).rod([.04,.3,-.03],[.096,.3,-.03],.004,G).of(`paint`);for(let[t,n,r]of[[-.02,.24,0],[.05,.14,-30],[.05,-.2,-35],[-.05,-.24,10]])e.at(t,.147,n,r,e=>e.box(.014,.014,.07,0,0,0,G).box(.06,.005,.022,0,.006,-.008,G).box(.005,.02,.014,0,.012,-.028,G))}),e.of(`gloss`),e.globe(.19,-.42,t(2)+.29,.02,`#3f86a0`).of(`leaf`).pillow(.2,.17,.05,-.46,t(2)+.33,.19,ml,-.2).pillow(.12,.13,.04,-.31,t(2)+.21,.17,ml,.2).of(`metal`).cylinder(.1,.13,.04,-.42,t(2),.02,H,18).rod([-.42,t(2)+.03,.02],[-.42,t(2)+.12,.02],.016,H).tube([[-.42,t(2)+.08,.02],[-.2,t(2)+.2,.02],[-.21,t(2)+.4,.02],[-.42,t(2)+.5,.02]],.012,H),e.turned([[.09,.05],[.03,.08],[.02,.15],[.07,.2],[.13,.28],[.15,.42],[.135,.42],[.11,.28],[0,.22]],-.5,t(3),.05,H).tube([[-.36,t(3)+.4,.05],[-.28,t(3)+.38,.05],[-.3,t(3)+.28,.05],[-.39,t(3)+.25,.05]],.013,H).tube([[-.64,t(3)+.4,.05],[-.72,t(3)+.38,.05],[-.7,t(3)+.28,.05],[-.61,t(3)+.25,.05]],.013,H).of(`wood`).box(.2,.06,.2,-.5,t(3),.05,U).of(),ru(e,-.15,.3,t(3),0,.46),Tl(e,.56,t(3),.02,.36)}}}},{id:`living-room`,at:[2.66,.35,-.85],scale:r1,shell(e){a1(e,`#e9c98b`,`#dcb873`,W,`left`),s1(e,[`#9a5f36`,`#8d552f`,`#a4683d`]),e.of(`fabric`).box(4.6,.02,3.2,.2,.06,.9,`#a03a2f`).box(4.3,.024,2.9,.2,.06,.9,`#e0b070`).box(4.1,.028,2.7,.2,.06,.9,`#a84436`).box(3.5,.032,2.1,.2,.06,.9,`#2f6f6d`);for(let t=0;t<5;t++)e.at(-1.1+t*.65,.06,.9,45,e=>e.box(.62,.036,.62,0,0,0,`#e0b070`).box(.44,.04,.44,0,0,0,`#a84436`).box(.2,.044,.2,0,0,0,`#2f6f6d`));for(let t=0;t<46;t++)for(let n of[-2.18,2.58])e.box(.15,.012,.022,n,.06,-.66+t*.0694,`#dccba6`);for(let t of[-1.3,1.9])for(let n of[-3.15,-2.2])e.rod([t,0,n],[t,.24,n],.04,V,.06);e.of(`fabric`).soft(3.3,.36,1.2,.3,.2,-2.7,`#2b7472`,.25).soft(3.2,1.12,.4,.3,.3,-3.22,`#2b7472`,.4);for(let t of[-1.42,2.02])e.soft(.36,.86,1.28,t,.2,-2.68,`#2b7472`,.48);for(let t of[-.46,1.06])e.pillow(1.52,.36,1.06,t,.7,-2.6,`#36908c`,0,.36).pillow(1.48,.78,.34,t,1.16,-3,`#36908c`,-.16,.42);for(let[t,n,r,i]of[[-.98,H,.34,14],[.34,yl,.42,-6],[1.56,`#f0d9a6`,.36,-16]])e.at(t,1.12,-2.68,i,e=>e.pillow(.6,.58,.24,0,0,0,n,-r,.55));e.draped(.4,.5,.5,2.02,1.06,-2.55,`#efe3c8`,.01).of(),e.of(`fabric`).sling([[2.18,.86],[1.8,.78],[1.3,.62],[.95,.66],[.5,1.2],[.12,1.85]],.98,-2.6,`#e2c78d`).of();for(let t of[-3.16,-2.04])e.rod([t,.06,2.3],[t,.94,2.16],.035,B,.05).rod([t,.06,.55],[t,1.08,.85],.035,B,.05).tube([[t,.84,2.2],[t,.66,1.35],[t,.68,.95],[t,1.25,.48],[t,1.92,.08]],.045,B,24),e.at(t,1.05,1.5,0,e=>e.box(.17,.055,1.95,0,0,0,B));for(let[t,n]of[[.86,2.2],[1.9,.1],[.56,1.25]])e.rod([-3.16,t,n],[-2.04,t,n],.035,B);e.of(`fabric`).pillow(.78,.34,.2,-2.6,1.68,.36,`#c9633f`,-.6).of(),d8()?e.at(3.15,.06,-3.1,0,e=>{e.of(`fabric`).cylinder(.5,.56,.05,0,0,0,yl,20).of(),b8(e,3.1,.86,9),e.of(`gloss`).globe(.13,0,3.2,0,H).of(`paint`).box(.42,.3,.34,-.62,0,.62,`#2f7a4b`).box(.07,.31,.35,-.62,0,.62,W).box(.3,.36,.3,-.1,0,.86,yl).box(.06,.37,.31,-.1,0,.86,H).of()}):wl(e,3.25,.06,-3.2,1.15,`#e9e2d2`),e.of(`gloss`).cylinder(.1,.14,.1,.2,4.4,.4,W).cylinder(.03,.03,.4,.2,4.05,.4,W,10).turned([[0,0],[.12,.01],[.17,.07],[.16,.15],[.05,.19]],.2,3.9,.4,W).of(),e.at(1.05,.1,1.55,24,e=>e.box(.62,.018,.44,0,0,0,`#ece7da`).box(.5,.004,.05,0,.018,-.15,U).box(.22,.004,.2,-.14,.018,.04,`#8f9296`).box(.2,.004,.012,.13,.018,-.04,`#9a9a96`).box(.2,.004,.012,.13,.018,.01,`#9a9a96`).box(.2,.004,.012,.13,.018,.06,`#9a9a96`).box(.2,.004,.012,.13,.018,.11,`#9a9a96`));for(let[t,n]of[[-.12,82],[.14,96]])e.at(-3.62,.06,t,n,e=>e.of(`fabric`).pillow(.2,.05,.5,0,.03,0,`#7a4a2b`).sling([[.03,.05],[.1,.13],[.18,.05]],.19,0,V).of())},alive({part:e,every:t}){let n=e([.2,3.98,.4],e=>{for(let t=0;t<4;t++)e.at(0,0,0,22+t*90,e=>e.of(`metal`).box(.05,.02,.3,0,0,.25,H).of().box(.24,.02,1.05,0,.01,.88,B))});if(t(e=>n.rotation.y=-e*1.9),d8())return;let r=e([3.25,.5775,-3.2],e=>eu(e,0,0,0,1.15,18));t(e=>r.rotation.set(.018*Math.sin(e*.9),.02*Math.sin(e*.5),.014*Math.sin(e*1.2+1)))},things:{photo:{at:[0,2.12,-3.9],pictures:Object.fromEntries(v1.map(({name:e,x:t,y:n,w:r,h:i})=>[e,{at:[t,n+_1+i/2,.038],size:[r,i]}])),build(e,t){for(let{name:n,x:r,y:i,w:a,h:o,wood:s,colours:[c,l,u]}of v1){if(au(e,a+_1*2,o+_1*2,r,i,.02,s,.05),t(n))continue;let d=i+_1;e.box(a,o,.006,r,d,.028,c).rod([r+a*.2,d+o*.66,.034],[r+a*.2,d+o*.66,.037],o*.11,u,o*.11,24),e.box(a,o*.24,.006,r,d,.036,l).pillow(a*.62,o*.36,.006,r-a*.17,d+o*.24,.036,l,0,.9)}}},books:{at:[-2.95,.06,-3.45],build(e){let t=iu(e,1.6,3,5);ru(e,-.7,.68,t(0),0),ru(e,-.7,.3,t(1),0),ru(e,-.25,.68,t(2),0),ru(e,-.7,.15,t(3),0,.5),e.of(`gloss`).turned([[0,0],[.09,0],[.13,.12],[.1,.27],[.05,.34],[.07,.4],[.055,.4],[.03,.33]],.5,t(1),.05,`#3f86a0`).of();for(let[n,r]of[`#8a4a3a`,`#e6dcc5`,`#3f5f86`].entries())e.of(`fabric`).at(-.48,t(2)+n*.075,0,n*9-8,e=>e.box(.42,.07,.3,0,0,0,r));e.of(`wood`).pillow(.32,.2,.16,.44,t(3)+.2,.05,V,0,.8).globe(.09,.27,t(3)+.25,.05,V).tube([[.2,t(3)+.25,.05],[.15,t(3)+.16,.05],[.16,t(3)+.05,.05],[.12,t(3)+.03,.05]],.026,V);for(let n of[.35,.53])for(let r of[0,.1])e.rod([n,t(3),r],[n,t(3)+.16,r],.033,V)}},radio:{at:[-2.8,3.11,-3.43],...y_},cat:{at:[-.34,.86,-2.36],turn:-8,...C_},model:{at:[2.75,.06,.3],build(e){e.of(`wood`).turned([[0,.8],[.83,.8],[.86,.83],[.85,.87],[0,.88]],0,0,0,B,40).turned([[.42,0],[.4,.05],[.12,.12],[.07,.22],[.1,.4],[.06,.62],[.12,.78],[.3,.8]],0,0,0,V,24).of(),e.of(`stone`).box(1.05,.04,.75,0,.88,0,`#9c8a6a`).of(`plaster`).box(.42,.46,.48,-.2,.92,0,`#d8b98a`).of(`tiles`).roof(.5,.2,.58,-.2,1.38,0,fl).of(`plaster`).box(.42,.24,.48,.23,.92,0,`#d8b98a`).of();for(let t of[1,1.21])for(let n of[-.31,-.1])e.box(.08,.1,.012,n,t,.243,vl);e.of(`metal`);for(let t of[.04,.23,.42])e.rod([t,.92,.3],[t,1.34,.3],.009,G);for(let t of[1.06,1.2,1.32])e.rod([.02,t,.3],[.44,t,.3],.008,G);let t=`#e0a92e`;for(let n of[.42,.47])for(let r of[-.32,-.27])e.rod([n,.92,r],[n,1.86,r],.007,t);for(let n=0;n<8;n++)e.rod([.42,.95+n*.11,-.27],[.47,1.06+n*.11,-.27],.005,t);for(let[n,r]of[[1.86,-.295],[1.93,-.295]])e.rod([-.3,n,r],[.62,n,r],.008,t);for(let n=0;n<11;n++)e.rod([-.3+n*.084,1.86,-.295],[-.258+n*.084,1.93,-.295],.005,t);e.box(.09,.09,.07,.58,1.78,-.295,`#777b80`).rod([-.12,1.86,-.295],[-.12,1.58,-.295],.004,U).box(.1,.03,.05,-.12,1.55,-.295,`#b8653c`).of();for(let[t,n]of[[-.45,.28],[.45,.32],[-.42,-.3]])e.of(`leaf`).bush(.055,t,.97,n,ml,24).of()}},lamp:{at:[2.75,.06,-2.3],light:[0,2.6,0],build(e){e.of(`wood`).turned([[0,0],[.34,0],[.35,.04],[.3,.07],[.08,.1],[.05,.16]],0,0,0,V,28).of(`metal`).rod([0,.1,0],[0,2.5,0],.028,H).globe(.055,0,1.25,0,H).tube([[.02,2.24,.12],[.03,2,.14],[.02,1.85,.14]],.006,H).globe(.02,.02,1.84,.14,H).of(`fabric`).tube([[0,.02,-.3],[-.2,.012,-.6],[.05,.012,-.9],[.1,.3,-1.56]],.012,U).of()},glow(e){e.turned([[.54,0],[.545,.02],[.31,.66],[.3,.66]],0,2.25,0,`#ffffff`,32)}}}},{id:`kitchen`,at:[-2.76,.35,-.85],scale:r1,sun:[{at:[-2.9,2.62,-3.82],size:[1.3,1.1],reach:[1.7,-2.2,3.4]}],shell(e){a1(e,`#9fcabf`,`#8dbcb0`,W,`right`),o1(e);for(let t=0;t<8;t++)for(let n=0;n<8;n++)e.of(`gloss`).box(.985,.06,.985,-3.5+t,0,-3.5+n,(t+n)%2?`#e9ddc3`:`#bd6245`);e.of(`stone`).box(8,.045,8,0,0,0,`#a89a82`).of(),e.of(`paint`).box(3.84,1.12,1,.44,.18,-3.4,dl).box(3.84,.14,.86,.44,.06,-3.44,`#6b4a2c`),e.of(`stone`).box(3.94,.09,1.12,.44,1.33,-3.35,`#d9d2c4`).box(3.94,.1,.03,.44,1.42,-3.9,`#d9d2c4`).of(`paint`);for(let t=0;t<4;t++){let n=-.98+t*.947;e.box(.87,.98,.04,n,.24,-2.88,`#e8b458`).box(.63,.7,.02,n,.38,-2.862,`#d9a248`).box(.55,.62,.02,n,.42,-2.852,`#eec072`),e.of(`metal`).rod([n+.36,.72,-2.8],[n+.36,.92,-2.8],.018,G).rod([n+.36,.74,-2.86],[n+.36,.74,-2.8],.013,G).rod([n+.36,.9,-2.86],[n+.36,.9,-2.8],.013,G).of(`paint`)}e.of(`gloss`);for(let t=0;t<20;t++)for(let n=0;n<4;n++)e.box(.192,.192,.02,-1.43+t*.2,1.53+n*.2,-3.935,(t*7+n*5)%9==0?`#3f86a0`:(t*3+n*11)%13==0?`#7fb3b5`:`#f4eddc`);e.of(`metal`).at(-.96,0,0,0,e=>e.box(.94,.03,.66,0,1.41,-3.35,G).box(.78,.012,.5,0,1.436,-3.35,`#6d757a`).tube([[0,1.42,-3.74],[0,1.78,-3.74],[0,1.92,-3.64],[0,1.86,-3.5],[0,1.76,-3.48]],.028,G).rod([.16,1.42,-3.74],[.16,1.54,-3.74],.025,G).rod([.16,1.53,-3.74],[.28,1.56,-3.7],.014,G)).of(),e.of(`fabric`).box(1.15,.02,.95,-3.1,.06,-3.15,`#e9d7b0`).box(1,.024,.8,-3.1,.06,-3.15,_l).box(.8,.028,.6,-3.1,.06,-3.15,`#e9d7b0`).of(),e.window(1.3,1.15,-2.9,2.6,-3.95);for(let t of[-3.6,-2.2])e.box(.1,1.35,.12,t,2.5,-3.9,W);e.box(1.5,.1,.12,-2.9,3.75,-3.9,W).box(1.7,.07,.26,-2.9,2.46,-3.84,W).box(.05,1.2,.07,-2.9,2.58,-3.89,W).box(1.32,.04,.06,-2.9,3.15,-3.89,W),e.of(`fabric`).hanging(1.6,.36,-2.9,3.86,-3.78,`#e08a4f`,9,.03).of();for(let[t,n]of[[-3.3,.24],[-3,.2]])Tl(e,t,2.53,-3.82,n);e.box(2.9,.07,.42,.5,3.3,-3.72,B);for(let t of[-.7,1.7])e.of(`metal`).tube([[t,3.3,-3.55],[t,3.15,-3.72],[t,3.02,-3.9]],.016,U).of();[`#a8341f`,`#d9a02f`,`#7a4d24`,`#6f8f3a`,`#c9662a`,`#efe6d0`,`#5d2418`].forEach((t,n)=>e.of(`gloss`).turned([[0,0],[.12,0],[.13,.03],[.13,.24],[.1,.29]],-.75+n*.41,3.37,-3.7,t,18).of(`wood`).cylinder(.105,.105,.07,-.75+n*.41,3.65,-3.7,V,18).of(`paint`).box(.13,.09,.012,-.75+n*.41,3.46,-3.565,W).of()),e.of(`metal`);for(let[t,n]of[[-.35,.25],[.4,.31],[1.15,.22]])e.rod([t,3.24,-3.8],[t,2.55+n,-3.82],.02,U).rod([t,2.55,-3.86],[t,2.55,-3.78],n*.88,`#b9683a`,n,28).rod([t,2.55,-3.785],[t,2.55,-3.775],n*.9,`#8f4a26`,n*.9,28);e.of(),e.of(`stone`).turned([[0,0],[.16,.01],[.3,.14],[.31,.24],[.24,.33],[.29,.38],[.27,.38],[.2,.32]],-.2,1.42,-3.35,`#9c4728`,26).turned([[.27,0],[.12,.08],[.05,.1],[.05,.14],[0,.15]],-.2,1.79,-3.35,`#87391f`,26).of(),e.of(`wood`).at(1.85,1.42,-3.2,-8,e=>e.soft(.74,.045,.46,0,0,0,`#b67d49`,.4)).of(`gloss`).globe(.1,1.68,1.55,-3.24,yl).globe(.09,1.85,1.545,-3.3,`#d8512f`).of(`metal`).at(1.97,1.47,-3.12,24,e=>e.box(.05,.008,.3,0,0,-.08,G)).of();for(let t=0;t<4;t++)e.of(`leaf`).tube([[1.98+t*.05,1.62,-3.7],[1.92+t*.08,1.5,-3.66],[1.9+t*.09,1.47,-3.56],[1.92+t*.09,1.53,-3.48]],.045,`#e6bd3a`).of();e.of(`fabric`).rod([.3,3.7,.8],[.3,4.5,.8],.012,U).of(`gloss`).turned([[.06,.4],[.12,.36],[.44,.02],[.45,0],[.42,.01],[.1,.34]],.3,3.34,.8,_l,30).of()},lights(e){e.globe(.12,.3,3.42,.8,`#ffffff`)},things:{kettle:{at:[.82,1.42,-3.3],build(e){e.of(`gloss`).soft(1.35,.12,.78,0,0,0,`#23272d`,.25).of(`metal`);for(let t of[-.34,.34]){e.cylinder(.1,.12,.04,t,.12,0,`#777b80`,18);for(let n=0;n<4;n++)e.at(t,.17,0,n*45,e=>e.box(.52,.018,.02,0,0,0,U));e.rod([t,.06,.37],[t,.06,.43],.05,G,.045,18)}e.of(`gloss`).turned([[0,0],[.3,0],[.34,.05],[.33,.16],[.24,.32],[.13,.38],[.12,.4],[.05,.43],[0,.435]],-.34,.19,0,yl,30).rod([-.34,.32,.26],[-.34,.52,.52],.06,yl,.03).tube([[-.34,.5,-.24],[-.34,.76,-.22],[-.34,.86,0],[-.34,.76,.2],[-.34,.5,.22]],.024,U).globe(.045,-.34,.66,0,U),e.of(`metal`).turned([[0,0],[.28,0],[.3,.03],[.3,.27],[.32,.29]],.34,.19,0,G,30).turned([[.31,0],[.24,.05],[.05,.085],[0,.085]],.34,.48,0,`#c3cace`,30).of(`gloss`).globe(.04,.34,.6,0,U);for(let t of[.02,.66])e.tube([[t,.4,-.08],[t+(t>.3?.07:-.07),.4,-.05],[t+(t>.3?.07:-.07),.4,.05],[t,.4,.08]],.018,U);e.of()},alive:function({part:e,every:t,sound:n}){let r=g_(e([-.34,.15,0],e=>{for(let t=0;t<14;t++)e.at(0,0,0,t*25.7,e=>e.cylinder(.004,.017,.06,.17,0,0,`#5aa9ff`,6))},h_({transparent:!0,opacity:.9})));r.visible=!1;let i=e([-.34,.54,.54],()=>{}),a=Array.from({length:16},()=>{let e=new gt(new rn({map:v_(),color:0xffffff,transparent:!0,opacity:0,depthWrite:!1}));return e.scale.setScalar(.001),i.add(e),e}),o=!1,s=0,c=0;return t(e=>{let t=Math.min(.5,Math.max(0,e-c));c=e,s=f.clamp(s+(o?t/2.2:-t/2.5),0,1),r.scale.y=.85+.3*Math.abs(Math.sin(e*17)),a.forEach((t,n)=>{let r=(e*.42+n/a.length)%1;t.position.set(.07*Math.sin(e*1.1+n*2)*r+.1*r,r*1.15,.12*r+.03),t.scale.setScalar(.12+r*.55),t.material.opacity=s*.85*Math.sin(Math.min(1,r*1.15)*Math.PI)**1.2})}),{press(){o=!o,r.visible=o,n.bubble(o)},say:()=>o?`Turn it off`:`Put the kettle on`}}},fridge:{at:[3.17,.06,-3.2],pictures:{fridge:{at:[.3,2.42,.632],size:[.36,.48]}},build(e,t){let n=`#cfe6e0`;e.of(`gloss`).soft(1.4,.98,1.24,0,2.02,0,n,.09).soft(1.4,1.92,1.24,0,.08,0,n,.05).box(1.3,.08,1.1,0,0,0,U).box(1.34,.03,1.2,0,1.995,0,`#5f7d77`).of(`metal`);for(let[t,n]of[[1.2,.62],[2.2,.4]])e.tube([[-.52,t,.62],[-.52,t+.02,.7],[-.52,t+n/2,.71],[-.52,t+n-.02,.7],[-.52,t+n,.62]],.026,G);e.box(.26,.06,.012,.42,2.78,.625,G).of(),[[.1,1.82,W,.3],[.44,1.5,`#f2c14e`,.28],[.02,1.36,`#f0a3b8`,.28]].forEach(([t,n,r,i],a)=>{e.sling([[.632,n],[.637,n-.18],[.66,n-.36]],i,t,r).globe(.035,t,n-.05,.645,[yl,_l,H][a]);for(let r=0;r<3;r++)e.box(i*.65-r*.03,.012,.004,t,n-.14-r*.055,.65,`#6c6a66`)}),t(`fridge`)||e.box(.36,.28,.006,.3,2.28,.628,W).box(.12,.09,.006,.26,2.33,.634,`#e08a4f`).rod([.4,2.48,.63],[.4,2.48,.638],.035,H,.035,14),e.of(`fabric`).hanging(.3,.62,-.5,1.72,.76,`#e8dcc0`,2,.02).box(.29,.03,.012,-.5,1.2,.78,yl);for(let t=0;t<5;t++)e.tube(Array.from({length:13},(e,n)=>[Math.cos(n*.5236)*(.3+t*.022),3.03+t*.05,Math.sin(n*.5236)*(.3+t*.022)]),.032,t%2?`#c08a50`:`#d3a066`,26);e.of(`leaf`).globe(.15,-.14,3.32,.06,`#e0962c`).globe(.14,.15,3.32,.1,`#c8402c`).globe(.14,.03,3.33,-.16,`#8fae3c`).pillow(.34,.2,.18,.04,3.46,0,`#e8b23a`,0,.9).of()}},table:{at:[.3,.06,.9],build(e){e.soft(3,.09,1.6,0,1.13,0,B,.3).box(2.7,.12,.05,0,1.02,.68,V).box(2.7,.12,.05,0,1.02,-.68,V);for(let t of[-1.34,1.34])for(let n of[-.65,.65])e.rod([t*1.03,0,n*1.04],[t,1.14,n],.045,V,.075);e.of(`fabric`).draped(.86,1.6,.34,0,1.225,0,`#b8452f`,.004).of(`leaf`).pillow(1.05,.02,.6,0,1.25,.12,`#4f8a3a`,0,.8).box(1,.008,.02,0,1.26,.12,`#86b257`),e.of(`gloss`).turned([[0,0],[.18,0],[.31,.035],[.32,.045],[.18,.015],[0,.012]],0,1.26,.12,W,32).of(`stone`).pillow(.36,.2,.34,0,1.31,.12,`#fbf8ee`,0,.95);for(let t=0;t<40;t++)e.pillow(.028,.012,.012,(e.random()-.5)*.32,1.33+e.random()*.06,.12+(e.random()-.5)*.3,`#ffffff`,0,1);e.of(`stone`).pillow(.15,.05,.12,.2,1.3,.2,`#c77a24`,0,.9).pillow(.13,.05,.11,-.2,1.3,.2,`#6b8f34`,0,.9).pillow(.12,.04,.1,0,1.3,.33,`#a8341f`,0,.9);for(let[t,n,r]of[[-.75,.28,`#c9662a`],[-.88,-.3,`#d9a02f`],[.78,.28,`#6e2718`],[.88,-.32,`#5f7f35`],[0,-.46,`#b5371f`]]){e.of(`stone`).turned([[0,0],[.09,0],[.18,.07],[.195,.14],[.18,.14],[.16,.075],[0,.03]],t,1.22,n,`#9c4728`,24).turned([[.172,0],[.1,.018],[0,.022]],t,1.325,n,r,20);for(let i=0;i<5;i++)e.pillow(.05,.035,.04,t+(e.random()-.5)*.2,1.345,n+(e.random()-.5)*.2,r,0,.9)}e.of(`gloss`).turned([[0,0],[.1,0],[.13,.12],[.09,.3],[.11,.38],[.1,.38],[.08,.3]],.42,1.22,-.42,`#bcd9de`,24).tube([[.52,1.56,-.42],[.62,1.52,-.42],[.6,1.36,-.42],[.54,1.33,-.42]],.016,`#bcd9de`);for(let[t,n]of[[-.5,.42],[.52,.45]])e.turned([[0,0],[.05,0],[.065,.17],[.058,.17],[.045,.02]],t,1.22,n,`#cfe4e8`,18);e.of();for(let[t,n]of[[-.85,10],[.85,-20]])e.at(t,0,1.5,n,e=>{for(let t=0;t<4;t++)e.at(0,0,0,45+t*90,e=>e.rod([0,0,.34],[0,.74,.2],.03,V,.045).rod([-.19,.26,.22],[.19,.26,.22],.018,V));e.of(`wood`).cylinder(.33,.31,.06,0,.73,0,B,28).of(`fabric`).pillow(.66,.14,.66,0,.83,0,_l,0,.95).of()})}}}},{id:`terrace`,at:[2.66,3.46,-.85],scale:r1,shell(e){e.of(`fabric`).box(3.4,.02,2.6,-.6,0,.6,`#c97a52`).box(3.1,.024,2.3,-.6,0,.6,W).box(2.9,.028,2.1,-.6,0,.6,_l);for(let t=0;t<7;t++)e.box(2.9,.032,.05,-.6,0,-.3+t*.3,t%2?`#3f938f`:`#e0c890`);for(let t=0;t<38;t++)for(let n of[-2.36,1.16])e.box(.13,.012,.02,n,0,-.67+t*.0686,`#dccba6`);h1(e,m1,1.25);for(let[t,n,r]of[f1,p1])e.of(`wood`).rod([t,0,r],[t,n+.1,r],.06,B).of(`metal`).globe(.085,t,n+.14,r,H);e.of(`metal`).rod([d1[0]-.1,d1[1],d1[2]],d1,.03,U).of(),e.of(`metal`).at(-3.3,0,1.6,30,e=>e.turned([[0,0],[.2,0],[.21,.02],[.19,.36],[.14,.4]],0,0,0,`#5f8f8a`,24).rod([.16,.12,0],[.52,.46,0],.04,`#5f8f8a`,.028).cylinder(.09,.04,.06,.55,.46,0,`#5f8f8a`,16).tube([[-.18,.1,0],[-.36,.22,0],[-.3,.44,0],[-.1,.4,0]],.02,`#5f8f8a`)).of(),e.box(1.5,.32,.4,.9,0,-2.9,B)},alive({part:e,every:t}){[ml,hl,ml,hl].forEach((n,r)=>{let i=e([.4+r*.35,.3,-2.9],e=>e.bush(.21,0,.15,0,n,50));t(e=>i.rotation.set(.05*Math.sin(e*1.3+r),0,.07*Math.sin(e*1.6+r*1.7)))})},lights(e){g1(e,m1,1.25)},things:{telescope:{at:[2.4,0,.4],turn:-24,eyepiece:[[0,1.42,.92],[0,2.32,-.72]],build(e){for(let t=0;t<3;t++)e.at(0,0,0,60+t*120,e=>e.rod([0,0,.52],[0,1.45,.07],.032,B,.045).of(`metal`).rod([0,.5,0],[0,.52,.35],.012,H).globe(.035,0,.02,.52,U).of());e.of(`metal`).cylinder(.11,.14,.14,0,1.42,0,U,18).tube([[-.13,1.55,0],[-.17,1.75,0],[-.13,1.92,0]],.03,U).tube([[.13,1.55,0],[.17,1.75,0],[.13,1.92,0]],.03,U),e.of(`gloss`).rod([0,1.5,.75],[0,2.32,-.72],.13,`#f3ecdb`,.15,28).of(`metal`).rod([0,2.3,-.68],[0,2.44,-.93],.175,H,.18,28).rod([0,2.436,-.925],[0,2.442,-.935],.15,`#24344a`,.15,28).rod([0,1.53,.7],[0,1.42,.9],.085,H,.075,20).rod([0,1.42,.9],[0,1.36,1],.05,U,.06,18).rod([0,1.86,.1],[0,1.91,.02],.155,H,.155,28),e.rod([.17,1.95,.32],[.17,2.2,-.14],.03,U,.035,14).rod([.16,1.72,.25],[.24,1.72,.25],.035,H,.035,14).of()}},tea:{at:[-.7,.04,.5],build(e){e.of(`wood`).turned([[0,.94],[.84,.94],[.87,.97],[.86,1.01],[0,1.02]],0,0,0,B,40).turned([[.4,0],[.38,.05],[.1,.12],[.07,.3],[.1,.5],[.06,.7],[.12,.9],[.3,.94]],0,0,0,V,24).of(),tu(e,-1.45,0,-.05,H,74),tu(e,1.45,0,-.1,H,-68),e.of(`fabric`).cylinder(.5,.5,.008,0,1.02,0,`#f4ecd8`,36).of(`gloss`),e.turned([[0,0],[.12,0],[.2,.07],[.215,.15],[.17,.25],[.1,.285],[.1,.3],[.03,.33],[0,.33]],0,1.03,-.12,`#f4ecd8`,30).globe(.032,0,1.38,-.12,_l).tube([[.18,1.12,-.12],[.28,1.16,-.12],[.31,1.27,-.12],[.37,1.32,-.12]],.032,`#f4ecd8`).tube([[-.17,1.24,-.12],[-.31,1.27,-.12],[-.31,1.12,-.12],[-.19,1.1,-.12]],.02,`#f4ecd8`);for(let t=0;t<9;t++)e.globe(.022,Math.cos(t*.698)*.208,1.18,-.12+Math.sin(t*.698)*.208,_l);e.of(),ou(e,-.46,1.025,.14,`#f4ecd8`,_l,1),ou(e,.46,1.025,.12,`#f4ecd8`,_l,-1),e.of(`gloss`).turned([[0,0],[.12,0],[.21,.03],[.2,.035],[.11,.01]],0,1.03,.42,W,28).of(`stone`);for(let[t,n,r]of[[-.07,.4,0],[.06,.38,0],[.02,.48,0],[0,.42,.028]])e.cylinder(.065,.065,.025,t,1.045+r,n,`#c98f4d`,16);e.of(`metal`).pillow(.05,.012,.07,.28,1.04,.32,G,0,1).rod([.28,1.04,.32],[.38,1.04,.5],.007,G).of()}}}}]},x1=`#e79a56`,S1=`#7f3527`,C1=`#f4ead4`,w1=`#ecdcb9`,T1=`#cf8f63`,E1=`#a5563a`,e0=`#9c3b36`,t0=`#c99b69`,n0=`#85837e`,r0=`#9c4a3a`,i0=`#7a2238`,a0=`#eef0ea`,o0=`#8d969b`,s0=`#4f8274`,c0={bevel:.035,plain:.09,colours:{[B]:`wood`,[V]:`wood`,[x1]:`plaster`,[C1]:`plaster`,[w1]:`plaster`,[E1]:`tiles`,[t0]:`stone`,[n0]:`stone`,[gl]:`stone`,[r0]:`gloss`,[ml]:`leaf`,[hl]:`leaf`,[G]:`metal`,[o0]:`metal`}},l0={classroom:-7.9,hall:-2.7,workshop:2.5,computers:7.7},u0=-7.3,d0=-4.7,f0=.35,p0=.64,m0=4.5,h0={z:-8.13,w:1.09,h:2.15};function g0(e,t,n,r,i=0){e.at(t,.1,n,t*37,e=>{e.of(`wood`).tube([[0,0,0],[.06,+r,.04],[-.05,2.1*r,0],[.08,3.3*r,0]],.3*r,V,16);for(let[t,n,i]of[[1.35,3.1,.5],[-1.4,3,.35],[.3,3.2,-1.3],[-.3,3.05,1.3]])e.tube([[0,1.5*r,0],[t*.45*r,2.3*r,i*.45*r],[t*r,n*r,i*r]],.13*r,V);for(let t=0;t<6;t++)e.tube([[0,.55*r,0],[Math.cos(t*1.05)*.38*r,.14,Math.sin(t*1.05)*.38*r],[Math.cos(t*1.05)*.8*r,-.02,Math.sin(t*1.05)*.8*r]],.1*r,V);for(let t=0;t<i;t++){let[n,i]=[t*2.4,(.45+t%5*.1)*r];e.tube([[Math.cos(n)*i,2.9*r,Math.sin(n)*i],[Math.cos(n)*i*1.05,1.6*r,Math.sin(n)*i*1.05],[Math.cos(n)*i,t%3?.8*r:0,Math.sin(n)*i]],.022+t%3*.012,`#7a5a3e`,8)}e.of();for(let[t,n,i,a,o]of[[0,4,0,1.45,ml],[1.5,3.5,.5,1.1,hl],[-1.5,3.45,.4,1.15,ml],[.3,3.55,-1.4,1.1,ml],[-.3,3.4,1.4,1.05,hl],[.8,4.4,-.6,.9,hl]])e.bush(a*r,t*r,n*r,i*r,o,230,void 0,.78)})}function _0(e,t,n,r,i,a=.045){let o=[];for(let e=0;e<=14;e++)o.push([Math.cos(e/14*Math.PI)*r,i+Math.sin(e/14*Math.PI)*r]);for(let e=0;e<=14;e++)o.push([-Math.cos(e/14*Math.PI)*r,-i-Math.sin(e/14*Math.PI)*r]);o.forEach(([r,i],s)=>{let[c,l]=o[(s+1)%o.length],u=Math.hypot(c-r,l-i);e.at(t+(r+c)/2,.15,n+(i+l)/2,f.radToDeg(Math.atan2(c-r,l-i)),e=>e.of(`paint`).box(a,.012,u+.03,0,0,0,C1))})}function v0(e){e.box(21.2,f0,5.5,-.1,0,-7.35,gl).box(21,2.9,.16,-.1,f0,-9.95,x1);for(let t of[-10.55,10.35])e.box(.16,2.9,5.2,t,f0,u0,x1).box(.18,.5,5.22,t,f0,u0,S1);let[t,n]=[h0.z+h0.w/2,h0.z-h0.w/2];for(let r of[-5.3,-.1,5.1]){e.box(.07,2.9,n+9.9,r,f0,(n-9.9)/2,C1).box(.07,2.9,d0-t,r,f0,(d0+t)/2,C1).box(.07,2.9-h0.h,h0.w,r,f0+h0.h,h0.z,C1),e.box(.4,.1,h0.w+.2,r,f0+h0.h-.02,h0.z,B).box(.34,.03,h0.w,r,f0,h0.z,V);for(let i of[t+.04,n-.04])e.box(.38,h0.h-.02,.09,r,f0,i,B)}e.box(21,.1,5.3,-.1,3.25,-7.32,C1);let r=(t,n,r,i,a,o)=>{e.roof(t,i,6.1,n,r,u0,a).of(`paint`).box(t,.16,.06,n,r-.1,-4.279999999999999,C1).box(t,.16,.06,n,r-.1,-10.32,C1);for(let a=0;a<Math.round(t/.42);a++)e.of(`stone`).rod([n-t/2+a*.42,r+i-.02,u0],[n-t/2+.38+a*.42,r+i,u0],.11,o,.125,12);e.of()};r(16.1,-2.95,3.34,1.45,E1,`#8f4830`),r(6,7.75,3.62,1.6,e0,`#8a322e`),e.box(5.5,.4,5.3,7.7,3.3,u0,x1);for(let t of[-10.65,10.45])for(let n of[-8.6,-6.4])e.window(1,1.2,t,1.35,n,`side`).of(`paint`).box(.2,.07,1.2,t,1.24,n,C1).box(.2,.07,1.2,t,2.56,n,C1).of();for(let t=0;t<8;t++)e.window(1.1,1,-9.2+t*2.6,1.5,-10.05)}function y0(e){let[t,n,r]=[8.75,3.5,11.6];e.box(3.7,.3,r+.3,t,0,n,gl).box(3.3,7.1,r,t,.3,n,w1).box(3.32,.5,r+.02,t,.3,n,S1);for(let[i,a]of[.3,2.65,5].entries()){for(let i of[-1,1])e.at(t+i*1.95,a+2.2,n,i*90,e=>{e.of(`paint`).tilted(r+.2,.07,.85,0,0,0,.42,T1);for(let t=0;t<9;t++)e.of(`plaster`).box(.1,.36,.5,-r/2+.1+t*((r-.2)/8),-.24,-.15,w1);e.of()});e.box(3.44,.12,r+.1,t,a+2.26,n,C1);for(let i=0;i<8;i++){let o=n-r/2+.75+i*1.44;for(let n of[-1,1]){e.window(1.16,1,t+n*1.64,a+.92,o,`side`).of(`paint`).box(.1,.06,1.28,t+n*1.7,a+.86,o,C1);for(let r of[-.29,0,.29])e.box(.05,1,.035,t+n*1.72,a+.92,o+r,`#5b4a40`);e.box(.05,.035,1.16,t+n*1.72,a+1.55,o,`#5b4a40`).of()}}e.box(1.1,1.5,.05,t,a+.6,n+r/2+.005,`#4a3a34`);for(let o=0;o<5;o++)for(let s=0;s<6;s++)e.of(`plaster`).box(.13,.16,.08,t-.44+o*.22,a+.66+s*.24,n+r/2+.03,i%2?T1:C1).of()}e.at(t,7.45,n,90,e=>e.of(`metal`).roof(r+.9,.95,4.6,0,0,0,`#c8b89a`).of())}function b0(e){e.box(3.1,.25,6.5,-9.05,0,1.2,gl).box(2.8,3,6.2,-9.05,.25,1.2,`#8fc0c4`).box(2.82,.45,6.22,-9.05,.25,1.2,`#4f7f8c`),e.at(-9.05,3.25,1.2,90,e=>{e.of(`metal`).roof(6.8,.85,3.6,0,0,0,`#9aa3a6`);for(let t=0;t<23;t++)for(let n of[-1,1])e.tilted(.04,.03,1.98,-3.3+t*.3,.44,n*.9,n*.44,`#b4bcbe`);e.of()});for(let t=0;t<4;t++){let n=-1.1+t*1.5;e.window(.85,1.1,-7.63,1.3,n,`side`).of(`paint`).box(.08,.07,1.05,-7.58,1.22,n,C1).box(.05,1.1,.04,-7.55,1.3,n,C1).of()}e.box(2.2,2.5,.14,-9.2,.25,4.42,`#d98aa6`);for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.of(`paint`).box(.2,.2,.05,-9.95+t*.5,.75+n*.5,4.49,`#7f4a60`).of();let[t,n]=[-6.45,1.2];e.of(`stone`).box(1.95,.035,5.2,t,.12,n,`#74807d`).of(`paint`);for(let r of[-1,1])e.box(.05,.01,4.9,t+r*.88,.156,n,C1).box(1.8,.01,.05,t,.156,n+r*2.45,C1).box(.62,.012,.9,t,.154,n+r*2,`#b4553c`);e.box(1.76,.01,.05,t,.156,n,C1).of();for(let r of[-1,1])e.at(t,.12,n+r*2.6,r>0?180:0,e=>{e.of(`metal`).rod([0,0,-.1],[0,1.75,-.1],.045,o0).rod([0,1.7,-.1],[0,1.85,.25],.03,o0).of(`paint`).box(.95,.6,.04,0,1.68,.28,C1).box(.32,.03,.015,0,1.95,.305,yl).box(.32,.03,.015,0,1.78,.305,yl),e.of(`metal`).tube(Array.from({length:13},(e,t)=>[Math.cos(t*.5236)*.15,1.78,.46+Math.sin(t*.5236)*.15]),.013,`#e0702c`,28);for(let t=0;t<8;t++)e.of(`fabric`).rod([Math.cos(t*.785)*.145,1.77,.46+Math.sin(t*.785)*.145],[Math.cos(t*.785+.3)*.09,1.52,.46+Math.sin(t*.785+.3)*.09],.006,W,.006,4);e.of()})}function x0(e){e.at(-6.5,.1,6.3,48,e=>{e.box(2.6,.3,.4,0,0,0,S1).of(`wood`).box(2.4,1.6,.1,0,.42,0,U).box(2.56,.1,.16,0,1.98,0,B).box(2.56,.1,.16,0,.34,0,B);for(let t of[-1.24,1.24])e.box(.1,2.05,.16,t,0,0,B);e.of(`paint`);for(let[t,n]of[.62,.78,.6].entries()){e.box(n,.09,.02,-1.06+n/2,1.56-t*.42,.055,C1);for(let n=0;n<3;n++)(n||t!==1)&&e.box(.24,.32,.03,.2+n*.32,1.44-t*.42,.055,`#e9e2d0`).box(.05,.2,.012,.2+n*.32+(n-1)*.03,1.5-t*.42,.074,U)}e.of()})}function S0(e){e.at(1.9,.1,-2.75,0,e=>{for(let[t,n]of[`#f2f4f3`,`#5fb7d4`].entries())e.of(`plaster`).box(2.5,.2-t*.12,.16+t*.05,0,t*.2,.85,n).box(.16+t*.05,.2-t*.12,1.3,-1.2,t*.2,.2,n).box(.16+t*.05,.2-t*.12,1.3,1.2,t*.2,.2,n);e.of(`stone`);for(let t=0;t<26;t++){let n=t/25*Math.PI;e.pillow(.44+e.random()*.2,.36,.55,Math.cos(n)*.52,.2+Math.sin(n)*1.35,-.2+e.random()*.14,t%2?`#4a4744`:`#5a5651`,0,.75)}e.box(.9,1.2,.16,0,.1,-.4,`#35322f`).pillow(.6,.4,.5,0,.18,-.1,`#5a5651`,0,.75),e.of(`plaster`).turned([[0,0],[.13,0],[.1,.25],[.075,.42],[.09,.52],[.03,.6]],0,.36,-.06,`#f7f6f0`,18).globe(.055,0,1,-.06,`#e9c9a6`).turned([[.13,0],[.105,.3],[.085,.55],[.07,.66],[0,.71]],0,.38,-.09,`#6fb6dc`,18).of();for(let[t,n]of[[-.85,bl],[.85,H],[-.45,`#f0e3c4`],[.45,bl]])e.bush(.2,t,.16,.45,ml,60,n);e.of(`leaf`).fronds(9,.95,.09,-.85,.1,-.25,ml).fronds(9,.95,.09,.85,.1,-.25,hl).of()})}var C0=[[-.95,`#2f5f9a`,W,4.3],[0,i0,H,5],[.95,`#2f7a4c`,W,4.3]],w0=[-2.7,.1,.75];function T0(e){e.at(...w0,0,e=>{e.of(`paint`).box(2.9,.16,1.1,0,0,0,`#a82f2a`).box(2.5,.2,.8,0,.16,0,`#c43a33`).box(1.1,.5,.5,0,.36,0,`#c43a33`).box(1.16,.06,.56,0,.86,0,C1);for(let[t,,,n]of C0)e.of(`metal`).rod([t,.3,0],[t,n,0],.04,`#dfe3e4`,.028,12).globe(.07,t,n+.04,0,H).rod([t+.05,.7,.03],[t+.03,n-.05,.03],.006,W,.006,4);e.of()})}function E0(e){let t=10.6;for(let[n,r]of[[14.6,-3.35],[3.2,8.95]]){e.of(`stone`).box(n,1.05,.3,r,0,t,`#8f8a80`);for(let t=0;t<n*13;t++)e.pillow(.3+e.random()*.16,.2+e.random()*.1,.1,r-n/2+.2+e.random()*(n-.4),.14+e.random()*.78,10.74,[`#6f6b64`,`#a49c8d`,`#857a69`,`#5f5d59`][t%4],0,.7);e.of(`tiles`).tilted(n+.1,.05,.34,r,1.12,10.73,.4,E1).tilted(n+.1,.05,.34,r,1.12,10.469999999999999,-.4,E1).of()}for(let t of[-10.75,10.75])e.box(.2,.95,21.3,t,0,0,C1).box(.28,.08,21.3,t,.95,0,S1);e.box(21.5,.95,.2,0,0,-10.75,C1).box(21.5,.08,.28,0,.95,-10.75,S1);for(let n of[4.1,6.95]){e.of(`stone`).box(.6,1.95,.6,n,0,t,`#8f8a80`).box(.74,.12,.74,n,1.95,t,gl);for(let t=0;t<16;t++)e.pillow(.26,.2,.08,n-.17+t%2*.34,.2+Math.floor(t/2)*.225,10.91,[`#6f6b64`,`#a49c8d`,`#857a69`][t%3],0,.7);e.of(`metal`).rod([n,2.05,t],[n,3.05,t],.04,U).of()}let n=e=>Array.from({length:9},(n,r)=>[4.1+r*.356,e+Math.sin(r/8*Math.PI)*.34,t]);e.of(`metal`).tube(n(3),.035,U,30).tube(n(2.4),.03,U,30).of(`paint`);for(let t=1;t<60;t++)e.box(.052,.46,.05,4.1+t/60*2.85,2.46+Math.sin(t/60*Math.PI)*.34,10.61,i0);e.of(`metal`).tube(n(2.94).map(([e,t])=>[e,t,10.65]),.014,H,30).tube(n(2.5).map(([e,t])=>[e,t,10.65]),.014,H,30);for(let[t,n]of[[4.42,80],[6.63,100]])e.at(t,.14,10.5,n,e=>{e.of(`metal`).box(1.1,.05,.05,.55,.06,0,vl).box(1.1,.05,.05,.55,.8,0,vl).box(1.1,.7,.025,.55,.08,0,`#35506e`).box(.05,1.5,.05,.02,0,0,vl).box(.05,1.72,.05,1.08,0,0,vl);for(let t=1;t<8;t++)e.rod([.02+t*.133,.8,0],[.02+t*.133,1.45+t*.03,0],.014,vl).globe(.026,.02+t*.133,1.47+t*.03,0,H);e.of()})}function ev(e,t){let[n,r]={classroom:[-10.7,-5.3],hall:[-5.3,-.1],workshop:[-.1,5.1],computers:[5.1,10.5]}[t],[i,a]=[r-n+.06,(n+r)/2],o=l0.hall;e.box(i,.3,1.5,a,0,.75,gl).of(`gloss`).box(i,.04,1.42,a,.3,.74,r0).of();let s=(t,n)=>e.box(n-t+.08,2.9,.16,(t+n)/2,f0,0,x1).box(n-t+.08,.6,.18,(t+n)/2,f0,.01,S1).box(n-t,2.8,.03,(t+n)/2,f0,-.1,C1);if(t===`hall`){let t=1.5;s(n,o-t/2),s(o+t/2,r),e.box(t,.54,.16,o,2.71,0,x1).box(1.76,.12,.26,o,2.69,0,B);for(let t of[-1,1])e.box(.12,2.36,.26,o+t*.8,f0,0,B);iv(e,o)}else{s(n,r);for(let n of[-1.25,1.25]){let r=l0[t]+n;e.window(1.3,1.15,r,1.35,.06).box(1.5,.08,.22,r,1.26,.1,C1).box(1.5,.08,.16,r,2.5,.1,C1).box(1.4,1.2,.03,r,1.32,-.13,`#a9c4d4`);for(let t=0;t<7;t++)e.of(`metal`).rod([r-.57+t*.19,1.35,.15],[r-.57+t*.19,2.5,.15],.012,U);for(let t of[-1,1]){e.of(`paint`).box(.36,1.2,.05,r+t*.86,1.32,.11,`#3f7f78`);for(let n=0;n<9;n++)e.tilted(.3,.012,.06,r+t*.86,1.4+n*.13,.15,.7,`#4f938b`)}e.of()}for(let[n,r]of[[-1.2,bl],[1.45,t===`workshop`?H:`#f0e3c4`]])Tl(e,l0[t]+n,.33,1.02,.5,r)}for(let t=0;t<9;t++){let i=-10.4+t*2.6;i<n||i>=r||Math.abs(i-o)<1.2||e.box(.24,2.3,.24,i,.3,1.4,x1).box(.3,.5,.3,i,.3,1.4,S1).box(.32,.1,.32,i,2.5,1.4,C1)}for(let[i,a]of t===`hall`?[[n,o-1.75],[o+1.75,r]]:t===`workshop`?[[n,1.45],[3.2,r]]:[[n,r]])e.box(a-i,.42,.13,(i+a)/2,.3,1.4,x1).of(`gloss`).box(a-i,.06,.24,(i+a)/2,.72,1.4,r0).of();e.box(i,.14,.14,a,2.6,1.4,V).tilted(i,.09,2.1,a,2.93,.86,.29,E1);for(let t=0;t<7;t++)e.tilted(.06,.08,1.95,n+.38+t*.74,2.85,.82,.29,V);t===`classroom`&&e.of(`wood`).box(1.5,.06,.34,a,.72,.36,B).box(.07,.4,.3,a-.62,.33,.36,V).box(.07,.4,.3,a+.62,.33,.36,V).of()}var tv=[...[`hall`,`classroom`,`workshop`,`computers`].map(e=>({at:[0,0,d0],room:e,build:t=>ev(t,e)})),...[-1,1].map(e=>({at:[l0.hall+e*1.5/2,f0,.03],swing:e<0?100:-100,door:{on:0},build(t){t.box(.74,2.32,.07,-e*.375,0,0,`#7a4326`);for(let[n,r]of[[.12,.6],[.84,.5]])t.box(.54,r,.1,-e*.375,n,0,`#8d5230`).box(.42,r-.12,.125,-e*.375,n+.06,0,`#9a5d38`);t.window(.44,.7,-e*.375,1.46,0).box(.04,.7,.13,-e*.375,1.46,0,`#7a4326`).box(.46,.04,.13,-e*.375,1.79,0,`#7a4326`),t.of(`metal`).rod([-e*.66,.95,.09],[-e*.66,1.3,.09],.02,H).rod([-e*.66,.95,-.09],[-e*.66,1.3,-.09],.02,H).of()}})),{at:[0,0,0],build:function(e){y0(e),b0(e),g0(e,3.45,2.2,.98,16),g0(e,3.5,5.6,.9),g0(e,3.4,8.6,.82,8),g0(e,-9.2,-3.1,.62);for(let t of[2.2,8.6])e.of(`stone`).cylinder(.72,.76,.32,3.45,.12,t,gl,24).of(`gloss`).cylinder(.78,.78,.07,3.45,.42,t,r0,24).of();x0(e),S0(e),T0(e),e.box(3.9,1.7,1.9,-8.5,.1,9.2,x1).box(3.92,.3,1.92,-8.5,.1,9.2,S1).roof(4.5,.75,2.7,-8.5,1.8,9.2,E1),e.of(`wood`).box(1.5,.09,.4,-9,.95,8.1,B).of(`paint`).box(1.4,.62,.06,-9,1.04,8.24,`#3d2a22`).box(.62,1.35,.06,-7.35,.1,8.23,_l).of();for(let[t,n]of[[-9.4,H],[-9.1,yl],[-8.8,ml]])e.of(`gloss`).turned([[0,0],[.07,0],[.075,.13],[.04,.17]],t,1.04,8.06,n,14).of()}}],nv=`CHRIST KING COLLEGE`,rv=[{text:nv,at:[5.525,2.86,10.66],size:[2.6,.62],colour:`#f7ecc9`,arch:.3},{text:nv,at:[l0.hall,3.19,2.972],size:[2.02,.22],colour:`#f7ecc9`,on:0}];function iv(e,t){e.at(t,0,0,0,e=>{e.box(3.7,.32,1.5,0,0,2.1,gl).of(`gloss`).box(3.6,.04,2.8,0,.32,1.45,r0);for(let t=0;t<3;t++)e.box(3.2+t*.3,.12,.34,0,.22-t*.1,3+t*.3,t%2?`#a33a30`:`#8c3028`);e.of();for(let t of[-1.6,-.86,.86,1.6])for(let n of[1.6,2.6])e.box(.22,2.35,.22,t,.34,n,`#f8f3e6`).box(.3,.2,.3,t,.34,n,S1).box(.3,.1,.3,t,2.6,n,C1);e.box(3.7,.26,.24,0,2.7,2.6,`#f8f3e6`).box(.24,.26,2.5,-1.73,2.7,1.4,`#f8f3e6`).box(.24,.26,2.5,1.73,2.7,1.4,`#f8f3e6`);for(let t of[-1,1]){for(let n=0;n<4;n++)e.box(.03,.75,.04,t*(.98+n*.17),.36,2.6,`#f8f3e6`);e.box(.56,.06,.08,t*1.23,1.1,2.6,r0)}e.at(0,2.94,1.32,90,e=>e.roof(3.1,1.15,4.3,0,0,0,E1)),e.at(0,2.95,2.8,90,e=>e.of(`paint`).roof(.2,1.12,4.16,0,0,0,`#f8f3e6`).of());for(let t of[-1,1])e.of(`paint`).rod([t*2.12,2.98,2.92],[0,4.13,2.92],.055,`#f8f3e6`,.055,4).of();e.box(2.3,.34,.08,0,3.02,2.9,`#f8f3e6`).box(2.1,.24,.03,0,3.07,2.95,i0).of(`metal`).cylinder(.17,.17,.05,0,3.55,2.9,H,24).of(),e.of(`metal`).rod([0,2.95,1.6],[0,2.6,1.6],.012,U).turned([[.02,.16],[.13,.02],[.12,0],[.02,.14]],0,2.42,1.6,U,18).of(),e.window(.09,.09,0,2.38,1.6);for(let t of[-1,1])Tl(e,t*2.15,.1,3.1,.62,t>0?bl:H)})}var av=1.85,ov=(e,t,n)=>({rooms:[n[0],t[0]],names:[t[1],n[1]],gap:{at:[e,1.4,h0.z],size:[.6,2.1,h0.w]},path:[[e+1.4,av,-7.6,80,-75],[e,av,h0.z,90,-90],[e-1.4,av,-7.6,75,-80]]}),sv=[ov(-5.3,[`classroom`,`To my classroom`],[`hall`,`To the entrance`]),ov(-.1,[`hall`,`To the entrance`],[`workshop`,`To the workshop`]),ov(5.1,[`workshop`,`To the workshop`],[`computers`,`To the computer room`])];function cv(e,t,n,r,i){e.of(`plaster`).box(8,m0,.1,0,0,-4,t).of(`paint`).box(7.9,1.45,.02,0,.06,-3.94,n).box(7.9,.06,.05,0,1.5,-3.93,r).box(7.9,.2,.05,0,0,-3.92,r).box(7.9,.1,.1,0,4.4,-3.92,r);for(let[a,o]of[[`left`,-1],[`right`,1]]){let s=i.includes(a)?[[1.85,-3.075],[4.45,1.775]]:[[8,0]];for(let[i,a]of s)e.of(`plaster`).box(.1,m0,i,o*3.98,0,a,t).of(`paint`).box(.02,1.45,i-.1,o*3.92,.06,a,n).box(.05,.06,i-.1,o*3.91,1.5,a,r).box(.05,.2,i-.1,o*3.9,0,a,r);i.includes(a)&&e.of(`plaster`).box(.1,1.1400000000000001,1.7,o*3.98,3.36,-1.3,t),e.of(`paint`).box(.1,.1,7.9,o*3.9,4.4,0,r)}e.of(`gloss`).box(.16,.22,.03,3.4,2.1,-3.93,`#fbf8ef`).box(.05,.09,.03,3.4,2.16,-3.91,`#e6dfce`).of()}var lv=(e,t,n,r=8)=>{let i=8/r;for(let a=0;a<r;a++)for(let o=0;o<r;o++)e.of(`gloss`).box(i-.015,.06,i-.015,-4+i*(a+.5),0,-4+i*(o+.5),(a+o)%2?t:n);e.of(`stone`).box(8,.045,8,0,0,0,`#a89a82`).of()};function uv(e,t,n=1.9,r=1.4,i=1.45){e.window(r,i,t,n,-3.95).of(`paint`).box(r+.2,.08,.2,t,n-.08,-3.86,C1).box(r+.2,.09,.12,t,n+i,-3.89,C1);for(let a of[-1,1])e.box(.09,i,.12,t+a*(r/2+.04),n,-3.89,C1);for(let a=1;a<6;a++)e.of(`metal`).rod([t-r/2+r*a/6,n,-3.87],[t-r/2+r*a/6,n+i,-3.87],.014,U);e.of(`metal`).rod([t-r/2,n+i/2,-3.87],[t+r/2,n+i/2,-3.87],.012,U).of()}function dv({part:e,every:t},n=0,r=.4){e([n,0,r],e=>e.of(`metal`).rod([0,4.05,0],[0,4.5,0],.025,C1).turned([[0,0],[.16,.02],[.19,.09],[.14,.17],[0,.18]],0,3.94,0,C1,24).of());let i=e([n,4,r],e=>{for(let t=0;t<3;t++)e.at(0,0,0,t*120,e=>e.of(`metal`).box(.36,.015,.07,.3,0,0,o0).of(`paint`).box(1.05,.014,.2,.92,.004,0,C1));e.of()});t(e=>i.rotation.y=-e*3.4)}var fv=(e,t,n)=>{e.of(`wood`).rod([t,n,-3.95],[t,n,-3.86],.36,V,.36,32).of(`paint`).rod([t,n,-3.86],[t,n,-3.85],.31,W,.31,32);for(let r=0;r<12;r++)e.box(.022,.05,.01,t+Math.sin(r*.5236)*.265,n-.025+Math.cos(r*.5236)*.265,-3.845,U);e.of(`metal`).rod([t,n,-3.84],[t-.13,n+.09,-3.84],.013,U).rod([t,n,-3.835],[t+.18,n+.12,-3.835],.009,U).of()},pv=(e,t,n,r=0)=>e.at(t,.06,n,r,e=>{e.of(`wood`).tilted(1.7,.055,.72,0,1.08,0,.12,B).box(1.7,.05,.16,0,1.105,-.42,B).box(1.55,.04,.5,0,.78,-.05,V).box(1.55,.3,.03,0,.72,-.44,V);for(let t of[-1,1])e.box(.06,1.06,.08,t*.76,0,-.4,V).box(.06,.98,.08,t*.76,0,.28,V).box(.06,.07,1.4,t*.76,.1,.25,V).box(.06,.62,.08,t*.76,0,.9,V);e.box(1.7,.05,.36,0,.62,.86,B);for(let t of[-1,1])e.of(`gloss`).cylinder(.045,.045,.012,t*.5,1.152,-.42,U,14).of(`wood`);e.of()}),mv=(e,t,n,r,i,a,o,s)=>e.at(t,n,r,o,e=>e.of(`paint`).box(i,.012,a,0,0,0,s).box(i-.02,.04,a-.02,.005,.012,0,W).box(i,.012,a,0,.05,0,s).of()),hv=(e,t,n,r)=>{e.of(`metal`).rod([0,0,-.05],[0,0,.05],t,r,t,40).rod([0,0,-.07],[0,0,.09],t*.24,H,t*.24,20);for(let i=0;i<n;i++){let a=i/n*Math.PI*2;e.rod([Math.cos(a)*t*.98,Math.sin(a)*t*.98,0],[Math.cos(a)*(t+.085),Math.sin(a)*(t+.085),0],.05,r,.034,4)}for(let n=0;n<5;n++)e.rod([Math.cos(n*1.2566)*t*.6,Math.sin(n*1.2566)*t*.6,.045],[Math.cos(n*1.2566)*t*.6,Math.sin(n*1.2566)*t*.6,.056],t*.17,U,t*.17,16);e.of()},gv=(e,t,n,r=0)=>e.at(t,1.18,n,r,e=>{e.of(`gloss`).box(.86,.54,.05,0,.2,-.12,`#22262c`).box(.78,.46,.012,0,.245,-.09,`#101722`).of(`metal`).box(.08,.22,.05,0,0,-.16,`#3b4149`).box(.34,.02,.2,0,0,-.14,`#3b4149`),e.of(`paint`).box(.62,.025,.2,-.02,0,.2,`#2f343b`);for(let t=0;t<4;t++)for(let n=0;n<11;n++)e.box(.04,.012,.03,-.29+n*.054,.025,.13+t*.043,`#59616b`);e.of(`gloss`).pillow(.07,.04,.12,.42,.02,.2,`#2f343b`,0,.9).of()}),_v=(e,t,n,r)=>{e.of(`metal`);for(let r=0;r<4;r++)e.at(t,.06,n,45+r*90,e=>e.rod([0,0,.27],[0,.66,.18],.022,o0));e.of(`fabric`).cylinder(.25,.25,.07,t,.7,n,r,26).of()},vv=(e={})=>new h({vertexColors:!0,...e}),yv=e=>(e.children.forEach(e=>e.castShadow=e.receiveShadow=!1),e),bv=e=>({id:e,at:[l0[e],f0,u0],scale:p0}),xv={wall:`#ffffff`,finish:c0,ways:sv,entry:{gate:{at:[6.6,3.4,18.4],look:[5.3,1.9,6],over:[-22,26]},in:[[5.45,2.1,12.4,4],[5.45,2,6.5,4],[5.3,1.95,1.6,12],[4.1,1.9,-.55,50],[1.6,1.9,-1,66],[-.9,2,-.95,42],[-2.5,2.1,-2.1,6],[-2.7,1.95,-4.3,0],[-2.7,av,-5.7,0]],out:[[-2.4,av,-6.4,100],[-2.7,av,-5.6,178],[-2.7,2,-3.4,180],[-2.4,2.1,-1.1,205],[-.2,2.5,1.6,215],[-1.6,5,9,330]],front:-4.95,door:[-2.7,2.6,-1.7],view:{target:[1.1,.6,.4],size:[25.5,18],from:[-.36,.62,1],room:[4.2,2.6]}},yard:{flags:{at:[w0[0],2.4,w0[2]],size:[3.4,5.2,1.2],alive:function({part:e,every:t,sound:n}){let r=C0.map(([t,n,r,i])=>{let a=Array.from({length:7},(t,i)=>e([0,0,0],e=>e.of(`fabric`).box(.17,.66,.012,.08,0,0,n).box(.17,.07,.016,.08,0,0,r).box(.17,.07,.016,.08,.59,0,r).box(i===6?.06:.001,.66,.016,.135,0,0,r).of()));return{x:t,high:i-.78,pieces:a,up:1}}),i=e=>r.forEach((t,n)=>{let[r,i]=[t.x+.04,0];t.pieces.forEach((a,o)=>{let s=Math.sin(e*2.6-o*.85+n*1.3)*(.12+o*.075);a.position.set(r,-1.4+(t.high-.9)*t.up-o*.012,i),a.rotation.y=s,r+=Math.cos(s)*.158,i-=Math.sin(s)*.158})});return i(.6),t(i),{press(){return n.ping(),e=>(r.forEach((t,n)=>t.up=e===1/0?1:1-f.smoothstep(e,0,1.4)+f.smoothstep(e,1.8+n*.5,4.6+n*.5)),e<5.8)},say:()=>`Raise them again`}}}},rooms:[{...bv(`hall`),shell(e){cv(e,`#f6e7c8`,`#d98d57`,i0,[`left`,`right`]),lv(e,`#eadfc8`,`#8c3a3c`),e.of(`wood`).box(2.7,.75,.62,-1.55,.06,-3.58,B).box(2.8,.07,.7,-1.55,.81,-3.56,V).box(2.7,2,.05,-1.55,.88,-3.88,`#7f2c3c`).box(2.8,.09,.7,-1.55,2.88,-3.56,V);for(let t of[-2.87,-1.55,-.23])e.box(.07,2,.07,t,.88,-3.28,B);for(let t of[-2.2,-.9])for(let n of[.18])e.box(1.18,.5,.03,t,n,-3.26,`#a8703f`).of(`metal`).globe(.03,t+.45,.45,-3.22,H).of(`wood`);e.box(2.62,.05,.5,-1.55,1.86,-3.6,B);for(let[t,n]of[-2.6,-2.05,-1.55,-1,-.5].entries())for(let r of[.88,1.91]){let i=.62+(t*7+(r>1?3:0))%4*.13,a=(t+ +(r>1))%3?H:G;e.of(`wood`).cylinder(.13*i,.16*i,.13*i,n,r,-3.6,U,20).of(`metal`).turned([[.1,0],[.05,.05],[.028,.2],[.06,.28],[.15,.42],[.2,.72],[.19,.72],[.13,.42],[0,.32]].map(([e,t])=>[e*i,t*i]),n,r+.13*i,-3.6,a,26);for(let t of[-1,1])e.tube([[n+t*.17*i,r+.76*i,-3.6],[n+t*.31*i,r+.72*i,-3.6],[n+t*.27*i,r+.56*i,-3.6],[n+t*.13*i,r+.52*i,-3.6]],.016*i,a)}e.of(),fv(e,.45,3.4),e.of(`wood`).box(.5,.07,2.4,-3.45,.72,2,B);for(let t of[1,3])e.box(.44,.68,.08,-3.45,.06,t,V);e.box(.06,.12,2.4,-3.72,1.15,2,B).of(),Tl(e,3.4,.06,2.9,1.05),e.of(`fabric`).box(1.9,.03,.8,0,.06,2.7,`#6b4630`).box(1.7,.036,.6,0,.06,2.7,`#a8855a`).of();for(let t=0;t<3;t++){e.of(`wood`).box(.86,.62,.05,-2.6+t*1.02,3.12,-3.92,V).of(`paint`).box(.74,.5,.02,-2.6+t*1.02,3.18,-3.89,`#dcd3bd`).box(.66,.2,.01,-2.6+t*1.02,3.42,-3.875,`#a9c4cc`).box(.66,.12,.01,-2.6+t*1.02,3.2,-3.875,`#9a8a62`);for(let n=0;n<7;n++)e.box(.055,.13,.01,-2.86+t*1.02+n*.087,3.2800000000000002,-3.87,C1).globe(.022,-2.86+t*1.02+n*.087,3.44,-3.87,`#8a5b3e`);e.of()}},alive:e=>dv(e),things:{notices:{at:[2.15,1.6,-3.9],build(e){e.of(`wood`).box(2.2,1.5,.06,0,0,0,V).of(`fabric`).box(2.04,1.34,.03,0,.08,.03,`#3f6b52`).of(`paint`),[[-.72,.72,.46,.58,W,-2],[-.14,.62,.5,.66,`#f2dd9a`,1],[.46,.76,.42,.5,`#cfe3ea`,2],[.82,.24,.32,.42,W,-3],[-.62,.18,.56,.38,`#f0c3c9`,2],[.24,.16,.62,.4,W,-1]].forEach(([t,n,r,i,a,o],s)=>{e.box(r,i,.008,t,n,.066+s*.001,a).of(`gloss`).globe(.03,t+o*.01,n+i-.05,.085,[yl,_l,H][s%3]).of(`paint`).box(r*.7,.03,.004,t,n+i-.15,.074+s*.001,i0);for(let a=0;a<Math.floor((i-.2)/.06);a++)e.box(r*(a%3==2?.5:.78),.012,.004,t-(a%3==2?r*.14:0),n+i-.22-a*.055,.074+s*.001,`#8a877e`)}),e.of()}},bell:{at:[2.95,.06,.55],build(e){for(let t of[-.55,.55])e.of(`wood`).box(.13,2.5,.13,t,0,0,V).box(.16,.12,.9,t,0,0,V).tilted(.08,.75,.08,t,.36,.24,-.62,B).tilted(.08,.75,.08,t,.36,-.24,.62,B);e.box(1.4,.15,.17,0,2.5,0,B).of(`metal`).box(.18,.1,.22,0,2.42,0,U).of()},swing:{at:[0,2.44,0],build(e){e.cylinder(.035,.035,.22,0,-.22,0,U,12).turned([[.44,0],[.46,.03],[.36,.16],[.29,.4],[.27,.55],[.17,.66],[0,.69]],0,-.88,0,`#c08a2e`,36).turned([[.375,0],[.38,.02],[.35,.05]],0,-.72,0,`#e3b04a`,36).globe(.09,0,-.9,0,U).rod([0,-.9,0],[.02,-1.55,.02],.016,`#e9dcc0`).globe(.045,.02,-1.56,.02,yl)}}},bat:{at:[-3.45,.06,.1],turn:70,look:40,build(e){e.at(0,0,0,0,e=>{e.of(`wood`).tilted(.3,1.12,.09,0,.6,0,-.17,`#e0c48f`).tilted(.05,1.05,.05,0,.62,-.055,-.17,`#d2b27a`).of(`fabric`).rod([0,1.13,-.09],[0,1.68,-.185],.036,`#2f5f9a`,.034,14);for(let t=0;t<9;t++)e.rod([0,1.18+t*.055,-.098-t*.0095],[0,1.195+t*.055,-.1-t*.0095],.041,`#264d7d`,.041,14);e.of(`paint`).tilted(.2,.26,.004,0,.82,.015,-.17,yl);for(let t of[.36,.5,.64])e.of(`wood`).rod([t,0,-.1],[t,1.42,-.16],.03,`#d9b67c`,.026,14);e.rod([.36,1.44,-.16],[.49,1.44,-.16],.018,B).rod([.51,1.44,-.16],[.64,1.44,-.16],.018,B),e.of(`gloss`).globe(.1,-.32,.1,.22,`#a32a26`).of(`fabric`).tube(Array.from({length:13},(e,t)=>[-.32+Math.cos(t*.5236)*.101,.1+Math.sin(t*.5236)*.101,.22]),.006,W,30).of()})}}}},{...bv(`classroom`),shell(e){cv(e,`#f3ecd8`,`#8fb3a6`,`#4f7f74`,[`right`]),lv(e,`#9c4a3a`,`#a4513f`,4);for(let t of[-3,3.02])t<0&&uv(e,t,1.9,1.15);e.of(`wood`).box(1.7,.07,.86,2.45,1.16,-2.75,B).box(1.55,.6,.05,2.45,.56,-2.4,V);for(let t of[1.7,3.2])for(let n of[-3.08,-2.42])e.box(.09,1.1,.09,t,.06,n,V);[`#b8322a`,`#4f7472`,`#d9a441`,`#3a5a80`,`#7a2238`].forEach((t,n)=>mv(e,2.95+n%2*.03,1.23+n*.062,-2.85,.4,.52,n*4-8,t)),ou(e,1.92,1.23,-2.6,W,null);for(let t=0;t<4;t++)e.of(`wood`).rod([1.92+(t-1.5)*.03,1.25,-2.6],[1.9+(t-1.5)*.07,1.6,-2.62],.012,[yl,H,vl,_l][t]).of();for(let[t,n]of[[-2.35,0],[-2.35,2.3],[.1,0],[2.5,2.3]])pv(e,t,n);mv(e,-2.7,1.2,0,.36,.48,6,`#3a5a80`),mv(e,.4,1.2,0,.36,.48,-5,`#4f7472`),mv(e,-2,1.2,2.3,.36,.48,4,i0),mv(e,2.7,1.2,2.32,.36,.48,-8,`#d9a441`),fv(e,2.9,3.75);for(let t=0;t<12;t++)e.of(`paint`).box(.26,.3,.01,-2.05+t*.33,3.86,-3.93,[`#f2dd9a`,`#cfe3ea`,`#f0c3c9`,`#d5e4c3`][t%4]).box(.13,.03,.006,-2.05+t*.33,3.9+t%3*.07,-3.92,vl).box(.03,.17,.006,-2.09+t*.33+t%4*.025,3.92,-3.92,vl).of();e.of(`paint`).box(.02,1.25,1.7,-3.9,2.1,.6,W).of(`wood`).rod([-3.88,3.36,-.3],[-3.88,3.36,1.5],.03,V).rod([-3.88,2.08,-.3],[-3.88,2.08,1.5],.03,V).of(`paint`),e.box(.01,1.1,1.55,-3.885,2.18,.6,`#9fcfe0`).pillow(.02,.62,.36,-3.88,2.7,.62,`#9dc27a`,0,.95).pillow(.024,.26,.2,-3.876,2.58,.62,`#d9b86a`,0,.95).of(),e.of(`wood`).box(.5,.06,1.7,-3.66,.62,3.05,B).box(.5,.06,1.7,-3.66,1.16,3.05,B).box(.5,1.2,.06,-3.66,.06,2.2,B).box(.5,1.2,.06,-3.66,.06,3.9,B).of();for(let t=0;t<9;t++)e.of(`paint`).box(.34,.3+t%3*.05,.1,-3.64,.68,2.36+t*.13,[`#3a5a80`,`#b8322a`,`#4f7472`,`#d9a441`][t%4]).of()},alive:e=>dv(e,0,.8),sun:[{at:[-3,1.9,-3.82],size:[1.15,1.45],reach:[1.7,-2.2,3.4]}],things:{board:{at:[-.2,1.75,-3.9],build(e){e.of(`wood`).box(3.9,1.95,.07,0,0,0,B).of(`paint`).box(3.7,1.75,.03,0,.1,.035,`#2c473e`).of(`wood`).box(3.8,.06,.2,0,-.05,.1,B).of(),e.of(`fabric`).box(.32,.1,.12,1.45,.01,.12,`#c9bda4`).of(`paint`);for(let[t,n]of[[-1.2,a0],[-.95,`#f2dd9a`],[-.74,`#f0c3c9`]])e.rod([t,.03,.12],[t+.14,.03,.13],.018,n,.018,10);for(let t=0;t<4;t++)e.box(.75-t%3*.16,.022,.006,-1.35-t%3*.08,1.62-t*.13,.067,`#8fa89d`);e.of()},sketch(e){let t=(t,n,r,i,a=a0)=>e.box(r,i,.008,t,n,.07,a);t(.1,.4,3.2,.028);for(let[e,n,r]of[[-1.05,.46,.38],[-.38,.34,.78],[.12,.38,.5],[.72,.46,.3]]){t(e-n/2,.4,.024,r),t(e+n/2,.4,.024,r),t(e,.4+r,n+.024,.024);for(let i=0;i<Math.floor(r/.2);i++)for(let r of[-1,1])t(e+r*n*.22,.47+i*.18,.07,.08,`#f2dd9a`)}t(1.4,.4,.024,.85),t(1.52,.4,.024,.85),t(1.46,1.25,.2,.12,`#f2dd9a`);for(let e=0;e<5;e++)t(-1.2+e*.64,.22+e%2*.06,.36,.02,`#8fc3cf`);e.rod([.72,1.5,.066],[.72,1.5,.076],.13,`#f2dd9a`,.13,20);for(let t=0;t<8;t++)e.rod([.72+Math.cos(t*.785)*.18,1.5+Math.sin(t*.785)*.18,.072],[.72+Math.cos(t*.785)*.25,1.5+Math.sin(t*.785)*.25,.072],.01,`#f2dd9a`,.01,4)}},desk:{at:[.1,0,2.3],build(e){pv(e,0,0),e.at(-.35,1.2,0,4,e=>{for(let t of[-1,1])e.of(`paint`).pillow(.34,.05,.46,t*.165,0,0,W,.12,.35);for(let t=0;t<6;t++)for(let n of[-1,1])e.box(.22,.004,.012,n*.17,.028-(t-2.5)*.007,-.15+t*.055,`#8a94a5`);e.of(`wood`).rod([.2,.05,-.1],[.34,.04,.16],.012,H).of()}),e.of(`metal`).soft(.42,.06,.16,.38,1.18,-.2,`#3f86a0`,.3).of(`paint`).tilted(.3,.012,.03,.4,1.165,.1,.12,`#e08a4f`).tilted(.03,.012,.24,.27,1.165,0,.12,`#e08a4f`).of(),e.of(`fabric`).soft(.56,.68,.32,.42,.72,.86,`#2d5378`,.35).soft(.44,.3,.13,.42,.76,1.06,`#254563`,.35).tube([[.3,1.36,.86],[.36,1.48,.86],[.48,1.48,.86],[.54,1.36,.86]],.022,U).of(`metal`).box(.05,.05,.02,.42,.96,1.13,H).of()}},globe:{at:[2.2,1.23,-2.95],build(e){e.of(`wood`).turned([[0,0],[.17,0],[.18,.03],[.05,.06],[.03,.12]],0,0,0,V,24).of(`metal`).tube(Array.from({length:11},(e,t)=>[Math.sin(.41+t*.314)*.31,.44+Math.cos(.41+t*.314)*.31,0]),.014,H,30).of()},alive({part:e,every:t}){let n=e([0,.44,0],e=>{e.of(`gloss`).globe(.27,0,0,0,`#4f93ad`).of(`paint`);for(let[t,n,r,i,a]of[[.3,.45,.24,.2,`#8aa858`],[1,.05,.2,.28,`#c2a35c`],[1.5,.75,.42,.2,`#8aa858`],[2.25,.2,.17,.17,`#a9b463`],[2.9,-.45,.2,.13,`#c98a4f`],[4.2,.6,.3,.22,`#8aa858`],[4.75,-.3,.2,.3,`#7f9f50`],[0,1.4,.2,.2,W],[0,-1.45,.26,.26,W]])e.pillow(r,i,r*.7,Math.cos(t)*Math.cos(n)*.205,Math.sin(n)*.215,Math.sin(t)*Math.cos(n)*.205,a,0,.95);e.of()});n.rotation.z=-.41;let r=0,i=0,a=0;return t(e=>{let t=Math.min(.1,Math.max(0,e-a));a=e,i*=Math.exp(-t*.7),r+=t*(.15+i),n.rotation.y=r}),{press:()=>{i=7},say:()=>`Spin it again`}}}}},{...bv(`workshop`),shell(e){cv(e,`#e7ecea`,`#6f97a8`,`#33566a`,[`left`,`right`]),lv(e,`#8d9290`,`#959a97`,4),e.of(`paint`).box(2.7,.012,.08,2.4,.06,-1.35,`#e8b52c`).box(.08,.012,2.5,1.05,.06,-2.6,`#e8b52c`),uv(e,.35,2.3,1.1,1.2),e.of(`wood`).box(3.1,.14,1.3,-1.3,1.08,1.5,B).box(2.9,.08,1.05,-1.3,.32,1.5,V);for(let t of[-2.7,.1])for(let n of[.98,2.02])e.box(.15,1.05,.15,t,.06,n,V);e.of(`metal`).box(.3,.16,.34,-2.45,1.22,1.75,s0).box(.34,.24,.1,-2.45,1.32,1.92,s0).box(.34,.24,.1,-2.45,1.32,2.12,s0).rod([-2.45,1.38,2.1],[-2.45,1.38,2.36],.03,G).rod([-2.6,1.38,2.34],[-2.3,1.38,2.34],.014,G),e.of(`wood`);for(let t of[1.25,1.6]){e.box(1.35,.035,.035,-.8,1.25,t,`#d9b67c`).box(1,.035,.035,-.8,1.6,t,`#d9b67c`);for(let n=0;n<6;n++)e.rod([-1.45+n*.26,n%2?1.6:1.26,t],[-1.19+n*.26,n%2?1.26:1.6,t],.014,`#cfa669`)}for(let t=0;t<7;t++)e.box(.05,.02,.38,-1.4+t*.2,1.285,1.425,`#e2c48d`);e.soft(.42,.1,.12,-1.75,1.22,1.25,`#8a5430`,.3).of(`metal`).box(.4,.02,.11,-1.75,1.22,1.25,G).of(`wood`);for(let t=0;t<12;t++)e.tube([[0,0,0],[.03,.03,.01],[.05,.01,.03],[.03,0,.05]].map(([e,n,r])=>[-2.1+t%4*.13+e,1.225+n,1.08+t%3*.13+r]),.006,`#e6cf9f`,8);e.of(),_v(e,-.6,2.75,yl),_v(e,-2,2.8,vl);for(let[t,n]of[[-.75,`#2f6fae`],[-.4,`#e8b52c`]])e.of(`paint`).rod([t,3.55,-3.94],[t,3.55,-3.92],.15,n,.15,28).box(.13,.05,.01,t,3.52,-3.915,W).of();for(let[t,n]of[[1.3,`#e8b52c`],[1.85,W],[2.4,`#e8b52c`]])e.of(`metal`).rod([3.93,2.7,t],[3.78,2.7,t],.014,U).of(`gloss`).turned([[.24,0],[.2,.02],[.18,.12],[.1,.2],[0,.22]],3.72,2.46,t,n,24).of();e.of(`gloss`).cylinder(.13,.13,.62,3.6,.5,3.1,yl,22).turned([[.13,0],[.09,.08],[.04,.12]],3.6,1.12,3.1,yl,22).of(`metal`).box(.05,.08,.2,3.6,1.24,3.1,U).tube([[3.6,1.26,3.18],[3.6,1.2,3.34],[3.6,.8,3.32]],.018,U).box(.3,.44,.3,3.6,.06,3.1,`#59616b`).of(),e.at(-3.35,.06,2.6,65,e=>{e.of(`wood`).tilted(1.3,.9,.04,0,1.55,0,-.35,`#d9b67c`).of(`paint`).tilted(1.12,.74,.006,0,1.558,.026,-.35,`#2e5f91`).of(`wood`);for(let t of[-1,1])e.rod([t*.5,0,.3],[t*.45,1.5,0],.03,V).rod([t*.5,0,-.4],[t*.45,1.5,-.02],.03,V);e.of(`paint`).tilted(.7,.012,.004,-.05,1.66,-.006,-.35,W).tilted(.7,.012,.004,-.05,1.46,.067,-.35,W).tilted(.012,.21,.004,-.4,1.56,.03,-.35,W).tilted(.012,.21,.004,.3,1.56,.03,-.35,W).of()})},alive:e=>dv(e,0,.8),things:{wheels:{at:[-2.35,0,-3.84],build(e){e.of(`wood`).box(2.6,2,.07,0,1.35,0,`#b98a55`).box(2.7,.07,.12,0,1.3,.02,V).box(2.7,.07,.12,0,3.35,.02,V).of(`metal`);for(let[t,n]of[[-.4,2.35],[.58,2.67],[.22,1.63]])e.rod([t,n,0],[t,n,.1],.06,U,.06,16);for(let t=0;t<4;t++)e.rod([-1.12+t*.13,1.55,.06],[-1.12+t*.13,1.8+t*.04,.06],.02,G).rod([-1.12+t*.13,1.83+t*.04,.045],[-1.12+t*.13,1.83+t*.04,.075],.05,G,.05,6);e.of()},alive:function({part:e,every:t,sound:n}){let r=[[0,0,.52,16,G],[.98,.32,.35,11,`#c98a3a`],[.62,-.72,.3,9,`#7f9aa6`]].map(([t,n,r,i,a])=>({g:e([t-.4,n+2.35,.14],e=>hv(e,r,i,a)),teeth:i})),i=!0,a=.4,o=0,s=0;return t(e=>{let t=Math.min(.1,Math.max(0,e-s));s=e,a+=(+!!i-a)*Math.min(1,t*1.6),o+=a*t*.8,r.forEach(({g:e,teeth:t},n)=>e.rotation.z=(n?-1:1)*o*16/t+n*.17)}),{press:()=>{i=!i,n.step()},say:()=>i?`Stop the wheels`:`Set them turning`}}},drill:{at:[2.3,.06,-3],build(e){e.of(`metal`).box(1.1,.7,.8,0,0,0,`#59616b`).box(1.2,.07,.9,0,.7,0,o0).box(.62,.07,.62,0,.77,.08,s0).rod([0,.8,-.18],[0,2.3,-.18],.075,G,.075,22).box(.5,.05,.42,0,1.18,.16,s0).rod([0,1.2,-.18],[0,1.3,-.18],.13,s0,.13,20),e.of(`gloss`).soft(.44,.42,.78,0,1.84,.02,s0,.25).soft(.5,.17,.86,0,2.24,0,`#3f6a5f`,.3).of(`metal`).cylinder(.16,.16,.34,0,2.02,-.52,o0,20),e.of(`gloss`).rod([.12,1.98,.41],[.12,1.98,.44],.035,`#3fae5a`,.035,14).rod([-.12,1.98,.41],[-.12,1.98,.45],.045,yl,.045,16),e.of(`wood`).box(.34,.09,.2,0,1.23,.2,`#d9b67c`).of()},alive:function({part:e,every:t,sound:n}){let r=e([0,1.74,.22],e=>{e.of(`metal`).rod([0,.18,0],[0,-.02,0],.05,G).rod([0,0,0],[0,-.14,0],.075,o0,.045,18).rod([0,-.13,0],[0,-.42,0],.017,G,.012);for(let t=0;t<6;t++)e.box(.04,.012,.018,0,-.38+t*.045,0,U);e.of()}),i=e([.24,1.86,.12],e=>{for(let t=0;t<3;t++)e.of(`metal`).rod([0,0,0],[.05,Math.cos(t*2.094)*.3,Math.sin(t*2.094)*.3],.014,G).of(`gloss`).globe(.035,.05,Math.cos(t*2.094)*.3,Math.sin(t*2.094)*.3,U);e.of()}),a=0,o=0;return t(e=>{r.rotation.y+=a*Math.min(.1,Math.max(0,e-o))*30,o=e}),{press(){return n.purr(),e=>{let t=f.smoothstep(e,.4,1.5)*(1-f.smoothstep(e,2.4,3.4));return a=e<3.6?f.smoothstep(e,0,.5)*(1-f.smoothstep(e,3,3.6)):0,r.position.y=1.74-.24*t,i.rotation.x=t*1.9,e<3.7}},say:()=>`Drill again`}}},tools:{at:[3.86,1.75,1.75],turn:-90,look:-60,build(e){e.of(`wood`).box(.001,.001,.001,0,0,0,B),e.box(1.9,.62,.34,0,-1.1,.12,yl).of(`metal`);for(let t=0;t<3;t++)e.box(1.8,.16,.02,0,-1.07+t*.2,.3,`#a82f2a`).box(.5,.025,.04,0,-.95+t*.2,.32,G);e.of(`gloss`).rod([-.5,-.26,.12],[.16,-.26,.12],.2,`#3f6a8a`,.2,28).of(`metal`);for(let t=0;t<9;t++)e.rod([-.46+t*.07,-.26,.12],[-.43+t*.07,-.26,.12],.215,`#355c79`,.215,28);e.rod([.16,-.26,.12],[.3,-.26,.12],.15,`#c0703a`,.13,24).rod([.28,-.26,.12],[.56,-.26,.12],.035,G,.035,16).box(.6,.06,.3,-.17,-.48,.12,U).of()}}}},{...bv(`computers`),shell(e){cv(e,`#eef3f4`,`#9db9d3`,`#3f5f86`,[`left`]),lv(e,`#dfe3e2`,`#cfd6d8`),uv(e,2.95,2.1,1.2,1.3);let t=(t,n,r,i)=>{e.of(`wood`).box(r,.06,i,t,1.12,n,`#c99a62`).of(`metal`);for(let a of[-1,1])for(let o of[-1,1])e.box(.06,1.08,.06,t+a*(r/2-.08),.06,n+o*(i/2-.08),`#59616b`);e.of(`paint`).box(r-.2,.3,.02,t,.8,n-i/2+.06,`#8fa3b3`).of()};t(1.4,-3.3,4.6,.95),t(-1.1,1.5,3.4,.95);for(let t of[1.5,2.9])gv(e,t,-3.35);for(let t of[-1.95,-.3])gv(e,t,1.45);for(let[t,n,r]of[[.2,-2.35,vl],[1.5,-2.3,_l],[2.9,-2.35,vl],[-1.95,2.55,_l],[-.3,2.5,vl]])_v(e,t,n,r);e.of(`metal`).box(2,1.25,.05,-2.4,1.95,-3.92,G).of(`gloss`).box(1.88,1.13,.02,-2.4,2.01,-3.885,`#fbfcfa`).of(`paint`);for(let[t,n,r,i,a]of[[-2.4,2.84,.46,.18,`#2f6fae`],[-2.4,2.46,.5,.2,`#c43a33`],[-2.95,2.12,.4,.18,`#2f7a4c`],[-1.85,2.12,.4,.18,`#2f7a4c`]])e.box(r,.02,.006,t,n,-3.87,a).box(r,.02,.006,t,n+i,-3.87,a).box(.02,i,.006,t-r/2,n,-3.87,a).box(.02,i,.006,t+r/2,n,-3.87,a).box(r*.5,.02,.006,t,n+i/2,-3.87,U);e.box(.018,.18,.006,-2.4,2.66,-3.87,U);for(let t of[-1,1])e.box(.3,.018,.006,-2.4+t*.4,2.55,-3.87,U).box(.018,.25,.006,-2.4+t*.55,2.3,-3.87,U);for(let[t,n]of[U,yl,`#2f6fae`].entries())e.rod([-2.9+t*.2,1.97,-3.84],[-2.76+t*.2,1.97,-3.84],.018,n,.018,10);e.of(),e.of(`wood`).box(1.7,.05,.42,-2.4,1.1,-3.68,`#c99a62`).box(1.7,.05,.42,-2.4,.3,-3.68,`#c99a62`);for(let t of[-3.23,-1.57])e.box(.05,1.06,.42,t,.06,-3.68,`#c99a62`);e.of(),ru(e,-3.16,-1.64,.35,-3.72,.6),e.of(`gloss`).soft(1.5,.42,.34,.9,3.75,-3.76,`#f7f8f7`,.25).of(`paint`).box(1.3,.03,.02,.9,3.82,-3.585,`#b9c1c6`).box(.05,.02,.01,1.5,3.98,-3.585,`#6fe08a`).of(),fv(e,2.95,3.85),wl(e,3.4,.06,2.9,1,`#e9e2d2`),e.of(`leaf`).fronds(14,1.5,.18,3.4,.5,2.9,ml).of()},alive(e){dv(e,0,1);let{part:t}=e,n=vv();for(let[e,r,i]of[[1.5,-3.35,0],[2.9,-3.35,1],[-1.95,1.45,2],[-.3,1.45,3]])yv(t([e,1.18,r],e=>{if(e.box(.76,.44,.004,0,.255,-.078,[`#24507c`,`#1b2230`,`#2f6d5f`,`#24507c`][i]),i===1)for(let t=0;t<6;t++)e.box(.2+t*5%4*.08,.025,.004,-.3+t*5%4*.04+.1,.62-t*.055,-.074,[`#58d0c8`,`#f2c14e`,`#d8487f`][t%3]);else for(let t=0;t<4;t++)e.box(.12,.1,.004,-.25+t*.165,.32+t*i%3*.09,-.074,[`#f2c14e`,`#f7f1e2`,`#7fd0c4`,`#e08a4f`][t])},n))},sun:[{at:[2.95,2.1,-3.82],size:[1.2,1.3],reach:[-1.6,-2.3,3.4]}],things:{computer:{at:[.05,0,-3.4],build(e){e.of(`gloss`).soft(.92,.24,.72,0,1.18,0,`#d8d0bb`,.12).soft(.84,.7,.42,0,1.44,.06,`#e0d8c4`,.12).soft(.6,.5,.4,0,1.52,-.26,`#cdc5af`,.2).box(.68,.52,.02,0,1.55,.27,`#3a3f3c`).box(.62,.46,.012,0,1.6,.279,`#10231a`),e.of(`paint`).box(.26,.02,.012,.2,1.3,.362,U).box(.26,.06,.008,.2,1.24,.362,`#bdb49d`).box(.03,.03,.01,-.34,1.25,.363,`#6fe08a`).tilted(.86,.045,.28,0,1.2,.52,.1,`#d8d0bb`);for(let t=0;t<4;t++)for(let n=0;n<13;n++)e.box(.046,.022,.044,-.36+n*.06,1.222-t*.006,.42+t*.06,n*t%5==4?`#b9b09a`:`#f3edde`);e.of()},alive:function({part:e,every:t}){let n=[`#7ee29a`,`#cfe8d6`,`#f2c14e`,`#7ee29a`,`#cfe8d6`],r=[[0,.36],[.05,.44],[.1,.3],[.05,.4],[0,.2]].map(([t,r],i)=>yv(e([-.3+t,2.02-i*.085,.292],e=>e.box(r,.03,.006,r/2,0,0,n[i]),vv())));t(e=>{let t=e*.8%(r.length+4);r.forEach((e,n)=>e.scale.x=f.clamp(t-n,.001,1))})}},network:{at:[3.55,.06,.4],turn:-90,look:-55,build(e){e.of(`metal`).box(1,1.9,.5,0,0,0,`#2b3036`).box(.88,1.74,.03,0,.08,.24,`#3b4149`);for(let t=0;t<4;t++)e.box(.84,.24,.03,0,.2+t*.42,.25,`#1d2126`).box(.3,.02,.01,.2,.4+t*.42,.268,o0);for(let t=0;t<6;t++)e.of(`fabric`).tube([[-.36+t*.13,1.08,.27],[-.32+t*.13,.98,.38],[-.3+t*.12,.8,.36],[-.36+t*.13,.68,.27]],.016,[yl,`#2f6fae`,H,`#2f7a4c`,yl,`#2f6fae`][t],16).of(`metal`);e.of()},alive:function({part:e,every:t}){let n=Array.from({length:12},(t,n)=>yv(e([-.36+n%6*.13,1.13+Math.floor(n/6)*.42,.262],e=>e.box(.045,.03,.012,0,0,0,n%5?`#6fe08a`:`#ffc14d`),vv())));t(e=>n.forEach((t,n)=>t.visible=Math.sin(e*(3.1+n%4*1.7)+n*2.3)>-.25))}}}}]},Sv={home:function(e){e.box(12.6,.12,12.6,0,0,0,Sl);for(let[t,n]of[5.6,4.78,3.95].entries())e.at(2.1+(t%2?.1:-.06),.09,n,[4,-7,3][t],e=>e.of(`stone`).soft(1.3-t*.07,.09,.66,0,0,0,gl,.5).of());for(let t=0;t<46;t++){let[n,r]=[(e.random()-.5)*11.6,3.4+e.random()*2.4];Math.abs(n-2.1)>.95&&e.of(`leaf`).fronds(5,.2+e.random()*.14,.03,n,.1,r,t%3?`#6d9443`:`#8aae54`,1.3).of()}e.box(5.6,.35,7,-2.8,0,-1.6,gl).box(5.4,6,.16,-2.8,.35,-4.95,z).box(.16,6,6.7,-5.4,.35,-1.55,z);let[t,n]=[T_.z+T_.w/2,T_.z-T_.w/2];e.box(.16,6,n+4.9,-.12,.35,(n-4.9)/2,z).box(.16,6,w_-t,-.12,.35,(w_+t)/2,z);for(let[r,i]of[[.35,3.44],[3.44,6.35]]){e.box(.16,i-r-T_.h,T_.w,-.12,r+T_.h,T_.z,z).box(.49,.12,T_.w+.22,-.07,r+T_.h-.02,T_.z,B).box(.42,.03,T_.w,-.07,r,T_.z,V);for(let i of[t+.04,n-.04])e.box(.47,T_.h-.02,.1,-.065,r,i,B)}e.box(5.4,.12,4.47,-2.8,3.23,-2.665,pl).box(5.4,.12,.525,-2.8,3.23,1.54,pl).box(4.29,.12,1.705,-2.245,3.23,.4225,pl),e.box(5.4,.12,6.7,-2.8,6.25,-1.55,pl),e.roof(6.4,2.3,8.4,-2.8,6.35,-1.6,fl);let r=Math.atan2(2.3,4.2);for(let t=0;t<17;t++)e.of(`stone`).rod([-5.98+t*.385,8.6,-1.6],[-5.62+t*.385,8.62,-1.6],.15,`#a94726`,.165,14).of();for(let t of[2.56,-5.76])e.of(`paint`).box(6.4,.2,.06,-2.8,6.2,t,W).of(`metal`).rod([-6.02,6.3,t+Math.sign(t)*.09],[.42,6.3,t+Math.sign(t)*.09],.075,`#8d969b`).of();for(let t of[-6.01,.41])for(let n of[-1,1])e.of(`paint`).tilted(.06,.2,4.72,t,7.42,-1.6+n*2.1,n*r,W).of();e.of(`metal`).tube([[.3,6.25,-5.8],[.3,6.05,-5.5],[.02,5.9,-5.1],[.02,5.6,-5.08],[.02,.3,-5.08]],.05,`#8d969b`,40).of();for(let t of[.3,.62]){let[n,i]=[8.65-2.3*(1-t),-1.6+4.2*(1-t)];for(let t of[-.3,.3])e.of(`metal`).rod([-5.2,n+.02-t*.548,i+t],[-.45,n+.02-t*.548,i+t],.02,G).of();for(let t=0;t<3;t++){let a=-4.4+t*1.6;e.of(`metal`).tilted(1.47,.05,1.07,a,n+.08,i,r,`#b9c1c6`).of(`gloss`).tilted(1.4,.02,1,a,n+.108,i+.015,r,`#1c2d49`);for(let t=1;t<6;t++)e.tilted(.012,.004,1,a-.7+t*.2333,n+.121,i+.021,r,`#7d8ea3`);for(let t=1;t<4;t++)e.tilted(1.4,.004,.012,a,n+.121-(t-2)*.13,i+.021+(t-2)*.238,r,`#7d8ea3`);e.of()}}E_(e,-5.48,1.3,-2,-1),E_(e,-.04,4.5,-3,1),e.box(5.6,.35,7,2.7,0,-1.6,gl).box(5.4,2.9,.16,2.7,.35,-4.95,dl).box(.16,2.9,6.7,5.4,.35,-1.55,dl).box(5.7,.2,7.1,2.7,3.25,-1.6,`#d59a68`);for(let t=0;t<6;t++)e.box(5.4,.01,.04,2.7,3.45,-4.6+t*1.1,`#b87f50`);let i=(t,n)=>e.of(`paint`).turned([[.045,0],[.045,.05],[.026,.08],[.05,.22],[.05,.3],[.024,.44],[.026,.53],[.045,.56],[.045,.62]],t,3.47,n,z,10).of();for(let e=.3;e<=5.2;e+=.27)i(e,1.85);for(let e=-4.8;e<=1.7;e+=.27)i(5.4,e);for(let[t,n]of[[.05,1.85],[5.4,1.85],[5.4,-4.95]])e.of(`plaster`).box(.22,.86,.22,t,3.45,n,z).box(.3,.06,.3,t,4.31,n,z).globe(.11,t,4.46,n,z).of();e.box(5.3,.08,.16,2.72,4.09,1.85,B).box(.16,.08,6.7,5.4,4.09,-1.55,B),Tl(e,4.8,3.45,1.1,.9,bl),Tl(e,.6,3.45,1.1,.75,H),Tl(e,4.8,3.45,-4.4,1.2);for(let t of[.7,4])e.rod([t,3.45,-4.2],[t,5.15,-4.2],.045,B).box(.06,.05,.5,t,5.06,-4.2,B);e.of(`fabric`).tube([[.7,5.1,-4.2],[1.8,5,-4.2],[2.9,5,-4.2],[4,5.1,-4.2]],.01,W),[[1.2,.56,.84,`#b5372a`,2],[1.92,.62,.62,W,3],[2.66,.52,.92,_l,2],[3.38,.62,.68,H,3]].forEach(([t,n,r,i,a])=>{e.hanging(n,r,t,5.03,-4.18,i,a,.035);for(let r of[-1,1])e.of(`wood`).box(.025,.1,.05,t+r*n*.36,4.98,-4.18,`#d8b483`).of(`fabric`)}),e.of();for(let t of[-3.6,-.6])E_(e,5.46,1.25,t,1)},school:function(e){e.box(21.8,.12,21.8,0,0,0,`#93a35e`),e.box(10.2,.03,13.6,-1.2,.115,3.3,t0).box(16,.028,2.2,-2.7,.115,-3.3,t0).box(2.2,.05,13.2,5.4,.115,4.2,n0);for(let t of[2.05,2.35,2.65,2.95])_0(e,-1.2,5.1,t,1.5);for(let t=0;t<5;t++)e.of(`paint`).box(.05,.012,1.5,-4.15+t*.3,.151,5.1,C1);for(let t=0;t<10;t++)for(let n of[4.22,6.58])e.of(`plaster`).cylinder(.07,.085,.32,n,.12,-1.6+t*1.24,C1,10).of(`paint`).cylinder(.075,.075,.06,n,.3,-1.6+t*1.24,U,10);for(let t=0;t<7;t++)e.box(.08,.01,.7,5.4,.166,-1.2+t*1.7,C1);e.of();for(let t=0;t<90;t++){let[n,r]=[(e.random()-.5)*21,(e.random()-.5)*21];n>-6.4&&n<10.4&&r>-4.4||r<-4.4||n<-4.6&&r<4||e.of(`leaf`).fronds(4,.2+e.random()*.12,.03,n,.12,r,t%3?`#6d9443`:`#8aae54`,1.3).of()}v0(e),E0(e)},university:e=>{e.box(12,.8,9,0,0,0,.7).box(11,6,6,0,.8,-1).roof(12,2.4,8.6,0,6.8,.2).box(12,.5,8.6,0,6.5,.2,.7);for(let t=0;t<6;t++)e.cylinder(.35,.4,5.7,-5+t*2,.8,3.6,.9,14);e.windows(5,2,10,2.02,1.8)},offices:e=>e.box(6,15,6,-2.6,0,-1.5).box(5,9.5,5.5,3.4,0,.4,.72).box(1,2.4,1,-3.6,15,-2,.6).windows(3,6,5,1.52,1.2,-2.6,2.3).windows(3,4,4.2,3.17,1.2,3.4,2.1),lab:e=>e.box(11,3.6,8).dome(3.4,-2.2,3.6,0,.88).cylinder(.7,.9,6.5,4,0,-2,.66).cylinder(.7,.9,5,4,0,.4,.66).windows(4,1,9.5,4.02,1.3),"coffee-shop":e=>e.box(6,2.8,4,0,0,-1).roof(7.4,1.5,6,0,2.8,-.4,.56).box(5.6,1,.6,0,0,1.4,.6).cylinder(.1,.1,2.8,-3.2,0,2.2,.5,8).cylinder(.1,.1,2.8,3.2,0,2.2,.5,8).cylinder(.7,.7,.8,-4.6,0,4,.7,14).cylinder(.7,.7,.8,4.4,0,4.4,.7,14).window(4.4,1.2,0,1.2,1.02).cylinder(1.25,.9,.16,0,4.2,-.4,.8,24).cylinder(.95,.62,1.3,0,4.36,-.4,.9,24).box(.5,.14,.18,1.05,5.3,-.4,.9).box(.5,.14,.18,.95,4.75,-.4,.9).box(.14,.69,.18,1.32,4.75,-.4,.9),station:e=>e.box(12,.7,4,0,0,3,.7).box(11,3.8,4,0,0,-1.6).roof(12.6,1.8,7.6,0,4,.2,.58).cylinder(.14,.14,3.4,-5,.7,3.4,.5,8).cylinder(.14,.14,3.4,5,.7,3.4,.5,8).cylinder(.14,.14,3.4,0,.7,3.4,.5,8).windows(5,1,10,.42,1.3),"secret-lair":function(e){e.turned([[gg,.05],[gg,hg],[1.4000000000000001,1],[1.92,1],[2.02,.8899999999999999],[2.3,0],[gg,0]],0,0,0,og,40),e.turned([[2.2,0],[2.2,.16],[3.1,.1],[3.2,0]],0,0,0,sg,28);for(let t=0;t<12;t++)e.at(0,0,0,t*30+15,e=>e.cylinder(.055,.055,.05,0,1,1.72,lg,6));for(let t=-3;t<=3;t++)e.at(0,0,0,t*9,e=>e.tilted(.17,.5,.03,0,.48,2.17,-.29,t%2?ug:dg));for(let t=0;t<24;t++)e.at(0,0,0,t*15+7.5,e=>e.box(.34,.025,.34,0,1,1.66,t%2?cg:ug));e.mesh(new I(1.99,.03,6,48).rotateX(Math.PI/2),0,.83,0,lg).mesh(new I(2.12,.035,6,48).rotateX(Math.PI/2),0,.42,0,lg),e.at(0,0,0,44,e=>{e.box(1,.3,.42,0,0,2.62,cg).box(1,.6,.4,0,0,2.24,cg);for(let[t,n]of[[.3,2.62],[.6,2.24]])for(let r=-3;r<=3;r++)e.box(.05,.016,.32,r*.14,t,n,lg);for(let t of[-1,1])e.tube([[t*.56,0,2.7],[t*.56,1,2.6],[t*.56,1.55,2.05],[t*.56,1.5,1.8],[t*.56,hg,1.76]],.035,dg,18)});for(let t of[80,135,225,280])e.at(0,0,0,t,e=>{e.cylinder(.1,.12,.08,0,1,1.86,ug,12).mesh(new pt(.075,12,8),0,1.14,1.86,1,!0);for(let t of[0,90])e.at(0,1.08,1.86,t,e=>e.mesh(new I(.11,.012,5,16,Math.PI),0,0,0,lg))});e.cylinder(.2,.26,.2,2.35,.05,-1.55,sg,16).cylinder(.1,.1,1.75,2.35,.2,-1.55,cg,16).cylinder(.14,.14,.1,2.35,1.5,-1.55,lg,16);for(let[t,n,r,i]of[[-3,0,.35,78],[-2.88,0,1,66],[-2.55,0,1.6,48],[-2.96,.25,.68,72],[-2.72,.25,1.3,56],[-2.86,.49,.98,64]])e.at(t,n,r,i,e=>e.pillow(.72,.29,.42,0,.14,0,pg,0,.6));e.at(3.05,0,-.45,24,e=>{e.box(.74,.56,.56,0,.06,0,mg);for(let t of[-.3,.3])e.box(.07,.6,.6,t,.04,0,cg);e.tube([[.1,.66,.1],[.3,.7,0],[.12,.72,-.16],[-.12,.7,-.02],[.1,.72,.12]],.03,ug,24)}),e.at(-1.75,0,2.55,24,e=>e.box(.07,1,.05,-.38,0,0,mg).box(.07,1,.05,.38,0,0,mg).box(1.24,.5,.05,0,.6,.03,mg)),e.box(.9,.34,.3,0,hg,-1.72,cg).rod([-.6,1.21,-1.66],[.6,1.21,-1.66],.09,lg),e.at(2.55,0,1.25,-14,e=>{e.cylinder(.34,.4,.14,0,.08,0,sg,16).box(.2,1.3,.16,0,.14,0,cg).tilted(.86,1.06,.2,0,1.72,.05,-.24,cg).tilted(.74,.94,.04,0,1.735,.16,-.24,ug),e.tilted(.96,.05,.42,0,2.27,0,-.24,lg),e.tube([[0,.6,-.08],[-.3,.25,-.25],[-.62,.14,-.62]],.045,ug,14)}),e.cylinder(.24,.24,.8,-2.5,0,-1.5,cg,14).cylinder(.4,.4,.09,-2.5,.86,-1.5,cg,14).cylinder(.12,.4,.12,-2.5,.95,-1.5,cg,14);for(let[t,n,r]of[[-2.9,.9,.24],[-2.6,1.25,.15],[2.4,-1.9,.3],[2.85,-1.5,.17]])e.ball(r,t,r*.5,n,sg)},"clock-tower":function(e){for(let[t,n]of[[6,0],[5.4,.22],[4.8,.44]])e.box(t,.22,t,0,n,0,t_);e.box(3.7,3,3.7,0,.66,0,n_);for(let t=0;t<6;t++)e.box(3.96,.42,3.96,0,.7+t*.49,0,t%2?e_:t_);e.box(4.3,.24,4.3,0,3.64,0,t_).box(4,.18,4,0,3.88,0,e_),e.box(1.5,2.05,.2,0,.66,2,n_).box(1.16,1.8,.16,0,.66,2.1,i_).box(.04,1.8,.04,0,.66,2.19,o_).ball(.05,.14,1.5,2.22,a_).ball(.05,-.14,1.5,2.22,a_),e.box(1.8,.2,.42,0,2.7,2.06,t_);for(let t of[-1.25,1.25])e.rod([t,2.15,1.98],[t,2.25,2.3],.03,o_).box(.2,.3,.2,t,1.92,2.3,o_).window(.14,.2,t,1.97,2.41);e.box(2.9,7,2.9,0,4,0,e_);for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])for(let r=0;r<14;r++)e.box(r%2?.62:.44,.44,r%2?.44:.62,t*(r%2?1.2:1.29),4.06+r*.49,n*(r%2?1.29:1.2),t_);e.box(3.2,.2,3.2,0,7.3,0,t_);for(let t of[0,90,180,270])e.at(0,0,0,t,e=>{u_(e,.72,1.45,4.85,1.46),u_(e,.72,1.45,8.2,1.46);for(let t of[-1.35,-.45,.45,1.35])e.box(.24,.34,.62,t,10.66,1.72,t_).box(.24,.3,.34,t,10.38,1.58,t_);for(let t=-1.95;t<=1.96;t+=.3)e.turned([[.05,0],[.09,.14],[.05,.3],[.05,.46]],t,11.28,2.12,e_,8);e.box(4.4,.12,.24,0,11.74,2.12,t_),e.box(.34,.76,.34,2.12,11.24,2.12,t_).ball(.17,2.12,12.12,2.12,t_),e.box(.42,3.9,.42,1.62,11.24,1.62,t_),e.box(.5,2.5,.5,1.3,16,1.3,e_).box(.62,.16,.62,1.3,17.7,1.3,t_);let t=Array.from({length:19},(e,t)=>[Math.cos(t*Math.PI/18)*1.04,17.34+Math.sin(t*Math.PI/18)*.92]);e.board([[1.1,17.34],[1.1,18.4],[-1.1,18.4],[-1.1,17.34],...[...t].reverse()],.4,1.3,e_),e.box(.3,.42,.52,0,18.05,1.32,t_),e.box(2.2,.1,.12,0,16.55,1.3,o_);for(let t=-.9;t<=.91;t+=.3)e.box(.05,.55,.05,t,16,1.3,o_);e.turned([[.16,0],[.2,.2],[.08,.4],[.14,.56],[0,.95]],1.75,15.7,1.75,t_,10)});e.box(4.6,.26,4.6,0,11,0,t_),e.box(3.5,3.9,3.5,0,11.24,0,e_),e.box(3.9,.2,3.9,0,15.1,0,t_).box(4.3,.24,4.3,0,15.3,0,e_).box(4,.18,4,0,15.54,0,t_).box(3.2,.3,3.2,0,15.72,0,e_),e.box(3.3,.2,3.3,0,18.4,0,e_).box(3.7,.18,3.7,0,18.6,0,t_),e.at(0,0,0,45,e=>e.cylinder(2,2.75,.55,0,18.78,0,r_,4).cylinder(.14,2,2.9,0,19.33,0,r_,4)),e.turned([[.2,0],[.24,.12],[.1,.3],[.2,.5],[.06,.72]],0,22.1,0,a_,12).rod([0,22.7,0],[0,24,0],.04,a_),e.rod([-.55,23.4,0],[.55,23.4,0],.03,a_).rod([.5,23.4,0],[.8,23.4,0],.13,a_,.01,8).box(.34,.3,.03,-.6,23.25,0,a_).ball(.1,0,24,0,a_)},cinema:e=>e.box(10,6.5,8,0,0,-1).box(8,1.4,2,0,2.8,3.4,.9).box(1.2,8.8,1,-3.8,0,3.4,.62).window(7,.8,0,3.1,4.42).windows(4,1,7,3.02,.6),"basketball-court":e=>{e.box(13,.16,8,0,0,0,.66);let t=(t,n,r,i)=>e.box(t,.05,n,r,.16,i,.95);for(let e of[-3.6,3.6])t(12,.12,0,e);for(let e of[-6,0,6])t(.12,7.2,e,0);for(let t=0;t<24;t++)e.at(0,0,0,t*15,e=>e.box(.28,.05,.12,0,.16,1.05,.95));for(let n of[-1,1]){for(let e of[-1.1,1.1])t(2.4,.12,n*4.8,e);t(.12,2.3,n*3.6,0),e.cylinder(.14,.18,3.5,n*6.3,.16,0,.6,10).rod([n*6.3,3.4,0],[n*5.5,3.7,0],.09,.6).box(.1,1.2,1.9,n*5.45,3.1,0,.92);for(let t=0;t<12;t++)e.at(n*5.02,3.3,0,t*30,e=>e.box(.2,.06,.06,0,0,.36,.6))}e.ball(.26,1.7,.42,1.5,.8);for(let t=0;t<3;t++)e.box(9,.5+t*.5,.8,0,0,-4.7-t*.8,.76);for(let t of[-6,6])e.cylinder(.12,.16,8.5,t,0,-4.6,.55,8).window(1.6,.9,t,8.3,-4.5)},"banyan-park":e=>{e.cylinder(6.4,6.4,.2,0,0,0,.62,36).tube([[0,.15,0],[.1,2.2,.06],[-.08,4.6,0]],.95,.5,14);for(let t=0;t<7;t++){let n=t*Math.PI*2/7;e.tube([[0,1.4,0],[Math.cos(n)*1.1,.45,Math.sin(n)*1.1],[Math.cos(n)*2.1,.15,Math.sin(n)*2.1]],.22,.48,10)}for(let[t,n,r]of[[-3.1,5.6,1],[3.1,5.8,-.6],[.6,5.6,2.9],[-.8,5.8,-2.8]])e.tube([[0,3.6,0],[t*.55,4.8,r*.55],[t,n,r]],.34,.5,10),e.rod([t*.92,n-.3,r*.92],[t*.92,.2,r*.92],.13,.5,.18,7),e.rod([t*.62,n-.6,r*.62],[t*.62,1.4,r*.62],.055,.5,.035,6);for(let[t,n,r,i]of[[0,7.1,0,3.3],[-3.1,6,1,2.45],[3.1,6.2,-.6,2.55],[.6,6,2.9,2.15],[-.8,6.2,-2.8,2.25],[1.4,6.9,-1.5,2]])e.bush(i,t,n,r,.72,140,void 0,.76,1);e.box(2.4,.4,.7,3.6,.5,3.6,.85)},museum:e=>{e.box(12,.6,9,0,0,0,.7).box(10.5,5,7,0,.6,-.6).box(11.4,.6,8.2,0,5.6,-.2,.68).dome(2.6,0,6.2,-.6,.86);for(let t of[-4.4,-2.2,2.2,4.4])e.box(.7,5,.7,t,.6,3.4,.9);e.window(2.2,3,0,.7,2.94)},"signal-tower":e=>{e.box(4,2.4,4,0,0,0,.72).cylinder(.16,.9,19,0,2.4,0,.8,6);for(let t of[8,12,16])e.cylinder(1.6-t*.05,1.6-t*.05,.25,0,t,0,.6,12);e.window(.6,.6,0,21.4,0).window(1.6,1,0,.8,2.02)},harbour:function(e){Th(e),Eh(e),eg(e),tg(e),ng(e),yh(e,um[0],ym),yh(e,um[1],_l),rg(e,[[-30,32],[-23,36.5],[-14,38.4],dm[0]],yl),rg(e,[[21,-4],[31,2.6],[39,12],dm[1]],eh);for(let[t,n,r]of[[-20.3,-8.6,1],[-19.4,-9.3,.8],[-20.4,-10,.9],[-1.6,-5.9,.8]])e.of(`wood`).cylinder(.32*r,.32*r,.86*r,t,.04,n,B,14).of(`metal`).cylinder(.335*r,.335*r,.05,t,.2,n,q,14).cylinder(.335*r,.335*r,.05,t,.62*r,n,q,14).of();for(let[t,n,r]of[[-19.2,.04,-3.4],[-19.8,.04,-2.6],[-19.4,.62,-3.1]])e.of(`wood`).box(.7,.56,.6,t,n,r,`#b98a54`).of();e.of(`fabric`).turned([[.14,0],[.42,.04],[.44,.12],[.36,.2],[.4,.28],[.18,.32]],-9.8,.1,-1.6,`#c9a869`,16).of(),El(e,-20.2,0,-6.4,1.5),El(e,-10.4,0,-5.2,1.4),El(e,-2.4,0,-11.4,1.5);let t=`#d7e04a`;op(e,om.x+.5,.09,12.4,80,_l,`#26384f`,!0),op(e,om.x-.3,.09,21.5,0,`#e08aa8`,`#5b4a7a`),op(e,om.x+.2,.09,22,-160,`#3b7dd8`,`#e8dcc6`),op(e,om.x+.9,.09,4,-40,`#e0a33a`,`#39424f`,!0),op(e,7.4,.06,-2.4,0,t,`#2f4858`),op(e,17,.06,-3,30,t,`#2f4858`,!0),op(e,-4.6,.3,-6.9,10,z,z),op(e,-17.4,.04,-2.2,60,`#7a5fb0`,`#39424f`)},lighthouse:e=>e.cylinder(5,6,1.4,0,-.8,0,.5,9).cylinder(1.2,2,11,0,.6,0,.92).cylinder(1.8,1.8,.3,0,11.6,0,.6).cylinder(.3,1.6,1.4,0,13.7,0,.55).box(3,2.2,2.6,2.6,.6,.6,.8).window(1.5,1.7,0,11.95,0).window(1.5,1.7,0,11.95,0,`side`),airport:function(e){wp(e),ff(e),_f(e),vf(e),function(e,t,n){for(let r=0;r<12;r++)e.at(t,.06,n,r*30,e=>e.box(.42,.05,.22,0,0,1.05,r%2?hd:W));e.cylinder(.18,.22,.18,t,.04,n,ed,10),e.cylinder(.038,.065,3.3,t,.22,n,W,10)}(e,rm[0],rm[2]),_p(e,-32.2,-6.5),_p(e,1.8,-6.5),_p(e,16.4,-6.2),e.at(33.4,.09,4.6,180,e=>fp(e)),e.at(-23.5,.07,-19.2,0,e=>mp(e)),up(e,-14.6,-18.6,0,`#e6b238`,!0),up(e,-11.9,-18.6,0,`#e6b238`,!0),[`#c4d2dc`,`#3b6ea5`,`#b8433a`,`#f0ece2`,`#4b5a52`].forEach((t,n)=>n!==3&&up(e,8+n*2.2,-22.1,n%2?90:-90,t)),lp(e),d8()&&nm(e)},"night-market":e=>{for(let[t,n]of[[-4.2,-3.6],[0,-3.6],[4.2,-3.6],[-4.2,2.6],[0,2.6],[4.2,2.6]])e.box(3,1.2,2,t,0,n,.7).box(3.4,.24,2.8,t,2.7,n,.56).cylinder(.07,.07,2.7,t-1.4,0,n+1.1,.5,6).cylinder(.07,.07,2.7,t+1.4,0,n+1.1,.5,6).window(2.4,.24,t,2.3,n+1.2)}},Cv={university:{wall:`#f0e2c4`,roof:`#b5533a`},offices:{wall:`#a9c4d4`},lab:{wall:`#cfe3dc`},"coffee-shop":{wall:`#f2c572`,roof:`#2f7f7c`},station:{wall:`#e9d3b0`,roof:`#8f3f34`},"secret-lair":{wall:`#ffffff`},"clock-tower":{wall:`#ffffff`},cinema:{wall:`#d8706a`},"basketball-court":{wall:`#d98a54`},"banyan-park":{wall:`#9dc074`},museum:{wall:`#f1e3cc`},"signal-tower":{wall:`#e2685c`},harbour:{wall:`#ffffff`},lighthouse:{wall:`#f7ece0`},airport:{wall:`#ffffff`},"night-market":{wall:`#ec8a5c`}},wv={"secret-lair":vg,harbour:nh,home:Cl,school:c0,"clock-tower":s_,airport:Sd},Tv=e=>e===`clock-tower`||e===`airport`,Ev=e=>({home:t1,school:tv})[e]??[],ey=e=>({school:rv,airport:tm,harbour:ig})[e]??[],ty=e=>({airport:[72,48],"secret-lair":[6,6],harbour:[48,30]})[e]??[ny(e),ny(e)],ny=e=>e===`school`?21.4:13;function ry(e,t){let n=new Tu(wv[e]);if(n.roofing=Cv[e]?.roof??.62,(Sv[e]??(e=>e.box(8,5,8)))(n),t){let e=n.height+.6;for(let t of[-6.4,-2.1,2.1,6.4])n.cylinder(.09,.09,e,t,0,5.6,.45,6);for(let t=2.4;t<e;t+=2.4)n.box(13.2,.12,.9,0,t,5.4,.55)}return n}var iy=3.2,ay=5.5,oy=6.9,sy=[2.05,.8,17.96],cy=[0,4.55,-10],ly=1.12,uy=.3,dy=.42,[fy,py,my,hy,gy,_y,vy,yy]=[`#22292f`,`#39434c`,`#46525c`,`#a9b4ba`,`#c79a45`,`#e9e4d4`,`#e3b23c`,`#c8402f`],[by,xy]=[`#f2bd1d`,`#e0561d`],Sy=Math.PI*2;function Cy(e){let t=e*20;return t>14?Math.sqrt(Math.max(0,1-Math.min(1,(t-14)/6)**2.2)):t>-6?1:.12+.88*Math.max(0,1-Math.min(1,(-6-t)/14)**1.9)**.75}var wy=e=>iy*Cy(e/20);function Ty(e,t){let[n,r]=[80,48],i=[...Array.from({length:n-11},(e,t)=>-20+40*t/n),...Array.from({length:16},(e,t)=>14+6*Math.sin((t+1)/16*(Math.PI/2)))],a=new dn(i.map(e=>new _(Math.max(.004,wy(e)),e)),r).rotateX(Math.PI/2).toNonIndexed(),o=a.attributes.position,s=new Float32Array(o.count*3),[c,l,u,d]=[new L(e),new L(t),new L(_y),new L],f=(e,t)=>(Math.sin(e*12.9898+t*78.233)*43758.5453%1+1)%1;for(let e=0;e<o.count;e+=3){let[t,n,i]=[0,1,2].map(t=>(o.getComponent(e,t)+o.getComponent(e+1,t)+o.getComponent(e+2,t))/3),a=Math.round(Math.atan2(n,t)/Sy*r-.5),p=Math.floor((i+20)/2.5),m=Math.asin(Math.max(-1,Math.min(1,n/Math.hypot(t,n))))/(Sy/r),h=.94+.12*f(p,Math.floor((a+p%2*3)/6));m>-2?d.copy(c).multiplyScalar(h*(m<2?.93:1)*(.985+.03*f(a,3))):m>-3?d.copy(u).multiplyScalar(.94+.06*f(p,a)):d.copy(l).multiplyScalar(h*(.92+.16*f(Math.floor(i*1.4),a)));for(let t=0;t<3;t++)d.toArray(s,(e+t)*3)}return a.setAttribute(`color`,new vn(s,3)),a}var Ey=(e,t,n,r,i=0)=>{let a=Math.atan2(wy(t-.05)-wy(t+.05),.1);return e.rotateX(a).translate(0,wy(t)+i,0).rotateZ(-n*r)},e2=(e,t,n=_u?24:44,r=6)=>new I(e,t,r,n),t2=(e,t,n=18,r=6)=>e2(e,t,n,r).rotateX(Math.PI/2),n2=(e,t,n=18,r=e)=>new g(e,r,t,n),r2=(e,t,n)=>new nn(e,t,n);function i2(e,t,n,r,i,a){if(e.of(`metal`),e.mesh(Ey(t2(i,i*.2,a>9?30:20,7),t,n,r,.03),0,0,t,gy),e.mesh(Ey(t2(i*1.32,i*.07,a>9?30:20,5),t,n,r,.01),0,0,t,fy),!_u)for(let o=0;o<a;o++){let s=(o+.5)/a*Sy;e.mesh(Ey(n2(i*.075,i*.12,6).translate(Math.cos(s)*i*1.03,i*.2,Math.sin(s)*i*1.03),t,n,r,.03),0,0,t,`#8d6a2b`)}e.of(`paint`).mesh(Ey(n2(i*.9,.06,20),t,n,r,.02),0,0,t,1,!0)}var a2=(e,n,r,i,a=.16)=>new pe(new t([[0,-n/2],[0,n/2],[e,r/2-i],[e,-r/2-i]].map(([e,t])=>new _(e,t))),{depth:a*.4,bevelEnabled:!0,bevelSize:.1,bevelThickness:a*.3,bevelSegments:2}).rotateX(Math.PI/2).translate(0,a*.2,0);function o2(e,n=`#5d6b77`,r=`#8d3227`){e.of(`paint`).mesh(Ty(n,r),0,0,0,n);for(let t=-15;t<=15;t+=_u?5:2.5)e.mesh(e2(wy(t)+.002,.018,_u?26:48,4),0,0,t,py);e.mesh(e2(wy(17.05),.055),0,0,17.05,fy).of(`metal`).mesh(e2(wy(17.3)+.01,.035),0,0,17.3,gy).of(`paint`);for(let t of[-1,1]){for(let n of[1.5,1.95])e.mesh(Ey(t2(.36,.03,18,4).scale(.8,1,1.35),18.35,t,n,.005),0,0,18.35,fy);let[n,i,a]=[t*sy[0],sy[1],sy[2]];e.mesh(n2(.44,.8,20,.5).rotateX(Math.PI/2),n,i,a-.4,fy).rod([n*.86,i*.8,a-1.2],[n,i,a-.6],.22,py,.3,10),e.of(`metal`).mesh(e2(.44,.06,22),n,i,a,gy);for(let t of[0,Math.PI/2])e.mesh(r2(.88,.035,.035).rotateZ(t),n,i,a+.09,gy);e.of(`paint`).mesh(n2(.38,.06,20).rotateX(Math.PI/2),n,i,a,1,!0),e.mesh(Ey(r2(.95,.03,1.15),13.2,t,1.98,0),0,0,13.2,fy).of(`metal`).mesh(Ey(r2(.13,.12,.95),13.2,t,1.98,.05),0,0,13.2,hy).mesh(Ey(new I(.36,.08,6,14,Math.PI).rotateX(-Math.PI/2),12.95,t,1.98,.07),0,0,12.95,hy).of(`paint`);for(let n of[15.7,-13])for(let r=0;r<5;r++)e.mesh(Ey(r2(.07,.02,r%2?.24:.4),n,t,1.52+r*.13,.005),0,0,n,_y);i2(e,15.35,t,1.1,.82,12),e.of(`metal`);for(let n of[0,Math.PI/2])e.mesh(Ey(r2(1.6,.07,.07).rotateY(n),15.35,t,1.1,.07),0,0,15.35,gy);e.of(`paint`);for(let n=0;n<9;n++)i2(e,-7.6+n*1.9,t,1.18,.42,8);for(let n of[-3.4,1.2,5.8])e.mesh(Ey(r2(.62,.05,4.2),n,t,1.52,.012),0,0,n,py);e.mesh(new nn(.1,.62,15).translate(0,3.4200000000000004,0).rotateZ(-t*2.36),0,0,0,r);for(let n=-12;n<=11;n+=3.8)e.mesh(Ey(r2(.2,.09,.62),n,t,2.02,.03),0,0,n,`#bcc3c4`);if(!_u)for(let n=0;n<6;n++)e.of(`metal`).mesh(Ey(r2(.05,.05,.55).translate(0,.08,0),-8.6,t,.34+n*.16,.03),0,0,-8.6,hy);e.of(`paint`);for(let n=-13.4;n<=13.6;n+=_u?1.8:.9)e.mesh(Ey(r2(.5,.04,.2),n,t,.46,.012),0,0,n,fy)}let i=3.29;e.box(1.42,.12,25.4,0,3.1700000000000004,.4,py);for(let t=-12;t<=13;t+=_u?1.2:.6)(t<.6||t>10.4)&&e.box(1.3,.025,.1,0,i,t,`#56626b`);for(let t of[-1,1])e.box(.05,.035,25.2,t*.68,i,.4,vy);for(let t of[12.4,-1.6,-14]){let n=t<-13?wy(t)-.05:i;e.cylinder(.56,.62,.2,0,n,t,my,20).mesh(t2(.56,.035,20),0,n+.2,t,fy).of(`metal`).mesh(t2(.26,.032,14,5),0,n+.34,t,gy).cylinder(.04,.04,.16,0,n+.2,t,hy,6),_u||e.rod([-.26,n+.34,t],[.26,n+.34,t],.024,gy,.024,5).rod([0,n+.34,t-.26],[0,n+.34,t+.26],.024,gy,.024,5),e.of(`paint`)}e.of(`metal`);for(let[t,n]of[[-6.2,-.2],[10.9,14.3]])for(let r of[-1,1]){let a=Math.round((n-t)/1.2);for(let o=0;o<=a;o++){let s=t+(n-t)*o/a;e.rod([r*.66,Math.min(i,wy(s)),s],[r*.72,4.3100000000000005,s],.026,hy,.022,5)}for(let a of[.55,1.02])e.rod([r*.71,i+a,t],[r*.71,i+a,n],.018,hy,.018,4)}for(let t of[14.9,9.9,-6.9,-13])for(let n of[-1,1])e.mesh(Ey(n2(.09,.3,8),t,n,.3,.13),0,0,t,hy).mesh(Ey(r2(.12,.08,.5),t,n,.3,.28),0,0,t,hy);e.of(`paint`).mesh(Ey(n2(.52,.16,20,.6),-15.6,1,0,.04),0,0,-15.6,xy).mesh(Ey(t2(.56,.05,20),-15.6,1,0,.06),0,0,-15.6,_y);for(let t of[-11.9,-10.5,-9])for(let n of[-1,1])e.box(.2,.36,.3,n*.7,wy(t)-.12,t,fy);let a=(e,n)=>{let r=new t;return r.absellipse(0,0,e,n,0,Sy),r},o=_u?18:32,s=(e,t,n)=>new pe(a(e,t),{depth:n,bevelEnabled:!1,curveSegments:o}).rotateX(-Math.PI/2);e.mesh(new pe(a(1.05,4.6),{depth:4,bevelEnabled:!0,bevelSize:.22,bevelThickness:.25,bevelSegments:3,curveSegments:o}).rotateX(-Math.PI/2),0,2.6500000000000004,ay,n);let c=(e,t)=>new pe(a(1.05,4.6),{depth:e,bevelEnabled:!0,bevelSize:.22+t,bevelThickness:.001,bevelSegments:1,curveSegments:o}).rotateX(-Math.PI/2);e.mesh(s(1.62,5.35,.12),0,3.08,ay,py).mesh(s(1.44,5.08,.12),0,iy,ay,n),e.mesh(c(.24,.025),0,6.28,ay,vy).mesh(c(.05,.014),0,5.04,ay,py),e.mesh(s(.86,1.5,.05),0,6.880000000000001,7.5,fy).mesh(e2(1,.09,30).scale(.88,1.52,1).rotateX(Math.PI/2),0,6.98,7.5,n),e.mesh(new g(.92,.98,.52,16,1,!0,-1.1,2.2).scale(.86,1,1.5),0,7.24,7.55,`#9fd6e2`).of(`metal`);for(let t of[-1.1,-.37,.37,1.1])e.rod([Math.sin(t)*.84,6.98,7.55+Math.cos(t)*1.47],[Math.sin(t)*.79,7.5200000000000005,7.55+Math.cos(t)*1.38],.028,hy,.028,5);for(let t of[-1,1]){for(let n=0;n<4;n++)e.rod([t*.62,oy,5.3-n*1.05],[t*.62,7.62,5.3-n*1.05],.024,hy,.024,5);e.rod([t*.62,7.62,5.3],[t*.62,7.62,2.15],.022,hy,.022,5).rod([t*.62,7.28,5.3],[t*.62,7.28,2.15],.016,hy,.016,4)}e.of(`paint`).mesh(n2(.2,.34,14,.24).rotateX(Math.PI/2),0,7.5200000000000005,9.120000000000001,fy).mesh(n2(.17,.04,14).rotateX(Math.PI/2),0,7.5200000000000005,9.3,1,!0).rod([0,oy,9.05],[0,7.4,9.1],.05,fy,.05,6);let l=e=>1.27*Math.sqrt(Math.max(0,1-(e/4.82)**2));for(let t of[-1,1]){for(let n of[-1.2,.1,1.4,2.7]){let r=Math.atan2(l(n-.1)-l(n+.1),.2),i=(i,a,o,s=!1)=>e.mesh(i.rotateY(-t*r),t*(l(n)+a),5.720000000000001,ay+n,o,s);i(r2(.08,.66,.94),0,fy),i(r2(.08,.46,.74),.03,1,!0)}e.box(.2,.22,.36,t*(l(3.6)+.08),5.75,9.1,t>0?`#e8352a`:`#2bd17a`).box(.3,.05,.44,t*(l(3.6)+.08),5.970000000000001,9.1,fy),e.box(.06,1.7,.92,t*(l(-2.6)+.015),3.56,2.9,py).box(.06,1.52,.74,t*(l(-2.6)+.045),3.6500000000000004,2.9,n),e.of(`metal`).mesh(e2(.19,.03,14,5).rotateY(Math.PI/2),t*(l(-2.6)+.17),4.42,2.9,gy);for(let n=0;n<8;n++)e.box(.09,.045,.46,t*(l(-3.65)+.07),3.6+n*.4,1.85,hy);e.of(`paint`).mesh(n2(.52,.1,20).rotateZ(Math.PI/2),t*l(2.9),4.800000000000001,8.4,py);let[r,i,a]=[2.05,1.5,.85];e.mesh(t>0?a2(r,i,a,.4):a2(r,i,a,-.4).rotateY(Math.PI),t*(l(2.9)-.05),4.800000000000001,8.4,my),e.box(.1,.24,.95,t*(l(2.9)+r-.02),4.68,8,vy)}e.of(`metal`);let u=(t,n,r,i,a=hy)=>e.cylinder(r*1.7,r*1.9,.5,t,6.8500000000000005,n,py,10).cylinder(r,r*1.2,i,t,oy,n,a,10);if(u(.36,5.6,.11,3.5).of(`paint`).box(.3,.42,.42,.36,10.3,5.64,fy).box(.18,.2,.03,.36,10.440000000000001,5.86,`#7fc8dc`).of(`metal`),u(-.34,5.15,.085,2.9).of(`paint`).mesh(new on(.15,.26,4,10),-.34,9.9,5.15,fy).mesh(n2(.09,.05,10).rotateX(Math.PI/2),-.34,9.940000000000001,5.3,`#7fc8dc`).of(`metal`),u(.3,4,.09,2.1).of(`paint`).box(1.7,.2,.14,.3,9.100000000000001,4.08,_y).box(1.5,.1,.03,.3,9.15,4.16,py).box(.24,.2,.3,.3,8.95,4,fy),u(-.3,3.3,.17,1.9,my).cylinder(.27,.27,.5,-.3,8.75,3.3,fy,14).mesh(new pt(.29,14,6,0,Sy,0,Math.PI/2),-.3,9.23,3.3,vy),!_u)for(let t=0;t<4;t++)e.mesh(t2(.275,.018,14,4),-.3,8.84+t*.11,3.3,hy);e.cylinder(.025,.035,3.8,0,oy,4,fy,6).cylinder(.02,.03,2.7,.2,oy,2.5,fy,6).cylinder(.12,.14,.3,.1,oy,3,hy,10).globe(.24,.1,7.36,3,_y),e.of(`paint`);for(let t=0;t<4;t++){let n=t*Math.PI/2;e.mesh(a2(3.3,2.3,1.15,.5,.24).translate(.8,0,-17.7).rotateZ(n),0,0,0,my),e.mesh(r2(2.7,.27,.05).translate(2.5,0,-18.5).rotateZ(n),0,0,0,fy),e.mesh(r2(.12,.34,1.3).translate(4.2,0,-18.2).rotateZ(n),0,0,0,t%2?yy:vy),e.mesh(r2(.16,2.9,.7).translate(0,1.7,-19.85).rotateZ(n+Math.PI/4),0,0,0,fy)}let d=[[3.02,-.95],[3.14,-.3],[3.34,.35],[3.36,.7],[3.22,.9],[3.04,.75],[2.98,.2],[3.02,-.95]].map(([e,t])=>new _(e,t));e.mesh(new dn(d,_u?30:52).rotateX(Math.PI/2),0,0,-20.3,py).of(`metal`).mesh(e2(3.23,.07,52),0,0,-19.4,gy).mesh(e2(3.03,.05,52),0,0,-21.24,hy),e.mesh(e2(wy(-19)+.02,.06,26),0,0,-19,gy).of()}function s2(e){e.of(`metal`).mesh(new dn([[.5,.9],[.52,.35],[.46,-.3],[.28,-.9],[.05,-1.2],[.001,-1.22]].map(([e,t])=>new _(e,t)).reverse(),18).rotateX(Math.PI/2),0,0,.1,gy);for(let t=0;t<7;t++){let n=new at(1,1,6,9),r=n.attributes.position;for(let e=0;e<r.count;e++){let[t,n]=[r.getX(e),r.getY(e)+.5],[i,a,o]=[.36+n*2.52,.55+.95*Math.sin(Math.min(1,n*1.12)*Math.PI*.86),.95-.55*n],s=t*a,c=.5*n*n,l=(s*Math.cos(o)+c)/Math.max(.7,i);r.setXYZ(e,Math.sin(l)*i,Math.cos(l)*i,s*Math.sin(o)-.1*n)}n.computeVertexNormals();let i=n.clone();i.index.array.reverse(),i.computeVertexNormals(),e.mesh(n.rotateZ(t/7*Sy),0,0,0,gy).mesh(i.rotateZ(t/7*Sy),0,0,-.03,`#a87f35`)}e.of()}function c2(e){e.of(`paint`).mesh(new pt(1,28,18).scale(.98,.8,1.9),0,0,-.5,by).mesh(new pt(1,28,8,0,Sy,Math.PI*.62,Math.PI*.38).scale(1,.83,1.93),0,0,-.5,xy);for(let t of[-1.55,-.6]){let n=Math.sqrt(1-((t+.5)/1.9)**2);e.mesh(e2(1,.02,30,4).scale(.985*n,.805*n,1),0,0,t,`#a87c10`)}e.box(.62,.12,.55,0,-.18,.95,fy).box(.56,.72,.12,0,-.1,.68,fy).box(.56,.3,.16,0,-.12,1.62,py).box(.4,.03,.12,0,.18,1.6,1).cylinder(.17,.2,.5,0,-.09,1,xy,10).ball(.14,0,.55,1.03,`#8a5a3c`).mesh(new pt(.15,12,6,0,Sy,0,Math.PI/2),0,.57,1.02,_y).rod([-.18,.28,1.04],[-.16,.12,1.5],.045,xy,.04,6).rod([.18,.28,1.04],[.16,.12,1.5],.045,xy,.04,6),e.mesh(e2(.845,.036,30),0,.28,1.15,fy).mesh(e2(.845,.03,30).rotateY(Math.PI/2),0,.28,1.15,fy).mesh(n2(.24,.06,16),0,1.12,1.1,fy).of(`metal`).mesh(t2(.13,.02,12,4),0,1.2,1.1,gy).of(`paint`);for(let t of[-1,1]){e.mesh(new on(.22,2.3,5,12).rotateX(Math.PI/2),t,-.35,-.6,xy);for(let n of[-1.4,-.6,.2])e.mesh(e2(.232,.025,14,4),t,-.35,n,fy);e.rod([t*.62,-1,-2.1],[t*.62,-1,1.3],.07,fy,.07,8).rod([t*.62,-1,1.3],[t*.62,-.84,1.62],.07,fy,.05,8);for(let n of[-1.6,-.4,.8])e.rod([t*.62,-1,n],[t*.7,-.5,n],.045,fy,.05,6);for(let[n,r]of[[.3,-.5],[.66,-.46]])e.mesh(n2(.14,.18,12,.17).rotateX(Math.PI/2),t*n,r,1.84,fy).mesh(n2(.115,.03,12).rotateX(Math.PI/2),t*n,r,1.94,1,!0);e.mesh(new g(.36,.33,.34,18,1,!0).rotateX(Math.PI/2),t*1.32,.22,-1.2,fy).mesh(e2(.36,.035,18,5),t*1.32,.22,-1.03,by).rod([t*.9,.16,-1.2],[t*1.3,.22,-1.2],.07,fy,.07,6);for(let n=0;n<3;n++)e.of(`metal`).mesh(r2(.09,.6,.03).rotateY(.5).rotateZ(n*Math.PI/3),t*1.32,.22,-1.2,gy);e.of(`paint`).box(.62,.05,.55,t*.62,.1,-2.05,by).box(.05,.42,.5,t*.92,-.06,-2.05,xy).box(.06,.16,.16,t*.93,.14,-.1,t>0?`#e8352a`:`#2bd17a`),e.mesh(n2(.2,.05,14).rotateZ(Math.PI/2),t*.94,.12,-.62,fy).mesh(n2(.15,.06,14).rotateZ(Math.PI/2),t*.95,.12,-.62,1,!0),e.rod([t*.45,-.62,1.4],[t*.6,-.92,2],.055,xy,.05,7).ball(.075,t*.6,-.92,2,fy).rod([t*.6,-.92,2],[t*.36,-.78,2.6],.045,hy,.04,7);for(let n of[-1,1])e.rod([t*.36,-.78,2.6],[t*.32+n*.09,-.76,2.76],.025,fy,.02,5).rod([t*.32+n*.09,-.76,2.76],[t*.3+n*.03,-.75,2.9],.02,fy,.012,5)}e.box(1.75,.06,.09,0,-.38,1.76,fy).box(.05,.95,.7,0,.05,-2,by).box(.06,.95,.12,0,.05,-2.36,xy).box(.9,.24,.42,0,-1.02,1.05,py),e.mesh(new g(.44,.4,.34,20,1,!0).rotateX(Math.PI/2),0,0,-2.6,fy).mesh(e2(.44,.03,20,5),0,0,-2.44,by).rod([0,0,-2.2],[0,0,-2.62],.12,fy,.07,8);for(let t=0;t<2;t++)e.of(`metal`).mesh(r2(.11,.74,.03).rotateY(.5).rotateZ(t*Math.PI/2),0,0,-2.6,gy);e.of(`metal`).rod([.3,.7,-.6],[.3,1.35,-.8],.018,hy,.012,4).of()}var l2=e=>{e.at(0,dy,0,0,e=>e.scaled(uy,e=>{o2(e),e.at(0,0,-20.4,0,s2),e.at(...cy,0,e=>e.scaled(ly,e=>c2(e)))}))},u2=[-1,1].map(e=>({text:`ABYSS`,at:[e*3.25*uy,.525,10.9*uy],size:[5.4*uy,1.15*uy],colour:`#eef3f4`,turn:e*90})),d2=.33,f2=.42*d2,[p2,m2,h2]=[-44,30,4.6],g2=7,_2=`#8d969d`,v2=`#a4adb3`,y2=`#6d767d`,J=`#343b42`,b2=`#20252a`,x2=`#6b757c`,S2=`#c3c9ce`,C2=`#7c241c`,w2=`#b8382e`,T2=`#db5d24`,E2=`#e9edef`,e4=`#e3bd3c`,t4=`#56664b`,n4=`#767d7f`,{clamp:r4,lerp:i4}=f,a4=e=>e<.22?.82+.18*Math.sin(e/.22*(Math.PI/2)):e<.69?1:Math.max(1-((e-.69)/.31)**1.7,0)**.62,o4=e=>2.6+1.6*r4(e,0,1)**3.2,s4=e=>-2*(1-e**5)*(.72+.28*Math.min(e/.15,1)),c4=e=>r4((e-p2)/(m2-p2),0,1),Y=e=>o4(c4(e));function l4(e,t){let[n,r]=[o4(e),s4(e)],i=r4((n-t)/Math.max(.01,n-r),0,1)**1.25;return[Math.max(.03,h2*a4(e)*Math.sqrt(1-i*i)*(1+.14*e**2.5*(1-i))),t,i4(p2,m2,e)-3.2*e**7*i**1.2]}function u4(e){let t=[0,.04,.1,.18,.3,.45,.6,.69,.75,.8,.85,.89,.925,.955,.978,.992,1],n=(e,n,r)=>t.map(t=>{let i=[0,.3,.62,1].map(i=>{let[a,o,s]=l4(t,i4(Math.max(e,s4(t)+.02),n(t),i));return[a+r,o,s]}),a=i.map(([e,t,n])=>[-e,t,n]).reverse(),o=([e,t,n])=>[e-Math.sign(e)*.012,t,n];return[...i,o(i[3]),o(a[0]),...a,o(a[3]),o(i[0])]}).reverse();e.loft(n(.12,o4,0),_2).loft(n(-1.9,()=>.16,.02),C2),e.loft(t.map(e=>{let[t,n,r]=l4(e,o4(e));return[[t*.985,n+.03,r],[-t*.985,n+.03,r],[-t*.98,n-.05,r],[t*.98,n-.05,r]]}).reverse(),x2)}function d4(e){let t=(t,n)=>{if(e.rod(t,[t[0],t[1]+1,t[2]],.05,S2,.05,4),n)for(let r of[.5,1])e.rod([t[0],t[1]+r,t[2]],[n[0],n[1]+r,n[2]],.04,S2,.04,3)};for(let e of[-1,1]){let n=Array.from({length:27},(t,n)=>{let[r,,i]=l4(i4(.006,.985,n/26),99);return[e*r*.97,Y(i),i]});n.forEach((e,r)=>t(e,n[r+1]))}let n=[-3.6,-1.8,0,1.8,3.6].map(e=>[e,Y(p2),p2+.35]);n.forEach((e,r)=>t(e,n[r+1]))}function f4(e,t,n,r){let[i,a]=[l4(c4(t-.5),n),l4(c4(t+.5),n)],o=f.radToDeg(Math.atan2(i[0]-a[0],a[2]-i[2]));for(let t of[-1,1])e.at(t*(i[0]+a[0])/2,n,(i[2]+a[2])/2,t>0?-o:180+o,e=>r(e,t))}var p4=(e,[t,n,r],i,a,o=0)=>e.at(t,n,r,a,e=>{for(let t of[-.3,.3])e.rod([t,0,.12+o],[t,i,.12],.045,S2,.045,4);let t=Math.round(i/(_u?.8:.4));for(let n=1;n<t;n++)e.box(.6,.05,.09,0,i*n/t,.12+o*(1-n/t),S2)}),m4=(e,t,n,r,i)=>e.at(t,n,r,i,e=>{if(e.box(1.02,1.9,.07,0,.1,.02,y2).box(.82,1.7,.09,0,.2,.04,v2).mesh(new I(.17,.03,5,12),0,1.05,.13,J),!_u)for(let[t,n]of[[-.44,.45],[-.44,1.55],[.44,.45],[.44,1.55]])e.box(.16,.06,.06,t,n,.08,J)});function h4(e,t,n=1.3){t.slice(1).forEach((r,i)=>{let a=t[i],o=Math.max(1,Math.round(Math.hypot(r[0]-a[0],r[2]-a[2])/(_u?n*2:n)));for(let t=0;t<=o;t++)e.rod([i4(a[0],r[0],t/o),a[1],i4(a[2],r[2],t/o)],[i4(a[0],r[0],t/o),a[1]+.95,i4(a[2],r[2],t/o)],.035,S2,.035,4);for(let t of[.5,.95])e.rod([a[0],a[1]+t,a[2]],[r[0],r[1]+t,r[2]],.03,S2,.03,3)})}function g4(e){let t=_u?14:30;for(let n of[-1,1])for(let[r,i,a]of[[.32,.13,b2],[.52,.04,E2]]){let o=e=>{let[i,a,o]=l4(.004+.985*(e/t)**.8,r);return[n*(i+.02),a,o]};for(let n=0;n<t;n++)e.rod(o(n),o(n+1),i,a,i,5)}for(let n of[-1,1]){let r=e=>{let[r,i,a]=l4(.004+.985*e/t,99);return[n*r,Math.min(i,Y(a))-.04,a]};for(let n=0;n<t;n++)e.rod(r(n),r(n+1),.085,y2,.085,5)}if(!_u)for(let t=-41;t<24;t+=4.6)f4(e,t,1.5,e=>e.box(.03,1.75,.05,.01,-.85,0,`#7f888f`));for(let t=0;t<17;t++){let n=-36.5+t*2.75;n>9.5||f4(e,n,1.72,e=>e.mesh(new I(.21,.05,6,14).rotateY(Math.PI/2),.04,0,0,y2).mesh(new g(.19,.19,.05,14).rotateZ(Math.PI/2),.03,0,0,1,!0))}for(let t of[-41.6,25])f4(e,t,.75,e=>{for(let t=0;t<6;t++)e.box(.04,.09,t%2?.2:.4,.06,t*.27,0,E2)});f4(e,25.8,2.15,e=>e.cylinder(.42,.42,.12,0,.5,0,b2,12).box(.24,1.3,.2,.22,-.62,0,b2).box(.26,.24,1.2,.26,-.78,0,b2).rod([.28,-.7,-.55],[.26,-.2,-.72],.13,b2,.05,6).rod([.28,-.7,.55],[.26,-.2,.72],.13,b2,.05,6));for(let t of[-1,1]){for(let n=0;n<(_u?6:13);n++){let r=n/(_u?6:13);e.mesh(new I(.13,.045,4,7).scale(1,1,1.5).rotateX(n%2?Math.PI/2:.2),t*i4(.6,1.5,r),Y(26)+.1,24.8+r*2.3,J)}e.cylinder(.3,.34,.14,t*1.55,Y(27.2),27.2,y2,10)}for(let t of[-1,1]){e.at(t*1.45,Y(18.4),18.4,t*22,e=>e.box(2.9,.75,.1,0,0,0,v2).box(.08,.5,.5,.8,0,-.26,v2).box(.08,.5,.5,-.8,0,-.26,v2));for(let n of[27.8,17.4,11.7,-20.2,-31.6,-42.4]){let r=t*(l4(c4(n),99)[0]*.97-.55);e.box(.4,.07,1.15,r,Y(n)+.02,n,J);for(let t of[-.32,.32])e.cylinder(.13,.13,.46,r,Y(n)+.02,n+t,J,8).cylinder(.18,.18,.07,r,Y(n)+.44,n+t,J,8)}for(let[n,r]of[[2.7,12.2],[1.7,25.2],[2.7,-27.6],[1.2,-32.6]])e.cylinder(.15,.17,.5,t*n,Y(r),r,v2,8).mesh(new pt(.32,10,6,0,Math.PI*2,0,Math.PI/2),t*n,Y(r)+.46,r,v2)}for(let[t,n]of[[1.5,19.8],[-1.5,19.8],[1.6,-30.4],[-2.4,-31.2]])e.box(1,.16,1,t,Y(n),n,y2).mesh(new I(.2,.04,5,12).rotateX(Math.PI/2),t,Y(n)+.24,n,J);for(let t of[-1,1]){m4(e,t*3.41,2.58,-4.4,t*90),m4(e,t*2.81,5.08,-1.9,t*90),m4(e,t*2.51,7.28,.75,t*90),p4(e,[t*2.4,5.05,-5.75],.1,180),p4(e,[t*1.9,2.6,-5.75],2.45,180,1.1),p4(e,[t*1.6,5.1,-2.8],2.15,180,.9),h4(e,[[t*2.9,5.1,5.8],[t*3.3,5.1,5.6],[t*3.3,5.1,-5.6],[t*2.5,5.1,-5.6]]),h4(e,[[t*2.7,7.28,-.2],[t*2.7,7.28,-2.6],[t*.6,7.28,-2.6]]),h4(e,[[t*2.6,9.33,.4],[t*2.6,9.33,5.3],[0,9.33,5.3]]),e.box(.1,.55,1.7,t*4.55,8.1,3.3,y2).rod([t*3.1,7.2,3.2],[t*4.3,7.9,3.2],.07,y2,.07,5),e.cylinder(.1,.14,.75,t*4,8.1,3.6,J,8).mesh(v4(.3,.36,.5,14),t*4,9.05,3.7,J).mesh(new g(.31,.31,.04,14).rotateX(Math.PI/2),t*4,9.05,3.97,1,!0),e.cylinder(.08,.1,.6,t*3.2,8.1,3.8,`#a98a4a`,8).ball(.16,t*3.2,8.8,3.8,`#a98a4a`).box(.25,.3,.5,t*4.68,8.2,3,t>0?`#e8352a`:`#2bd17a`),e.mesh(new I(.34,.1,6,16).rotateY(Math.PI/2),t*3.47,4,6.2,T2).box(.14,.62,.55,t*3.46,3.1,-1.6,w2).box(.14,.62,.55,t*2.36,3.1,-15.4,w2);for(let n of[-15.1,-16.5,-17.9])e.mesh(v4(.36,.36,1.15,14),t*3.75,Y(n)+.62,n,E2).mesh(v4(.375,.375,.07,14),t*3.75,Y(n)+.62,n,J).box(.75,.24,.12,t*3.75,Y(n),n-.35,J).box(.75,.24,.12,t*3.75,Y(n),n+.35,J);e.at(t*2.55,Y(-20),-20.1,t*62,e=>{e.box(1.5,.3,1.6,0,0,0,y2);for(let t of[-.36,.36])for(let n of[.55,1.22])e.mesh(v4(.31,.31,2.7,14).rotateX(-.2),t,n+.2,.1,v2).mesh(v4(.325,.325,.09,14).rotateX(-.2),t,n+.2+.27,1.42,J).mesh(v4(.25,.25,.04,14).rotateX(-.2),t,n+.2+.285,1.48,w2);e.box(1.45,.1,.12,0,.98,.7,y2).box(1.45,.1,.12,0,.85,-.6,y2)});for(let n of[-1.7,1.7])e.tube([[t*2.8,Y(-9.6),n-9.6],[t*2.9,Y(-9.6)+2.2,n-9.6],[t*3.55,Y(-9.6)+2.5,n-9.6]],.09,S2,9).rod([t*3.55,Y(-9.6)+2.5,n-9.6],[t*3.6,Y(-9.6)+1.5,n-9.6],.03,J,.03,4);e.box(1.1,.16,.24,t*3.65,Y(-9.6)+1.48,-8.7,J).box(.5,.4,.36,t*3.65,Y(-9.6)+1.1,-11.9,J)}if(m4(e,0,2.58,6.76,0),p4(e,[1.6,2.55,-18.62],2,180),h4(e,[[-2.2,4.72,-14.5],[2.2,4.72,-14.5],[2.2,4.72,-18.5],[-2.2,4.72,-18.5],[-2.2,4.72,-14.5]]),!_u)for(let t=-2;t<=2;t++)e.box(.05,.05,.6,t*.85,8.2,5.45,J);e.box(.5,.3,.6,0,9.35,4.7,J).cylinder(.24,.3,.9,0,9.35,3.9,`#a98a4a`,10);for(let t of[-8.3,-13]){for(let n of[-1,1]){for(let r=0;r<4;r++)e.box(.08,.1,1.5,n*1.72,3.9+r*.26,t-.2,J);e.mesh(new g(.62,.62,.1,20).rotateZ(Math.PI/2),n*1.63,6.6,t-.4,`#26415c`).mesh(new g(.4,.4,.12,5).rotateZ(Math.PI/2),n*1.64,6.6,t-.4,e4),e.rod([n*.75,2.6,t+2.25],[n*.7,10.9,t+1.45],.11,v2,.11,7).rod([n*.7,10.7,t+1.45],[n*.7,11,t+1.42],.15,J,.15,7),e.mesh(new g(.5,.5,.35,14).scale(1,1,1.3).rotateX(-.09),n*.62,10.35,t-.7,b2)}if(e.mesh(new I(1,.05,5,28).scale(1.95,2.75,1).rotateX(Math.PI/2-.09),0,8.95,t-.6,S2).mesh(new g(1.1,1.1,.07,28).scale(1.72,1,2.45).rotateX(-.09),0,8.1,t-.55,y2),!_u)for(let n=0;n<12;n++){let r=n/12*Math.PI*2;e.rod([Math.cos(r)*1.87,8.12-Math.sin(r)*.2,t-.55+Math.sin(r)*2.62],[Math.cos(r)*1.93,8.95-Math.sin(r)*.2,t-.62+Math.sin(r)*2.72],.035,S2,.035,4)}}let{y:n,z:r}=C4;if(!_u)for(let t of[-1,1])e.rod([t*1.45,n+1.3,r+1.15],[0,n+3,r-.8],.06,v2,.06,5).rod([t*1.45,n+1.3,r+1.15],[-t*.95,n+2.7,r+.75],.06,v2,.06,5);e.mesh(new I(1.24,.04,5,20).rotateX(Math.PI/2),0,n+6.15,r,S2);for(let t=0;t<8;t++)e.rod([Math.cos(t*.785)*1.2,n+5.45,r+Math.sin(t*.785)*1.2],[Math.cos(t*.785)*1.24,n+6.15,r+Math.sin(t*.785)*1.24],.03,S2,.03,4);for(let t of[-1,1])e.rod([t*2.4,n+7,r],[t*2.2,9.35,r-.9],.015,J,.015,3).rod([t*1.5,n+7,r],[t*1.6,9.35,r-.9],.015,J,.015,3).cylinder(.07,.07,.5,t*2.4,n+7,r,E2,6).ball(.14,t*1.2,n+7.15,r,`#fff3cf`),e.cylinder(.16,.2,.4,t*1.7,9.8,1,y2,8).globe(.48,t*1.7,10.5,1,E2),e.rod([t*2.35,9.35,.4],[t*2.6,14.2,.1],.03,S2,.012,4).rod([t*2.1,4.6,-18.3],[t*2.5,9.6,-18.8],.03,S2,.012,4),e.rod([t*1.7,4.6,-15.2],[0,9.4,-16.4],.08,v2,.07,5);e.rod([0,n+8.6,r-.1],[0,13.2,-16.4],.02,J,.02,3).box(.8,.5,.35,0,n+6.1,r+.4,J);let i=Y(t3)+.05;for(let t of[-1,1]){for(let n=0;n<4;n++){let r=-41.6+n*2.7,i=l4(c4(r),99)[0]*.97;if(e.box(.7,.05,2.4,t*(i+.35),Y(r)-.02,r,J),!_u)for(let n of[-1.1,-.55,0,.55,1.1])e.box(.72,.03,.04,t*(i+.35),Y(r)+.03,r+n,S2)}e.box(.12,.02,12,t*1.9,Y(-29)+.055,-29.6,e4)}for(let t=0;t<12;t++)e.cylinder(.08,.1,.07,Math.cos(t*.5236)*3.75,i,t3+Math.sin(t*.5236)*3.75,t%3?`#fff3cf`:`#7fe0a0`,8);e.rod([3.7,i,-33],[3.7,i+2,-33],.04,S2,.04,4).mesh(new g(.12,.24,1,10).rotateZ(Math.PI/2),3.2,i+1.9,-33,T2)}function _4(e,t,n,r,i,a,o=!1){if(e.box(t,n,r,0,i,a,v2).box(t+.2,.16,r+.2,0,i+n-.02,a,y2),o){e.window(t-.3,.8,0,i+n*.46,a+r/2).window(r-.4,.8,t/2,i+n*.46,a,`side`).window(r-.4,.8,-t/2,i+n*.46,a,`side`);for(let o=-t/2+.9;o<t/2-.3;o+=.85)e.box(.09,.84,.08,o,i+n*.45,a+r/2+.06,v2);return}let s=Math.round(r/2.1);if(!_u){for(let o=0;o<s;o++)for(let c of[-1,1])e.box(.06,.72,1.3,c*t/2,i+n*.46-.08,a-r/2+r*(o+.5)/s,y2).box(.16,.05,1.4,c*(t/2+.06),i+n*.46+.62,a-r/2+r*(o+.5)/s,y2);for(let o=0;o<3;o++)for(let s of[-1,1])e.box(1.25,.72,.06,(o-1)*(t/3.2),i+n*.46-.08,a+s*r/2,y2)}for(let o=0;o<s;o++)for(let c of[-1,1])e.window(1.15,.56,t/2*c,i+n*.46,a-r/2+r*(o+.5)/s,`side`);for(let o=0;o<3;o++)e.window(1.1,.56,(o-1)*(t/3.2),i+n*.46,a+r/2).window(1.1,.56,(o-1)*(t/3.2),i+n*.46,a-r/2)}var v4=(e,t,n,r=10)=>new g(t,e,n,r).rotateX(Math.PI/2);function y4(e,n,r,i=!1){e.scaled(r,e=>{let r=new t([[-1.5,2],[1.5,2],[1.85,1.3],[1.85,-1.5],[1.15,-2.15],[-1.15,-2.15],[-1.85,-1.5],[-1.85,1.3]].map(([e,t])=>new _(e,t)));if(e.mesh(new pe(r,{depth:1.2,bevelEnabled:!i,bevelSize:.12,bevelThickness:.12,bevelSegments:1}).rotateX(-Math.PI/2),0,.12,0,v2).box(3.2,1,.5,0,.25,2.05,y2),i||e.box(.9,.12,.9,.7,1.4,-.4,J).box(.9,.12,.9,-.7,1.4,-.4,J).rod([-1.9,1.62,-1.5],[1.9,1.62,-1.5],.16,y2,.16,6).ball(.24,1.9,1.62,-1.5,J).ball(.24,-1.9,1.62,-1.5,J),!i&&!_u){for(let t of[-1,1]){for(let n=0;n<4;n++)e.box(.07,.05,.42,t*1.95,.35+n*.27,-.6,S2);e.cylinder(.12,.12,.2,t*1.25,1.42,.9,J,8).mesh(new pt(.2,8,5,0,Math.PI*2,0,Math.PI/2),t*1.25,1.6,.9,v2).box(.05,.75,.6,t*1.98,.4,.5,y2),e.rod([t*1.7,1.45,1.6],[t*1.7,1.75,1.6],.025,S2,.025,4).rod([t*1.7,1.45,0],[t*1.7,1.75,0],.025,S2,.025,4).rod([t*1.7,1.75,1.6],[t*1.7,1.75,0],.025,S2,.025,4)}e.box(.5,.22,.4,0,1.4,1.3,y2).box(.34,.12,.04,0,1.46,1.51,`#7fc8dc`).box(.8,.95,.06,0,.3,-2.3,y2)}if(!i)for(let t of[-1,0,1])e.mesh(new pt(.42,12,8).scale(1,1,.8),t,.82,2.28,`#4c4a42`).rod([t,1.02,4.55],[t,1.05,4.95],.225,y2,.215,10);let a=n===3?[-1,0,1]:[-.65,.65];for(let t of a)e.rod([t,.8,2.1],[t,1.35,8.4],.2,y2,.14,i?6:10).rod([t,.8,2.1],[t,.95,3.8],.32,J,.32,i?6:10).rod([t,1.31,7.95],[t,1.36,8.5],.24,J,.24,i?6:10)})}var b4=[[22,0,0],[14.5,1.25,0],[-23.5,.6,180]],x4=e=>e.scaled(d2,e=>y4(e.of(`paint`),3,.95)).of(),S4=b4.map(([e,t,n])=>({at:[0,(Y(e)+t+.95)*d2,(e+g2)*d2],turn:n})),C4={y:9.35,z:2},w4={y:4.55,z:-16.5},T4=[{at:[0,(C4.y+8.3)*d2,(C4.z+g2)*d2],wide:3.4},{at:[0,(w4.y+8.9)*d2,(w4.z+g2)*d2],wide:2.8}],E4=(e,t)=>e.scaled(d2,e=>e.of(`paint`).cylinder(.2,.28,.5,0,-.25,0,J,8).box(t,.6,.2,0,.25,0,E2).box(.24,.7,.32,t/2,.2,0,J)).of(),e3=[-8.3,-13].map(e=>[0,10.2*d2,(e-.7+g2)*d2]),t3=-37.5,n3=[0,(Y(t3)+.05)*d2,-30.5*d2];function r3(e,t=!0){e.scaled(d2,e=>e.at(0,0,g2,0,e=>{e.of(`paint`),u4(e),d4(e);for(let[t,n]of b4)e.cylinder(2.1,2.4,n+.95,0,Y(t),t,y2,20);for(let[t,n]of[[6,1],[1,1],[-4,1],[6,-1],[1,-1],[-4,-1]])e.at(n*3.85,Y(t)+.26,t,n*90,e=>y4(e.cylinder(.55,.6,.3,0,-.26,0,y2,10),2,.26,!0));_4(e,6.8,2.5,12.5,2.55,.5),_4(e,5.6,2.2,8.6,5.05,1.5),_4(e,5,1.9,5,7.25,2.8,!0),e.box(9.2,.22,1.7,0,7.89,3.3,y2).box(9.2,.5,.1,0,8.1,4.15,y2).box(5.5,.18,5.5,0,9.16,2.8,y2).box(1.4,.5,1.4,-1.6,9.35,1,J).box(1.4,.5,1.4,1.6,9.35,1,J);for(let[t,n,r]of[[-2,-4.4,.6],[-1,-3.6,.4],[.2,-4.2,.55],[2.2,-3.4,.5]])e.box(.7,r,.7,t,5.05,n,J);for(let t of[-8.3,-13]){let n=(n,r,i,a,o,s=1)=>e.mesh(new g(n,r,i,22).scale(1.55*s,1,2.3*s).translate(0,a,0).rotateX(-.09),0,2.55,t,o);n(1,1.12,6.8,3.4,v2),n(1.03,1.03,.5,5.5,w2,1.015),n(1.02,1,.9,7,b2,.985)}let{y:n,z:r}=C4;for(let[t,i]of[[1.9,1.5],[-1.9,1.5],[0,-1.8]])e.rod([t,n,r+i],[0,n+5.4,r],.12,v2,.1,6);e.rod([0,n,r],[0,n+9.2,r],.2,v2,.16,8).cylinder(1.25,1.25,.14,0,n+5.33,r,J,18).rod([-2.5,n+7,r],[2.5,n+7,r],.08,v2,.08,5).ball(.7,0,n+4.2,r+.2,E2).rod([0,n+9.2,r],[0,n+12.2,r],.06,S2,.04,5),_4(e,4.6,2,4.2,2.55,w4.z),e.rod([0,4.55,-16.5],[0,13.35,-16.5],.18,v2,.14,8).ball(.9,0,10.35,-16.5,E2).rod([-2.2,11.95,-16.5],[2.2,11.95,-16.5],.08,v2,.08,5).rod([0,13.4,-16.5],[0,16,-16.5],.05,S2,.04,5),e.box(5.5,.16,3,0,Y(9.5)-.02,9.5,y2);for(let t=0;t<6;t++)for(let n=0;n<3;n++)e.box(.7,.07,.7,(t-2.5)*.86,Y(9.5)+.13,9.5+(n-1)*.86,J);for(let[t,n,r]of[[1.9,5.07,-4.1],[0,Y(26),26]])e.cylinder(.6,.72,.5,t,n,r,y2,12).ball(.52,t,n+.78,r,E2).rod([t,n+.9,r],[t,n+1,r+1.05],.08,J,.07,6);e.cylinder(.5,.55,.7,0,Y(24.6),24.6,J,12).cylinder(.1,.12,1.9,0,Y(29.2),29.2,S2,6);for(let t of[-1,1]){let[n,,r]=l4(.93,2.6);e.box(.2,.9,.5,t*(n+.05),2.2,r,b2),e.pillow(1.6,1,4.5,t*3.65,Y(-9.6)+1,-9.6,T2,0,.8).box(.9,.12,3,t*3.65,Y(-9.6)+1.36,-9.6,E2);for(let n of[-1.2,1.2])e.rod([t*3.65,Y(-9.6),n-9.6],[t*3.65,Y(-9.6)+.7,n-9.6],.07,J,.07,5);e.cylinder(.08,.08,1.2,t*3.4,Y(-32),-32,S2,5).box(.34,.24,.34,t*3.4,Y(-32)+1.15,-32,J)}let i=Y(t3)+.03;e.cylinder(3.5,3.5,.04,0,i,t3,b2,36);for(let[t,n,r]of[[3.25,.2,e4],[2.55,.12,E2]])e.mesh(new rt(t-n,t,40).rotateX(-Math.PI/2),0,i+.06,t3,r);for(let t of[-.62,.62])e.box(.34,.02,2,t,i+.05,t3,E2);if(e.box(1.2,.02,.34,0,i+.05,t3,E2),g4(e),!t)return;e.scaled(1.95,e=>{for(let[t,n,r,i]of[[-3.7,9.2,-90,!1],[-3.65,11,-90,!1],[-3.5,12.8,-90,!0],[3.75,-26.4,90,!1],[3.75,-28.2,90,!0]])op(e,t/1.95,Y(n)/1.95,n/1.95,r,E2,E2,i);op(e,-3.6/1.95,8.12/1.95,3/1.95,-60,E2,`#26384f`),op(e,2.6/1.95,Y(-32.4)/1.95,-32.4/1.95,200,T2,`#2f4858`,!0)}),e.of(`paint`);let a=[`#c23a2c`,`#f2c744`,`#2c5fa8`,`#f4f0e4`,`#2d8a5b`,`#e67a35`],o=(t,n,r,i)=>{let o=e=>[i4(t[0],n[0],e),i4(t[1],n[1],e)-Math.sin(e*Math.PI)*.9,i4(t[2],n[2],e)];for(let t=0;t<6;t++)e.rod(o(t/6),o((t+1)/6),.035,S2,.035,3);for(let t=1;t<r;t++){let[n,s,c]=o(t/r);e.of(`fabric`).box(.06,.95,.8,n,s-1,c,a[(t+i)%a.length]).of(`paint`)}};o([0,Y(29.2)+1.8,29.2],[0,n+11.8,r],19,0),o([0,n+11.8,r],[0,15.8,-16.5],13,2),o([0,15.8,-16.5],[0,Y(p2)+3.6,p2+.6],19,3),e.rod([0,Y(p2),p2+.6],[0,Y(p2)+3.8,p2+.6],.07,S2,.05,5)})),e.of()}var i3=(()=>{let[e,t]=[13,1.75],[n,r]=[l4(c4(e-1.6),t),l4(c4(e+1.6),t)];return{x:(n[0]+r[0])/2+.14,y:t,z:e,turn:90-f.radToDeg(Math.atan2(n[0]-r[0],3.2))}})(),a3=[...[-1,1].map(e=>({text:`57`,at:[e*i3.x*d2,i3.y*d2,(i3.z+g2)*d2],size:[3.4*d2,1.7*d2],colour:`#f6f7f7`,turn:e*i3.turn})),{text:`SENTINEL`,at:[0,1.6*d2,(p2+g2-.08)*d2],size:[5.4*d2,+d2],colour:`#f6f7f7`,turn:180}];function o3(e){e.scaled(f2,e=>e.at(0,1.32,0,0,e=>{let t=(t,n,r,i,a,o,s)=>e.mesh(new pt(1,16,12).scale(t,n,r),i,a,o,s);e.of(`paint`),t(1.05,1.15,3.6,0,0,.6,t4),t(.85,.8,1.7,0,-.15,3.9,t4),e.of(`gloss`),t(.72,.5,1.1,0,.62,3.6,`#2b4c5e`),t(.82,.62,1.25,0,1.08,1.7,`#2b4c5e`),e.of(`paint`).mesh(v4(.22,.6,7,12),0,.55,-6,t4).tilted(.16,2.6,1.7,0,1.6,-9.1,-.45,t4).box(3.4,.1,.75,0,.25,-8.5,t4),e.box(7.4,.16,1.3,0,.27,.8,t4).cylinder(.38,.5,.9,0,1.55,.1,n4,12).cylinder(.14,.14,1.2,0,2.1,.1,n4,8).ball(.32,0,-.2,5.15,n4);for(let t of[-1,1])e.box(.12,.95,2.5,t*.98,-.38,2.6,J).mesh(v4(.5,.5,3.4,14),t*.95,1.3,-.3,t4).mesh(v4(.42,.42,.1,12),t*.95,1.3,1.45,J).mesh(v4(.45,.3,.8,12),t*.95,1.25,-2.4,n4),e.rod([t*.8,-.3,1],[t*1.35,-.95,1],.09,n4,.09,6).mesh(new g(.34,.34,.24,14).rotateZ(Math.PI/2),t*1.4,-1,1,J).rod([t*.35,.45,4.6],[t*.35,.45,5.7],.05,n4,.05,5),e.mesh(v4(.38,.38,2.2,14),t*3.3,-.4,.9,`#4a5240`).mesh(v4(.2,.38,.4,14),t*3.3,-.4,-.4,n4).box(.8,.8,2,t*2,-.75,.85,n4).box(.15,.6,.9,t*3.3,-.2,.9,n4);for(let t of[-.42,0,.42])e.tube([[t,.42,4.75],[t*1.05,.98,4.15],[t*1.1,1.18,3.4]],.035,t4,8);e.mesh(new I(1,.035,5,22).scale(.85,.65,1),0,1.08,1.55,t4).mesh(new I(1.03,.03,5,24).scale(1,1.1,1),0,0,.2,`#465440`).mesh(new I(.98,.03,5,24).scale(1,1.08,1),0,0,-1,`#465440`),e.mesh(v4(.375,.41,.6,14),0,.55,-5.4,e4).mesh(v4(.33,.345,.2,14),0,.55,-6.2,E2).box(.19,.5,1.15,0,2.4,-9.65,e4);for(let t of[-1,1]){e.box(.05,1.15,1.3,t*1.02,-.52,.35,`#4b5941`).box(.07,.42,.44,t*1.03,.05,.02,`#2b4c5e`).box(.07,.42,.44,t*1.03,.05,.66,`#2b4c5e`).box(.07,.05,2.9,t*1.02,-.6,.3,n4).box(.06,.08,.26,t*1.05,-.2,.84,n4),e.mesh(new g(.34,.34,.05,18).rotateZ(Math.PI/2),t*.86,.12,-1.75,E2).mesh(new g(.2,.2,.07,18).rotateZ(Math.PI/2),t*.86,.12,-1.75,w2),e.box(.5,.08,.3,t*1.3,-.72,1.6,n4).rod([t*1.2,-.35,.4],[t*1.35,-.95,.95],.06,n4,.06,5).mesh(new g(.16,.16,.27,10).rotateZ(Math.PI/2),t*1.4,-1,1,n4);for(let n=0;n<6;n++)e.mesh(new g(.07,.07,.06,6).rotateX(Math.PI/2),t*3.3+Math.cos(n*1.047)*.22,-.4+Math.sin(n*1.047)*.22,2.02,b2);e.box(.5,.1,.42,t*1.95,.24,-8.5,t4)}e.rod([0,.95,-3],[0,1.6,-3.3],.03,n4,.015,4).rod([.3,-.9,2.6],[.3,-1.25,2.3],.03,n4,.02,4).box(.3,.16,.34,0,-.75,4.2,J).mesh(new g(.12,.12,.08,10),0,-.98,3.4,`#fff3cf`).rod([1,1.25,1.1],[1.55,1.3,1.1],.07,n4,.07,6).mesh(v4(.13,.13,.3,8),1.5,1.28,1.1,J),e.rod([0,-.1,-8.2],[0,-.95,-8.2],.06,n4,.06,5).mesh(new g(.22,.22,.16,10).rotateZ(Math.PI/2),0,-1.1,-8.2,J)})),e.of()}var s3=(e,t,n)=>[e*f2,(t+1.32)*f2,n*f2],c3=s3(0,3.3,.1),l3=s3(.34,1.1,-9.6),u3={red:s3(-3.75,.35,.8),green:s3(3.75,.35,.8),flash:s3(0,3,-9.7)},d3=8.8*f2,f3=e=>e.scaled(f2,e=>{e.of(`paint`).cylinder(.26,.26,.34,0,-.17,0,J,10).mesh(new pt(1,14,10).scale(.5,.34,.5),0,.65,0,`#3a403c`).cylinder(.1,.1,.5,0,.1,0,n4,6);for(let t=0;t<5;t++)e.at(0,0,0,t*72,e=>e.box(.9,.16,.24,.55,-.08,0,n4).rod([.6,-.35,.3],[.8,-.02,.28],.035,n4,.035,4).box(7.8,.08,.6,4.3,-.04,0,b2).box(.5,.09,.62,8.4,-.045,0,w2))}).of(),p3=e=>e.scaled(f2,e=>{e.of(`paint`).mesh(new g(.12,.12,.3,8).rotateZ(Math.PI/2),0,0,0,J);for(let t of[.6,2.54,3.74,5.68])e.rod([.1,0,0],[.1,Math.cos(t)*1.5,Math.sin(t)*1.5],.13,b2,.09,4)}).of(),{clamp:m3,lerp:h3,smoothstep:g3}=f,_3=(e,t,n)=>{let r=m3((e-t)/(n-t),0,1);return r*r*r*(r*(r*6-15)+10)},v3=Math.PI*2,[y3,b3,x3,S3,C3,w3]=[46,54,134,144,160,196],T3=204,E3=new F([[34,178],[32,120],[30,70],[28.5,36],[23,18],[15.5,9.4],[lm.x,6.4]].map(([e,t])=>new m(e,0,t)),!1,`centripetal`),e6=new F([[10,14],[12,34],[19,70],[27,120],[32,178]].map(([e,t])=>new m(e,0,t)),!1,`centripetal`),t6=Math.PI*1.5;function n6(e,t){let{at:n}=t;if(t.speed=0,e<y3){let r=1-(1-e/y3)**2.1;E3.getPointAt(r,n);let i=E3.getTangentAt(r);t.turn=h3((Math.atan2(i.x,i.z)+v3)%v3,t6,g3(r,.8,1)),t.speed=(1-e/y3)**1.1}else if(e<S3)n.set(lm.x,0,h3(6.4,lm.z,_3(e,y3,b3))),n.z=h3(n.z,13,_3(e,x3,S3+4)),t.turn=t6;else if(n.set(h3(lm.x,10,_3(e,S3,C3)),0,h3(13,14,_3(e,S3,C3))),n.z=Math.min(n.z,h3(lm.z,13,_3(e,x3,S3+4))+_3(e,S3,C3)),t.turn=h3(t6,v3+.1,_3(e,S3,C3)),e>C3){let r=m3((e-C3)/(w3-C3),0,1)**1.9;e6.getPointAt(r,n);let i=e6.getTangentAt(r);t.turn=h3(v3+.1,v3+Math.atan2(i.x,i.z),g3(r,0,.12)),t.speed=Math.min(1,r*5)}return n.y=am-9*g3(n.z,105,172),e<w3}var r6=132,[i6,a6,o6,s6,c6]=[34,42,47,104,113],l6=new m(cm.x+n3[0],am+n3[1],cm.z+n3[2]),u6=l6.clone().add(new m(0,5.2,0)),d6=new F([u6.clone(),new m(-20,9.5,24),new m(-10,11.5,45),new m(18,12.5,52),new m(43,13,34),new m(37,12.5,12),new m(12,14,-1),new m(-12,12,-6),new m(-22,8.5,-2),u6.clone()],!1,`centripetal`),f6=6.7,p6=-3,m6=1.62,h6=am+hh[0][1]+1.12,g6=[[0,p6,f6],[3.4,lm.z,f6],[6.6,lm.z,h6],[7.4,lm.z,h6],[10.6,lm.z,f6],[14.4,p6,f6],[17.6,p6,m6],[18.4,p6,m6],[21.4,p6,f6]],_6=[[.6,p6,f6],[3.8,p6,m6],[4.6,p6,m6],[7.8,p6,f6],[11.6,lm.z,f6],[14.8,lm.z,h6],[15.6,lm.z,h6],[18.8,lm.z,f6],[22.6,p6,f6]],v6=(e,t)=>{let n=e.findIndex(e=>e[0]>t);if(n===0)return[e[0][1],e[0][2]];if(n<0)return[e.at(-1)[1],e.at(-1)[2]];let[r,i]=[e[n-1],e[n]],a=_3(t,r[0],i[0]);return[h3(r[1],i[1],a),h3(r[2],i[2],a)]},y6=40,b6=[[18.6,p6],[-2.6,p6],[-3.3,-3.7],[-3.3,-6.1],[-2.6,-6.8],[18.6,-6.8],[19.3,-6.1],[19.3,-3.7]],x6=new ve;b6.forEach(([e,t],n)=>{let[r,i]=b6[(n+1)%b6.length];x6.add(new vt(new m(e,.05,t),new m(r,.05,i)))});function S6(e,t,n){let r=new at(t*4.4,e*2.5,1,1).rotateX(-Math.PI/2).translate(0,.075,-e*.62),i={value:0},a=new fe({uniforms:{uTime:n,uPower:i,uLight:C6,uShape:{value:new _(t/(t*4.4),.4)}},vertexShader:`varying vec2 vAt; void main() { vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      varying vec2 vAt; uniform float uTime, uPower, uLight; uniform vec2 uShape;
      float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); }
      void main() {
        // From the bow (0) to the end of the wake (1)
        float back = 1.0 - vAt.y;
        float side = abs(vAt.x - 0.5) * 2.0;
        float spread = mix(uShape.x * 0.55, 0.92, pow(back, 0.8));
        float arms = exp(-pow((side - spread) * 11.0, 2.0)) * (1.0 - back) * smoothstep(0.0, 0.06, back);
        float churn = smoothstep(uShape.x * 1.1, 0.0, side - 0.02) * smoothstep(uShape.y * 0.92, uShape.y * 1.05, back) * pow(1.0 - back, 1.3) * 1.5;
        float foam = n(vec2(vAt.x * 34.0, vAt.y * 60.0 + uTime * 1.6)) * 0.6 + n(vec2(vAt.x * 90.0, vAt.y * 150.0 + uTime * 3.0)) * 0.4;
        float a = (arms * 1.3 + churn) * smoothstep(0.25, 0.72, foam + (arms + churn) * 0.25) * uPower;
        gl_FragColor = vec4(vec3(uLight), clamp(a, 0.0, 0.85));
      }`,transparent:!0,depthWrite:!1}),o=new v(r,a);return o.renderOrder=2,{mesh:o,power:i}}var C6={value:1};function w6(e){let t=new M({color:4890542,roughness:.24,metalness:.1,transparent:!0,depthWrite:!1});t.onBeforeCompile=t=>{t.uniforms.uTime=e,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vWater;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWater = position.xz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vWater; uniform float uTime;
        float wh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float wn(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(wh(i), wh(i + vec2(1, 0)), f.x), mix(wh(i + vec2(0, 1)), wh(i + 1.0), f.x), f.y); }
        float waves(vec2 p) { return wn(p * 0.42 + vec2(uTime * 0.16, uTime * 0.09)) + 0.55 * wn(p * 1.15 - vec2(uTime * 0.2, uTime * 0.13)) + 0.24 * wn(p * 3.1 + vec2(-uTime * 0.3, uTime * 0.35)); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        {
          float near = 1.0 - smoothstep(4.0, 26.0, vWater.y);
          float h = waves(vWater);
          diffuseColor.rgb = mix(vec3(0.05, 0.24, 0.35), vec3(0.075, 0.42, 0.45), near);
          diffuseColor.rgb *= 0.78 + 0.26 * h;
          // The edge of the patch melts into the open sea
          vec2 off = (vWater - vec2(6.0, 24.0)) / vec2(47.0, 38.0);
          diffuseColor.a = 0.94 * (1.0 - smoothstep(0.62, 1.0, length(off)));
        }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          float far = 1.0 - smoothstep(40.0, 150.0, length(vViewPosition));
          float e = 0.12;
          float h0 = waves(vWater);
          vec2 slope = vec2(waves(vWater + vec2(e, 0.0)) - h0, waves(vWater + vec2(0.0, e)) - h0) / e;
          normal = normalize(normal + mat3(viewMatrix) * vec3(-slope.x, 0.0, -slope.y) * 0.16 * far);
        }`)};let n=new v(new at(94,76).rotateX(-Math.PI/2).translate(6,am+.045,24),t);return n.renderOrder=1,n}function T6(e){let t=new Float32Array(e*12*3),n=new N().setAttribute(`position`,new vn(t,3)),r=new v(n,new h({color:0xf5f6f4,side:2}));r.frustumCulled=!1;let[i,a,o]=[new m,new m,new m];return{mesh:r,set(r){let s=0,c=(e,n,r)=>{t[s++]=i.x+o.x*e+a.x*r,t[s++]=i.y+n,t[s++]=i.z+o.z*e+a.z*r};for(let t=0;t<e;t++){let e=r*(.11+t%3*.022)*(t%2?1:-1)+t*2.4,[n,s]=[9+t%4*4,7+t%3*4];i.set((t%2?2:-14)+Math.cos(e)*n,6.5+t%5*1.5+Math.sin(r*.31+t)*1.2,20+Math.sin(e)*s),a.set(-Math.sin(e)*n,0,Math.cos(e)*s).normalize().multiplyScalar(t%2?1:-1),o.set(a.z,0,-a.x);let l=Math.sin(r*7.5+t*1.7)*g3(Math.sin(r*.6+t*2.1),-.2,.5),[u,d]=[.12+l*.13,.05+l*.3];for(let e of[-1,1])c(0,0,.17),c(0,0,-.14),c(e*.36,u,.05),c(e*.36,u,.05),c(e*.34,u,-.12),c(e*.8,d,-.14)}n.attributes.position.needsUpdate=!0}}}function E6(t){let n=new a({color:0xd8dcdf,transparent:!0,opacity:.2,depthWrite:!1}),r=new e(new ct(1,1),n,t);r.frustumCulled=!1;let i=new he;return{mesh:r,set(e,t,n,a){let o=a*(.16+n*.62)*g3(n,0,.12)*(1-g3(n,.62,1));i.position.set(t.x-n*1.6,t.y+n*3.1,t.z+n*1.1+Math.sin(n*5+e)*.12),i.scale.setScalar(Math.max(1e-4,o)),i.updateMatrix(),r.setMatrixAt(e,i.matrix)},done:()=>r.instanceMatrix.needsUpdate=!0}}function eb(e,t){let n=new O,r={value:0},i=(r,i=[],a=!1)=>{let o=e(r,a);return i.forEach(e=>o.add(t(e))),n.add(o),o},a=(e,[t,n,r])=>e.position.set(t,n,r);n.add(w6(r));let o=i(e=>r3(e),a3);o.position.set(cm.x,am,cm.z);let s=T4.map(({at:t,wide:n})=>{let r=e(e=>E4(e,n));return a(r,t),o.add(r),r}),c=S4.map(({at:t,turn:n})=>{let r=e(x4);return a(r,t),r.rotation.y=f.degToRad(n),o.add(r),{o:r,turn:r.rotation.y}}),l=i(o3);l.rotation.order=`YXZ`;let u=e(f3),d=e(p3);a(u,c3),a(d,l3);let p=new v(new yt(d3,30).rotateX(-Math.PI/2),new h({color:1777700,transparent:!0,opacity:0,depthWrite:!1,side:2}));a(p,c3);let g=new pt(.045,7,5),_=(e,t,n,r=1)=>{let i=new v(g,new h({color:t,toneMapped:!1}));return a(i,e),i.scale.setScalar(r),n.add(i),i},y=_(u3.flash,0xffffff,l,1.3);_(u3.red,0xff3b30,l),_(u3.green,3731594,l),l.add(u,d,p);let b=i(fh,ag),x=um.map((e,t)=>i(e=>Sh(e,t*3+1))),S=[i(e=>gh(e,yl)),i(e=>gh(e,_l))],C=um.map(()=>i(bh)),w=um.map(()=>i(xh)),T=new pn(new N().setAttribute(`position`,new vn(new Float32Array(um.length*8*3),3)),new yn({color:2896440}));T.frustumCulled=!1,n.add(T);let ee=um.map(()=>i(Ch)),E=i(e=>_h(e,`#2f7fb8`,`#f2c744`)),D=i(vh);D.userData.canoe=!0;let te=[[`#d8573c`,`#f4e9cf`,-26.6,7.5,24],[`#3a9a72`,`#f2c744`,-29.6,12.5,40],[`#e8b23c`,`#a8382c`,-8.4,9.6,176]].map(([e,t,n,r,a],o)=>{let s=i(n=>_h(n,e,t));return s.position.set(n,am,r),s.rotation.y=f.degToRad(a),{o:s,i:o}}),k=i(l2,u2,!0),[A,j]=[new L,{h:0,s:0,l:0}];k.traverse(e=>{let t=e instanceof v?e.geometry.getAttribute(`color`):void 0;if(t)for(let e=0;e<t.count;e++)A.fromBufferAttribute(t,e).getHSL(j),j.s<.5&&A.b>A.r&&A.r<.3&&t.setXYZ(e,A.r*.42,A.g*.86,A.b*1.02)});let ne=new v(new pt(.83,24,16),new M({color:0xbfe9f5,roughness:.05,transparent:!0,opacity:.26,depthWrite:!1}));ne.position.set(0,.28,1.15).multiplyScalar(ly).add(new m(...cy)).multiplyScalar(uy).setY(ne.position.y+dy),ne.scale.setScalar(ly*uy),k.add(ne),k.rotation.order=`YXZ`;let re=[-1,1].map(e=>_([e*sy[0]*uy,dy+sy[1]*uy,sy[2]*uy],0xfff2c4,k,2)),ie={cargo:S6(25,4.3,r),tugs:S.map(()=>S6(4.4,1.75,r)),trawler:S6(5.2,1.55,r),canoe:S6(5,.8,r),sub:S6(12,2,r)};b.add(ie.cargo.mesh),S.forEach((e,t)=>e.add(ie.tugs[t].mesh)),E.add(ie.trawler.mesh),D.add(ie.canoe.mesh),n.add(ie.sub.mesh);let ae=T6(_u?6:10),oe=E6(_u?8:14);n.add(ae.mesh,oe.mesh);let se=new v(new rt(.4,1,40).rotateX(-Math.PI/2),new h({color:0xffffff,transparent:!0,opacity:0,depthWrite:!1}));se.renderOrder=3,n.add(se);let ce={at:new m,turn:0,speed:0},le=new m,ue=[[-6.8,3.2],[-6.8,5.6]],[de,fe,pe]=[new m,new m,new m],me=(e,t,n)=>{let r=Math.max(_3(t,22+e*3,42)*(1-_3(t,57,71-e*2)),_3(t,116+e*2,131)*(1-_3(t,161,178-e*3)));n6(t,ce);let i=3.08+.7*_3(t,b3,b3+3)-.7*_3(t,x3-6,x3-1);le.set(i+1.3,0,e?-6.4:6.2).applyAxisAngle(he.DEFAULT_UP,ce.turn).add(ce.at);let[a,o]=ue[e];return n.set(h3(a,le.x,r),0,h3(o,le.z,r)+Math.sin(r*Math.PI)*(e?10:6)),r},ge=0,_e=-1e3,ve=0,ye=0,be={group:n,dive:null,rise:null,submarine:k,near(e){let t=(t,n,r,i)=>(de.set(0,i,-n).applyMatrix4(t.matrix),fe.set(0,i,n).applyMatrix4(t.matrix),e.distanceSqToSegment(de,fe)<r*r);return be.dive===null&&be.rise===null&&t(k,5,1.5,.8)?`submarine`:e.distanceToPoint(l.position)<1.3?`helicopter`:t(o,9.5,2.6,1.8)?`ship`:null},salute(){return ve<i6||ve>c6+6?(_e=ye,ge=ye-i6+2,!0):!1},move(e,t){ye=r.value=e,C6.value=1-.72*t;let n=(t,n=1)=>(Math.sin(e*.8+t)*.03+Math.sin(e*.47+t*2)*.03)*n;o.position.y=am+n(1,.7),o.rotation.z=Math.sin(e*.42)*.006,s.forEach((t,n)=>t.rotation.y=e*(n?-1.1:.8));let i=_3(e-_e,.4,5)*(1-_3(e-_e,16,22));c.forEach(({o:t,turn:n},r)=>t.rotation.y=n+i*(r===2?-.62:.62)+Math.sin(e*.11+r)*.03),ve=((e-ge)%r6+r6)%r6;let a=_3(ve,i6+5,i6+7.5)*(1-_3(ve,c6,c6+1.6)),f=g3(ve,i6-1,i6+7)*(1-g3(ve,c6+1,c6+9)),m=f>=1?ve:ve<c6?Math.max(0,ve-i6+1)**2/16:c6+1+(ve-c6-1)*(1-(ve-c6-1)/18);u.rotation.y=-m*13,d.rotation.x=m*19,p.material.opacity=.13*g3(f,.4,1),u.visible=!0;let h=l;if(ve<=o6||ve>=s6){let t=ve<=o6?_3(ve,a6-1,o6+1.5):1-_3(ve,s6-1.5,c6);h.position.copy(l6).lerp(u6,t),h.position.y+=n(1,.7)*(1-t)+Math.sin(e*1.7)*.05*t}let g=(()=>{let e=m3((ve-o6)/(s6-o6),0,1);return e<.14?e*e/.28/.86:e>.86?1-(1-e)*(1-e)/.28/.86:(e-.07)/.86})();ve>o6&&ve<s6&&d6.getPointAt(m3(g,0,1),h.position);let _=ve>o6&&ve<s6?Math.min(1,Math.min(ve-o6,s6-ve)/8):0;d6.getTangentAt(m3(g,.001,.999),pe),d6.getTangentAt(m3(g+.02,.001,.999),fe);let v=Math.atan2(pe.x,pe.z),O=Math.atan2(fe.x,fe.z)-v;O=Math.atan2(Math.sin(O),Math.cos(O)),h.rotation.y=_?v*((o6+s6)/2,1)*g3(_,0,1):0,h.rotation.x=.13*g3(_,0,.5)*(ve<s6-8?1:-.8),h.rotation.z=m3(-O*1.7,-.34,.34)*_,y.visible=a>0||f>0?e%1.2<.12:!1;let A=(e+60)%T3;b.visible=n6(A,ce),b.position.copy(ce.at),b.position.y+=n(3),b.rotation.y=ce.turn,ie.cargo.power.value=ce.speed*.9,ie.cargo.mesh.visible=ce.speed>.02;let j=b.visible?.45+.55*ce.speed:0;de.set(0,5.5,-10.7).applyAxisAngle(he.DEFAULT_UP,ce.turn).add(b.position);let ne=Math.floor(oe.mesh.count/2);for(let t=0;t<oe.mesh.count;t++){let n=(e*.17+t/ne)%1;if(t<ne)oe.set(t,de,n,j);else{let[e,r,i]=e3[t%2];oe.set(t,fe.set(e,r,i).add(o.position),n,.42)}}oe.done(),oe.mesh.material.opacity=.2-.08*t,S.forEach((t,r)=>{let i=me(r,A,de);me(r,A+.4,fe),pe.subVectors(fe,de);let a=pe.length()/.4,o=Math.PI*.5;n6(A,ce);let s=i>.5?ce.turn-Math.PI/2:o,c=g3(a,.25,1.1)*(i>.97?.35:1),l=a>.02?Math.atan2(pe.x,pe.z):s,u=Math.atan2(Math.sin(l)*c+Math.sin(s)*(1-c),Math.cos(l)*c+Math.cos(s)*(1-c)),d=Math.atan2(Math.sin(u-t.rotation.y),Math.cos(u-t.rotation.y));t.rotation.y+=d*.05,t.position.set(de.x,am+n(5+r,1.4),de.z),t.rotation.z=Math.sin(e*.9+r*2)*.025;let f=A>y3&&A<b3||A>x3&&A<C3?.6:0,p=ie.tugs[r];p.power.value+=(Math.max(f,Math.min(.8,a*.28))-p.power.value)*.05,p.mesh.visible=p.power.value>.03});let M=A-b3,le=M>=0&&M<x3-b3,ue=Math.floor(M/y6),xe=(M%y6+y6)%y6,Se=T.geometry.attributes.position;um.forEach((e,t)=>{let n=t*.7,[r,i]=le?v6(ue?_6:g6,xe-n):[p6,f6];C[t].position.set(e,0,r),w[t].position.set(e,i,r),[[-.9,-.36],[.9,-.36],[-.9,.36],[.9,.36]].forEach(([n,a],o)=>{Se.setXYZ(t*8+o*2,e+n,7.72,r+a),Se.setXYZ(t*8+o*2+1,e+n,i,r+a)});let a=M<0||M>=x3-b3+y6?0:_3(xe,ue===1?6:ue===0?20:4,39),o=function(e){let t=1.1/x6.getLength(),[n,r]=[x6.getPointAt((e+t)%1),x6.getPointAt((e-t+1)%1)];return tb.at.addVectors(n,r).multiplyScalar(.5),tb.turn=Math.atan2(n.x-r.x,n.z-r.z),tb}(((b6[0][0]-(e-.3))/x6.getLength()+a)%1),s=ee[t];s.position.copy(o.at),s.rotation.y=o.turn;let c=x[t],[l,u]=ue===0?[6.9,18]:[4.2,15.2],d=le&&ue<2&&xe-n>l&&xe-n<u,f=le&&(ue===0?xe-n>=u:ue===1&&xe-n<=l);c.visible=d||f||b.visible,d?(c.position.set(e,i,r),c.rotation.y=0):f?(c.position.set(0,1.58,-.3).applyAxisAngle(he.DEFAULT_UP,o.turn).add(o.at),c.rotation.y=o.turn-Math.PI/2):(c.position.set(0,hh[t][1]+1.12,hh[t][2]).applyAxisAngle(he.DEFAULT_UP,ce.turn).add(b.position),c.rotation.y=ce.turn-Math.PI/2)}),Se.needsUpdate=!0;let Ce=(t,r,i,a,o,s,c,l,u)=>{t.position.set(a+Math.cos(i)*s,am+n(u,2),o+Math.sin(i)*c),t.rotation.set(Math.sin(e*1.1+u)*.03,Math.atan2(-Math.sin(i)*s*l,Math.cos(i)*c*l),Math.sin(e*.8+u)*.045),r.power.value=.55};Ce(E,ie.trawler,e*.055,-14,53,26,8.5,1,11),Ce(D,ie.canoe,-e*.034+2,8,46,17,6,-1,14),ie.canoe.power.value=.3,te.forEach(({o:t,i:r})=>{t.position.y=am+n(20+r,1.8),t.rotation.z=Math.sin(e*.9+r*2)*.05}),ae.mesh.visible=t<.75,ae.mesh.visible&&ae.set(e);let we=be.rise===null,Te=be.dive??0,Ee=_3(Te,1,12.5),et=we?0:1-_3(be.rise,2.5,9),tt=we?_3(Te,4.6,10.6):1-_3(be.rise,.4,5.2);k.position.set(sm.x+Ee*Ee*9,am+n(7,1.1)*(1-tt)-tt*4.3,sm.z+Ee*17.5+et*2.4),k.rotation.set(tt*(1-tt)*(we?.42:-.5),Math.atan2(18*Ee,17.5)*g3(Ee,0,.25),Math.sin(e*.7)*.012*(1-tt));let nt=g3(Ee,.02,.2)*(1-g3(tt,.45,.95));ie.sub.power.value=nt,ie.sub.mesh.visible=nt>.02,ie.sub.mesh.position.set(k.position.x,am,k.position.z),ie.sub.mesh.rotation.y=k.rotation.y,se.position.set(k.position.x,am+.08,k.position.z+1),se.scale.set(1+tt*3.4,1,3+tt*5),se.material.opacity=Math.sin(tt*Math.PI)*.4*C6.value,re.forEach(e=>e.visible=be.dive!==null||!we||t>.4)}};return be}var tb={at:new m,turn:0},nb=dm.map(([e,t],n)=>({at:[e,am+5.8,t],colour:n?3797132:0xff4338})),rb=0xffa850,ib=250,ab=[5,0],ob=[0xff5f7e,0xffc24a,5234881,5941759,0xd077ff,0xff8c42],sb={uLamps:{value:null},uNight:{value:0},uLit:{value:1e3},uHome:{value:new _},uSnow:{value:0},uField:{value:new oe(0,9999,1,0)},uDark:{value:0},uTree:{value:1e3},uTreeA:{value:new L(1,1,1)},uTreeB:{value:new L(1,1,1)},uTreeOwn:{value:1},uWasA:{value:new L(1,1,1)},uWasB:{value:new L(1,1,1)},uWasOwn:{value:1},uSwap:{value:100},uFlash:{value:new L(0,0,0)}};function cb(e,t=1,n=0){let r=e.onBeforeCompile,i=Object.hasOwn(e,`customProgramCacheKey`)?e.customProgramCacheKey():`plain`;return e.onBeforeCompile=(i,a)=>{r.call(e,i,a),Object.assign(i.uniforms,sb,{uKeeps:{value:t},uOwn:{value:n}}),i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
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
          vec3 lamps = texture2D(uLamps, (vInCity.xz - vec2(${ab[0]}.0, ${ab[1]}.0)) / ${ib}.0 + 0.5).rgb;
          // The lamps are lower than the roofs, so walls catch the light and roofs stay dark
          float reaches = exp(-max(vInCity.y, 0.0) / 7.5) * (1.0 - 0.85 * smoothstep(0.2, 0.7, up) * smoothstep(2.2, 4.5, vInCity.y));
          float on = 1.0 - smoothstep(uLit - 9.0, uLit, distance(vInCity.xz, uHome));
          totalEmissiveRadiance += diffuseColor.rgb * lamps * reaches * on * uNight * mix(2.6, 1.25, white);
        }`)},e.customProgramCacheKey=()=>`${i}, under lamps`,e}var lb={home:[[-3,7,8,rb,.55],[5,6,7,0xffcf8a,.4],[7,-4,7,0xff9a5c,.35]],school:[[0,9,11,rb,.75],[-7,1,11,0xffb96a,.65],[4,-7,10,0xff9a4c,.55],[9,4,9,0xffc26b,.6]],university:[[-4,6,9,0xffc460,.8],[4,6,9,0xffc460,.8],[0,-6,9,8359423,.6],[7,0,7,0xff9d4d,.5],[-7,0,7,0xff9d4d,.5]],offices:[[-3,3,8,5086719,.9],[4,5,8,5625599,.8],[-7,-2,7,7041791,.7],[7,-2,7,5086719,.6]],lab:[[-3,6,9,4452532,.8],[5,5,8,4966655,.8],[-7,-1,7,4186252,.6],[7,-2,7,8031487,.6]],"coffee-shop":[[0,4,9,0xffa03c,.95],[-5,3,6,0xff6b57,.6],[5,3,6,0xffcf57,.6]],station:[[-4,5,8,0xffc983,.8],[4,5,8,0xffc983,.8],[0,-4,9,0xff8f5a,.5]],"secret-lair":[[0,0,7,0x9a4dff,.8]],"clock-tower":[[0,0,11,0xffb347,.95],[5,5,6,0xff6f91,.5],[-5,5,6,5232352,.5],[5,-5,6,0xb57bff,.5],[-5,-5,6,0xffd24f,.5]],cinema:[[0,6,9,0xff3f8e,1],[-6,2,7,0xb04dff,.8],[6,2,7,0xff5a4f,.8],[0,-6,8,8215551,.5]],"basketball-court":[[0,0,11,0xffd9a0,.6],[0,3,8,0xffb46a,.35]],"banyan-park":[[0,0,9,9305968,.55],[4,4,6,0xffc65c,.6],[-4,3,6,4646576,.5]],museum:[[-4,6,8,0xffd58a,.9],[4,6,8,0xffd58a,.9],[-7,-2,7,0xc77dff,.6],[7,-2,7,0xff8f6b,.6]],"signal-tower":[[0,1,8,0xff5247,.85],[-3,4,6,0xff9b4a,.5]],harbour:[...[-19,-8,3,14].map(e=>[e,-3,12,0xffbb6e,.42]),[8,2,14,0xffe0ad,.4],[6,-10,12,0xffa24a,.4],[-6.6,-5,8,0xffc983,.4],[-15,-4.5,9,5233151,.75],...[4.6,11,17.4,23.8].map(e=>[-15,e,8,0xffc470,.5]),[-18.9,14,13,0xcfe2ff,.55],[-11.9,15,8,5233151,.6],[-5,37.5,8,0xff5a4a,.4],[43,25,8,3797132,.35]],airport:[[-22,-7.5,15,0xffb866,1.15],[-8,-7.5,15,0xffb866,1.15],[6.8,-10,12,0xcfdcff,.75],[21.6,-8.5,13,0xffc675,1.25],[-29,1,15,0xfff0d4,.6],[-10,3,16,0xfff0d4,.6],[9,3,17,0xfff0d4,.75],[27,2,14,0xfff0d4,.55],[12,-21,9,0xffd9a0,.6],...[-34,-20,-6,8,22,36,50,64,77].map(e=>[e,19.2,13,e>70?0x9fd0ff:0xffe6bd,.4])],"night-market":[[-4,4,6,0xff5f7e,.9],[0,4,6,0xffb63f,.9],[4,4,6,5234881,.8],[-4,-2,6,0xd077ff,.8],[0,-2,6,0xff8c42,.8],[4,-2,6,5941759,.8]]},ub=(e,t)=>`rgba(${e>>16&255},${e>>8&255},${e&255},${t})`;function db(e){let t=1024,n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`);r.fillStyle=`#000`,r.fillRect(0,0,t,t),r.globalCompositeOperation=`lighter`;let i=t/ib;for(let[t,n,a,o,s]of e){let[e,c,l]=[(t-ab[0]+ib/2)*i,(n-ab[1]+ib/2)*i,a*i],u=r.createRadialGradient(e,c,0,e,c,l);for(let e of[0,.15,.3,.45,.6,.75,.9,1])u.addColorStop(e,ub(o,s*(1-e)**1.5*(1+.4*e)/1.05));r.fillStyle=u,r.fillRect(e-l,c-l,l*2,l*2)}let a=new fn(n);return a.flipY=!1,a.colorSpace=lt,a}function fb(e){let t=new N,n=new L;t.setAttribute(`position`,new o(e.flatMap(([e,t,n])=>[e,t,n]),3)),t.setAttribute(`tint`,new o(e.flatMap(([,,,,e])=>n.set(e).convertLinearToSRGB().toArray()),3)),t.setAttribute(`kind`,new o(e.flatMap(([,,,e,,t=0],n)=>[e,t,n*.618%1]),3));let r={value:1},i={value:0},a=new fe({uniforms:{...sb,uHeight:r,uTime:i},vertexShader:`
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
      }`,blending:2,transparent:!0,depthWrite:!1}),s=new te(t,a);s.frustumCulled=!1,s.renderOrder=5;let c=new _;return s.onBeforeRender=e=>{r.value=e.getDrawingBufferSize(c).y},{points:s,move:e=>i.value=e}}var pb=[null,[0xff9a2a,0xffb648],[2059263,8376575],[0xff2a1f,0xffb02a],[0xa03cff,0xff4fb4]];function mb(t,n,r){let i=new O,a=[...r?.spots??[]],s=[...r?.sparks??[]];sb.uSnow.value=+!!r;let c=t.find(e=>e.id===`airport`);if(c){let e=f.degToRad(c.turn);sb.uField.value.set(...c.position,Math.cos(e),Math.sin(e))}let l=11,u=()=>(l=l*16807%0x7fffffff)/0x7fffffff,d=e=>{let t=f.degToRad(e.turn);return(n,r)=>[e.position[0]+n*Math.cos(t)+r*Math.sin(t),e.position[1]-n*Math.sin(t)+r*Math.cos(t)]},p=[],v=new he,y=n.rail.getSpacedPoints(300),b=(e,n)=>!fm(e,n)&&!y.some(t=>Math.hypot(t.x-e,t.z-n)<2)&&!p.some(t=>Math.hypot(t.elements[12]-e,t.elements[14]-n)<5.5)&&!t.some(t=>{let[r,i]=[e-t.position[0],n-t.position[1]];return t.id===`airport`?r>-46&&r<96&&i>-25&&i<34:Math.hypot(r,i)<(ny(t.id)>13?14:8)}),x=(e,t,n,r)=>{let i=Math.floor(e.getLength()/n);for(let n=0;n<i;n++){let o=(n+.5)/i,c=e.getPointAt(o),l=e.getTangentAt(o),u=r&&n%2?-1:1,[d,m]=[c.x+l.z*t*u,c.z-l.x*t*u];if(!b(d,m))continue;v.position.set(d,0,m),v.rotation.set(0,Math.atan2(c.x-d,c.z-m),0),v.updateMatrix(),p.push(v.matrix.clone());let[h,g]=[f.lerp(d,c.x,.42),f.lerp(m,c.z,.42)];a.push([h,g,8.5,rb,1.05]),s.push([h,3.62,g,3.1,0xffbd6e])}};x(n.ring,2.75,7.5,!0),n.streets.forEach(e=>x(e,1.95,7,!0));let S=_n([new g(.07,.11,3.7,6).translate(0,1.85,0),new g(.2,.24,.3,8).translate(0,.15,0),new nn(.08,.08,1.15).translate(0,3.7,.5),new nn(.34,.08,.6).translate(0,3.74,1.05)]),C=new e(S,cb(new M({color:4015696,roughness:.6})),p.length);p.forEach((e,t)=>C.setMatrixAt(t,e)),C.frustumCulled=!1,C.castShadow=!0;let w=new h,T=new e(new nn(.28,.08,.52).translate(0,3.66,1.05),w,p.length);p.forEach((e,t)=>T.setMatrixAt(t,e)),T.frustumCulled=!1,i.add(C,T),n.shore.forEach(([e,t,n,r],i)=>{i%5==0&&a.push([n,r,8,2082761,.4]),i%9==4&&b(e,t)&&(a.push([e,t,5,0xffa659,.6]),s.push([e,.7,t,1.5,0xffb56b]))});let ee=[],E=[],D=null,te=(e,t,n,r=.9)=>{let i=Math.max(3,Math.round(e.distanceTo(t)/r)),a=e;for(let r=1;r<=i;r++){let o=e.clone().lerp(t,r/i);if(o.y-=Math.sin(r/i*Math.PI)*n,E.push(a.x,a.y,a.z,o.x,o.y,o.z),a=o,r===i)break;let c=ob[ee.length%ob.length];ee.push({at:o,colour:c}),s.push([o.x,o.y-.1,o.z,1.7,c,1])}};for(let e of t){let t=d(e),n=(e,n,r)=>{let[i,a]=t(e,r);return new m(i,n,a)},i=(e,t,r,i,a,o=0)=>{let c=n(e,t,r);s.push([c.x,c.y,c.z,i,a,o])};switch(e.nightOnly||(lb[e.id]??[]).forEach(([n,r,i,o,s])=>a.push([...t(n,r),i,o,s*(e.open?1:.8)])),e.id){case`clock-tower`:let t={spark:s.length,bulb:ee.length,wire:E.length/3,x:e.position[0],z:e.position[1]};for(let e=0;e<8;e++){if(r&&(e<2||e===7))continue;let t=(e+.5)*Math.PI/4,i=n(Math.sin(t)*7.4,3.4,Math.cos(t)*7.4);te(n(Math.sin(t)*1.8,8.6,Math.cos(t)*1.8),i,.9),E.push(i.x,0,i.z,i.x,3.4,i.z)}D={...t,lamp:s.length,bulbEnd:ee.length,wireEnd:E.length/3,end:0},i(0,17,0,3,0xffa53d);for(let[e,t]of[[2.12,2.12],[-2.12,2.12],[2.12,-2.12],[-2.12,-2.12]])i(e,12.4,t,1.5,0xffc56b);for(let e of[-1.25,1.25])i(e,2.05,2.5,1.6,0xffc56b);D.end=s.length;break;case`night-market`:for(let e of[-5.9,-2,2,5.9])te(n(e,3.1,-4.6),n(e,3.1,4),.5,.8);for(let e of[-4.8,-.5,4.2])te(n(-6,3.2,e),n(6,3.2,e),.4,.8);break;case`coffee-shop`:te(n(-3.6,2.9,2.6),n(3.6,2.9,2.6),.35,.7),te(n(-3.6,2.9,2.6),n(-5.6,2.6,5.4),.3,.7),te(n(3.6,2.9,2.6),n(5.6,2.6,5.4),.3,.7);break;case`cinema`:for(let e=-4;e<=4;e+=.8)i(e,4.35,4.5,1,e%1.6?0xffd36b:0xff6fae,1);for(let e=1;e<9;e+=.9)i(-3.8,e,4,1,0xff4f9a,1);break;case`banyan-park`:for(let[e,t,n,r]of[[0,7,0,3.5],[-3,6,1,2.6],[3,6.2,-.6,2.7],[.6,6,2.9,2.3]])for(let a=0;a<9;a++){let[o,s]=[u()*6.3,u()*1.3-.45],c=Math.sqrt(1-s*s)*r;i(e+Math.cos(o)*c,t+s*r,n+Math.sin(o)*c,.9,a%3?0xffd27a:0x9dff8a,1)}break;case`basketball-court`:for(let e of[-6,6])i(e,8.75,-4.5,5,0xe9f4ff);break;case`signal-tower`:i(0,21.8,0,3.6,0xff4338,2);for(let e of[8,12,16])i(0,e+.4,1,1.4,0xff6a50);break;case`offices`:for(let e of[-5.6,.4])i(e,15.2,1.5,1.5,0xff5247,2);break;case`harbour`:if(!e.open)break;for(let[e,t]of[[4.6,1],[11,-1],[17.4,1],[23.8,-1]])i(-15+t*1.06,2.5,e,2.2,0xffc470);for(let e of um){for(let t of[-4,1.4,6])i(e,8,t,2.4,0xfff0d4);i(e,11.4,-1.4,2,0xff4338,2)}for(let{at:[e,t,n],colour:r}of nb)i(e,t,n,5,r,2);for(let e=0;e<12;e++)i(-15+Math.sin(e*.5236)*3.3,2.75,-5+Math.cos(e*.5236)*3.3,1.2,8382207,1);for(let e=-20;e<21;e+=5.8)i(e,.5,-.3,1.2,0xffb35c);te(n(-9.4,2.35,-6.4),n(-3.8,2.35,-6.4),.3,.7);break;case`airport`:for(let e=-39;e<=69;e+=6)for(let t of[14.15,24.25])i(e,.48,t,2.3,e<-30?0xff5a4a:0xffe9c4);for(let e=-36;e<=66;e+=4)i(e,.24,19.2,1.3,e<-28?0xff5a4a:0xf4f8ff);for(let e of[-3.6,-1.8,0,1.8,3.6])i(66.6,.3,19.2+e,2,4849547);for(let e=0;e<12;e++)i(77+Math.cos(e*.5236)*7.8,.3,19.2+Math.sin(e*.5236)*7.8,1.7,4892927);for(let e of[-24.6,-5.2,11])for(let t of[9.6,11.4,13.2,15]){i(e,.24,t,1.2,5963680);for(let n of[-2.7,2.7])t>11&&i(e+n,.3,t,1.5,4892927)}for(let e=0;e<5;e++)for(let t of[-1.4,-.7,0,.7,1.4])i(86+e*3.2,.62,19.2+t*(1-e*.06),2,0xfff6dd,e%2?0:1);for(let e=0;e<4;e++)i(51+e*.85,.36,25.95,1.1,e<2?0xffffff:0xff4b42);i(7.35,19.5,-11.82,2.8,0xff4338,2);for(let e of[-17.35,-12.25])i(e,2.25,-7.25,1.6,0xffc56b);for(let e of[-24.6,-14.8,-5])i(e,5.2,-7.6,2.1,0xffcb7d);for(let e of[18.6,21.6,24.6])i(e,4.3,-9.4,1.8,0xffc470);for(let[e,t]of[[-32.2,-6.2],[1.8,-6.2],[16.4,-5.9]])for(let n of[-.55,0,.55])i(e+n,7.65,t,2.3,0xfff0d4);if(r){for(let e of[-29.6,-10])for(let t=0;t<=18;t++)i(e+t*.55,5.05-Math.abs(Math.sin(t*.7))*.22,-8.1,.8,ob[t%ob.length],+(t%3==0));for(let e=0;e<16;e++)i(-9.2+Math.cos(e*2.4)*.9*(1-e/16),.75+e/16*1.9,-5.4+Math.sin(e*2.4)*.9*(1-e/16),.7,ob[e%ob.length],1);i(-9.2,2.9,-5.4,1.8,0xffd36b)}}}for(let e=0;e<70;e++){let e=n.trees[Math.floor(u()*n.trees.length)];s.push([e.x+u()*2-1,e.y+2.6+u()*1.6,e.z+1.4,1.5,u()>.4?0xd9ff6b:0xffd86b,3])}let k=new e(new pt(.15,7,5),new h({toneMapped:!1}),ee.length);ee.forEach(({at:e,colour:t},n)=>{k.setMatrixAt(n,new be().makeTranslation(e.x,e.y-.1,e.z)),k.setColorAt(n,new L(t))}),k.frustumCulled=!1;let A=new pn(new N().setAttribute(`position`,new o(E,3)),new yn({color:4869980,transparent:!0,opacity:.45})),j=fb(s);i.add(k,A,j.points);let ne=t.find(e=>e.id===`home`),re=new _(...ne?.position??[0,0]);sb.uHome.value.copy(re);let ie=sb.uSnow.value;sb.uLamps.value=db(a);let ae=1,oe=[0,1],se=1/0,ce=0,le=0,ue={group:i,dress(){ce=(ce+1)%pb.length,sb.uWasA.value.copy(sb.uTreeA.value),sb.uWasB.value.copy(sb.uTreeB.value),sb.uWasOwn.value=sb.uTreeOwn.value,sb.uSwap.value=-1;let e=pb[ce];sb.uTreeOwn.value=+!e,e&&[sb.uTreeA,sb.uTreeB].forEach((t,n)=>t.value.set(e[n]).convertLinearToSRGB())},climb:e=>void(sb.uSwap.value=e),move:j.move,sink(e,t){if(!D||e===le)return;le=e;let n=(t,n,r)=>n<.01?n:f.lerp(n,Math.max(.5,(Math.hypot(t-D.x,r-D.z)-5.6)*1.9),e),[r,i]=[j.points.geometry.attributes.position,A.geometry.attributes.position];for(let i=D.spark;i<D.end;i++){let[a,o,c]=s[i];r.setY(i,i<D.lamp?n(a,o,c):o-e*t)}for(let e=D.wire;e<D.wireEnd;e++)i.setY(e,n(E[e*3],E[e*3+1],E[e*3+2]));let a=new be;for(let e=D.bulb;e<D.bulbEnd;e++){let{at:t}=ee[e];k.setMatrixAt(e,a.makeTranslation(t.x,n(t.x,t.y-.1,t.z),t.z))}r.needsUpdate=i.needsUpdate=k.instanceMatrix.needsUpdate=!0},thaw:e=>void(sb.uSnow.value=ie*e),stage(e,t,n,r=1/0,i){i?sb.uHome.value.set(i.x,i.z):sb.uHome.value.copy(re),ae=e,se=r,sb.uTree.value=t,sb.uFlash.value.copy(n),ue.set(...oe)},set(e,t){oe=[e,t],sb.uDark.value=e,sb.uNight.value=e*ae,sb.uLit.value=se<1e3?se:t>=1?1e3:f.smoothstep(t,.25,1)*150,w.color.set(0x9aa0a4).lerp(new L(0xffd79a),e*ae*(t<.6?0:1)),j.points.visible=e>.02,k.visible=A.visible=t>.55}};return ue}var hb=`#8b5e3c`,gb=`#d42a2f`,_b=`#f4f7fb`,vb=[0,1,2].flatMap(e=>[-.52,.52].map(t=>({x:t,y:.3+e*.1,z:3+e*1.75,late:e*.9+(t>0?.55:0)}))),yb=[[-.12,.36,0],[.12,.36,.5],[-.12,-.34,2.9],[.12,-.34,3.4]];function bb(t=e=>e){let n=new O,r=t(hu(new M({vertexColors:!0,roughness:.7,emissive:0xffffff,emissiveIntensity:0}))),i=e=>{let t=new Tu(Cl);return e(t),t.build(r,r).children[0].geometry},a=new O;a.add(new v(i(e=>{e.of(`gloss`).soft(1.3,.55,2.2,0,.45,0,`#c4252b`,.4).soft(1.3,1,.3,0,.7,-.95,`#c4252b`,.4).box(1.36,.08,2.1,0,.98,.05,H);for(let t of[-.55,.55])e.of(`metal`).tube([[t,.12,-1.3],[t,.1,.9],[t,.3,1.45],[t,.7,1.45]],.05,H).rod([t,.12,-.6],[t,.5,-.6],.035,H).rod([t,.12,.6],[t,.5,.6],.035,H);e.of(`fabric`).globe(.55,0,1.25,-.55,`#8a5a34`).rod([0,1.6,-.55],[.05,1.95,-.6],.2,`#8a5a34`,.26).of(`paint`).box(.3,.3,.3,.38,1.35,-.6,`#2f7a4b`).box(.32,.06,.32,.38,1.47,-.6,H).box(.26,.34,.26,-.38,1.4,-.5,`#3f6fc0`).box(.28,.36,.06,-.38,1.4,-.5,_b)}),r));let o=new O;o.position.set(0,1,.3),o.add(new v(i(e=>{e.of(`fabric`).globe(.44,0,.22,0,gb).of(`paint`).cylinder(.45,.45,.09,0,.1,0,`#2b2f36`,18).box(.14,.11,.05,0,.09,.44,H),e.globe(.23,0,.8,.02,`#d9a07c`).globe(.045,0,.8,.25,`#c9705a`).of(`fabric`).globe(.2,0,.66,.13,_b).globe(.13,-.1,.74,.16,_b).globe(.13,.1,.74,.16,_b),e.of(`gloss`).globe(.026,-.08,.87,.23,`#2b2f36`).globe(.026,.08,.87,.23,`#2b2f36`),e.of(`fabric`).cylinder(.24,.25,.09,0,.92,0,_b,18).rod([0,.98,0],[.12,1.38,-.18],.22,gb,.03).globe(.08,.13,1.39,-.2,_b),e.rod([-.34,.42,.05],[-.28,.2,.5],.12,gb,.1).globe(.12,-.28,.19,.52,_b).globe(.09,-.27,.18,.6,`#2b2f36`)}),r));let s=new O;s.position.set(.34,.45,.02),s.add(new v(i(e=>e.of(`fabric`).rod([0,0,0],[.12,.5,.05],.12,gb,.1).globe(.12,.13,.52,.05,_b).globe(.1,.15,.62,.05,`#2b2f36`)),r)),o.add(s),a.add(o),n.add(a);let c=(t,i)=>{let a=new e(t,r,i);return a.frustumCulled=!1,a.instanceMatrix.setUsage(ce),n.add(a),a},l=c(i(e=>e.of(`fabric`).pillow(.36,.42,1,0,0,0,hb,0,.5).globe(.09,0,.12,-.5,_b).of(`gloss`).box(.4,.07,.12,0,.02,.2,`#b5262b`).globe(.05,0,-.18,.28,H)),6),u=c(i(e=>{e.of(`fabric`).rod([0,0,0],[0,.4,.2],.12,hb,.09).pillow(.2,.2,.42,0,.45,.34,hb,.2,.5).of(`gloss`).globe(.045,0,.42,.55,`#2b2f36`).globe(.024,-.09,.52,.34,`#1b1d20`).globe(.024,.09,.52,.34,`#1b1d20`);for(let t of[-1,1])e.of(`fabric`).rod([t*.08,.52,.2],[t*.24,.58,.14],.05,hb,.015,6).of(`wood`).tube([[t*.06,.55,.2],[t*.25,.8,.1],[t*.22,1.05,.2]],.025,`#d9c29a`).rod([t*.22,.77,.12],[t*.36,.92,.26],.02,`#d9c29a`).rod([t*.24,.92,.15],[t*.34,1.05,.05],.016,`#d9c29a`)}),6),d=c(i(e=>e.of(`fabric`).rod([0,.04,0],[0,-.34,0],.085,hb,.05,8)),24),p=c(i(e=>e.of(`fabric`).rod([0,.02,0],[0,-.3,0],.048,`#74492d`,.035,7).of(`gloss`).rod([0,-.29,0],[0,-.36,.02],.045,`#2b2f36`,.05,7)),24),g=new v(new pt(.08,10,8),new h({color:0xff3a30,toneMapped:!1}));n.add(g);let _=new Float32Array(168),y=new pn(new N().setAttribute(`position`,new vn(_,3)),new yn({color:7028002}));y.frustumCulled=!1,n.add(y);let[b,x,S,C]=[0,1,2,3].map(()=>new he),w=(e,t,n,r)=>(e.updateMatrix(),t&&e.matrix.premultiply(t),n.setMatrixAt(r,e.matrix),e.matrix),T=new m,ee=!1,[E,D]=[0,0];return{group:n,carry(e){ee=e,o.scale.x=e?-1:1},hand:e=>s.localToWorld(e.set(.15,.62,.05)),pose(e,t,n){E+=f.clamp(e-D,0,.1)*(4.2+t*3.6),D=e,vb.forEach(({x:n,y:r,z:i,late:a},o)=>{let s=E+a;b.position.set(n,r+.55+Math.sin(s)*.13*(.35+t*.65),i+Math.cos(s)*.05),b.rotation.set(Math.cos(s)*.17*(.3+t*.7),0,Math.sin(s*.5)*.03);let c=w(b,null,l,o);x.position.set(0,.12,.42),x.rotation.set(-Math.cos(s+.5)*.2*(.4+t*.6)+.06,Math.sin(e*.7+o)*.12,0);let f=w(x,c,u,o);o===5&&g.position.copy(T.set(0,.44,.6).applyMatrix4(f)),yb.forEach(([e,n,r],i)=>{let a=Math.sin(s+r);S.position.set(e,-.14,n),S.rotation.set(-a*(.3+.62*t)-(n>0?.25:-.2)*t,0,0);let l=w(S,c,d,o*4+i);C.position.set(0,-.33,0),C.rotation.set((n>0?1:.8)*Math.max(0,Math.cos(s+r))*(.5+.85*t)+.12,0,0),w(C,l,p,o*4+i)})});for(let e of[l,u,d,p])e.instanceMatrix.needsUpdate=!0;a.rotation.set(Math.sin(e*1.7)*.03,0,Math.sin(e*1.15)*.05),a.position.y=Math.sin(e*1.7+1)*.06,o.rotation.set(Math.sin(e*2.1)*.04,Math.sin(e*.6)*.2*n,Math.sin(e*1.3)*.05),ee?s.rotation.set(.15,0,-.62+Math.sin(e*1.9)*.07):s.rotation.set(.5*(1-n),0,f.lerp(-1.5,-.25+Math.sin(e*8.5)*.42,n));let r=0;for(let t of[-1,1]){let n=(n,r)=>r===0?f.lerp(t*.18,t*.5,Math.min(1,n*1.6)):r===1?1.2+a.position.y*(1-n)-Math.sin(n*Math.PI)*(.16+.06*Math.sin(e*9))+Math.sin(n*13-e*11)*.03+n*.12:.9+n*5.9;for(let e=0;e<14;e++)for(let t of[e,e+1])for(let e=0;e<3;e++)_[r++]=n(t/14,e)}y.geometry.attributes.position.needsUpdate=!0}}}function xb(e=260,t=.7){let[n,r]=[new Float32Array(e*3),new Float32Array(e*2).fill(-100)],i=new N().setAttribute(`position`,new vn(n,3)).setAttribute(`born`,new vn(r,2)),a={uTime:{value:0},uHeight:{value:1},uSize:{value:t}},o=new te(i,new fe({uniforms:a,vertexShader:`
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
      }`,blending:2,transparent:!0,depthWrite:!1}));o.frustumCulled=!1,o.renderOrder=7;let s=new _;o.onBeforeRender=e=>a.uHeight.value=e.getDrawingBufferSize(s).y;let c=0;return{points:o,drop(t,a,o){for(let e=0;e<3;e++)n[c*3+e]=t.getComponent(e)+(Math.random()-.5)*2*a;r[c*2]=o,r[c*2+1]=Math.random(),c=(c+1)%e,i.attributes.position.needsUpdate=i.attributes.born.needsUpdate=!0},move:e=>a.uTime.value=e}}var Sb=.62,Cb=2/1.62,wb=e=>{let t=2/1.62,n=f.clamp(e,0,1);return n<Sb?t*n:t*(n-(n-Sb)**2/.76)},Tb=7.5,Eb=5,e8=1.15,t8=.4,n8=class{stops;group=new O;hit;guest=null;sleigh;trail=xb();gift;round=0;began=0;legs;last=-1;bank=0;heading=0;looped=-10;now=0;dropped=!1;constructor(e,t){this.stops=e,this.sleigh=bb(t),this.sleigh.group.scale.setScalar(e8),this.hit=new v(new nn(5,5,11),new h({visible:!1})),this.hit.position.set(0,1,2.6),this.hit.userData.santa=!0,this.sleigh.group.add(this.hit);let n=new Tu(Cl).of(`paint`).box(.7,.6,.7,0,0,0,`#c62f36`).box(.12,.62,.72,0,0,0,H).box(.72,.62,.12,0,0,0,H).globe(.12,-.1,.68,0,H).globe(.12,.1,.68,0,H),r=t(hu(new M({vertexColors:!0,roughness:.6})));this.gift=n.build(r,r),this.gift.visible=!1,this.group.add(this.sleigh.group,this.trail.points,this.gift),this.plan()}plan(){let e=this.stops[this.round*3%this.stops.length],t=(e,t,n)=>new m(e,t,n),n=t(8,31,-58),r=t(e.x,e.top+2.6,e.z),i=this.round%2?-1:1;this.legs={stop:e,down:new F([n,t(8-i*52,27,-36),t(8-i*62,24,8),t((e.x-i*40)/2,Math.max(19,e.top+8),Math.max(30,e.z+22)),t(e.x-i*7,e.top+5,e.z+5),r],!1,`centripetal`),off:new F([r,t(e.x+i*8,e.top+5,e.z-2),t((e.x+i*52)/1.6,22,e.z/2+6),t(8+i*60,27,-20),t(8+i*34,31,-52),n],!1,`centripetal`),downFor:0,offFor:0},this.legs.downFor=this.legs.down.getLength()/Tb*Cb,this.legs.offFor=this.legs.off.getLength()/Tb*Cb,this.dropped=!1}greet(){this.now-this.looped>3.4&&(this.looped=this.now)}again(){this.began=this.now,this.plan()}get position(){return this.sleigh.group.position}carry(e){this.sleigh.carry(e)}hand(e){return this.sleigh.group.updateMatrixWorld(),this.sleigh.hand(e)}move(e){let t=this.sleigh.group;this.began||=e-9;let n=Math.min(.1,Math.max(0,e-this.now));this.now=e;let r=new m,i=1,a=f.smoothstep(Math.sin(e*.45),.25,.6),{down:o,off:s,downFor:c,offFor:l,stop:u}=this.legs,d=e-this.began,p=this.guest?.(t.position,r)||0;if(t.scale.setScalar(e8*(p||1)),p)a=1;else if(d<c){let e=wb(d/c);o.getPointAt(e,t.position),r.copy(t.position).add(o.getTangentAt(e)),i=f.lerp(t8,1,f.smoothstep(c-d,0,4))}else if(d<c+Eb){let n=(d-c)/Eb;t.position.copy(o.getPointAt(1)),t.position.y+=Math.sin(n*Math.PI*2)*Math.sin(n*Math.PI)*.45;let l=f.smootherstep(n,0,1);r.copy(o.getTangentAt(1)).lerp(s.getTangentAt(0),l).add(t.position),i=t8,a=1,this.deliver(n,u,e)}else{let n=1-wb(1-Math.min(1,(d-c-Eb)/l));s.getPointAt(n,t.position),r.copy(t.position).add(s.getTangentAt(n)),i=f.lerp(t8,1,f.smoothstep(d-c-Eb,0,3)),this.gift.visible=!1,n>=1&&(r.copy(t.position).add(s.getTangentAt(1)),this.round++,this.began=e,this.plan())}let h=Math.atan2(r.x-t.position.x,r.z-t.position.z),g=Math.atan2(Math.sin(h-this.heading),Math.cos(h-this.heading));this.heading=h,n&&(this.bank+=(f.clamp(-g/n*.55,-.42,.42)-this.bank)*Math.min(1,n*2.5)),t.lookAt(r),t.rotateZ(this.bank);let _=(e-this.looped)/2.8;if(_<1){let e=f.smootherstep(_,0,1)*Math.PI*2,n=new m(0,0,1).applyQuaternion(t.quaternion);t.position.addScaledVector(n,Math.sin(e)*5.5).add(new m(0,(1-Math.cos(e))*5.5,0)),t.rotateX(-e),a=1}this.sleigh.pose(e,i,a);let v=1/(_<1?85:20+i*34);for(e-this.last>1&&(this.last=e);this.last<e;)this.last+=v,t.updateMatrixWorld(),this.trail.drop(new m((Math.random()-.5)*1.2,.1,-1.4+(Math.random()<.3?5*Math.random():0)).applyMatrix4(t.matrixWorld),.35,e);this.trail.move(e)}deliver(e,t,n){let r=(e-.3)/.34;if(this.gift.visible=r>0&&r<1,this.gift.visible&&(this.gift.position.set(t.x,f.lerp(t.top+2.7,t.top-.3,r**1.7),t.z),this.gift.rotation.set(r*1.3,r*5,0),this.gift.scale.setScalar(1.15-.45*Math.max(0,r-.7)/.3)),r>=1&&!this.dropped){this.dropped=!0;for(let e=0;e<46;e++)this.trail.drop(new m(t.x,t.top+.5,t.z),1.3,n+Math.random()*.25)}}},r8=[{h:0,sky:1385020,fog:1385020,sun:0x9db4ea,sunPower:1,fill:8360912,fillPower:1.05},{h:5,sky:2043207,fog:2043207,sun:0x9fb4e0,sunPower:1,fill:8820684,fillPower:1.05},{h:6.5,sky:0xd9b7a0,fog:0xd9b7a0,sun:0xffc793,sunPower:2.4,fill:0xd6cfd0,fillPower:1.3},{h:9,sky:0xc4d6de,fog:0xc4d6de,sun:0xfff3df,sunPower:3.1,fill:0xdfe9ee,fillPower:1.7},{h:15.5,sky:0xc4d6de,fog:0xc4d6de,sun:0xfff3df,sunPower:3.1,fill:0xdfe9ee,fillPower:1.7},{h:17.9,sky:9274516,fog:9274516,sun:0xffc08a,sunPower:2.7,fill:0xaebbd6,fillPower:1.75},{h:18.5,sky:4672095,fog:4672095,sun:0xffa877,sunPower:1.5,fill:9411773,fillPower:1.3},{h:19.2,sky:1779524,fog:1779524,sun:0x9db4ea,sunPower:1,fill:8623568,fillPower:1.05},{h:24,sky:1385020,fog:1385020,sun:0x9db4ea,sunPower:1,fill:8360912,fillPower:1.05}],i8=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Colombo`,hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`});function a8(e=new Date){let t=i8.format(e),[n,r]=t.split(`:`).map(Number);return{text:t,hour:n+r/60}}var o8=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Colombo`,day:`numeric`,month:`numeric`,year:`numeric`});function s8(e=new Date){let[t,n,r]=o8.format(e).split(`/`).map(Number);return{day:t,month:n,year:r}}function c8(e){return e===`live`?a8().hour:{evening:18.05,day:11,night:21.5}[e]}var l8=e=>e>=18.5||e<6;function u8(e){let t=r8.findIndex(t=>t.h>e),n=r8[t===-1?r8.length-1:t],r=r8[Math.max(0,(t===-1?r8.length:t)-1)],i=n.h===r.h?0:(e-r.h)/(n.h-r.h),a=(e,t)=>new L(e).lerp(new L(t),i),o=l8(e),s=f.clamp((e-6)/12.5,0,1),c=o?new m(-40,80,45):new m(Math.cos(s*Math.PI)*90,30+Math.sin(s*Math.PI)*70,48),l=f.smoothstep(e,16.6,18.2),u=1-f.smoothstep(e,5.6,7);return{sky:a(r.sky,n.sky),sun:a(r.sun,n.sun),sunPower:f.lerp(r.sunPower,n.sunPower,i),fill:a(r.fill,n.fill),fillPower:f.lerp(r.fillPower,n.fillPower,i),sunAt:c,glow:Math.max(l,u)}}function d8(e=new Date){let{month:t,day:n}=s8(e);return t===12||t===1&&n<=6}var f8=`#1f5f3c`,p8=`#2f7a4b`,m8=`#f4f7fb`,h8=`#dcb863`,g8=[`#d8322f`,`#e8b53a`,`#3f7fd0`,`#c9417f`,`#f1ede0`],_8=[0xff4f4f,0xffc24a,5628042,5941759,0xff7ac8],v8={x:-3.2,z:4,tall:9.4,wide:2.9},y8={x:3,z:4.9,size:1.45};function b8(e,t,n,r,i=!0){let a=t*.1;e.of(`wood`).cylinder(n*.08,n*.11,a*1.6,0,0,0,V,10).of(`leaf`);for(let i=0;i<r;i++){let o=i/r,s=a+(t-a)*o,c=n*(1-o)**.92,l=(t-a)/r*1.75;e.at(0,s,0,i*23,e=>{e.of(`leaf`).cylinder(c*.3,c*.9,Math.min(l,t-s),0,0,0,i%2?f8:`#1b5636`,13);let r=Math.round(9+13*(1-o));for(let t=0;t<r;t++){let i=t/r*Math.PI*2,[a,s]=[Math.cos(i),Math.sin(i)];e.rod([a*c*.62,l*.36,s*c*.62],[a*c*1.08,-l*.07,s*c*1.08],n*.085*(1-o*.5),t%2?p8:f8,.01,5)}})}if(i)for(let i=0;i<r*6;i++){let o=(i+.5)/(r*6),s=i*2.4,c=n*(1-o)**.92*.93+n*.03;e.of(`gloss`).globe(n*.055,Math.cos(s)*c,a+(t-a)*o+t*.02,Math.sin(s)*c,g8[i%g8.length])}e.of()}function x8(e,t,n,r,i,a){e.of(`gloss`);for(let o=0;o<5;o++){let s=Math.PI/2+o*Math.PI*2/5;e.rod([n,r,i],[n+Math.cos(s)*t,r+Math.sin(s)*t,i],t*.3,a,.01,6)}e.of()}function S8(e,t,n,r,i,a,o,s){e.at(t,0,n,s,e=>{e.of(`paint`).box(r,i,r,0,0,0,a).box(r*.16,i+.02,r+.02,0,0,0,o).box(r+.02,i+.02,r*.16,0,0,0,o);for(let t of[-1,1])e.globe(r*.13,t*r*.13,i+r*.1,0,o);e.of()})}function C8(e,t,n,r,i,a,o=0){e.at(t,o,n,i,e=>{let t=e=>e*r;e.of(`paint`).globe(t(.62),0,t(.5),0,m8).globe(t(.45),0,t(1.32),0,m8).globe(t(.32),0,t(1.95),0,m8);for(let n of[1.12,1.34,1.56])e.globe(t(.045),0,t(n),t(.44-Math.abs(n-1.32)*.28),U);for(let n of[-1,1])e.globe(t(.045),t(n*.11),t(2.03),t(.29),U),e.of(`wood`).rod([t(n*.36),t(1.45),0],[t(n*.95),t(1.85),t(.1)],t(.035),V,t(.02),6).rod([t(n*.78),t(1.74),t(.07)],[t(n*.8),t(1.98),t(.1)],t(.02),V,t(.012),5).of(`paint`);e.rod([0,t(1.94),t(.28)],[0,t(1.9),t(.62)],t(.06),`#e8792b`,.004,8),e.of(`fabric`).cylinder(t(.33),t(.35),t(.15),0,t(1.62),0,a,18).box(t(.15),t(.5),t(.07),t(.2),t(1.2),t(.38),a),e.of(`paint`).cylinder(t(.42),t(.42),t(.05),0,t(2.18),0,U,18).cylinder(t(.25),t(.27),t(.4),0,t(2.2),0,U,18).cylinder(t(.275),t(.275),t(.08),0,t(2.23),0,a,18).of()})}function w8(e,t,n,r,i,a,o,s=`hood`,c=0){e.at(t,c,n,r,e=>{let t=e=>e*i;if(e.of(`fabric`).turned([[0,0],[.24,0],[.22,.12],[.15,.5],[.16,.72],[.09,.8],[0,.82]].map(([e,n])=>[t(e),t(n)]),0,0,0,a,14),e.turned([[.25,.02],[.2,.35],[.185,.72],[.08,.81]].map(([e,n])=>[t(e),t(n)]),0,0,t(-.035),o,14),e.of(`paint`).globe(t(.105),0,t(.89),t(.01),`#c48a62`),(s===`veil`||s===`hood`)&&e.of(`fabric`).globe(t(.125),0,t(.915),t(-.035),o),s===`crown`&&e.of(`metal`).cylinder(t(.12),t(.1),t(.1),0,t(.96),0,H,10).of(`gloss`).box(t(.13),t(.11),t(.11),0,t(.5),t(.2),H),s===`angel`){for(let n of[-1,1])e.of(`paint`).pillow(t(.42),t(.62),t(.06),n*t(.27),t(.62),t(-.12),W,0,.5);e.of(`metal`).cylinder(t(.13),t(.13),t(.02),0,t(1.05),0,H,16)}else for(let n of[-1,1])e.of(`fabric`).rod([n*t(.14),t(.68),0],[n*t(.05),t(.52),t(.19)],t(.045),a,t(.04),8);e.of()})}function T8(e,t,n,r,i,a,o){e.at(t,0,n,r,e=>{let t=e=>e*i;e.of(`fabric`).pillow(t(.46),t(.5),t(1),0,t(.62),0,a,0,.5);for(let n of[-1,1])for(let r of[-1,1])e.rod([n*t(.14),0,r*t(.32)],[n*t(.14),t(.45),r*t(.3)],t(.05),o===`sheep`?U:a,t(.07),7);e.rod([0,t(.75),t(.42)],[0,t(1),t(.62)],t(.15),a,t(.12),9).pillow(t(.25),t(.27),t(.44),0,t(1.02),t(.76),o===`sheep`?U:a,.25,.5);for(let n of[-1,1])o===`ox`?e.of(`paint`).rod([n*t(.1),t(1.13),t(.62)],[n*t(.27),t(1.3),t(.66)],t(.035),W,.004,6).of(`fabric`):e.rod([n*t(.08),t(1.12),t(.6)],[n*t(o===`donkey`?.13:.2),t(o===`donkey`?1.42:1.08),t(.55)],t(.045),a,t(.015),6);e.of()})}function E8(e){e.of(`stone`).soft(4.7,.16,3.3,0,0,.25,`#b9a37c`,.3).of(`wood`);for(let t of[-1.75,1.75])for(let n of[-.95,.75])e.rod([t,.1,n],[t,1.75,n],.075,V);for(let t=0;t<9;t++)e.box(.36,1.62+t%2*.05,.05,-1.6+t*.4,.12,-.98,t%3?B:V);for(let t of[-1.75,1.75])for(let n=0;n<3;n++)e.box(.05,.3,1.6,t,.2+n*.36,-.1,n%2?B:V);e.box(3.7,.1,.1,0,1.72,.75,V);for(let t of[-1,1])for(let n=0;n<9;n++)e.of(`fabric`).tilted(.46,.1,1.42,-1.92+n*.48,2.12+n%2*.025,-.1+t*.6,t*.62,n%2?h8:`#c9a352`);e.of(`fabric`).rod([-2.15,2.52,-.1],[2.15,2.52,-.1],.09,`#b98f42`);for(let t=0;t<40;t++)e.of(`leaf`).fronds(3,.22,.025,(e.random()-.5)*3.4,.17,(e.random()-.35)*1.9,h8,.6);e.at(0,.16,.42,0,e=>{e.of(`wood`).tilted(.72,.28,.04,0,.36,.17,.4,B).tilted(.72,.28,.04,0,.36,-.17,-.4,B);for(let t of[-.3,.3])e.rod([t,0,-.2],[t,.4,.16],.03,V).rod([t,0,.2],[t,.4,-.16],.03,V);e.of(`fabric`).pillow(.7,.18,.34,0,.4,0,h8,0,.5).pillow(.42,.16,.2,.05,.52,0,`#ffffff`,0,.6).of(`paint`).globe(.085,-.2,.58,0,`#d39a72`).of()}),w8(e,-.62,.3,50,1.05,`#f3eee2`,`#3a73c4`,`veil`,.16),w8(e,.66,.22,-50,1.28,`#8a6a48`,`#6a4a30`,`hood`,.16),T8(e,-1.2,-.42,40,.8,`#8c5a38`,`ox`),T8(e,1.22,-.45,-40,.8,`#8f8d8c`,`donkey`),w8(e,-1.75,1.35,120,1.15,`#a9713f`,`#5f7f45`),e.of(`wood`).tube([[-1.5,.1,1.55],[-1.5,1.25,1.55],[-1.42,1.42,1.55],[-1.32,1.34,1.55]],.025,V).of(),T8(e,-.95,1.5,65,.55,W,`sheep`),T8(e,-2.1,.5,60,.48,W,`sheep`),w8(e,1.25,1.35,-130,1.2,`#b5322c`,`#7d2a78`,`crown`),w8(e,1.75,1.05,-115,1.2,`#2f7f6d`,`#c9973a`,`crown`),w8(e,2.15,.6,-100,1.2,`#35509a`,`#a8432f`,`crown`),w8(e,0,.45,0,.72,W,`#f4e3b4`,`angel`,2.5),x8(e,.42,0,3.75,-.1,`#ffd35a`)}function ex(e,t){let n=new O;n.position.copy(e),n.rotation.y=f.degToRad(t+10);let r=cb(hu(new M({vertexColors:!0,roughness:.6})),.2),i=e=>{let t=new Tu(Cl).of(`paint`);return e(t),t.build(r,r)},a=i(e=>{e.box(1.12,.2,1.12,0,0,0,`#b3262d`).box(.18,.21,1.14,0,0,0,H).box(1.14,.21,.18,0,0,0,H);for(let t of[0,1,2,3])e.at(0,.2,0,t*90+45,e=>e.tube([[0,0,0],[.2,.2,0],[.4,.1,0],[.2,.02,0],[0,0,0]],.045,H))});n.add(i(e=>e.box(1,.75,1,0,0,0,`#c8323a`).box(.18,.76,1.02,0,0,0,H).box(1.02,.76,.18,0,0,0,H).box(.9,.02,.9,0,.75,0,`#ffe7a8`)),a);let o=xb(120,.42),s=new O;s.add(n,o.points);let c=0,l=-100;return{group:s,at:e.clone().setY(.6),open(){l=c;for(let t=0;t<70;t++)o.drop(e.clone().add(new m(0,.9+Math.random()*1.6,0)),.55,c+.15+Math.random()*.9)},move(e){c=e,o.move(e);let t=e-l,n=f.smootherstep(t,0,1.5),r=l<0||t<0?Math.max(0,Math.sin(e*1.3))**14*Math.sin(e*34)*.03:0;a.position.set(n*.92,.75+Math.sin(n*Math.PI)*1.5-n*.42,n*.1),a.rotation.set(0,n*5.4,r-n*1.05)}}}function tx(){let e=new Float32Array((_u?800:1500)*3),t=new Tu;for(let n=0;n<e.length;n++)e[n]=t.random();let n=new N().setAttribute(`position`,new vn(e,3)),r={uTime:{value:0},uMiddle:{value:new m},uHeight:{value:1},uShare:{value:1},uTone:{value:new L(1,1,1)}},i=new _,a=new O,o=[0,1].map(()=>{let e={uBox:{value:100},uPart:{value:1}},t=new te(n,new fe({uniforms:{...r,...e},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1}));return t.frustumCulled=!1,t.renderOrder=6,t.onBeforeRender=e=>r.uHeight.value=e.getDrawingBufferSize(i).y,a.add(t),{points:t,own:e}});return{flakes:a,u:r,reach:e=>{let t=Math.log2(f.clamp(e*1.5,26,230)/26),n=Math.floor(t),r=t-n;o.forEach(({points:e,own:t},i)=>{let a=(n&1)===i?n:n+1;t.uBox.value=26*2**a;let o=a===n?1-r:r;t.uPart.value=Math.sqrt(o),e.visible=o>.01})}}}function nx(e,t){let n=e.find(e=>e.id===`clock-tower`);if(!d8()||!n)return null;let r=new O,i=[],a=[],o=cb(hu(new M({vertexColors:!0,roughness:.8})),.55),s=e=>{let t=new Tu(Cl);return e(t),t.build(o,o)},c=(e,t)=>{let n=s(t);return n.position.set(e.position[0],.1,e.position[1]),n.rotation.y=f.degToRad(e.turn),r.add(n),n.updateMatrixWorld(),(e,t,r)=>new m(e,t,r).applyMatrix4(n.matrixWorld)},{x:l,z:u,tall:d,wide:p}=v8,h=c(n,e=>{e.at(l,0,u,0,e=>{e.of(`stone`).cylinder(1.5,1.6,.28,0,0,0,`#a8362e`,24).of(),b8(e,d,p,9),x8(e,.75,0,d+.5,0,`#ffcf4a`);for(let[t,n,r,i,a,o,s]of[[-1.5,2.2,.8,.6,`#c62f36`,H,12],[-.6,2.6,.6,.75,`#2f7a4b`,W,-14],[.6,2.6,.85,.5,`#e8b53a`,`#c62f36`,24],[1.6,2.1,.7,.7,`#3f6fc0`,W,-8],[2.4,1.2,.6,.45,`#c9417f`,H,30],[-2.4,1.3,.65,.5,W,`#c62f36`,5]])S8(e,t,n,r,i,a,o,s)}),e.at(y8.x,0,y8.z,6,e=>{e.scaled(y8.size,E8)}),C8(e,-.45,6.9,.95,4,`#c62f36`),C8(e,-1.5,7.3,.62,16,`#2f7a4b`),C8(e,-6.7,1.6,1,-25,`#3f6fc0`)});for(let e=0;e<110;e++){let t=(e+.5)/110,n=p*(1-t)**.92+.12,r=t*Math.PI*2*8,i=h(l+Math.cos(r)*n,d*.1+d*.9*t+.1,u+Math.sin(r)*n);a.push([i.x,i.y,i.z,.85,_8[e%_8.length],4])}let g=h(l,d+.5,u+.1);a.push([g.x,g.y,g.z,4.5,0xffd35a,4]);let _=h(l,0,u+1.5);i.push([_.x,_.z,8,0xffb648,.5]);let v=h(y8.x,.1+3.75*y8.size,y8.z);a.push([v.x,v.y,v.z,2.6,0xffe08a]);let y=h(y8.x+.05,1.3,y8.z+.7);a.push([y.x,y.y,y.z,1.1,0xffb860]),i.push([y.x,y.z,5.5,0xffa23c,.5]);let b=ex(h(.55,.02,7.15),n.turn);r.add(b.group);let x=e.find(e=>e.id===`home`);if(x){let e=c(x,e=>C8(e,-1.1,4.7,.72,10,`#c62f36`,.1)),t=(t,n)=>{let r=Math.round(Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2])/.42);for(let i=0;i<=r;i++){let o=i/r,s=e(t[0]+(n[0]-t[0])*o,t[1]+(n[1]-t[1])*o-i%2*.12,t[2]+(n[2]-t[2])*o);a.push([s.x,s.y,s.z,.6,_8[i%_8.length],1])}};t([-6,6.12,2.74],[.4,6.12,2.74]),t([-6.06,6.2,2.6],[-6.06,8.55,-1.6]),t([.48,6.2,2.6],[.48,8.55,-1.6]),t([0,4,1.98],[5.4,4,1.98])}let S=new n8([`home`,`school`,`cinema`,`coffee-shop`,`museum`,`lab`,`station`,`offices`,`university`].flatMap(n=>{let r=e.find(e=>e.id===n),i=r&&t(n);return r&&i?[{x:r.position[0],z:r.position[1],top:i}]:[]}),e=>cb(e,0,.55));r.add(S.group);let{flakes:C,u:w,reach:T}=tx();return r.add(C),{group:r,spots:i,sparks:a,santa:S,gift:b,tree:new an(h(l,0,u),h(l,d,u)),crib:h(y8.x,1.6,y8.z),move(e){w.uTime.value=e,b.move(e),S.move(e)},follow(e,t,n,r,i){w.uShare.value=i,C.visible=!n,T(e.distanceTo(t)),w.uMiddle.value.copy(t).setY(0),w.uTone.value.setRGB(1-r*.12,1-r*.08,1)}}}var rx=[`The tree is up. Everything after this counts as decorating.`,`Call someone you have been meaning to call. It takes five minutes and lasts all week.`,`A tip for December: hide one biscuit from yourself. You will be so pleased later.`,`Something small you made is worth more than something big you ordered.`,`If the lights are tangled, sit down first. Then blame last year.`,`Good things are often built after everyone else has gone to sleep. So is Christmas.`,`Say thank you to someone who fixes things. Nobody notices when it works.`,`Play one old song today, all the way to the end.`,`You are allowed to leave one thing unfinished. The city is, too.`,`Send a photo to someone who is in it.`,`The best present I know is an afternoon with no plan.`,`Halfway there. Go on, have the cake.`,`Every snowman here was put up by hand. None of them has complained about the heat.`,`Look up tonight. Some of those lights left home before you were born.`,`Wrap it badly. They will know it was you.`,`Ask someone older how they spent Christmas when they were small.`,`Save your work. Then close the laptop.`,`Leave a chair free. Somebody always turns up.`,`Kindness needs no charger.`,`Five days to go, and no, you have not forgotten anything important.`,`Share the last piece. Or eat it quietly in the kitchen. I won't tell.`,`If the year was hard, you still got here. That counts.`,`Tonight, turn off one screen and switch on one string of lights.`,`Nearly midnight. Stay up for this one.`,`Merry Christmas. Thank you for coming to my city.`];function ix(e,t,n,r,i){let a=document.createElement(`canvas`),o=a.getContext(`2d`,{willReadFrequently:!0}),s=`96px ${t}`;o.font=s,a.width=Math.ceil(o.measureText(e).width)+60,a.height=190,o.font=s,o.textBaseline=`middle`,o.fillText(e,30,95);let[c,l]=[a.width,a.height],{data:u}=o.getImageData(0,0,c,l),d=new Uint8Array(c*l),[f,p,m,h,g]=[c,0,l,0,0];for(let e=1;e<l-1;e++)for(let t=1;t<c-1;t++)u[(e*c+t)*4+3]>120&&(d[e*c+t]=1,g++,f=Math.min(f,t),p=Math.max(p,t),m=Math.min(m,e),h=Math.max(h,e));let _=Math.min(n/Math.max(1,p-f),r/Math.max(1,h-m)),[v,y]=[(f+p)/2,(m+h)/2],b=(e,t)=>({x:(e-v)*_,y:(y-t)*_}),x=ox(ax(d.slice(),c,l),c),S=Math.max(2.3,Math.sqrt(g/i)),C=[];for(let e=0,t=m;t<=h;t+=S*.87,e++)for(let n=f+e%2*S*.5;n<=p;n+=S){if(!d[Math.round(t)*c+Math.round(n)])continue;let[e,r]=[0,1/0];for(let i=0;i<x.length;i+=2){let a=(x[i].x-n)**2+(x[i].y-t)**2;a<r&&([r,e]=[a,i])}C.push({...b(n,t),at:e/Math.max(1,x.length-1)})}return{dots:C,path:x.map(e=>({...b(e.x,e.y),lift:e.lift})),gap:S*_}}function ax(e,t,n){let r=[-t,-t+1,1,t+1,t,t-1,-1,-t-1];for(let i=!0;i;){i=!1;for(let a of[0,1]){let o=[];for(let i=1;i<n-1;i++)for(let n=1;n<t-1;n++){let s=i*t+n;if(!e[s])continue;let c=r.map(t=>e[s+t]),l=c.reduce((e,t)=>e+t,0);if(l<2||l>6)continue;let u=0;for(let e=0;e<8;e++)!c[e]&&c[(e+1)%8]&&u++;u===1&&((a?c[0]*c[2]*c[6]||c[0]*c[4]*c[6]:c[0]*c[2]*c[4]||c[2]*c[4]*c[6])||o.push(s))}for(let t of o)e[t]=0;o.length&&(i=!0)}}return e}function ox(e,t){let n=new Set;e.forEach((e,t)=>e&&n.add(t));let r=e=>{let r=0;for(let i of[-1,0,1])for(let a of[-1,0,1])(a||i)&&n.has(e+i*t+a)&&r++;return r},i=[],a=-1,[o,s]=[1,0];for(;n.size;){let e=-1,c=1/0,[l,u]=[a%t,Math.floor(a/t)];if(a>=0)for(let r=-3;r<=3;r++)for(let i=-3;i<=3;i++){let l=a+r*t+i;if(!i&&!r||!n.has(l))continue;let u=Math.hypot(i,r),d=u-1.1*((i*o+r*s)/u);d<c&&([c,e]=[d,l])}let d=e<0;if(d){for(let i of n){let[n,o]=[i%t,Math.floor(i/t)],s=(a<0?n:Math.hypot(n-l,(o-u)*.6)+n*.8)+(r(i)===1?0:14);s<c&&([c,e]=[s,i])}[o,s]=[1,0]}n.delete(e);let[f,p]=[e%t,Math.floor(e/t)];if(!d){let e=Math.hypot(f-l,p-u)||1;[o,s]=[o*.72+(f-l)/e*.28,s*.72+(p-u)/e*.28]}i.push({x:f,y:p,lift:d}),a=e}return i.length?i:[{x:0,y:0,lift:!0}]}var sx=[1e6,1e6+1],cx=(e,t=`christmas`)=>t===`new-year`?lx(e):e?{start:-10,tree:[0,3.6],sky:[3.4,8.4],words:24,santa:[27,35],greeting:31.5,home:37,end:42}:{start:-2.5,tree:[0,2.6],sky:[2,6.4],words:12,santa:[14.5,21.5],greeting:19,home:24,end:28.5},lx=e=>e?{start:-10,tree:sx,sky:[1.2,7.2],before:7.4,words:14,santa:sx,greeting:24,dawn:[26,37],home:35,end:41}:{start:-4,tree:sx,sky:[.8,5.6],before:5.8,words:11,santa:sx,greeting:18,dawn:[19.5,28],home:27,end:32},ux={from:new m(3,27,116),to:new m(3,33.5,0),lens:44},dx=-52,fx=5.2;function px(e,t,n,r){let i=document.createElement(`canvas`),a=i.getContext(`2d`,{willReadFrequently:!0}),o=`700 120px "Hanken Grotesk Variable", sans-serif`;a.font=o,i.width=Math.ceil(Math.max(...e.map(e=>a.measureText(e).width)))+20,i.height=e.length*120*1.08+20,a.font=o,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#fff`,e.forEach((e,t)=>a.fillText(e,i.width/2,(t+.5)*120*1.08+10));let{data:s}=a.getImageData(0,0,i.width,i.height),c=(e,t)=>s[(Math.round(t)*i.width+Math.round(e))*4+3]>120,l=0;for(let e=3;e<s.length;e+=16)s[e]>120&&(l+=4);let u=Math.max(3.2,Math.sqrt(l/r)),d=Math.min(t/i.width,n/i.height),f=[];for(let e=0,t=2;t<i.height-1;t+=u*.87,e++)for(let n=2+e%2*u*.5;n<i.width-1;n+=u)c(n,t)&&f.push([(n-i.width/2)*d,(i.height/2-t)*d]);return{spots:f,gap:u*d,line:120*1.08*d}}function mx({kind:e,before:t,words:n,whole:r,aspect:i,colours:a}){let s=cx(r,e),c=23,l=()=>(c=c*16807%0x7fffffff)/0x7fffffff,u=ux.from.z-dx,d=Math.tan(f.degToRad(ux.lens/2))*u,p=d*i,h=ux.from.x,g=i<.8,v=[],b=[],x=[],S=[],C=[],w=(e,t,n,r,i,a,o,s=0,c=1.1,l=0)=>{v.push(e.x,e.y,e.z),b.push(t.x,t.y,t.z),x.push(n.r,n.g,n.b),S.push(r,i,a,o),C.push(s,c,l)},T=e=>new L().setHex(e,ft),ee=[],E=[],D=new m,O=(e,t,n)=>{let r=new m(e.x*.86+h*.14,0,e.z+6);for(let i=0;i<12;i++)w(r,e,n.clone().lerp(new L(1,.8,.5),.6),t,1.35,2.3-i*.14,1,i*.028)},k=(e,t,n,r,i,a,o=1)=>{let s=new m(e,t,dx+(l()-.5)*26),[c,u]=[T(i),T(a)];ee.push({at:s,when:n,colour:c}),E.push({rise:n-1.35,burst:n,large:o>1}),O(s,n,c);let d=Math.round((r===`ring`?60:r===`willow`?92:132)*(g?.75:1)),f=(r===`willow`?19:r===`ring`?25:29)*o*(g?.55:1),p=new y(.9+l()*.7,l()*.8,l()*3),h=r===`willow`?7:5;for(let e=0;e<d;e++){if(r===`ring`)D.set(Math.cos(e/d*Math.PI*2),0,Math.sin(e/d*Math.PI*2)).applyEuler(p);else{let t=1-2*(e+.5)/d,n=Math.sqrt(1-t*t);D.set(Math.cos(e*2.39996)*n,t,Math.sin(e*2.39996)*n)}let t=r===`double`&&e%3==0;D.multiplyScalar(f*(t?.48:.92+l()*.14));let i=r===`willow`?3.6+l()*.8:2+l()*.6,a=r===`willow`?T(0xffc56a):t||r===`crackle`&&e%2?u:c;for(let e=0;e<h;e++)w(s,D,a,n,i,(r===`willow`?1.9:2.7)*(g?.8:1)*(1-e*.12),0,e*(r===`willow`?.07:.034),r===`willow`?.85:1.2,r===`crackle`?1:r===`willow`?.45:.1)}};if(e===`new-year`){let e=(e,t,n,r,i,o=1)=>{for(let s of[-1,1])k(h+s*e*p,t,n,r,a[i%a.length],0xfff0c0,o)},t=33+d*.02;for(let n=0;n<5;n++)e(.14+n*.17,t+d*.05*n,s.sky[0]+1.9+n*.36,`crackle`,n,.62);let n=s.words-s.before-3.2;for(let t=0;t<3;t++)e(.78-t*.12,33+d*(.5-.1*t),s.before+3+n*t/3,t%2?`double`:`willow`,t+1,1.1);let r=s.greeting-s.words-1,i=Math.round(r/(g?1.7:1.25));for(let t=0;t<i;t++)e(.62+.24*(t*.618%1),33+d*(.12+.6*(t*.382%1)),s.words+1.2+r*t/i,[`willow`,`ball`,`ring`,`double`][t%4],t,t%4==1?1.15:.95)}else{let e=[`ball`,`ring`,`double`,`willow`,`crackle`],[t,n]=[s.sky[0]+(r?2.4:1.7),s.words-1.4],i=Math.round((n-t)*(g?1.7:2.3));for(let r=0;r<i;r++){let o=r/(i-1),s=t+(n-t)*(1-(1-o)**1.35),c=r*.618%1*2-1;k(h+c*p*.74,33+d*(.3+.42*l())*(1-Math.abs(c)*.22),s,e[(r*2+ +(r%5==0))%e.length],a[r%a.length],a[(r*3+1)%a.length],r%6==5?1.25:1)}}let A=(e,t,n,r,i,a,o,s)=>{let{spots:c,gap:u}=px(e,p*2*i,d*a,o),f=e.flatMap((n,i)=>(g?[-.3,.3]:[-.55,-.18,.18,.55]).map((n,a)=>({x:h+n*p*(g?1:.95),y:r+((e.length-1)/2-i)*d*.2,when:t+a*.16+i*.35})));for(let e of f){let t=new m(e.x,e.y,dx);ee.push({at:t,when:e.when,colour:T(s[1])}),E.push({rise:e.when-1.35,burst:e.when,large:!0}),O(t,e.when,T(s[1]))}for(let[e,t]of c){let i=new m(h+e,r+t,dx),a=f.reduce((e,t)=>Math.hypot(e.x-i.x,(e.y-i.y)*1.6)<Math.hypot(t.x-i.x,(t.y-i.y)*1.6)?e:t),o=T(l()<.78?s[0]:l()<.6?s[1]:s[2]);w(new m(a.x,a.y,dx),i,o,a.when,n+l()*1.3,Math.min(3,u*2.7),2,l()*.25,1,.55)}},j=g?n.tall:n.wide,ne=33.5+d*(g?.42:.44),M=[0xffb83d,0xffe9b0,0xff7a4a];if(e===`new-year`?(A(t,s.before,s.words-s.before-2.6,ne,g?.8:.5,.42,g?800:1100,[0x9fc4ff,0xe8f1ff,7310847]),A(j,s.words,s.dawn[0]+2-s.words,ne,g?.88:.66,.62,g?1200:1900,M)):A(j,s.words,s.greeting+(r?3.2:2.6)-s.words,ne,g?.86:.74,g?.62:.46,g?1100:1700,M),e===`christmas`)for(let[e,t]of(g?[-.6,.6]:[-.86,.86,-.7,.7]).entries())k(h+t*p,33+d*(.16+e%3*.1),s.words+1.8+e*.7,e%2?`willow`:`crackle`,a[e%a.length],0xfff0c0,.8);let re=new N,ie=(e,t,n)=>re.setAttribute(e,new o(t,n));ie(`position`,v,3),ie(`way`,b,3),ie(`tint`,x,3),ie(`life`,S,4),ie(`nature`,C,3);let ae={uT:{value:-100},uHeight:{value:1}},oe=new te(re,new fe({uniforms:ae,vertexShader:`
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
          p.y -= ${(fx/2).toFixed(2)} * held * held * 0.55;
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
      }`,blending:2,transparent:!0,depthWrite:!1}));oe.frustumCulled=!1,oe.renderOrder=8;let se=new _;return oe.onBeforeRender=e=>ae.uHeight.value=e.getDrawingBufferSize(se).y,{points:oe,bangs:E,set:e=>ae.uT.value=e,flash(e,t){t.setRGB(0,0,0);for(let n of ee){let r=e-n.when;if(r<0||r>2.4)continue;let i=Math.exp(-r*2.6)*.24;t.r+=n.colour.r*i,t.g+=n.colour.g*i,t.b+=n.colour.b*i}let n=Math.max(t.r,t.g,t.b);return n>.34?t.multiplyScalar(.34/n):t}}}var hx=`"Yellowtail", "Hanken Grotesk Variable", cursive`;function gx(){let e=document.createElement(`canvas`);[e.width,e.height]=[192,128];let t=e.getContext(`2d`);t.fillStyle=`#f3e4c4`,t.fillRect(0,0,192,128),t.strokeStyle=`#b89a66`,t.lineWidth=4,t.strokeRect(2,2,188,124),t.beginPath(),t.moveTo(0,128),t.lineTo(80,60),t.moveTo(192,128),t.lineTo(112,60),t.stroke(),t.fillStyle=`#e8d3a6`,t.beginPath(),t.moveTo(0,0),t.lineTo(96,76),t.lineTo(192,0),t.fill(),t.stroke(),t.fillStyle=`#b8272f`,t.beginPath(),t.arc(96,72,13,0,7),t.fill();let n=new fn(e);return n.colorSpace=lt,new v(new nn(.98,.65,.04),new h({map:n,color:0xe6e0d4}))}function _x(e){let t=15.1+f.clamp(1.7+.3*[...e].length,2.6,5),n=t+7.4;return{caught:1.5,ride:[0,8.8],drop:[8.7,10.1],tree:[10,12.2],spark:[12.2,15.1],write:[15.1,t],words:t+.2,heart:t+.8,fall:n,from:n+.8,home:[n+1.2,n+6.2],buttons:n+5.6,end:n+32,still:t+3.4}}var vx=-52,yx=new m(0,1,0);function bx({name:e,words:t,aspect:n,home:r,tree:i}){let a=_x(e),s=41,c=()=>(s=s*16807%0x7fffffff)/0x7fffffff,l=Math.tan(f.degToRad(ux.lens/2))*(ux.from.z-vx),u=l*n,d=ux.from.x,p=n<.8,h=(e,t,n)=>new m(e,t,n),g=h(i.start.x-5.5,i.end.y+4,i.start.z+4.5),v=new F([h(r.x-24,17,r.z+20),h(r.x-5,14.5,r.z+9),h((r.x*2+g.x)/3,13,r.z+5),h((r.x+g.x*2)/3,13.2,r.z+3),g],!1,`centripetal`),b=new F([g,h(g.x+12,g.y+2.5,g.z+1),h(g.x+34,g.y+14,g.z-14),h(g.x+62,g.y+34,g.z-60)],!1,`centripetal`),x=e=>f.smootherstep(e,a.ride[0]-1.6,a.ride[1]),S=i.end.clone().addScaledVector(yx,.6),C=33.5+l*(p?.24:.23),w=ix(e,hx,u*2*(p?.8:.58),l*(p?.4:.52),p?1200:1900),T=e=>h(d+e.x,C+e.y,vx),ee=T(w.path[0]),E=new F([S,S.clone().add(h(3,9,0)),h(ee.x-14,ee.y*.62,-18),h(ee.x-9,ee.y-5,-42),ee],!1,`centripetal`),D=e=>{if(e<a.spark[1])return E.getPoint(f.smootherstep(e,...a.spark));let t=f.clamp((e-a.write[0])/(a.write[1]-a.write[0]),0,1);return T(w.path[Math.round(t*(w.path.length-1))])},[O,k,A,j,ne]=[[],[],[],[],[]],M=(e,t,n,r,i,a,o,s=0,l=0)=>{O.push(e.x,e.y,e.z),k.push(t.x,t.y,t.z),A.push(n.r,n.g,n.b),j.push(r,i,a,o),ne.push(s,l,c())},re=e=>new L().setHex(e,ft),ie=[0xffb83d,0xffc860,0xffe9b0].map(re),ae=h(0,0,0),oe=()=>ie[c()<.6?0:c()<.6?1:2],se=a.write[1]-a.write[0];for(let e of w.dots)M(T(e),ae,oe(),a.write[0]+e.at*se,0,Math.min(3.1,w.gap*2.6),1);let ce=px([t],u*2*(p?.74:.36),l*.2,p?700:900),le=C+l*(p?.4:.42);for(let[e,t]of ce.spots)M(h(d+e,le+t,vx),ae,re(c()<.8?0xffe2b0:0xffffff),a.words+c()*.9,0,Math.min(2,ce.gap*2.4),1);let ue=(e,t,n,r)=>{for(let i=0;i<e;i++){let a=t+(n-t)*(i+c())/e,o=D(a);M(o,h((c()-.5)*r,(c()-.7)*r,(c()-.5)*r),oe(),a,.7+c()*.9,.9+c()*1.3,2)}};ue(320,...a.spark,5),ue(p?420:640,...a.write,8);for(let e of[9,5,2.6])M(ae,ae,re(0xffdf9a),0,0,e,3);let de=p?[{x:d+u*.5,y:C-l*.33,when:a.heart,reach:11},{x:d-u*.55,y:C-l*.3,when:a.heart+.9,reach:7}]:[{x:d+u*.74,y:C+l*.16,when:a.heart,reach:17},{x:d-u*.76,y:C+l*.02,when:a.heart+.9,reach:10}];for(let{x:e,y:t,when:n,reach:r}of de){let i=h(e,t,vx);for(let e of[1,.62])for(let t=0;t<64*e;t++){let a=t/(64*e)*Math.PI*2,o=h(16*Math.sin(a)**3,13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a),0).multiplyScalar(r/16*e);for(let t=0;t<4;t++)M(i,o,re(e===1?0xff3f68:0xff9ab0),n,3+c()*.7,(p?1.9:2.5)*(1-t*.15),0,t*.045,2.1)}}let pe=[0xff4a3d,4054148,5941759,0xffc24a,0xff6fc3,0xb57bff,4251856],me=[],he=[],ge=(e,t,n,r,i,a,o)=>{let s=h(e,t,-60);he.push({when:n,colour:a}),me.push({rise:n-1.2,burst:n,large:r>24});for(let r=0;r<26;r++){let i=r/26;M(h(e*.9+d*.1+(e-d)*.1*i+Math.sin(i*16)*.2,t*(1-(1-i)**1.8),-60),h(0,-1.5,0),ie[1],n-1.2+i*1.2,.5,1.7,2)}let l=Math.round((i===`ring`?54:i===`willow`?80:112)*(p?.75:1)),u=new y(.9+c()*.6,c()*.8,c()*3),f=i===`willow`?6:4;for(let e=0;e<l;e++){let t=1-2*(e+.5)/l,d=Math.sqrt(1-t*t),m=i===`ring`?h(Math.cos(e/l*Math.PI*2),0,Math.sin(e/l*Math.PI*2)).applyEuler(u):h(Math.cos(e*2.39996)*d,t,Math.sin(e*2.39996)*d),g=i===`double`&&e%3==0;m.multiplyScalar(r*(g?.45:.92+c()*.14));let _=i===`willow`?ie[0]:g?o:a;for(let e=0;e<f;e++)M(s,m,_,n,(i===`willow`?3.4:2.1)+c()*.6,(p?1.9:2.5)*(1-e*.13),0,e*(i===`willow`?.07:.04),i===`willow`?1:1.5)}},_e=[`ball`,`willow`,`double`,`ring`],[ve,ye]=[a.words+.5,a.fall-.9],be=p?9:13;for(let e=0;e<be;e++){let t=e/(be-1),n=e%2?1:-1,r=e*.618%1,[i,a]=p?[d+n*u*(.25+.5*c()),e%3?C+l*(.52+.18*r):C-l*(.26+.12*r)]:[d+n*u*(.6+.3*c()),C+l*(.02+.52*r)];ge(i,a,ve+(ye-ve)*t**.9,(p?11:17)*(.85+.35*c()),_e[e%4],re(pe[e%7]),re(pe[(e*3+2)%7]))}for(let[e,t]of(p?[-.45,.45,0]:[-.72,.72,-.3,.32,0]).entries())ge(d+t*u,C+l*(p?.34:.3)-Math.abs(t)*l*.12,a.fall+.25+e*.22,p?17:29,e%2?`double`:e===4?`willow`:`ball`,re(pe[e*2%7]),re(0xffe9b0));let xe=new N,Se=(e,t,n)=>xe.setAttribute(e,new o(t,n));Se(`position`,O,3),Se(`way`,k,3),Se(`tint`,A,3),Se(`life`,j,4),Se(`nature`,ne,3);let Ce={uT:{value:-100},uHeight:{value:1},uPen:{value:new m},uPenOn:{value:0},uFall:{value:a.fall}},we=new te(xe,new fe({uniforms:Ce,vertexShader:`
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
      }`,blending:2,transparent:!0,depthWrite:!1}));we.frustumCulled=!1,we.renderOrder=8;let Te=new _;we.onBeforeRender=e=>Ce.uHeight.value=e.getDrawingBufferSize(Te).y;let Ee=new m;return{points:we,cues:a,bangs:me,set(e){Ce.uT.value=e,Ce.uPenOn.value=f.smoothstep(e,a.spark[0],a.spark[0]+.3)*(1-f.smoothstep(e,a.write[1],a.write[1]+.35)),Ce.uPenOn.value&&Ce.uPen.value.copy(D(e))},flash(e,t){let n=.07*f.smoothstep(e,a.write[0],a.write[0]+1.5)*(1-f.smoothstep(e,a.fall+4,a.fall+8));t.setRGB(n,n*.72,n*.3);for(let n of de)if(e>n.when){let r=Math.exp(-(e-n.when)*1.6)*.16;t.r+=r,t.g+=r*.25,t.b+=r*.4}for(let n of he){let r=e-n.when;if(r<0||r>2.4)continue;let i=Math.exp(-r*2.4)*.2;t.r+=n.colour.r*i,t.g+=n.colour.g*i,t.b+=n.colour.b*i}let r=Math.max(t.r,t.g,t.b);return r>.34?t.multiplyScalar(.34/r):t},santa(e,t,n){if(e<a.drop[1]+.2){let r=x(e);return v.getPointAt(r,t),t.y+=Math.sin(e*1.7)*.25,n.copy(t).add(v.getTangentAt(Math.min(1,r+.02))),!0}let r=((e-a.drop[1]-.2)/4.6)**2;return r>=1?!1:(b.getPointAt(r,t),t.y+=Math.sin(e*1.7)*.25*(1-r),n.copy(t).add(b.getTangentAt(r)),!0)},follow(e,t,n){let r=x(e);v.getPointAt(r,Ee);let i=v.getTangentAt(r),a=f.smootherstep(e,3.4,7.6),o=f.lerp(.95,2.8,a),s=f.lerp(p?13:9.5,p?17:13.5,a);t.copy(Ee).addScaledVector(i,Math.cos(o)*s).add(h(-i.z,0,i.x).multiplyScalar(Math.sin(o)*s)),t.y+=f.lerp(3.2,5.6,a),n.copy(Ee).addScaledVector(i,f.lerp(p?.6:2,p?2.6:6,a)).addScaledVector(yx,f.lerp(1.5,-1.4,a))}}}var xx=e=>[...e.normalize(`NFC`).replace(/[^\p{L}\p{M}\u200d .'’-]/gu,``).replace(/\s+/g,` `).trim()].slice(0,18).join(``).trim(),Sx=e=>[...e.normalize(`NFC`).replace(/[^\p{L}\p{M}\p{N}\p{Extended_Pictographic}\u200d\ufe0f ,.!?'’&()+-]/gu,``).replace(/\d{5,}/g,``).replace(/([.])(?=[^\s.])/g,`. `).replace(/\s+/g,` `).trim()].slice(0,70).join(``).trim();function Cx(){let{year:e,month:t,day:n}=s8();return t===1?{kind:`new-year`,year:e}:n>25?{kind:`new-year`,year:e+1}:{kind:`christmas`,year:e}}function wx({to:e,from:t,line:n,kind:r,year:i},a){let o=new URLSearchParams({wish:e});return t&&o.set(`from`,t),n&&o.set(`line`,n),r===`new-year`&&o.set(`year`,String(i)),`${a}/#${o.toString().replace(/\+/g,`%20`)}`}function Tx(e){if(!e.startsWith(`#wish=`))return null;let t=new URLSearchParams(e.slice(1)),n=xx(t.get(`wish`)??``);if(!n)return null;let r=Number(t.get(`year`)),i=Number.isInteger(r)&&r>2025&&r<2100;return{to:n,from:xx(t.get(`from`)??``),line:Sx(t.get(`line`)??``),...i?{kind:`new-year`,year:r}:{kind:`christmas`,year:Cx().year}}}var Ex=(e,t,n)=>Date.UTC(e,t-1,n)-198e5,e5=864e5,t5=3e5;function n5(e=Date.now()){let t=new Date(e).getUTCFullYear();return[t-1,t,t+1].flatMap(e=>[{kind:`christmas`,at:Ex(e,12,25),year:e},{kind:`new-year`,at:Ex(e+1,1,1),year:e+1}]).find(t=>e<t.at+e5)}var r5={christmas:{before:`Christmas in`,words:()=>({wide:[`Merry Christmas`],tall:[`Merry`,`Christmas`]}),greeting:()=>`Merry Christmas, from Sahan`,colours:[0xff4a3d,4054148,0xffc24a,5941759,0xff6fc3,0xf4f7ff]},"new-year":{before:`New Year in`,words:e=>({wide:[`Happy New Year`,String(e)],tall:[`Happy`,`New Year`,String(e)]}),greeting:e=>`Happy ${e}, from Sahan`,colours:[0xffc24a,5941759,0xb57bff,0xf4f7ff,4251856,0xff6fc3]}},X=e=>document.getElementById(e);function i5({city:e,sound:t,free:n,clear:r,restore:i}){if(!d8())return;let a=document.documentElement,[o,s,c]=[X(`soon`),X(`count`),X(`greeting`)],l=null,u=null,d=e=>`${e.kind}-${e.year}`,f=e=>{try{return localStorage.getItem(`party`)===d(e)}catch{return!1}};function p(n,f,p=null){if(l)return;if(l=n,u=p,!p&&n.at&&Date.now()>n.at-t5)try{localStorage.setItem(`party`,d(n))}catch{}t.carol(!1),t.hush(!0),r(),a.classList.add(`showing`),o.hidden=!0,c.querySelector(`p`).textContent=p?[p.line?`“${p.line}”`:`${m(p)}, ${p.to}.`,p.from&&`From ${p.from}`].filter(Boolean).join(` `):r5[n.kind].greeting(n.year),X(`greeting-wish`).textContent=p?.from?`Send one back`:`Send a wish`;let{wide:h,tall:g}=r5[n.kind].words(n.year),_=n.kind===`new-year`?{wide:[p?.to??String(n.year)],tall:[p?.to??String(n.year)]}:p?{wide:[h[0],p.to],tall:[...g.slice(0,2),p.to]}:{wide:[...h],tall:[...g]},v=``,y=!1;s.classList.toggle(`is-low`,n.kind===`new-year`),e.startShow({kind:n.kind,...n.kind===`new-year`?{before:[p?`Happy ${n.year}`:String(n.year-1)]}:{},words:_,colours:[...r5[n.kind].colours],whole:f,onTime(e,r){let i=f&&e<0&&e>=-10?String(Math.ceil(-e)):``;i!==v&&(v=i,s.textContent=i,s.getAnimations().forEach(e=>e.cancel()),i&&s.animate([{opacity:0,scale:1.35},{opacity:1,scale:1,offset:.22},{opacity:1,scale:1,offset:.7},{opacity:0,scale:.86}],{duration:1e3,easing:`ease-out`,fill:`forwards`})),!y&&e>=r.words+.8&&(y=!0,t.chorus(n.kind===`new-year`)),c.classList.toggle(`is-on`,e>=r.greeting&&e<r.home+2)},onEnd(){l=null,u=null,X(`greeting-wish`).textContent=`Send a wish`,t.hush(!1),s.textContent=``,c.classList.remove(`is-on`),a.classList.remove(`showing`),i(),D()}}),X(`show-stop`).focus({preventScroll:!0})}let m=e=>e.kind===`christmas`?`Merry Christmas`:`Happy ${e.year}`,h=``;try{h=localStorage.getItem(`wish-told`)??``}catch{}function g(e){if(e.kind===`new-year`)return p({kind:e.kind,at:0,year:e.year},!1,e);h=h===`letter`||!h&&Math.random()<.5?`fireworks`:`letter`;try{localStorage.setItem(`wish-told`,h)}catch{}h===`letter`?w(e):p({kind:e.kind,at:0,year:e.year},!1,e)}let[_,v,y,b]=[X(`post`),X(`envelope`),X(`paper`),X(`show-stop`)],x=matchMedia(`(prefers-reduced-motion: reduce)`).matches,S=e=>new Promise(t=>setTimeout(t,e)),C=0;async function w(n){if(l)return;l={kind:n.kind,at:0,year:n.year},u=n;let s=++C,d=m(n);if(t.carol(!1),t.hush(!0),r(),o.hidden=!0,a.classList.add(`showing`,`telling`),X(`post-hint`).textContent=`Open your letter`,v.style.transform=``,X(`envelope-to`).textContent=n.to,X(`envelope-from`).textContent=n.from?`from ${n.from}`:``,X(`paper-dear`).textContent=`Dear ${n.to},`,X(`paper-line`).textContent=n.line||`${d}! Now look up at the sky.`,X(`paper-from`).textContent=n.from||`A friend`,c.querySelector(`p`).textContent=n.from?`From ${n.from}`:`${d}, ${n.to}`,X(`greeting-wish`).textContent=n.from?`Send one back`:`Send a wish`,_.className=`post`,_.getAnimations({subtree:!0}).forEach(e=>e.cancel()),await Promise.race([document.fonts.load(`96px ${hx}`,n.to),S(3e3)]).catch(()=>null),s!==C)return;_.hidden=!1,v.focus({preventScroll:!0});let f=!1;e.startTale({name:n.to,words:d,onTime(e,t){c.classList.toggle(`is-on`,e>=t.from||x&&e>0),a.classList.toggle(`told`,e>=t.buttons||x&&e>0),e<t.buttons||f||(f=!0,b.textContent=`Look around the city`)},onEnd(){C++,l=null,u=null,_.hidden=!0,b.textContent=`Skip`,t.hush(!1),c.classList.remove(`is-on`),a.classList.remove(`showing`,`telling`,`told`),X(`greeting-wish`).textContent=`Send a wish`,i(),D()}})}let T=null;v.addEventListener(`click`,async()=>{if(T)return T();if(_.classList.contains(`is-open`))return;let n=C;_.classList.add(`is-open`),X(`post-hint`).textContent=``,t.on||X(`sound`).click(),t.serenade();let r=2600+y.textContent.length*45;if(await Promise.race([S(r),new Promise(e=>setTimeout(()=>T=e,900))]),T=null,n!==C||(_.classList.replace(`is-open`,`is-closed`),await S(x?0:750),n!==C))return;e.sendLetter();let i=v.getBoundingClientRect(),a=performance.now(),o=t=>{if(n!==C)return;let r=x?1:Math.min(1,(t-a)/1500),s=r*r*(3-2*r),{x:c,y:l}=e.santaOnScreen(),[u,d]=[c-(i.left+i.width/2),l-(i.top+i.height/2)];if(v.style.transform=`translate(${u*s}px, ${d*s-Math.sin(s*Math.PI)*60}px) rotate(${s*14}deg) scale(${1-.93*s})`,r<1)return void requestAnimationFrame(o);_.hidden=!0,v.style.transform=``,b.focus({preventScroll:!0})};requestAnimationFrame(o)}),b.addEventListener(`click`,()=>e.stopShow()),addEventListener(`keydown`,t=>t.key===`Escape`&&l&&e.stopShow());let ee=null,E=!1;function D(){if(l)return;if(se){if(!n()||!a.classList.contains(`arrived`)||document.hidden)return;let e=se;se=null,setTimeout(()=>n()&&!l&&g(e),900);return}let e=Date.now(),t=n5(e),r=t.at-e,i=r<=0;if(r<=1e4&&r>0&&!document.hidden){if(n())return p(t,!0);ee=t}let s=ee&&i&&!n();if(o.hidden=a.classList.contains(`opening`)||!(r>0&&r<=t5||s),!o.hidden){let e=Math.ceil(r/1e3);X(`soon-text`).textContent=r>0?`${r5[t.kind].before} ${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`:`It’s midnight`,X(`soon-watch`).hidden=n(),X(`soon-watch`).textContent=r>0?`Watch from the city`:`See the fireworks`}i&&!f(t)&&!E&&n()&&a.classList.contains(`arrived`)&&!a.classList.contains(`opening`)&&!document.hidden&&(E=!0,setTimeout(()=>{E=!1,ee=null,n()&&!l&&p(t,!1)},2200))}X(`soon-watch`).addEventListener(`click`,()=>{let e=ee;ee=null,r(),e&&Date.now()>e.at&&p(e,!1),D()});let O=e=>{let t=n5();if(t.kind===e)return t;let{year:n,month:r}=s8();return{kind:e,at:0,year:e===`new-year`&&r!==1?n+1:n}};X(`again`).addEventListener(`click`,()=>p(O(`christmas`),!0)),X(`again-new-year`).addEventListener(`click`,()=>p(O(`new-year`),!0)),X(`greeting-again`).addEventListener(`click`,()=>{let[t,n]=[l,u];e.stopShow(),n?g(n):t&&p(t,!1)});let te=X(`wish`),[k,A,j,ne]=[X(`wish-to`),X(`wish-from`),X(`wish-line`),X(`wish-note`)],[M,re]=[X(`wish-letter`),X(`wish-copy`)],ie=(e=``)=>{ne.textContent=e||(Cx().kind===`christmas`?`It arrives as a letter from Santa or in fireworks.`:`It arrives in the New Year fireworks.`),ne.classList.toggle(`is-said`,!!e),ne.classList.remove(`is-link`)},ae=()=>{M.classList.remove(`is-sealed`),re.textContent=`Copy the link`,k.removeAttribute(`aria-invalid`),ie()},oe=()=>{let e=xx(k.value);return e||(ie(`Write their name first.`),k.setAttribute(`aria-invalid`,`true`),k.focus()),e?{to:e,from:xx(A.value),line:Sx(j.value),...Cx()}:null};document.querySelectorAll(`[data-wish]`).forEach(t=>t.addEventListener(`click`,()=>{let t=l&&u;l&&e.stopShow(),r(!1),t&&([k.value,A.value]=[t.from,t.to]);let n=Cx();j.placeholder=`${n.kind===`christmas`?`Merry Christmas`:`Happy ${n.year}`}! Or write a line of your own.`,ae(),te.showModal(),k.focus()})),X(`wish-close`).addEventListener(`click`,()=>te.close()),te.addEventListener(`click`,e=>e.target===te&&te.close()),X(`wish-form`).addEventListener(`input`,()=>{/\n/.test(j.value)&&(j.value=j.value.replace(/\s*\n\s*/g,` `)),ae()}),j.addEventListener(`keydown`,e=>{e.key!==`Enter`||e.isComposing||(e.preventDefault(),A.focus())}),X(`wish-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=oe();if(!t)return;let n=wx(t,document.body.dataset.site);try{await navigator.clipboard.writeText(n),M.classList.add(`is-sealed`),re.textContent=`Copied`,ie(`Now send it to ${t.to}.`)}catch{ie(n),ne.classList.add(`is-link`),getSelection()?.selectAllChildren(ne)}}),X(`wish-whatsapp`).addEventListener(`click`,e=>{let t=oe();if(!t)return e.preventDefault();e.currentTarget.href=`https://wa.me/?text=${encodeURIComponent(`${t.kind===`christmas`?`Merry Christmas`:`Happy New Year`}, ${t.to}! ${wx(t,document.body.dataset.site)}`)}`}),X(`wish-see`).addEventListener(`click`,()=>{let e=oe();e&&(te.close(),g(e))});let se=Tx(location.hash);addEventListener(`hashchange`,()=>se=Tx(location.hash)??se),setInterval(D,500),D();let ce=X(`carol`),le=()=>{t.carol(!t.singing,()=>ce.textContent=`Play “Silent Night”`),ce.textContent=t.singing?`Stop the music`:`Play “Silent Night”`};ce.addEventListener(`click`,le);let{month:ue,day:de}=s8(),fe=ue===12?Math.min(25,de):25,pe=fe,me=X(`present`),he=t=>{pe=t,e.openGift(),me.hidden=!1,X(`present-day`).textContent=`${t} December`,X(`present-text`).textContent=rx[t-1],X(`present-open`).textContent=t>1?`Open the one before`:`Back to today’s`,me.getAnimations().forEach(e=>e.cancel()),me.animate([{opacity:0,translate:`0 10px`},{opacity:1,translate:`0 0`}],{duration:700,easing:`ease-out`})},ge=()=>he(me.hidden?fe:pe>1?pe-1:fe);return X(`present-open`).addEventListener(`click`,ge),{sing:le,unwrap:ge,leave(){t.singing&&le(),me.hidden=!0,X(`present-open`).textContent=`Open today’s present`},get playing(){return!!l}}}var a5=864e5,o5=40,s5=`https://api.github.com`,c5=e=>document.getElementById(e),l5=e=>Math.floor((e+198e5)/a5),u5=e=>Math.floor((e+3)/7),d5=(e,t)=>new Date(e*a5).toLocaleDateString(`en-GB`,{timeZone:`UTC`,...t}),f5=(e,t)=>`${e} ${t}${e===1?``:`s`}`;function p5(e){let t=l5(Date.now())-l5(e);return t<=0?`Today`:t===1?`Yesterday`:t<14?`${t} days ago`:t<60?`${Math.round(t/7)} weeks ago`:`${Math.round(t/30.4)} months ago`}var m5=matchMedia(`(prefers-reduced-motion: reduce)`).matches,h5=null,g5=()=>document.querySelectorAll(`#exhibits video`).forEach(e=>e.pause());function _5(){if(h5)return h5();let{owner:e,taken:t,projects:n,history:r}=JSON.parse(c5(`work-data`).textContent),i=c5(`work-list`),a=e=>i.querySelector(`[data-job="${e}"]`),o=()=>[...i.querySelectorAll(`.project`)],s=e=>document.querySelector(`[data-exhibit="${e}"]`),c=``,l=u5(l5(Date.now())),u=``,d=e=>{let t=Array(o5).fill(0);for(let n of e)for(let[e,i]of r[n].days){let n=u5(e)-l+o5-1;n>=0&&n<o5&&(t[n]+=i)}return t},f=e=>e.flatMap(e=>r[e].latest.map(t=>({...t,repo:e}))).sort((e,t)=>t.time-e.time),p=e=>e===0?0:e<3?1:e<8?2:e<20?3:4,m=({id:t,repos:n})=>{let r=a(t),i=f(n);r.querySelector(`.weeks`).replaceChildren(...d(n).map(e=>{let t=document.createElement(`i`);return t.dataset.level=String(p(e)),t})),r.querySelector(`.project-when`).textContent=p5(i[0].time),s(t).querySelector(`ol`).replaceChildren(...i.slice(0,3).map(t=>{let n=document.createElement(`li`),r=document.createElement(`a`);r.href=`https://github.com/${e}/${t.repo}/commit/${t.sha}`,r.target=`_blank`,r.rel=`noopener`,r.textContent=function(e){let t=e.replace(/^\uFEFF/,``).replace(/^\w+(\([^)]*\))?!?:\s+(?=\S)/,e=>/^(feat|fix|docs|chore|refactor|perf|test|style|build|ci)\b/i.test(e)?``:e).replace(/\s*\(#\d+\)$/,``);return t.charAt(0).toUpperCase()+t.slice(1)}(t.words);let i=document.createElement(`time`);return i.dateTime=new Date(t.time).toISOString(),i.textContent=p5(t.time),n.append(r,i),n}))},h=()=>{let e=n.filter(e=>!a(e.id).hidden),t=d(e.flatMap(e=>e.repos)),r=Math.max(1,...t);c5(`work-all`).replaceChildren(...t.map(e=>{let t=document.createElement(`i`);return t.style.height=e?`${Math.max(10,Math.sqrt(e/r)*100)}%`:`2px`,t}));let i=[];for(let e=0;e<o5;e++){let t=(l-o5+1+e)*7-3;if(new Date(t*a5).getUTCDate()>7||e>38)continue;let n=document.createElement(`span`);n.style.gridColumn=`${e+1}`,n.textContent=d5(t,{month:`short`}),i.push(n)}c5(`work-months`).replaceChildren(...i);let o=`${f5(t.reduce((e,t)=>e+t,0),`change`)} in ${f5(e.length,`project`)} since ${d5((l-o5+1)*7-3,{month:`long`})}`;c5(`work-week`).textContent=o;let s=(e,n=``,r=t)=>{c5(`work`).style.setProperty(`--at`,String(e??0)),c5(`work`).classList.toggle(`pointing`,e!==null),c5(`work-week`).textContent=e===null?o:`${n?`${n}, week`:`Week`} of ${d5((l-o5+1+e)*7-3,{day:`numeric`,month:`long`})}: ${r[e]?f5(r[e],`change`):`nothing public`}`};c5(`work`).onpointermove=e=>{let t=e.target.closest(`.project`)?.querySelector(`.weeks`)??c5(`work-all`),r=t.getBoundingClientRect();if(e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top-8||e.clientY>r.bottom+8)return s(null);let i=Math.floor((e.clientX-r.left)/r.width*o5),a=n.find(e=>e.id===t.closest(`.project`)?.dataset.job);s(i,a&&t.closest(`.project`).querySelector(`b`).textContent,a&&d(a.repos))},c5(`work`).onpointerleave=()=>s(null)},g=e=>{u=e,document.querySelectorAll(`.kinds button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.kind===u))),o().forEach(e=>e.hidden=!!u&&e.dataset.kind!==u),h()};document.querySelectorAll(`.kinds button`).forEach(e=>e.addEventListener(`click`,()=>g(e.dataset.kind)));let _=(e,t)=>{let n=s(e),r=[...n.querySelectorAll(`.show-main > *`)];r.forEach((e,n)=>{e.hidden=n!==t,n===t&&!e.src&&(e.src=e.dataset.src),e instanceof HTMLVideoElement&&(e.poster||=e.dataset.poster,n===t&&!m5?e.play().catch(()=>{}):e.pause())}),n.querySelectorAll(`.dots button`).forEach((e,n)=>e.setAttribute(`aria-pressed`,String(n===t))),n.querySelector(`.show-words`).textContent=r[t].getAttribute(`alt`)??r[t].getAttribute(`aria-label`)},v=e=>{c&&(s(c).hidden=!0),g5(),c=e;let t=s(e);t.hidden=!1,o().forEach(t=>t.toggleAttribute(`data-on`,t.dataset.job===e)),c5(`desk`).style.setProperty(`--tint`,t.style.getPropertyValue(`--tint`)),_(e,0)};for(let{id:e}of n){let t=s(e);[...t.querySelectorAll(`.dots button`)].forEach((t,n)=>t.addEventListener(`click`,()=>_(e,n)));let n=t.querySelector(`.show-main`);n.addEventListener(`click`,()=>{let e=t.classList.toggle(`exhibit--close`);n.setAttribute(`aria-pressed`,String(e)),n.setAttribute(`aria-label`,e?`Step back`:`Look closer`)});let r=t.querySelector(`.show-main img`);a(e).querySelector(`img`).src=r.dataset.src,a(e).addEventListener(`click`,()=>{v(e),c5(`desk`).scrollTo({top:Math.max(0,c5(`exhibits`).getBoundingClientRect().top+c5(`desk`).scrollTop-24),behavior:m5?`auto`:`smooth`}),t.querySelector(`h3`).focus({preventScroll:!0})})}n.forEach(m),g(``);let y=n[0].id;v(y),h5=()=>v(c);let b=`As of ${d5(l5(t),{day:`numeric`,month:`long`})}`;c5(`work-fresh`).textContent=b;let x=async e=>{let t=sessionStorage.getItem(e);if(t)return JSON.parse(t);let n=await fetch(s5+e,{headers:{Accept:`application/vnd.github+json`},signal:AbortSignal.timeout(8e3)});if(!n.ok)throw Error(String(n.status));let r=await n.text();try{sessionStorage.setItem(e,r)}catch{}return JSON.parse(r)};(async()=>{let o=await x(`/users/${e}/events/public?per_page=100`),s=new Map;for(let n of o){let i=n.repo.name.split(`/`)[1];n.type===`PushEvent`&&n.actor.login===e&&n.payload.head&&r[i]&&Date.parse(n.created_at)>t&&!s.has(i)&&s.set(i,n.payload.head)}await Promise.all([...s].slice(0,4).map(async([n,i])=>{let a=await x(`/repos/${e}/${n}/commits?sha=${encodeURIComponent(i)}&per_page=30`),o=r[n],s=new Set(o.latest.map(e=>e.sha.slice(0,7))),c=a.map(t=>({sha:t.sha,time:Date.parse(t.commit.committer.date),words:t.commit.message.split(`
`)[0],mine:t.author?.login===e&&t.parents.length<2})).filter(e=>e.mine&&e.time>t&&!s.has(e.sha.slice(0,7)));o.latest=[...c,...o.latest].sort((e,t)=>t.time-e.time),c.forEach(e=>o.days.push([l5(e.time),1]))})),n.sort((e,t)=>f(t.repos)[0].time-f(e.repos)[0].time),s.size&&(n.forEach(e=>(m(e),i.append(a(e.id)))),h(),c===y&&!c5(`exhibits`).matches(`:hover, :focus-within`)&&v(n[0].id)),c5(`work-fresh`).textContent=`Up to date with GitHub`})().catch(()=>c5(`work-fresh`).textContent=b)}var v5=[{after:3,text:`Look at the bow of the ship in the harbour, and at the far end of the airport runway.`},{after:6,text:`The ship is number 57. The runway has two numbers, and planes land over the larger one.`}],y5=[{title:`Idea one`,text:`Still a secret. Come back later.`,sketch:`robot`},{title:`Idea two`,text:`I only think about this one late at night. Come back later.`,sketch:`planet`},{title:`Idea three`,text:`I have told nobody about this one yet.`,sketch:`rocket`},{title:`Idea four`,text:`This one may never work, so it stays a secret for now.`,sketch:`bulb`},{title:`Idea five`,text:`The next thing for this city. You will see it when it is built.`,sketch:`city`}],b5=[`You found the PIN, so this one is for you.`,`The rest is not written yet. Come back soon.`,`Sahan`],x5=e=>document.getElementById(e),S5={name:`My biggest dream`,dream:``,line:`Started on a small island. Not stopping here.`},C5=[[`School`,`where it started`],[`A Levels, 2023`,`Engineering Technology and ICT`],[`Star Garments`,`keeping a factory’s systems running`],[`University`,`a BICT degree, since 2024`],[`Wybe Fashion`,`an online store and a team of seven`],[`iStore ERP`,`a whole shop in one app`],[`StudyOS`,`a workspace for students`],[`pyNetScope`,`a Python library of my own`],[`sahanpramuditha.me`,`my first home online`],[`This city`,`one place at a time`]],w5=e=>document.getElementById(e),T5=e=>[...Sx(e)].slice(0,60).join(``).trim();function E5({words:e,from:t},n){let r=new URLSearchParams({dream:e});return t&&r.set(`from`,t),`${n}/#${r.toString().replace(/\+/g,`%20`)}`}function e7(e){if(!e.startsWith(`#dream=`))return null;let t=new URLSearchParams(e.slice(1)),n=T5(t.get(`dream`)??``);return n?{words:n,from:xx(t.get(`from`)??``)}:null}var t7=1.3,n7={start:-33,sky:[-33,-29.8],seam:[-31,-29.2],collar:[-29.5,-27.9],sink:[-28.3,-21.7],rise:[-21.5,-15.2],hold:-14.4,arms:[-8.6,-4.6],burn:-3.4,boost:-.35,apart:4.7,alone:7.1,space:9.6,tower:[10,14.6],shut:[14.4,15.8],star:10.6,greeting:12.2},r7={C:[48,60,64,67],F:[41,60,65,69],G:[43,59,62,67],D:[50,60,66,69],A:[45,60,64,69],E:[52,59,64,68]};function i7(e,{eighth:t,each:n,beat:r=2,chorus:i=0}){let a=[],o=e=>a[e]??={at:e,notes:[],shake:0},s=0,c=0;return e.forEach(({line:e,chords:t,shake:a},l)=>{l===i&&(c=s);let u=s;for(let[t,n]of e)t&&o(u).notes.push([t+12,1.5,.05],[t+24,.5,.012]),u+=n;[...t].forEach((e,t)=>{if(e===`-`)return;let[i,...c]=r7[e],l=s+t*n;o(l).notes.push([i+12,1.4,.026]);for(let e=r;e<n;e+=r)if(n%4||e%4==2)for(let t of c)o(l+e).notes.push([t,.7,.011]);else o(l+e).notes.push([i+12,1.4,.017]);if(a)for(let e=0;e<n;e+=r)o(l+e).shake=a*(e?.55:1)}),s=u}),{beats:a.filter(Boolean),length:s,chorus:c,eighth:t}}var a7=[[76,2],[76,2],[76,4],[76,2],[76,2],[76,4],[76,2],[79,2],[72,3],[74,1],[76,8],[77,2],[77,2],[77,3],[77,1],[77,2],[76,2],[76,2],[76,1],[76,1]],o7=i7([{line:[[67,2],[76,2],[74,2],[72,2],[67,6],[67,1],[67,1],[67,2],[76,2],[74,2],[72,2],[69,8],[69,2],[77,2],[76,2],[74,2],[71,8],[79,2],[79,2],[77,2],[74,2],[76,8],[67,2],[76,2],[74,2],[72,2],[67,8],[67,2],[76,2],[74,2],[72,2],[69,8],[69,2],[77,2],[76,2],[74,2],[79,2],[79,2],[79,2],[79,2],[81,2],[79,2],[77,2],[74,2],[72,4],[79,4]],chords:`CCCFFGGCCCCFFGGC`,shake:.35},{line:[...a7,[76,2],[74,2],[74,2],[76,2],[74,4],[79,4],...a7,[79,2],[79,2],[77,2],[74,2],[72,8]],chords:`CCCCFCDGCCCCFCGC`,shake:1}],{eighth:.165,each:8,chorus:1}),s7=[[79,3],[77,1],[76,2],[74,2],[72,2],[74,2],[76,2],[72,2],[74,1],[76,1],[77,1],[74,1],[76,3],[74,1],[72,2],[71,2],[72,4]],c7=i7([{line:s7,chords:`CCCCGCGC`,shake:.7},{line:s7,chords:`CCCCGCGC`,shake:.7},{line:[[74,3],[76,1],[77,2],[74,2],[76,3],[77,1],[79,2],[74,2],[76,1],[78,1],[79,2],[81,1],[83,1],[84,2],[83,2],[81,2],[79,4]],chords:`GGCGCCDG`,shake:.35},{line:[[79,3],[77,1],[76,2],[74,2],[72,2],[74,2],[76,2],[72,2],[81,1],[81,1],[81,1],[81,1],[79,3],[77,1],[76,2],[74,2],[72,4]],chords:`CCCCFCGC`,shake:1}],{eighth:.17,each:4}),l7=[[72,2],[72,1],[74,1],[72,1],[71,1],[69,2],[69,2],[69,2],[74,2],[74,1],[76,1],[74,1],[72,1],[71,2],[67,2],[67,2],[76,2],[76,1],[77,1],[76,1],[74,1],[72,2],[69,2],[67,1],[67,1],[69,2],[74,2],[71,2]],u7=i7([{line:[[0,4],[67,2]],chords:`-`,shake:0},{line:[...l7,[72,4],[67,2]],chords:`CFDGEAGC`,shake:.8},{line:[[72,2],[72,2],[72,2],[71,4],[71,2],[72,2],[71,2],[69,2],[67,4],[74,2],[76,2],[74,2],[72,2],[79,2],[67,2],[67,1],[67,1],[69,2],[74,2],[71,2],[72,4],[67,2]],chords:`CGDGCCGC`,shake:.35},{line:[...l7,[72,6]],chords:`CFDGEAGC`,shake:1}],{eighth:.19,each:6}),d7=i7([{line:[[0,6],[67,2]],chords:`-`,shake:0},{line:[[72,3],[72,1],[72,2],[76,2],[74,3],[72,1],[74,2],[76,2],[72,3],[72,1],[76,2],[79,2],[81,6],[81,2],[79,3],[76,1],[76,2],[72,2],[74,3],[72,1],[74,2],[76,2],[72,3],[69,1],[69,2],[67,2],[72,6],[81,2]],chords:`CGCFCGFC`,shake:0},{line:[[79,3],[76,1],[76,2],[72,2],[74,3],[72,1],[74,2],[81,2],[79,3],[76,1],[76,2],[79,2],[81,6],[84,2],[79,3],[76,1],[76,2],[72,2],[74,3],[72,1],[74,2],[76,2],[72,3],[69,1],[69,2],[67,2],[72,8]],chords:`CGCFCGFC`,shake:0}],{eighth:.27,each:8}),f7=i7([{line:[[67,3],[67,1]],chords:`-`,shake:0},{line:[[69,4],[67,4],[72,4],[71,8],[67,3],[67,1],[69,4],[67,4],[74,4],[72,8],[67,3],[67,1],[79,4],[76,4],[72,4],[71,4],[69,4],[77,3],[77,1],[76,4],[72,4],[74,4],[72,12]],chords:`CGGCCFCC`,shake:0}],{eighth:.135,each:12,beat:4}),p7=[o7,c7,u7],m7=e=>440*2**((e-69)/12),h7=9,g7=class{on=!1;playing=!1;audio=null;air;muffle;near;radio;song;songMuffle;songFrom=0;songNext=0;tune=p7[0];closeness=.7;nearby={};round=null;waiting=!1;hiss;dark=!1;where=`out`;timers={};beat=0;nextBeat=0;boil=null;away=!1;engine=null;constructor(){document.addEventListener(`visibilitychange`,()=>{document.hidden?this.audio?.suspend():(this.on||this.playing||this.singing)&&this.audio?.resume()})}ready(){if(this.audio)return void this.audio.resume();let e=this.audio=new AudioContext,t=e.createDynamicsCompressor();t.connect(e.destination),this.air=new GainNode(e,{gain:0}),this.muffle=new BiquadFilterNode(e,{type:`lowpass`,frequency:9e3}),this.air.connect(this.muffle).connect(t),this.near=new GainNode(e,{gain:0}),this.near.connect(t),this.song=new GainNode(e,{gain:0}),this.songMuffle=new BiquadFilterNode(e,{type:`lowpass`,frequency:12e3}),this.song.connect(this.songMuffle).connect(t),this.radio=new GainNode(e,{gain:0}),this.radio.connect(new BiquadFilterNode(e,{type:`highpass`,frequency:170})).connect(new BiquadFilterNode(e,{type:`lowpass`,frequency:2900})).connect(t),this.hiss=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.hiss.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let r=new AudioBufferSourceNode(e,{buffer:this.hiss,loop:!0}),i=new GainNode(e,{gain:.018}),a=new OscillatorNode(e,{frequency:.09});a.connect(new GainNode(e,{gain:.009})).connect(i.gain),r.connect(new BiquadFilterNode(e,{type:`lowpass`,frequency:420})).connect(i).connect(this.air),r.start(),a.start()}turn(e){this.on=e,e&&this.ready(),e&&this.away&&this.hum(),e?this.jingle():clearInterval(this.timers.song),clearInterval(this.timers.air),clearInterval(this.timers.places),e&&(this.timers.places=setInterval(()=>this.audio?.state===`running`&&!this.away&&this.life(),260)),e&&(this.timers.air=setInterval(()=>this.audio?.state===`running`&&(this.dark?this.cricket():Math.random()<.42&&this.bird()),900)),this.level(),!e&&!this.playing&&setTimeout(()=>!this.on&&!this.playing&&!this.singing&&void this.audio?.suspend(),700)}night(e){this.dark=e}place(e,t){this.where=e,this.playing&&!t&&this.play(!1),this.level()}level(){if(!this.audio)return;let e=this.audio.currentTime,t=this.where===`in`;this.air.gain.setTargetAtTime(this.on&&!this.away?t?.45:1:0,e,this.away?.25:.6),this.engine?.gain.gain.setTargetAtTime(this.on&&this.away?1:0,e,.5),this.muffle.frequency.setTargetAtTime(t?1900:9e3,e,.25),this.near.gain.setTargetAtTime(+!!this.on,e,.1);let n=!this.on||this.playing||this.singing||this.waiting?0:this.away?.6:this.where===`out`?this.closeness:this.where===`open`?.6:.4;this.song.gain.setTargetAtTime(n,e,n?.5:.2),this.songMuffle.frequency.setTargetAtTime(t&&!this.away?2400:12e3,e,.25),this.radio.gain.setTargetAtTime(this.playing?t?.5:.18:0,e,.2)}note(e,t,n,r,i,a=`sine`,o=t){let s=this.audio,c=new OscillatorNode(s,{type:a,frequency:t}),l=new GainNode(s,{gain:0});c.frequency.setValueAtTime(t,n),o!==t&&c.frequency.exponentialRampToValueAtTime(o,n+r),l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(i,n+Math.min(.012,r/4)),l.gain.exponentialRampToValueAtTime(1e-4,n+r),c.connect(l).connect(e),c.start(n),c.stop(n+r+.02)}puff(e,t,n,r,i,a=`lowpass`){let o=this.audio,s=new AudioBufferSourceNode(o,{buffer:this.hiss}),c=new GainNode(o,{gain:0});c.gain.setValueAtTime(r,t),c.gain.exponentialRampToValueAtTime(1e-4,t+n),s.connect(new BiquadFilterNode(o,{type:a,frequency:i})).connect(c).connect(e),s.start(t,Math.random()),s.stop(t+n)}bird(){let e=this.audio.currentTime+Math.random()*.4,t=2100+Math.random()*1700,n=.012+Math.random()*.02,r=2+Math.floor(Math.random()*4);for(let i=0;i<r;i++)this.note(this.air,t*(1+i%2*.12),e+i*.15,.1,n,`sine`,t*(i%2?.86:1.3))}cricket(){let e=this.audio.currentTime+Math.random()*.15;for(let[t,n,r]of[[4300,.011,0],[4750,.005,.4]])for(let i=0;i<4;i++)this.note(this.air,t,e+r+i*.055,.045,n)}horn(){if(!this.on||!this.audio)return;let e=this.audio.currentTime+.05;for(let[t,n]of[[0,1.5],[2,2.6]])for(let[r,i]of[[116.5,.05],[174.6,.03],[233,.018]])this.note(this.air,r,e+t,n,i,`sawtooth`)}space(e){this.away=e,e&&this.on&&this.hum(),e||this.rush(0),this.level()}hum(){if(this.engine||!this.audio)return;let e=this.audio,t=new GainNode(e,{gain:0});t.connect(e.destination);let n=new BiquadFilterNode(e,{type:`lowpass`,frequency:260});n.connect(t);for(let[t,r]of[[55,.05],[82.6,.035],[110.4,.02],[164.8,.012]]){let i=new OscillatorNode(e,{type:`triangle`,frequency:t});i.connect(new GainNode(e,{gain:r})).connect(n),i.start()}let r=new GainNode(e,{gain:0}),i=new AudioBufferSourceNode(e,{buffer:this.hiss,loop:!0});i.connect(new BiquadFilterNode(e,{type:`bandpass`,frequency:620,Q:.5})).connect(r).connect(t),i.start(),this.engine={gain:t,wind:r},this.level()}rush(e){this.engine&&this.audio&&this.engine.wind.gain.setTargetAtTime(e*e*.22,this.audio.currentTime,.12)}ping(){if(!this.on||!this.audio)return;let e=this.audio.currentTime+.02;this.note(this.near,880,e,1.6,.06),this.note(this.near,1320,e,1.1,.02)}step(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;this.puff(this.near,e,.09,.16,300+Math.random()*120),this.note(this.near,95+Math.random()*20,e,.08,.06,`sine`,60)}purr(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;for(let t=0;t<90;t++)this.puff(this.near,e+t*.042,.036,.05*Math.sin(t/90*Math.PI)*(Math.floor(t/22)%2?.65:1)+.001,210)}post(){if(!this.on||!this.audio)return;let e=this.audio.currentTime+1.3;this.puff(this.near,e,.16,.12,2600,`bandpass`),this.note(this.near,130,e+.42,.16,.12,`sine`,70)}jingle(e=this.tune,t=0){if(clearInterval(this.timers.song),this.round?.disconnect(),!d8())return;let n=this.audio,r=this.round=new GainNode(n);r.connect(this.song),this.tune=e,this.songFrom=n.currentTime+.25-t*e.eighth,this.songNext=e.beats.findIndex(e=>e.at>=t);let i=()=>{if(n.state===`running`)for(;;){let e=this.tune.beats[this.songNext],t=this.songFrom+e.at*this.tune.eighth;if(t>n.currentTime+3)return;if(t>=n.currentTime&&!this.waiting){for(let[n,i,a]of e.notes)this.note(r,m7(n),t,i,a);if(e.shake){for(let n of[3136,3951,5274])this.note(r,n*(.99+Math.random()*.02),t+Math.random()*.012,.15,.0045*e.shake);this.puff(r,t,.05,.011*e.shake,7e3,`highpass`)}}++this.songNext===this.tune.beats.length&&(this.songNext=0,this.songFrom+=this.tune.length*this.tune.eighth+h7,this.tune=p7[(p7.indexOf(this.tune)+1)%p7.length])}};i(),this.timers.song=setInterval(i,300)}hear(e,t){if(!this.on||!this.audio)return;let n=this.audio.currentTime;for(let[t,r]of Object.entries(e)){let e=this.nearby[t];if(!e&&r<.02)continue;let i=e??this.open(t);Math.abs(i.level-r)>.01&&i.gain.gain.setTargetAtTime(i.level=r,n,.5)}Math.abs(t-this.closeness)>.01&&(this.closeness=t,this.level())}open(e){let t=this.audio,n=new GainNode(t,{gain:0});n.connect(this.air);let r=(e,r,i,a,o=.7)=>{let s=new AudioBufferSourceNode(t,{buffer:e,loop:!0}),c=new GainNode(t,{gain:a});return s.connect(new BiquadFilterNode(t,{type:r,frequency:i,Q:o})).connect(c).connect(n),s.start(0,Math.random()),c};if(e===`waves`)for(let[e,n,i]of[[520,.1,.105],[1500,.035,.137]]){let a=r(this.hiss,`lowpass`,e,n*.55),o=new OscillatorNode(t,{frequency:i});o.connect(new GainNode(t,{gain:n*.45})).connect(a.gain),o.start()}else if(e===`market`)r(this.hiss,`bandpass`,520,.05,.9);else if(e===`jet`)r(this.hiss,`lowpass`,320,.2),r(this.hiss,`bandpass`,1250,.03,5);else if(e===`train`)r(this.hiss,`lowpass`,150,.4);else if(e===`projector`){let e=t.createBuffer(1,Math.round(t.sampleRate/18),t.sampleRate),n=e.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=(Math.random()*2-1)*(Math.exp(-e/160)+.35*Math.exp(-Math.abs(e-n.length*.45)/120)+.03);r(e,`bandpass`,2300,.16,.8)}return this.nearby[e]={gain:n,level:0}}life(){let e=this.audio.currentTime+.03,t=e=>{let t=this.nearby[e];return t&&t.level>.03?t.gain:null},n=t(`market`);if(n){for(let t=0;t<2;t++)if(Math.random()<.75){let t=120+Math.random()*150,r=e+Math.random()*.2;for(let[e,i]of[[1,.016],[2,.012],[3.1,.009],[5,.004]])this.note(n,t*e,r,.13+Math.random()*.14,i,`triangle`,t*e*(.86+Math.random()*.25))}}n&&Math.random()<.03&&this.note(n,1900,e,.5,.012);let r=t(`train`);if(r&&e>this.nextJoint){this.nextJoint=e+.76;for(let t of[0,.11,.3,.41])this.puff(r,e+t,.07,t===.11||t===.41?.2:.3,420)}let i=t(`court`);if(i&&e>this.nextBall){this.nextBall=e+5+Math.random()*5;let t=3+Math.floor(Math.random()*3);for(let n=0;n<t;n++)this.note(i,150,e+n*.42,.11,.16,`sine`,78),this.puff(i,e+n*.42,.05,.16,520);Math.random()<.6&&this.puff(i,e+t*.42+.7,.22,.14,2600,`bandpass`)}}nextJoint=0;nextBall=0;tick(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;this.note(this.near,1250,e,.05,.016,`triangle`,900)}key(e){this.on&&this.audio&&this.note(this.near,620+e*46,this.audio.currentTime,.09,.05,`triangle`)}answer(e){if(!this.on||!this.audio)return;let t=this.audio.currentTime;e?[660,880,1320].forEach((e,n)=>this.note(this.near,e,t+n*.09,.3,.05,`triangle`)):[0,.2].forEach(e=>this.note(this.near,118,t+e,.16,.09,`sawtooth`))}hatch(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;for(let t=0;t<9;t++)this.puff(this.near,e+.3+t*.16,.05,.09,1700,`bandpass`);this.note(this.near,92,e+1.6,1.7,.09,`sawtooth`,61),this.puff(this.near,e+3.3,.5,.4,240),this.note(this.near,62,e+3.3,.6,.2,`sine`,40)}rumble(e,t){if(!this.on||!this.audio)return;let n=this.audio,r=n.currentTime,i=new AudioBufferSourceNode(n,{buffer:this.hiss,loop:!0}),a=new BiquadFilterNode(n,{type:`lowpass`,frequency:90+260*t}),o=new GainNode(n,{gain:0});o.gain.setValueAtTime(0,r),o.gain.linearRampToValueAtTime(.5*t,r+e*.3),o.gain.linearRampToValueAtTime(.34*t,r+e*.6),o.gain.linearRampToValueAtTime(0,r+e),i.connect(a).connect(o).connect(this.near),i.start(r,Math.random()),i.stop(r+e+.05)}tock(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;this.note(this.near,880,e,.09,.05,`triangle`,900),this.note(this.near,440,e,.14,.04,`triangle`,700)}whoosh(e){if(!this.on||!this.audio)return;let t=this.audio,n=t.currentTime,r=new AudioBufferSourceNode(t,{buffer:this.hiss,loop:!0}),i=new BiquadFilterNode(t,{type:`bandpass`,frequency:260,Q:.8}),a=new GainNode(t,{gain:0});i.frequency.setValueAtTime(260,n),i.frequency.exponentialRampToValueAtTime(850,n+e*.45),i.frequency.exponentialRampToValueAtTime(240,n+e),a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(.075,n+e*.42),a.gain.linearRampToValueAtTime(0,n+e),r.connect(i).connect(a).connect(this.near),r.start(n,Math.random()),r.stop(n+e+.05)}chime(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;[72,76,79,84,88,91].forEach((t,n)=>this.note(this.near,m7(t+12),e+n*.085,1.1,.03))}dingDong(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;[76,72].forEach((t,n)=>[1,2,3].forEach(r=>this.note(this.near,m7(t)*r,e+n*.55,1.6/r,.045/r**1.6)))}twinkle(e){if(!this.on||!this.audio)return;let t=[84,88,91,93,96,100,103];this.note(this.near,m7(t[(e*3+(e>>2))%t.length]),this.audio.currentTime+Math.random()*.03,.7,.014)}serenade(){this.waiting=!1,this.on&&this.jingle(p7[2]),this.level()}birthday(){if(!this.on||!this.audio)return()=>{};let e=new GainNode(this.audio,{gain:1.5});e.connect(this.near);let t=this.audio.currentTime+.1;for(let n of f7.beats)for(let[r,i,a]of n.notes)this.note(e,m7(r),t+n.at*f7.eighth,i,a);return()=>e.disconnect()}hush(e){this.waiting=e,this.level()}chorus(e=!1){this.waiting=!1;let t=e?d7:p7[0];this.on&&this.jingle(t,t.chorus),this.level()}bell(e){if(!this.on||!this.audio||e<.02)return;let t=this.audio.currentTime+Math.random()*.03;for(let n of[2637,3136,3951,5274])this.note(this.near,n*(.99+Math.random()*.02),t+Math.random()*.02,.16+Math.random()*.1,.007*e);this.puff(this.near,t,.05,.014*e,7e3,`highpass`)}hoHoHo(){if(!this.on||!this.audio)return;let e=this.audio.currentTime+.05;for(let[t,n]of[196,175,156].entries())for(let[r,i]of[[1,.1],[2,.05],[3,.03],[4.1,.012]])this.note(this.near,n*r,e+t*.42,.34,i,`triangle`,n*r*.8)}strike(){if(!this.on||!this.audio)return;let e=this.audio.currentTime;for(let[t,n,r]of[[.5,.05,5],[1,.09,4.2],[1.19,.05,3],[1.5,.035,2.4],[2,.04,2],[2.52,.02,1.2],[4.1,.012,.6]])this.note(this.near,233*t,e,r,n)}whistle(){if(!this.on||!this.audio)return;let e=700+Math.random()*500;this.note(this.near,e,this.audio.currentTime,1.1,.008,`sine`,e*2.1)}boom(e){if(!this.on||!this.audio)return;let t=this.audio.currentTime;this.puff(this.near,t,e?1.5:.9,e?.42:.26,e?260:380),this.note(this.near,85,t,.6,e?.2:.12,`sine`,34);for(let e=0;e<14;e++)this.puff(this.near,t+.45+Math.random()*1.1,.03,.018,4200,`highpass`)}carol(e,t){if(clearTimeout(this.timers.carol),this.box?.gain.setTargetAtTime(0,this.audio.currentTime,.15),this.box=null,this.singing=e,this.level(),!e){!this.on&&!this.playing&&setTimeout(()=>!this.on&&!this.playing&&!this.singing&&void this.audio?.suspend(),900);return}this.ready();let n=this.audio,r=this.box=new GainNode(n,{gain:.9});r.connect(n.destination);let i=e=>440*2**((e-69)/12),a=.31,o=[[67,3],[69,1],[67,2],[64,6],[67,3],[69,1],[67,2],[64,6],[74,4],[74,2],[71,6],[72,4],[72,2],[67,6],[69,4],[69,2],[72,3],[71,1],[69,2],[67,3],[69,1],[67,2],[64,6],[69,4],[69,2],[72,3],[71,1],[69,2],[67,3],[69,1],[67,2],[64,6],[74,4],[74,2],[77,3],[74,1],[71,2],[72,6],[76,6],[72,3],[67,1],[64,2],[67,3],[65,1],[62,2],[60,6]],s=[48,55,60,64],[c,l]=[[43,55,59,65],[41,53,57,60]],u=[s,s,s,s,c,c,s,s,l,l,s,s,l,l,s,s,c,c,s,s,s,c,s],d=n.currentTime+.15,f=d;for(let[e,t]of o)this.note(r,i(e+12),d,1.9,.085),this.note(r,i(e+24),d,.7,.022),d+=t*a;u.forEach((e,t)=>[0,1,2,3,2,1].forEach((n,o)=>this.note(r,i(e[n]+12),f+(t*6+o)*a,1.3,o?.02:.034))),this.timers.carol=setTimeout(()=>{this.carol(!1),t?.()},(d-f+1.6)*1e3)}singing=!1;box=null;bubble(e){if(this.boil?.stop(),this.boil=null,!e||!this.on||!this.audio)return;let t=new AudioBufferSourceNode(this.audio,{buffer:this.hiss,loop:!0}),n=new GainNode(this.audio,{gain:0});n.gain.linearRampToValueAtTime(.02,this.audio.currentTime+3),t.connect(new BiquadFilterNode(this.audio,{type:`bandpass`,frequency:1300,Q:.7})).connect(n).connect(this.near),t.start(),this.boil={stop:()=>t.stop()}}play(e){if(this.playing=e,e&&this.ready(),clearInterval(this.timers.radio),this.level(),!e){this.on||setTimeout(()=>!this.on&&!this.playing&&!this.singing&&void this.audio?.suspend(),900);return}this.nextBeat=this.audio.currentTime+.1;let t=()=>{for(this.nextBeat<this.audio.currentTime&&(this.nextBeat=this.audio.currentTime+.05);this.nextBeat<this.audio.currentTime+.5;)this.bar()};t(),this.timers.radio=setInterval(t,180)}bar(){let e=[[50,57,61,66],[47,54,57,62],[43,55,59,66],[45,55,59,64]],t=[74,76,78,81,83,81,78,76],n=e=>440*2**((e-69)/12),{beat:r,nextBeat:i}=this,a=e[Math.floor(r/8)%4],o=r%8;if((o===0||o===5)&&this.note(this.radio,n(a[0]),i,1.1,.2,`triangle`),o===0||o===3)for(let e of a.slice(1))this.note(this.radio,n(e),i+Math.random()*.012,1.6,.075,`triangle`);o%4==2&&this.puff(this.radio,i,.13,.06,1900,`highpass`),(o%2==0?Math.random()<.55:Math.random()<.25)&&this.note(this.radio,n(t[Math.floor(Math.random()*t.length)]),i,.9,.1,`sine`),this.beat++,this.nextBeat+=o%2?.36:.44}},_7=`hello@sahanpramuditha.com`,v7=e=>document.getElementById(e),y7={429:`That was a lot of letters at once. Please wait a minute and try again.`,400:`Something in the letter looks wrong. Please check your name and email address.`},b7=`8tkv3z 4ifn0h 6hdqhp 6gv78d 6h8zml 4j7o01 8tz2pr os8w 6lirng 5arpip cls34 5g1h3u 1crz0s 2xdwmp 34omn0 8mkltu 4enxn0 7ysmlx 4to62c 6amqj6 59plh3 s00v 8toqxo 4ja2oh 6h3zzr 6h5v64 6h3uv2 4ix9re 8u1jbw`.split(` `).map(e=>parseInt(e,36).toString(2).padStart(29,`0`));function x7(e,t,n,r,i){let a=r/(b7.length+6);e.fillStyle=`#ffffff`,e.beginPath(),e.roundRect(t,n,r,r,a*1.5),e.fill(),e.fillStyle=i,b7.forEach((r,i)=>[...r].forEach((r,o)=>r===`1`&&e.fillRect(t+(o+3)*a,n+(i+3)*a,a+.4,a+.4)))}function S7(e){let{width:t,height:n}=e,r=Object.assign(document.createElement(`canvas`),{width:t,height:n}),i=r.getContext(`2d`);i.fillStyle=`#ffffff`,i.fillRect(0,0,t,n),i.drawImage(e,0,0);let a=atob(r.toDataURL(`image/jpeg`,.95).split(`,`)[1]),[o,s]=[567,Math.round(567*n/t)],c=`q ${o} 0 0 ${s} 0 0 cm /Pass Do Q`,l=[`<< /Type /Catalog /Pages 2 0 R >>`,`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${o} ${s}] /Resources << /XObject << /Pass 4 0 R >> >> /Contents 5 0 R /Annots [6 0 R] >>`,`<< /Type /XObject /Subtype /Image /Width ${t} /Height ${n} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${a.length} >>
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
%%EOF`,new Blob([Uint8Array.from(u,e=>e.charCodeAt(0))],{type:`application/pdf`})}var C7={words:`A light sea breeze`,clouds:.3,rain:0,wind:14,from:45},w7=[[0,`Clear sky`],[1,`Mostly clear`],[2,`Some clouds`],[3,`Cloudy`],[48,`Misty`],[57,`Drizzle`],[61,`Light rain`],[63,`Rain`],[67,`Heavy rain`],[80,`Showers`],[82,`Heavy showers`],[99,`Thunderstorm`]],T7=e=>[`north`,`north-east`,`east`,`south-east`,`south`,`south-west`,`west`,`north-west`][Math.round(e/45)%8],E7=null;function e9(){return E7??=(async()=>{try{let e=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=7.87&longitude=80.77&current=temperature_2m,weather_code,cloud_cover,precipitation,wind_speed_10m,wind_direction_10m`,{signal:AbortSignal.timeout(6e3),credentials:`omit`,referrerPolicy:`no-referrer`});if(!e.ok)return C7;let{current:t}=await e.json(),n=[t.temperature_2m,t.weather_code,t.cloud_cover,t.precipitation,t.wind_speed_10m,t.wind_direction_10m];if(n.some(e=>!Number.isFinite(e)))return C7;let[r,i,a,o,s,c]=n,l=i>=51?f.clamp(.25+o/5,.25,1):0;return{warm:r,words:w7.find(([e])=>i<=e)?.[1]??`Changeable`,clouds:a/100,rain:l,wind:s,from:c}}catch{return C7}})()}var t9=class{dry;group=new O;now=C7;clouds=[];rain;gone=0;last=0;cover=0;wet=0;constructor(e){this.dry=e;let t=n9();for(let e=0;e<9;e++){let n=new gt(new rn({map:t,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),r=e*.618%1,i=26+r*22;n.scale.set(i,i*.46,1),this.clouds.push({sprite:n,own:r,size:i,x:-110+e*97%240,z:-95+e*53%190,y:44+r*12}),this.group.add(n)}let n=1100,r=new Float32Array(n*6),i=new Float32Array(n*2);for(let e=0;e<n;e++){let t=[Math.random(),Math.random(),Math.random()];r.set([...t,...t],e*6),i[e*2+1]=1}let a=new N;a.setAttribute(`position`,new vn(r,3)),a.setAttribute(`end`,new vn(i,1)),this.rain=new pn(a,new fe({uniforms:{uTime:{value:0},uMiddle:{value:new m},uLean:{value:new _},uWet:{value:0},uNight:{value:0}},vertexShader:`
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
        }`,fragmentShader:`uniform float uWet, uNight; varying float vFade; void main() { gl_FragColor = vec4(mix(vec3(0.82, 0.88, 0.94), vec3(0.55, 0.66, 0.85), uNight), vFade * uWet * 0.42); }`,transparent:!0,depthWrite:!1})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.group.add(this.rain)}get blows(){return f.degToRad(-(this.now.from+90))}move(e,t,n,r,i){let a=f.clamp(e-this.last,0,.1);this.last=e;let o=1-Math.exp(-a*.5);this.cover+=(this.now.clouds-this.cover)*o,this.wet+=((this.dry?0:this.now.rain)-this.wet)*o,this.gone+=a*(.5+this.now.wind*.05);let[s,c]=[Math.cos(this.blows),-Math.sin(this.blows)],l=e=>((e+150)%300+300)%300-150;this.clouds.forEach(({sprite:e,own:a,x:o,y:u,z:d},p)=>{e.position.set(l(o+s*this.gone),u,l(d+c*this.gone));let m=Math.max(Math.abs(e.position.x),Math.abs(e.position.z)),h=f.smoothstep(e.position.distanceTo(t),45,95),g=1-f.smoothstep(Math.hypot(e.position.x-n.x,e.position.z-n.z),34,70),_=f.smoothstep(this.cover*1.15,p/9-.05,p/9+.12)*h*i*(1-.8*g)*(1-f.smoothstep(m,105,145))*(.5+.2*a)*(1-.55*r);e.visible=_>.01,e.material.opacity=_;let v=1-.32*this.wet;e.material.color.setRGB(v*(1-.62*r),v*(1-.56*r),v*(1-.4*r))});let{uniforms:u}=this.rain.material;this.rain.visible=this.wet*i>.02,u.uTime.value=e%1e3,u.uMiddle.value.set(n.x,0,n.z),u.uLean.value.set(s,c).multiplyScalar(this.now.wind*.006),u.uWet.value=Math.min(1,.4+this.wet)*Math.min(1,this.wet*4)*i,u.uNight.value=r}};function n9(){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`);for(let e=0;e<46;e++){let[n,r]=[e*.618%1,e*.755%1],i=34+n*188,a=1-((i-128)/104)**2,o=14+a*20+r*8,s=92-r*a*46,c=t.createRadialGradient(i,s-o*.2,0,i,s,o),l=Math.round(246-s/128*26);c.addColorStop(0,`rgba(${l},${l+2},${l+6},0.5)`),c.addColorStop(1,`rgba(${l},${l+2},${l+6},0)`),t.fillStyle=c,t.fillRect(0,0,256,128)}let n=new fn(e);return n.colorSpace=lt,n}var r9=e=>document.getElementById(e),i9=e=>document.getElementById(e),a9=e=>[...Sx(e.replace(/\p{Extended_Pictographic}|\ufe0f/gu,``))].slice(0,40).join(``).trim();function o9({words:e,birthday:t,from:n,line:r},i){let a=new URLSearchParams({[t?`birthday`:`sky`]:e});return n&&a.set(`from`,n),t&&r&&a.set(`line`,r),`${i}/#${a.toString().replace(/\+/g,`%20`)}`}function s9(e){let t=e.startsWith(`#birthday=`);if(!t&&!e.startsWith(`#sky=`))return null;let n=new URLSearchParams(e.slice(1)),r=t?xx(n.get(`birthday`)??``):a9(n.get(`sky`)??``);return r?{words:r,birthday:t,from:xx(n.get(`from`)??``),line:t?Sx(n.get(`line`)??``):``}:null}function c9({city:e,sound:t,free:n,clear:r}){let i=document.documentElement,a=i9(`message`),[o,s,c,l]=[i9(`message-words`),i9(`message-line`),i9(`message-from`),i9(`message-note`)],[u,d,f]=[i9(`sky-greeting`),i9(`show-stop`),i9(`message-copy`)],p=[...a.querySelectorAll(`[name="message-kind"]`)],m=document.body.dataset.site,h=null,g=null;function _(n){if(h)return;h=g=n,t.hush(!0),r(),i.classList.add(`showing`);let{birthday:a,from:o,line:s}=n;u.querySelector(`p`).textContent=a?[s?`“${s}”`:`Happy birthday, ${n.words}.`,o&&`From ${o}`].filter(Boolean).join(` `):o?`From ${o}`:``,e.startSky({words:n.words,birthday:a,onTime:(e,t)=>u.classList.toggle(`is-on`,e>=t.greeting&&e<t.home+1.5),onEnd(){h=null,t.hush(!1),u.classList.remove(`is-on`),i.classList.remove(`showing`)}}),d.focus({preventScroll:!0})}d.addEventListener(`click`,()=>h&&e.stopShow()),addEventListener(`keydown`,t=>t.key===`Escape`&&h&&e.stopShow()),i9(`sky-again`).addEventListener(`click`,()=>{e.stopShow(),g&&_(g)});let v=()=>p.find(e=>e.checked).value===`birthday`,y=(e,t=!1)=>{l.textContent=e,l.classList.toggle(`is-said`,!!e),l.classList.toggle(`is-link`,t)},b=()=>{let e=v();i9(`message-ask`).textContent=e?`Your friend’s name`:`Your words`,o.placeholder=e?`Their name`:`Up to 40 letters`,o.maxLength=e?18:40,o.autocapitalize=e?`words`:`sentences`,i9(`message-extra`).hidden=!e,i9(`message-title`).textContent=e?`Send a birthday flight`:`Write in the sky`,f.textContent=`Copy the link`,o.removeAttribute(`aria-invalid`),y(``)},x=()=>{let e=v(),t=e?xx(o.value):a9(o.value);return t?{words:t,birthday:e,from:xx(c.value),line:e?Sx(s.value):``}:(y(e?`Write their name first.`:`Write a few words first.`),o.setAttribute(`aria-invalid`,`true`),o.focus(),null)},S=t=>{h&&e.stopShow(),r(),p.forEach(e=>e.checked=e.value===`birthday`===t),b(),a.showModal(),o.focus()};document.querySelectorAll(`[data-message]`).forEach(e=>e.addEventListener(`click`,()=>S(e.dataset.message===`birthday`))),i9(`sky-write`).addEventListener(`click`,()=>S(!!g?.birthday)),i9(`message-close`).addEventListener(`click`,()=>a.close()),a.addEventListener(`click`,e=>e.target===a&&a.close()),i9(`message-form`).addEventListener(`input`,b),i9(`message-form`).addEventListener(`submit`,e=>{e.preventDefault();let t=x();t&&(a.close(),_(t))}),f.addEventListener(`click`,async()=>{let e=x();if(!e)return;let t=o9(e,m);try{await navigator.clipboard.writeText(t),f.textContent=`Copied`,y(e.birthday?`Now send it to ${e.words}.`:`Now send it to someone.`)}catch{y(t,!0),getSelection()?.selectAllChildren(l)}}),i9(`message-whatsapp`).addEventListener(`click`,e=>{let t=x();if(!t)return e.preventDefault();e.currentTarget.href=`https://wa.me/?text=${encodeURIComponent(`${t.birthday?`Happy birthday, ${t.words}!`:`I wrote you something in the sky.`} ${o9(t,m)}`)}`});let C=s9(location.hash);addEventListener(`hashchange`,()=>C=s9(location.hash)??C),setInterval(()=>{if(!C||!n()||!i.classList.contains(`arrived`)||document.hidden)return;let e=C;C=null,_(e)},700)}var l9=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),u9=function(e){return`/`+e},d9={},f9={},p9=function(e){return e.pathname.endsWith(`.css`)},m9=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},h9=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{t=u9(t,n);let r=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}(t),i=p9(r);return m9(d9,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?f9[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:l9,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete f9[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(f9[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Z=e=>document.getElementById(e),Q=document.documentElement,g9=JSON.parse(Z(`city-data`).textContent),_9=g9.filter(e=>e.tour&&e.open).sort((e,t)=>e.order-t.order),v9=new Map(g9.map(e=>[e.id,e])),y9=Z(`panel`),b9=Z(`places`),x9=Z(`search`),S9=Z(`card`),C9=Z(`desk`),w9=new g7,T9=matchMedia(`(prefers-reduced-motion: reduce)`).matches,E9=`Sahan Pramuditha`,$=null,eS,tS=null,nS=null,rS=e=>e?`/${e}/`:`/`,iS=()=>{let e=location.pathname.replace(/^\/|\/$/g,``);return v9.has(e)?e:null};function aS(){if(sC)return{left:0,right:0,bottom:innerHeight-Z(`photo`).getBoundingClientRect().top};if(bS&&!bS.box.hidden){let{top:e,left:t}=bS.box.getBoundingClientRect();return innerWidth<=760?{left:0,right:0,bottom:innerHeight-e}:{left:innerWidth*.2,right:innerWidth-t,bottom:innerHeight*.06}}if(dS&&innerWidth>760)return{left:innerWidth*.06,right:S9.offsetWidth+30,bottom:innerHeight*.14};if(innerWidth<=760){let e=y9.hidden?Z(`intro`):S9.hidden?y9:S9;return{left:0,right:0,bottom:Math.max(0,innerHeight-e.getBoundingClientRect().top-30)}}return y9.hidden?{left:innerWidth*.08,right:0,bottom:innerHeight*.08}:{left:innerWidth*.2,right:0,bottom:innerHeight*.14}}function oS(e){let t=_9.findIndex(e=>e.id===tS);return t<0?_9[e>0?0:_9.length-1]:_9[(t+e+_9.length)%_9.length]}function sS(){for(let[e,t]of[[`previous`,-1],[`next`,1]]){let n=oS(t),r=Z(e);r.href=rS(n.id),r.dataset.place=n.id,delete r.dataset.room,r.querySelector(`b`).textContent=n.name;let i=v9.get(tS??``)?.open;r.hidden=_9.length<2&&(i||t<0)||_9.length===2&&t<0,t>0&&(r.querySelector(`span`).textContent=i?`Next`:`Open now`)}}function cS(e,{push:t=!0,focus:n=!0,outside:r=!1}={}){e&&Q.classList.contains(`opening`)&&(wC++,CC?.clear(),CC=null,$?.rest(!1),Q.classList.remove(`opening`,`landed`),Q.classList.add(`arrived`)),tS===`clock-tower`&&e!==tS&&eS?.leave(),tS=e,nS=null,mC(!1);let i=e?v9.get(e):null;document.querySelectorAll(`[data-article]`).forEach(t=>t.hidden=t.dataset.article!==e),y9.hidden=!i,y9.scrollTop=0,Z(`intro`).hidden=!!i,Q.classList.toggle(`visiting`,!!i),document.title=i?`${i.name} · ${E9}`:E9,t&&history.pushState(null,``,rS(e)),lS(),sS(),function(){let e=vC??`live`;e!==yC&&bC(e)}(),bS?.show(e===`secret-lair`&&!!$),e===`secret-lair`&&bS?.known?setTimeout(()=>tS===e&&CS(),2600):e!==`secret-lair`&&wS(),Q.classList.toggle(`at-hatch`,!!bS&&!bS.box.hidden),i?($?.showPlace(i.id,aS(),r),n&&y9.querySelector(`[data-article="${e}"] :is(h1, h2)`)?.focus({preventScroll:!0})):$?.showOverview(aS())}function lS(){let e=y9.querySelector(`[data-article="${tS}"]`);e?.classList.toggle(`is-in-room`,!!nS),e?.querySelectorAll(`[data-in-room]`).forEach(e=>e.classList.toggle(`is-here`,e.dataset.inRoom===nS)),Z(`leave`).textContent=nS?`Go outside`:`Back to the city`}function uS(e){if(nS!==e){if(mC(!1),nS=e,lS(),v9.get(tS).things.some(t=>t.view===`sky`&&t.room===e)&&hS().catch(()=>mS=null),e){let t=v9.get(tS).rooms,n=t.findIndex(t=>t.id===e);for(let[e,r]of[[`previous`,-1],[`next`,1]]){let i=t[(n+r+t.length)%t.length],a=Z(e);a.dataset.room=i.id,a.hidden=!1,a.querySelector(`span`).textContent=r>0?`Next`:`Previous`,a.querySelector(`b`).textContent=i.name}}else sS();$?.enterRoom(e,aS()),e&&!fS&&Q.classList.add(`new-here`),e?y9.querySelector(`[data-article="${tS}"] .is-here h3`)?.focus({preventScroll:!0}):y9.querySelector(`#things .tag--door`)?.focus({preventScroll:!0})}}var dS=null,fS=!1;function pS(){Q.classList.contains(`new-here`)&&(fS=!0,Q.classList.remove(`new-here`))}var mS=null,hS=()=>mS??=h9(()=>import(`./telescope.BrDwNHOu.js`).then(e=>new e.Telescope(T9)),[]);function gS(e){let t=hS();Q.classList.add(`reading`);let n=[...y9.querySelectorAll(`#things button`)].find(e=>e===document.activeElement),r=async()=>{let r=await t.catch(()=>null);if(dS===e){if(!r)return pC(e);$?.rest(!0),aC=!0,r.show(()=>{aC=!1,dS=null,Q.classList.remove(`reading`),$?.rest(!1),$?.focusThing(null),n?.focus({preventScroll:!0})})}};dS=e,$?.lookThrough(e,()=>void r())||r()}var _S=null,vS=!1;async function yS(){if(vS||!$)return;vS=!0,Q.classList.add(`diving`);let e=_S??=h9(()=>import(`./undersea.6Z3X-_PN.js`).then(e=>new e.Undersea(T9,w9)),__vite__mapDeps([0,1]));if(!await new Promise(e=>$.dive(e))){Q.classList.remove(`diving`),vS=!1;return}let t=()=>{$.rest(!1),$.resurface(),Q.classList.remove(`diving`),vS=!1,Z(`board-submarine`).focus({preventScroll:!0})},n=await e.catch(()=>_S=null);if(!n)return t();await n.show(()=>$.rest(!0),t)}document.getElementById(`board-submarine`)?.addEventListener(`click`,()=>void yS());var bS=function({sound:e,city:t,typing:n,opened:r}){let i=document.getElementById(`lock`);if(!i)return null;let[a,o]=[[...x5(`lock-lamps`).children],x5(`lock-says`)],s=``,c=0,l=!1,u=!1;try{u=localStorage.getItem(`lair`)===`open`}catch{}let d=()=>a.forEach((e,t)=>{e.textContent=s[t]??``,e.classList.toggle(`is-on`,t<s.length)}),f=e=>{i.dataset.state=e,t()?.lockLamp(e)},p=()=>{s=``,d(),f(`wait`),l=!1};function m(){if(l=!0,s===`5727`){f(`right`),e.answer(!0),o.textContent=`Open. Mind your head.`,u=!0;try{localStorage.setItem(`lair`,`open`)}catch{}setTimeout(()=>{p(),o.textContent=``,r()},850);return}c++,f(`wrong`),e.answer(!1);let t=v5.findLast(e=>c>=e.after);o.textContent=s===`5709`?`Right runway, wrong end.`:t?t.text:s.startsWith(`57`)?`The first half is right.`:`Wrong PIN.`,setTimeout(p,950)}function h(t){l||(n(),t===`back`?s=s.slice(0,-1):s.length<4&&(s+=t,e.key(Number(t))),d(),s.length===4&&m())}i.addEventListener(`click`,e=>{let t=e.target.closest(`[data-key]`)?.dataset.key;t&&h(t)});let g=()=>!i.hidden&&getComputedStyle(i).visibility!==`hidden`&&!document.querySelector(`dialog[open]`);return addEventListener(`keydown`,e=>{if(!(!g()||e.ctrlKey||e.metaKey||e.altKey)){if(/^[0-9]$/.test(e.key))h(e.key);else if(e.key===`Backspace`)h(`back`);else return;e.preventDefault()}}),{box:i,get known(){return u},show(e){i.hidden=!e||u,x5(`climb-down`).hidden=!u,x5(`lock-hint`).hidden=u,e||(s=``),d()}}}({sound:w9,city:()=>$,typing:()=>CS(),opened:()=>TS()}),xS=null,SS=!1;function CS(){!SS&&$&&(SS=!0,(xS??=h9(()=>import(`./lair.uwxiMelW.js`).then(e=>new e.Lair(T9,w9,g9)),__vite__mapDeps([2,1,3,4]))).then(e=>e.prepare()).catch(()=>SS=!1))}function wS(){SS&&!vS&&(SS=!1,xS?.then(e=>e.forget()).catch(()=>null))}function TS(){if(vS||!$)return;vS=!0,Q.classList.add(`diving`),bS.show(!0),Q.classList.remove(`at-hatch`),w9.hatch(),CS();let e=!0,t=xS.then(async e=>(await e.prepare(),e)).catch(()=>xS=null);t.then(()=>e=!1);let n=e=>{if($.rest(!1),Q.classList.remove(`diving`),vS=SS=!1,e.launch)return nC();if(e.to)return cS(e.to);$.comeUp(),Z(`climb-down`).focus({preventScroll:!0})},r=async()=>{let e=await t;if(!e)return n({});await e.show(()=>$.rest(!0),n)},i=!1;$.goDown({ready:()=>!e,near(){i=!0,r()},done(e){if(!i){if(e)return void r();Q.classList.remove(`diving`),vS=!1,wS()}}})}document.getElementById(`climb-down`)?.addEventListener(`click`,TS);var ES=bS?function(){let e=w5(`dream`),[t,n,r]=[w5(`dream-words`),w5(`dream-from`),w5(`dream-note`)],i=null,a=t=>{let n=i;i=null,e.open&&e.close(),n?.(t)};return w5(`dream-form`).addEventListener(`submit`,e=>{e.preventDefault();let i={words:T5(t.value),from:xx(n.value)};if(i.words)return a(i);r.textContent=`Write a few words first, or launch without them.`,r.classList.add(`is-said`),t.setAttribute(`aria-invalid`,`true`),t.focus()}),t.addEventListener(`input`,()=>{r.textContent=``,t.removeAttribute(`aria-invalid`)}),w5(`dream-skip`).addEventListener(`click`,()=>a(null)),e.addEventListener(`close`,()=>a(null)),{ask:()=>new Promise(n=>{i=n,r.textContent=``,e.showModal(),t.focus()}),drop(){i=null,e.open&&e.close()}}}():null,eC=`dream`,tC=()=>{try{let e=localStorage.getItem(eC);return e===null?void 0:JSON.parse(e)}catch{}};function nC(e=null){let[t,n,r,i,a]=[Z(`count`),Z(`step`),Z(`mission-end`),Z(`show-stop`),Z(`mission-copy`)],o=Z(`orbit`),s=e,c=null,l=``,u=!1;cS(null),w9.hush(!0),Q.classList.add(`showing`,`launching`),a.textContent=`Copy the link to your star`;let d=()=>{Z(`mission-dream`).textContent=s?`“${s.words}”${s.from?` From ${s.from}`:``}`:``,Z(`orbit-dream`).textContent=s?`“${s.words}”${s.from?` From ${s.from}`:``}`:``,a.hidden=!s,a.dataset.link=s?E5(s,document.body.dataset.site):``};d(),$.startLaunch({name:S5.name,onTime(e){let a=e>=-13&&e<0?Math.ceil(-e/t7):0,o=a?String(a):``;if(o!==l){l=o,t.textContent=o,t.getAnimations().forEach(e=>e.cancel());let[e,r]=a?C5[10-a]:[``,``];n.querySelector(`b`).textContent=e,n.querySelector(`span`).textContent=r,[...n.querySelectorAll(`i`)].forEach((e,t)=>e.classList.toggle(`is-lit`,!!a&&t<=10-a)),o&&!T9&&t.animate([{opacity:0,scale:1.25},{opacity:1,scale:1,offset:.18},{opacity:1,scale:1,offset:.86},{opacity:0,scale:.92}],{duration:t7*1e3,easing:`ease-out`,fill:`forwards`})}if(n.classList.toggle(`is-on`,a>0),e>=n7.greeting&&!r.classList.contains(`is-on`)){r.classList.add(`is-on`),i.textContent=`Back to the city`;try{localStorage.setItem(eC,JSON.stringify(s))}catch{}}},async onHold(){e||(s=await ES.ask()),u||(d(),$.showStars(!!s,!1),$.carryOn(),i.focus({preventScroll:!0}))},async onSpace(){Q.classList.add(`orbiting`);try{let{Orbit:e}=await h9(async()=>{let{Orbit:e}=await import(`./orbit.CLwJF-ZT.js`);return{Orbit:e}},__vite__mapDeps([5,1,4,6,7]));if(u)return;let t=a8();c=new e({layer:o,sound:w9,dark:l8(t.hour),time:``}),await new Promise(e=>setTimeout(e,650)),$.rest(!0),await c.play()}catch(e){console.warn(`The flight into space could not play.`,e)}if(u)return;$.rest(!1),Q.classList.replace(`orbiting`,`orbited`);let e=c;c=null,setTimeout(()=>{Q.classList.remove(`orbited`),e?.clear()},1300)},onEnd(){u=!0,ES.drop(),c?.clear(),$.rest(!1),t.getAnimations().forEach(e=>e.cancel()),t.textContent=``,[n,r].forEach(e=>e.classList.remove(`is-on`)),Q.classList.remove(`showing`,`launching`,`orbiting`),i.textContent=`Skip`,w9.hush(!1),$.showStars(!!tC(),tC()!==void 0)}}),i.focus({preventScroll:!0}),Z(`orbit-skip`).onclick=()=>c?.end()}bS&&(addEventListener(`keydown`,e=>{e.key===`Escape`&&Q.classList.contains(`launching`)&&!Z(`dream`).open&&(Q.classList.contains(`orbiting`)?Z(`orbit-skip`).click():$?.stopShow())}),Z(`mission-join`).addEventListener(`click`,()=>$?.stopShow(!1),!0),Z(`mission-copy`).addEventListener(`click`,async e=>{let t=e.currentTarget;try{await navigator.clipboard.writeText(t.dataset.link),t.textContent=`Copied`}catch{Z(`mission-dream`).textContent=t.dataset.link,getSelection()?.selectAllChildren(Z(`mission-dream`))}}));function rC(e){if(!bS)return;let t=e7(location.hash);addEventListener(`hashchange`,()=>t=e7(location.hash)??t),setInterval(()=>{if(!t||!e()||!Q.classList.contains(`arrived`)||document.hidden)return;let n=t;t=null,nC(n)},700),tC()!==void 0&&$.showStars(!!tC(),!0)}function iC(e){Q.classList.add(`reading`),dS=e;let t=[...y9.querySelectorAll(`#things button`)].find(e=>e===document.activeElement),n=()=>{dS===e&&($?.rest(!0),_5(),C9.showModal(),Z(`desk-title`).focus({preventScroll:!0}))};C9.onclose=()=>{g5(),dS=null,Q.classList.remove(`reading`),$?.rest(!1),$?.focusThing(null),t?.focus({preventScroll:!0})},$?.lookThrough(e,n)||n()}Z(`desk-close`).addEventListener(`click`,()=>C9.close());var aC=!1;function oC(e,t){let n=v9.get(tS)?.things.find(t=>t.id===e)?.view;if(n===`photos`||t)return cC(e,t);if(sC&&dC(),n===`letter`)return dS===e?mC():pC(e);if(n)return void(dS===e||(n===`sky`?gS:iC)(e));let r=$?.press(e);if(dS===e)return r?fC():mC();pC(e)}var sC=null;function cC(e,t){let{pictures:n}=v9.get(tS),r=Object.keys(n).filter(t=>n[t].thing===e);if(!r.length)return dS===e?mC():pC(e);if(sC&&(!t||sC.list[sC.at]===t))return mC();S9.hidden=!0,dS=e,sC={list:r,at:t?r.indexOf(t):0},Z(`photo`).hidden=!1,Q.classList.add(`reading`,`viewing`),lC(),Z(`photo-words`).focus({preventScroll:!0})}function lC(){let{list:e,at:t}=sC,{caption:n}=v9.get(tS).pictures[e[t]],r=e.length<2;Z(`photo-caption`).textContent=n,Z(`photo-count`).textContent=r?``:`${t+1} of ${e.length}`,Z(`photo-count`).hidden=Z(`photo-previous`).hidden=Z(`photo-next`).hidden=r,$?.focusThing(dS,aS(),e[t])}function uC(e){!sC||sC.list.length<2||(sC.at=(sC.at+e+sC.list.length)%sC.list.length,lC())}function dC(){dS=sC=null,Z(`photo`).hidden=!0,Q.classList.remove(`viewing`)}Z(`photo-close`).addEventListener(`click`,()=>mC()),Z(`photo-previous`).addEventListener(`click`,()=>uC(-1)),Z(`photo-next`).addEventListener(`click`,()=>uC(1));function fC(){let e=dS?$?.offers(dS):void 0;Z(`card-do`).hidden=!e,Z(`card-do`).textContent=e??``}Z(`card-do`).addEventListener(`click`,()=>dS&&$?.press(dS)&&fC());function pC(e){let t=y9.querySelector(`[data-article="${tS}"] [data-thing="${e}"]`);if(!t)return;dS=e,Z(`card-title`).textContent=t.querySelector(`summary`).textContent;let n=v9.get(tS).things.find(t=>t.id===e)?.view===`letter`;S9.classList.toggle(`is-letter`,n),Z(`letter-box`).hidden=!n,n&&hC.open(),Z(`card-body`).replaceChildren(...[...t.querySelectorAll(`:scope > :is(p, ol)`)].slice(0,n?1:void 0).map(e=>e.cloneNode(!0))),fC(),S9.scrollTop=0,S9.hidden=!1,Q.classList.add(`reading`),$?.focusThing(e,aS()),S9.focus({preventScroll:!0})}function mC(e=!0){if(!dS)return;let t=y9.querySelector(`#things [aria-expanded="true"]`);sC&&dC(),dS=null,S9.hidden=!0,Q.classList.remove(`reading`),e&&($?.focusThing(null,aS()),t?.focus({preventScroll:!0}))}Z(`card-close`).addEventListener(`click`,()=>mC());var hC=function(e){let t=v7(`letter`),n=v7(`letter-send`),r=v7(`letter-note`),i=!1,a=(e,n)=>{r.textContent=e,r.classList.remove(`is-news`),t.querySelector(`[aria-invalid]`)?.removeAttribute(`aria-invalid`);let i=n&&t.querySelector(`[name="${n}"]`);i&&(i.setAttribute(`aria-invalid`,`true`),i.focus())},o=()=>{let e=new FormData(t),n=t=>String(e.get(t)??``).trim();return{fullName:n(`fullName`),email:n(`email`),category:n(`category`),message:n(`message`),website:n(`website`)}};function s(){t.hidden=!1,v7(`letter-sent`).hidden=!0,a(``)}function c(e){let t=`${e.message}

${e.fullName}
${e.email}`;location.href=`mailto:${_7}?subject=${encodeURIComponent(e.category)}&body=${encodeURIComponent(t)}`,a(`Your email app should open with the letter ready to send.`),r.classList.add(`is-news`)}return t.addEventListener(`input`,e=>e.target.hasAttribute(`aria-invalid`)&&a(``)),t.addEventListener(`submit`,async r=>{if(r.preventDefault(),i)return;let s=o();if(s.message.length<10)return a(`Please write a little more, at least 10 letters.`,`message`);if(s.fullName.length<2)return a(`Please add your name.`,`fullName`);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email))return a(`Please check your email address, so I can write back.`,`email`);i=n.disabled=!0,n.textContent=`Posting…`,a(``);try{let n=await fetch(`/api/contact`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(s),signal:AbortSignal.timeout(15e3)}),r=await n.json().catch(()=>null);n.ok&&r?.accepted===!0?(t.reset(),t.hidden=!0,v7(`letter-sent`).hidden=!1,v7(`letter-sent`).focus({preventScroll:!0}),e()):[404,405,503].includes(n.status)?c(s):a(y7[n.status]??`Your letter couldn't be sent. Please use the email address below.`)}catch{a(`Your letter couldn't be sent. Please use the email address below.`)}i=n.disabled=!1,n.textContent=`Post the letter`}),v7(`letter-again`).addEventListener(`click`,s),{open:s}}(()=>dS&&$?.press(dS));function gC(e){let{offsetWidth:t,offsetHeight:n}=S9,r=Math.max(20,Math.min(e.right+16,innerWidth-t-20)),i=Math.max(84,Math.min(e.top,innerHeight-n-110));S9.style.transform=`translate(${Math.round(r)}px, ${Math.round(i)}px)`}document.addEventListener(`click`,e=>{if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let t=e.target.closest(`a[data-place], a[data-home], a[data-letter]`);if(!t||t.dataset.letter&&!$)return;if(e.preventDefault(),b9.open&&b9.close(),C9.open&&C9.close(),t.dataset.letter)return cS(t.dataset.letter,{outside:!0}),oC(`letterbox`);if(nS&&t.dataset.room)return uS(t.dataset.room);if(nS&&t.id===`leave`)return uS(null);let n=t.dataset.place??null;n===tS&&nS?uS(null):(n!==tS||n===null)&&cS(n)}),Z(`city`).addEventListener(`pointerdown`,pS),Z(`hint`).addEventListener(`animationend`,pS),addEventListener(`popstate`,()=>{let e=iS();e!==tS&&cS(e,{push:!1})}),addEventListener(`keydown`,e=>{if(!nS||b9.open||C9.open||aC||dS&&!sC||e.ctrlKey||e.metaKey||e.altKey)return;let t={ArrowRight:1,ArrowLeft:-1}[e.key];t&&sC?uC(t):t&&Z(e.key===`ArrowRight`?`next`:`previous`).click()}),addEventListener(`keydown`,e=>{e.key!==`Escape`||eS?.playing||b9.open||C9.open||!tS||aC||(dS?mC():nS?uS(null):cS(null))}),Z(`menu-open`).addEventListener(`click`,()=>{x9.value=``,_C(),b9.showModal(),$?.rest(!0)}),Z(`menu-close`).addEventListener(`click`,()=>b9.close()),b9.addEventListener(`click`,e=>e.target===b9&&b9.close()),b9.addEventListener(`close`,()=>Q.classList.contains(`opening`)||$?.rest(!1));function _C(){let e=x9.value.toLowerCase().split(/\s+/).filter(Boolean),t=0;b9.querySelectorAll(`[data-area]`).forEach(n=>{let r=0;n.querySelectorAll(`[data-find]`).forEach(t=>{t.hidden=!e.every(e=>t.dataset.find.includes(e)),t.hidden||r++}),n.hidden=!r,t+=r}),Z(`no-match`).hidden=t>0}x9.addEventListener(`input`,_C),x9.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),b9.querySelector(`[data-find]:not([hidden]) :is(a, button)`)?.click())});var vC=null,yC=`live`;function bC(e){yC=e,document.querySelectorAll(`[data-time]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.time===e))),$?.setTime(e)}Z(`sound`).addEventListener(`click`,()=>{if(w9.turn(!w9.on),Z(`sound`).setAttribute(`aria-pressed`,String(w9.on)),Z(`sound`).title=w9.on?`Turn sound off`:`Turn sound on`,!xC.hidden){xC.hidden=!0,Z(`sound`).setAttribute(`aria-label`,`Sound`);try{localStorage.setItem(`sound`,`found`)}catch{}}}),Q.classList.toggle(`in-christmas`,d8());var xC=Z(`sound-ask`);try{xC.hidden=!d8()||!!localStorage.getItem(`sound`)}catch{xC.hidden=!d8()}xC.hidden||Z(`sound`).setAttribute(`aria-label`,`Play the music`);var SC=Z(`opening`),CC=null,wC=0;async function TC(){let e=++wC;Q.classList.remove(`arrived`,`landed`),Q.classList.add(`opening`);let t=a8(),n=l8(t.hour);SC.style.setProperty(`--cloud`,n?`#1b2533`:`#dfe8ee`),$.warm(),$.rest(!0);try{let{Opening:r}=await h9(async()=>{let{Opening:e}=await import(`./opening.BFWiTXmJ.js`);return{Opening:e}},__vite__mapDeps([6,7,1]));if(e!==wC)return;CC=new r({layer:SC,sound:w9,dark:n,time:t.text}),$.prepare(),await CC.play(),e===wC&&await CC.cover()}catch(e){console.warn(`The flight from space could not play.`,e)}e===wC&&($.rest(!1),await EC())}async function EC(){let e=wC,t=CC;CC=null,$.playIntro(aS()),$.warm(),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),setTimeout(()=>t?.clear(),4200),e===wC&&(Q.classList.add(`landed`),setTimeout(()=>e===wC&&Q.classList.remove(`opening`,`landed`),3600))}Z(`skip`).addEventListener(`click`,()=>CC?.end()),Z(`replay`).addEventListener(`click`,()=>{$&&!CC&&(b9.close(),tS&&cS(null),TC(),Z(`skip`).focus({preventScroll:!0}))}),addEventListener(`keydown`,e=>e.key===`Escape`&&CC?.end());var ew=function(e){let t=r9(`board`),n=r9(`pass-name`),r=r9(`pass`),i=matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=0,o=!1,s=()=>{let[e,t]=a8().text.match(/\d+/g).map(Number),n=(((e+(/pm/i.test(a8().text)&&e<12?12:/am/i.test(a8().text)&&e===12?-12:0))*60+t)%1440+1440)%1440;return`${String(Math.floor(n/60)).padStart(2,`0`)}:${String(n%60).padStart(2,`0`)}`};function c(){cancelAnimationFrame(a);let e=[...t.querySelectorAll(`[data-flap]`)].map((e,t)=>({el:e,i:t,text:e.dataset.flap}));if(i)return e.forEach(({el:e,text:t})=>e.textContent=t);let n=performance.now(),r=i=>{let o=!0;e.forEach(({el:e,i:t,text:r})=>{let a=(i-n-t*22)/34;a<r.length&&(o=!1),e.textContent=[...r].map((e,t)=>t<a||e===` `?e:t<a+5?`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`[Math.floor(Math.random()*36)]:`\xA0`).join(``)}),!o&&t.open?a=requestAnimationFrame(r):e.forEach(({el:e,text:t})=>e.textContent=t)};a=requestAnimationFrame(r)}async function l(){await Promise.all([`700 40px`,`500 24px`].map(e=>document.fonts.load(`${e} "Hanken Grotesk Variable"`))).catch(()=>null);let e=r.getContext(`2d`),[t,i]=[1600,640];r.width=t,r.height=i;let a=(t,n=700)=>e.font=`${n} ${t}px "Hanken Grotesk Variable", sans-serif`,s=(t,n,r,i,o,s=700,c=900)=>{for(a(i,s);e.measureText(t).width>c&&i>14;)a(i-=2,s);e.fillStyle=o,e.fillText(t,n,r)},[c,l,u]=[`#1c2a30`,`#6a7478`,`#0f5a63`];e.clearRect(0,0,t,i),e.save(),e.beginPath(),e.roundRect(0,0,t,i,44),e.clip(),e.fillStyle=`#fbf6ea`,e.fillRect(0,0,t,i),e.fillStyle=u,e.fillRect(0,0,t,128),e.fillStyle=`rgb(15 90 99 / 0.09)`;for(let t=0;t<26;t++){let n=50+t*73%150;e.fillRect(t*44,i-n,36,n),t%5==2&&(e.beginPath(),e.moveTo(t*44-4,i-n),e.lineTo(t*44+18,i-n-44),e.lineTo(t*44+40,i-n),e.fill())}e.restore(),s(`SAHAN AIR`,60,84,52,`#fffaf0`),s(`Boarding pass`,830,82,34,`#e8c67f`,500),s(`Boarding pass`,1230,82,34,`#e8c67f`,500);let d=o?`Sahan Pramuditha`:n.value.trim()||`A welcome visitor`,[f,p]=o?[`University`,`IT internship`]:[`Space`,`Sahan’s city`],m=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Colombo`,day:`numeric`,month:`short`,year:`numeric`}).format(new Date),h=(e,t,n)=>s(e,t,n,25,l,500);h(`Passenger`,60,194),s(d,60,248,48,c,700,1010),h(`From`,60,326),s(f,60,392,66,u,700,o?330:240),h(`To`,560,326),s(p,560,392,66,u,700,540),e.strokeStyle=`#c9a860`,e.lineWidth=4,e.setLineDash([3,13]),e.lineCap=`round`,e.beginPath(),e.moveTo(o?412:300,372),e.quadraticCurveTo(o?470:405,o?340:316,o?528:510,372),e.stroke(),e.setLineDash([]),e.save(),e.translate(o?470:405,o?354:344),e.scale(o?1.6:1.9,o?1.6:1.9),e.fillStyle=`#b8873a`,e.fill(new Path2D(`M20 0c0-1.700-1.800-2.600-4-2.600H7.500L-1.500-15h-4.200l4.600 12.400h-8.400l-3.600-4.700h-3L-13.800 0l-2.300 7.300h3l3.600-4.700h8.400L-5.700 15h4.200L7.500 2.600H16c2.200 0 4-.9 4-2.600z`)),e.restore();let g=o?`SP 101`:`SP ${String(new Date().getFullYear())}`;(o?[[`Studying`,`ICT degree, third year`,60],[`Interested in`,`Networks and security`,610]]:[[`Flight`,g,60],[`Date`,m,300],[`Gate`,`1`,610],[`Seat`,`1A, window`,740]]).forEach(([e,t,n])=>{h(e,n,474),s(t,n,518,36,c)}),s(o?`hello@sahanpramuditha.com · sahanpramuditha.com`:`sahanpramuditha.com`,60,594,28,u,500),e.strokeStyle=`#cdbf9f`,e.lineWidth=3,e.setLineDash([10,12]),e.beginPath(),e.moveTo(1160,128),e.lineTo(1160,i),e.stroke(),e.setLineDash([]),e.globalCompositeOperation=`destination-out`;for(let t of[0,i])e.beginPath(),e.arc(1160,t,26,0,Math.PI*2),e.fill();e.globalCompositeOperation=`source-over`,s(d,1230,210,36,c,700,320),s(o?`Now boarding`:`Space to Sahan’s city`,1230,258,27,l,500,320),s(o?`Seat for one, please`:m,1230,302,27,l,500),x7(e,1230,330,224,c),s(`Scan to`,1476,424,24,l,500,100),s(`visit me`,1476,456,24,l,500,100),s(o?g:`${g} · 1A`,1230,594,27,l,500),r.setAttribute(`aria-label`,`Boarding pass for ${d}, from ${f.toLowerCase()} to ${p}, with a QR code for sahanpramuditha.com`)}async function u(){let e=await e9();r9(`board-weather`).textContent=e.warm===void 0?`Sri Lanka time`:`${e.words} in Sri Lanka, ${Math.round(e.warm)}°, wind from the ${T7(e.from)}`,r9(`board-source`).hidden=e.warm===void 0}n.addEventListener(`input`,()=>void l()),r9(`board-close`).addEventListener(`click`,()=>t.close()),t.addEventListener(`click`,e=>e.target===t&&t.close());let d=r9(`postcard-link`);d.addEventListener(`click`,n=>{let r=/^\/([\w-]+)\/$/.exec(d.getAttribute(`href`))?.[1];r&&(n.preventDefault(),t.close(),e(r))});let f=(e,t)=>{let n=Object.assign(document.createElement(`a`),{href:URL.createObjectURL(e),download:`${o?`sahan-pramuditha-it-internship`:`boarding-pass-sahans-city`}.${t}`});n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)};r9(`pass-image`).addEventListener(`click`,()=>r.toBlob(e=>e&&f(e,`png`))),r9(`pass-pdf`).addEventListener(`click`,()=>f(S7(r),`pdf`));let p=r9(`postcard`),m=null,h=e=>{if(p.hidden=!e,t.classList.toggle(`is-reading`,!!e),r9(`board-body`).scrollTop=0,o=e?.dataset.hiring!==void 0,t.classList.toggle(`is-hiring`,o),r9(`postcard-hire`).hidden=!o,l(),e){let t=e.dataset.to,n=e.dataset.trip!==void 0,r=r9(`postcard-photo`);if(e.dataset.photo?r.src=e.dataset.photo:r.removeAttribute(`src`),r.alt=e.dataset.photo?t:``,r9(`postcard-to`).textContent=n?t:``,r9(`postcard-title`).textContent=n?``:t,r9(`postcard-note`).textContent=e.dataset.card,r9(`postcard-from`).textContent=e.dataset.from,d.hidden=!e.dataset.link,e.dataset.link){d.href=e.dataset.link,d.textContent=e.dataset.linkSays;let t=e.dataset.link.startsWith(`https:`);d.target=t?`_blank`:``,d.rel=t?`noopener`:``}r9(`postcard-back`).focus()}else m?.focus();m=e};t.querySelectorAll(`[data-card]`).forEach(e=>e.addEventListener(`click`,()=>h(e))),r9(`postcard-back`).addEventListener(`click`,()=>h(null));let g=r9(`next-form`);return g.addEventListener(`submit`,e=>{e.preventDefault();let t=r9(`next-place`).value.trim();if(t.length<2)return void(r9(`next-note`).textContent=`Please write a place first.`);location.href=`mailto:${g.dataset.mail}?subject=Where%20to%20go%20next&body=${encodeURIComponent(`You should go to ${t}, because `)}`,r9(`next-note`).textContent=`Your email app should open. Tell me why I should go!`}),{news:e=>void(r9(`board-news`).textContent=e),open(){t.open||(h(null),r9(`next-note`).textContent=``,r9(`board-now`).textContent=s(),t.showModal(),r9(`board-body`).scrollTop=0,c(),u())}}}(e=>cS(e));Z(`board-open`)?.addEventListener(`click`,()=>ew.open()),tS=iS(),y9.querySelectorAll(`article a[href^="/"]`).forEach(e=>{let t=e.getAttribute(`href`).replace(/\//g,``);v9.has(t)&&(e.dataset.place=t)}),cS(tS,{push:!1,focus:!1}),async function(){let{City:e}=await h9(async()=>{let{City:e}=await import(`./city.MtjFsCs2.js`);return{City:e}},__vite__mapDeps([8,1,7,3,4]));$=new e({canvas:Z(`city`),labels:Z(`tags`),things:Z(`things`),places:g9,sound:w9,reducedMotion:T9,onPlace:e=>cS(e),onThing:(e,t)=>e?oC(e,t):mC(),onSwipe:uC,onRoom:uS,onChangeTime:bC,onAnchor:gC,onTime:({text:e,dark:t,live:n})=>{Z(`now`).textContent=e,document.querySelectorAll(`.here-now`).forEach(t=>{t.hidden=!n,t.textContent=`${e} in Sri Lanka`}),dS&&fC(),Q.dataset.sky=t?`dark`:`light`},onArrive:()=>Q.classList.add(`arrived`),onSanta(){w9.hoHoHo();let e=Z(`ho`),{x:t,y:n}=$.santaOnScreen();e.style.transform=`translate(${Math.round(Math.max(70,Math.min(innerWidth-70,t)))}px, ${Math.round(Math.max(110,n-40))}px) translate(-50%, -100%)`,e.animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.75},{opacity:0}],2400)},onCrib:()=>eS?.sing(),onGift:()=>eS?.unwrap(),onSubmarine:()=>void yS(),onAirport(e,t){if(e===`board`)return ew.open();e===`call`&&ew.news(t);let n=Z(`tower-says`);n.textContent=t??``;let{x:r,y:i}=$.towerOnScreen(),a=n.offsetWidth/2+12;n.style.transform=`translate(${Math.round(Math.max(a,Math.min(innerWidth-a,r)))}px, ${Math.round(Math.max(120,i-24))}px) translate(-50%, -100%)`,n.getAnimations().forEach(e=>e.cancel()),n.animate([{opacity:0},{opacity:1,offset:.08},{opacity:1,offset:.85},{opacity:0}],e===`call`?4600:3200)}});for(let e of[`pointermove`,`pointerdown`,`wheel`,`keydown`])addEventListener(e,()=>$.wake(),{passive:!0});document.querySelectorAll(`[data-time]`).forEach(e=>e.addEventListener(`click`,()=>bC(vC=e.dataset.time)));let t=0;addEventListener(`resize`,()=>{clearTimeout(t),t=window.setTimeout(()=>$.refit(aS()),120)}),Q.classList.add(`ready`),tS===`secret-lair`&&(bS?.show(!0),Q.classList.toggle(`at-hatch`,!!bS&&!bS.box.hidden)),tS?(Q.classList.add(`arrived`),$.showPlace(tS,aS())):T9?(Q.classList.remove(`opening`),$.playIntro(aS())):TC(),Object.assign(window,{__city:$}),e9().then(e=>$.setWeather(e));let n=null,r=()=>!tS&&!b9.open&&!C9.open&&[`wish`,`board`,`message`].every(e=>!Z(e).open)&&!Q.classList.contains(`opening`)&&!Q.classList.contains(`showing`);rC(r),c9({city:$,sound:w9,free:r,clear(){b9.open&&b9.close(),C9.open&&C9.close(),Z(`board`).open&&Z(`board`).close(),tS&&cS(null)}}),eS=i5({city:$,sound:w9,free:r,clear(e=!0){b9.open&&b9.close(),C9.open&&C9.close(),Z(`board`).open&&Z(`board`).close(),tS&&cS(null),e&&(n??=yC,l8(a8().hour)&&yC===`live`||bC(`night`))},restore(){n&&bC(n),n=null}})}().catch(async e=>{let t=performance.getEntriesByType(`resource`).filter(e=>/\/_astro\/.*\.js$/.test(e.name)&&(e.responseStatus??0)>=400);if(t.length&&!/[?&]again/.test(location.search)&&(await Promise.all(t.map(e=>fetch(e.name,{cache:`reload`}).then(e=>e.ok,()=>!1)))).every(Boolean))return location.replace(`${location.pathname}?again${location.hash}`);console.warn(`The 3D city could not start.`,e),Q.classList.remove(`opening`),Q.classList.add(`no3d`,`arrived`),tS||b9.show()});export{yp as $,s2 as A,xv as B,cb as C,Cu as Ct,ay as D,ai as Dt,cy as E,hu as Et,Ev as F,m_ as G,c_ as H,Tv as I,Eg as J,f_ as K,ny as L,Cv as M,wv as N,oy as O,ul as Ot,ry as P,Tp as Q,ty as R,mb as S,Tu as St,r3 as T,vu as Tt,d_ as U,b1 as V,p_ as W,fm as X,sm as Y,pf as Z,c8 as _,dp as _t,S5 as a,mf as at,bb as b,im as bt,bx as c,Ef as ct,mx as d,wf as dt,rm as et,cx as f,Sf as ft,a8 as g,np as gt,d8 as h,tp as ht,n7 as i,hp as it,c2 as j,o2 as k,gx as l,xf as lt,nx as m,rp as mt,t9 as n,Ep as nt,y5 as o,pp as ot,px as p,op as pt,_g as q,t7 as r,gp as rt,b5 as s,Tf as st,h9 as t,bp as tt,ux as u,Cf as ut,l8 as v,sp as vt,eb as w,wu as wt,xb as x,_u as xt,u8 as y,yf as yt,ey as z};