import{$ as e,$n as t,A as n,At as r,B as i,Br as a,Bt as o,C as s,Cr as c,D as l,Dr as u,Dt as d,E as f,Er as p,Et as m,Fn as h,Fr as g,Ft as _,Gn as v,Gr as y,Gt as b,Hn as x,Hr as S,Ht as C,I as w,In as T,Ir as E,It as D,K as O,Kr as k,L as ee,Ln as A,Lr as j,Lt as M,M as N,Mr as te,Nr as ne,Nt as re,O as ie,Or as P,Ot as ae,P as oe,Pr as se,Pt as ce,Q as le,R as ue,Rr as de,S as fe,T as pe,Tr as me,Tt as F,U as he,Ur as ge,Ut as _e,V as ve,Vn as ye,Vr as be,Vt as xe,W as Se,Wn as Ce,Wr as we,Wt as Te,Xn as Ee,Y as et,Z as tt,Zn as nt,Zt as rt,_ as it,_r as at,_t as ot,an as st,ar as ct,b as lt,c as ut,d as dt,dt as ft,en as pt,er as I,fr as mt,ft as ht,g as gt,gr as L,gt as _t,h as vt,hr as yt,ht as bt,in as xt,j as St,jt as Ct,k as wt,kr as Tt,kt as Et,l as en,lr as tn,m as nn,mr as R,mt as rn,n as an,o as on,or as sn,ot as cn,p as ln,pr as un,q as dn,qt as fn,st as pn,t as mn,u as hn,ur as gn,ut as _n,v as z,vr as vn,vt as yn,w as bn,wr as xn,wt as B,xr as Sn,y as Cn,yr as wn,yt as Tn,zr as En,zt as er}from"./BufferGeometryUtils.Dz4yijgE.js";function tr(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function nr(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var rr={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ir=class extends ne{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new bn(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new en(5,5,5),a=new t({name:`CubemapFromEquirect`,uniforms:g(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=n;let o=new d(i,a),s=n.minFilter;return n.minFilter===1008&&(n.minFilter=bt),new fe(1,10,this).update(e,o),n.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ar=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fe(1,10,null),this._boxMesh=new d(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=lr(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cr(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lr(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cr(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function or(e,t,n){return new ir(e,{minFilter:_t,generateMipmaps:t,type:dn,colorSpace:yn,depthBuffer:n})}function sr(e,n,r){return new t({name:e,uniforms:n,vertexShader:rr.cube_vert,fragmentShader:r,side:1,blending:0,depthTest:!1,depthWrite:!1})}function cr(e){return sr(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}var ur=256,dr=256,fr=512,pr=class{constructor(e){this._cubeMapGenerator=new ar(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(En(6/i),16),ur),o=Math.min(2*a,dr),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=or(a,!1,!1),n.texture.minFilter=bt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mr());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(En(n),dr),fr);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=or(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function mr(){return sr(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var V={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new F}},envmap:{envMap:{value:null},envMapRotation:{value:new F},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new F}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new F}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new F},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new F},normalScale:{value:new u(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new F},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new F}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new F}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new F}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0},uvTransform:{value:new F}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new u(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}}},hr={basic:{uniforms:ge([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:rr.meshbasic_vert,fragmentShader:rr.meshbasic_frag},lambert:{uniforms:ge([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new z(0)},envMapIntensity:{value:1}}]),vertexShader:rr.meshlambert_vert,fragmentShader:rr.meshlambert_frag},phong:{uniforms:ge([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rr.meshphong_vert,fragmentShader:rr.meshphong_frag},standard:{uniforms:ge([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rr.meshphysical_vert,fragmentShader:rr.meshphysical_frag},toon:{uniforms:ge([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new z(0)}}]),vertexShader:rr.meshtoon_vert,fragmentShader:rr.meshtoon_frag},matcap:{uniforms:ge([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:rr.meshmatcap_vert,fragmentShader:rr.meshmatcap_frag},points:{uniforms:ge([V.points,V.fog]),vertexShader:rr.points_vert,fragmentShader:rr.points_frag},dashed:{uniforms:ge([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rr.linedashed_vert,fragmentShader:rr.linedashed_frag},depth:{uniforms:ge([V.common,V.displacementmap]),vertexShader:rr.depth_vert,fragmentShader:rr.depth_frag},normal:{uniforms:ge([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:rr.meshnormal_vert,fragmentShader:rr.meshnormal_frag},sprite:{uniforms:ge([V.sprite,V.fog]),vertexShader:rr.sprite_vert,fragmentShader:rr.sprite_frag},background:{uniforms:{uvTransform:{value:new F},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rr.background_vert,fragmentShader:rr.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new F}},vertexShader:rr.backgroundCube_vert,fragmentShader:rr.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rr.cube_vert,fragmentShader:rr.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rr.equirect_vert,fragmentShader:rr.equirect_frag},distance:{uniforms:ge([V.common,V.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rr.distance_vert,fragmentShader:rr.distance_frag},shadow:{uniforms:ge([V.lights,V.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:rr.shadow_vert,fragmentShader:rr.shadow_frag}};hr.physical={uniforms:ge([hr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new F},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new F},clearcoatNormalScale:{value:new u(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new F},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new F},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new F},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new F},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new F},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new F},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new F},transmissionSamplerSize:{value:new u},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new F},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new F},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new F},anisotropyVector:{value:new u},anisotropyMap:{value:null},anisotropyMapTransform:{value:new F}}]),vertexShader:rr.meshphysical_vert,fragmentShader:rr.meshphysical_frag};var gr={r:0,b:0,g:0},_r=new m,vr=new F;vr.set(-1,0,0,0,1,0,0,0,1);function yr(e,n,r,i,a,o){let s=new z(0),c=a===!0?0:1,l,u,f=null,p=0,m=null,h=new WeakMap,_=null;function v(e){let t=e.isScene===!0?e.background:null;if(t&&t.isTexture){let r=t.mapping;t=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&t.isPMREMTexture===!1?y(e):n.get(t)}return t}function y(t){let n=t.background,r=h.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},h.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;_===null&&(_=new pr(e)),r.renderTarget=_.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function x(t,n){t.getRGB(gr,be(e)),r.buffers.color.setClear(gr.r,gr.g,gr.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,x(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,x(s,c)},render:function(t){let n=!1,i=v(t);i===null?x(s,c):i&&i.isColor&&(x(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(n,r){let a=v(r);a&&a.isCubeTexture?(u===void 0&&(u=new d(new en(1,1,1),new t({name:`BackgroundCubeMaterial`,uniforms:g(hr.backgroundCube.uniforms),vertexShader:hr.backgroundCube.vertexShader,fragmentShader:hr.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=a,u.material.uniforms.backgroundBlurriness.value=r.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_r.makeRotationFromEuler(r.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(vr),u.material.toneMapped=Cn.getTransfer(a.colorSpace)!==nt,(f!==a||p!==a.version||m!==e.toneMapping)&&(u.material.needsUpdate=!0,f=a,p=a.version,m=e.toneMapping),u.layers.enableAll(),n.unshift(u,u.geometry,u.material,0,0,null)):a&&a.isTexture&&(l===void 0&&(l=new d(new b(2,2),new t({name:`BackgroundMaterial`,uniforms:g(hr.background.uniforms),vertexShader:hr.background.vertexShader,fragmentShader:hr.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=a,l.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,l.material.toneMapped=Cn.getTransfer(a.colorSpace)!==nt,a.matrixAutoUpdate===!0&&a.updateMatrix(),l.material.uniforms.uvTransform.value.copy(a.matrix),(f!==a||p!==a.version||m!==e.toneMapping)&&(l.material.needsUpdate=!0,f=a,p=a.version,m=e.toneMapping),l.layers.enableAll(),n.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,_!==null&&(_.dispose(),_=null)}}}function br(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function xr(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Sr(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(y(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&y(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&y(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:b}}function Cr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Te,s=new F,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var wr=256,Tr=3,Er=20,ei=256,ti=16,ni=3,ri=new P,ii=new z,ai=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ar(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ri}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ii));let h=new fe(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wr,En(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?wr:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=or(e,!1,!1),n=Math.log2(e)-Tr;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=or(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=oi(),this._integrationMaterial=si());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ti);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ni)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ei*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ci());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function oi(){return sr(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function li(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ir(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ai(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ai(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ui(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&k(`WebGLRenderer: `+e+` extension not supported.`),t}}}function di(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?at:L)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function fi(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function pi(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:de(`WebGLInfo: Unknown draw mode:`,r)}}}}function mi(e,t,n){let r=new WeakMap,i=new Tt;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new ie(g,m,h,d);_.type=ve,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new u(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function hi(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var gi={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _i(e,t,n,r,a,o){let s=new ne(t,n,{type:e,depthBuffer:a,stencilBuffer:o,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,f=new dt;f.setAttribute(`position`,new i([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new i([0,2,0,0,2,0],2));let p=new A({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new d(f,p),h=new xe(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=s.width,n=s.height;x.length>0&&c===null&&(c=new ne(t,n,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new ne(t,n,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let r=a===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&u===null&&(u=new N(t,n),o===!0&&(u.format=St,u.type=Sn)),s.dispose(),s.depthTexture=r?u:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(s),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=s,i=c;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},Cn.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=gi[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(m,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),f.dispose(),p.dispose()}}var vi=new mt,yi=new N(1,1),bi=new s(1),xi=new ie,Si=new l,Ci=new bn,wi=[],Ti=[],Ei=new Float32Array(16),ea=new Float32Array(9),ta=new Float32Array(4);function na(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=wi[i];if(a===void 0&&(a=new Float32Array(i),wi[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ra(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ia(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function aa(e,t){let n=Ti[t];n===void 0&&(n=new Int32Array(t),Ti[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function oa(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ra(n,t))return;e.uniform2fv(this.addr,t),ia(n,t)}}function ca(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ra(n,t))return;e.uniform3fv(this.addr,t),ia(n,t)}}function la(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ra(n,t))return;e.uniform4fv(this.addr,t),ia(n,t)}}function ua(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ra(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ia(n,t)}else{if(ra(n,r))return;ta.set(r),e.uniformMatrix2fv(this.addr,!1,ta),ia(n,r)}}function da(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ra(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ia(n,t)}else{if(ra(n,r))return;ea.set(r),e.uniformMatrix3fv(this.addr,!1,ea),ia(n,r)}}function fa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ra(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ia(n,t)}else{if(ra(n,r))return;Ei.set(r),e.uniformMatrix4fv(this.addr,!1,Ei),ia(n,r)}}function pa(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ma(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ra(n,t))return;e.uniform2iv(this.addr,t),ia(n,t)}}function ha(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ra(n,t))return;e.uniform3iv(this.addr,t),ia(n,t)}}function ga(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ra(n,t))return;e.uniform4iv(this.addr,t),ia(n,t)}}function _a(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function va(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ra(n,t))return;e.uniform2uiv(this.addr,t),ia(n,t)}}function ya(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ra(n,t))return;e.uniform3uiv(this.addr,t),ia(n,t)}}function ba(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ra(n,t))return;e.uniform4uiv(this.addr,t),ia(n,t)}}function xa(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Sa(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?xa(yi):vi,n.setTexture2D(t||a,i)}function Ca(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Si,i)}function wa(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?xa(bi):Ci,n.setTextureCube(t||a,i)}function Ta(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||xi,i)}function Ea(e){switch(e){case 5126:return oa;case 35664:return sa;case 35665:return ca;case 35666:return la;case 35674:return ua;case 35675:return da;case 35676:return fa;case 5124:case 35670:return pa;case 35667:case 35671:return ma;case 35668:case 35672:return ha;case 35669:case 35673:return ga;case 5125:return _a;case 36294:return va;case 36295:return ya;case 36296:return ba;case 35678:case 36198:case 36298:case 36306:case 35682:return Sa;case 35679:case 36299:case 36307:return Ca;case 35680:case 36300:case 36308:case 36293:return wa;case 36289:case 36303:case 36311:case 36292:return Ta}}function eo(e,t){e.uniform1fv(this.addr,t)}function to(e,t){let n=na(t,this.size,2);e.uniform2fv(this.addr,n)}function no(e,t){let n=na(t,this.size,3);e.uniform3fv(this.addr,n)}function ro(e,t){let n=na(t,this.size,4);e.uniform4fv(this.addr,n)}function io(e,t){let n=na(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ao(e,t){let n=na(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function oo(e,t){let n=na(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function so(e,t){e.uniform1iv(this.addr,t)}function co(e,t){e.uniform2iv(this.addr,t)}function lo(e,t){e.uniform3iv(this.addr,t)}function uo(e,t){e.uniform4iv(this.addr,t)}function fo(e,t){e.uniform1uiv(this.addr,t)}function po(e,t){e.uniform2uiv(this.addr,t)}function mo(e,t){e.uniform3uiv(this.addr,t)}function ho(e,t){e.uniform4uiv(this.addr,t)}function go(e,t,n){let r=this.cache,i=t.length,a=aa(n,i),o;ra(r,a)||(e.uniform1iv(this.addr,a),ia(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?xa(yi):vi;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _o(e,t,n){let r=this.cache,i=t.length,a=aa(n,i);ra(r,a)||(e.uniform1iv(this.addr,a),ia(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Si,a[e])}function vo(e,t,n){let r=this.cache,i=t.length,a=aa(n,i),o;ra(r,a)||(e.uniform1iv(this.addr,a),ia(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?xa(bi):Ci;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function yo(e,t,n){let r=this.cache,i=t.length,a=aa(n,i);ra(r,a)||(e.uniform1iv(this.addr,a),ia(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||xi,a[e])}function bo(e){switch(e){case 5126:return eo;case 35664:return to;case 35665:return no;case 35666:return ro;case 35674:return io;case 35675:return ao;case 35676:return oo;case 5124:case 35670:return so;case 35667:case 35671:return co;case 35668:case 35672:return lo;case 35669:case 35673:return uo;case 5125:return fo;case 36294:return po;case 36295:return mo;case 36296:return ho;case 35678:case 36198:case 36298:case 36306:case 35682:return go;case 35679:case 36299:case 36307:return _o;case 35680:case 36300:case 36308:case 36293:return vo;case 36289:case 36303:case 36311:case 36292:return yo}}var xo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ea(t.type)}},So=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bo(t.type)}},Co=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},wo=/(\w+)(\])?(\[|\.)?/g;function To(e,t){e.seq.push(t),e.map[t.id]=t}function Eo(e,t,n){let r=e.name,i=r.length;for(wo.lastIndex=0;;){let a=wo.exec(r),o=wo.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){To(n,l===void 0?new xo(s,e,t):new So(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Co(s),To(n,e)),n=e}}}var es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Eo(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ts(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ns=37297,rs=0;function is(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var as=new F;function os(e){Cn._getMatrix(as,Cn.workingColorSpace,e);let t=`mat3( ${as.elements.map(e=>e.toFixed(4))} )`;switch(Cn.getTransfer(e)){case Tn:return[t,`LinearTransferOETF`];case nt:return[t,`sRGBTransferOETF`];default:return y(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ss(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+is(e.getShaderSource(t),r)}return i}var cs={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ls=new P;function us(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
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
`),g=[xs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:rr.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=cs[t];return n===void 0?(y(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,rr.colorspace_pars_fragment,function(e,t){let n=os(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Cn.getLuminanceCoefficients(ls),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ls.x.toFixed(4)}, ${ls.y.toFixed(4)}, ${ls.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fs).join(`
`)),o=gs(o),o=ps(o,n),o=ms(o,n),s=gs(s),s=ps(s,n),s=ms(s,n),o=ys(o),s=ys(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,b=_+g+s,x=ts(i,i.VERTEX_SHADER,v),S=ts(i,i.FRAGMENT_SHADER,b);i.attachShader(m,x),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,S);else{let e=ss(i,x,`vertex`),n=ss(i,S,`fragment`);de(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):y(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(x),i.deleteShader(S),w=new es(i,m),T=ds(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,ns)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rs++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var Es=0,ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tc(e),t.set(e,n)),n}},tc=class{constructor(e){this.id=Es++,this.code=e,this.usedTimes=0}};function nc(e,t,n,r,i,a){let o=new pn,s=new ec,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||v,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&y(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,ee;if(_.morphAttributes.position!==void 0&&(E=1),_.morphAttributes.normal!==void 0&&(E=2),_.morphAttributes.color!==void 0&&(E=3),S){let e=hr[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,ee=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,P=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,F=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=fe&&!!i.anisotropyMap,be=pe&&!!i.clearcoatMap,xe=pe&&!!i.clearcoatNormalMap,Se=pe&&!!i.clearcoatRoughnessMap,Ce=me&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:P,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&function(e){return e===1030||e===37490||e===36285}(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:ye,clearcoat:pe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:me,diffuseRoughnessMap:Ce,dispersion:F,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:P&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||st),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Cn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=hr[t];n=vn.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Ts(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function rc(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ic(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ac(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function oc(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ic),r.length>1&&r.sort(t||ac),i.length>1&&i.sort(t||ac)}}}function sc(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new oc,e.set(t,[i])):n>=r.length?(i=new oc,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function cc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new P,color:new z};break;case`SpotLight`:n={position:new P,direction:new P,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new P,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new P,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new P,halfWidth:new P,halfHeight:new P}}return e[t.id]=n,n}}}function lc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new u};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new u,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var uc=0;function dc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function fc(e){let t=new cc,n=lc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new P,a=new m,o=new m;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(dc);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=uc++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function pc(e){let t=new fc(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function mc(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new pc(e),t.set(n,[a])):r>=i.length?(a=new pc(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var hc=`void main() {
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
}`,_c=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],vc=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],yc=new m,bc=new P,xc=new P;function Sc(e,i,a){let o=new he,l=new u,f=new u,p=new Tt,m=new Et,g=new r,v={},b=a.maxTextureSize,x={0:1,1:0,2:2},S=new t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new u},radius:{value:4}},vertexShader:hc,fragmentShader:gc}),C=S.clone();C.defines.HORIZONTAL_PASS=1;let w=new dt;w.setAttribute(`position`,new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new d(w,S),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let D=this.type;this.render=function(t,r,i){if(E.enabled===!1||E.autoUpdate===!1&&E.needsUpdate===!1||t.length===0)return;this.type===2&&(y(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let a=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let g=D!==this.type;g&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let a=0,u=t.length;a<u;a++){let u=t[a],d=u.shadow;if(d===void 0){y(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;l.copy(d.mapSize);let v=d.getFrameExtents();l.multiply(v),f.copy(d.mapSize),(l.x>b||l.y>b)&&(l.x>b&&(f.x=Math.floor(b/v.x),l.x=f.x*v.x,d.mapSize.x=f.x),l.y>b&&(f.y=Math.floor(b/v.y),l.y=f.y*v.y,d.mapSize.y=f.y));let x=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=x,d.map===null||g===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){y(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ne(l.x,l.y,{format:h,type:dn,minFilter:bt,magFilter:bt,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new N(l.x,l.y,ve),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=n,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_}else u.isPointLight?(d.map=new ir(l.x),d.map.depthTexture=new s(l.x,c)):(d.map=new ne(l.x,l.y),d.map.depthTexture=new N(l.x,l.y,c)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=n,this.type===1?(d.map.depthTexture.compareFunction=x?518:515,d.map.depthTexture.minFilter=bt,d.map.depthTexture.magFilter=bt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==l.x||d.map.height!==l.y)&&d.map.setSize(l.x,l.y);let S=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,i);let C=d.camera.layers.mask&0xfffffffe?d.camera.layers:i.layers;for(let t=0;t<S;t++){let n=d.getCamera(t);if(u.isPointLight){let e=d.camera,n=d.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),bc.setFromMatrixPosition(u.matrixWorld),e.position.copy(bc),xc.copy(e.position),xc.add(_c[t]),e.up.copy(vc[t]),e.lookAt(xc),e.updateMatrixWorld(),n.makeTranslation(-bc.x,-bc.y,-bc.z),yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(yc,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);p.set(f.x*n.x,f.y*n.y,f.x*n.z,f.y*n.w),m.viewport(p)}o=d.getFrustum(t),ee(r,i,n,u,C,this.type)}d.isPointLightShadow!==!0&&this.type===3&&O(d,i),d.needsUpdate=!1}D=this.type,E.needsUpdate=!1,e.setRenderTarget(a,u,d)};function O(t,n){let r=i.update(T);S.defines.VSM_SAMPLES!==t.blurSamples&&(S.defines.VSM_SAMPLES=t.blurSamples,C.defines.VSM_SAMPLES=t.blurSamples,S.needsUpdate=!0,C.needsUpdate=!0),t.mapPass===null?t.mapPass=new ne(l.x,l.y,{format:h,type:dn}):(t.mapPass.width!==t.map.width||t.mapPass.height!==t.map.height)&&t.mapPass.setSize(t.map.width,t.map.height),S.uniforms.shadow_pass.value=t.map.depthTexture,S.uniforms.resolution.value.set(t.map.width,t.map.height),S.uniforms.radius.value=t.radius,e.setRenderTarget(t.mapPass),e.clear(),e.renderBufferDirect(n,null,r,S,T,null),C.uniforms.shadow_pass.value=t.mapPass.texture,C.uniforms.resolution.value.set(t.map.width,t.map.height),C.uniforms.radius.value=t.radius,e.setRenderTarget(t.map),e.clear(),e.renderBufferDirect(n,null,r,C,T,null)}function k(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?g:m,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=v[e];r===void 0&&(r={},v[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,A)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?x[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function ee(t,n,r,a,s,c){if(t.visible===!1)return;if(t.layers.test(s)&&(t.isMesh||t.isLine||t.isPoints)&&(t.castShadow||t.receiveShadow&&c===3)&&(!t.frustumCulled||t.intersectsFrustum(o))){t.modelViewMatrix.multiplyMatrices(r.matrixWorldInverse,t.matrixWorld);let o=i.update(t),s=t.material;if(Array.isArray(s)){let i=o.groups;for(let l=0,u=i.length;l<u;l++){let u=i[l],d=s[u.materialIndex];if(d&&d.visible){let i=k(t,d,a,c);t.onBeforeShadow(e,t,n,r,o,i,u),e.renderBufferDirect(r,null,o,i,t,u),t.onAfterShadow(e,t,n,r,o,i,u)}}}else if(s.visible){let i=k(t,s,a,c);t.onBeforeShadow(e,t,n,r,o,i,null),e.renderBufferDirect(r,null,o,i,t,null),t.onAfterShadow(e,t,n,r,o,i,null)}}let l=t.children;for(let e=0,t=l.length;e<t;e++)ee(l[e],n,r,a,s,c)}function A(e){e.target.removeEventListener(`dispose`,A);for(let t in v){let n=v[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Cc(e,t){let n=new function(){let t=!1,n=new Tt,r=null,i=new Tt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ce[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),ee=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),ee=A>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Tt().fromArray(te),ie=new Tt().fromArray(ne);function P(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=P(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=P(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=P(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=P(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:de(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:de(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:de(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:de(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(ee&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){de(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){de(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){de(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){de(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){de(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){de(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){de(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){de(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){de(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){de(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function wc(e,t,n,r,i,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new u,f=new WeakMap,p=new Set,m,h=new WeakMap,g=new Set,v=new FinalizationRegistry(e=>g.delete(e)),b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return b?new OffscreenCanvas(e,t):j(`canvas`)}function C(e,t,n){let r=1,i=rt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=S(n,a));let o=t?S(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),y(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&y(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function E(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];y(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||y(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Tn:Cn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,y(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),v.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),v.unregister(t))}function ne(e){ie(e.target)}function re(e){P(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),te(e),ae(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&p.delete(e)}function P(e){e.removeEventListener(`dispose`,re),te(e),se(e)}function ae(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],s.memory.textures--}function se(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let le=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=s.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)y(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)y(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[x]:e.REPEAT,[it]:e.CLAMP_TO_EDGE,[ce]:e.MIRRORED_REPEAT},F={[_]:e.NEAREST,[M]:e.NEAREST_MIPMAP_NEAREST,[D]:e.NEAREST_MIPMAP_LINEAR,[bt]:e.LINEAR,[ot]:e.LINEAR_MIPMAP_NEAREST,[_t]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&k(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=_,s=s!==1003&&s!==1006&&a.mipmaps.length>0?M:_),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,F[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,F[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),N(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=ue(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ve(n.start,r.width,4),c=ve(t.start,r.width,4);n.start<=i+1&&a===c&&ve(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function be(t,s,c){let l=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=e.TEXTURE_3D);let u=_e(t,s),d=s.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=r.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=Cn.getPrimaries(Cn.workingColorSpace),r=s.colorSpace===``?null:Cn.getPrimaries(s.colorSpace),i=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let r=C(s.image,!1,i.maxTextureSize);r=nt(s,r);let m=o.convert(s.format,s.colorSpace),h=o.convert(s.type),g=O(s.internalFormat,m,h,s.normalized,s.colorSpace,s.isVideoTexture);ge(l,s);let _,v=s.mipmaps,b=s.isVideoTexture!==!0,x=f.__version===void 0||u===!0,S=d.dataReady,E=A(s,r);if(s.isDepthTexture)g=ee(s.format===St,s.type),x&&(b?n.texStorage2D(e.TEXTURE_2D,1,g,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,null));else if(s.isDataTexture){if(v.length>0){b&&x&&n.texStorage2D(e.TEXTURE_2D,E,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data);s.generateMipmaps=!1}else b?(x&&n.texStorage2D(e.TEXTURE_2D,E,g,r.width,r.height),S&&ye(s,r,m,h)):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,r.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){b&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,g,v[0].width,v[0].height,r.depth);for(let t=0,i=v.length;t<i;t++)if(_=v[t],s.format!==1023){if(m!==null){if(b){if(S){if(s.layerUpdates.size>0){let r=a(_.width,_.height,s.format,s.type);for(let i of s.layerUpdates){let a=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,m,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,_.data,0,0)}else y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else b?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,m,h,_.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{b&&x&&n.texStorage2D(e.TEXTURE_2D,E,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],s.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data):m===null?y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(s.isDataArrayTexture){if(b){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,g,r.width,r.height,r.depth),S){if(s.layerUpdates.size>0){let t=a(r.width,r.height,s.format,s.type);for(let i of s.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,m,h,a)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,r.width,r.height,r.depth,0,m,h,r.data)}else if(s.isData3DTexture)b?(x&&n.texStorage3D(e.TEXTURE_3D,E,g,r.width,r.height,r.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)):n.texImage3D(e.TEXTURE_3D,0,g,r.width,r.height,r.depth,0,m,h,r.data);else if(s.isFramebufferTexture){if(x){if(b)n.texStorage2D(e.TEXTURE_2D,E,g,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<E;r++)n.texImage2D(e.TEXTURE_2D,r,g,t,i,0,m,h,null),t>>=1,i>>=1}}}else if(s.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),p.add(s),i.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let o=Math.ceil(a.width),c=Math.ceil(a.height);if(o===0||c===0)return;(x||t.__width!==o||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=o,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:o,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(b&&x){let t=rt(v[0]);n.texStorage2D(e.TEXTURE_2D,E,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,_):n.texImage2D(e.TEXTURE_2D,t,g,m,h,_);s.generateMipmaps=!1}else if(b){if(x){let t=rt(r);n.texStorage2D(e.TEXTURE_2D,E,g,t.width,t.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,r)}else n.texImage2D(e.TEXTURE_2D,0,g,m,h,r);w(s)&&s.mipmapsAutoUpdate===!0&&T(l),f.__version=d.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function xe(t,a,s){if(a.image.length!==6)return;let c=_e(t,a),l=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Cn.getPrimaries(Cn.workingColorSpace),r=a.colorSpace===``?null:Cn.getPrimaries(a.colorSpace),d=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=a.isCompressedTexture||a.image[0].isCompressedTexture,p=a.image[0]&&a.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(a.image[e],!0,i.maxCubemapSize):m[e]=p?a.image[e].image:a.image[e],m[e]=nt(a,m[e]);let h=m[0],g=o.convert(a.format,a.colorSpace),_=o.convert(a.type),v=O(a.internalFormat,g,_,a.normalized,a.colorSpace),b=a.isVideoTexture!==!0,x=u.__version===void 0||c===!0,S=l.dataReady,E=A(a,h),D;if(ge(e.TEXTURE_CUBE_MAP,a),a.isDepthTexture){if(v=ee(a.format===St,a.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,E,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let i=D[r];a.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(D=a.mipmaps,b&&x){D.length>0&&E++;let t=rt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,E,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(a)&&a.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),u.__version=l.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function Se(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=O(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),tt(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,et(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;tt(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=O(a.internalFormat,s,l,a.normalized,a.colorSpace);tt(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):fe(i.depthTexture,0);let u=s.__webglTexture,d=et(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)tt(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)tt(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)we(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?we(i.__webglFramebuffer[0],t,0):we(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ee=[];function et(e){return Math.min(i.maxSamples,e.samples)}function tt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function nt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Cn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&y(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):de(`WebGLTextures: Unsupported texture color space:`,n)),t}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=le;return e>=i.maxTextures&&y(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=pe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Te(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),N(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&tt(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=O(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=et(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ge(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Se(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Se(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),ge(c,o),Se(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),w(o)&&T(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ge(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Se(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Se(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Te(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=E(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(tt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=tt,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?P(t):ie(t))}g.clear(),p.clear()}}function Tc(e,t){return{convert:function(n,r=``){let i,a=Cn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Ec=`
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

}`,tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ee(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,r=new t({vertexShader:Ec,fragmentShader:el,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new d(new b(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nl=class extends w{constructor(e,t){super();let r=this,i=null,a=1,o=null,s=`local-floor`,l=1,d=null,f=null,p=null,m=null,h=null,g=null,_=typeof XRWebGLBinding<`u`,v=new tl,b={},x=t.getContextAttributes(),S=null,C=null,w=[],T=[],E=new u,D=null,O=null,k=new _e;k.viewport=new Tt;let A=new _e;A.viewport=new Tt;let j=[k,A],M=new on,te=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new se,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new se,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new se,w[e]=t),t.getHandSpace()};function ie(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){i.removeEventListener(`select`,ie),i.removeEventListener(`selectstart`,ie),i.removeEventListener(`selectend`,ie),i.removeEventListener(`squeeze`,ie),i.removeEventListener(`squeezestart`,ie),i.removeEventListener(`squeezeend`,ie),i.removeEventListener(`end`,P),i.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}te=null,re=null,v.reset();for(let e in b)delete b[e];if(e.setRenderTarget(S),h=null,m=null,p=null,i=null,C=null,ue.stop(),r.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,r.isPresenting===!0&&y(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,r.isPresenting===!0&&y(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(i,t)),p},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(u){if((i=u)!==null){if(S=e.getRenderTarget(),i.addEventListener(`select`,ie),i.addEventListener(`selectstart`,ie),i.addEventListener(`selectend`,ie),i.addEventListener(`squeeze`,ie),i.addEventListener(`squeezestart`,ie),i.addEventListener(`squeezeend`,ie),i.addEventListener(`end`,P),i.addEventListener(`inputsourceschange`,ae),x.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let r=null,o=null,s=null;x.depth&&(s=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,r=x.stencil?St:n,o=x.stencil?Sn:c);let l={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:a};p=this.getBinding(),m=p.createProjectionLayer(l),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),C=new ne(m.textureWidth,m.textureHeight,{format:xt,type:wn,depthTexture:new N(m.textureWidth,m.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,r),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),C=new ne(h.framebufferWidth,h.framebufferHeight,{format:xt,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),d=null,o=await i.requestReferenceSpace(s),ue.setContext(i),ue.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),M.near=A.near=k.near=t,M.far=A.far=k.far=n,(te!==M.near||re!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),te=M.near,re=M.far),M.layers.mask=e.layers.mask|6,k.layers.mask=M.layers.mask&-5,A.layers.mask=M.layers.mask&-3;let r=e.parent,a=M.cameras;oe(M,r);for(let e=0;e<a.length;e++)oe(a[e],r);M.projectionMatrix.copy(k.projectionMatrix),M.projectionMatrixInverse.copy(k.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,M,r)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(m!==null||h!==null)return l},this.setFoveation=function(e){l=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)},this.getCameraTexture=function(e){return b[e]};let le=null,ue=new tr;ue.setAnimationLoop(function(t,n){if(f=n.getViewerPose(d||o),g=n,f!==null){let t=f.views;h!==null&&(e.setRenderTargetFramebuffer(C,h.framebuffer),e.setRenderTarget(C));let n=!1;t.length!==M.cameras.length&&(M.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(h!==null)a=h.getViewport(i);else{let t=p.getViewSubImage(m,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let o=j[r];o===void 0&&(o=new _e,o.layers.enable(r),o.viewport=new Tt,j[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),n===!0&&M.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&_){p=r.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,i.renderState)}if(a&&a.includes(`camera-access`)&&_){e.state.unbindTexture(),p=r.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=b[n];e||(e=new ee,b[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=T[e],r=w[e];t!==null&&r!==void 0&&r.update(t,n,d||o)}le&&le(t,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),g=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},rl=new m,il=new F;il.set(-1,0,0,0,1,0,0,0,1);function al(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(rl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(il),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,be(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function ol(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?y(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):y(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var sl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cl=null;function ll(){return cl===null&&(cl=new wt(sl,16,16,h,dn),cl.name=`DFG_LUT`,cl.minFilter=bt,cl.magFilter=bt,cl.wrapS=it,cl.wrapT=it,cl.generateMipmaps=!1,cl.needsUpdate=!0),cl}var ul=class{constructor(e={}){let{canvas:t=E(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=wn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=a;let _=h,v=new Set([st,T,ye]),b=new Set([wn,c,p,Sn,xn,me]),x=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,O=null,k=[],ee=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,M=!1,N=null,re=null,ie=null,ae=null;this._outputColorSpace=Ee;let oe=0,se=0,ce=null,le=-1,ue=null,fe=new Tt,pe=new Tt,F=null,ge=new z(0),_e=0,ve=t.width,be=t.height,xe=1,Ce=null,Te=null,et=new Tt(0,0,ve,be),tt=new Tt(0,0,ve,be),nt=!1,rt=new he,it=new Se,at=!1,ot=!1,ct=new m,lt=new P,ut=new Tt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function pt(){return ce===null?xe:1}let I=n;function mt(e,n){return t.getContext(e,n)}let ht,gt,L,vt,yt,bt,xt,St,Ct,wt,Et,en,tn,nn,R,rn,an,on,sn,cn,ln,un,fn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,hn,!1),t.addEventListener(`webglcontextrestored`,gn,!1),t.addEventListener(`webglcontextcreationerror`,_n,!1),I===null){let t=`webgl2`;if((I=mt(t,e))===null)throw mt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}pn()}catch(e){throw t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),de(`WebGLRenderer: `+e.message),e}function pn(){ht=new ui(I),ht.init(),ln=new Tc(I,ht),gt=new Sr(I,ht,e,ln),L=new Cc(I,ht),gt.reversedDepthBuffer&&f&&L.buffers.depth.setReversed(!0),re=I.createFramebuffer(),ie=I.createFramebuffer(),ae=I.createFramebuffer(),vt=new pi(I),yt=new rc,bt=new wc(I,ht,L,yt,gt,ln,vt),xt=new li(j),St=new nr(I),un=new br(I,St),Ct=new di(I,St,vt,un),wt=new hi(I,Ct,St,un,vt),on=new mi(I,gt,bt),R=new Cr(yt),Et=new nc(j,xt,ht,gt,un,R),en=new al(j,yt),tn=new sc,nn=new mc(ht),an=new yr(j,xt,L,wt,g,s),rn=new Sc(j,wt,gt),fn=new ol(I,vt,gt,L),sn=new xr(I,ht,vt),cn=new fi(I,ht,vt),vt.programs=Et.programs,j.capabilities=gt,j.extensions=ht,j.properties=yt,j.renderLists=tn,j.shadowMap=rn,j.state=L,j.info=vt}_!==1009&&(A=new _i(_,t.width,t.height,o,r,i));let mn=new nl(j,I);this.xr=mn,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ve,be,!1))},this.getSize=function(e){return e.set(ve,be)},this.setSize=function(e,n,r=!0){mn.isPresenting?y(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(_===1009)de(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){y(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),L.viewport(fe.copy(et).multiplyScalar(pt()).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),L.scissor(pe.copy(tt).multiplyScalar(pt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){L.setScissorTest(nt=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(an.getClearColor())},this.setClearColor=function(){an.setClearColor(...arguments)},this.getClearAlpha=function(){return an.getClearAlpha()},this.setClearAlpha=function(){an.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=v.has(t)}if(e){let e=ce.texture.type,t=b.has(e),n=an.getClearColor(),r=an.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,I.clearBufferuiv(I.COLOR,0,x)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,I.clearBufferiv(I.COLOR,0,C))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),A!==null&&A.dispose(),an.dispose(),tn.dispose(),nn.dispose(),bt.dispose(),yt.dispose(),xt.dispose(),wt.dispose(),Ct.dispose(),un.dispose(),fn.dispose(),Et.dispose(),mn.dispose(),mn.removeEventListener(`sessionstart`,B),mn.removeEventListener(`sessionend`,Tn),En.stop()};function hn(e){e.preventDefault(),S(`WebGLRenderer: Context Lost.`),M=!0}function gn(){S(`WebGLRenderer: Context Restored.`),M=!1;let e=vt.autoReset,t=rn.enabled,n=rn.autoUpdate,r=rn.needsUpdate,i=rn.type;pn(),vt.autoReset=e,rn.enabled=t,rn.autoUpdate=n,rn.needsUpdate=r,rn.type=i}function _n(e){de(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function vn(e){let t=e.target;t.removeEventListener(`dispose`,vn),function(e){(function(e){let t=yt.get(e).programs;t!==void 0&&(t.forEach(function(e){Et.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Et.releaseShaderCache(e)})(e),yt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=dt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=fr(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Ct.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;un.setup(i,r,s,n,c);let h,g=sn;if(c!==null&&(h=St.get(c),(g=cn).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*pt()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*pt()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ht.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?St.get(c).bytesPerElement:1,o=yt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function yn(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),at===!0&&R.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,cr(e,t,r),e.side=0,e.needsUpdate=!0,cr(e,t,r),e.side=2):cr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),O=nn.get(n),O.init(t),ee.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),N!==null&&N.updateLights(O.state.lightsArray),ot=this.localClippingEnabled,(at=R.init(this.clippingPlanes,ot))===!0&&R.setGlobalState(this.clippingPlanes,t),N!==null&&rn.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yn(o,n,t,e),r.add(o)}else yn(i,n,t,e),r.add(i)}}),O=ee.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=yt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ht.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bn=null;function B(){En.stop()}function Tn(){En.start()}let En=new tr;En.setAnimationLoop(function(e){bn&&bn(e)}),typeof self<`u`&&En.setContext(self),this.setAnimationLoop=function(e){bn=e,mn.setAnimationLoop(e),e===null?En.stop():En.start()},mn.addEventListener(`sessionstart`,B),mn.addEventListener(`sessionend`,Tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){de(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(M===!0)return;N!==null&&N.renderStart(e,t);let n=mn.enabled===!0&&mn.isPresenting===!0,r=A!==null&&(ce===null||n)&&A.begin(j,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),mn.enabled===!0&&mn.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(mn.cameraAutoUpdate===!0&&mn.updateCamera(t),t=mn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,ce),O=nn.get(e,ee.length),O.init(t),O.state.textureUnits=bt.getTextureUnits(),ee.push(O),ct.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?it.setFromArrayCamera(t):rt.setFromProjectionMatrix(ct,te,t.reversedDepth),ot=this.localClippingEnabled,at=R.init(this.clippingPlanes,ot),D=tn.get(e,k.length),D.init(),k.push(D),this.info.render.frame++,mn.enabled===!0&&mn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&er(e,t,-1/0,j.sortObjects)}er(e,t,0,j.sortObjects),D.finish(),N!==null&&N.updateLights(O.state.lightsArray),j.sortObjects===!0&&D.sort(Ce,Te),(ft=mn.enabled===!1||mn.isPresenting===!1||mn.hasDepthSensing()===!1)&&an.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),at===!0&&R.beginShadows();let i=O.state.shadowsArray;if(rn.render(i,e,t),at===!0&&R.endShadows(),(r&&A.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ir(n,r,e,i[t]);ft&&an.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];rr(D,e,n,n.viewport)}}else r.length>0&&ir(n,r,e,t),ft&&an.render(e),rr(D,e,t)}ce!==null&&se===0&&(bt.updateMultisampleRenderTarget(ce),bt.updateRenderTargetMipmap(ce)),r&&A.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),un.resetDefaultState(),le=-1,ue=null,ee.pop(),ee.length>0?(O=ee[ee.length-1],bt.setTextureUnits(O.state.textureUnits),at===!0&&R.setGlobalState(j.clippingPlanes,O.state.camera)):O=null,k.pop(),D=k.length>0?k[k.length-1]:null,N!==null&&N.renderEnd()};function er(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ut.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ct);let i=wt.update(e),a=e.material;a.visible&&D.push(e,i,a,n,ut.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=wt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ut.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ut.copy(e.boundingSphere.center)),ut.applyMatrix4(e.matrixWorld).applyMatrix4(ct)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,ut.z,s,t)}}else a.visible&&D.push(e,i,a,n,ut.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)er(i[e],t,n,r)}function rr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),at===!0&&R.setGlobalState(j.clippingPlanes,n),r&&L.viewport(fe.copy(r)),i.length>0&&ar(i,t,n),a.length>0&&ar(a,t,n),o.length>0&&ar(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function ir(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[r.id]===void 0){let e=ht.has(`EXT_color_buffer_half_float`)||ht.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[r.id]=new ne(1,1,{generateMipmaps:!0,type:e?dn:wn,minFilter:_t,samples:Math.max(4,gt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let a=O.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(ge),(_e=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),ft&&an.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),O.setupLightsView(r),at===!0&&R.setGlobalState(j.clippingPlanes,r),ar(e,n,r),bt.updateMultisampleRenderTarget(a),bt.updateRenderTargetMipmap(a),ht.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,or(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(bt.updateMultisampleRenderTarget(a),bt.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),j.toneMapping=u}function ar(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&or(o,t,n,s,l,c)}}function or(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function sr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function cr(e,t,n){t.isScene!==!0&&(t=dt);let r=yt.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=Et.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=Et.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=xt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,vn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return dr(e,s),d}else s.uniforms=Et.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,j),d=Et.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=R.uniform),dr(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=sr(O.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function lr(e,t,n,r,i){let a=yt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=cr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ur(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=es.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function dr(e,t){let n=yt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function fr(e,t,n,r,i){t.isScene!==!0&&(t=dt),bt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?j.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Cn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=xt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=yt.get(r),y=O.state.lights;if(at===!0&&(ot===!0||e!==ue)){let t=e===ue&&r.id===le;R.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==R.numPlanes||v.numIntersection!==R.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===sr(O.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?lr(r,t,i,s,h):cr(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,S,v));let C=!1,T=!1,E=!1,D=S.getUniforms(),k=v.uniforms;if(L.useProgram(S.program)&&(E=T=C=!0),r.id!==le&&(le=r.id,T=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(I,`projectionMatrix`,e.projectionMatrix),D.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(I,lt.setFromMatrixPosition(e.matrixWorld)),gt.logarithmicDepthBuffer&&D.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,E=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(I,`sunShadowMap`,y.state.sunShadowMap,bt),y.state.directionalShadowMap.length>0&&D.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,bt),y.state.spotShadowMap.length>0&&D.setValue(I,`spotShadowMap`,y.state.spotShadowMap,bt),y.state.pointShadowMap.length>0&&D.setValue(I,`pointShadowMap`,y.state.pointShadowMap,bt)),i.isSkinnedMesh){D.setOptional(I,i,`bindMatrix`),D.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(I,`boneTexture`,e.boneTexture,bt))}i.isBatchedMesh&&(D.setOptional(I,i,`batchingTexture`),D.setValue(I,`batchingTexture`,i._matricesTexture,bt),D.setOptional(I,i,`batchingIdTexture`),D.setValue(I,`batchingIdTexture`,i._indirectTexture,bt),D.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(I,`batchingColorTexture`,i._colorsTexture,bt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&on.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=ll()),T){if(D.setValue(I,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&pr(k,E),a&&r.fog===!0&&en.refreshFogUniforms(k,a),en.refreshMaterialUniforms(k,r,xe,be,O.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=w,t=0;for(let n of O.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}es.upload(I,ur(v),k,bt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(es.upload(I,ur(v),k,bt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(I,`center`,i.center),D.setValue(I,`modelViewMatrix`,i.modelViewMatrix),D.setValue(I,`normalMatrix`,i.normalMatrix),D.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];fn.update(n,S),fn.bind(n,S)}}return S}function pr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=yt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),yt.get(e.texture).__webglTexture=t,yt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=yt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=yt.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),F=e.scissorTest,L.viewport(fe),L.scissor(pe),L.setScissorTest(F),le=-1;return}if(o.__webglFramebuffer===void 0)bt.setupRenderTarget(e);else if(o.__hasExternalTextures)bt.rebindTextures(e,yt.get(e.texture).__webglTexture,yt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&yt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);bt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=yt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&bt.useMultisampledRTT(e)===!1?yt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),F=e.scissorTest}else fe.copy(et).multiplyScalar(xe).round(),pe.copy(tt).multiplyScalar(xe).round(),F=nt;if(n!==0&&(r=re),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(fe),L.scissor(pe),L.setScissorTest(F),i){let r=yt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=yt.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=yt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function mr(e){let t=yt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=gt.textureFormatReadable(e.format),t.__typeReadable=gt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){de(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=yt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=mr(o);if(u.__formatReadable===!1){de(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){de(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,ln.convert(c),ln.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=yt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=mr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,ln.convert(u),ln.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await we(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;bt.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ln.convert(t.format),_=ln.convert(t.type),v;t.isData3DTexture?(bt.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(bt.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(bt.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=yt.get(e),r=yt.get(t),h=yt.get(n.__renderTarget),g=yt.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||yt.has(e)){let n=yt.get(e),r=yt.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ie),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){yt.get(e).__webglFramebuffer===void 0&&bt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?bt.setTextureCube(e,0):e.isData3DTexture?bt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?bt.setTexture2DArray(e,0):bt.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,L.reset(),un.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return te}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}},H=`#f6efe0`,dl=`#eab65a`,fl=`#c4552f`,pl=`#efe6d3`,U=`#9a6236`,W=`#623d24`,ml=`#5f8f3c`,hl=`#7fae4c`,gl=`#c3b9a6`,_l=`#2f7f7c`,vl=`#26384f`,yl=`#c23a2c`,bl=`#d8487f`,G=`#dca83f`,K=`#2b2f36`,q=`#f7f1e2`,J=`#aab2b7`,xl=`#b5623d`,Sl=`#7fa353`,Cl={bevel:.035,colours:{[U]:`wood`,[W]:`wood`,[H]:`plaster`,[dl]:`plaster`,[pl]:`plaster`,[fl]:`tiles`,[gl]:`stone`,[ml]:`leaf`,[hl]:`leaf`,[J]:`metal`,[xl]:`stone`,[Sl]:`grass`}},wl=(e,t,n,r,i,a=xl)=>e.of(`stone`).turned([[0,0],[.2,0],[.23,.05],[.31,.42],[.36,.42],[.37,.52],[.32,.53],[.3,.46]].map(([e,t])=>[e*i,t*i]),t,n,r,a).cylinder(.3*i,.3*i,.02*i,t,n+.46*i,r,`#4a3524`,16).turned([[0,0],[.33,0],[.38,.05]].map(([e,t])=>[e*i,t*i]),t,n-.005,r,a).of(),Tl=(e,t,n,r,i=1,a)=>{wl(e,t,n,r,i),e.of(`leaf`).rod([t,n+.45*i,r],[t+.03,n+.75*i,r],.04*i,W).bush(.45*i,t,n+.92*i,r,ml,190,a).bush(.28*i,t+.24*i,n+1.2*i,r+.08,hl,100,a).of()},El=(e,t,n,r,i=1,a=16)=>{wl(e,t,n,r,i,`#e9e2d2`),eu(e,t,n+.45*i,r,i,a)},eu=(e,t,n,r,i=1,a=16)=>e.of(`leaf`).fronds(a,1.7*i,.2*i,t,n,r,ml).fronds(Math.round(a/2),1.2*i,.17*i,t,n,r,hl,1.25).of(),tu=(e,t,n,r,i=_l,a=0)=>e.at(t,n,r,a,e=>{for(let t of[-1,1])e.rod([t*.33,0,.32],[t*.31,.66,.3],.032,U,.045).rod([t*.33,0,-.38],[t*.31,.66,-.31],.032,U,.042).rod([t*.31,.62,-.31],[t*.29,1.5,-.46],.042,U,.03),e.rod([t*.32,.26,.3],[t*.32,.26,-.34],.02,U);e.box(.76,.07,.74,0,.64,0,U).tilted(.62,.17,.05,0,1.4,-.445,-.16,U).tilted(.58,.1,.035,0,1.13,-.4,-.16,U).tilted(.58,.1,.035,0,.93,-.365,-.16,U),e.of(`fabric`).pillow(.68,.13,.64,0,.76,.02,i).of()}),nu=[`#a63a30`,`#2f6f6d`,`#c9973a`,`#2f4258`,`#c27a55`,`#e6dcc5`,`#5f7f45`,`#6d5380`,`#3f5f86`,`#8a4a3a`];function ru(e,t,n,r,i,a=.56){let o=t;for(;o<n-.12;){let t=.07+e.random()*.075,n=a*(.66+e.random()*.34),s=.3+e.random()*.09,c=nu[Math.floor(e.random()*nu.length)],l=i+.19;e.of(`fabric`).box(t,n,s,o+t/2,r,l-s/2,c).of(`paint`).box(t*.72,n-.035,s-.02,o+t/2,r+.025,l-s/2-.018,q);let u=e.random()>.5?`#e3c272`:q;e.box(t*.7,.025,.006,o+t/2,r+n*.78,l+.002,u).box(t*.7,.012,.006,o+t/2,r+n*.16,l+.002,u).of(),o+=t+.006}}function iu(e,t,n,r){e.box(t,n,.04,0,0,-.28,W);for(let r of[-1,1])e.box(.07,n,.58,r*(t-.07)/2,0,0,U);let i=(n-.13)/(r-1);for(let n=0;n<r;n++)e.box(t-.14,.055,.55,0,.07+n*i,0,U);return e.box(t-.14,.07,.03,0,0,.2,W).box(t+.08,.05,.64,0,n,0,U),e=>.125+e*i}var au=(e,t,n,r,i,a,o=W,s=.09)=>e.of(`wood`).box(t,s,.08,r,i,a,o).box(t,s,.08,r,i+n-s,a,o).box(s,n-s*1.6,.08,r-t/2+s/2,i+s*.8,a,o).box(s,n-s*1.6,.08,r+t/2-s/2,i+s*.8,a,o).of(`paint`).box(t-s,n-s,.03,r,i+s/2,a-.01,q).of(),ou=(e,t,n,r,i=q,a=i,o=1)=>{e.of(`gloss`),a&&e.turned([[0,0],[.08,0],[.17,.025],[.18,.035],[.1,.015]],t,n,r,a);let s=a?.02:0;e.turned([[.05,0],[.065,.01],[.1,.07],[.11,.15],[.1,.15],[.09,.075],[0,.03]],t,n+s,r,i).tube([[t+o*.1,n+s+.125,r],[t+o*.17,n+s+.115,r],[t+o*.165,n+s+.055,r],[t+o*.085,n+s+.045,r]],.013,i).cylinder(.097,.097,.004,t,n+s+.125,r,`#7d4320`,16).of()},su=(e,t,n,r,i=.27)=>{e.of(`paint`).globe(i,t,n,r,`#f2efe6`);let a=(1+Math.sqrt(5))/2,o=Math.hypot(1,a);for(let s of[-1,1])for(let c of[-a,a])for(let[a,l,u]of[[0,s,c],[s,c,0],[c,0,s]])e.globe(i*.34,t+a/o*i*.71,n+l/o*i*.71,r+u/o*i*.71,K);e.of()},cu=new P;function lu(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;cu.copy(t),cu[r]=0,cu.normalize();let l=.5*o/(o+s),u=1-cu.angleTo(e)/c;return Math.sign(cu[n])===1?u*l:s/(o+s)+l+l*(1-u)}var uu=class e extends en{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new P,c=new P,l=new P(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new P,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=lu(m,c,`z`,`y`,i,n),f[a+1]=1-lu(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-lu(m,c,`z`,`y`,i,n),f[a+1]=1-lu(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-lu(m,c,`x`,`z`,i,e),f[a+1]=lu(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-lu(m,c,`x`,`z`,i,e),f[a+1]=1-lu(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-lu(m,c,`x`,`y`,i,e),f[a+1]=1-lu(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=lu(m,c,`x`,`y`,i,e),f[a+1]=1-lu(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},du=rr.lights_fragment_begin.replace(`getPointLightInfo( pointLight, geometryPosition, directLight );`,`$& directLight.color *= smoothstep( 0.0, 0.08, dot( directLight.direction, nonPerturbedNormal ) );`),fu=[`paint`,`wood`,`fabric`,`plaster`,`tiles`,`stone`,`grass`,`leaf`,`gloss`,`metal`],pu=`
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
`;function hu(e,t){return e.onBeforeCompile=e=>{e.uniforms.uInRoom={value:t??new m},e.uniforms.uCorners={value:+!!t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`)},e.customProgramCacheKey=()=>`finished`,e}function gu(e){let t=e.index?e.toNonIndexed():e,n=t.clone();for(let e of Object.keys(n.attributes)){let t=n.attributes[e],r=e===`normal`?-1:1;for(let e=0;e<t.count;e+=3){let[n,r]=[e+1,e+2],[i,a,o]=[t.getX(n),t.getY(n),t.getZ(n)];t.setXYZ(n,t.getX(r),t.getY(r),t.getZ(r)),t.setXYZ(r,i,a,o)}if(r<0)for(let e=0;e<t.count;e++)t.setXYZ(e,-t.getX(e),-t.getY(e),-t.getZ(e))}return mn([t,n])}var _u=matchMedia(`(pointer: coarse)`).matches||Math.min(innerWidth,innerHeight)<600;function vu(e){if(e.index)return e;let t=Object.values(e.attributes),n=t[0].count,r=t.reduce((e,t)=>e+t.itemSize,0),i=new Int32Array(n*r),a=0;for(let e of t){let{array:t,itemSize:o}=e;for(let e=0;e<n;e++)for(let n=0;n<o;n++)i[e*r+a+n]=Math.round(t[e*o+n]*4096);a+=o}let o=2**Math.ceil(Math.log2(n*2)),s=new Int32Array(o).fill(-1),c=new Uint32Array(n),l=new Uint32Array(n),u=0;for(let e=0;e<n;e++){let t=0;for(let n=0;n<r;n++)t=Math.imul(t^i[e*r+n],0x9e3779b1)+(t>>>13);let n=(t^t>>>15)&o-1;for(;;){let t=s[n];if(t<0){s[n]=u,l[u]=e,c[e]=u++;break}let a=l[t]*r,d=!0;for(let t=0;d&&t<r;t++)d=i[a+t]===i[e*r+t];if(d){c[e]=t;break}n=n+1&o-1}}let d=new dt;for(let[t,n]of Object.entries(e.attributes)){let e=new Float32Array(u*n.itemSize);for(let t=0;t<u;t++)for(let r=0;r<n.itemSize;r++)e[t*n.itemSize+r]=n.array[l[t]*n.itemSize+r];d.setAttribute(t,new hn(e,n.itemSize))}return d.setIndex(new hn(u<65536?new Uint16Array(c):c,1))}var yu=.62,bu=[],xu=new ct,Su=_u?34:62;function Cu(e){for(let t of bu){if(!t.mesh.parent?.parent)continue;t.mesh.geometry.boundingSphere||t.mesh.geometry.computeBoundingSphere(),xu.copy(t.mesh.geometry.boundingSphere).applyMatrix4(t.mesh.matrixWorld);let n=xu.center.distanceTo(e)-xu.radius,r=t.mesh.geometry.drawRange.count===t.large,i=n>Su+(r?-4:4);i!==r&&t.mesh.geometry.setDrawRange(0,i?t.large:1/0)}}function wu(e){let t=new Set;e.traverse(e=>t.add(e));for(let e=bu.length-1;e>=0;e--)t.has(bu[e].mesh)&&bu.splice(e,1)}var Tu=class{finish;body=[];glass=[];height=0;roofing=.62;frame=new m;made=null;dice=7;constructor(e){this.finish=e}random(){return this.dice=this.dice*16807%0x7fffffff,this.dice/0x7fffffff}of(e=null){return this.made=e,this}at(e,t,n,r,i){let a=this.frame.clone();return this.frame.multiply(new m().makeRotationY(B.degToRad(r)).setPosition(e,t,n)),i(this),this.frame.copy(a),this}add(e,t,n,r,i,a=!1){let o=e.index?e.toNonIndexed():e;o.deleteAttribute(`uv`),o.translate(t,n,r),this.finish&&!a&&this.describe(o,i),o.applyMatrix4(this.frame);let s=o.attributes.position.count;return o.attributes.color||this.paint(o,s,i),(a?this.glass:this.body).push(o),o.computeBoundingBox(),this.height=Math.max(this.height,o.boundingBox.max.y),this}describe(e,t){e.computeBoundingBox();let n=e.boundingBox.getSize(new P),r=n.x>=n.y&&n.x>=n.z?0:n.y>=n.z?1:2,i=fu.indexOf(this.made??this.finish.colours[t]??`paint`),a=Math.floor(this.random()*90),o=e.attributes.position.count,s=new Float32Array(o*3);for(let e=0;e<o;e++)s.set([i,r,a],e*3);e.setAttribute(`surface`,new hn(s,3))}paint(e,t,n){let{r,g:i,b:a}=typeof n==`number`?new z().setRGB(n,n,n,yn):new z(n),o=new Float32Array(t*3);for(let e=0;e<t;e++)o.set([r,i,a],e*3);e.setAttribute(`color`,new hn(o,3))}block(e,t,n){let r=Math.min(e,t,n),i=Math.min(this.finish?.bevel??0,r*.3);return i<.012||_u&&r<1||r<(this.finish?.plain??0)||Math.max(e,t,n)>4.3&&r<.2?new en(e,t,n):new uu(e,t,n,1,i)}mesh(e,t,n,r,i,a=!1){return this.add(e,t,n,r,i,a)}loft(e,t,n=!0,r=!0,a=!1){let o=e[0].length,s=[],c=(e,t,n)=>{s.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2])};for(let t=0;t<e.length-1;t++){let n=e[t],r=e[t+1];for(let e=0;e<o;e++){let t=(e+1)%o;c(n[e],r[e],r[t]),c(n[e],r[t],n[t])}}let l=(e,t)=>{let n=[e.reduce((e,t)=>e+t[0],0)/o,e.reduce((e,t)=>e+t[1],0)/o,e.reduce((e,t)=>e+t[2],0)/o];for(let r=0;r<o;r++){let i=(r+1)%o;t?c(n,e[i],e[r]):c(n,e[r],e[i])}};n&&l(e[0],!0),r&&l(e[e.length-1],!1);let u=new dt;u.setAttribute(`position`,new i(s,3));let d=an(u,1e-4);return d.computeVertexNormals(),u.dispose(),this.add(d,0,0,0,t,a)}scaled(e,t){let n=this.frame.clone();return this.frame.scale(new P(e,e,e)),t(this),this.frame.copy(n),this}box(e,t,n,r=0,i=0,a=0,o=.8){return this.add(this.block(e,t,n),r,i+t/2,a,o)}tilted(e,t,n,r,i,a,o,s){return this.add(this.block(e,t,n).rotateX(o),r,i,a,s)}cylinder(e,t,n,r=0,i=0,a=0,o=.8,s=24){return this.add(new f(e,t,n,s),r,i+n/2,a,o)}dome(e,t=0,n=0,r=0,i=.8){return this.add(new sn(e,24,10,0,Math.PI*2,0,Math.PI/2),t,n,r,i)}ball(e,t=0,n=0,r=0,i=.8){return this.add(new sn(e,14,10),t,n,r,i)}globe(e,t,n,r,i){return this.add(new sn(e,24,18),t,n,r,i)}roof(e,t,n,r=0,i=0,a=0,o=this.roofing){let s=new f(1,1,1,3,1);s.rotateZ(Math.PI/2).rotateX(-Math.PI/2),s.computeBoundingBox();let c=s.boundingBox.getSize(new P);s.translate(0,-s.boundingBox.min.y,0).scale(e/c.x,t/c.y,n/c.z);let l=s.toNonIndexed();return l.computeVertexNormals(),this.add(l,r,i,a,o)}soft(e,t,n,r,i,a,o,s=.45){return this.add(new uu(e,t,n,3,Math.min(e,t,n)*s),r,i+t/2,a,o)}pillow(e,t,n,r,i,a,o,s=0,c=.5){let l=new sn(1,20,14);l.deleteAttribute(`uv`),l.deleteAttribute(`normal`);let u=l.attributes.position,d=(e,t)=>Math.sign(e)*Math.abs(e)**t,f=t<=n&&t<=e?1:n<=e?2:0;for(let r=0;r<u.count;r++){let i=[u.getX(r),u.getY(r),u.getZ(r)].map((e,t)=>d(e,t===f?.9:c));u.setXYZ(r,i[0]*e/2,i[1]*t/2,i[2]*n/2)}let p=an(l,1e-4);return p.computeVertexNormals(),this.add(p.rotateX(s),r,i,a,o)}turned(e,t,n,r,i,a=22){return this.add(new cn(e.map(([e,t])=>new u(e,t)),a),t,n,r,i)}rod(e,t,n,r,i=n,a=10){let[o,s]=[new P(...e),new P(...t)],c=new f(i,n,o.distanceTo(s),a);c.applyQuaternion(new rt().setFromUnitVectors(new P(0,1,0),s.clone().sub(o).normalize()));let l=o.add(s).multiplyScalar(.5);return this.add(c,l.x,l.y,l.z,r)}tube(e,t,n,r=e.length*5){return this.add(new yt(new vt(e.map(e=>new P(...e))),r,t,7),0,0,0,n)}hanging(e,t,n,r,i,a,o=4,s=.05){let c=new b(e,t,Math.max(10,o*8),8),l=c.attributes.position;for(let n=0;n<l.count;n++){let[r,i]=[l.getX(n)/e+.5,.5-l.getY(n)/t];l.setXYZ(n,l.getX(n)*(1-.06*Math.sin(i*Math.PI)),l.getY(n)+.015*Math.sin(r*9)*i,Math.sin(r*o*Math.PI*2+i*.7)*s*(.55+.45*i)+Math.sin(r*5+i*4)*s*.4*i)}return c.computeVertexNormals(),this.add(gu(c),n,r-t/2,i,a)}draped(e,t,n,r,i,a,o,s=.03,c=!0){let[l,u]=[30,30],d=t+n*(c?2:1),f=new b(1,1,l,u).rotateX(-Math.PI/2),p=f.attributes.position;for(let r=0;r<p.count;r++){let i=p.getX(r)*(e+n*2),a=p.getZ(r)*d+(c?0:n/2),o=[Math.max(0,Math.abs(i)-e/2),Math.max(0,a>0?a-t/2:c?-a-t/2:0)],l=Math.max(...o),u=Math.sin(i*2.1+a*1.3)*.5+Math.sin(i*4.7-a*3.1+1)*.3+Math.sin(a*6.3+i*1.7)*.2,f=l>0?.03+Math.min(1,l*3)*.035*(1+Math.sin((o[0]>o[1]?a:i)*9)):0;p.setXYZ(r,B.clamp(i,-e/2,e/2)+(o[0]?Math.sign(i)*f:0),.015+(l?-l:s*(.6+u)),B.clamp(a,-t/2,t/2)+(o[1]?Math.sign(a)*f:0))}return f.computeVertexNormals(),this.add(gu(f),r,i,a,o)}sling(e,t,n,r){let i=new vt(e.map(([e,t])=>new P(0,t,e))),a=new b(1,1,1,24),o=a.attributes.position;for(let e=0;e<o.count;e++){let n=i.getPoint(.5-o.getY(e));o.setXYZ(e,o.getX(e)*t,n.y,n.z)}return a.computeVertexNormals(),this.add(gu(a),n,0,0,r)}board(e,t,n,r){let i=new ue(new I(e.map(([e,t])=>new u(e,t))),{depth:t,bevelEnabled:!1});return this.add(i.rotateY(-Math.PI/2),n+t/2,0,0,r)}bush(e,t,n,r,a,o=110,s,c=1,l=2){let u=this.made;this.made=`leaf`;let d=typeof a==`number`?new z().setRGB(a,a,a,yn):new z(a),f=s?new z(s):d,p=new et(e*.78,l),m=p.attributes.position,h=new P;for(let n=0;n<m.count;n++)h.fromBufferAttribute(m,n),h.multiplyScalar(1+.16*Math.sin(h.x/e*5+t*3)*Math.cos(h.z/e*4+r)+.08*Math.sin(h.y/e*7)),m.setXYZ(n,h.x,h.y*c,h.z);p.computeVertexNormals(),this.add(p,t,n,r,`#${d.clone().multiplyScalar(.62).getHexString()}`);let g=[],_=[],v=[],[y,b,x,S]=[new P,new P,new P,new z];for(let t=0;t<o;t++){let n=1-2*(t+.5)/o,r=t*2.39996+this.random()*.5,i=Math.sqrt(1-n*n);y.set(Math.cos(r)*i,n,Math.sin(r)*i);let a=!!s&&this.random()<.55,l=e*(a?2:3)*Math.max(.055,Math.min(.12,1/Math.sqrt(o)))*(.7+this.random()*.6);x.set(this.random()-.5,this.random()*.7-.45,this.random()-.5).multiplyScalar(1.5).add(y).normalize(),b.crossVectors(x,y).normalize().multiplyScalar(l*(a?.55:.34)),b.lengthSq()<1e-8&&b.set(l*.3,0,0);let u=y.clone().multiplyScalar(e*(.72+this.random()*.2)),p=u.clone().addScaledVector(x,l*1.5),m=u.clone().addScaledVector(x,l*.65).addScaledVector(y,l*.12),[h,C]=[m.clone().add(b),m.clone().sub(b)];S.copy(a?f:d).multiplyScalar(.78+this.random()*.5);for(let e of[u,h,p,u,p,C,u,p,h,u,C,p])g.push(e.x,e.y*c,e.z),_.push(y.x,y.y*.8+.25,y.z),v.push(S.r,S.g,S.b)}let C=new dt;return C.setAttribute(`position`,new i(g,3)),C.setAttribute(`normal`,new i(_,3)),C.setAttribute(`color`,new i(v,3)),this.add(C,t,n,r,a),this.made=u,this}fronds(e,t,n,r,i,a,o,s=1){for(let c=0;c<e;c++){let e=c*2.39996,l=.35+.65*(c*.618%1),u=t*(.75+this.random()*.35),d=new b(1,1,2,7),f=d.attributes.position;for(let e=0;e<f.count;e++){let t=f.getY(e)+.5,r=Math.sin(Math.min(1,t*.92+.08)*Math.PI)**.7*n,i=Math.abs(f.getX(e))*r*.5;f.setXYZ(e,f.getX(e)*r,u*s*(t*1.15-t*t*l*.95)+i,u*l*t*.95)}d.computeVertexNormals(),this.add(gu(d).rotateY(e),r,i,a,o)}return this}footprints(){return this.body.map(e=>e.boundingBox).filter(e=>e.min.y<.32&&e.max.y-e.min.y>.12&&e.max.x-e.min.x<6&&e.max.z-e.min.z<6)}leaf(e,t,n=.66){let r=new en(.42,.07,1.7).translate(0,0,.8).rotateX(.42).rotateY(e);return this.add(r,0,t,0,n)}window(e,t,n,r,i,a=`front`){let o=a===`front`?new en(e,t,.12):new en(.12,t,e);return this.add(o,n,r+t/2,i,1,!0)}windows(e,t,n,r,i=1,a=0,o=2.2){for(let s=0;s<t;s++)for(let t=0;t<e;t++){let c=n/e;this.window(c*.55,1.1,a-n/2+c*(t+.5),i+s*o,r)}return this}build(e,t){let n=new O,r=new P,i=new Set(this.body.filter(e=>e.boundingBox.getSize(r).length()<yu));this.body=[...this.body.filter(e=>!i.has(e)),...i];let a=this.body.reduce((e,t)=>e+(i.has(t)?0:t.attributes.position.count),0);for(let[r,o]of[[this.body,e],[this.glass,t]]){if(!r.length)continue;let t=new d(vu(mn(r)),o);t.castShadow=o===e,t.receiveShadow=!0,r===this.body&&i.size>20&&bu.push({mesh:t,large:a}),n.add(t),r.forEach(e=>e.dispose())}return n}},Eu=`#f2e6cf`,ed=`#cbb592`,td=`#b29870`,nd=`#7d4634`,rd=`#525d68`,id=`#3d4650`,ad=`#b85233`,Y=`#363c44`,od=`#8d969b`,sd=`#d9a441`,cd=`#33373e`,ld=`#4b5058`,ud=`#9d988e`,dd=`#787774`,X=`#f5f2ea`,fd=`#246f78`,pd=`#a83338`,md=`#dc5a2c`,hd=`#c43a2e`,gd=`#e6b238`,_d=`#23262b`,vd=`#233342`,yd=`#1c2d49`,bd=`#2da85c`,xd=`#aeb4b6`,Sd={bevel:.03,plain:.24,colours:{[Eu]:`plaster`,"#efe5d2":`plaster`,[H]:`plaster`,[q]:`paint`,[X]:`paint`,[ed]:`stone`,[td]:`stone`,[nd]:`plaster`,[U]:`wood`,[W]:`wood`,[rd]:`paint`,[id]:`metal`,[ad]:`tiles`,[Y]:`metal`,[J]:`metal`,[od]:`metal`,[sd]:`metal`,[cd]:`stone`,[ld]:`stone`,[ud]:`stone`,[dd]:`stone`,[_d]:`stone`,[fd]:`paint`,[pd]:`paint`,[md]:`paint`,[hd]:`paint`,[gd]:`paint`,[G]:`paint`,[K]:`paint`,[vd]:`gloss`,[yd]:`gloss`,[ml]:`leaf`,[hl]:`leaf`,[bl]:`leaf`,[bd]:`gloss`}};function Cd(e,t,n,r,i,a,o=28){let s=new cn(t.map(([e,t])=>new u(Math.max(.001,e),t)),o);s.rotateZ(-Math.PI/2),s.computeVertexNormals(),e.mesh(s,n,r,i,a)}function wd(e,t){let n=e.length-1,r=Math.min(Math.max(e.findIndex(e=>e[1]>=t)-1,t>=e[n][1]?n-1:0),n-1),i=(t,n)=>n===0?e[t][0]:e[t][n+1]??[0,0,1,2][n],a=(t,r)=>t<0||t>=n?0:(i(t+1,r)-i(t,r))/(e[t+1][1]-e[t][1]),o=(e,t)=>{if(e===0)return a(0,t);if(e===n)return a(n-1,t);let[r,i]=[a(e-1,t),a(e,t)];return r*i<=0?0:2*r*i/(r+i)},[s,c]=[e[r][1],e[r+1][1]],l=c-s,u=B.clamp((t-s)/l,0,1),[d,f,p,m]=[0,1,2,3].map(e=>(1+2*u)*(1-u)**2*i(r,e)+u*(1-u)**2*l*o(r,e)+u*u*(3-2*u)*i(r+1,e)+u*u*(u-1)*l*o(r+1,e));return(e,n=0)=>{let[r,i]=[Math.cos(e),Math.sin(e)],a=e=>Math.sign(e)*Math.abs(e)**(2/m);return[t,f+(d*p+n)*a(r),(d+n)*a(i)]}}function Td(e,t,n,r,i,a,o=32,[s,c]=[t[0][1],t[t.length-1][1]],l=0){let u=[s];for(let e=1;e<t.length;e++){let[n,r]=[t[e-1],t[e]],i=[0,2,3,4].every(e=>Math.abs((n[e]??0)-(r[e]??0))<1e-6)?1:_u?2:4;for(let e=1;e<=i;e++)u.push(n[1]+(r[1]-n[1])*e/i)}let d=[...new Set([...u.filter(e=>e>s+.001&&e<c-.001),s,c])].sort((e,t)=>e-t);e.at(n,r,i,0,e=>e.loft(d.map(e=>Array.from({length:o},(n,r)=>wd(t,e)((-r+.5)/o*Math.PI*2,l))),a))}function Ed(e,t,n,r,[a,o],[s,c],l,u=0,d=.012,f=!1){let p=Math.ceil((o-a)/.3-.01),m=Math.ceil((c-s)/14),h=(e,i)=>{let[l,f,h]=wd(t,a+(o-a)*e/p+u*i/m)(B.degToRad(s+(c-s)*i/m),d);return[l,n+f,r*h]},g=[];for(let e=0;e<p;e++)for(let t=0;t<m;t++){let[n,i,a,o]=[h(e,t),h(e+1,t),h(e+1,t+1),h(e,t+1)];g.push(...(r>0?[n,a,i,n,o,a]:[n,i,a,n,a,o]).flat())}let _=new dt;_.setAttribute(`position`,new i(g,3)),_.computeVertexNormals(),e.mesh(_,0,0,0,l,f)}function ef(e,t,n,r){for(let i of r)for(let r of[-1,1])Ed(e,t,n,r,[i-.007,i+.007],[0,180],xd,0,.006)}function tf(e,t,n){let r=t.map(e=>e.reduce((e,t)=>t[0]<e[0]?t:e)),i=t.map(e=>Math.max(...e.map(e=>e[1]))-Math.min(...e.map(e=>e[1])));for(let a=0;a<t.length-1;a++){let[t,o]=[r[a],r[a+1]].map(([e,t,n],r)=>[e+i[a+r]*.2,t,n]);e.rod(t,o,i[a]*.21,n,i[a+1]*.21,8)}}function nf(e,t,n){let r=t.map(e=>new P(...e.reduce((e,t)=>t[0]>e[0]?t:e)));for(let t of n){let n=Math.min(r.length-2,Math.floor(t*(r.length-1))),{x:i,y:a,z:o}=r[n].clone().lerp(r[n+1],t*(r.length-1)-n);e.rod([i-.02,a,o],[i+.15,a-.012,o],.006,Y,.004,4)}}function rf(e,t,[n,r],i,a,o,s=1){let c=e=>{let a=n+(r-n)*e,o=i*(.55+1.1*e-1.25*e**3)*.5,c=(1.05-.75*e)*s;return[[-1,0],[0,.16],[1,0],[0,-.16]].map(([e,n])=>{let[r,i]=[e*o*Math.sin(c)+n*o*Math.cos(c),e*o*Math.cos(c)-n*o*Math.sin(c)];return[r,a*Math.cos(t)-i*Math.sin(t),a*Math.sin(t)+i*Math.cos(t)]})};cf(e,[0,.3,.6,.86].map(c),a),cf(e,[c(.86),c(1)],o??a)}function af(e,t,n,r,i,a,[o,s]){for(let c of i)Ed(e,t,n,r,[c-a/2-.018,c+a/2+.018],[o-1.6,s+1.6],J,0,.016),Ed(e,t,n,r,[c-a/2,c+a/2],[o,s],1,0,.022,!0)}function of(e,t,n,r,i,a,[o,s]){let c=s-o;Ed(e,t,n,r,[i-a/2-.022,i+a/2+.022],[o-1.6,s+1.6],Y,0,.018),Ed(e,t,n,r,[i-a/2,i+a/2],[o,s],X,0,.026),Ed(e,t,n,r,[i-a*.22,i+a*.22],[o+c*.2,o+c*.42],1,0,.032,!0),Ed(e,t,n,r,[i+a*.16,i+a*.36],[o+c*.55,o+c*.6],Y,0,.032)}function sf(e,t,n,r){let a=t.map(e=>(n===1?[...e].reverse():e).slice(6).concat([n===1?e[e.length-1]:e[0]]).map(e=>new P(...e))),o=[1,.78,.54,.32,.15,.05,0],s=(e,t)=>{let n=Math.min(a.length-2,Math.floor(e*(a.length-1))),r=e*(a.length-1)-n,i=Math.max(0,o.findIndex((e,n)=>n<6&&t<=e&&t>=o[n+1])),s=(o[i]-t)/(o[i]-o[i+1]),c=e=>e[i].clone().lerp(e[i+1],s);return c(a[n]).lerp(c(a[n+1]),r).add(new P(0,.012,0))},c=[],l=(e,t,n)=>{let[r,i,a,o]=[e.clone().sub(n),e.clone().add(n),t.clone().add(n),t.clone().sub(n)],s=i.clone().sub(r).cross(a.clone().sub(r)).y>0;for(let e of s?[r,i,a,r,a,o]:[r,a,i,r,o,a])c.push(e.x,e.y,e.z)},u=(t.length-1)*2;for(let e of[.16,.74])for(let t=0;t<u;t++)l(s((t+.02)/u,e),s((t+1)/u-.001,e),new P(.011,0,0));for(let e of r)l(s(e,.74),s(e,.985),new P(0,0,.011));let d=new dt;d.setAttribute(`position`,new i(c,3)),d.computeVertexNormals(),e.mesh(d,0,0,0,`#8f989e`)}function cf(e,t,n,r=!0,a=!0){let o=t[0].length,s=[],c=(e,t,n)=>s.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2]);for(let e=0;e<t.length-1;e++){let n=t[e],r=t[e+1];for(let e=0;e<o;e++){let t=(e+1)%o;c(n[e],r[e],r[t]),c(n[e],r[t],n[t])}}let l=(e,t)=>{let n=[e.reduce((e,t)=>e+t[0],0)/o,e.reduce((e,t)=>e+t[1],0)/o,e.reduce((e,t)=>e+t[2],0)/o];for(let r=0;r<o;r++){let i=(r+1)%o;t?c(n,e[i],e[r]):c(n,e[r],e[i])}};r&&l(t[0],!0),a&&l(t[t.length-1],!1);let u=new dt;u.setAttribute(`position`,new i(s,3)),u.computeVertexNormals(),e.mesh(u,0,0,0,n)}function lf(e,t,n,r,i,a){let o=[0,.05,.15,.32,.54,.78,1,.78,.54,.32,.15,.05],s=[0,-.3,-.42,-.4,-.3,-.15,0,.22,.46,.6,.54,.34],c=o.map((a,o)=>[e+a*t,n+s[o]*r,i]);return a===1?c.reverse():c}function uf(e,t,n,r){let i=[1,.72,.44,.18,.05,0,.05,.18,.44,.72],a=[0,.25,.45,.5,.34,0,-.34,-.5,-.45,-.25];return i.map((i,o)=>[e+i*t,n,a[o]*r])}function df(e,t,n,r,i,a,o,s,c){let[l,u]=[t/2,n/2],d=new I;d.moveTo(-l+r,-u).lineTo(l-r,-u).quadraticCurveTo(l,-u,l,-u+r).lineTo(l,u-r).quadraticCurveTo(l,u,l-r,u).lineTo(-l+r,u).quadraticCurveTo(-l,u,-l,u-r).lineTo(-l,-u+r).quadraticCurveTo(-l,-u,-l+r,-u);let f=new ue(d,{depth:i,bevelEnabled:!1,curveSegments:10});f.rotateX(Math.PI/2),f.computeVertexNormals(),e.mesh(f,a,o+i,s,c)}function ff(e,t,n,r,i,a,o,s){let c=i/2,l=1.6,u=r-n,d=new I;d.moveTo(-c-l,0).quadraticCurveTo(-c,0,-c,l).lineTo(-c,u-l).quadraticCurveTo(-c,u,-c-l,u).lineTo(c+l,u).quadraticCurveTo(c,u,c,u-l).lineTo(c,l).quadraticCurveTo(c,0,c+l,0).closePath();let f=new ue(d,{depth:o,bevelEnabled:!1,curveSegments:8});f.rotateX(Math.PI/2),f.computeVertexNormals(),e.mesh(f,t,a+o,n,s)}function pf(e,t,n,r,i,a){let o=i*1.56;for(let i of[-.32,.32])e.of(`metal`).rod([t-o/2,n+.02-i*Math.sin(a),r+i],[t+o/2,n+.02-i*Math.sin(a),r+i],.022,J).of();for(let s=0;s<i;s++){let i=t-o/2+.78+s*1.56;e.of(`metal`).tilted(1.46,.045,1.06,i,n+.07,r,a,`#b9c1c6`).of(`gloss`).tilted(1.38,.02,.98,i,n+.096,r+.012,a,yd);for(let t=1;t<6;t++)e.tilted(.012,.004,.98,i-.69+t*.23,n+.11,r+.018,a,`#7d8ea3`);for(let t=1;t<4;t++)e.tilted(1.38,.004,.012,i,n+.11-(t-2)*.11,r+.018+(t-2)*.23,a,`#7d8ea3`);e.of()}}function mf(e,t,n,r,i,a,o,s=2){e.window(t,n,r,i,a+o*.02),e.box(t+.24,.09,.22,r,i-.09,a+o*.05,ed),e.box(t+.2,.1,.18,r,i+n,a+o*.04,ed);for(let s of[-t/2-.05,t/2+.05])e.box(.1,n,.14,r+s,i,a+o*.03,q);for(let c=1;c<s;c++)e.box(.04,n,.05,r-t/2+t*c/s,i,a+o*.05,Y);e.box(t,.04,.05,r,i+n*.58,a+o*.05,Y)}function hf(e,t,n,r,i,a,o=.68,s=U){let c=Math.hypot(r-t,i-n),l=Math.max(2,Math.round(c/.28));for(let s=0;s<=l;s++){let c=s/l;e.cylinder(.02,.022,o-.05,t+(r-t)*c,a,n+(i-n)*c,Y,6)}e.rod([t,a+o-.04,n],[r,a+o-.04,i],.035,s,.035,8),e.rod([t,a+.12,n],[r,a+.12,i],.02,Y,.02,6)}function gf(e,t,n,r,i=0){e.at(t,n,r,i,e=>{for(let t of[-.52,.52])e.box(.06,.34,.38,t,0,0,Y),e.rod([t,.32,-.16],[t,.68,-.22],.028,Y);for(let t of[-.12,0,.12])e.box(1.3,.04,.09,0,.34,t,U);for(let t of[.48,.62])e.tilted(1.3,.08,.035,0,t,-.19,-.16,U)})}function _f(e,t,n,r,i,a=K){let o=.85,s=Math.floor((n-t)/o);for(let n=0;n<s;n++)e.box(.83,.1,.16,t+(n+.5)*o,r,i,n%2?q:a)}function vf(e){let[t,n]=[-14.8,-11.5];df(e,32.4,10.6,1,.24,t,0,n,ed),_f(e,t-15.2,t+15.2,.18,n+5.22,gd),_f(e,t-15.2,t+15.2,.18,n-5.22,K);for(let r of[-1,1]){let i=t+r*9.85;e.box(10.5,4.05,6.4,i,.24,n,Eu),e.box(10.58,.34,6.52,i,.24,n,nd),e.box(10.62,.18,6.56,i,4.15,n,ed);for(let t of[-1,1])for(let a=0;a<7;a++)e.box(a%2?.5:.34,.44,a%2?.34:.5,i+r*5.08,.62+a*.5,n+t*3.08,ed);for(let t=0;t<4;t++){let r=i-3.6+t*2.4;for(let i of[1,-1]){e.window(1.86,2.75,r,.76,n+i*3.21),e.box(1.96,.1,.2,r,.66,n+i*3.24,ed);for(let t of[-.46,.46])e.box(.045,2.75,.06,r+t,.76,n+i*3.25,Y);for(let t of[1.68,2.62])e.box(1.86,.045,.06,r,t,n+i*3.25,Y);t<3&&e.box(.34,3.55,.26,r+1.2,.58,n+i*3.18,ed)}}e.box(10.55,.16,6.7,i+r*.05,4.28,n,`#c89b6e`);let a=t+r*4.85,o=i+r*5.18;hf(e,Math.min(a,o),n+3.22,Math.max(a,o),n+3.22,4.44,.68,U),hf(e,o,n-3.1,o,n+3.22,4.44,.68,U);for(let t of[i,o])e.box(.28,.82,.28,t,4.44,n+3.22,q).box(.36,.07,.36,t,5.26,n+3.22,ed).globe(.13,t,5.44,n+3.22,q);gf(e,i-r*1.4,4.44,n+2.35,0),Tl(e,i+r*3.8,4.44,n+2.6,.9,bl),El(e,i-r*3.2,4.44,n+2.6,.82,12);let s=n-.7,c=10.1,l=t+r*9.77;e.box(9.9,1.15,4.1,l,4.44,s,Eu);for(let t=0;t<4;t++)mf(e,1.32,.68,l-3.45+t*2.3,4.720000000000001,s+2.06,1,2);e.roof(c,1.5,5.2,l,5.59,s,ad);for(let t=0;t<22;t++)e.rod([l-c/2+.2+t*.44,7.07,s],[l-c/2+.58+t*.44,7.09,s],.12,`#9e4124`,.135,10);for(let t of[s+2.58,s-2.58]){e.box(c,.16,.06,l,5.48,t,q),e.rod([l-c/2,5.5600000000000005,t+Math.sign(t-s)*.08],[l+c/2,5.5600000000000005,t+Math.sign(t-s)*.08],.065,od);for(let n=0;n<10;n++)e.box(.08,.1,.42,l-4.3+n*.95,5.460000000000001,t-Math.sign(t-s)*.18,W)}let u=Math.atan2(1.5,2.6),d=l+r*(c/2-.03);for(let t of[-1,1])e.tilted(.07,.18,3,d,6.32,s+t*1.3,t*u,q);let f=i+r*5.18;e.tube([[f,5.5200000000000005,s-2.65],[f,5.24,s-2.35],[f,.3,s-2.2]],.048,od,20),pf(e,l,6.380000000000001,s+1.2,4,u)}e.box(9.2,6.25,7.6,t,.24,n,Eu),e.box(9.36,.38,7.8,t,.24,n,nd),e.box(9.44,.22,7.9,t,3.55,n,ed),e.box(9.52,.26,8,t,6.36,n,ed);for(let r of[1,-1]){for(let i of[-2.75,0,2.75]){e.window(2.05,2.55,t+i,.78,n+r*3.81),e.box(2.2,.12,.24,t+i,.68,n+r*3.84,ed);for(let a of[-.66,0,.66])e.box(.045,2.55,.06,t+i+a,.78,n+r*3.85,Y);e.box(2.05,.05,.06,t+i,2.1,n+r*3.85,Y);let a=4.08,o=.88;e.window(o*2,1.15,t+i,a,n+r*3.81),e.window(o*1.45,o*.68,t+i,5.23,n+r*3.81),e.box(2.06,.12,.24,t+i,3.96,n+r*3.84,ed);for(let o of[-.96,.96])e.box(.16,1.15,.18,t+i+o,a,n+r*3.84,ed);for(let a=0;a<7;a++){let o=Math.PI*(a+.5)/7;e.box(.22,.22,.2+(a===3?.07:0),t+i+Math.cos(o)*.96,5.13+Math.sin(o)*.96,n+r*3.84,ed)}e.box(.045,1.678,.06,t+i,a,n+r*3.86,Y),e.box(o*2,.045,.06,t+i,4.8,n+r*3.86,Y)}for(let i of[-4.25,-1.38,1.38,4.25])e.box(.42,5.8,.32,t+i,.6,n+r*3.78,ed)}e.roof(9.42,2.35,9.4,t,6.62,n,ad);let r=Math.atan2(2.35,4.7);for(let i of[t-4.68,t+4.68])for(let t of[-1,1])e.tilted(.08,.2,5.26,i,7.76,n+t*2.35,t*r,q);for(let r=0;r<21;r++)e.rod([t-4.5+r*.43,8.95,n],[t-4.12+r*.43,8.97,n],.14,`#9e4124`,.155,12);for(let r of[n+4.68,n-4.68]){e.box(9.42,.2,.07,t,6.48,r,q),e.rod([t-4.74,6.58,r+Math.sign(r-n)*.09],[t+4.74,6.58,r+Math.sign(r-n)*.09],.075,od);for(let i=0;i<11;i++)e.box(.09,.12,.55,t-4.5+i*.9,6.44,r-Math.sign(r-n)*.22,W)}e.box(2.5,.72,1.8,t,8.62,n,Eu).box(2.7,.12,2,t,8.6,n,ed),e.window(1.8,.4,t,8.78,n+.91).window(1.8,.4,t,8.78,n-.91),e.roof(3,.65,2.3,t,9.34,n,ad),e.turned([[.12,0],[.15,.1],[.06,.28],[.02,.55]],t,9.96,n,sd,10).ball(.08,t,10.54,n,sd);for(let r of[1,-1]){let i=n+r*4.75;e.box(8.8,.14,1.9,t,3.32,i,id),e.box(8.5,.08,1.7,t,3.24,i,U),e.box(8.9,.12,.08,t,3.34,i+r*.95,q),e.box(6.7,.74,.1,t,3.48,i+r*.97,fd).box(6.8,.06,.14,t,4.22,i+r*.97,sd);for(let a of[-3.8,-1.35,1.35,3.8])e.cylinder(.1,.12,3,t+a,.24,i+r*.72,Y,10),e.cylinder(.16,.18,.35,t+a,.24,i+r*.72,ed,10),e.rod([t+a,3.44,i+r*.78],[t+a,4.35,n+r*3.85],.028,Y);for(let i of[-.58,.58])e.box(1.05,2.25,.12,t+i,.24,n+r*3.88,U),e.window(.76,1.65,t+i,.62,n+r*3.93),e.ball(.045,t+i-Math.sign(i)*.38,1.25,n+r*3.98,sd);for(let i of[-2.55,2.55])e.rod([t+i,2.35,n+r*3.86],[t+i,2.45,n+r*4.12],.025,Y),e.box(.18,.28,.18,t+i,2.12,n+r*4.12,Y).window(.12,.18,t+i,2.17,n+r*4.22)}for(let r of[t-14.8,t-5.2,t+5.2,t+14.8])El(e,r,.24,n+4.35,1,14),Tl(e,r+(r<t?.85:-.85),.24,n+4.55,.82,G);gf(e,t-11.4,.24,n+4.2,0),gf(e,t+11.4,.24,n+4.2,0);let i=t=>{let r=n+3.95;e.box(1.1,2.6,.9,t,.8,n+3.45,Eu),e.cylinder(.92,.98,3.55,t,.24,r,Eu,16),e.cylinder(1,1,.32,t,.24,r,nd,16);for(let n=0;n<5;n++)e.at(t,2,r,-60+n*30,e=>e.window(.4,.8,0,0,.94));e.cylinder(1.08,1.04,.18,t,3.78,r,id,16),e.turned([[1.08,0],[.2,.32],[0,.35]],t,3.96,r,rd,16)};i(yf.jet.at[0]),i(yf.prop.at[0]),e.box(1.25,2.3,.1,-1.7,.24,n+3.28,U).window(.85,1.5,-1.7,.6,n+3.35),e.box(1.9,.09,.95,-1.7,2.66,n+3.66,fd).box(1.9,.04,.97,-1.7,2.75,n+3.66,q)}var yf={jet:{at:[-7.75,-7.2],turn:31,reach:3.55},prop:{at:[-21.85,-7.2],turn:-35,reach:3.6}};function bf(e,t){e.box(1.12,1.32,t*.55,0,1.15,t*.28,X),e.box(1.22,1.4,t*.52,0,1.11,t*.74,J),e.box(1.28,.09,t+.08,0,2.49,t*.5,id);for(let n=.35;n<t-.15;n+=.42)e.box(1.27,1.42,.045,0,1.1,n,Y);for(let n of[t*.3,t*.62,t*.84])e.window(.3,.48,.62,1.52,n,`side`),e.window(.3,.48,-.62,1.52,n,`side`);for(let n=0;n<6;n++)e.box(.28,.05,.2,-.8,.22+n*.18,t-1.45+n*.18,Y);e.rod([-.93,.22,t-1.5],[-.93,1.28,t-.38],.024,Y),e.rod([-.93,.68,t-1.5],[-.93,1.76,t-.38],.024,gd);for(let n of[.04,.14,.24])e.box(1.28,1.44,.07,0,1.09,t+n,_d);for(let n of[-.32,.32])e.cylinder(.085,.1,1.02,n,.16,t-.45,Y,10);e.box(1.1,.12,.4,0,.14,t-.45,gd);for(let n of[-.44,.44])for(let[r,i,a]of[[.17,.13,_d],[.085,.15,J]])e.mesh(new f(r,r,i,14).rotateZ(Math.PI/2),n,.18,t-.45,a)}var[xf,Sf]=[6.8,-11.3];function Cf(e){let[t,n]=[xf,Sf];for(let[r,i,a]of[[7.6,6.4,0],[7,5.8,.18]])e.box(r,.18,i,t,a,n,ed);e.box(6.2,2.85,5,t,.36,n,Eu),e.box(6.26,.34,5.06,t,.36,n,nd);for(let[r,i]of[[-1,-1],[1,-1],[-1,1],[1,1]])for(let a=0;a<5;a++)e.box(a%2?.48:.34,.42,a%2?.34:.48,t+r*2.94,.74+a*.48,n+i*2.34,ed);e.box(6.55,.2,5.35,t,3.2,n,ed).box(6.35,.14,5.15,t,3.4,n,Eu);for(let r of[-1.85,0,1.85]){mf(e,1.15,1.25,t+r,1.22,n+2.5,1,2),e.tilted(1.45,.06,.55,t+r,2.66,n+2.74,.38,ad);for(let i of[-.58,.58])e.box(.08,.24,.34,t+r+i,2.42,n+2.62,ed)}for(let r of[-1.6,1.6])mf(e,1.15,1.25,t+r,1.22,n-2.5,-1,2);e.box(1.15,2,.16,t,.36,n-2.52,U).box(1.36,.16,.32,t,2.36,n-2.56,ed),e.ball(.045,t+.12,1.3,n-2.62,sd).ball(.045,t-.12,1.3,n-2.62,sd),hf(e,t-3,n+2.45,t+3,n+2.45,3.54,.58,Y);for(let r of[-1.2,.2])e.box(.75,.58,.52,t+2.35,3.54,n+r,q),e.cylinder(.2,.2,.04,t+2.35,4.12,n+r,Y,12);e.turned([[1.75,0],[1.52,.8],[1.36,2.6],[1.28,4.8],[1.34,6.8],[1.62,8.2],[2.05,8.85]],t,3.54,n,Eu,16);for(let r=0;r<8;r++){let i=r*Math.PI/4,[a,o]=[Math.cos(i),Math.sin(i)];e.tube([[t+a*1.72,3.6,n+o*1.72],[t+a*1.32,8.3,n+o*1.32],[t+a*1.98,12.3,n+o*1.98]],.075,ed,16)}for(let r of[4.8,6.5,8.2,10.4])mf(e,.44,.95,t,r,n+1.36,1,1);e.cylinder(2.08,1.48,.24,t,9.45,n,ed,16),e.cylinder(2.14,2.14,.12,t,9.69,n,Eu,16);for(let r=0;r<16;r++){let i=r*Math.PI/8,a=(r+1)*Math.PI/8;hf(e,t+Math.cos(i)*2.04,n+Math.sin(i)*2.04,t+Math.cos(a)*2.04,n+Math.sin(a)*2.04,9.81,.56,Y)}for(let r of[35,-55])e.at(t,10.1,n,r,e=>{e.at(0,0,2.18,0,e=>{e.tilted(.52,.52,.18,0,0,0,0,q),e.cylinder(.28,.28,.14,0,-.07,.08,q,14)})});for(let r=0;r<8;r++)e.at(t,12,n,r*45,e=>e.box(.22,.36,.72,0,0,2.05,ed).box(.22,.28,.42,0,-.26,1.85,ed));e.cylinder(2.85,2.1,.24,t,12.32,n,ed,16),e.cylinder(2.94,2.94,.14,t,12.56,n,Eu,16);for(let r=0;r<16;r++){let i=r*Math.PI/8,a=(r+1)*Math.PI/8;hf(e,t+Math.cos(i)*2.82,n+Math.sin(i)*2.82,t+Math.cos(a)*2.82,n+Math.sin(a)*2.82,12.7,.62,Y)}e.cylinder(1.94,1.94,.1,t,12.7,n,`#4a4f57`,8).cylinder(.32,.32,1.95,t,12.7,n,`#5d646d`,8);for(let r=0;r<8;r++)e.at(t,12.8,n,r*45+22.5,e=>{if(e.box(1.2,.46,.5,0,0,1.44,`#6b4a33`).box(1.26,.05,.56,0,.46,1.44,`#cfc6b4`),r%2==0)for(let t of[-.32,.26])e.box(.44,.32,.04,t,.54,1.5,K).window(.38,.26,t,.57,1.47);e.rod([0,.1,1.84],[0,1.8,2.24],.022,Y,.022,5).rod([.78,-.06,1.8],[.98,1.94,2.28],.05,Y,.05,6),e.box(1.6,.06,.2,0,1.6,2.2,Y)});e.window(1.5,.06,t,14.5,n+.5).window(1.5,.06,t,14.5,n-.5),Cp(e,t+.62,12.8,n+.72,20,q),Cp(e,t-.7,12.8,n+.62,-40,`#3b7dd8`,`#39424f`,!0),e.cylinder(3.18,3.12,.12,t,14.72,n,q,8),e.cylinder(3.05,3.05,.08,t,14.66,n,U,8),e.cylinder(1.55,3.22,.68,t,14.84,n,rd,8);for(let r=0;r<8;r++)e.at(t,14.84,n,r*45,e=>e.rod([0,.04,3.18],[0,.7,1.52],.035,id));e.cylinder(1.62,1.62,.16,t,15.5,n,ed,8);let r=t-.55,i=n+.15;for(let[t,n]of[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]])e.rod([r+t,15.66,i+n],[r+t*.7,16.55,i+n*.7],.025,Y);e.box(.42,.12,.42,r,16.55,i,Y),e.cylinder(.38,.42,.26,t+.58,15.66,n+.48,ed,14),e.globe(.48,t+.58,16.28,n+.48,X);let a=t+.55,o=n-.52;for(let t=0;t<6;t++)e.cylinder(.055-t*.006,.062-t*.006,.62,a,15.66+t*.62,o,t%2?hd:X,8);for(let t of[16.9,18.1])e.rod([a-.38,t,o],[a+.38,t,o],.016,Y),e.rod([a,t-.14,o-.38],[a,t+.14,o-.38],.014,Y),e.rod([a,t-.14,o+.38],[a,t+.14,o+.38],.014,Y);e.globe(.1,a,19.44,o,hd)}function wf(e){let[t,n]=[21.6,-11.3];df(e,15.6,9.8,.7,.2,t,0,n,ed);let r=3.7,i=(e,t,n)=>new I().moveTo(-e,0).lineTo(-e,t).quadraticCurveTo(0,t+n*2,e,t).lineTo(e,0).closePath(),a=(n,r,i,a)=>{let o=new ue(n,{depth:r,bevelEnabled:!1,curveSegments:24});o.computeVertexNormals(),e.mesh(o,t,.2,i,a)},o=i(7,r,2.3);o.holes.push(new C(i(6.8,r,2.1799999999999997).getPoints(24))),a(o,8.3,n-4.15,Eu),a(i(6.9,r,2.2399999999999998),.15,n-4.15,Eu),a(new I().moveTo(-6.9,r).quadraticCurveTo(0,8.3-.12,6.9,r).closePath(),.15,n+4,Eu);for(let r of[-1,1])e.box(.12,.55,8.36,t+r*7.02,.2,n,nd),e.box(.9,.55,.12,t+r*6.6,.2,n+4.12,nd);e.box(13.6,.04,8.1,t,.2,n,ud);let s=new I;s.moveTo(-7.28,3.58).quadraticCurveTo(0,8.64,7.28,3.58).lineTo(7.06,3.4400000000000004).quadraticCurveTo(0,8.34,-7.06,3.4400000000000004).closePath();let c=new ue(s,{depth:8.8,bevelEnabled:!1,curveSegments:24});c.translate(0,0,-4.4),c.computeVertexNormals(),e.mesh(c,t,.2,n,rd);for(let r=0;r<9;r++){let i=n-4.2+r/8*8.4,a=new ue(s,{depth:.12,bevelEnabled:!1,curveSegments:20});a.translate(0,0,-.06),a.computeVertexNormals(),e.mesh(a,t,.25,i,id)}for(let r of[-1,1]){let i=t+r*7.26;e.rod([i,3.7800000000000002,n-4.4],[i,3.7800000000000002,n+4.4],.07,od),e.tube([[i,3.74,n-4.1],[i-r*.18,3.4000000000000004,n-4.1],[i-r*.2,.25,n-4.1]],.048,od,16);for(let i of[-2.4,0,2.4])mf(e,1.35,1.15,t+r*7.01,1.45,n+i,1,2)}e.box(14.4,.18,.32,t,3.92,n+4.26,Y);for(let r of[-1,1])for(let i of[0,1]){let a=t+r*(4.55+i*1.35),o=n+4.24+i*.17;e.box(2.1,3.68,.1,a,.2,o,fd),e.box(2.12,.28,.12,a,1.72,o,md),e.window(.55,.42,a,2.45,o+.06);for(let t of[-.8,-.4,0,.4,.8])e.box(.05,3.62,.14,a+t,.22,o,`#2f818a`)}for(let r of[-4.2,0,4.2])e.window(2.4,1.1,t+r,2.5,n-3.98);for(let r of[-3,0,3])for(let i of[-1.8,1.6])e.box(1.5,.08,.3,t+r,4.5,n+i,Y).window(1.4,.26,t+r,4.3,n+i+.16);e.box(4.4,.1,.8,t-4,1.06,n-3.4,U).box(.1,.86,.7,t-6,.2,n-3.4,Y).box(.1,.86,.7,t-2,.2,n-3.4,Y);for(let r of[.5,1.15,1.8])e.box(2.6,.07,.6,t+4.6,r,n-3.5,J);for(let[r,i,a]of[[3.7,.57,md],[4.5,.57,gd],[5.3,.57,fd],[4,1.22,hd],[5,1.22,md]])e.box(.6,.45,.45,t+r,i,n-3.5,a);e.box(.85,.68,.42,t-2.7,.24,n+2.7,hd).box(.87,.06,.44,t-2.7,.92,n+2.7,J);let l=33.4;df(e,5.8,5.6,.5,.18,l,0,-11.3,ed);for(let t of[-8.6,-14])e.box(5.8,.48,.2,l,.18,t,td).box(5.86,.07,.26,l,.66,t,ed);for(let t of[30.599999999999998,36.199999999999996])e.box(.2,.48,5.6,t,.18,-11.3,td).box(.26,.07,5.66,t,.66,-11.3,ed);for(let t of[-12.4,-10.2]){for(let n of[-1.25,1.25])e.box(.36,.64,1.32,l+n,.18,t,ed);Cd(e,[[.02,-2.18],[.46,-1.96],[.68,-1.62],[.68,1.62],[.46,1.96],[.02,2.18]],l,1.38,t,X,22),Cd(e,[[.695,-.26],[.695,.26]],l,1.38,t,md,22);for(let n of[-1.55,1.55])Cd(e,[[.692,n-.04],[.692,n+.04]],l,1.38,t,od,22);e.cylinder(.2,.2,.18,34.05,2.04,t,Y,10).cylinder(.24,.24,.05,34.05,2.22,t,hd,10)}e.box(.46,.05,2.8,32.75,2.12,-11.3,Y),hf(e,32.54,-12.7,32.54,-9.9,2.17,.45,gd);for(let t of[-.82,-.48])e.rod([l+t,.66,-8.55],[l+t,2.18,-9.85],.022,Y);for(let t=0;t<6;t++){let n=(t+.5)/6;e.rod([32.58,.66+n*1.52,-8.55-n*1.3],[32.92,.66+n*1.52,-8.55-n*1.3],.016,Y)}e.tube([[33.6,2.05,-12.4],[33.6,2.38,-12.4],[33.6,2.38,-10.2],[33.6,2.05,-10.2]],.055,od,16)}var Tf=[[.17,-2.14,0,1,2],[.29,-2.02,-.01,1.02,2.2],[.37,-1.7,-.02,1.06,2.5],[.42,-1.2,-.01,1.1,2.9],[.445,-.98,.03,1.17,3.1],[.46,-.6,.15,1.4,3.4],[.46,.5,.15,1.4,3.4],[.4,1,.13,1.3,3],[.24,1.85,.14,1.22,2.5],[.08,2.72,.19,1.25,2.2]];function Ef(e){let[t,n]=[1,Tf];Td(e,n,0,t,0,X,28),Td(e,n,0,t,0,hd,28,[-2.14,-1.32],.007),Td(e,n,0,t,0,G,28,[-1.32,-1.26],.008),Cd(e,[[.02,-2.15],[.15,-2.15]],0,t,0,Y,16),e.box(.05,.1,.3,-2.06,t-.31,0,K).box(.34,.1,.26,-1.86,t-.43,0,hd),ef(e,n,t,[-1.05,.98,1.62]);for(let r of[-1,1]){e.tube([[-1.74,t-.06,r*.33],[-1.7,t-.08,r*.47],[-1.48,t-.1,r*.51]],.052,J,8);for(let i=0;i<4;i++)Ed(e,n,t,r,[-1.62+i*.07,-1.59+i*.07],[58,78],K,.03,.012);Ed(e,n,t,r,[-1.26,2.45],[101,113],hd,0,.007),Ed(e,n,t,r,[-1.26,2.3],[115,118],G,0,.007),Ed(e,n,t,r,[-1,-.62],[0,50],J,.02,.01),Ed(e,n,t,r,[-.97,-.65],[3,47],vd,.02,.018);for(let[i,a,o]of[[-.6,-.2,-.1],[-.08,.3,0],[.38,.72,0]])Ed(e,n,t,r,[i-.02,a+.02],[47,74.5],J,o,.01),Ed(e,n,t,r,[i,a],[49,72.5],1,o,.018,!0);for(let[i,a]of[[-.7,-.15],[-.12,.34]]){for(let o of[i,a])Ed(e,n,t,r,[o-.007,o+.007],[46,128],Y,0,.012);Ed(e,n,t,r,[i,a],[127.4,128.6],Y,0,.012),Ed(e,n,t,r,[a-.13,a-.04],[82,84.5],J,0,.022)}}for(let n of[-1,1]){let r=[lf(-.92,1.12,1.82,.19,0,n),lf(-.92,1.12,1.83,.19,n*1.75,n),lf(-.85,.92,1.9,.14,n*2.62,n),lf(-.78,.76,1.93,.1,n*3.02,n),lf(-.6,.42,1.96,.05,n*3.14,n)];cf(e,r.slice(0,3),X,!1),cf(e,r.slice(2),hd),sf(e,r.slice(0,4),n,[.14,.52,.94]),tf(e,r.slice(1,4),J),nf(e,r.slice(1,4),[.35,.6,.85]),e.rod([-.42,t-.32,n*.44],[-.5,1.79,n*1.76],.036,X,.03,8).rod([-.46,1.42,n*1.19],[-.52,1.79,n*1.12],.016,J,.016,6),e.ball(.055,-.42,t-.32,n*.45,J).ball(.05,-.6,1.95,n*3.12,n>0?bd:hd),e.cylinder(.05,.05,.02,-.52,1.93,n*1.05,J,10).box(.05,.07,.17,-.93,1.79,n*1.42,`#fff3cf`);for(let t of[.72,1.4,2.1])e.box(.2,.06,.025,.02,1.74,n*t,J)}e.rod([-.62,1.74,-2.2],[-.62,1.66,-2.2],.012,Y).rod([-.62,1.66,-2.2],[-.98,1.66,-2.2],.012,J,.008,6),cf(e,[uf(1.1,1.55,1.3,.05),uf(1.72,.92,1.5,.07)],hd,!1),cf(e,[uf(1.72,1.02,1.24,.12),uf(1.98,.86,1.85,.1),uf(2.22,.64,2.36,.06)],hd);for(let t of[-1,1]){e.rod([2.4,1.34,t*.045],[2.64,2.33,t*.018],.009,G,.007,4);let n=[lf(1.86,.78,1.24,.1,t*.05,t),lf(2,.56,1.26,.06,t*1.12,t)];cf(e,n,X),sf(e,n,t,[.3,.9]),nf(e,n,[.5,.92])}e.cylinder(.05,.06,.05,.42,1.76,0,J,10).ball(.05,.42,1.83,0,hd),e.box(.14,.2,.02,.72,1.68,0,X).rod([.95,1.6,0],[2.24,2.34,0],.007,Y,.007,4).ball(.04,2.84,1.2,0,`#fff3cf`)}function ep(e){Cd(e,[[.005,-.3],[.09,-.2],[.155,-.02],[.16,.04]],0,0,0,J,18);for(let t=0;t<3;t++)rf(e,t*Math.PI*2/3,[.1,.8],.17,K,gd)}function tp(e){for(let t of[-1,1])e.tube([[-.62,.62,t*.3],[-.62,.44,t*.62],[-.62,.24,t*.88]],.04,J,8),xp(e,-.62,.21,t*.92,.21,.12),Td(e,[[.02,-.4,0],[.1,-.24,0,1.45],[.115,0,0,1.4],[.07,.36,.03,1.2],[.01,.6,.06]],-.62,.29,t*.92,hd,12);xp(e,2.42,.1,0,.1,.06),e.rod([2.42,.12,0],[2.2,.94,0],.026,J)}var np=.6;function rp(e){e.at(0,np,0,0,Ef);let t=.63;for(let n of[-1,1]){e.at(0,0,n*.84,0,e=>{let r=([e,t,n,r,i])=>[[e,n,-t*.8],[e,n-.05,-t],[e,r,-t],[e,i,0],[e,r,t],[e,n-.05,t],[e,n,t*.8]],i=[[-2.42,.03,.61,.56,.52],[-2.2,.12,t,.47,.38],[-1.8,.19,t,.39,.25],[-1.1,.22,t,.34,.17],[.12,.22,t,.34,.16]].map(r),a=[[.12,.21,t,.38,.26],[.95,.18,.62,.42,.33],[1.85,.08,.58,.5,.46]].map(r);cf(e,i.slice(0,3),hd),cf(e,i.slice(2),X),cf(e,a,X),e.ball(.05,-2.43,.5700000000000001,0,_d).box(2.5,.012,.22,-.55,t,0,Y);for(let t of[-1.95,1.05])e.box(.16,.03,.035,t,.645,0,J);for(let t of[-1.55,-.9,.35,.8])e.cylinder(.045,.045,.016,t,.638,.12,J,8);e.box(.24,.3,.025,1.98,.34,0,Y).rod([1.86,.64,0],[2.02,.64,0],.014,J,.014,6),e.box(3.7,.02,.012,-.2,.51,n*.215,G)});let[r,i]=[n*.76,n*.36];for(let[n,a]of[[-1.45,-1.12],[.55,.42],[-1.4,.36]])e.rod([n,t,r],[a,1.2,i],.03,X,.026,8);for(let t of[-1.45,.55])e.ball(.05,t,.65,r,J);for(let[t,r]of[[.84,.28],[1.03,.56]])e.box(.26,.02,.09,.12,t,n*(.8-r*.42),Y);for(let r of[.01,.23])e.rod([r,t,n*.82],[r,1.22,n*.44],.012,J,.012,6)}for(let t of[-1.45,.55])e.rod([t,.58,-.8],[t,.58,.8],.03,J,.03,8);for(let n of[-1,1])e.rod([-1.45,t,n*.7],[.55,t,-n*.7],.008,Y,.008,4)}function ip(e){for(let t of[-1,1])e.rod([.28,.4,t*.84],[.34,.17,t*.84],.045,J,.04,8),xp(e,.34,.16,t*.73,.16,.075),xp(e,.34,.16,t*.95,.16,.075),e.rod([.34,.16,t*.73],[.34,.16,t*.95],.028,Y),e.rod([-1.98,.42,t*.84],[-2.1,.12,t*.84],.028,J),xp(e,-2.1,.1,t*.84,.1,.07)}function ap(e,t,n,r,i,a){e.rod([t,n,r-a],[t,n,r+a],.04,Y);for(let o of[-a,a])xp(e,t,n,r+o,i,.11)}function op(e){let t=[[.03,-7.2,-.33],[.19,-7.1,-.32],[.4,-6.78,-.26],[.63,-6.25,-.15],[.81,-5.6,-.06],[.91,-4.95,-.01],[.95,-4.3],[.95,2.6],[.9,3.6,.05],[.74,4.9,.21],[.5,6,.42],[.27,6.9,.6],[.1,7.42,.69]];Td(e,t,0,1.92,0,X,_u?26:36),ef(e,t,1.92,[-6.62,-4.72,-1.95,2.4,4.3,5.7]),Cd(e,[[.11,7.38],[.085,7.6],[.055,7.67],[.01,7.6]],0,2.61,0,Y,16);for(let n of[-1,1])Ed(e,t,1.92,n,[-6.95,6.6],[94,104],fd),Ed(e,t,1.92,n,[-6.9,6.6],[89,93],G);Td(e,[[.1,-3,.12],[.5,-2.3,.02,.9],[.78,-1.4,0,.78,2.4],[.8,1.5,0,.78,2.4],[.5,2.5,.04,.85],[.08,3.3,.2]],0,1.34,0,fd,24);for(let t of[-1,1])e.box(.3,.1,.14,-2.2,1.06,t*.3,K);for(let n of[-1,1])Ed(e,t,1.92,n,[-6.12,-5.62],[3,27],vd,.04),Ed(e,t,1.92,n,[-6.06,-5.56],[31,53],vd,.12),Ed(e,t,1.92,n,[-5.88,-5.34],[57,75],vd,.14);Cd(e,[[.02,-1.35],[.22,-.95],[.24,.15],[.02,.55]],0,2.86,0,X,14),e.ball(.065,-2.4,2.9,0,hd);for(let t of[-3.4,2.1])e.box(.24,.24,.03,t,2.86,0,X);e.box(.2,.16,.03,-3.9,.83,0,X).ball(.06,.9,.7,0,hd);for(let n of[-1,1])Ed(e,t,1.92,n,[-6.2,-6.16],[4,24],K,.03,.05),e.rod([-6.28,1.62,n*.6],[-6.44,1.6,n*.66],.014,J,.008,6),Ed(e,t,1.92,n,[-6.36,-6.3],[84,88],J,0,.018);for(let[n,r]of[[-3.9,-3],[2.5,3.2]]){for(let i of[n,r])Ed(e,t,1.92,1,[i-.009,i+.009],[106,134],xd,0,.018);for(let i of[106,134])Ed(e,t,1.92,1,[n,r],[i-.4,i+.4],xd,0,.018);Ed(e,t,1.92,1,[r-.2,r-.08],[118,120],Y,0,.022)}for(let n of[-1,1]){for(let r of[-4.25,.35,3.15])of(e,t,1.92,n,r,.36,[54,98]);af(e,t,1.92,n,Array.from({length:17},(e,t)=>-3.65+t*.38).filter(e=>Math.abs(e-.35)>.36),.14,[69,79.5])}for(let t of[-1,1]){let n=[lf(-1.65,3.35,1.42,.42,t*.75,t),lf(-.92,2.68,1.56,.32,t*2.45,t),lf(.08,1.96,1.78,.23,t*4.55,t),lf(1.22,1.14,2.02,.14,t*6.85,t),lf(1.52,.9,2.24,.11,t*7.22,t),lf(1.82,.66,2.74,.08,t*7.46,t),lf(2.08,.44,3.22,.055,t*7.56,t)];cf(e,n.slice(0,5),`#d8dde2`),sf(e,n.slice(0,4),t,[.3,.62,.95]),tf(e,n.slice(0,5),J),nf(e,n.slice(1,5),[.55,.66,.78,.9]);for(let[n,r]of[[2.55,1.655],[3.15,1.71],[3.75,1.765]])e.at(1.02+(n-2.5)*.28,r,t*n,0,e=>e.box(.34,.02,.5,0,0,0,`#c6cdd3`).box(.03,.026,.5,-.17,0,0,xd));cf(e,n.slice(4,6),fd),cf(e,n.slice(5),G),e.ball(.075,1.35,2.08,t*7.05,t>0?hd:bd);for(let[n,r,i]of[[-.15,1.5,2.85],[.58,1.68,4.15],[1.24,1.85,5.45]])Cd(e,[[.02,-.58],[.095,-.15],[.085,.28],[.02,.66]],n+.88,r-.1,t*i,X,10);let[r,i,a]=[-1.48,.98,t*2.68];cf(e,[uf(-1.55,1.85,1.15,.2).map(([e,t,n])=>[e,t,n+a]),uf(-1.12,1.92,1.42,.16).map(([e,t,n])=>[e,t,n+a])],J),Cd(e,[[.45,-1.06],[.53,-.9],[.56,-.42],[.52,.28],[.42,.7]],r,i,a,X,24),Cd(e,[[.564,-.55],[.552,-.18]],r,i,a,fd,24),Cd(e,[[.43,-1.11],[.49,-1.04],[.45,-.94]],r,i,a,J,24),Cd(e,[[.02,-.84],[.42,-.84]],r,i,a,Y,20),e.at(r-.45,i+.4,a-t*.4,0,e=>e.box(.5,.2,.025,0,0,0,X)),Cd(e,[[.545,.04],[.54,.075]],r,i,a,xd,24),Cd(e,[[.42,.68],[.35,.66]],r,i,a,Y,24);for(let t=0;t<12;t++){let n=t/12*Math.PI*2;e.rod([r+.66,i+Math.sin(n)*.415,a+Math.cos(n)*.415],[r+.84,i+Math.sin(n)*.375,a+Math.cos(n)*.375],.075,J,.01,4)}Cd(e,[[.35,.66],[.27,1.02],[.15,1.24]],r,i,a,Y,18)}cf(e,[uf(3.45,3.3,2.35,.26),uf(4.55,2.58,3.45,.2),uf(5.45,2.02,4.35,.16)],fd),cf(e,[uf(5.45,2.02,4.35,.16),uf(6.18,1.5,5.15,.11)],G);for(let t of[-1,1])e.rod([5.93,2.62,t*.075],[7.18,5.05,t*.028],.011,xd,.008,4),e.mesh(new f(.36,.36,.02,26).rotateX(Math.PI/2),5.78,3.72,t*.098,G);for(let t of[-1,1])cf(e,[lf(4.85,1.85,2.06,.2,t*.25,t),lf(5.78,1.25,2.22,.13,t*1.65,t),lf(6.62,.72,2.38,.075,t*2.92,t)],`#d8dde2`)}function sp(e){e.cylinder(.075,.085,.88,-4.65,.24,0,J,10),e.rod([-4.65,.58,0],[-4.82,.44,0],.025,Y).rod([-4.82,.44,0],[-4.65,.3,0],.025,Y),ap(e,-4.65,.21,0,.2,.14);for(let t of[-1,1])e.box(.56,.32,.04,-4.65,.78,t*.24,X);for(let t of[-1,1]){let n=t*1.48;e.cylinder(.095,.11,1.04,.42,.26,n,J,10),e.rod([.42,.82,n],[.42,1.22,t*.88],.05,Y),e.rod([.42,.65,n],[.12,1.18,n],.04,Y),e.box(.76,.08,.14,.42,.22,n,Y),ap(e,.16,.23,n,.23,.17),ap(e,.68,.23,n,.23,.17),e.box(.85,.52,.045,.42,.86,t*1.72,X)}}function cp(e){for(let t=0;t<16;t++){let n=t*Math.PI*2/16;e.rod([-.01,Math.sin(n)*.11,Math.cos(n)*.11],[.01,Math.sin(n+.18)*.41,Math.cos(n+.18)*.41],.02,J,.026,4)}Cd(e,[[.01,-.16],[.13,.02]],0,0,0,X,14),e.box(.05,.11,.035,-.07,.02,0,fd)}function lp(e){e.box(.72,.05,3.3,.2,-.04,0,`#c9d0d6`).box(.05,.055,3.3,.54,-.042,0,J)}var up=[[.05,-4.93,-.2],[.13,-4.85,-.19],[.28,-4.5,-.13],[.42,-4,-.05],[.52,-3.5,-.01],[.55,-3],[.55,1.9],[.48,2.8,.05],[.31,3.9,.19],[.09,4.98,.34]];function dp(e){let t=up;Td(e,t,0,1.24,0,X,_u?24:32),ef(e,t,1.24,[-4.42,-2.72,.2,2.15,3.4]),Td(e,[[.05,-1.7,.08],[.36,-1.1,0,.7,2.4],[.38,1.1,0,.7,2.4],[.05,1.9,.12]],0,.86,0,pd,18),e.box(.17,.17,.022,-2.2,1.77,0,X).box(.17,.17,.022,.7,1.77,0,X).ball(.045,-1,1.81,0,hd).ball(.045,.5,.56,0,hd),Cd(e,[[.1,4.94],[.075,5.1],[.01,5.04]],0,1.58,0,Y,14);for(let n of[-1,1]){Ed(e,t,1.24,n,[-4.4,4.3],[98,109],pd),Ed(e,t,1.24,n,[-4.3,4.2],[111,114],G),Ed(e,t,1.24,n,[-4.2,-3.86],[2,33],vd,.05,.012),Ed(e,t,1.24,n,[-4.14,-3.76],[37,70],vd,.1,.012),Ed(e,t,1.24,n,[-4.25,-4.22],[5,26],K,.03,.04),e.rod([-4.36,1.02,n*.32],[-4.5,1,n*.36],.011,J,.006,6),af(e,t,1.24,n,Array.from({length:13},(e,t)=>-2.55+t*.34),.13,[68,82]),of(e,t,1.24,n,-3.05,.3,[46,104]);let r=[lf(-1.05,1.98,.92,.22,n*.45,n),lf(-.2,1.34,1.04,.15,n*2.2,n),lf(.75,.72,1.18,.085,n*4.2,n),lf(1.05,.45,1.56,.055,n*4.45,n)];cf(e,r.slice(0,3),`#d8dde2`),sf(e,r.slice(0,3),n,[.36,.72,.96]),cf(e,r.slice(2),pd),tf(e,r.slice(0,3),J),nf(e,r.slice(0,3),[.75,.85,.95]);for(let t of[1.35,2.35])Cd(e,[[.01,-.3],[.05,-.08],[.045,.14],[.01,.34]],.78+(t-1.35)*.18,.95+(t-1.35)*.06,n*t,X,8);e.at(.5,1.045,n*1.55,0,e=>e.box(.24,.018,.75,0,0,0,`#c6cdd3`).box(.024,.022,.75,-.12,0,0,xd));let[i,a,o]=fp;cf(e,[lf(i-.5,1.15,a-.02,.15,n*.34,n),lf(i-.42,1,a,.13,n*(o-.24),n)],X),Cd(e,[[.27,-.72],[.325,-.5],[.33,-.05],[.29,.38],[.22,.68]],i,a,n*o,X,24),Cd(e,[[.338,-.36],[.338,-.16]],i,a,n*o,pd,24),Cd(e,[[.24,-.66],[.255,-.75],[.285,-.75],[.312,-.6]],i,a,n*o,J,24),Cd(e,[[.02,-.5],[.25,-.5],[.245,-.7]],i,a,n*o,K,20),Cd(e,[[.313,.18],[.308,.21]],i,a,n*o,xd,24),Cd(e,[[.215,.66],[.17,.88],[.13,.86],[.12,.62]],i,a,n*o,Y,18),Cd(e,[[.1,.7],[.01,1]],i,a,n*o,J,12)}cf(e,[uf(1.3,2.4,1.66,.05),uf(2.72,1.4,1.98,.08)],pd,!1),cf(e,[uf(2.45,1.95,1.5,.15),uf(3.35,1.45,2.45,.11),uf(3.95,1.1,3.14,.08)],pd),Cd(e,[[.01,-.75],[.07,-.4],[.08,.3],[.01,.85]],4.45,3.15,0,X,12);for(let t of[-1,1]){e.rod([4,1.75,t*.05],[4.82,3.08,t*.022],.009,G,.007,4),e.mesh(new f(.2,.2,.016,22).rotateX(Math.PI/2),3.92,2.45,t*.056,G);let n=[lf(3.85,1.1,3.14,.1,t*.05,t),lf(4.5,.62,3.1,.055,t*1.7,t)];cf(e,n,X),sf(e,n,t,[.94]),tf(e,n,J),nf(e,n,[.6,.92])}}var fp=[2.62,1.5,.92];function pp(e){for(let t=0;t<14;t++)rf(e,t*Math.PI*2/14,[.06,.238],.075,J,J,.9);Cd(e,[[.005,-.13],[.075,.01]],0,0,0,X,14),e.box(.03,.06,.02,-.055,.01,0,pd)}var mp={from:-.95,to:.45,round:42,y:1.24+.55*Math.cos(.733),z:.55*Math.sin(.733)};function hp(e,t){let{from:n,to:r,round:i}=mp;if(t===1||t===-1){Ed(e,up,1.24,t,[n,r],[0,i],X,0,.03);for(let a of[n+.2,r-.26])Ed(e,up,1.24,t,[a,a+.06],[3,i-3],J,0,.038)}else for(let a of[-1,1])if(t===`hole`)Ed(e,up,1.24,a,[n,r],[0,i],K,0,.012);else{Ed(e,up,1.24,a,[n,r],[i,i+3],1,0,.016);for(let t of[n-.035,r])Ed(e,up,1.24,a,[t,t+.035],[0,i+3],1,0,.016)}}function gp(e){e.box(.4,.03,1.5,.12,-.02,0,`#c9d0d6`).box(.03,.034,1.5,.31,-.022,0,J)}function _p(e){e.cylinder(.05,.06,.62,-3.15,.16,0,J,10).rod([-3.15,.62,0],[-3.5,.78,0],.022,Y).ball(.055,-3.22,.5,0,`#fff3cf`),e.rod([-3.15,.42,0],[-3.02,.32,0],.016,Y).rod([-3.02,.32,0],[-3.15,.2,0],.016,Y),ap(e,-3.15,.15,0,.15,.09);for(let t of[-1,1])e.box(.42,.24,.022,-3.12,.56,t*.17,X),e.cylinder(.058,.07,.74,.25,.18,t*.88,J,10).rod([.25,.5,t*.88],[.25,.8,t*.42],.026,Y),e.box(.4,.42,.022,.25,.46,+t,X),e.rod([.25,.46,t*.88],[.4,.34,t*.88],.018,Y).rod([.4,.34,t*.88],[.25,.22,t*.88],.018,Y),ap(e,.25,.16,t*.88,.17,.11)}function vp(e){let t=[[.055,-3.2,-.13],[.13,-3.13,-.12],[.26,-2.88,-.08],[.37,-2.5,-.02],[.42,-2.1],[.42,1.25],[.37,1.95,.05],[.23,2.75,.17],[.07,3.4,.28]];Td(e,t,0,1,0,X,_u?22:30),ef(e,t,1,[-2.84,-1.86,.92,1.6]),Td(e,[[.03,-1.15,-.06],[.24,-.75,0,.55],[.28,.3,0,.55],[.03,1.05,-.08]],0,1.39,0,X,16),e.box(.14,.15,.02,-1.45,1.4,0,X).box(.14,.15,.02,1.15,1.4,0,X).ball(.04,.4,1.56,0,hd).ball(.04,.2,.57,0,hd);for(let n of[-1,1]){Ed(e,t,1,n,[-2.75,2.9],[94,106],md),Ed(e,t,1,n,[-2.65,2.8],[108,111],fd),Ed(e,t,1,n,[-2.66,-2.38],[2,33],vd,.05,.012),Ed(e,t,1,n,[-2.6,-2.27],[37,70],vd,.09,.012),e.rod([-2.78,.84,n*.28],[-2.92,.82,n*.33],.01,J,.006,6),Td(e,[[.02,-.75,.05],[.17,-.35,0,1.05],[.19,.3,0,1.05],[.02,.95,.08]],.14,.72,n*.33,X,14),Ed(e,[[.17,-.35,0,1.05],[.19,.3,0,1.05]],.72,n,[-.3,.3],[84,92],md,0,.01),af(e,t,1,n,Array.from({length:7},(e,t)=>-1.62+t*.38),.14,[63,81]),of(e,t,1,n,1.18,.28,[44,106]);let r=[lf(-.65,1.22,1.38,.15,n*.12,n),lf(-.48,.8,1.42,.09,n*3.55,n)];cf(e,r,X),sf(e,r,n,[.4,.7,.96]),tf(e,r,K),nf(e,r,[.7,.82,.94]);for(let t of[.75,2.05])Cd(e,[[.01,-.2],[.035,0],[.01,.24]],.42,1.31,n*t,X,8);e.box(.05,.05,.14,-.54,1.38,n*2.3,`#fff3cf`).ball(.045,-.3,1.43,n*3.55,n>0?hd:bd),e.at(-.38,1.26,n*1.35,0,e=>{Td(e,[[.115,-.74,0,1],[.17,-.6,-.01,1.08],[.2,-.25,-.02,1.12,2.3],[.18,.5,.01,1.05,2.3],[.04,1.12,.08,1]],0,0,0,X,18),Td(e,[[.17,-.6,-.01,1.08],[.2,-.25,-.02,1.12,2.3]],0,0,0,md,18,[-.44,-.3],.007),e.box(.3,.09,.2,-.5,-.24,0,X).box(.02,.06,.15,-.655,-.225,0,K),e.tube([[-.1,-.02,n*.17],[.06,-.03,n*.24],[.26,-.02,n*.25]],.055,Y,8);for(let t of[-.12,.2])Cd(e,[[.206,t-.006],[.206,t+.006]],0,0,0,xd,18)})}cf(e,[uf(1.05,1.7,1.34,.04),uf(2.05,.95,1.62,.06)],md,!1),cf(e,[uf(1.9,1.25,1.18,.12),uf(2.65,.88,2.55,.08)],md),Cd(e,[[.01,-.5],[.055,-.25],[.06,.25],[.01,.6]],3,2.55,0,X,10);for(let t of[-1,1]){e.rod([2.83,1.36,t*.04],[3.3,2.5,t*.02],.008,fd,.006,4),e.mesh(new f(.17,.17,.014,20).rotateX(Math.PI/2),2.72,1.98,t*.052,G);let n=[lf(2.6,.86,2.55,.085,t*.04,t),lf(2.85,.55,2.55,.05,t*1.28,t)];cf(e,n,X),sf(e,n,t,[.92]),tf(e,n,K),nf(e,n,[.6,.92])}}function yp(e){e.cylinder(.042,.05,.56,-2.15,.14,0,J,8).rod([-2.15,.5,0],[-2.4,.66,0],.018,Y);for(let t of[-1,1])e.box(.34,.18,.02,-2.12,.5,t*.14,X);ap(e,-2.15,.13,0,.13,.07);for(let t of[-1,1])e.rod([.14,.62,t*.4],[.18,.2,t*.62],.05,J,.045,8).rod([.4,.62,t*.38],[.18,.24,t*.6],.022,Y),ap(e,.18,.16,t*.66,.16,.075)}function bp(e){Cd(e,[[.005,-.2],[.07,-.12],[.108,.02],[.108,.06]],0,0,0,md,16);for(let t=0;t<6;t++)rf(e,t*Math.PI/3,[.07,.54],.11,K,gd)}function xp(e,t,n,r,i,a=.14){let o=(i,a,o,s)=>e.mesh(new f(i,i,a,s).rotateX(Math.PI/2),t,n,r,o);o(i,a,_d,16),o(i*.55,a+.02,J,10)}var Sp=[`#8a5a3c`,`#a06a47`,`#6f452d`];function Cp(e,t,n,r,i,a,o=`#39424f`,s=!1,c){let l=Sp[Math.abs(Math.round(t*7+r*3))%3];e.at(t,n,r,i,e=>{for(let t of[-1,1])e.box(.09,.36,.1,t*.06,0,0,o).box(.1,.05,.16,t*.06,0,.03,K);e.of(`fabric`).turned([[.11,0],[.13,.16],[.14,.27],[.05,.34]],0,.34,0,a,9),e.rod([-.14,.62,0],[-.18,.36,.03],.035,a,.03,5),s?e.rod([.14,.62,0],[.26,.88,.04],.035,a,.03,5).of(`paint`).box(.06,.06,.06,.27,.88,.04,l):e.rod([.14,.62,0],[.18,.36,.03],.035,a,.03,5),e.of(`paint`).mesh(new et(.1,2),0,.79,0,l).mesh(new sn(.108,9,6,0,Math.PI*2,0,1.45),0,.805,-.012,`#1d1512`),e.of(),c?.(e)})}var wp=e=>t=>t.box(.12,.26,.2,.27,.04,0,e).rod([.27,.3,.07],[.22,.42,.04],.01,J),Tp=`#d7e04a`;function Ep(e){Cp(e,-9.4,.09,1.8,120,Tp,`#2f4858`),Cp(e,4.4,.09,3.4,40,Tp,`#2f4858`),Cp(e,24.4,.29,-8.4,10,`#3f6f8f`,`#2f4858`),Cp(e,28.6,.09,.8,-60,Tp,`#2f4858`),Cp(e,-13.2,.24,-6.9,30,pd,`#39424f`,!1,wp(fd)),Cp(e,-16.6,.24,-7,-20,`#3b7dd8`,`#e8dcc6`,!1,wp(md)),Cp(e,-17.3,.24,-6.8,-30,`#e08aa8`,`#5b4a7a`);for(let[t,n,r]of[[-27.4,md,!0],[-26.7,`#5b8f54`,!1],[-23.2,`#3b7dd8`,!0],[-7.4,`#e0a33a`,!0],[-6.6,pd,!1],[-3.2,`#7a5fb0`,!0]])Cp(e,t,4.35,-8.75,t*9,n,`#39424f`,r);Cp(e,-11.6,.24,-16.4,160,`#5b8f54`,`#39424f`,!1,wp(pd)),Cp(e,-19.4,.24,-16.5,200,`#e0a33a`,`#39424f`,!0)}function em(e,t,n,r,i,a=!1){e.at(t,.07,n,r,e=>{e.soft(1.9,.36,.86,0,.14,0,i,.3).soft(1.05,.34,.76,.08,.44,0,vd,.35).soft(.8,.06,.7,.08,.75,0,i,.4);for(let t of[-.58,.58])for(let n of[-.4,.4])xp(e,t,.15,n,.15,.1);for(let t of[-.28,.28])e.window(.05,.08,-.95,.3,t,`side`).box(.04,.08,.14,.94,.3,t,hd);a&&e.box(.16,.12,.36,.08,.81,0,q)})}function tm(e){e.soft(1.7,.42,1,0,.16,0,gd,.2).box(1.74,.09,1.04,0,.26,0,K),e.box(.6,.06,.8,.34,.98,0,gd);for(let t of[.1,.58])for(let n of[-.34,.34])e.rod([t,.56,n],[t,.98,n],.025,Y,.025,5);Cp(e,.34,.3,0,-90,md),e.box(.05,.3,.66,.02,.56,0,vd),e.rod([-.85,.24,0],[-1.7,.2,0],.045,hd).box(.08,.12,.4,-1.72,.14,0,Y);for(let t of[-.52,.52])for(let n of[-.48,.48])xp(e,t,.22,n,.22,.16);for(let t of[-.32,.32])e.window(.05,.1,-.86,.4,t,`side`);e.ball(.06,.34,1.07,0,md)}function nm(e){e.box(3.15,.14,1.16,0,.24,0,Y),e.soft(3.1,.82,1.16,0,.34,0,hd,.16),e.box(3.14,.14,1.19,0,.64,0,gd);for(let t of[-1,1]){for(let n of[.05,.88])e.box(.68,.48,.03,n,.44,t*.58,J);e.window(.56,.34,-1.02,.94,t*.58),e.rod([-1.46,1.05,t*.58],[-1.52,1.05,t*.68],.015,Y).box(.04,.18,.08,-1.52,.96,t*.68,Y)}e.soft(1.06,.58,1.12,-.96,.82,0,hd,.18),e.tilted(.08,.42,.98,-1.49,1.06,0,.18,vd),e.box(.22,.1,.76,-.92,1.4,0,md);for(let t of[.28,.44])e.rod([0,1.2,t],[1.45,1.2,t],.018,J);for(let t=0;t<6;t++)e.rod([.12+t*.24,1.2,.28],[.12+t*.24,1.2,.44],.014,J);e.cylinder(.14,.16,.2,-.15,1.16,-.1,Y,10).rod([-.15,1.34,-.1],[-.82,1.52,-.1],.048,J);for(let t of[-.96,.18,1])for(let n of[-.58,.58])xp(e,t,.26,n,.25,.15)}function rm(e){for(let t of[-1,1])e.window(.5,.3,-1.6,.76,t*.5).box(.06,.2,.05,-2.02,.7,t*.6,K).window(.05,.11,-2.07,.42,t*.36,`side`),e.box(2.5,.05,.07,.45,.42,t*.48,gd),e.box(.04,.1,.12,1.64,.34,t*.36,hd);e.of(`metal`).tube([[1.3,.55,.52],[1.45,.7,.52],[1.3,.85,.52],[1.15,.7,.52],[1.3,.56,.52]],.045,K).of();for(let t of[-.16,.16])e.rod([1.78,.35,t],[1.78,1.45,t],.02,J,.02,5);for(let t=0;t<5;t++)e.rod([1.78,.5+t*.2,-.16],[1.78,.5+t*.2,.16],.015,J,.015,5);e.box(3.8,.14,.94,-.25,.22,0,Y),e.soft(1.12,.88,1,-1.5,.28,0,X,.2),e.box(.08,.34,.88,-2.06,.74,0,vd),e.box(.18,.08,.46,-1.5,1.16,0,md),Cd(e,[[.04,-1.26],[.45,-1.08],[.48,1.08],[.04,1.26]],.48,.94,0,X,20),Cd(e,[[.492,-.24],[.492,.24]],.48,.94,0,hd,20),e.box(2.1,.04,.24,.48,1.43,0,Y);for(let t of[-1.5,.08,1.18])for(let n of[-.5,.5])xp(e,t,.23,n,.22,.13)}function im(e){for(let t of[-1,1])e.box(.05,.24,.08,-1.82,.86,t*.64,K).window(.05,.12,-1.77,.52,t*.4,`side`).box(.04,.12,.12,1.76,.5,t*.42,hd);e.box(.56,.86,.02,1.22,.3,.575,vd).box(.03,.86,.03,1.22,.3,.585,J),e.soft(3.5,1.14,1.14,0,.24,0,X,.18),e.box(3.53,.22,1.16,0,.46,0,fd);for(let t of[-1,1])for(let n=0;n<4;n++)e.window(.62,.42,-1.05+n*.72,.78,t*.57);e.box(.08,.46,.98,-1.75,.76,0,vd),e.box(1.1,.12,.68,.3,1.38,0,q);for(let t of[-1.08,1.08])for(let n of[-.56,.56])xp(e,t,.23,n,.22,.13)}function am(e){e.box(1.58,.12,.74,0,.14,0,X);for(let[t,n]of[[-.55,.35],[.55,.35],[-.55,-.35],[.55,-.35]])xp(e,t,.14,n,.13,.08);for(let t=0;t<8;t++)e.box(.18,.05,.58,.62-t*.17,.24+t*.125,0,J);e.box(.42,.08,.64,-.72,1.18,0,J);for(let t of[-.31,.31])e.box(.04,.24,.04,-.9,1.24,t,gd),e.rod([.66,.26,t],[.66,.58,t],.025,gd),e.rod([-.72,1.24,t],[-.72,1.58,t],.025,gd),e.rod([.66,.56,t],[-.72,1.56,t],.025,gd)}function om(e){Cp(e,.3,.32,0,-90,Tp);for(let t of[-.22,.22])e.window(.05,.09,-.585,.32,t,`side`);e.soft(1.14,.44,.68,0,.14,0,gd,.18),e.box(.56,.44,.6,-.12,.56,0,Y),e.window(.42,.28,-.12,.62,.31),e.ball(.065,-.12,1.04,0,md);for(let[t,n]of[[-.36,.34],[.36,.34],[-.36,-.34],[.36,-.34]])xp(e,t,.14,n,.14,.08);for(let t of[1.46,2.86,4.26]){e.rod([t-.72,.2,0],[t-.48,.2,0],.025,Y),e.box(.98,.08,.62,t,.16,0,J);for(let[n,r]of[[-.46,.28],[.46,.28],[-.46,-.28],[.46,-.28]])e.rod([t+n,.24,r],[t+n,.74,r],.02,Y);e.box(1.02,.05,.64,t,.74,0,Y),e.box(.32,.24,.44,t-.22,.24,.02,fd).box(.33,.25,.04,t-.22,.24,.12,sd),e.box(.28,.22,.4,t+.16,.24,-.02,pd).box(.29,.23,.04,t+.16,.24,-.1,q),e.box(.26,.16,.34,t-.04,.48,0,G);for(let[n,r]of[[-.32,.28],[.32,.28],[-.32,-.28],[.32,-.28]])xp(e,t+n,.11,r,.11,.06)}}function sm(e,t,n){e.box(.56,.22,.56,t,0,n,ed).cylinder(.22,.26,.28,t,.22,n,Y,10),e.cylinder(.07,.14,7.1,t,.5,n,od,10),e.rod([t-.75,7.55,n],[t+.75,7.55,n],.045,Y);for(let r of[-.55,0,.55])e.box(.36,.22,.24,t+r,7.58,n+.14,Y),e.window(.3,.16,t+r,7.6,n+.27)}function cm(e,t,n,r,i,a){for(let[o,s,c,l]of{0:[[-.85,0,.24,.96],[.85,0,.24,.96],[0,-.38,1.88,.22],[0,.38,1.88,.22]],9:[[-.85,0,.24,.96],[.02,0,.22,.96],[.85,0,.24,.96],[.42,-.38,1.04,.22],[0,.38,1.88,.22]],2:[[-.85,0,.24,.96],[0,0,.22,.96],[.85,0,.24,.96],[.42,.38,1.02,.22],[-.42,-.38,1.02,.22]],7:[[.85,0,.24,.96],[0,.38,1.88,.22]]}[t])e.box(c,.025,l,n+o*a,r,i+s*a,q)}var lm={from:-41,to:83,z:19.2},um={prop:[-24.6,-1.5],jet:[-5.2,-.7],liner:[11,3.4]},dm=11.4,fm={z0:lm.z-5.05,z1:lm.z+5.05};function pm(e){let{from:t,to:n,z:r}=lm,[i,a]=[(t+n)/2,n-t];df(e,a+2.4,11.4,.9,.09,i,0,r,ld),e.box(a,.12,9,i,0,r,cd),e.cylinder(8.2,8.2,.1,n-6,0,r,ld,40).cylinder(7.4,7.4,.122,n-6,0,r,cd,40);for(let t of[-4.1,4.1])e.box(a-18,.025,.2,i-6.5,.12,r+t,q);for(let i of[t+4,n-18])for(let t of[-3.1,-2.25,-1.4,-.55,.55,1.4,2.25,3.1])e.box(3.2,.025,.44,i,.12,r+t,q);cm(e,`0`,t+8.4,.12,r-.82,1),cm(e,`9`,t+8.4,.12,r+.82,1),cm(e,`2`,n-22.4,.12,r+.82,-1),cm(e,`7`,n-22.4,.12,r-.82,-1);for(let i of[t+16,n-30])for(let t of[-2.05,2.05])e.box(4.4,.025,.76,i,.12,r+t,q);for(let i=t+13;i<n-26;i+=5.76)e.box(3,.025,.32,i,.12,r,q);for(let t=0;t<20;t++){let i=t/20*Math.PI*2;e.at(n-6+Math.cos(i)*3.6,.122,r+Math.sin(i)*3.2,-i*180/Math.PI+90,e=>e.box(.8,.02,.16,0,0,0,gd))}for(let t=0;t<34;t++){let i=t%2?1:-1;e.box(2.5+e.random()*6,.004,.1+e.random()*.1,n-24-e.random()*16,.1225+t*2e-4,r+i*(.95+e.random()*.7),`#22252b`)}for(let r=t+2;r<=n-14;r+=6)for(let t of[fm.z0,fm.z1])e.cylinder(.09,.11,.1,r,.08,t,Y,6).cylinder(.035,.04,.22,r,.18,t,gd,6).box(.11,.11,.11,r,.38,t,q);for(let t=0;t<4;t++)e.box(.42,.22,.34,n-32+t*.85,.2,r+6.6,md).box(.05,.14,.05,n-32+t*.85,.08,r+6.6,Y);for(let t=0;t<5;t++){let i=n+3+t*3.2;e.box(.1,.5,3.4-t*.2,i,.02,r,Y);for(let n of[-1.4,-.7,0,.7,1.4])e.box(.14,.12,.14,i,.5,r+n*(1-t*.06),q)}}function mm(e){let t=lm.z;df(e,70.4,29,2.2,.09,1.8,0,-3.1,ud);for(let t=-28;t<=34;t+=6.2)e.box(.06,.004,17.4,t,.09,2.4,`#8b867c`);for(let t of[-1.4,4.4])e.box(68,.004,.06,1.8,.09,t,`#8b867c`);df(e,38,3.6,1.4,.07,-14,0,-19.2,dd);for(let t=-30;t<=2;t+=3.4)e.box(1.5,.02,.14,t,.075,-19.2,q);df(e,15,7.4,.9,.07,12.4,0,-20.4,dd);for(let t=0;t<6;t++)e.box(.09,.02,2.5,6.9+t*2.2,.075,-22.2,q);pm(e);for(let[n]of Object.values(um)){ff(e,n,11.1,t-4.4,5,0,.1,cd),e.box(.22,.025,t-dm-1,n,.105,(dm+t)/2-1.6,gd),e.box(4.2,.025,.16,n,.105,t-5.9,gd);for(let r=-1.8;r<=1.81;r+=.72)e.box(.42,.025,.12,n+r,.105,t-6.2,gd);for(let t of[-.36,.36])e.cylinder(.03,.03,.22,n-3.7+t,.09,13.2,Y,6);e.box(1.02,.38,.14,n-3.7,.26,13.2,hd).box(.84,.18,.16,n-3.7,.36,13.2,q)}e.box(62,.025,.2,-1,.1,9.4,gd);for(let[t,n,r]of[[um.prop[0],-4.8,7.6],[um.jet[0],-5.8,9.6],[um.liner[0],-4.2,16]]){e.box(.18,.025,dm-n,t,.1,(dm+n)/2,gd).box(1.8,.025,.18,t,.1,n,gd);for(let n of[-1,1])e.box(.1,.02,10.4,t+n*r/2,.095,1.6,hd);for(let[n,i]of[[-r/2+.4,6.4],[r/2-.4,6.4]])e.turned([[.2,0],[.2,.05],[.13,.05],[.09,.22]],t+n,.09,i,md,8).turned([[.092,0],[.07,.1]],t+n,.31,i,q,8).turned([[.07,0],[.02,.16]],t+n,.41,i,md,8)}for(let t=0;t<26;t++){let[n,r]=Object.values(um)[t%3],i=.16+e.random()*.42;e.cylinder(i,i,.004,n+(e.random()-.5)*5,.0905+t*3e-4,r+(e.random()-.4)*7,t%2?`#87827a`:`#7b766e`,11)}for(let n=0;n<95;n++){let r=e.random()>.4,i=r?lm.from+e.random()*(lm.to-lm.from):-32+e.random()*66,a=r?t+6.6+e.random()*2.2:12+e.random()*1.4;(r||!Object.values(um).some(([e])=>Math.abs(i-e)<5))&&e.of(`leaf`).fronds(4,.22+e.random()*.14,.032,i,.08,a,n%3?`#6d9443`:`#8aae54`,1.3).of()}for(let n=lm.from;n<=lm.to-14;n+=4)e.cylinder(.035,.035,.95,n,.02,t+9.6,od,5);for(let n of[.35,.65,.92])e.rod([lm.from,n,t+9.6],[lm.to-15,n,t+9.6],.014,od,.014,4);for(let t of[-27.5,-2.5])wl(e,t,.08,-17.1,.95);let n=(t,n,r,i)=>{e.at(t,.06,n,t*29,e=>{e.of(`wood`).tube([[0,-.1,0],[.05,.8*r,.03],[-.04,1.6*r,0]],.22*r,W,10);for(let t=0;t<4;t++){let n=t*1.57+.3;e.rod([0,.35*r,0],[Math.cos(n)*.5*r,-.05,Math.sin(n)*.5*r],.08*r,W,.04*r,6)}for(let[t,n,i]of[[.9,2.3,.35],[-.88,2.25,.28],[.1,2.4,-.85]])e.rod([0,1.3*r,0],[t*r,n*r,i*r],.11*r,W,.06*r,6);e.of(),e.bush(1.15*r,0,2.8*r,0,ml,110,i,.76,1).bush(.92*r,.88*r,2.45*r,.35*r,hl,85,i,.76,1).bush(.9*r,-.86*r,2.4*r,.3*r,ml,82,i,.76,1).bush(.88*r,.1*r,2.5*r,-.85*r,hl,80,i,.78,1)})};n(-33.8,-16.8,.95,G),n(1.8,-16.2,.92,bl)}var hm=[xf-.55,16.95,Sf+.15];function gm(e){for(let t of[-2,-1,0,1,2]){let n=t*.42,r=t*t*.045;e.at(n,0,r,-t*11,e=>{e.box(.44,.68,.05,0,-.34,0,X),e.box(.45,.08,.07,0,.28,0,md),e.box(.45,.08,.07,0,-.34,0,md)})}e.rod([-.38,-.1,.04],[0,-.05,.72],.022,Y),e.rod([.38,-.1,.04],[0,-.05,.72],.022,Y),e.box(.14,.14,.16,0,-.12,.72,md)}var _m=[-14.8,-11.5],vm=[{text:`SAHAN INTERNATIONAL`,at:[_m[0],3.86,_m[1]+5.79],size:[6.4,.6],colour:`#fff3d8`},{text:`SAHAN INTERNATIONAL`,at:[_m[0],3.86,_m[1]-5.79],size:[6.4,.6],colour:`#fff3d8`,turn:180},...Object.values(um).map(([e,t],n)=>({text:String(n+1),at:[e-1.7,.125,t+5.4],size:[1.5,1.7],colour:`#e6b238`,lying:!0})),{text:`HANGAR 1`,at:[21.6,4.85,-7.13],size:[4.2,.86],colour:`#246f78`}];function ym(e){let[t,n]=[-9.2,-5.4];e.cylinder(.34,.28,.42,t,.09,n,pd,12);for(let[r,i,a]of[[.95,.5,.95],[.75,1.05,.9],[.54,1.6,.8],[.32,2.1,.62]])e.of(`leaf`).cylinder(.04,r,a,t,i,n,`#2f6f45`,11).of();for(let r=0;r<22;r++){let[i,a]=[r/22,r*2.4];e.of(`gloss`).mesh(new et(.075,1),t+Math.cos(a)*.82*(1-i),.72+i*1.85,n+Math.sin(a)*.82*(1-i),[G,pd,`#3b7dd8`,q][r%4]).of()}e.of(`gloss`).mesh(new o(.17),t,2.85,n,G).of()}var bm=[37.6,3.35,7.6];function xm(e){e.rod([0,.1,0],[.22,.1,0],.02,Y);for(let[t,n,r,i,a]of[[.23,.19,0,.56,md],[.19,.14,.56,1.1,q],[.14,.09,1.1,1.62,md]])Cd(e,[[t,r],[n,i]],.2,.02-r*.07,0,a,14)}var Sm=-1.82,Cm={x:-15,wide:2.6,to:27},wm={x:-11.9,z:15},Tm={x:-18.9,z:16.5},Em={x:8,z:2.7},eh=[2,12.4],th=[[-5,37.5],[43,25]],nh=(e,t)=>e>-66&&e<-48&&t>17.5&&t<66,rh=`#b7b0a2`,ih=`#d6cfbf`,ah=`#8b8578`,oh=`#7f7b74`,sh=`#969187`,ch=`#e6b238`,lh=`#dc6a2c`,uh=`#24272c`,dh=`#f2e6cf`,fh=`#a87547`,ph=`#c9ced0`,mh=`#7d868c`,hh=`#9a3529`,gh=`#24425e`,Z=`#3a4148`,_h=`#2da85c`,vh=[`#b8433a`,`#246f78`,`#d9a441`,`#3b5f8a`,`#cfc8b8`,`#5b8f54`,`#dc6a2c`,`#6d5a86`],yh={bevel:.03,plain:.3,colours:{[rh]:`stone`,[ih]:`stone`,[ah]:`stone`,[oh]:`stone`,[sh]:`stone`,[uh]:`stone`,[dh]:`plaster`,[H]:`plaster`,[fl]:`tiles`,[fh]:`wood`,[U]:`wood`,[W]:`wood`,[Z]:`metal`,[J]:`metal`}};function bh(e,{length:t,beam:n,deck:r,stern:i=.72,bow:a=.62,rake:o=1.6,side:s,band:c=hh,top:l}){let{smoothstep:u}=B,d=e=>{let t=i+(1-i)*u(e,0,.22),r=e>a?Math.max(.012,(1-((e-a)/(1-a))**2.1)**.86):1;return n/2*t*r},f=(e,n)=>-t/2+t*e+o*u(e,.72,1)*(n/r(1)),p=[0,.03,.09,.18,.3,.44,.56,.64,.72,.79,.85,.9,.94,.97,.99,1],m=(e,t,n=0)=>p.map(i=>{let a=d(i)+n,o=.08+.42*u(i,.6,1),s=e=>[a*(1-o*(1-Math.max(-.6,e/r(i)))),e,f(i,e)],c=[0,.33,.66,1].map(n=>s(B.lerp(e(i),t(i),n))),l=c.map(([e,t,n])=>[-e,t,n]).reverse(),[p,m,h,g]=[c[3],l[0],l[3],c[0]];return[...c,[p[0]-.004,p[1],p[2]],[m[0]+.004,m[1],m[2]],...l,[h[0]+.004,h[1],h[2]],[g[0]-.004,g[1],g[2]]]}).reverse();return e.of(`paint`).loft(m(()=>.16,r),s).loft(m(()=>-.7,()=>.18,.012),c).of(),e.of(`paint`).loft(p.map(e=>{let[t,n,i]=[Math.max(.01,d(e)-.09),r(e)+.012,f(e,r(e))-.05];return[[t,n,i],[-t,n,i],[-t,n-.03,i],[t,n-.03,i]]}).reverse(),l).of(),{half:d,along:f,deck:r,edge:(e,t)=>{let n=.08+.42*u(e,.6,1);return[d(e)*(1-n*(1-Math.max(-.6,t/r(e)))),t,f(e,t)]}}}function xh(e,t,n,r,i,a=.004,o=.985,s=_u?12:22){for(let c of[-1,1]){let l=e=>{let i=a+(o-a)*(1-(1-e/s)**1.5),[l,u,d]=t.edge(i,n(i));return[c*(l+r*.3),u,d]};for(let t=0;t<s;t++)e.rod(l(t),l(t+1),r,i,r,5)}}function Sh(e,t,n,r){let[i,a]=[e.edge(t-.01,n),e.edge(t+.01,n)],o=B.radToDeg(Math.atan2(i[0]-a[0],a[2]-i[2]));for(let e of[-1,1])r([e*(i[0]+a[0])/2,n,(i[2]+a[2])/2],e>0?-o:180+o,e)}var Ch=(e,t,n,r,i=1)=>{for(let a of[-.11,.11])e.cylinder(.05*i,.05*i,.2*i,t,n,r+a*i,Z,8).cylinder(.065*i,.065*i,.03*i,t,n+.18*i,r+a*i,Z,8);e.box(.16*i,.03*i,.42*i,t,n,r,Z)},wh=(e,t,n,r,i,a=.13)=>e.at(t,n,r,i,e=>{e.mesh(new R(a,a*.3,7,18),0,0,0,lh);for(let t=0;t<4;t++)e.mesh(new R(a,a*.33,6,3,.36).rotateZ(Math.PI/2*t+.6),0,0,0,H)}),Th=(e,[t,n,r],i,a,o=ph,s=.2,c=0)=>e.at(t,n,r,a,e=>{for(let t of[-1,1])e.rod([t*s/2,0,c],[t*s/2,i,0],.012,o,.012,4);let t=Math.max(2,Math.round(i/(_u?.28:.13)));for(let n=1;n<t;n++)e.box(s,.014,.03,0,i*n/t,c*(1-n/t),o)}),Eh=(e,t,n,r,i,a=`#c9a869`)=>{for(let o=0;o<3;o++)e.mesh(new R(i*(1-o*.12),i*.16,5,14).rotateX(Math.PI/2),t,n+i*.16+o*i*.26,r,a)};function eg(e,t,n,r,i,a=14,o=.34){for(let s of[-1,1]){let c=Array.from({length:a+1},(e,i)=>{let o=n+(r-n)*i/a;return[s*(t.half(o)-.05),t.deck(o),t.along(o,t.deck(o))]});c.forEach(([t,n,r],a)=>{e.rod([t,n,r],[t,n+o,r],.012,i,.012,4);let s=c[a+1];if(s)for(let a of[.5,1])e.rod([t,n+o*a,r],[s[0],s[1]+o*a,s[2]],.011,i,.011,4)})}}var tg=(e,t,n,r,i,a=0)=>e.at(t,n,r,a,e=>{e.of(`paint`).box(2.44,.98,.98,0,0,0,i);for(let t=0;t<7;t++)for(let n of[-1,1])e.box(.1,.84,.03,-1.02+t*.34,.07,n*.5,i);for(let t of _u?[-.22,.22]:[-.36,-.14,.14,.36])e.box(.03,.86,.03,1.235,.06,t,q);if(!_u){for(let t of[-1.18,1.18])for(let n of[-.46,.46])e.box(.09,.99,.09,t,0,n,i).box(.12,.07,.11,t,0,n,mh).box(.12,.07,.11,t,.925,n,mh);e.box(.012,.86,.018,1.222,.06,0,Z).box(.012,.13,.26,1.226,.72,.25,q).box(.5,.17,.012,.78,.68,.518,q).box(.5,.17,.012,-.78,.68,-.518,q)}e.of()});function ng(e){let t=bh(e,{length:25,beam:4.3,deck:e=>1.35+.55*Math.max(0,(e-.75)/.25)**1.6+.12*Math.max(0,1-e*6),stern:.86,bow:.74,rake:1.2,side:gh,top:`#7a5548`});eg(e,t,.8,.985,q,8),eg(e,t,.012,.79,q,_u?14:26,.28),e.of(`paint`),rg(e,t);for(let t=0;t<6;t++)e.box(3.9,.1,.12,0,1.36,-5.6+t*2.6-.12,`#5e3f36`);[1,2,2,2,1].forEach((t,n)=>{let r=-4.4+n*2.6;for(let i=0;i<3;i++)for(let a=0;a<t;a++)tg(e,-1.18+i*1.18,1.46+a,r,vh[(n*5+i*3+a*7)%vh.length],90)}),ig(e),e.of()}function rg(e,t){if(xh(e,t,()=>.24,.028,`#e9e4d4`),xh(e,t,e=>t.deck(e)-.03,.04,gh),xh(e,t,e=>t.deck(e)-.34,.018,`#31536f`,.02,.96),!_u)for(let n=1;n<14;n++)Sh(t,n/15,.7,([t,n,r],i)=>e.at(t,n,r,i,e=>e.box(.012,.82,.014,.002,-.4,0,`#1d364e`)));for(let n=0;n<6;n++)Sh(t,.075+n*.03,.98,([t,n,r],i)=>e.at(t,n,r,i,e=>e.mesh(new R(.085,.02,6,14).rotateY(Math.PI/2),.02,0,0,J).mesh(new f(.075,.075,.02,14).rotateZ(Math.PI/2),.015,0,0,1,!0)));for(let n of[.03,.5,.93])Sh(t,n,.32,([t,r,i],a)=>e.at(t,r,i,a,e=>{for(let t=0;t<5;t++)e.box(.02,.03,t%2?.08:.15,.03+(n>.9?t*.02:0),t*.09,0,q)}));Sh(t,.555,.62,([t,n,r],i)=>e.at(t,n,r,i,e=>e.mesh(new R(.1,.014,5,18).rotateY(Math.PI/2),.012,0,0,q).box(.02,.02,.32,.012,-.01,0,q))),Sh(t,.925,1.12,([t,n,r],i)=>e.at(t,n,r,i,e=>e.cylinder(.15,.15,.04,0,.2,0,Z,12).box(.09,.5,.07,.07,-.26,0,Z).rod([.09,-.26,-.21],[.09,-.08,-.26],.05,Z,.02,6).rod([.09,-.26,.21],[.09,-.08,.26],.05,Z,.02,6).box(.1,.09,.44,.09,-.31,0,Z)));for(let n of[-1,1]){e.at(n*.62,t.deck(.9)-.04,9.45,0,e=>{e.box(.62,.08,.5,0,0,0,`#3f7a56`).mesh(new f(.15,.15,.42,14).rotateZ(Math.PI/2),0,.24,0,`#3f7a56`);for(let t of[-.22,0,.22])e.mesh(new f(.2,.2,.03,14).rotateZ(Math.PI/2),t,.24,0,Z);for(let t=0;t<6;t++)e.mesh(new R(.045,.014,4,7).scale(1,1,1.5).rotateX(t%2?0:Math.PI/2),0,.08-t*.008,.3+t*.09,Z)}),Ch(e,n*1.35,t.deck(.84),8.3,1.2),Ch(e,n*.82,t.deck(.94),10.8),Ch(e,n*1.72,t.deck(.02),-11.7,1.2),Eh(e,n*1.1,t.deck(.86),9,.17),e.tilted(1.7,.42,.05,n*.8,1.72,7.95,.25,gh),e.rod([n*1.93,1.5,-6.8],[n*1.93,1.5,7.4],.035,`#a8432f`,.035,6).rod([n*1.84,1.47,-6.8],[n*1.84,1.47,7.4],.022,ph,.022,5);for(let t=-6;t<7.4;t+=2.6)e.cylinder(.05,.05,.1,n*1.93,1.5,t,`#3f7a56`,8).cylinder(.14,.18,.05,n*1.9,1.36,t-.9,Z,10)}Th(e,[0,1.85,10.95],1.3,0,ph,.18),e.cylinder(.2,.2,.03,0,3.1,10.72,ph,10).ball(.055,0,3.24,10.78,`#fff3cf`).cylinder(.12,.14,.3,.9,1.76,8.6,ih,10).mesh(new sn(.17,10,6,0,Math.PI*2,0,Math.PI/2),.9,2.06,8.6,ih);let n=[1,2,2,2,1];for(let t=0;t<=5;t++){let r=-4.4+t*2.6-1.3,i=1.42+Math.max(n[t-1]??1,n[t]??1)*.92;for(let t of[-1.77,-.59,.59,1.77])e.box(.055,i-1.36,.05,t,1.36,r,`#b9583e`);if(e.box(3.62,.05,.07,0,i,r,`#b9583e`).box(3.62,.03,.05,0,2.38,r,`#b9583e`),!_u)for(let t of[-1.18,0,1.18])for(let n of[-1,1])e.rod([t-n*.42,1.44,r+.035],[t+n*.42,2.36,r+.035],.01,ph,.01,4)}}function ig(e){e.box(3.7,1,3,0,1.38,-8.7,q).box(3.4,.9,2.5,0,2.38,-8.6,q).box(3.2,.9,2.2,0,3.28,-8.5,q).box(4.5,.1,1.5,0,4.16,-8,ih).box(3,.82,1.8,0,4.24,-8.4,q).box(3.3,.09,2.1,0,5.06,-8.4,mh);let t=(t,n,r,i)=>{e.box(t,.05,i,0,n,r,ih);let a=[[t/2-.04,n,r+i/2-.04],[t/2-.04,n,r-i/2+.04],[-t/2+.04,n,r-i/2+.04],[-t/2+.04,n,r+i/2-.04]];a.forEach((t,r)=>{let i=a[(r+1)%4],o=Math.round(Math.hypot(i[0]-t[0],i[2]-t[2])/(_u?.9:.45));for(let r=0;r<o;r++)e.rod([t[0]+(i[0]-t[0])*r/o,n,t[2]+(i[2]-t[2])*r/o],[t[0]+(i[0]-t[0])*r/o,n+.3,t[2]+(i[2]-t[2])*r/o],.011,H,.011,4);for(let r of[.16,.3])e.rod([t[0],n+r,t[2]],[i[0],n+r,i[2]],.011,H,.011,4)})};t(4,2.36,-8.75,3.3),t(3.8,3.26,-8.65,2.9);let n=(t,n,r,i,a,o)=>{o?e.box(.03,a+.09,i+.09,t,n-.045,r,mh).window(i,a,t+o*.012,n,r,`side`):e.box(i+.09,a+.09,.03,t,n-.045,r,mh).window(i,a,t,n,r+.012)};for(let[e,t]of[[1.75,-7.2],[2.68,-7.35],[3.58,-7.4]])for(let r of[-1.05,-.35,.35,1.05])n(r,e,t,.36,.28,0);for(let e=0;e<6;e++)n(-1.2+e*.48,4.48,-7.5,.4,.4,0);for(let t of[-1,1]){for(let[e,r,i]of[[1.75,1.85,4],[2.68,1.7,4],[3.58,1.6,3]])for(let a=0;a<i;a++)n(t*r,e,-7.75-a*.52,.28,.26,t);for(let e=0;e<3;e++)n(t*1.5,4.48,-7.85-e*.5,.42,.38,t);e.box(.72,.34,.04,t*1.87,4.26,-7.28,q).box(.04,.34,1.4,t*2.23,4.26,-7.98,q).cylinder(.05,.06,.34,t*1.9,4.26,-7.6,Z,8).box(.12,.16,.24,t*2.28,4.3,-7.5,t>0?`#e8352a`:`#2bd17a`).box(.16,.03,.3,t*2.28,4.47,-7.5,Z),e.rod([t*2.05,3.32,-8.6],[t*2.05,4.16,-8.4],.03,ph,.03,5),e.box(.03,.72,.36,t*1.86,1.4,-10,`#8f5a3c`).cylinder(.018,.018,.03,t*1.885,1.74,-9.9,ph,6).box(.03,.66,.34,t*1.71,2.41,-9.68,`#8f5a3c`),Th(e,[t*1.2,1.38,-10.42],.98,t*90,ph,.28,.62),Th(e,[+t,2.41,-10.06],.86,t*-90,ph,.26,.5),Th(e,[t*1.1,3.31,-9.62],1.76,180,ph,.2),wh(e,t*1.64,3.62,-9.4,90),wh(e,t*.7,2.06,-7.17,0,.11);for(let n of[-7.35,-7.75])e.mesh(new f(.11,.11,.32,12).rotateX(Math.PI/2),t*1.8,3.42,n-.4,H);e.at(t*2,2.62,-9.75,0,e=>{e.mesh(new sn(1,16,10).scale(.23,.24,.72),0,.12,0,lh).mesh(new sn(1,12,8).scale(.17,.15,.3),0,.3,-.18,`#e8874a`).mesh(new R(1,.03,5,26).scale(.235,.73,1).rotateX(Math.PI/2),0,.14,0,H).box(.02,.07,.36,t*.165,.28,-.16,Z);for(let n of[-.5,.5])e.tube([[-t*.3,-.2,n],[-t*.24,.5,n],[-t*.02,.62,n]],.026,H,8).rod([0,.62,n],[0,.26,n],.008,Z,.008,3)})}e.box(.5,.05,.5,0,5.9,-8.5,mh).rod([0,5.1,-8.5],[0,7,-8.5],.055,ph,.025,8).rod([-.4,5.1,-8.8],[0,6,-8.5],.025,ph,.025,5).rod([.4,5.1,-8.8],[0,6,-8.5],.025,ph,.025,5).rod([-.62,6.35,-8.5],[.62,6.35,-8.5],.018,mh,.018,5),e.cylinder(.06,.06,.12,0,5.95,-8.3,Z,8).box(.95,.09,.08,0,6.07,-8.3,q).box(.6,.07,.07,0,6.6,-8.42,q).ball(.05,0,7.02,-8.5,`#fff3cf`);for(let[t,n,r]of[[-1.1,-8.9,.2],[1.1,-8.9,.15]])e.cylinder(.06,.08,.2,t,5.15,n,ph,8).globe(r,t,5.35+r*.8,n,H);e.cylinder(.05,.07,.24,0,5.15,-7.7,`#c79a45`,8);for(let t of[-1.4,1.4])e.rod([t,5.15,-7.6],[t,6.3,-7.7],.01,ph,.006,4);e.box(1.5,.6,1,0,1.38,-10.75,q).rod([0,1.9,-10.68],[0,5.3,-10.7],.5,gh,.46,24).rod([0,4.3,-10.7],[0,4.85,-10.7],.495,ch,.49,24).rod([0,5.12,-10.7],[0,5.36,-10.7],.49,Z,.48,24);for(let[t,n]of[[-.17,-10.6],[.17,-10.6],[0,-10.88]])e.cylinder(.08,.08,.3,t,5.3,n,Z,10).cylinder(.06,.06,.01,t,5.6,n,`#0e1012`,10);for(let t of[-1,1]){e.mesh(new f(.17,.17,.02,6).rotateZ(Math.PI/2),t*.495,4.58,-10.7,gh);for(let n=0;n<4;n++)e.box(.02,.035,.34,t*.495,2.6+n*.08,-10.7,Z)}Th(e,[0,1.98,-11.22],3.1,180,ph,.2),e.box(.7,.07,.4,0,1.46,-11.85,Z).mesh(new f(.14,.14,.5,12).rotateZ(Math.PI/2),0,1.66,-11.85,`#3f7a56`);for(let t of[-1,1])Eh(e,t*1.2,1.46,-11.3,.19),e.cylinder(.09,.1,.34,t*1.5,1.42,-10.6,q,10).mesh(new sn(.15,10,8),t*1.5,1.82,-10.56,q).mesh(new f(.11,.11,.03,12).rotateX(Math.PI/2),t*1.5,1.83,-10.42,Z);e.scaled(.62,e=>{Cp(e,2.3/.62,1.42/.62,7.6/.62-1,60,lh,`#2f4858`),Cp(e,-1.95/.62,4.27/.62,-7.7/.62,0,H,`#26384f`,!0),Cp(e,.9/.62,1.42/.62,-11.6/.62,-120,lh,`#2f4858`)})}var ag=[[0,2.46,6],[0,2.46,-4.4]];function og(e,t){let n=bh(e,{length:4.4,beam:1.75,deck:e=>.42+.34*e**2,stern:.82,bow:.42,rake:.35,side:K,band:hh,top:`#8a5b48`});e.of(`paint`),xh(e,n,e=>n.deck(e)-.02,.045,uh),xh(e,n,()=>.2,.014,q),xh(e,n,e=>n.deck(e)-.11,.016,t,.02,.95),e.box(1.05,.62,1.7,0,.5,.35,q).box(1.07,.07,1.72,0,.56,.35,t).box(1.2,.045,1.9,0,1.1,.36,ih).box(.86,.6,.9,0,1.12,.55,q).box(1.04,.05,1.1,0,1.72,.55,t).box(.94,.04,1,0,1.77,.55,q);for(let t of[-.28,0,.28])e.box(.27,.35,.03,t,1.265,1,mh).window(.22,.3,t,1.29,1.01).box(.25,.3,.02,t,1.27,.1,mh);for(let r of[-1,1]){for(let t of[.82,.52])e.box(.03,.35,.29,r*.43,1.265,t,mh).window(.24,.3,r*.44,1.29,t,`side`);e.box(.03,.5,.2,r*.432,1.14,.22,`#8f5a3c`).box(.03,.5,.26,r*.53,.55,-.2,`#8f5a3c`).cylinder(.014,.014,.03,r*.55,.8,-.12,ph,6);for(let t of[.22,.6,.98])e.mesh(new R(.075,.016,6,14).rotateY(Math.PI/2),r*.53,.85,t,J).mesh(new f(.068,.068,.02,14).rotateZ(Math.PI/2),r*.532,.85,t,1,!0);wh(e,r*.5,1.33,-.02,0,.09),e.box(.09,.09,.14,r*.52,1.6,.92,r>0?`#e8352a`:`#2bd17a`);for(let t=0;t<5;t++)e.rod([r*.58,1.14,-.55+t*.4],[r*.58,1.34,-.55+t*.4],.009,ph,.009,4);e.rod([r*.58,1.34,-.55],[r*.58,1.34,1.05],.009,ph,.009,4).rod([r*.58,1.24,-.55],[r*.58,1.24,1.05],.007,ph,.007,4),e.cylinder(.12,.13,.75,r*.3,1.14,-.32,t,14).cylinder(.125,.125,.1,r*.3,1.72,-.32,q,14).cylinder(.13,.13,.12,r*.3,1.86,-.32,Z,14).cylinder(.055,.055,.12,r*.3,1.95,-.32,Z,8),Ch(e,r*.62,n.deck(.2)+.01,-1.2,.7),Ch(e,r*.36,n.deck(.86)+.01,1.62,.7)}eg(e,n,.55,.97,ph,7,.24),Th(e,[.38,.5,-.5],.64,180,ph,.18,.2),e.rod([0,1.78,.3],[0,2.85,.24],.03,ph,.015,6).rod([-.22,2.42,.27],[.22,2.42,.27],.012,ph,.012,5).cylinder(.05,.05,.08,0,2.08,.42,Z,8).box(.44,.055,.05,0,2.16,.42,q);for(let t of[2.5,2.64,2.78])e.ball(.03,0,t,.29,`#fff3cf`);e.cylinder(.05,.06,.08,.32,1.8,.9,Z,8).mesh(new f(.075,.06,.12,12).rotateX(Math.PI/2),.32,1.94,.94,Z).mesh(new f(.066,.066,.02,12).rotateX(Math.PI/2),.32,1.94,1.005,1,!0).cylinder(.05,.06,.1,-.3,1.8,.8,`#a8432f`,8).rod([-.3,1.93,.78],[-.3,2.04,1.12],.035,`#a8432f`,.022,8).rod([.36,1.8,.2],[.36,2.7,.14],.007,ph,.004,4),e.box(.6,.06,.4,0,.45,-1.02,Z).mesh(new f(.15,.15,.36,14).rotateZ(Math.PI/2),0,.66,-1.02,`#c9a869`);for(let t of[-1,1])e.mesh(new f(.21,.21,.04,14).rotateZ(Math.PI/2),t*.2,.66,-1.02,ch);e.cylinder(.07,.09,.32,0,.43,-1.55,ch,10).mesh(new R(.075,.024,6,12,4.4).rotateX(Math.PI/2),0,.68,-1.68,Z).box(.3,.05,.3,.42,.44,-1.72,Z),Eh(e,-.42,.43,-1.75,.13);for(let t of[-1,1])for(let r of[.12,.26,.4,.54,.67]){let[i,,a]=n.edge(r,.32),o=n.deck(r);e.mesh(new R(.16,.062,7,14).rotateY(Math.PI/2),t*(i+.06),o-.16,a,uh).rod([t*(i+.03),o+.02,a-.05],[t*(i+.07),o-.02,a-.03],.012,J,.012,4).rod([t*(i+.03),o+.02,a+.05],[t*(i+.07),o-.02,a+.03],.012,J,.012,4)}let r=[.86,.93,.975].map(e=>n.edge(e,n.deck(e)-.12)),[,i,a]=n.edge(.995,n.deck(1)-.12);e.tube([...r.map(([e,t,n])=>[-e,t,n]),[0,i,a+.06],...r.reverse()],.13,uh,_u?16:30),e.scaled(.6,e=>Cp(e,-.7,.44/.6,-1.2,150,lh,`#2f4858`)).of()}function sg(e,t,n){let r=bh(e,{length:5.2,beam:1.55,deck:e=>.44+.75*Math.max(0,(e-.4)/.6)**2+.12*Math.max(0,1-e*4),stern:.8,bow:.5,rake:.7,side:t,band:n,top:U});if(e.of(`paint`),xh(e,r,e=>r.deck(e)+.03,.036,n),xh(e,r,e=>r.deck(e)-.14,.018,q,.01,.97),xh(e,r,e=>r.deck(e)-.21,.014,n,.01,.96),Sh(r,.9,r.deck(.9)-.3,([t,n,r],i)=>e.at(t,n,r,i,e=>e.mesh(new f(.1,.1,.02,16).rotateZ(Math.PI/2).scale(1,.72,1.25),.025,0,0,H).mesh(new f(.045,.045,.03,12).rotateZ(Math.PI/2),.03,0,0,K))),!_u)for(let t=0;t<9;t++)e.box(Math.max(.1,r.half(.12+t*.09)*1.86),.012,.018,0,r.deck(.12+t*.09)+.012,r.along(.12+t*.09,r.deck(.12+t*.09)),W);e.box(.95,.72,1.05,0,.45,-1.05,q).box(.97,.12,1.07,0,.45,-1.05,t).box(1.15,.05,1.35,0,1.17,-1.02,n).box(1.03,.04,1.22,0,1.21,-1.02,t);for(let t of[-.23,.23])e.box(.38,.35,.03,t,.745,-.52,W).window(.31,.28,t,.78,-.512);for(let t of[-1,1]){for(let n of[-.8,-1.22])e.box(.03,.33,.35,t*.475,.745,n,W).window(.28,.26,t*.482,.78,n,`side`);wh(e,t*.5,.62,-1.47,90,.09),e.rod([t*.42,1.25,-1.5],[t*.42,1.25,-.55],.014,W,.014,4)}e.box(.34,.6,.03,0,.47,-1.585,W).cylinder(.05,.05,.42,.34,1.2,-1.42,Z,8).rod([-.36,1.24,-1.45],[-.36,2.15,-1.5],.01,ph,.006,4).mesh(new f(.16,.16,.36,12).rotateX(Math.PI/2),-.05,1.41,-1.05,`#3b7dd8`).pillow(.34,.14,.34,.1,1.3,-.62,`#d9a441`),e.rod([0,.6,.5],[0,2.5,.4],.042,W,.025,7).rod([0,2.4,.4],[0,1.15,2.7],.008,Z,.008,4).rod([0,2.4,.4],[0,1.24,-1.6],.008,Z,.008,4).rod([0,1,.45],[.2,1.7,1.6],.028,W,.02,6).rod([0,2.3,.4],[.2,1.7,1.6],.006,Z,.006,3).rod([.2,1.7,1.6],[.2,1.02,1.6],.006,Z,.006,3).mesh(new R(.035,.011,5,10),.2,.99,1.6,Z);for(let t of[-1,1])e.rod([0,2.35,.4],[t*.72,.52,.2],.006,Z,.006,3);e.ball(.045,0,2.55,.4,`#fff3cf`).cylinder(.05,.06,.1,0,1.9,.5,`#c79a45`,8).of(`fabric`);for(let t=1;t<9;t++){let n=t/9;e.box(.012,.13,.12,0,2.4-1.25*n-.15,.4+2.3*n,[yl,ch,_l,q][t%4])}if(e.box(.02,.24,.38,0,2.62,.2,t).of(`paint`).rod([0,2.5,.4],[0,2.9,.4],.012,W,.01,4),e.of(`fabric`).pillow(.85,.3,.8,-.02,.66,1.15,_l).pillow(.6,.24,.5,.08,.84,1.2,`#2c8a8f`).of(`paint`),!_u)for(let t=0;t<7;t++)e.tube([[-.42+t*.13,.74,.8],[-.38+t*.13,.9+t%3*.03,1.12],[-.42+t*.13,.76,1.5]],.009,`#1c5c60`,6);for(let t=0;t<8;t++)e.ball(.062,-.4+t*.115,.86+t%3*.05,.86+t*.37%1*.62,t%3?lh:q);for(let[t,n,r]of[[-.4,.05,`#3b7dd8`],[.38,-.1,`#e8b23c`],[.4,.28,`#3b7dd8`]])e.at(t,.46,n,6,e=>{e.box(.34,.03,.26,0,0,0,r);for(let t of[-1,1])e.box(.34,.14,.02,0,0,t*.13,r).box(.02,.14,.26,t*.17,0,0,r);for(let t=0;t<(_u?4:8);t++)e.mesh(new sn(1,7,5).scale(.028,.02,.085),-.12+t%4*.08,.12+(t>3?.02:0),t>3?.05:-.05,t%3?`#b9cdd6`:`#8fa9b5`)});e.cylinder(.13,.13,.36,-.46,.5,-1.98,`#2f6f9c`,12).mesh(new R(.132,.01,4,14).rotateX(Math.PI/2),-.46,.68,-1.98,`#255a80`),Eh(e,.35,.52,-2.05,.13),e.rod([0,.98,2.2],[0,1.03,1.86],.022,Z,.022,5).rod([-.13,1.03,2.12],[0,.99,2.24],.02,Z,.024,5).rod([.13,1.03,2.12],[0,.99,2.24],.02,Z,.024,5),e.rod([0,.5,-2.62],[0,1,-2.45],.024,W,.024,5).box(.05,.7,.3,0,-.4,-2.68,n).of()}function cg(e){bh(e,{length:5,beam:.62,deck:e=>.4+.3*(2*e-1)**4,stern:.3,bow:.55,rake:.3,side:W,band:W,top:U}),e.of(`wood`).rod([1.9,.08,-1.7],[1.9,.1,1.5],.11,U,.07,8).tube([[0,.45,.9],[1,.72,.85],[1.9,.14,.8]],.035,U,8).tube([[0,.45,-.9],[1,.72,-.95],[1.9,.14,-1]],.035,U,8).rod([0,.4,.5],[0,4,.2],.05,U,.03,6).rod([0,.7,.4],[.2,4.3,-1.7],.04,U,.025,6);let t=new b(1,1,8,8),n=t.attributes.position;for(let e=0;e<n.count;e++){let[t,r]=[n.getX(e)+.5,n.getY(e)+.5];n.setXYZ(e,.12+.55*Math.sin(t*Math.PI)*Math.sin(r*Math.PI*.9+.2),.95+r*2.95+.25*t*r,.35-t*2.1-r*.05)}t.computeVertexNormals();let r=t.clone();r.index.array.reverse(),r.computeVertexNormals(),e.of(`fabric`).mesh(t,0,0,0,`#b5623d`).mesh(r,.012,0,0,`#a65735`);let i=(e,t,n=.02)=>[.12+.55*Math.sin(e*Math.PI)*Math.sin(t*Math.PI*.9+.2)+n,.95+t*2.95+.25*e*t,.35-e*2.1-t*.05];for(let t of[.25,.5,.75])for(let n of[.014,-.008])e.tube([i(.02,t,n),i(.25,t,n),i(.5,t,n),i(.75,t,n),i(.98,t,n)],.008,`#7d3f25`,12);e.of(`wood`).tube([i(0,0),i(.5,0),i(1,0)],.022,U,8).rod(i(1,0),[0,.55,-2.1],.008,`#c9a869`,.008,3).rod([0,3.9,.2],[0,.6,2.3],.008,`#c9a869`,.008,3).rod([0,3.9,.2],[1.8,.2,.2],.008,`#c9a869`,.008,3);for(let t of[.82,-1])for(let n=0;n<3;n++)e.mesh(new R(.115,.014,5,10),1.9,.1,t-.05+n*.05,`#c9a869`).mesh(new R(.05,.012,5,8).rotateY(Math.PI/2),.06+n*.04,.47,t>0?.9:-.9,`#c9a869`);for(let t of[1.5,-1.5])e.box(.5,.035,.18,0,.44,t,U);e.rod([.2,.5,-1.9],[.34,.62,-.6],.018,U,.018,5).mesh(new sn(1,8,6).scale(.02,.08,.22),.18,.49,-2.05,U),e.turned([[.1,0],[.15,.08],[.14,.17],[.12,.17],[.11,.05]],0,.43,1.12,`#c9a869`,12).of(`fabric`).pillow(.34,.16,.4,0,.5,-.45,_l).of(),e.scaled(.72,e=>{Cp(e,0,.44/.72,-1.72/.72,10,q,`#8a3b5c`),Cp(e,0,.46/.72,1.78/.72,160,`#5f8f6a`,`#2f5b8a`)})}function lg(e,t,n){e.at(t,0,0,0,e=>{e.of(`paint`);for(let t of[-1.9,1.9]){for(let r of[-.9,-5.1])e.box(.34,7.6,.34,t,.45,r,n).box(.9,.42,.46,t,.05,r,Z).cylinder(.16,.16,.08,t,0,r,uh,10);e.box(.28,.34,4.4,t,3.1,-3,n).box(.3,.4,4.6,t,7.7,-3,n).rod([t,3.4,-.9],[t,7.7,-5.1],.09,n,.09,6),e.box(.2,.42,15.4,t*.42,8.1,-.2,n),e.rod([t*.42,8.3,-5],[t*.2,11.2,-1.4],.11,n,.08,6).rod([t*.42,8.3,-.9],[t*.2,11.2,-1.4],.11,n,.08,6),e.rod([t*.2,11.1,-1.4],[t*.42,8.5,6.6],.035,Z,.035,5).rod([t*.2,11.1,-1.4],[t*.42,8.5,3],.035,Z,.035,5).rod([t*.2,11.1,-1.4],[t*.42,8.5,-7.4],.035,Z,.035,5)}for(let t of[-.9,-5.1])e.box(4.1,.36,.32,0,7.72,t,n).box(4.1,.24,.26,0,3.12,t,n);for(let t of[-7.8,-4,-1.6,1.4,4.4,7.4])e.box(1.8,.16,.16,0,8.22,t,n);e.box(1.7,.95,2,0,8.56,-5.6,q).box(1.8,.08,2.1,0,9.5,-5.6,Z).box(.5,.18,.18,0,11.14,-1.4,yl).box(1.9,.24,.2,0,8.18,7.5,yl).window(1.1,.34,0,8.86,-4.6);for(let t=0;t<4;t++)e.rod([2.12,.5+t*1.8,t%2?-4.6:-5.6],[2.12,2.3+t*1.8,t%2?-5.6:-4.6],.03,J,.03,4);e.of()})}var ug=e=>e.of(`paint`).box(1.7,.22,1,0,7.72,0,Z).box(.6,.66,.7,.6,7.06,.7,q).window(.5,.36,.6,7.2,1.06).window(.5,.36,.9,7.2,.7,`side`).of(),dg=e=>e.of(`paint`).box(2.4,.12,.14,0,-.14,-.42,ch).box(2.4,.12,.14,0,-.14,.42,ch).box(.5,.16,1,0,-.1,0,ch).of(),fg=(e,t)=>tg(e,0,-1.12,0,vh[t%vh.length]);function pg(e){e.of(`paint`).box(1.05,.12,3,0,.34,-.3,Z).box(1.05,.9,.8,0,.34,1.7,`#e9e2d2`).box(1.07,.1,.82,0,1.24,1.7,_l).window(.86,.36,0,.72,2.1).window(.44,.32,.53,.76,1.76,`side`).window(.44,.32,-.53,.76,1.76,`side`);for(let t of[-1,1])for(let n of[-1.4,-.9,1.6])e.mesh(new f(.22,.22,.18,12).rotateZ(Math.PI/2),t*.46,.22,n,uh);e.of()}var mg=(e,t)=>new ue(new I(e.map(([e,t])=>new u(e,-t))),{depth:t,bevelEnabled:!1}).rotateX(-Math.PI/2);function hg(e){e.mesh(mg([[-22,0],[21,0],[21,-16.5],[7,-16.5],[1,-12.6],[-22,-12.2]],2.5),0,-2.42,0,rh),e.box(43.2,.16,.7,-.5,.02,-.3,ih).box(43,.02,.14,-.5,.085,-1.5,ch).box(.7,.16,12,-21.7,.02,-6.2,ih).box(.7,.16,16,20.7,.02,-8.4,ih);for(let t=-20;t<21;t+=2.9)Math.abs(t-Cm.x)<1.9||(e.of(`paint`).cylinder(.13,.16,.34,t,.16,-.36,Z,10).cylinder(.2,.2,.08,t,.46,-.36,Z,10),e.mesh(new R(.34,.14,6,14),t+1.3,-.75,.12,uh).of());for(let t of[-.9,-5.1])e.of(`metal`).box(26,.05,.1,7.6,.08,t,J).of();for(let t=-19;t<20;t+=2.2)e.of(`paint`).box(1.1,.015,.09,t,.082,-6.6,q).of();e.box(27,.05,4.6,7,.04,-10.2,`#a29c90`)}function gg(e){[[-3,1],[-.4,2],[2.2,3],[4.8,2],[7.4,3],[10,1],[12.6,2],[15.2,3],[17.8,2]].forEach(([t,n],r)=>{for(let i=0;i<3;i++)for(let a=0;a<Math.max(1,n-(i===1?0:(r+i)%2));a++)tg(e,t,.09+a,-9-i*1.12,vh[(r*3+i*5+a*2)%vh.length])}),e.at(14,.04,-14.6,0,e=>{e.box(12.6,2.9,3,0,0,0,dh).box(12.8,.4,3.2,0,0,0,`#8a5b48`).roof(13.4,1.2,4,0,2.86,0,fl);for(let t of[-4.4,-1.5,1.5,4.4])e.of(`paint`).box(1.9,2.1,.08,t,.05,1.52,_l).box(2.1,.12,.14,t,2.16,1.53,ih).of();for(let t=-5.6;t<6;t+=1.4)e.window(.6,.26,t,2.42,1.5)})}function _g(e){e.at(-6.6,.04,-8.7,0,e=>{e.box(6.4,.26,4.6,0,0,0,ih).box(5.4,2.1,3,0,.26,-.5,dh).box(5.6,.12,3.2,0,2.3,-.5,ih).box(5.2,1.9,2.8,0,2.42,-.5,dh).roof(6.4,1.3,4.2,0,4.3,-.5,fl),e.of(`wood`).box(6.2,.12,1.5,0,2.2,1.65,U).of();for(let t of[-2.9,-1.45,0,1.45,2.9])e.of(`wood`).box(.13,1.96,.13,t,.26,2.2,U).box(.09,.62,.09,t,2.32,2.2,H).of();e.box(6,.06,.06,0,2.92,2.2,H).box(6,.04,.04,0,2.62,2.2,H);for(let t of[-1.9,1.9])e.window(1,1.1,t,.85,1).window(.9,1,t,2.95,.9).of(`wood`).box(1.16,.09,.1,t,1.98,1.03,U).of();e.of(`wood`).box(1,1.7,.09,0,.26,1.02,W).box(1,1.4,.09,0,2.44,.92,W).of(),e.box(1.8,1.9,1.8,0,4.4,-.5,dh).box(2.1,.1,2.1,0,6.2,-.5,ih).mesh(new lt(1.6,1.1,4,1).rotateY(Math.PI/4).toNonIndexed(),0,6.84,-.5,fl).window(1.3,.62,0,5.4,.4).window(1.2,.62,.9,5.4,-.5,`side`).window(1.2,.62,-.9,5.4,-.5,`side`),e.of(`metal`).rod([0,7.3,-.5],[0,8.5,-.5],.03,J).of(),wl(e,-2.5,.26,1.7,.9),wl(e,2.5,.26,1.7,.9)})}function vg(e){e.at(Cm.x,.04,-5,0,e=>{e.cylinder(3.4,3.5,.24,0,0,0,ih,36).of(`paint`);for(let t=0;t<12;t++){let n=t/12*Math.PI*2+.26;e.cylinder(.08,.08,2.35,Math.sin(n)*2.5,.24,Math.cos(n)*2.5,q,8),t!==11&&t!==0&&e.at(Math.sin(n+.26)*2.42,.3,Math.cos(n+.26)*2.42,B.radToDeg(n+.26),e=>e.window(1.14,2.1,0,0,0))}let t=new f(3.3,3.3,.2,48,1).toNonIndexed(),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=Math.atan2(n.getX(e),n.getZ(e)),r=Math.hypot(n.getX(e),n.getZ(e))/3.3;n.setY(e,n.getY(e)+r*(.34*Math.sin(t*4)-.1))}t.computeVertexNormals(),e.mesh(t,0,2.9,0,_l).turned([[0,.9],[.9,.72],[1.7,.3],[2.2,0],[2.3,-.12]],0,2.95,0,`#2f8f97`,32).ball(.16,0,3.95,0,ch),e.of(`wood`).box(1.6,.8,.5,0,.24,-1.1,U).of(),e.of(`metal`).globe(.36,2.9,.98,1.5,`#b8863b`).cylinder(.3,.42,.24,2.9,.52,1.5,`#a87832`,18).of(`stone`).cylinder(.4,.46,.5,2.9,.1,1.5,ah,14).of(),e.mesh(new f(.16,.16,.1,14).rotateX(Math.PI/2),2.9,1.02,1.84,`#2b3a44`)}),e.of(`wood`).box(.2,3.5,.2,Cm.x-1.9,0,-.9,W).box(.2,3.5,.2,Cm.x+1.9,0,-.9,W).box(5,.86,.14,Cm.x,2.74,-.9,W).box(5.3,.12,.24,Cm.x,3.6,-.9,U).of()}function yg(e){let{x:t,wide:n,to:r}=Cm;e.of(`wood`);for(let i=.2;i<r;i+=.42)e.box(n,.09,.38,t,0,i,i*10%3<1?`#9c6b40`:fh);for(let i of[-1,1])e.box(.16,.2,r,t+i*(n/2-.12),-.2,r/2,W);for(let i=1.5;i<r+.5;i+=3.2)for(let r of[-1,1])e.cylinder(.13,.15,2.9,t+r*(n/2-.05),-2.6,i,W,9).cylinder(.15,.13,.08,t+r*(n/2-.05),.3,i,ih,9);for(let i=1.5;i<r-3;i+=3.2)for(let r of[-1,1]){if(i>10&&i<15)continue;let a=t+r*(n/2-.05);e.of(`fabric`).tube([[a,.28,i],[a,.1,i+1.6],[a,.28,i+3.2]],.025,ih,6).of(`wood`)}e.of(`paint`).tilted(.7,.05,1,t+1.9,-.02,13.4,0,J).box(1.5,.05,.7,t+2,-.04,13.4,J).box(2.3,.05,.7,t-2.2,-.02,13,J);for(let[n,r,i]of[[1.3,2.7,13.4],[-3.3,-1.1,13]])for(let a of[-.34,.34])e.rod([t+n,.42,i+a],[t+r,.42,i+a],.018,q).rod([t+n,0,i+a],[t+n,.42,i+a],.018,q).rod([t+r,0,i+a],[t+r,.42,i+a],.018,q);e.of();for(let[n,r]of[[4.6,1],[11,-1],[17.4,1],[23.8,-1]])e.of(`paint`).cylinder(.05,.07,2.2,t+r*1.06,.09,n,Z,8).cylinder(.02,.16,.16,t+r*1.06,2.5,n,Z,8).of().window(.15,.24,t+r*1.06,2.27,n),e.of(`paint`).mesh(new R(.17,.05,7,16).rotateY(Math.PI/2),t+r*1,.95,n,lh).of();for(let[n,r]of[[7.8,-1],[20.4,1]])e.of(`wood`).box(.34,.06,1.3,t+r*.85,.44,n,U).box(.06,.4,1.3,t+r*1.04,.56,n,U).box(.3,.36,.08,t+r*.85,.09,n-.5,Z).box(.3,.36,.08,t+r*.85,.09,n+.5,Z).of();e.of(`wood`).cylinder(2.5,2.5,.14,t,-.05,r+1,fh,28).cylinder(.16,.18,2.6,t,-2.6,r+2.6,W,9).of(`paint`);for(let n=0;n<=10;n++){let i=-1.9+n*.38;if(e.cylinder(.035,.035,.8,t+Math.sin(i)*2.35,.08,r+1+Math.cos(i)*2.35,q,6),n<10)for(let n of[.5,.86])e.rod([t+Math.sin(i)*2.35,n,r+1+Math.cos(i)*2.35],[t+Math.sin(i+.38)*2.35,n,r+1+Math.cos(i+.38)*2.35],.02,q,.02,5)}e.cylinder(.05,.08,.85,t+.6,.09,r+2,Z,8).rod([t+.5,.94,r+1.7],[t+.7,1.1,r+2.4],.07,`#b8863b`,.1,10).of()}function bg(e,t,n){let r=new vt(t.map(([e,t])=>new P(e,0,t)),!1,`centripetal`),i=Math.round(r.getLength()/1.25),a=Math.round(r.getLength()/1.9);for(let t=0;t<=i;t++){let n=r.getPointAt(t/i),a=r.getTangentAt(t/i);for(let t of[-1,0,1,1.9,-1.9]){let r=.75+e.random()*.55,i=new et(r,0).scale(1+e.random()*.4,.75,1).rotateY(e.random()*6).rotateX(e.random()),o=t*1.25+(e.random()-.5)*.5;e.of(`stone`).mesh(i,n.x+a.z*o,-1.1-Math.abs(t)*.52+e.random()*.2,n.z-a.x*o,e.random()>.5?oh:sh).of()}}for(let t=0;t<a;t++){let n=r.getPointAt((t+.5)/a),i=r.getTangentAt((t+.5)/a);e.at(n.x,-.6200000000000001,n.z,B.radToDeg(Math.atan2(i.x,i.z)),e=>e.box(1.3,.34,1.86,0,0,0,rh))}let[o,s]=t.at(-1);e.of(`stone`).cylinder(1.7,2.2,1.7,o,Sm,s,rh,20).of(`paint`).cylinder(.62,.85,3.6,o,-.1200000000000001,s,H,20).cylinder(.71,.77,.9,o,1.18,s,n,20).cylinder(.95,.95,.1,o,3.4799999999999995,s,Z,20).cylinder(.08,.6,.5,o,4.38,s,n,16).of().window(.6,.7,o,3.63,s).window(.6,.7,o,3.63,s,`side`)}var xg=[{text:`UNDERSEA TOUR`,at:[Cm.x,3.17,-.81],size:[4.6,.62],colour:`#f7f1e2`},{text:`HARBOUR MASTER`,at:[-6.6,2.62,-6.43],size:[3,.34],colour:`#623d24`}],Sg=[-1,1].map(e=>({text:`SERENDIB`,at:[e*2.155,.92,-2],size:[6.4,.72],colour:`#f2efe6`,turn:e*90})),Cg=`/films/`,wg=[{id:`making-of-this-city`,title:`The making of this city`,line:`From grey boxes to a place you can walk through`,project:`city`,file:`making-of-this-city.mp4`,long:48,credits:[[`A city by`,`Sahan Pramuditha`],[`Drawn live with`,`Three.js`],[`Written in`,`TypeScript`],[`Pages by`,`Astro`],[`Kept online by`,`Cloudflare`],[`Built together with`,`Claude`],[`Filmed in`,`the city itself`]]},{id:`istore-erp`,title:`iStore ERP`,line:`A whole phone shop in one app`,project:`istore`,credits:[[`A shop system by`,`Sahan Pramuditha`],[`Server`,`FastAPI`],[`Screens`,`React and Electron`],[`Memory`,`PostgreSQL`]]},{id:`studyos`,title:`StudyOS`,line:`Courses, deadlines and notes in one place`,project:`studyos`,credits:[[`A workspace by`,`Sahan Pramuditha`],[`Screens`,`React`],[`Written in`,`TypeScript`],[`Memory`,`Firebase`],[`Study assistant`,`Orion`]]},{id:`pynetscope`,title:`pyNetScope`,line:`What the network calls in your app are doing`,project:`pynetscope`,credits:[[`A library by`,`Sahan Pramuditha`],[`Written in`,`Python`]]}],Tg=`/api/films?3`,Eg={from:`hand`,now:[{title:`Avengers: Doomsday`},{title:`Dune: Part Three`},{title:`Jumanji: Open World`},{title:`King`}],soon:[{title:`The Beekeeper 2`,date:`2027-01-15`},{title:`Ice Age: Boiling Point`,date:`2027-02-05`},{title:`Sonic the Hedgehog 4`,date:`2027-03-19`},{title:`Godzilla x Kong: Supernova`,date:`2027-03-26`}]},e_=`"Hanken Grotesk Variable", system-ui, sans-serif`,t_={w:512,h:768},n_=()=>Promise.all([`700 40px`,`500 24px`].map(e=>document.fonts.load(`${e} "Hanken Grotesk Variable"`))).catch(()=>null);function r_(e,t,n){let r=[``];for(let i of t.split(` `)){let t=`${r.at(-1)} ${i}`.trim();e.measureText(t).width>n&&r.at(-1)?r.push(i):r[r.length-1]=t}return r}function i_(e,t,n,r,i,a,o=96){let s=o,c=[];for(;s>26&&(e.font=`700 ${s}px ${e_}`,!((c=r_(e,t,i)).length*s*.96<=a&&c.every(t=>e.measureText(t).width<=i)));s-=3);return c.forEach((t,i)=>e.fillText(t,n,r-(c.length-1-i)*s*.96)),r-c.length*s*.96}var a_={city(e,t,n){let r=e.createLinearGradient(0,0,0,n);[[0,`#17264f`],[.45,`#5b3a78`],[.72,`#f0785a`],[1,`#ffc56b`]].forEach(([e,t])=>r.addColorStop(e,t)),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#ffe9b8`,e.beginPath(),e.arc(t*.62,n*.4,84,0,7),e.fill();let i=[`#c4552f`,`#f2c572`,`#2f7f7c`,`#f0e2c4`,`#d8487f`,`#e2685c`];[150,230,120,280,190,330,170,250,140,210].forEach((r,a)=>{let o=t/10*a,s=a<5,c=n*.66-r*.72;e.fillStyle=s?[`#c9ccd2`,`#a9adb6`,`#dcdee2`][a%3]:i[a%6],e.fillRect(o,c,t/10+1,n),e.fillStyle=s?`#8d929c`:`#fff0b8`;for(let t=c+18;t<n*.7;t+=30)for(let n of[10,29])(!s||a%2)&&e.fillRect(o+n,t,11,16);!s&&a%3==0&&(e.fillStyle=`#7c2f2a`,e.beginPath(),e.moveTo(o-4,c),e.lineTo(o+t/20,c-38),e.lineTo(o+t/10+4,c),e.fill())}),e.strokeStyle=`#ffd36b`,e.lineWidth=7,e.beginPath(),e.moveTo(176,n*.62),e.lineTo(176,118),e.moveTo(80,132),e.lineTo(400,132),e.moveTo(176,88),e.lineTo(380,130),e.moveTo(176,88),e.lineTo(90,130),e.stroke(),e.lineWidth=3,e.beginPath(),e.moveTo(338,132),e.lineTo(338,214),e.stroke(),e.fillStyle=`#eceef1`,e.fillRect(306,214,64,54),e.fillStyle=`#b9bdc6`,e.fillRect(306,214,64,12)},istore(e,t,n){e.fillStyle=`#4038a8`,e.fillRect(0,0,t,n),e.fillStyle=`#5a50d2`,e.beginPath(),e.arc(t/2,n*.36,270,0,7),e.fill(),e.fillStyle=`#14123a`,e.beginPath(),e.roundRect(126,62,260,470,36),e.fill(),e.fillStyle=`#fff6e4`,e.beginPath(),e.roundRect(142,84,228,426,20),e.fill();for(let t=0;t<6;t++)e.fillStyle=t%2?`#fff`:`#ff6b57`,e.beginPath(),e.moveTo(126+t*43.3,128),e.lineTo(126+(t+1)*43.3,128),e.lineTo(126+(t+1)*43.3,178),e.arc(126+(t+.5)*43.3,178,21.6,0,Math.PI),e.fill();[240,318,396].forEach((t,n)=>{e.fillStyle=`#b99b6b`,e.fillRect(152,t+44,208,7);for(let r=0;r<5;r++)e.fillStyle=[`#2f7f7c`,`#ffc24a`,`#4038a8`,`#ff6b57`,`#14123a`][(r+n*2)%5],e.beginPath(),e.roundRect(162+r*39,t,25,44,5),e.fill()}),e.fillStyle=`#14123a`;for(let t=0;t<30;t++)e.fillRect(166+t*6.2,462,t%3?2:4,32)},studyos(e,t,n){e.fillStyle=`#0f3f6b`,e.fillRect(0,0,t,n),e.fillStyle=`#ffd97a`,e.beginPath(),e.moveTo(300,150),e.lineTo(40,520),e.lineTo(t+40,520),e.lineTo(372,128),e.fill(),e.fillStyle=`#f7743f`,e.beginPath(),e.moveTo(280,160),e.quadraticCurveTo(318,70,396,118),e.closePath(),e.fill(),e.strokeStyle=`#f7743f`,e.lineWidth=13,e.beginPath(),e.moveTo(362,104),e.lineTo(456,250),e.lineTo(420,505),e.stroke(),[-.24,-.08,.08].forEach((t,n)=>{if(e.save(),e.translate(214,420),e.rotate(t),e.fillStyle=[`#d9e6f2`,`#eef3f8`,`#fff`][n],e.fillRect(-96,-130,192,240),n===2){e.fillStyle=`#3d86b8`;for(let t=0;t<6;t++)e.fillRect(-70,-96+t*30,[140,118,134,90,126,64][t],9);e.strokeStyle=`#f7743f`,e.lineWidth=9,e.beginPath(),e.moveTo(14,78),e.lineTo(34,96),e.lineTo(74,48),e.stroke()}e.restore()}),e.fillStyle=`#0a2c4d`,e.fillRect(0,510,t,n)},pynetscope(e,t,n){e.fillStyle=`#e9efe0`,e.fillRect(0,0,t,n);let r=[[80,110],[230,70],[410,130],[140,250],[300,220],[450,300],[70,400],[240,390],[390,450],[170,520],[480,540]];e.strokeStyle=`#1d4d4f`,e.lineWidth=5;for(let[t,n]of[[0,1],[1,2],[0,3],[1,4],[2,4],[2,5],[3,4],[3,6],[3,7],[4,7],[4,5],[5,8],[7,8],[6,9],[7,9],[8,10],[5,10]])e.beginPath(),e.moveTo(r[t][0],r[t][1]),e.lineTo(r[n][0],r[n][1]),e.stroke();r.forEach(([t,n],r)=>{e.fillStyle=r===7?`#e5432f`:r%3?`#1d4d4f`:`#3aa28b`,e.beginPath(),e.arc(t,n,r===7?40:20+r%3*5,0,7),e.fill()}),e.strokeStyle=`#f0a92e`,e.lineWidth=24,e.beginPath(),e.arc(240,390,104,0,7),e.stroke(),e.lineWidth=34,e.lineCap=`round`,e.beginPath(),e.moveTo(322,472),e.lineTo(402,556),e.stroke()}};function o_(e,t){[e.width,e.height]=[t_.w,t_.h];let[n,r]=[e.width,e.height],i=e.getContext(`2d`);a_[t.project]?.(i,n,r);let a={city:`#17264f`,istore:`#ff6b57`,studyos:`#ffd97a`,pynetscope:`#1d4d4f`}[t.project]??`#17264f`,o=t.project===`studyos`?`#0a2c4d`:t.project===`istore`?`#14123a`:`#fff6e4`,s=r*.7;i.fillStyle=a,i.fillRect(0,s,n,r-s),i.fillStyle=o,i.textBaseline=`alphabetic`,i_(i,t.title,34,r-84,n-68,r-s-110,88),i.font=`500 25px ${e_}`,i.fillText(t.file?`A film by Sahan Pramuditha`:`Coming soon`,36,r-34)}var s_=[[`#a81e2d`,`#ffcf5c`,`#fff4dc`],[`#e2913a`,`#5a1f33`,`#2b0f1c`],[`#0f6d5f`,`#f3d35b`,`#f7f8e6`],[`#23366f`,`#f26a4b`,`#f3f0ff`],[`#f0c63c`,`#1f3f77`,`#13233f`],[`#7f2a6b`,`#59c9c0`,`#fff0f8`],[`#1b87b0`,`#f7e3a0`,`#fbfdf4`],[`#d9502e`,`#2a2350`,`#fff3df`]];function c_(e,t,n){[e.width,e.height]=[t_.w,t_.h];let[r,i]=[e.width,e.height],a=e.getContext(`2d`),[o,s,c]=s_[n%s_.length];a.fillStyle=o,a.fillRect(0,0,r,i),a.fillStyle=a.strokeStyle=s;let l=n%4;if(l===0)for(let e=0;e<14;e++)a.beginPath(),a.moveTo(r/2,250),a.arc(r/2,250,700,e/14*6.283,(e+.5)/14*6.283),a.globalAlpha=.5,a.fill(),a.globalAlpha=1;else if(l===1)for(let e=0;e<6;e++)a.beginPath(),a.moveTo(-10,210+e*58),a.bezierCurveTo(160,100+e*64,330,330+e*46,r+10,180+e*62),a.lineWidth=26-e*3,a.stroke();else if(l===2)for(let e=5;e>0;e--)a.beginPath(),a.arc(r*.5,268,e*46,0,7),a.fillStyle=e%2?s:o,a.fill();else for(let e=0;e<7;e++)a.beginPath(),a.moveTo(e*92-60,470),a.lineTo(e*92+10,150+e*97%170),a.lineTo(e*92+80,470),a.fill();a.fillStyle=o,a.fillRect(0,456,r,i),a.fillStyle=c,a.textBaseline=`alphabetic`,i_(a,t.title,32,i-88,r-64,212,104),a.font=`500 28px ${e_}`,a.fillText(t.date?l_(t.date):`In cinemas`,34,i-36)}var l_=(e,t=`long`)=>new Date(`${e}T00:00:00Z`).toLocaleDateString(`en-GB`,{day:`numeric`,month:t,year:`numeric`,timeZone:`UTC`});function u_(e,t,n,r=()=>{}){let i=document.createElement(`canvas`);[i.width,i.height]=[e,t];let a=new ln(i);return a.colorSpace=Ee,a.anisotropy=8,n_().then(()=>{n(i),a.needsUpdate=!0,r()}),a}var d_=`#f4e6c8`,f_=`#e6cfa4`,p_=`#1f6f70`,m_=`#164d52`,h_=`#c8413f`,g_=`#d9a441`,__=`#20242c`,v_=`#cdbfa6`,y_=`#a61f2f`,b_=`#fff4dc`,x_=`#8a5a52`,S_={bevel:.035,plain:.05,colours:{[d_]:`plaster`,[f_]:`plaster`,[p_]:`plaster`,[m_]:`plaster`,[h_]:`gloss`,[g_]:`metal`,[__]:`metal`,[v_]:`stone`,[y_]:`fabric`,[b_]:`gloss`,[x_]:`paint`}},C_=3.2,w_={low:2.95,high:3.6,out:4.95,half:4.3},T_={y:5.12,w:1.32,h:1.98,step:1.45,middle:3.3},E_=[-4.75,-3.55,-2.35,4.75],e1={y:1.58,w:.96,h:1.44},t1={half:1.2,high:2.5},n1=[2.42,1.45,3.8200000000000003],r1=[3.6,1.55,3.3000000000000003],i1={front:{target:[0,4.75,2.4],from:[.13,.12,1],size:[13.6,12.4]},booth:{target:[2.42,1.55,3.5],from:[-.2,.1,1],size:[3.3,2.7]}},a1=[{text:`IN CINEMAS NOW`,at:[-T_.middle,6.44,3.37],size:[3.5,.36],colour:b_},{text:`COMING SOON`,at:[T_.middle,6.44,3.37],size:[2.8,.36],colour:b_},{text:`TICKETS`,at:[n1[0],2.42,4],size:[.66,.17],colour:b_}],o1={C:[[[.92,.82],[.72,.98],[.38,1],[.1,.8],[.04,.5],[.1,.2],[.38,0],[.72,.02],[.92,.18]]],I:[[[.5,0],[.5,1]]],N:[[[.08,0],[.08,1],[.92,0],[.92,1]]],E:[[[.9,1],[.1,1],[.1,0],[.9,0]],[[.1,.5],[.74,.5]]],M:[[[.04,0],[.12,1],[.5,.34],[.88,1],[.96,0]]],A:[[[.04,0],[.5,1],[.96,0]],[[.22,.36],[.78,.36]]]},s1=`CINEMA`,c1={w:.84,h:.74,step:.95,top:9.35,z:3.7};function l1(){return[...s1].flatMap((e,t)=>o1[e].map(e=>e.map(([e,n])=>new P((e-.5)*c1.w,c1.top-t*c1.step-c1.h+n*c1.h,c1.z))))}var u1=e=>t=>{let n=-e*t1.half*.5,r=t1.half-.02;for(let[e,i]of[[0,.32],[1.06,.12],[t1.high-.2,.18]])t.box(r,i,.07,n,e,0,h_);for(let e of[-1,1])t.box(.12,t1.high,.07,n+e*(r/2-.06),0,0,h_);for(let n of[-.085,.085]){t.rod([-e*(r-.06),.85,n],[-e*(r-.06),1.55,n],.022,g_);for(let i of[.9,1.5])t.rod([-e*(r-.06),i,0],[-e*(r-.06),i,n],.014,g_)}t.box(r-.02,.2,.09,n,.04,0,g_)};function d1(e,n){let r=new O,i={uTime:{value:0},uFrom:{value:-100},uGlow:{value:0},uHeight:{value:800}},a=[],o=l1(),s=o.map(e=>e.slice(1).reduce((t,n,r)=>t+n.distanceTo(e[r]),0)),c=s.reduce((e,t)=>e+t,0),l=0;o.forEach((e,t)=>{let n=Math.max(2,Math.round(s[t]/.155)),r=new pe;for(let t=1;t<e.length;t++)r.add(new ht(e[t-1],e[t]));for(let e=0;e<=n;e++)a.push({at:r.getPoint(e/n).setZ(c1.z+.085),order:.05+.55*((l+s[t]*e/n)/c),chase:-1,size:.042,colour:0xffdf94});l+=s[t]});let{low:f,high:p,out:m,half:h}=w_,g=[];for(let e=3.4000000000000004;e<m;e+=.24)g.push(new P(-h-.09,0,e));for(let e=-h;e<=h+.01;e+=.239)g.push(new P(e,0,m+.03));for(let e=m-.12;e>3.3000000000000003;e-=.24)g.push(new P(h+.09,0,e));g.forEach((e,t)=>[f+.025,p-.005].forEach((n,r)=>a.push({at:e.clone().setY(n),order:.6+.25*t/g.length,chase:(t+r)%4,size:.05,colour:0xffd27a})));for(let e=-3.9;e<=3.91;e+=.78)for(let t of[3.6500000000000004,4.15,4.65])a.push({at:new P(e,f-.05,t),order:.85+Math.abs(e)*.02,chase:-1,size:.055,colour:0xffe6b0});for(let e of[-1,1])for(let t of[-1,0,1])a.push({at:new P(e*T_.middle+t*T_.step,6.74,4.04),order:.9,chase:-1,size:.07,colour:0xfff0cf});let _=`
    uniform float uTime; uniform float uFrom; uniform float uGlow;
    attribute vec4 how; attribute vec3 tint; varying vec3 vTint;
    float shining() {
      float t = uTime - uFrom - how.x * 2.6;
      // Each one stutters before it stays on
      float on = t < 0.0 ? 0.0 : t < 0.34 ? step(0.5, fract(sin(floor(t * 26.0) * 12.9 + how.w * 78.2) * 437.5)) : 1.0;
      float run = how.y < -0.5 ? 1.0 : 0.3 + 0.7 * step(mod(floor(uTime * 5.0) - how.y, 4.0), 1.5);
      return on * run;
    }`,v=new Float32Array(a.length*4),y=new Float32Array(a.length*3),x=new Float32Array(a.length*3);a.forEach((e,t)=>{v.set([e.order,e.chase,e.size,t*.618%1],t*4),new z(e.colour).toArray(y,t*3),e.at.toArray(x,t*3)});let S=new le().copy(new et(1,1));S.instanceCount=a.length,S.setAttribute(`how`,new tt(v,4)).setAttribute(`tint`,new tt(y,3)).setAttribute(`spot`,new tt(x,3));let C=new d(S,new t({uniforms:i,vertexShader:`${_} attribute vec3 spot; void main() { vTint = mix(vec3(0.42, 0.36, 0.27), tint * 1.15, shining()); gl_Position = projectionMatrix * modelViewMatrix * vec4(position * how.z + spot, 1.0); }`,fragmentShader:`varying vec3 vTint; void main() { gl_FragColor = vec4(vTint, 1.0);
#include <colorspace_fragment>
}`}));C.frustumCulled=!1;let w=new dt;w.setAttribute(`position`,new hn(x,3)).setAttribute(`how`,new hn(v,4)).setAttribute(`tint`,new hn(y,3));let T=new fn(w,new t({uniforms:i,transparent:!0,depthWrite:!1,blending:2,vertexShader:`${_} uniform float uHeight; void main() {
      vec4 p = modelViewMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * p;
      // A bulb gives as much light in total, however far away it is
      gl_PointSize = clamp(how.z * 11.0 * projectionMatrix[1][1] * uHeight * 0.5 / -p.z, 1.5, 90.0);
      vTint = tint * shining() * mix(0.05, 0.36, uGlow) * smoothstep(1.0, 6.0, -p.z);
    }`,fragmentShader:`varying vec3 vTint; void main() { float s = max(0.0, 1.0 - length(gl_PointCoord - 0.5) * 2.0); gl_FragColor = vec4(vTint * s * s, 1.0); }`}));T.frustumCulled=!1,T.renderOrder=4;let E=new u;T.onBeforeRender=e=>void(i.uHeight.value=e.getDrawingBufferSize(E).y),r.add(C,T);let D=(e,t,n,i,a,o,s)=>{let c=new ae({map:e,toneMapped:!1}),l=new d(new b(t,n),c);return l.position.set(i,a,o),l.userData.order=s,r.add(l),l},k=wg.slice(0,E_.length).map((e,t)=>{let r=D(u_(t_.w,t_.h,t=>o_(t,e),n),e1.w,e1.h,E_[t],e1.y,3.395,.55+t*.12);return{film:e.id,mesh:r,hot:0}}),ee=[-1,1].flatMap(e=>[-1,0,1].map(t=>D(new mt,T_.w,T_.h,e*T_.middle+t*T_.step,T_.y,3.3400000000000003,.9)));ee.forEach(e=>e.visible=!1);let A=new un().setCrossOrigin(`anonymous`),j=0,M=e=>{let t=++j;[e.now,e.soon].forEach((e,r)=>[0,1,2].forEach(i=>{let a=e[i],o=ee[r*3+i];if(!a)return void(o.visible=!1);let s=e=>{if(t!==j)return e.dispose();o.material.map?.dispose(),o.material.map=e,o.visible=!0,n()},c=()=>s(u_(t_.w,t_.h,e=>c_(e,a,r*4+i),n));if(!a.poster)return c();A.load(a.poster,e=>{e.colorSpace=Ee,e.anisotropy=8,s(e)},void 0,c)}))};D(u_(2048,128,e=>{let t=e.getContext(`2d`);t.fillStyle=`#fff6dd`,t.fillRect(0,0,2048,128),t.fillStyle=`rgb(60 40 20 / 0.16)`;for(let e of[10,116])t.fillRect(0,e,2048,3);t.textAlign=`center`,t.textBaseline=`middle`,t.font=`700 82px "Hanken Grotesk Variable", system-ui, sans-serif`,t.letterSpacing=`7px`,t.fillStyle=`#1c2029`,t.fillText(`NOW SHOWING: ${wg.find(e=>e.file).title.toUpperCase()}`,1024,68,1900)},n),h*2-.1,.5,0,(f+p)/2,m-.02,.62),D(u_(400,580,e=>{let t=e.getContext(`2d`);t.fillStyle=`#f7e6bd`,t.fillRect(0,0,400,580),t.fillStyle=`#8a5a34`,t.fillRect(0,262,400,18),t.fillRect(0,552,400,28);let n=[`#1f5f66`,`#a8322c`,`#27406e`,`#c98a2b`,`#20242c`,`#7f2a6b`];for(let[e,r]of[262,552].entries())for(let i=0;i<8;i++){let a=190+(i*53+e*31)%48;t.fillStyle=n[(i*5+e)%6],t.fillRect(22+i*45,r-a,39,a),t.fillStyle=`rgb(255 244 220 / 0.85)`,t.fillRect(36+i*45,r-a+26,11,a-76)}},n),.76,1.1,r1[0],r1[1]-.03,r1[2]+.145,.8),D(u_(512,460,e=>{let t=e.getContext(`2d`),n=t.createRadialGradient(256,90,20,256,200,380);n.addColorStop(0,`#ffe2a6`),n.addColorStop(1,`#a8612f`),t.fillStyle=n,t.fillRect(0,0,512,460),t.fillStyle=`rgb(90 40 20 / 0.16)`;for(let e=0;e<512;e+=32)t.fillRect(e,0,3,460);t.fillStyle=`#5d3a24`,t.fillRect(0,296,512,14);for(let[e,n]of[`#c8413f`,`#1f5f66`,`#c98a2b`,`#27406e`,`#7f2a6b`].entries()){let r=74+e*91;t.fillStyle=n,t.beginPath(),t.arc(r,256,38,0,Math.PI*2),t.fill(),t.fillStyle=`#fff1cf`,t.beginPath(),t.arc(r,256,13,0,Math.PI*2),t.fill()}t.fillStyle=`#5d3a24`,t.beginPath(),t.arc(256,118,54,0,Math.PI*2),t.fill(),t.fillStyle=`#fff8e6`,t.beginPath(),t.arc(256,118,45,0,Math.PI*2),t.fill(),t.strokeStyle=`#3a2418`,t.lineWidth=6,t.lineCap=`round`,t.beginPath(),t.moveTo(236,100),t.lineTo(256,118),t.lineTo(284,98),t.stroke()},n),1.22,1.12,n1[0],1.86,3.3150000000000004,.75);let N={uGlow:i.uGlow},te=new d(new b(t1.half*2,t1.high),new t({uniforms:N,vertexShader:`varying vec3 vAt; varying vec3 vEye; void main() { vAt = position; vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vAt; varying vec3 vEye; uniform float uGlow;
    const vec3 ROOM = vec3(2.1, ${(t1.high/2).toFixed(2)}, 5.0);
    float band(float v, float at, float half_) { return smoothstep(half_, half_ * 0.7, abs(v - at)); }
    void main() {
      vec3 way = normalize(vAt - vEye);
      // How far to the side walls, the floor or ceiling, and the end
      vec3 far = vec3((sign(way.x) * ROOM.x - vAt.x) / way.x, (sign(way.y) * ROOM.y * (way.y > 0.0 ? 1.12 : 1.0) - vAt.y) / way.y, -ROOM.z / min(way.z, -0.0001));
      float t = min(far.x, min(far.y, far.z));
      vec3 p = vAt + way * t;
      float deep = -p.z / ROOM.z;
      vec3 col;
      if (t == far.z) {
        // Curtains at the end, with the way into the hall between them
        float fold = 0.5 + 0.5 * sin(p.x * 26.0);
        col = mix(vec3(0.30, 0.02, 0.025), vec3(0.62, 0.07, 0.07), fold) * (0.55 + 0.45 * smoothstep(-1.2, 1.2, p.y));
        col = mix(col, vec3(0.05, 0.02, 0.02), band(p.x, 0.0, 0.34) * step(p.y, 0.62));
        col = mix(col, vec3(0.72, 0.5, 0.2), band(p.y, 0.86, 0.07));
      } else if (t == far.y && way.y < 0.0) {
        float lane = band(p.x, 0.0, 0.78);
        col = mix(vec3(0.20, 0.10, 0.06), vec3(0.50, 0.05, 0.06), lane);
        col = mix(col, vec3(0.66, 0.45, 0.18), band(abs(p.x), 0.7, 0.03));
      } else if (t == far.y) {
        // Round lamps in the ceiling
        vec2 q = vec2(p.x, fract(p.z * 0.8) / 0.8 - 0.62);
        col = vec3(0.34, 0.24, 0.16) + vec3(1.0, 0.82, 0.5) * (smoothstep(0.24, 0.2, length(q)) * 1.1 + 0.18 * smoothstep(0.9, 0.0, length(q)));
      } else {
        // Green walls with a brass rail, and a lit poster frame now and then
        float z = fract(p.z * 0.6);
        col = mix(vec3(0.05, 0.19, 0.17), vec3(0.03, 0.10, 0.10), step(p.y, -0.42));
        col = mix(col, vec3(0.72, 0.5, 0.2), band(p.y, -0.42, 0.03));
        float frame = band(z, 0.5, 0.26) * band(p.y, 0.32, 0.56);
        float sheet = band(z, 0.5, 0.22) * band(p.y, 0.32, 0.49);
        col = mix(col, vec3(0.62, 0.42, 0.16), frame);
        col = mix(col, 0.5 + 0.45 * cos(vec3(0.2, 2.0, 3.6) + floor(p.z * 0.6) * 2.1 + step(p.y, 0.1) * 1.6 + way.x), sheet * 0.85);
      }
      // Warm and brighter towards the lamps, and a little darker by day, when the street is bright
      col *= mix(vec3(1.0, 0.86, 0.66), vec3(0.95, 0.74, 0.5), deep) * mix(1.0, 0.72, deep) * mix(0.8, 1.05, uGlow);
      gl_FragColor = vec4(col, 1.0);
#include <colorspace_fragment>
}`}));te.position.set(0,.2+t1.high/2,3.212),r.add(te);let ne=new t({uniforms:{uGlow:i.uGlow},transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec2 vAt; varying vec3 vWay; varying vec3 vFace; void main() { vAt = uv; vec4 p = modelMatrix * vec4(position, 1.0); vWay = p.xyz - cameraPosition; vFace = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`varying vec2 vAt; varying vec3 vWay; varying vec3 vFace; uniform float uGlow; void main() {
      float slant = vAt.x * 0.45 + vAt.y + dot(normalize(vWay), vec3(0.8, 0.0, 0.3));
      float shine = smoothstep(0.55, 0.75, fract(slant)) * smoothstep(0.98, 0.9, fract(slant));
      float edge = pow(1.0 - abs(dot(normalize(vWay), normalize(vFace))), 3.0);
      vec3 sky = mix(vec3(0.80, 0.90, 0.95), vec3(0.95, 0.72, 0.42), uGlow);
      gl_FragColor = vec4(sky, clamp(0.07 + shine * 0.13 + edge * 0.5, 0.0, 0.7) * mix(1.0, 0.6, uGlow));
#include <colorspace_fragment>
}`}),ie=mx(new re({color:y_,roughness:1}),0);for(let[e,t,n,i]of[[.18,.025,2.2,1.06],[.09,.025,.5,2.3],[0,.04,1.5,3.2]]){let a=new d(new en(2.1,t,n),ie);a.position.set(0,e+t/2,C_+i),a.receiveShadow=!0,r.add(a)}let oe=[-1,1].map(t=>{let n=e(u1(t));n.position.set(t*t1.half,.2,3.3000000000000003);let i=new d(new b(t1.half-.24,t1.high-.5),ne);return i.position.set(-t*t1.half*.5,.3+(t1.high-.5)/2,0),i.renderOrder=3,n.add(i),r.add(n),{door:n,side:t}}),se=u_(192,336,e=>{let t=e.getContext(`2d`);t.fillStyle=`#f3dfb4`,t.fillRect(0,0,192,336),t.fillStyle=`#b3322f`,t.fillRect(16,60,160,96),t.fillStyle=`#fff1cf`,t.textAlign=`center`,t.font=`600 40px "Hanken Grotesk", sans-serif`,t.fillText(`Admit`,96,104),t.fillText(`one`,96,142),t.fillStyle=`#4a1712`,t.font=`600 30px "Hanken Grotesk", sans-serif`,t.fillText(`Row C`,96,212),t.fillText(`Seat 5`,96,248);for(let e=8;e<192;e+=16)t.fillRect(e,280,8,3)},n),ce=new d(new b(.24,.42).translate(0,-.21,0),new ae({map:se,side:2}));ce.position.set(n1[0],1.31,3.9850000000000003),ce.visible=!1,r.add(ce);let ue=-100,de=0,fe=null,me=r.children.filter(e=>e.userData.order!==void 0);return{group:r,hang:M,wakeUp:e=>void(ue=de+e),move(e,t){de=e,i.uTime.value=e,i.uFrom.value=ue,i.uGlow.value=t;for(let n of me){let r=e-ue-n.userData.order*2.6,i=r<0?0:r<.4?Math.sin(r*61+n.position.x*9)>0?.9:.25:1,a=k.find(e=>e.mesh===n);a&&(a.hot+=(+(fe===a.film)-a.hot)*.14),n.material.color.setScalar(B.lerp(.3-.12*t,.93,i)+.12*(a?.hot??0)),a&&n.scale.setScalar(1+.035*a.hot)}},doors(e){oe.forEach(({door:t,side:n})=>t.rotation.y=n*e*1.72)},ticket(e){ce.visible=e>0,ce.scale.y=Math.max(.001,e),ce.rotation.x=-.24},near(e){let t=new P,n=new ut,r=(r,i,a,o,s,c=.3)=>!!e.intersectBox(n.setFromCenterAndSize(new P(r,i,a),new P(o,s,c)),t);for(let[e,t]of k.entries())if(r(E_[e],e1.y,3.35,e1.w+.2,e1.h+.2))return{film:t.film};if(r(n1[0],1.6,3.5500000000000003,1.4,2,.8))return`booth`;if(r(...r1,.92,1.3))return`shelf`;for(let e of[-1,1])if(r(e*T_.middle,5.3,3.3000000000000003,4.6,2.8))return`boards`;return null},pick:e=>void(fe=e)}}var f1=`#a7a9b2`,p1=`#8b8d97`,m1=`#76809a`,h1=`#a9b3c8`,g1=`#23262f`,_1=`#f2bd45`,v1=`#cf4335`,y1=`#b5a57d`,b1=`#8a6340`,x1=.95,S1=1.32,C1={target:[.35,.95,.25],from:[.16,.62,1],size:[7.4,5.6]},w1={bevel:.03,colours:{[f1]:`stone`,[p1]:`stone`,[m1]:`metal`,[h1]:`metal`,[g1]:`metal`,[_1]:`paint`,[v1]:`gloss`,[y1]:`fabric`,[b1]:`wood`}},T1=e=>{e.turned([[0,.2],[1.1,.2],[1.5,.13],[1.66,0],[1.6,-.06],[0,-.06]].reverse(),0,0,1.66,m1,40);for(let t=0;t<8;t++)e.at(0,0,1.66,t*45,e=>e.tilted(.14,.06,.95,0,.19,.94,.12,h1));e.cylinder(.3,.36,.2,0,.18,1.66,h1,20);for(let t=0;t<16;t++)e.at(0,0,1.66,t*22.5+11,e=>e.cylinder(.035,.035,.04,0,.09,1.52,h1,6));e.turned([[0,-.3],[.96,-.3],[1.14,-.24],[1.22,-.06]],0,0,1.66,g1,40),e.mesh(new R(1.4,.05,8,48).rotateX(Math.PI/2),0,-.07,1.66,p1).mesh(new R(.98,.035,6,40).rotateX(Math.PI/2),0,-.3,1.66,h1);for(let t=0;t<8;t++)e.at(0,0,1.66,t*45+22.5,e=>{e.box(.1,.09,.62,0,-.38,.6,m1).box(.2,.12,.2,0,-.2,1.24,m1),e.mesh(new f(.055,.055,.36,12).rotateX(Math.PI/2),0,-.15,1.4,h1)});e.cylinder(.16,.2,.16,0,-.45,1.66,h1,18).mesh(new R(.4,.04,8,32).rotateX(Math.PI/2),0,-.5,1.66,v1);for(let t=0;t<3;t++)e.at(0,0,1.66,t*120,e=>e.rod([0,-.5,0],[0,-.5,.4],.028,v1,.028,6))},E1=e=>e.box(.26,.3,.42,0,0,.06,m1).box(.32,.05,.5,0,.3,.08,h1).mesh(new en(.17,.16,.03),0,.16,.28,1,!0),e0=`
  varying vec3 vSpot; varying vec3 vFrom;
  void main() { vSpot = position; vFrom = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,t0=`
  uniform float uOpen; uniform float uT; uniform float uDim;
  varying vec3 vSpot; varying vec3 vFrom;
  const float R = ${S1.toFixed(2)}; const float DEEP = 9.0;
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
  }`;function n0(e){let t=document.createElement(`canvas`);[t.width,t.height]=[512,208];let n=new ln(t);n.colorSpace=Ee,n.anisotropy=8;let r=()=>{let r=t.getContext(`2d`);r.fillStyle=`#e0ddd0`,r.fillRect(0,0,512,208),r.strokeStyle=`#a8392f`,r.lineWidth=12,r.strokeRect(12,12,488,184),r.fillStyle=`#26272c`,r.textAlign=`center`,r.font=`700 56px "Hanken Grotesk Variable", system-ui, sans-serif`,e.forEach((e,t)=>r.fillText(e,256,92+t*64,450)),n.needsUpdate=!0};return r(),document.fonts.load(`700 56px "Hanken Grotesk Variable"`).then(r,()=>null),n}var r0=e=>{e.mesh(new R(.72,.065,10,44).rotateX(Math.PI/2),0,0,0,v1);for(let t=0;t<5;t++)e.at(0,0,0,t*72,e=>e.rod([0,0,0],[0,0,.7],.045,v1));e.cylinder(.13,.13,.14,0,-.05,0,h1,16)};function i0(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`),r=n.createRadialGradient(64,64,0,64,64,64);return e.forEach(([e,t])=>r.addColorStop(e,`rgba(255,255,255,${t})`)),n.fillStyle=r,n.fillRect(0,0,128,128),new ln(t)}function a0(e,n){let r=new O,i=t=>{let r=new Tu(w1);return t(r),r.build(e,n)},a=i(T1);a.position.set(0,1.05,-1.66);let o=i(r0);o.position.set(0,.46,1.66),a.add(o);let s=i0([[0,1],[.3,.55],[.65,.14],[1,0]]),c=(e,t,n,r=n)=>{let i=new ae({map:e,color:t,transparent:!0,blending:2,depthWrite:!1,fog:!1,opacity:0});return{material:i,mesh:new d(new b(n,r),i)}},l=c(s,9059839,15);l.mesh.rotation.x=-Math.PI/2,l.mesh.position.y=.24;let u=new d(new R(1.66,.035,8,60).rotateX(Math.PI/2),new ae({color:0xb06bff,fog:!1}));u.position.y=1.02;let[p,m,h]=[{value:.3},{value:0},{value:0}],g=new d(new gt(1.33,44).rotateX(-Math.PI/2),new t({uniforms:{uOpen:p,uT:m,uDim:h},vertexShader:e0,fragmentShader:t0}));g.position.y=.9299999999999999,g.visible=!1;let _=new re({color:0xb9c0cc,roughness:.25,metalness:.7}),v=new re({color:3817552,roughness:.5,metalness:.5}),y=(e,t)=>new d(new f(e,e,1,12).translate(0,.5,0),t),x=[-1,1].map(e=>{let[t,n]=[y(.075,v),y(.04,_)];return r.add(t,n),{side:e,tube:t,rod:n}}),[S,C,w]=[new P,new P,new P],T=()=>x.forEach(({side:e,tube:t,rod:n})=>{S.set(e*1.42,.97,-.62),C.set(e*1.3,-.1,1.25).applyEuler(a.rotation).add(a.position),w.copy(C).sub(S);let r=w.length();for(let e of[t,n])e.position.copy(S),e.quaternion.setFromUnitVectors(new P(0,1,0),w.clone().normalize()),e.visible=a.rotation.x<-.05;t.scale.y=Math.min(.95,r*.62),n.scale.y=r});T();let E=i(E1);E.position.set(2.35,1.92,-1.55);let D=new d(new b(1.16,.44),new re({map:n0([`Nothing to`,`see here`]),roughness:.8}));D.rotation.y=B.degToRad(24),D.position.set(-1.75,.85,2.55),D.translateZ(.062);let k=[80,135,225,280].map(e=>{let t=c(s,0xffb35c,2.3);return t.mesh.rotation.x=-Math.PI/2,t.mesh.position.set(Math.sin(B.degToRad(e))*1.86,1.05,Math.cos(B.degToRad(e))*1.86),t}),[ee,A]=[c(s,5233151,4.2),c(s,0xffc27a,6.5,4.6)];ee.mesh.rotation.x=A.mesh.rotation.x=-Math.PI/2,ee.mesh.position.set(2.5,.27,2.2),A.mesh.position.set(-.3,.26,3.4);let j=new tn(new gn({map:s,color:0x9a4dff,transparent:!0,blending:2,depthWrite:!1,fog:!1,opacity:0}));j.scale.setScalar(9),j.position.y=1.4;let M=document.createElement(`canvas`);[M.width,M.height]=[96,128];let N=new ln(M);N.colorSpace=Ee;let te=new d(new b(.7,.9),new ae({map:N,fog:!1}));te.position.set(2.55,1.735,1.25),te.rotation.set(-.24,B.degToRad(-14),0,`YXZ`),te.translateZ(.19);let ne=new tn(new gn({map:s,transparent:!0,blending:2,depthWrite:!1,fog:!1,opacity:.35}));ne.scale.setScalar(2.1),ne.position.copy(te.position);let ie=e=>{let t=M.getContext(`2d`),n={wait:`#4fd9ff`,wrong:`#ff4b3e`,right:`#54f09a`}[e];t.fillStyle=`#0b0e15`,t.fillRect(0,0,96,128),t.fillStyle=n,t.fillRect(10,8,76,18);for(let e=0;e<12;e++)t.fillRect(12+e%3*26,36+Math.floor(e/3)*22,20,15);N.needsUpdate=!0,ne.material.color.set(n)};ie(`wait`),r.add(...[...k,ee,A].map(e=>e.mesh),E,D,a,l.mesh,u,g,j,te,ne);let oe=0;return{group:r,lamp:ie,open(e,t){oe=t,o.rotation.y=-e*Math.PI*3,a.rotation.x=-t*1.95,u.visible=t<.02,g.visible=t>.01,p.value=.35+.75*t,T()},dim:e=>void(h.value=e),move(e,t,n){m.value=e,E.rotation.y=Math.sin(e*.35)*1.3+Math.sin(e*.13)*.8;let r=.5+.5*Math.sin(e*Math.PI*2/5.2),i=Math.max(t,oe);k.forEach(e=>e.material.opacity=.55*t),[ee.material.opacity,A.material.opacity]=[.3*t,.26*t],l.material.opacity=i*(.16+.24*r+oe*.25),j.material.opacity=i*(.1+.3*r)*(1-n*.75)+oe*.2,u.material.color.setHex(0xb06bff).multiplyScalar(.45+.75*r)}}}var o0=`#ecd9b4`,s0=`#cdb48a`,c0=`#b2946a`,l0=`#a8482f`,u0=`#5f3a26`,d0=`#d9a441`,f0=`#3a3f46`,p0={bevel:.05,plain:.12,colours:{[o0]:`plaster`,[s0]:`stone`,[c0]:`stone`,[l0]:`tiles`,[u0]:`wood`,[d0]:`metal`,[f0]:`metal`}},m0={y:13.75,out:1.84,r:1.34},h0=18.25;function g0(e,t,n,r,i){let a=t/2;e.box(t+.34,.16,.3,0,r-.16,i,s0);for(let t of[-a-.09,a+.09])e.box(.18,n,.2,t,r,i,s0);for(let t=0;t<7;t++){let o=Math.PI*(t+.5)/7;e.at(Math.cos(o)*(a+.09),r+n+Math.sin(o)*(a+.09),0,0,e=>e.box(.24,.24,.2+(t===3?.08:0),0,-.12,i,s0))}e.window(t,n,0,r,i+.02).window(t*.72,a*.72,0,r+n,i+.02),e.box(.05,n+a*.6,.06,0,r,i+.06,f0).box(t,.05,.06,0,r+n*.55,i+.06,f0)}function _0(){let e=new O,t=new re({color:0xd9a441,metalness:.35,roughness:.4,emissive:0xffa53d,emissiveIntensity:0,side:2}),n=[[0,0],[.24,-.02],[.36,-.14],[.42,-.5],[.5,-.82],[.68,-1.04],[.64,-1.06]].map(([e,t])=>new u(e,t)),r=new d(new cn(n,28),t),i=new d(new sn(.13,12,8),t);return i.position.y=-1.08,e.add(r,i),e.position.y=h0,{bell:e,brass:t}}var v0=()=>new R(m0.r+.07,.11,10,72);function y0(){let e=1024,t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`),r=n.createRadialGradient(512,512,60,512,512,512);r.addColorStop(0,`#fff6dd`),r.addColorStop(.75,`#fbe6b8`),r.addColorStop(1,`#eccb8a`),n.fillStyle=r,n.fillRect(0,0,e,e),n.strokeStyle=n.fillStyle=`#2b211a`;let i=(e,t)=>{n.lineWidth=t,n.beginPath(),n.arc(512,512,e,0,Math.PI*2),n.stroke()};i(486,12),i(436,5),i(286,5);for(let e=0;e<60;e++)n.save(),n.translate(512,512),n.rotate(e*Math.PI/30),n.fillRect(e%5?-3:-9,-482,e%5?6:18,44),n.restore();n.textAlign=`center`,n.textBaseline=`middle`,n.font=`700 116px Georgia, "Times New Roman", serif`,[`XII`,`I`,`II`,`III`,`IIII`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`].forEach((e,t)=>{n.save(),n.translate(512,512),n.rotate(t*Math.PI/6),n.translate(0,-360),n.scale(e.length>3?.72:.9,1),n.fillText(e,0,4),n.restore()}),n.fillStyle=`#c98f35`;for(let e=0;e<16;e++)n.save(),n.translate(512,512),n.rotate(e*Math.PI/8),n.beginPath(),n.moveTo(-16,-70),n.lineTo(0,e%2?-150:-200),n.lineTo(16,-70),n.fill(),n.restore();n.beginPath(),n.arc(512,512,82,0,Math.PI*2),n.fill();let a=new ln(t);return a.colorSpace=Ee,a.anisotropy=8,new re({map:a,emissiveMap:a,emissive:0xffffff,emissiveIntensity:0,roughness:.5})}function b0(e,t){let n=new I;return n.moveTo(-t*.35,-e*.22),n.lineTo(-t*.3,e*.55),n.lineTo(-t,e*.72),n.lineTo(0,e),n.lineTo(t,e*.72),n.lineTo(t*.3,e*.55),n.lineTo(t*.35,-e*.22),new ue(n,{depth:.04,bevelEnabled:!1})}var x0=(e={})=>new ae({vertexColors:!0,...e}),S0=e=>(e.children.forEach(e=>e.castShadow=e.receiveShadow=!1),e),C0=null;function w0(){if(C0)return C0;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,0.85)`),n.addColorStop(.5,`rgba(255,255,255,0.3)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),C0=new ln(e)}var T0={build(e){e.soft(.66,.38,.28,0,0,0,`#8a5430`,.16).of(`fabric`).box(.32,.25,.01,-.15,.06,.143,`#d9b878`);for(let t=0;t<6;t++)e.box(.3,.008,.008,-.15,.09+t*.036,.15,`#a9854a`);e.of(`metal`);for(let t of[.12,.23])e.rod([t,.12,.14],[t,.12,.18],.035,G,.032,18);e.rod([.27,.37,-.07],[.47,.9,-.1],.008,J).of()},alive({part:e,every:t,sound:n}){let r=x0(),i=new z(0xbdb196),a=new z(0xffffff);r.color.copy(i),S0(e([.17,.23,.143],e=>e.box(.2,.07,.01,0,0,0,`#ffe3a0`).box(.16,.005,.004,0,.018,.006,K),r));let o=S0(e([.15,.235,.152],e=>e.box(.007,.06,.006,0,0,0,yl),x0())),s=x0({transparent:!0}),c=[0,1,2].map(t=>{let n=S0(e([0,.5,.1],e=>e.pillow(.075,.055,.02,0,0,0,t%2?`#fff4d6`:G,0,.9).box(.011,.16,.012,.03,0,0,t%2?`#fff4d6`:G).box(.055,.018,.012,.055,.145,0,t%2?`#fff4d6`:G),s));return n.scale.setScalar(.001),n});return t(e=>{r.color.copy(n.playing?a:i),o.position.x=.15+(n.playing?.004*Math.sin(e*5):0),c.forEach((t,r)=>{let i=(e*.28+r/3)%1;t.position.set(-.15+r*.16+.08*Math.sin(e*1.5+r*2),.42+i*.75,.12),t.rotation.z=.25*Math.sin(e*1.9+r),t.scale.setScalar(n.playing?Math.max(.001,Math.sin(i*Math.PI)*1.15):.001)})}),{press:()=>n.play(!n.playing),say:()=>n.playing?`Turn it off`:`Turn it on`}}},E0=`#d58a42`,ev=`#a95f28`,tv=`#f3dfbd`,nv={build(e){e.of(`fabric`).pillow(.13,.075,.2,.1,.045,.22,tv,0,.8).pillow(.13,.075,.2,.25,.045,.2,tv,0,.8).of()},alive({part:e,every:t,sound:n}){let r=e([0,0,0],e=>{e.of(`fabric`).pillow(.68,.36,.46,-.02,.17,0,E0,0,.82).pillow(.36,.33,.4,-.22,.17,.07,E0,0,.88).pillow(.3,.12,.13,-.12,.06,.27,E0,0,.85);for(let[t,n]of[[-.27,.165],[-.15,.18],[-.03,.18],[.09,.17]])e.tube(Array.from({length:7},(e,r)=>{let i=.45+r*.37;return[t+.02*Math.sin(r),.17+Math.sin(i)*n*1.02,Math.cos(i)*n*1.27]}),.016,ev,16);e.of()}),i=e([-.33,.07,-.05],e=>e.of(`fabric`).tube([[0,0,0],[-.1,-.01,.12],[-.06,-.015,.29],[.1,-.02,.38],[.26,-.02,.4]],.043,E0,26).globe(.046,.26,-.02,.4,tv).of()),a=e([.2,.16,.14],e=>{e.of(`fabric`).pillow(.3,.25,.25,0,0,0,E0,0,.95).pillow(.16,.1,.08,0,-.045,.105,tv,0,.95).pillow(.036,.024,.02,0,-.012,.146,`#c9606a`,0,.9);for(let t of[-1,1]){e.rod([t*.09,.08,-.01],[t*.115,.19,-.015],.055,E0,.006,12).rod([t*.09,.085,.014],[t*.112,.168,.006],.034,`#e8a99a`,.004,10);for(let n of[-.045,-.06])e.rod([t*.05,n,.13],[t*.2,n*1.4+.02,.1],.0025,q,.001,5)}for(let t of[-.035,0,.035])e.tube([[t,.07,.108],[t*1.1,.115,.06],[t*1.1,.126,0]],.009,ev,8);e.of()}),o=t=>{let n=S0(e([0,0,0],e=>{for(let n of[-1,1])t?e.pillow(.058,.052,.02,n*.066,.022,.118,`#9fc25a`,0,.95).pillow(.017,.044,.02,n*.066,.022,.125,K,0,.95):e.tube([[n*.04,.02,.123],[n*.066,.008,.124],[n*.092,.022,.112]],.006,`#4a2c16`,8)},x0()));return a.add(n),n},[s,c]=[o(!1),o(!0)];c.visible=!1;let l=e=>{a.position.y=.16+.13*e,a.rotation.set(.24-.3*e,.2-.25*e,-.2*(1-e)),s.visible=e<.5,c.visible=e>=.5};l(0);let u=0;return t(e=>{let t=Math.sin(e*1.5);r.scale.set(1+.006*t,1+.028*t,1+.012*t),i.rotation.y=u?.14*Math.sin(e*3.2):.03*Math.sin(e*.5)}),{press(){return n.purr(),e=>{let t=B.smoothstep(e,.1,.8)*(1-B.smoothstep(e,5.2,6.6));return u=t,l(t),e>2.3&&e<2.6&&([s.visible,c.visible]=[!0,!1]),a.rotation.y+=t*.3*Math.sin(e*1.3),e<6.7}},say:()=>`Stroke it again`}}},rv=1.8,iv={z:-1.68,w:1.09,h:2.15};function av(e,t,n,r,i){e.window(1.2,1.2,t-i*.01,n,r,`side`).of(`paint`);for(let a of[-.64,.64])e.box(.16,1.4,.1,t+i*.03,n-.08,r+a,H);e.box(.16,.1,1.38,t+i*.03,n+1.2,r,H).box(.24,.08,1.5,t+i*.06,n-.1,r,H).box(.05,1.2,.05,t+i*.06,n,r,H).box(.05,.05,1.2,t+i*.06,n+.72,r,H).of()}function ov(e,t,n){e.window(1.1,1.32,t,n,.05).of(`paint`);for(let r of[-1,1]){e.box(.09,1.5,.14,t+r*.58,n-.08,.12,H);let i=t+r*.86;e.box(.06,1.46,.06,i-.19,n-.05,.13,_l).box(.06,1.46,.06,i+.19,n-.05,.13,_l);for(let t of[0,.7,1.39])e.box(.36,.07,.05,i,n-.05+t,.13,_l);for(let t=0;t<18;t++)t!==8&&t!==9&&e.tilted(.33,.012,.055,i,n+.05+t*.073,.125,.7,`#3a918d`)}e.box(1.25,.1,.14,t,n+1.31,.12,H).box(1.4,.08,.28,t,n-.12,.17,H).box(.05,1.32,.05,t,n,.13,H).box(1.1,.045,.05,t,n+.86,.13,H).of()}var sv=[{at:[-5.4,0,rv],build(e){e.box(5.4,6,.16,2.6,.35,0,H).box(5.1,2.8,.04,2.6,3.4,-.1,`#4a6a86`).box(5.1,2.8,.04,2.6,.4,-.1,`#8dbcb0`).box(5.42,.55,.18,2.6,.35,.01,_l).box(5.44,.16,.2,2.6,3.25,.01,pl);for(let t of[1.3,3.9])for(let n of[1.25,4.35])ov(e,t,n);for(let t of[1.3,3.9])for(let n of[1.25,4.35])e.box(1.35,1.55,.04,t,n-.1,-.13,H).box(1.15,1.35,.04,t,n,-.15,`#a9c4d4`).box(.06,1.35,.04,t,n,-.17,H);for(let t of[1.3,3.9]){e.box(1.4,.24,.3,t,3.93,.32,U);for(let n=0;n<5;n++)e.bush(.18,t-.52+n*.26,4.24+n%2*.05,.34,n%2?hl:ml,48,n%2?bl:`#f0e3c4`);for(let n=0;n<4;n++)e.of(`leaf`).fronds(3,.42,.06,t-.45+n*.3,4.12,.44,ml,.35).of()}}},{at:[5.4,0,rv],build(e){for(let[t,n]of[[1.48,-4.66],[2.68,-1.34]])e.box(t,2.9,.16,n,.35,0,dl).box(t+.01,.55,.18,n,.35,.01,_l).box(t-.1,2.8,.04,n,.4,-.1,`#e9c98b`);e.box(1.24,.65,.16,-3.3,2.6,0,dl).box(1.44,.12,.24,-3.3,2.56,0,H).box(.1,2.25,.24,-3.95,.35,0,H).box(.1,2.25,.24,-2.65,.35,0,H),e.box(5.6,.3,1.9,-2.7,0,1,gl).box(1.6,.15,.5,-3.3,0,2.15,gl).tilted(6,.14,2.3,-2.7,2.85,1.05,.24,fl);for(let t of[-5.2,-2,-.2])e.of(`stone`).box(.32,.22,.32,t,.3,1.75,gl).of(`wood`).turned([[.12,0],[.12,.12],[.085,.2],[.105,.6],[.085,1.5],[.12,1.62],[.12,1.9],[.15,2]],t,.52,1.75,U,16).of();e.box(5.4,.13,.13,-2.7,2.5,1.75,U);for(let t=0;t<9;t++)e.tilted(.07,.09,2.2,-5.2+t*.63,2.74,1.05,.24,W);e.of(`metal`).rod([-5.7,2.6,2.22],[.3,2.6,2.22],.06,`#8d969b`).of(),ov(e,-1.1,1.25),tu(e,-.95,.3,.75,yl,-14),e.of(`wood`).cylinder(.26,.26,.04,-1.72,.86,.8,U,24).rod([-1.72,.3,.8],[-1.72,.86,.8],.03,W,.03).cylinder(.12,.17,.05,-1.72,.3,.8,W,18).of(),ou(e,-1.72,.9,.82,q,_l),e.of(`metal`).box(.1,.16,.04,-2.36,2.05,.1,K).tube([[-2.36,2.13,.12],[-2.36,2.26,.2],[-2.36,2.2,.28]],.014,K).turned([[.03,.12],[.12,.02],[.11,.02],[.03,.1]],-2.36,2.09,.28,K,18).of(),e.window(.1,.12,-2.36,1.99,.28),e.of(`fabric`).box(1.05,.03,.55,-3.3,.3,.55,`#8a6a45`).box(.92,.035,.42,-3.3,.3,.55,`#a8855a`).of(`stone`).turned([[0,0],[.12,0],[.14,.45],[.12,.45],[.1,.03]],-2.35,.3,.32,`#3f86a0`,20).of(`fabric`).rod([-2.37,.34,.32],[-2.31,1.05,.26],.045,yl,.02).of(`wood`).tube([[-2.31,1.03,.26],[-2.3,1.16,.25],[-2.24,1.2,.25],[-2.21,1.13,.25]],.014,W).of(),Tl(e,-4.65,.3,.8,.8,G),El(e,-.35,.3,.55,.6,12),e.of(`wood`).tube([[-5.45,0,1.95],[-5.3,.9,1.88],[-5.42,1.7,1.92],[-5.2,2.6,1.95],[-4.7,2.85,1.7]],.045,W).of();for(let[t,n,r,i]of[[-5.35,2.55,1.95,.42],[-4.9,2.82,1.8,.38],[-5.42,1.95,1.92,.32],[-4.4,2.88,1.62,.3],[-5.3,3.02,1.4,.36],[-5.5,1.4,1.92,.22],[-3.95,2.92,1.5,.2]])e.bush(i,t,n,r,ml,170,bl,.9)}},{at:[-3.9,.35,.03],swing:104,door:{on:1},build(e){e.of(`paint`).box(1.2,2.2,.07,.6,0,0,_l);for(let t of[.34,.86])for(let[n,r]of[[.16,.62],[.96,.72],[1.8,.28]])e.box(.38,r,.11,t,n,0,`#276a68`).box(.29,r-.1,.135,t,n+.05,0,`#348a86`);e.of(`metal`).rod([1.09,1.04,-.12],[1.09,1.04,.12],.025,G).globe(.055,1.09,1.04,.13,G).globe(.055,1.09,1.04,-.13,G).box(.1,.24,.085,1.09,.92,0,G).box(.26,.06,.09,.6,.85,0,G).tube([[.54,1.5,.06],[.55,1.4,.075],[.6,1.37,.08],[.65,1.4,.075],[.66,1.5,.06]],.014,G).of()}},{at:[0,0,0],build(e){for(let[t,n]of[[7.2,-2.7],[3,4.8]])e.box(t,.85,.24,n,0,6.15,H).box(t,.2,.3,n,0,6.15,gl).of(`tiles`).tilted(t,.05,.26,n,.9,6.26,.45,fl).tilted(t,.05,.26,n,.9,6.04,-.45,fl).of();for(let t of[-6.15,6.15])e.box(.24,.85,12.3,t,0,0,H).box(.3,.2,12.3,t,0,0,gl).of(`stone`).box(.4,.09,12.3,t,.85,0,`#b5532f`).of();for(let t of[1.05,3.15])e.box(.45,1.35,.45,t,0,6.15,H).box(.52,.22,.52,t,0,6.15,gl).box(.58,.09,.58,t,1.35,6.15,H).of(`stone`).globe(.17,t,1.58,6.15,`#b5532f`).of();for(let[t,n]of[[1.27,82],[2.93,98]])e.at(t,.12,6.1,n,e=>{e.of(`metal`).box(.8,.035,.035,.4,.08,0,K).box(.8,.035,.035,.4,.78,0,K);for(let t=0;t<8;t++)e.rod([.02+t*.109,0,0],[.02+t*.109,.88+Math.sin(t/7*Math.PI)*.16,0],.012,K).globe(.024,.02+t*.109,.9+Math.sin(t/7*Math.PI)*.16,0,G);e.of()});e.of(`gloss`).cylinder(.27,.29,.14,4.1,.08,5.4,K,26).cylinder(.235,.235,.95,4.1,.22,5.4,yl,28).turned([[.235,0],[.29,.02],[.29,.07],[.24,.12],[.13,.2],[0,.23]],4.1,1.17,5.4,yl,28).cylinder(.25,.25,.03,4.1,.3,5.4,`#a52e22`,28).box(.24,.03,.03,4.1,1.03,5.63,K).box(.16,.12,.012,4.1,.8,5.636,q).box(.11,.012,.004,4.1,.87,5.644,K).box(.08,.012,.004,4.1,.84,5.644,K).of(),e.of(`wood`).tube([[-4.75,0,4.7],[-4.6,.7,4.6],[-4.66,1.5,4.55],[-4.55,2.5,4.6]],.2,W,14).tube([[-4.62,1.4,4.56],[-4.2,2,4.8],[-3.85,2.6,4.9]],.1,W).tube([[-4.64,1.5,4.56],[-4.95,2.3,4.35],[-5.1,3.2,4.2]],.1,W);for(let[t,n]of[[-5.15,4.85],[-4.4,5.05],[-4.55,4.25]])e.tube([[-4.7,.35,4.65],[(t-4.7)/2,.16,(n+4.65)/2],[t,.08,n]],.07,W);e.of();for(let[t,n,r,i,a]of[[-4.6,3.05,4.6,1.1,ml],[-3.75,2.75,4.95,.78,hl],[-5.2,3.55,4.2,.78,hl],[-5.35,2.7,4.8,.62,ml],[-4.3,3.75,4.5,.7,ml]])e.bush(i,t,n,r,a,300,void 0,.88);for(let[t,n,r]of[[-3.55,2.3,5.55],[-4.7,2.5,5.55],[-5.35,3.1,5],[-4.05,3.35,5.45],[-3.15,2.9,5.35],[-4.95,3.5,5],[-4.3,2.85,5.6]])e.of(`leaf`).globe(.12,t,n,r,`#e59a2e`).of();e.of(`stone`).box(6.4,.08,.6,-2.9,.1,5.62,`#5a4030`).of();for(let t=0;t<14;t++)e.bush(.24+t%3*.05,-5.8+t*.45,.36,5.6+t%2*.1,t%2?ml:hl,70,[bl,`#f0e3c4`,G,void 0][t%4],.9)}}],cv=[{rooms:[`living-room`,`kitchen`],names:[`To the kitchen`,`To the living room`],gap:{at:[-.07,1.4,iv.z],size:[.7,2.1,iv.w]},path:[[1.5,1.85,-1.3,75,-65],[-.07,1.85,iv.z,90,-90],[-1.4,1.85,-1.75,80,-80]]},{rooms:[`kitchen`,`my-room`],names:[`Upstairs to my room`,`Down to the kitchen`],gap:{at:[-4.87,1.5,-.9],size:[.85,2,2.8]},back:{at:[-4.87,3.8,.45],size:[.95,1.1,1.9]},path:[[-3.45,1.85,-1.9,55,-125],[-4.08,1.85,-2.6,70,-110],[-4.76,1.88,-2.85,140,-50],[-4.87,2.02,-2.2,180,0],[-4.87,2.35,-1.6,180,0],[-4.87,3.1,-.4,180,0],[-4.87,4.35,.85,195,0],[-4.45,4.86,1.3,260,25],[-3.5,4.86,1.1,320,45]]},{rooms:[`my-room`,`terrace`],names:[`To the terrace`,`To my room`],gap:{at:[-.07,4.5,iv.z],size:[.7,2.1,iv.w]},path:[[-1.6,4.86,-1.6,-75,75],[-.07,4.9,iv.z,-90,90],[1.1,4.96,-1.6,-70,80]]}],lv=.64,uv=4.5;function dv(e,t,n,r,i){let a=i===`left`?-1:1;e.of(`plaster`).box(8,uv,.1,0,0,-4,t).box(.1,uv,8,-3.98*a,0,0,n),e.box(.1,uv,1.85,3.98*a,0,-3.075,n).box(.1,uv,4.45,3.98*a,0,1.775,n).box(.1,1.1400000000000001,1.7,3.98*a,3.36,-1.3,n),e.of(`paint`).box(7.9,.24,.05,0,0,-3.93,r).box(7.9,.04,.08,0,.22,-3.92,r).box(.05,.24,7.9,-3.91*a,0,0,r).box(.05,.24,1.75,3.91*a,0,-3.025,r).box(.05,.24,4.35,3.91*a,0,1.725,r),e.box(7.9,.1,.1,0,4.4,-3.92,r).box(7.9,.05,.16,0,4.45,-3.9,r).box(.1,.1,7.9,-3.9*a,4.4,0,r),e.of(`gloss`).box(.03,.22,.16,3.92*a,2,-.12,`#fbf8ef`).box(.03,.09,.06,3.9*a,2.07,-.12,`#e6dfce`).box(.2,.14,.03,.2*a,.42,-3.93,`#fbf8ef`).of()}function fv(e){let[t,n,r]=[.427,.511,-2.05],i=t/n,a=e=>t+(e-r+.3)*i,[o,s,c]=[-2.42,3.4,4.68],l=e=>r-.3+(e-t)/i;for(let i=0;i<11;i++){let[a,o]=[(i+1)*t,r+i*n];e.of(`wood`).box(1.2,.07,.62,-3.31,a-.07,o,U).of(`paint`).box(1.2,.37,.04,-3.31,a-t,o-.23,q),e.of(`fabric`).box(.72,.014,.6,-3.31,a,o,`#e9d7b0`).box(.6,.018,.61,-3.31,a,o,_l).box(.72,.36,.014,-3.31,a-t,o-.257,`#e9d7b0`).box(.6,.36,.018,-3.31,a-t,o-.26,_l).of()}let[u,d]=[.1,-.56],f=[[o,0],[o,a(o)+u],[l(c-u),c],[s,c],[s,a(s)+d],[l(-d),0]];e.of(`paint`).board(f,.08,-3.94,q).board(f,.09,-2.68,q),e.board([[l(-d),0],[s,a(s)+d],[s,0]],.05,-2.7,`#d9e6dc`),e.box(.05,.16,s-l(-d)-.35,-2.66,.06,(s+l(-d)+.35)/2,q),e.box(1.3,4.5,.05,-3.31,0,s,`#d9e6dc`).box(1.3,.16,.05,-3.31,.06,s+.03,q),e.box(.05,2.16,1.16,-2.665,.06,1.95,q).box(.05,2.04,.98,-2.64,.08,1.95,`#8dbcb0`);for(let[t,n]of[[.24,.78],[1.16,.8]])e.box(.03,n,.72,-2.615,t,1.95,`#7fafa3`).box(.03,n-.1,.62,-2.608,t+.05,1.95,`#9ac7bb`);e.of(`metal`).globe(.045,-2.57,1.08,1.55,G).of(`wood`);let p=(t,n,r,o,s)=>e.tilted(o,s,Math.hypot(n-t,(n-t)*i),-2.68,a((t+n)/2)+r,(t+n)/2,-Math.atan(i),U),m=1.52;p(o,l(c-u),u+.02,.15,.05),p(o,m,1.08,.11,.09);for(let t=1;t<16;t++){let n=o+(m-o)*t/16;e.of(`paint`).rod([-2.68,a(n)+u,n],[-2.68,a(n)+1.06,n],.026,q).globe(.042,-2.68,a(n)+.58,n,q)}e.of(`wood`).box(.18,1.62,.18,-2.68,0,o-.04,U).box(.24,.06,.24,-2.68,1.62,o-.04,W).box(.22,.2,.22,-2.68,0,o-.04,W).globe(.11,-2.68,1.78,o-.04,U),e.box(.15,1.25,.15,-2.68,a(m)+u-.1,1.57,U).of()}var pv=(e,t,n=!1)=>{e.of(`wood`);for(let r=0;r<24;r++){let i=-3.83+r*.333,a=n&&i>.66&&i<3.32?-2.55:-4,o=r;for(;a<4;){let n=Math.min(4-a,o===r?.9+r*5%7*.3:2.6);e.box(n-.012,.06,.322,a+n/2,0,i,t[(o*7+r)%t.length]),a+=n,o++}}e.of()},mv=(e,t,n,r)=>Array.from({length:n},(i,a)=>{let o=a/(n-1),s=n=>e[n]+(t[n]-e[n])*o;return[s(0),s(1)-4*o*(1-o)*r,s(2)]}),hv=e=>[e,4.12,-3.8],gv=[mv(hv(-3.6),hv(-1.2),7,.24),mv(hv(-1.2),hv(1.2),7,.24),mv(hv(1.2),hv(3.6),7,.24)],[_v,vv,yv]=[[-4.18,4.1,-5.85],[4.02,4.3,-6.02],[4.02,4.3,3.7]],bv=[mv(_v,vv,15,.42),mv(vv,yv,17,.5)],xv=(e,t,n)=>{for(let r of t){e.of().tube(r,.013*n,K,60);for(let[t,i,a]of r.slice(1,-1))e.of(`metal`).cylinder(.022*n,.026*n,.07*n,t,i-.075*n,a,K,12)}e.of()},Sv=(e,t,n)=>{let r=[[0,0],[.03,.008],[.052,.035],[.056,.065],[.044,.1],[.024,.13],[.022,.145]].map(([e,t])=>[e*n,t*n]);for(let i of t)for(let[t,a,o]of i.slice(1,-1))e.turned(r,t,a-.215*n,o,`#ffffff`,16)},Cv=.075,wv=[{name:`wall-1`,x:-.25,y:0,w:1.12,h:1.4933,wood:U,colours:[`#9ccbd6`,`#5f8f7a`,`#f7e2a0`]},{name:`wall-2`,x:-1.49,y:.8667,w:.8356,h:.6267,wood:G,colours:[`#e6d3a8`,`#4f8f8b`,`#e08a4f`]},{name:`wall-3`,x:-1.49,y:0,w:.8356,h:.6267,wood:U,colours:[`#f0c79a`,`#8a4a3a`,`#cf5c48`]},{name:`wall-4`,x:.8883,y:.8667,w:.6267,h:.6267,wood:G,colours:[`#cfe0dc`,`#3c5d8a`,`#e6dcc5`]},{name:`wall-5`,x:1.255,y:0,w:1.36,h:.6267,wood:U,colours:[`#f3b98a`,`#2f6f7d`,`#fff0c4`]},{name:`wall-6`,x:1.6883,y:.8667,w:.4933,h:.6267,wood:W,colours:[`#e8dcc0`,`#5c7f4c`,`#d98b4a`]}],Tv=e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e),Ev={wall:`#ffffff`,finish:Cl,ways:cv,entry:{gate:{at:[4.2,3.4,17],look:[1.6,2.4,1.8]},in:{at:[2.1,1.85,1.5],look:[2.3,1.55,-3.5]},out:[[2.4,1.85,-.5,100],[2.1,1.85,.7,178],[2.1,1.85,2.4,180],[2.4,1.95,5.4,190],[3.8,2.8,9,290]],front:1.45,door:[2.1,2.5,2],view:{target:[0,4.1,0],size:[15.5,11.5],from:[.24,.24,1]}},yard:{letterbox:{at:[4.1,.75,5.4],size:[.75,1.45,.75],alive({part:e,sound:t}){let n=e([0,0,0],e=>e.box(.21,.14,.008,0,-.07,0,q).tilted(.004,.12,.004,0,0,.006,0,`#cbb98c`).box(.036,.036,.004,0,-.018,.006,yl));return n.visible=!1,{press(){return t.post(),e=>{let t=Tv(e/1.1),r=Tv((e-1.25)/.45);return n.visible=e<1.7,n.position.set(.5*(1-t),.295+.55*(1-t)+.04*Math.sin(t*Math.PI*2),.27+.75*(1-t)-.24*r),n.rotation.set(-1.45*t,.5*(1-t),-.35*(1-t)),e<1.7}}}}}},rooms:[{id:`my-room`,at:[-2.76,3.36,-.85],scale:lv,sun:[{at:[-2.6,2.12,-3.82],size:[1.65,1.5],reach:[1.9,-2.1,3.6]}],shell(e){dv(e,`#35506b`,`#4a6a86`,q,`right`),pv(e,[`#b98553`,`#ad7a4a`,`#c08d5c`],!0);for(let t=0;t<9;t++)e.rod([-2.48,0,.62+t*.32],[-2.48,1.12,.62+t*.32],.028,q);for(let t=1;t<5;t++)e.rod([-2.48-t*.3,0,.62],[-2.48-t*.3,1.12,.62],.028,q);for(let t of[.62,3.24])e.box(.14,1.24,.14,-2.48,0,t,U).globe(.09,-2.48,1.3,t,U);e.box(.13,.08,2.7,-2.48,1.12,1.93,U).box(1.42,.08,.13,-3.2,1.12,.62,U),e.of(`plaster`).box(3.1,2.9,.04,-2.35,.26,-3.93,`#e08a4f`).of();for(let t of[-3.72,-1.48])e.box(.12,.34,4,t,.3,-1.75,U).box(.15,.36,.15,t,0,.2,U).box(.15,1.85,.13,t,0,-3.78,U);e.box(2.3,.34,.12,-2.6,.3,.22,U).box(2.36,.12,.17,-2.6,1.8,-3.78,U).box(2.2,.1,.09,-2.6,.95,-3.78,U);for(let t=0;t<9;t++)e.box(.09,.78,.05,-3.48+t*.22,1.03,-3.78,U);e.of(`fabric`).soft(2.16,.46,3.9,-2.6,.52,-1.75,q,.3),e.draped(2.2,2.55,.42,-2.6,.99,-1.08,_l,.055,!1).soft(2.34,.13,.5,-2.6,.99,-2.25,`#f0d9a6`,.5),e.draped(2.3,.7,.36,-2.6,1.07,-.35,`#8fc0b8`,.02).draped(2.32,.1,.05,-2.6,1.1,-.35,`#f0d9a6`,.01);for(let[t,n]of[[-3.12,.42],[-2.08,.36]])e.pillow(.96,.62,.3,t,1.24,-3.3,`#fbf6ea`,-n-.55);e.pillow(.62,.5,.24,-2.56,1.22,-2.92,`#e08a4f`,-.85).of();for(let t of[-1.24,-.66])for(let n of[-3.76,-3.24])e.rod([t,0,n],[t,.4,n],.03,W,.045);e.box(.76,.52,.72,-.95,.36,-3.5,U).box(.64,.19,.03,-.95,.63,-3.13,`#a86d3f`).box(.64,.19,.03,-.95,.4,-3.13,`#a86d3f`).globe(.032,-.95,.73,-3.1,G).globe(.032,-.95,.5,-3.1,G),e.of(`gloss`).at(-1.08,.88,-3.42,14,e=>e.cylinder(.13,.13,.1,0,0,0,yl,6).at(0,.17,0,0,e=>e.rod([0,0,-.05],[0,0,.05],.15,yl,.15,24).rod([0,0,.045],[0,0,.06],.125,q,.125,24).box(.015,.09,.01,0,0,.062,K).box(.06,.015,.01,.03,0,.062,K).globe(.05,-.1,.15,0,J).globe(.05,.1,.15,0,J))),e.turned([[0,0],[.055,0],[.07,.2],[.062,.2],[.05,.02]],-.72,.88,-3.32,`#bfdbe2`).of(),e.of(`fabric`);for(let[t,n,r]of[[1.75,.02,`#e9d7b0`],[1.42,.026,`#c9633f`],[1.36,.028,`#d8724c`],[.98,.034,`#e9d7b0`],[.54,.04,_l],[.3,.044,`#3f938f`]])e.cylinder(t,t,n,.7,.06,.6,r,48);for(let t=0;t<72;t++)e.box(.022,.012,.13,.7+Math.cos(t*.08727)*1.79,.06,.6+Math.sin(t*.08727)*1.79,`#d9c69c`);for(let[t,n,r]of[[-1.12,-.35,8],[-.84,-.22,-14]])e.at(t,.06,n,r,e=>e.pillow(.21,.05,.5,0,.03,0,`#8d2f26`).sling([[.02,.05],[.08,.15],[.2,.16],[.25,.05]],.2,0,yl));e.at(2.62,.05,.05,0,e=>e.turned([[0,0],[.42,0],[.62,.1],[.68,.3],[.6,.52],[.44,.74],[.3,.94],[.17,1.06],[.07,1.1],[0,1.1]],0,0,0,`#d99a2b`,30).pillow(.86,.2,.7,0,.62,.3,`#e0a437`,.75,.9).tube([[-.05,1.08,0],[-.05,1.2,0],[.05,1.2,0],[.05,1.08,0]],.018,`#b87f1f`)).of(),e.of(`fabric`).at(-1.08,.06,.78,8,e=>{e.soft(.72,.92,.36,0,0,0,`#3c5d8a`,.42).soft(.54,.42,.2,0,.08,.2,`#34517a`,.45).pillow(.66,.16,.34,0,.84,.03,`#2d476b`).tube([[-.1,.9,-.05],[-.07,1.04,-.04],[.07,1.04,-.04],[.1,.9,-.05]],.022,K);for(let t of[-.2,.2])e.box(.05,.4,.03,t,.5,.19,K);e.of(`metal`).box(.36,.02,.02,0,.42,.3,G).box(.03,.07,.02,.15,.36,.305,G).of(`fabric`)}).of(),su(e,-1.75,.33,1.7),e.at(.72,.06,-1.82,24,e=>{for(let t=0;t<5;t++){let[n,r]=[Math.sin(t*1.2566)*.48,Math.cos(t*1.2566)*.48];e.of(`metal`).rod([0,.16,0],[n,.1,r],.045,`#3a4048`,.028).of(`gloss`).globe(.055,n,.055,r,K)}e.of(`metal`).rod([0,.12,0],[0,.66,0],.045,J).of(`fabric`).pillow(.92,.2,.88,0,.74,0,`#30363f`,0,.55).pillow(.86,.98,.17,0,1.42,.42,`#30363f`,.14,.55).pillow(.56,.32,.14,0,1.18,.35,yl,.12),e.of(`gloss`).tube([[0,.68,.2],[0,.72,.46],[0,1.05,.5]],.035,K);for(let t of[-.5,.5])e.tube([[t*.8,.7,.05],[t,.78,.05],[t,1.02,.05],[t,1.06,-.2]],.026,K).soft(.1,.05,.42,t,1.05,-.06,K);e.of()}),xv(e,gv,.85),e.at(3.72,.06,-2.28,-76,e=>{e.of(`wood`).at(0,.02,0,0,e=>e.pillow(.72,.68,.2,0,.36,0,`#c98440`,-.13,.85).pillow(.54,.52,.19,0,.82,-.06,`#c98440`,-.13,.9).rod([0,.62,.075],[0,.625,.085],.11,K,.11,20).tilted(.09,1.15,.05,0,1.45,-.11,-.13,W).tilted(.15,.26,.05,0,2.12,-.2,-.13,W).tilted(.24,.05,.03,0,.3,.115,-.13,W)),e.of()})},lights(e){Sv(e,gv,.85),e.box(2.9,.025,.03,2.1,1.22,-2.54,`#ffffff`)},things:{window:{at:[-2.6,2,-3.9],changesTime:!0,build(e){e.window(1.65,1.5,0,.12,0);for(let t of[-.9,.9])e.box(.13,1.72,.14,t,0,.03,q);e.box(1.93,.13,.14,0,1.62,.03,q).box(1.93,.12,.14,0,0,.03,q).box(.07,1.5,.08,0,.12,.05,q).box(1.7,.05,.07,0,.85,.05,q).box(2.15,.07,.34,0,-.06,.13,q),e.of(`metal`).rod([-1.45,1.98,.2],[1.45,1.98,.2],.03,G).globe(.06,-1.47,1.98,.2,G).globe(.06,1.47,1.98,.2,G);for(let t of[-1,1])for(let n=0;n<6;n++)e.rod([t*(.85+n*.1),1.98,.18],[t*(.85+n*.1),1.98,.22],.045,G);e.of(),Tl(e,.6,.02,.18,.3)},alive({part:e,every:t}){for(let n of[-1,1]){let r=e([n*1.1,1.95,.2],e=>e.of(`fabric`).hanging(.62,2.12,0,0,0,`#e3ad38`,5,.06).soft(.6,.09,.2,n*.02,-1.29,0,`#c98f22`).of());t(e=>{let t=.5+.5*Math.sin(e*.23);r.rotation.x=-(.02+.055*t*(.5+.5*Math.sin(e*1.1+n))),r.rotation.z=.012*Math.sin(e*.8+n*2)})}}},poster:{at:[-.05,2.15,-3.9],pictures:{poster:{at:[0,.8,.04],size:[1.2,1.2]}},build(e,t){if(t(`poster`))return void au(e,1.36,1.36,0,.12,.02,K,.05);e.box(1.13,1.58,.02,0,.06,.02,`#12172a`),e.of(`wood`).box(1.25,.06,.07,0,0,.02,K).box(1.25,.06,.07,0,1.64,.02,K).box(.06,1.68,.07,-.6,.01,.02,K).box(.06,1.68,.07,.6,.01,.02,K).of();let n=(t,n,r)=>e.rod([0,.94,n],[0,.94,n+.004],t,r,t,40);n(.33,.032,`#8a4a22`),n(.29,.036,`#e39a3c`),n(.255,.04,`#f6d58c`),n(.225,.044,`#07090f`);for(let[t,n,r,i]of[[.98,.022,.905,`#8a4a22`],[.92,.03,.92,`#e39a3c`],[.8,.018,.93,`#fbe6b0`]])e.pillow(t,n,.006,0,r,.052,i,0,.9);for(let t=0;t<34;t++){let[t,n]=[(e.random()-.5)*1.05,.12+e.random()*1.46];Math.hypot(t,n-.94)>.4&&e.globe(.005+e.random()*.007,t,n,.032,q)}e.box(.6,.045,.006,0,.24,.032,q).box(.36,.02,.006,0,.17,.032,`#e39a3c`)}},computer:{at:[2.1,.06,-3.2],build(e){e.box(3.35,.09,1.42,0,1.23,0,U);for(let t of[-.6,.6])e.rod([-1.55,0,t],[-1.5,1.23,t*.95],.04,W,.06);e.box(.72,1.1,1.24,1.25,.1,0,U).box(.8,.1,1.2,1.25,0,0,W);for(let[t,n]of[[-.55,1.5],[.95,1.05]])e.of(`gloss`).box(n,.93,.045,t,1.56,-.235,K).soft(n*.6,.5,.09,t,1.72,-.28,K).of(`metal`).rod([t,1.33,-.34],[t,1.8,-.31],.035,J).soft(.5,.025,.3,t,1.32,-.3,J,.5).of(),e.window(n-.08,.82,t,1.61,-.27);e.of(`fabric`).box(1.75,.012,.52,-.38,1.32,.36,`#3a424e`).of(`gloss`).box(1.08,.035,.34,-.55,1.33,.35,`#e8e2d3`);for(let t=0;t<4;t++)for(let n=0;n<13;n++)e.box(.064,.022,.06,-1.02+n*.078,1.363,.235+t*.072,n===12&&t===2?`#e08a4f`:n===0&&t===0?_l:`#fbf8ef`);e.box(.42,.022,.05,-.58,1.363,.508,`#fbf8ef`).pillow(.13,.08,.21,.27,1.36,.37,`#fbf8ef`,0,.8).box(.012,.02,.05,.27,1.392,.32,K),e.tube([[1.03,1.42,.42],[1.02,1.42,.2],[1.18,1.42,.06],[1.36,1.42,.18],[1.36,1.42,.42]],.022,K).pillow(.09,.2,.2,1.04,1.42,.46,yl,0,.8).pillow(.09,.2,.2,1.35,1.42,.46,yl,0,.8).of(),ou(e,.62,1.32,.38,_l,null),e.at(-1.36,1.32,.34,12,e=>e.of(`fabric`).box(.34,.03,.46,0,0,0,`#8a3a2f`).of(`paint`).box(.31,.012,.43,0,.03,0,q).rod([-.08,.055,.14],[.1,.055,-.12],.012,vl)),e.of(`metal`).cylinder(.13,.15,.035,-1.4,1.32,-.42,`#e0a437`,20).rod([-1.4,1.34,-.42],[-1.55,1.85,-.42],.018,`#e0a437`).rod([-1.55,1.85,-.42],[-1.22,2.18,-.3],.018,`#e0a437`).at(-1.14,2.06,-.26,0,e=>e.turned([[.04,.16],[.06,.14],[.15,0],[.14,0],[.05,.13]],0,0,0,`#e0a437`)).of(),e.of(`gloss`).box(.42,.86,.9,.62,.04,-.05,K).box(.34,.74,.01,.62,.1,.405,`#1a1e26`).of();for(let[t,n]of[[.26,`#58d0c8`],[.52,bl]])e.tube(Array.from({length:9},(e,n)=>[.62+Math.cos(n*.7854)*.1,t+Math.sin(n*.7854)*.1,.415]),.012,n);e.tube([[-.55,1.4,-.4],[-.5,1.1,-.62],[.1,.85,-.6],[.6,.8,-.52]],.014,K).tube([[.95,1.4,-.4],[.9,1.1,-.64],[.7,.8,-.52]],.014,K)},eyepiece:[[-.55,2.03,1.25],[-.55,2.03,-.2]],alive:function({part:e,every:t}){let n=x0();S0(e([0,0,0],e=>{e.box(1.42,.82,.01,-.55,1.61,-.19,`#1b2230`).box(.97,.82,.01,.95,1.61,-.19,`#3f86a0`),e.box(.62,.42,.01,.95,1.8,-.18,`#e2cf9f`).box(.52,.32,.01,.95,1.85,-.17,ml).box(.08,.2,.01,.85,1.95,-.16,q).box(.08,.12,.01,1.05,1.95,-.16,yl)},n));let r=[`#58d0c8`,`#f2c14e`,`#d8487f`,`#c9d3df`],i=[[0,.5],[.1,.7],[.1,.4],[.2,.8],[.2,.55],[.1,.3],[0,.45]].map(([t,i],a)=>S0(e([-1.15+t,2.31-a*.1,-.18],e=>e.box(i,.045,.01,i/2,0,0,r[a%4]),n)));t(e=>{let t=e*.7%(i.length+5);i.forEach((e,n)=>e.scale.x=B.clamp(t-n,.001,1))})}},notes:{at:[2.1,2.78,-3.9],build(e){e.of(`stone`).box(2.16,1,.03,0,.075,.01,`#c4925c`).of(`wood`).box(2.3,.08,.08,0,0,.02,U).box(2.3,.08,.08,0,1.07,.02,U).box(.08,1.1,.08,-1.11,.02,.02,U).box(.08,1.1,.08,1.11,.02,.02,U).of(),[[-.8,.86,`#f2c14e`,.05],[-.34,.9,q,-.03],[.12,.84,`#f0a3b8`,.04],[.64,.88,`#9fd0c8`,-.05],[-.7,.42,q,-.04],[-.2,.4,`#9fd0c8`,.03],[.35,.42,`#f2c14e`,-.03],[.84,.43,q,.05]].forEach(([t,n,r,i],a)=>{e.sling([[.035,n],[.04,n-.16],[.075+a%3*.012,n-.34]],.34+i,t,r).globe(.028,t,n-.02,.06,a%2?yl:vl);for(let r=0;r<3;r++)e.box(.22-r*.05,.012,.006,t-r*.02,n-.12-r*.055,.05,`#6c6a66`)}),e.tube([[-.78,.86,.07],[-.3,.72,.09],[.12,.82,.07],[.4,.62,.09],[.84,.41,.07]],.007,yl,40)}},shelf:{at:[3.6,.06,1.65],turn:-86,look:-62,build(e){let t=iu(e,1.8,3,5);ru(e,-.8,.12,t(0),0),ru(e,-.8,-.05,t(1),0),ru(e,.05,.8,t(2),0,.5),e.at(.45,t(0),.05,-14,e=>e.box(.34,.24,.28,0,0,0,q).roof(.42,.18,.38,0,.24,0,`#b8492a`).box(.07,.13,.02,.05,0,.14,_l).box(.06,.06,.02,-.08,.09,.14,vl).box(.05,.14,.05,.1,.3,-.04,`#a8664a`)),e.at(.37,t(1),.06,82,e=>{let[t,n]=[`#7d8a94`,`#3f474f`];e.of(`wood`).box(.1,.035,.07,0,0,-.17,W).box(.1,.035,.07,0,0,.17,W).of(`paint`),e.board([[-.3,.035],[.22,.035],[.31,.13],[-.32,.13]],.11,0,t).box(.19,.014,.66,0,.13,0,n).at(-.04,.131,.02,9,e=>e.box(.14,.014,.42,0,0,0,n).box(.006,.003,.38,0,.014,0,q)),e.box(.045,.075,.13,.068,.144,-.03,t).box(.05,.02,.07,.066,.219,-.02,q).of(`metal`).rod([.068,.235,-.03],[.068,.34,-.03],.006,J).rod([.04,.3,-.03],[.096,.3,-.03],.004,J).of(`paint`);for(let[t,n,r]of[[-.02,.24,0],[.05,.14,-30],[.05,-.2,-35],[-.05,-.24,10]])e.at(t,.147,n,r,e=>e.box(.014,.014,.07,0,0,0,J).box(.06,.005,.022,0,.006,-.008,J).box(.005,.02,.014,0,.012,-.028,J))}),e.of(`gloss`),e.globe(.19,-.42,t(2)+.29,.02,`#3f86a0`).of(`leaf`).pillow(.2,.17,.05,-.46,t(2)+.33,.19,ml,-.2).pillow(.12,.13,.04,-.31,t(2)+.21,.17,ml,.2).of(`metal`).cylinder(.1,.13,.04,-.42,t(2),.02,G,18).rod([-.42,t(2)+.03,.02],[-.42,t(2)+.12,.02],.016,G).tube([[-.42,t(2)+.08,.02],[-.2,t(2)+.2,.02],[-.21,t(2)+.4,.02],[-.42,t(2)+.5,.02]],.012,G),e.turned([[.09,.05],[.03,.08],[.02,.15],[.07,.2],[.13,.28],[.15,.42],[.135,.42],[.11,.28],[0,.22]],-.5,t(3),.05,G).tube([[-.36,t(3)+.4,.05],[-.28,t(3)+.38,.05],[-.3,t(3)+.28,.05],[-.39,t(3)+.25,.05]],.013,G).tube([[-.64,t(3)+.4,.05],[-.72,t(3)+.38,.05],[-.7,t(3)+.28,.05],[-.61,t(3)+.25,.05]],.013,G).of(`wood`).box(.2,.06,.2,-.5,t(3),.05,K).of(),ru(e,-.15,.3,t(3),0,.46),Tl(e,.56,t(3),.02,.36)}}}},{id:`living-room`,at:[2.66,.35,-.85],scale:lv,shell(e){dv(e,`#e9c98b`,`#dcb873`,q,`left`),pv(e,[`#9a5f36`,`#8d552f`,`#a4683d`]),e.of(`fabric`).box(4.6,.02,3.2,.2,.06,.9,`#a03a2f`).box(4.3,.024,2.9,.2,.06,.9,`#e0b070`).box(4.1,.028,2.7,.2,.06,.9,`#a84436`).box(3.5,.032,2.1,.2,.06,.9,`#2f6f6d`);for(let t=0;t<5;t++)e.at(-1.1+t*.65,.06,.9,45,e=>e.box(.62,.036,.62,0,0,0,`#e0b070`).box(.44,.04,.44,0,0,0,`#a84436`).box(.2,.044,.2,0,0,0,`#2f6f6d`));for(let t=0;t<46;t++)for(let n of[-2.18,2.58])e.box(.15,.012,.022,n,.06,-.66+t*.0694,`#dccba6`);for(let t of[-1.3,1.9])for(let n of[-3.15,-2.2])e.rod([t,0,n],[t,.24,n],.04,W,.06);e.of(`fabric`).soft(3.3,.36,1.2,.3,.2,-2.7,`#2b7472`,.25).soft(3.2,1.12,.4,.3,.3,-3.22,`#2b7472`,.4);for(let t of[-1.42,2.02])e.soft(.36,.86,1.28,t,.2,-2.68,`#2b7472`,.48);for(let t of[-.46,1.06])e.pillow(1.52,.36,1.06,t,.7,-2.6,`#36908c`,0,.36).pillow(1.48,.78,.34,t,1.16,-3,`#36908c`,-.16,.42);for(let[t,n,r,i]of[[-.98,G,.34,14],[.34,yl,.42,-6],[1.56,`#f0d9a6`,.36,-16]])e.at(t,1.12,-2.68,i,e=>e.pillow(.6,.58,.24,0,0,0,n,-r,.55));e.draped(.4,.5,.5,2.02,1.06,-2.55,`#efe3c8`,.01).of(),e.of(`fabric`).sling([[2.18,.86],[1.8,.78],[1.3,.62],[.95,.66],[.5,1.2],[.12,1.85]],.98,-2.6,`#e2c78d`).of();for(let t of[-3.16,-2.04])e.rod([t,.06,2.3],[t,.94,2.16],.035,U,.05).rod([t,.06,.55],[t,1.08,.85],.035,U,.05).tube([[t,.84,2.2],[t,.66,1.35],[t,.68,.95],[t,1.25,.48],[t,1.92,.08]],.045,U,24),e.at(t,1.05,1.5,0,e=>e.box(.17,.055,1.95,0,0,0,U));for(let[t,n]of[[.86,2.2],[1.9,.1],[.56,1.25]])e.rod([-3.16,t,n],[-2.04,t,n],.035,U);e.of(`fabric`).pillow(.78,.34,.2,-2.6,1.68,.36,`#c9633f`,-.6).of(),_5()?e.at(3.15,.06,-3.1,0,e=>{e.of(`fabric`).cylinder(.5,.56,.05,0,0,0,yl,20).of(),E5(e,3.1,.86,9),e.of(`gloss`).globe(.13,0,3.2,0,G).of(`paint`).box(.42,.3,.34,-.62,0,.62,`#2f7a4b`).box(.07,.31,.35,-.62,0,.62,q).box(.3,.36,.3,-.1,0,.86,yl).box(.06,.37,.31,-.1,0,.86,G).of()}):wl(e,3.25,.06,-3.2,1.15,`#e9e2d2`),e.of(`gloss`).cylinder(.1,.14,.1,.2,4.4,.4,q).cylinder(.03,.03,.4,.2,4.05,.4,q,10).turned([[0,0],[.12,.01],[.17,.07],[.16,.15],[.05,.19]],.2,3.9,.4,q).of(),e.at(1.05,.1,1.55,24,e=>e.box(.62,.018,.44,0,0,0,`#ece7da`).box(.5,.004,.05,0,.018,-.15,K).box(.22,.004,.2,-.14,.018,.04,`#8f9296`).box(.2,.004,.012,.13,.018,-.04,`#9a9a96`).box(.2,.004,.012,.13,.018,.01,`#9a9a96`).box(.2,.004,.012,.13,.018,.06,`#9a9a96`).box(.2,.004,.012,.13,.018,.11,`#9a9a96`));for(let[t,n]of[[-.12,82],[.14,96]])e.at(-3.62,.06,t,n,e=>e.of(`fabric`).pillow(.2,.05,.5,0,.03,0,`#7a4a2b`).sling([[.03,.05],[.1,.13],[.18,.05]],.19,0,W).of())},alive({part:e,every:t}){let n=e([.2,3.98,.4],e=>{for(let t=0;t<4;t++)e.at(0,0,0,22+t*90,e=>e.of(`metal`).box(.05,.02,.3,0,0,.25,G).of().box(.24,.02,1.05,0,.01,.88,U))});if(t(e=>n.rotation.y=-e*1.9),_5())return;let r=e([3.25,.5775,-3.2],e=>eu(e,0,0,0,1.15,18));t(e=>r.rotation.set(.018*Math.sin(e*.9),.02*Math.sin(e*.5),.014*Math.sin(e*1.2+1)))},things:{photo:{at:[0,2.12,-3.9],pictures:Object.fromEntries(wv.map(({name:e,x:t,y:n,w:r,h:i})=>[e,{at:[t,n+Cv+i/2,.038],size:[r,i]}])),build(e,t){for(let{name:n,x:r,y:i,w:a,h:o,wood:s,colours:[c,l,u]}of wv){if(au(e,a+Cv*2,o+Cv*2,r,i,.02,s,.05),t(n))continue;let d=i+Cv;e.box(a,o,.006,r,d,.028,c).rod([r+a*.2,d+o*.66,.034],[r+a*.2,d+o*.66,.037],o*.11,u,o*.11,24),e.box(a,o*.24,.006,r,d,.036,l).pillow(a*.62,o*.36,.006,r-a*.17,d+o*.24,.036,l,0,.9)}}},books:{at:[-2.95,.06,-3.45],build(e){let t=iu(e,1.6,3,5);ru(e,-.7,.68,t(0),0),ru(e,-.7,.3,t(1),0),ru(e,-.25,.68,t(2),0),ru(e,-.7,.15,t(3),0,.5),e.of(`gloss`).turned([[0,0],[.09,0],[.13,.12],[.1,.27],[.05,.34],[.07,.4],[.055,.4],[.03,.33]],.5,t(1),.05,`#3f86a0`).of();for(let[n,r]of[`#8a4a3a`,`#e6dcc5`,`#3f5f86`].entries())e.of(`fabric`).at(-.48,t(2)+n*.075,0,n*9-8,e=>e.box(.42,.07,.3,0,0,0,r));e.of(`wood`).pillow(.32,.2,.16,.44,t(3)+.2,.05,W,0,.8).globe(.09,.27,t(3)+.25,.05,W).tube([[.2,t(3)+.25,.05],[.15,t(3)+.16,.05],[.16,t(3)+.05,.05],[.12,t(3)+.03,.05]],.026,W);for(let n of[.35,.53])for(let r of[0,.1])e.rod([n,t(3),r],[n,t(3)+.16,r],.033,W)}},radio:{at:[-2.8,3.11,-3.43],...T0},cat:{at:[-.34,.86,-2.36],turn:-8,...nv},model:{at:[2.75,.06,.3],build(e){e.of(`wood`).turned([[0,.8],[.83,.8],[.86,.83],[.85,.87],[0,.88]],0,0,0,U,40).turned([[.42,0],[.4,.05],[.12,.12],[.07,.22],[.1,.4],[.06,.62],[.12,.78],[.3,.8]],0,0,0,W,24).of(),e.of(`stone`).box(1.05,.04,.75,0,.88,0,`#9c8a6a`).of(`plaster`).box(.42,.46,.48,-.2,.92,0,`#d8b98a`).of(`tiles`).roof(.5,.2,.58,-.2,1.38,0,fl).of(`plaster`).box(.42,.24,.48,.23,.92,0,`#d8b98a`).of();for(let t of[1,1.21])for(let n of[-.31,-.1])e.box(.08,.1,.012,n,t,.243,vl);e.of(`metal`);for(let t of[.04,.23,.42])e.rod([t,.92,.3],[t,1.34,.3],.009,J);for(let t of[1.06,1.2,1.32])e.rod([.02,t,.3],[.44,t,.3],.008,J);let t=`#e0a92e`;for(let n of[.42,.47])for(let r of[-.32,-.27])e.rod([n,.92,r],[n,1.86,r],.007,t);for(let n=0;n<8;n++)e.rod([.42,.95+n*.11,-.27],[.47,1.06+n*.11,-.27],.005,t);for(let[n,r]of[[1.86,-.295],[1.93,-.295]])e.rod([-.3,n,r],[.62,n,r],.008,t);for(let n=0;n<11;n++)e.rod([-.3+n*.084,1.86,-.295],[-.258+n*.084,1.93,-.295],.005,t);e.box(.09,.09,.07,.58,1.78,-.295,`#777b80`).rod([-.12,1.86,-.295],[-.12,1.58,-.295],.004,K).box(.1,.03,.05,-.12,1.55,-.295,`#b8653c`).of();for(let[t,n]of[[-.45,.28],[.45,.32],[-.42,-.3]])e.of(`leaf`).bush(.055,t,.97,n,ml,24).of()}},lamp:{at:[2.75,.06,-2.3],light:[0,2.6,0],build(e){e.of(`wood`).turned([[0,0],[.34,0],[.35,.04],[.3,.07],[.08,.1],[.05,.16]],0,0,0,W,28).of(`metal`).rod([0,.1,0],[0,2.5,0],.028,G).globe(.055,0,1.25,0,G).tube([[.02,2.24,.12],[.03,2,.14],[.02,1.85,.14]],.006,G).globe(.02,.02,1.84,.14,G).of(`fabric`).tube([[0,.02,-.3],[-.2,.012,-.6],[.05,.012,-.9],[.1,.3,-1.56]],.012,K).of()},glow(e){e.turned([[.54,0],[.545,.02],[.31,.66],[.3,.66]],0,2.25,0,`#ffffff`,32)}}}},{id:`kitchen`,at:[-2.76,.35,-.85],scale:lv,sun:[{at:[-2.9,2.62,-3.82],size:[1.3,1.1],reach:[1.7,-2.2,3.4]}],shell(e){dv(e,`#9fcabf`,`#8dbcb0`,q,`right`),fv(e);for(let t=0;t<8;t++)for(let n=0;n<8;n++)e.of(`gloss`).box(.985,.06,.985,-3.5+t,0,-3.5+n,(t+n)%2?`#e9ddc3`:`#bd6245`);e.of(`stone`).box(8,.045,8,0,0,0,`#a89a82`).of(),e.of(`paint`).box(3.84,1.12,1,.44,.18,-3.4,dl).box(3.84,.14,.86,.44,.06,-3.44,`#6b4a2c`),e.of(`stone`).box(3.94,.09,1.12,.44,1.33,-3.35,`#d9d2c4`).box(3.94,.1,.03,.44,1.42,-3.9,`#d9d2c4`).of(`paint`);for(let t=0;t<4;t++){let n=-.98+t*.947;e.box(.87,.98,.04,n,.24,-2.88,`#e8b458`).box(.63,.7,.02,n,.38,-2.862,`#d9a248`).box(.55,.62,.02,n,.42,-2.852,`#eec072`),e.of(`metal`).rod([n+.36,.72,-2.8],[n+.36,.92,-2.8],.018,J).rod([n+.36,.74,-2.86],[n+.36,.74,-2.8],.013,J).rod([n+.36,.9,-2.86],[n+.36,.9,-2.8],.013,J).of(`paint`)}e.of(`gloss`);for(let t=0;t<20;t++)for(let n=0;n<4;n++)e.box(.192,.192,.02,-1.43+t*.2,1.53+n*.2,-3.935,(t*7+n*5)%9==0?`#3f86a0`:(t*3+n*11)%13==0?`#7fb3b5`:`#f4eddc`);e.of(`metal`).at(-.96,0,0,0,e=>e.box(.94,.03,.66,0,1.41,-3.35,J).box(.78,.012,.5,0,1.436,-3.35,`#6d757a`).tube([[0,1.42,-3.74],[0,1.78,-3.74],[0,1.92,-3.64],[0,1.86,-3.5],[0,1.76,-3.48]],.028,J).rod([.16,1.42,-3.74],[.16,1.54,-3.74],.025,J).rod([.16,1.53,-3.74],[.28,1.56,-3.7],.014,J)).of(),e.of(`fabric`).box(1.15,.02,.95,-3.1,.06,-3.15,`#e9d7b0`).box(1,.024,.8,-3.1,.06,-3.15,_l).box(.8,.028,.6,-3.1,.06,-3.15,`#e9d7b0`).of(),e.window(1.3,1.15,-2.9,2.6,-3.95);for(let t of[-3.6,-2.2])e.box(.1,1.35,.12,t,2.5,-3.9,q);e.box(1.5,.1,.12,-2.9,3.75,-3.9,q).box(1.7,.07,.26,-2.9,2.46,-3.84,q).box(.05,1.2,.07,-2.9,2.58,-3.89,q).box(1.32,.04,.06,-2.9,3.15,-3.89,q),e.of(`fabric`).hanging(1.6,.36,-2.9,3.86,-3.78,`#e08a4f`,9,.03).of();for(let[t,n]of[[-3.3,.24],[-3,.2]])Tl(e,t,2.53,-3.82,n);e.box(2.9,.07,.42,.5,3.3,-3.72,U);for(let t of[-.7,1.7])e.of(`metal`).tube([[t,3.3,-3.55],[t,3.15,-3.72],[t,3.02,-3.9]],.016,K).of();[`#a8341f`,`#d9a02f`,`#7a4d24`,`#6f8f3a`,`#c9662a`,`#efe6d0`,`#5d2418`].forEach((t,n)=>e.of(`gloss`).turned([[0,0],[.12,0],[.13,.03],[.13,.24],[.1,.29]],-.75+n*.41,3.37,-3.7,t,18).of(`wood`).cylinder(.105,.105,.07,-.75+n*.41,3.65,-3.7,W,18).of(`paint`).box(.13,.09,.012,-.75+n*.41,3.46,-3.565,q).of()),e.of(`metal`);for(let[t,n]of[[-.35,.25],[.4,.31],[1.15,.22]])e.rod([t,3.24,-3.8],[t,2.55+n,-3.82],.02,K).rod([t,2.55,-3.86],[t,2.55,-3.78],n*.88,`#b9683a`,n,28).rod([t,2.55,-3.785],[t,2.55,-3.775],n*.9,`#8f4a26`,n*.9,28);e.of(),e.of(`stone`).turned([[0,0],[.16,.01],[.3,.14],[.31,.24],[.24,.33],[.29,.38],[.27,.38],[.2,.32]],-.2,1.42,-3.35,`#9c4728`,26).turned([[.27,0],[.12,.08],[.05,.1],[.05,.14],[0,.15]],-.2,1.79,-3.35,`#87391f`,26).of(),e.of(`wood`).at(1.85,1.42,-3.2,-8,e=>e.soft(.74,.045,.46,0,0,0,`#b67d49`,.4)).of(`gloss`).globe(.1,1.68,1.55,-3.24,yl).globe(.09,1.85,1.545,-3.3,`#d8512f`).of(`metal`).at(1.97,1.47,-3.12,24,e=>e.box(.05,.008,.3,0,0,-.08,J)).of();for(let t=0;t<4;t++)e.of(`leaf`).tube([[1.98+t*.05,1.62,-3.7],[1.92+t*.08,1.5,-3.66],[1.9+t*.09,1.47,-3.56],[1.92+t*.09,1.53,-3.48]],.045,`#e6bd3a`).of();e.of(`fabric`).rod([.3,3.7,.8],[.3,4.5,.8],.012,K).of(`gloss`).turned([[.06,.4],[.12,.36],[.44,.02],[.45,0],[.42,.01],[.1,.34]],.3,3.34,.8,_l,30).of()},lights(e){e.globe(.12,.3,3.42,.8,`#ffffff`)},things:{kettle:{at:[.82,1.42,-3.3],build(e){e.of(`gloss`).soft(1.35,.12,.78,0,0,0,`#23272d`,.25).of(`metal`);for(let t of[-.34,.34]){e.cylinder(.1,.12,.04,t,.12,0,`#777b80`,18);for(let n=0;n<4;n++)e.at(t,.17,0,n*45,e=>e.box(.52,.018,.02,0,0,0,K));e.rod([t,.06,.37],[t,.06,.43],.05,J,.045,18)}e.of(`gloss`).turned([[0,0],[.3,0],[.34,.05],[.33,.16],[.24,.32],[.13,.38],[.12,.4],[.05,.43],[0,.435]],-.34,.19,0,yl,30).rod([-.34,.32,.26],[-.34,.52,.52],.06,yl,.03).tube([[-.34,.5,-.24],[-.34,.76,-.22],[-.34,.86,0],[-.34,.76,.2],[-.34,.5,.22]],.024,K).globe(.045,-.34,.66,0,K),e.of(`metal`).turned([[0,0],[.28,0],[.3,.03],[.3,.27],[.32,.29]],.34,.19,0,J,30).turned([[.31,0],[.24,.05],[.05,.085],[0,.085]],.34,.48,0,`#c3cace`,30).of(`gloss`).globe(.04,.34,.6,0,K);for(let t of[.02,.66])e.tube([[t,.4,-.08],[t+(t>.3?.07:-.07),.4,-.05],[t+(t>.3?.07:-.07),.4,.05],[t,.4,.08]],.018,K);e.of()},alive:function({part:e,every:t,sound:n}){let r=S0(e([-.34,.15,0],e=>{for(let t=0;t<14;t++)e.at(0,0,0,t*25.7,e=>e.cylinder(.004,.017,.06,.17,0,0,`#5aa9ff`,6))},x0({transparent:!0,opacity:.9})));r.visible=!1;let i=e([-.34,.54,.54],()=>{}),a=Array.from({length:16},()=>{let e=new tn(new gn({map:w0(),color:0xffffff,transparent:!0,opacity:0,depthWrite:!1}));return e.scale.setScalar(.001),i.add(e),e}),o=!1,s=0,c=0;return t(e=>{let t=Math.min(.5,Math.max(0,e-c));c=e,s=B.clamp(s+(o?t/2.2:-t/2.5),0,1),r.scale.y=.85+.3*Math.abs(Math.sin(e*17)),a.forEach((t,n)=>{let r=(e*.42+n/a.length)%1;t.position.set(.07*Math.sin(e*1.1+n*2)*r+.1*r,r*1.15,.12*r+.03),t.scale.setScalar(.12+r*.55),t.material.opacity=s*.85*Math.sin(Math.min(1,r*1.15)*Math.PI)**1.2})}),{press(){o=!o,r.visible=o,n.bubble(o)},say:()=>o?`Turn it off`:`Put the kettle on`}}},fridge:{at:[3.17,.06,-3.2],pictures:{fridge:{at:[.3,2.42,.632],size:[.36,.48]}},build(e,t){let n=`#cfe6e0`;e.of(`gloss`).soft(1.4,.98,1.24,0,2.02,0,n,.09).soft(1.4,1.92,1.24,0,.08,0,n,.05).box(1.3,.08,1.1,0,0,0,K).box(1.34,.03,1.2,0,1.995,0,`#5f7d77`).of(`metal`);for(let[t,n]of[[1.2,.62],[2.2,.4]])e.tube([[-.52,t,.62],[-.52,t+.02,.7],[-.52,t+n/2,.71],[-.52,t+n-.02,.7],[-.52,t+n,.62]],.026,J);e.box(.26,.06,.012,.42,2.78,.625,J).of(),[[.1,1.82,q,.3],[.44,1.5,`#f2c14e`,.28],[.02,1.36,`#f0a3b8`,.28]].forEach(([t,n,r,i],a)=>{e.sling([[.632,n],[.637,n-.18],[.66,n-.36]],i,t,r).globe(.035,t,n-.05,.645,[yl,_l,G][a]);for(let r=0;r<3;r++)e.box(i*.65-r*.03,.012,.004,t,n-.14-r*.055,.65,`#6c6a66`)}),t(`fridge`)||e.box(.36,.28,.006,.3,2.28,.628,q).box(.12,.09,.006,.26,2.33,.634,`#e08a4f`).rod([.4,2.48,.63],[.4,2.48,.638],.035,G,.035,14),e.of(`fabric`).hanging(.3,.62,-.5,1.72,.76,`#e8dcc0`,2,.02).box(.29,.03,.012,-.5,1.2,.78,yl);for(let t=0;t<5;t++)e.tube(Array.from({length:13},(e,n)=>[Math.cos(n*.5236)*(.3+t*.022),3.03+t*.05,Math.sin(n*.5236)*(.3+t*.022)]),.032,t%2?`#c08a50`:`#d3a066`,26);e.of(`leaf`).globe(.15,-.14,3.32,.06,`#e0962c`).globe(.14,.15,3.32,.1,`#c8402c`).globe(.14,.03,3.33,-.16,`#8fae3c`).pillow(.34,.2,.18,.04,3.46,0,`#e8b23a`,0,.9).of()}},table:{at:[.3,.06,.9],build(e){e.soft(3,.09,1.6,0,1.13,0,U,.3).box(2.7,.12,.05,0,1.02,.68,W).box(2.7,.12,.05,0,1.02,-.68,W);for(let t of[-1.34,1.34])for(let n of[-.65,.65])e.rod([t*1.03,0,n*1.04],[t,1.14,n],.045,W,.075);e.of(`fabric`).draped(.86,1.6,.34,0,1.225,0,`#b8452f`,.004).of(`leaf`).pillow(1.05,.02,.6,0,1.25,.12,`#4f8a3a`,0,.8).box(1,.008,.02,0,1.26,.12,`#86b257`),e.of(`gloss`).turned([[0,0],[.18,0],[.31,.035],[.32,.045],[.18,.015],[0,.012]],0,1.26,.12,q,32).of(`stone`).pillow(.36,.2,.34,0,1.31,.12,`#fbf8ee`,0,.95);for(let t=0;t<40;t++)e.pillow(.028,.012,.012,(e.random()-.5)*.32,1.33+e.random()*.06,.12+(e.random()-.5)*.3,`#ffffff`,0,1);e.of(`stone`).pillow(.15,.05,.12,.2,1.3,.2,`#c77a24`,0,.9).pillow(.13,.05,.11,-.2,1.3,.2,`#6b8f34`,0,.9).pillow(.12,.04,.1,0,1.3,.33,`#a8341f`,0,.9);for(let[t,n,r]of[[-.75,.28,`#c9662a`],[-.88,-.3,`#d9a02f`],[.78,.28,`#6e2718`],[.88,-.32,`#5f7f35`],[0,-.46,`#b5371f`]]){e.of(`stone`).turned([[0,0],[.09,0],[.18,.07],[.195,.14],[.18,.14],[.16,.075],[0,.03]],t,1.22,n,`#9c4728`,24).turned([[.172,0],[.1,.018],[0,.022]],t,1.325,n,r,20);for(let i=0;i<5;i++)e.pillow(.05,.035,.04,t+(e.random()-.5)*.2,1.345,n+(e.random()-.5)*.2,r,0,.9)}e.of(`gloss`).turned([[0,0],[.1,0],[.13,.12],[.09,.3],[.11,.38],[.1,.38],[.08,.3]],.42,1.22,-.42,`#bcd9de`,24).tube([[.52,1.56,-.42],[.62,1.52,-.42],[.6,1.36,-.42],[.54,1.33,-.42]],.016,`#bcd9de`);for(let[t,n]of[[-.5,.42],[.52,.45]])e.turned([[0,0],[.05,0],[.065,.17],[.058,.17],[.045,.02]],t,1.22,n,`#cfe4e8`,18);e.of();for(let[t,n]of[[-.85,10],[.85,-20]])e.at(t,0,1.5,n,e=>{for(let t=0;t<4;t++)e.at(0,0,0,45+t*90,e=>e.rod([0,0,.34],[0,.74,.2],.03,W,.045).rod([-.19,.26,.22],[.19,.26,.22],.018,W));e.of(`wood`).cylinder(.33,.31,.06,0,.73,0,U,28).of(`fabric`).pillow(.66,.14,.66,0,.83,0,_l,0,.95).of()})}}}},{id:`terrace`,at:[2.66,3.46,-.85],scale:lv,shell(e){e.of(`fabric`).box(3.4,.02,2.6,-.6,0,.6,`#c97a52`).box(3.1,.024,2.3,-.6,0,.6,q).box(2.9,.028,2.1,-.6,0,.6,_l);for(let t=0;t<7;t++)e.box(2.9,.032,.05,-.6,0,-.3+t*.3,t%2?`#3f938f`:`#e0c890`);for(let t=0;t<38;t++)for(let n of[-2.36,1.16])e.box(.13,.012,.02,n,0,-.67+t*.0686,`#dccba6`);xv(e,bv,1.25);for(let[t,n,r]of[vv,yv])e.of(`wood`).rod([t,0,r],[t,n+.1,r],.06,U).of(`metal`).globe(.085,t,n+.14,r,G);e.of(`metal`).rod([_v[0]-.1,_v[1],_v[2]],_v,.03,K).of(),e.of(`metal`).at(-3.3,0,1.6,30,e=>e.turned([[0,0],[.2,0],[.21,.02],[.19,.36],[.14,.4]],0,0,0,`#5f8f8a`,24).rod([.16,.12,0],[.52,.46,0],.04,`#5f8f8a`,.028).cylinder(.09,.04,.06,.55,.46,0,`#5f8f8a`,16).tube([[-.18,.1,0],[-.36,.22,0],[-.3,.44,0],[-.1,.4,0]],.02,`#5f8f8a`)).of(),e.box(1.5,.32,.4,.9,0,-2.9,U)},alive({part:e,every:t}){[ml,hl,ml,hl].forEach((n,r)=>{let i=e([.4+r*.35,.3,-2.9],e=>e.bush(.21,0,.15,0,n,50));t(e=>i.rotation.set(.05*Math.sin(e*1.3+r),0,.07*Math.sin(e*1.6+r*1.7)))})},lights(e){Sv(e,bv,1.25)},things:{telescope:{at:[2.4,0,.4],turn:-24,eyepiece:[[0,1.42,.92],[0,2.32,-.72]],build(e){for(let t=0;t<3;t++)e.at(0,0,0,60+t*120,e=>e.rod([0,0,.52],[0,1.45,.07],.032,U,.045).of(`metal`).rod([0,.5,0],[0,.52,.35],.012,G).globe(.035,0,.02,.52,K).of());e.of(`metal`).cylinder(.11,.14,.14,0,1.42,0,K,18).tube([[-.13,1.55,0],[-.17,1.75,0],[-.13,1.92,0]],.03,K).tube([[.13,1.55,0],[.17,1.75,0],[.13,1.92,0]],.03,K),e.of(`gloss`).rod([0,1.5,.75],[0,2.32,-.72],.13,`#f3ecdb`,.15,28).of(`metal`).rod([0,2.3,-.68],[0,2.44,-.93],.175,G,.18,28).rod([0,2.436,-.925],[0,2.442,-.935],.15,`#24344a`,.15,28).rod([0,1.53,.7],[0,1.42,.9],.085,G,.075,20).rod([0,1.42,.9],[0,1.36,1],.05,K,.06,18).rod([0,1.86,.1],[0,1.91,.02],.155,G,.155,28),e.rod([.17,1.95,.32],[.17,2.2,-.14],.03,K,.035,14).rod([.16,1.72,.25],[.24,1.72,.25],.035,G,.035,14).of()}},tea:{at:[-.7,.04,.5],build(e){e.of(`wood`).turned([[0,.94],[.84,.94],[.87,.97],[.86,1.01],[0,1.02]],0,0,0,U,40).turned([[.4,0],[.38,.05],[.1,.12],[.07,.3],[.1,.5],[.06,.7],[.12,.9],[.3,.94]],0,0,0,W,24).of(),tu(e,-1.45,0,-.05,G,74),tu(e,1.45,0,-.1,G,-68),e.of(`fabric`).cylinder(.5,.5,.008,0,1.02,0,`#f4ecd8`,36).of(`gloss`),e.turned([[0,0],[.12,0],[.2,.07],[.215,.15],[.17,.25],[.1,.285],[.1,.3],[.03,.33],[0,.33]],0,1.03,-.12,`#f4ecd8`,30).globe(.032,0,1.38,-.12,_l).tube([[.18,1.12,-.12],[.28,1.16,-.12],[.31,1.27,-.12],[.37,1.32,-.12]],.032,`#f4ecd8`).tube([[-.17,1.24,-.12],[-.31,1.27,-.12],[-.31,1.12,-.12],[-.19,1.1,-.12]],.02,`#f4ecd8`);for(let t=0;t<9;t++)e.globe(.022,Math.cos(t*.698)*.208,1.18,-.12+Math.sin(t*.698)*.208,_l);e.of(),ou(e,-.46,1.025,.14,`#f4ecd8`,_l,1),ou(e,.46,1.025,.12,`#f4ecd8`,_l,-1),e.of(`gloss`).turned([[0,0],[.12,0],[.21,.03],[.2,.035],[.11,.01]],0,1.03,.42,q,28).of(`stone`);for(let[t,n,r]of[[-.07,.4,0],[.06,.38,0],[.02,.48,0],[0,.42,.028]])e.cylinder(.065,.065,.025,t,1.045+r,n,`#c98f4d`,16);e.of(`metal`).pillow(.05,.012,.07,.28,1.04,.32,J,0,1).rod([.28,1.04,.32],[.38,1.04,.5],.007,J).of()}}}}]},ey=`#e79a56`,ty=`#7f3527`,ny=`#f4ead4`,ry=`#ecdcb9`,iy=`#cf8f63`,ay=`#a5563a`,oy=`#9c3b36`,sy=`#c99b69`,cy=`#85837e`,ly=`#9c4a3a`,uy=`#7a2238`,dy=`#eef0ea`,fy=`#8d969b`,py=`#4f8274`,my={bevel:.035,plain:.09,colours:{[U]:`wood`,[W]:`wood`,[ey]:`plaster`,[ny]:`plaster`,[ry]:`plaster`,[ay]:`tiles`,[sy]:`stone`,[cy]:`stone`,[gl]:`stone`,[ly]:`gloss`,[ml]:`leaf`,[hl]:`leaf`,[J]:`metal`,[fy]:`metal`}},hy={classroom:-7.9,hall:-2.7,workshop:2.5,computers:7.7},gy=-7.3,_y=-4.7,vy=.35,yy=.64,by=4.5,xy={z:-8.13,w:1.09,h:2.15};function Sy(e,t,n,r,i=0){e.at(t,.1,n,t*37,e=>{e.of(`wood`).tube([[0,0,0],[.06,+r,.04],[-.05,2.1*r,0],[.08,3.3*r,0]],.3*r,W,16);for(let[t,n,i]of[[1.35,3.1,.5],[-1.4,3,.35],[.3,3.2,-1.3],[-.3,3.05,1.3]])e.tube([[0,1.5*r,0],[t*.45*r,2.3*r,i*.45*r],[t*r,n*r,i*r]],.13*r,W);for(let t=0;t<6;t++)e.tube([[0,.55*r,0],[Math.cos(t*1.05)*.38*r,.14,Math.sin(t*1.05)*.38*r],[Math.cos(t*1.05)*.8*r,-.02,Math.sin(t*1.05)*.8*r]],.1*r,W);for(let t=0;t<i;t++){let[n,i]=[t*2.4,(.45+t%5*.1)*r];e.tube([[Math.cos(n)*i,2.9*r,Math.sin(n)*i],[Math.cos(n)*i*1.05,1.6*r,Math.sin(n)*i*1.05],[Math.cos(n)*i,t%3?.8*r:0,Math.sin(n)*i]],.022+t%3*.012,`#7a5a3e`,8)}e.of();for(let[t,n,i,a,o]of[[0,4,0,1.45,ml],[1.5,3.5,.5,1.1,hl],[-1.5,3.45,.4,1.15,ml],[.3,3.55,-1.4,1.1,ml],[-.3,3.4,1.4,1.05,hl],[.8,4.4,-.6,.9,hl]])e.bush(a*r,t*r,n*r,i*r,o,230,void 0,.78)})}function Cy(e,t,n,r,i,a=.045){let o=[];for(let e=0;e<=14;e++)o.push([Math.cos(e/14*Math.PI)*r,i+Math.sin(e/14*Math.PI)*r]);for(let e=0;e<=14;e++)o.push([-Math.cos(e/14*Math.PI)*r,-i-Math.sin(e/14*Math.PI)*r]);o.forEach(([r,i],s)=>{let[c,l]=o[(s+1)%o.length],u=Math.hypot(c-r,l-i);e.at(t+(r+c)/2,.15,n+(i+l)/2,B.radToDeg(Math.atan2(c-r,l-i)),e=>e.of(`paint`).box(a,.012,u+.03,0,0,0,ny))})}function wy(e){e.box(21.2,vy,5.5,-.1,0,-7.35,gl).box(21,2.9,.16,-.1,vy,-9.95,ey);for(let t of[-10.55,10.35])e.box(.16,2.9,5.2,t,vy,gy,ey).box(.18,.5,5.22,t,vy,gy,ty);let[t,n]=[xy.z+xy.w/2,xy.z-xy.w/2];for(let r of[-5.3,-.1,5.1]){e.box(.07,2.9,n+9.9,r,vy,(n-9.9)/2,ny).box(.07,2.9,_y-t,r,vy,(_y+t)/2,ny).box(.07,2.9-xy.h,xy.w,r,vy+xy.h,xy.z,ny),e.box(.4,.1,xy.w+.2,r,vy+xy.h-.02,xy.z,U).box(.34,.03,xy.w,r,vy,xy.z,W);for(let i of[t+.04,n-.04])e.box(.38,xy.h-.02,.09,r,vy,i,U)}e.box(21,.1,5.3,-.1,3.25,-7.32,ny);let r=(t,n,r,i,a,o)=>{e.roof(t,i,6.1,n,r,gy,a).of(`paint`).box(t,.16,.06,n,r-.1,-4.279999999999999,ny).box(t,.16,.06,n,r-.1,-10.32,ny);for(let a=0;a<Math.round(t/.42);a++)e.of(`stone`).rod([n-t/2+a*.42,r+i-.02,gy],[n-t/2+.38+a*.42,r+i,gy],.11,o,.125,12);e.of()};r(16.1,-2.95,3.34,1.45,ay,`#8f4830`),r(6,7.75,3.62,1.6,oy,`#8a322e`),e.box(5.5,.4,5.3,7.7,3.3,gy,ey);for(let t of[-10.65,10.45])for(let n of[-8.6,-6.4])e.window(1,1.2,t,1.35,n,`side`).of(`paint`).box(.2,.07,1.2,t,1.24,n,ny).box(.2,.07,1.2,t,2.56,n,ny).of();for(let t=0;t<8;t++)e.window(1.1,1,-9.2+t*2.6,1.5,-10.05)}function Ty(e){let[t,n,r]=[8.75,3.5,11.6];e.box(3.7,.3,r+.3,t,0,n,gl).box(3.3,7.1,r,t,.3,n,ry).box(3.32,.5,r+.02,t,.3,n,ty);for(let[i,a]of[.3,2.65,5].entries()){for(let i of[-1,1])e.at(t+i*1.95,a+2.2,n,i*90,e=>{e.of(`paint`).tilted(r+.2,.07,.85,0,0,0,.42,iy);for(let t=0;t<9;t++)e.of(`plaster`).box(.1,.36,.5,-r/2+.1+t*((r-.2)/8),-.24,-.15,ry);e.of()});e.box(3.44,.12,r+.1,t,a+2.26,n,ny);for(let i=0;i<8;i++){let o=n-r/2+.75+i*1.44;for(let n of[-1,1]){e.window(1.16,1,t+n*1.64,a+.92,o,`side`).of(`paint`).box(.1,.06,1.28,t+n*1.7,a+.86,o,ny);for(let r of[-.29,0,.29])e.box(.05,1,.035,t+n*1.72,a+.92,o+r,`#5b4a40`);e.box(.05,.035,1.16,t+n*1.72,a+1.55,o,`#5b4a40`).of()}}e.box(1.1,1.5,.05,t,a+.6,n+r/2+.005,`#4a3a34`);for(let o=0;o<5;o++)for(let s=0;s<6;s++)e.of(`plaster`).box(.13,.16,.08,t-.44+o*.22,a+.66+s*.24,n+r/2+.03,i%2?iy:ny).of()}e.at(t,7.45,n,90,e=>e.of(`metal`).roof(r+.9,.95,4.6,0,0,0,`#c8b89a`).of())}function Ey(e){e.box(3.1,.25,6.5,-9.05,0,1.2,gl).box(2.8,3,6.2,-9.05,.25,1.2,`#8fc0c4`).box(2.82,.45,6.22,-9.05,.25,1.2,`#4f7f8c`),e.at(-9.05,3.25,1.2,90,e=>{e.of(`metal`).roof(6.8,.85,3.6,0,0,0,`#9aa3a6`);for(let t=0;t<23;t++)for(let n of[-1,1])e.tilted(.04,.03,1.98,-3.3+t*.3,.44,n*.9,n*.44,`#b4bcbe`);e.of()});for(let t=0;t<4;t++){let n=-1.1+t*1.5;e.window(.85,1.1,-7.63,1.3,n,`side`).of(`paint`).box(.08,.07,1.05,-7.58,1.22,n,ny).box(.05,1.1,.04,-7.55,1.3,n,ny).of()}e.box(2.2,2.5,.14,-9.2,.25,4.42,`#d98aa6`);for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.of(`paint`).box(.2,.2,.05,-9.95+t*.5,.75+n*.5,4.49,`#7f4a60`).of();let[t,n]=[-6.45,1.2];e.of(`stone`).box(1.95,.035,5.2,t,.12,n,`#74807d`).of(`paint`);for(let r of[-1,1])e.box(.05,.01,4.9,t+r*.88,.156,n,ny).box(1.8,.01,.05,t,.156,n+r*2.45,ny).box(.62,.012,.9,t,.154,n+r*2,`#b4553c`);e.box(1.76,.01,.05,t,.156,n,ny).of();for(let r of[-1,1])e.at(t,.12,n+r*2.6,r>0?180:0,e=>{e.of(`metal`).rod([0,0,-.1],[0,1.75,-.1],.045,fy).rod([0,1.7,-.1],[0,1.85,.25],.03,fy).of(`paint`).box(.95,.6,.04,0,1.68,.28,ny).box(.32,.03,.015,0,1.95,.305,yl).box(.32,.03,.015,0,1.78,.305,yl),e.of(`metal`).tube(Array.from({length:13},(e,t)=>[Math.cos(t*.5236)*.15,1.78,.46+Math.sin(t*.5236)*.15]),.013,`#e0702c`,28);for(let t=0;t<8;t++)e.of(`fabric`).rod([Math.cos(t*.785)*.145,1.77,.46+Math.sin(t*.785)*.145],[Math.cos(t*.785+.3)*.09,1.52,.46+Math.sin(t*.785+.3)*.09],.006,q,.006,4);e.of()})}function e2(e){e.at(-6.5,.1,6.3,48,e=>{e.box(2.6,.3,.4,0,0,0,ty).of(`wood`).box(2.4,1.6,.1,0,.42,0,K).box(2.56,.1,.16,0,1.98,0,U).box(2.56,.1,.16,0,.34,0,U);for(let t of[-1.24,1.24])e.box(.1,2.05,.16,t,0,0,U);e.of(`paint`);for(let[t,n]of[.62,.78,.6].entries()){e.box(n,.09,.02,-1.06+n/2,1.56-t*.42,.055,ny);for(let n=0;n<3;n++)(n||t!==1)&&e.box(.24,.32,.03,.2+n*.32,1.44-t*.42,.055,`#e9e2d0`).box(.05,.2,.012,.2+n*.32+(n-1)*.03,1.5-t*.42,.074,K)}e.of()})}function t2(e){e.at(1.9,.1,-2.75,0,e=>{for(let[t,n]of[`#f2f4f3`,`#5fb7d4`].entries())e.of(`plaster`).box(2.5,.2-t*.12,.16+t*.05,0,t*.2,.85,n).box(.16+t*.05,.2-t*.12,1.3,-1.2,t*.2,.2,n).box(.16+t*.05,.2-t*.12,1.3,1.2,t*.2,.2,n);e.of(`stone`);for(let t=0;t<26;t++){let n=t/25*Math.PI;e.pillow(.44+e.random()*.2,.36,.55,Math.cos(n)*.52,.2+Math.sin(n)*1.35,-.2+e.random()*.14,t%2?`#4a4744`:`#5a5651`,0,.75)}e.box(.9,1.2,.16,0,.1,-.4,`#35322f`).pillow(.6,.4,.5,0,.18,-.1,`#5a5651`,0,.75),e.of(`plaster`).turned([[0,0],[.13,0],[.1,.25],[.075,.42],[.09,.52],[.03,.6]],0,.36,-.06,`#f7f6f0`,18).globe(.055,0,1,-.06,`#e9c9a6`).turned([[.13,0],[.105,.3],[.085,.55],[.07,.66],[0,.71]],0,.38,-.09,`#6fb6dc`,18).of();for(let[t,n]of[[-.85,bl],[.85,G],[-.45,`#f0e3c4`],[.45,bl]])e.bush(.2,t,.16,.45,ml,60,n);e.of(`leaf`).fronds(9,.95,.09,-.85,.1,-.25,ml).fronds(9,.95,.09,.85,.1,-.25,hl).of()})}var n2=[[-.95,`#2f5f9a`,q,4.3],[0,uy,G,5],[.95,`#2f7a4c`,q,4.3]],r2=[-2.7,.1,.75];function i2(e){e.at(...r2,0,e=>{e.of(`paint`).box(2.9,.16,1.1,0,0,0,`#a82f2a`).box(2.5,.2,.8,0,.16,0,`#c43a33`).box(1.1,.5,.5,0,.36,0,`#c43a33`).box(1.16,.06,.56,0,.86,0,ny);for(let[t,,,n]of n2)e.of(`metal`).rod([t,.3,0],[t,n,0],.04,`#dfe3e4`,.028,12).globe(.07,t,n+.04,0,G).rod([t+.05,.7,.03],[t+.03,n-.05,.03],.006,q,.006,4);e.of()})}function a2(e){let t=10.6;for(let[n,r]of[[14.6,-3.35],[3.2,8.95]]){e.of(`stone`).box(n,1.05,.3,r,0,t,`#8f8a80`);for(let t=0;t<n*13;t++)e.pillow(.3+e.random()*.16,.2+e.random()*.1,.1,r-n/2+.2+e.random()*(n-.4),.14+e.random()*.78,10.74,[`#6f6b64`,`#a49c8d`,`#857a69`,`#5f5d59`][t%4],0,.7);e.of(`tiles`).tilted(n+.1,.05,.34,r,1.12,10.73,.4,ay).tilted(n+.1,.05,.34,r,1.12,10.469999999999999,-.4,ay).of()}for(let t of[-10.75,10.75])e.box(.2,.95,21.3,t,0,0,ny).box(.28,.08,21.3,t,.95,0,ty);e.box(21.5,.95,.2,0,0,-10.75,ny).box(21.5,.08,.28,0,.95,-10.75,ty);for(let n of[4.1,6.95]){e.of(`stone`).box(.6,1.95,.6,n,0,t,`#8f8a80`).box(.74,.12,.74,n,1.95,t,gl);for(let t=0;t<16;t++)e.pillow(.26,.2,.08,n-.17+t%2*.34,.2+Math.floor(t/2)*.225,10.91,[`#6f6b64`,`#a49c8d`,`#857a69`][t%3],0,.7);e.of(`metal`).rod([n,2.05,t],[n,3.05,t],.04,K).of()}let n=e=>Array.from({length:9},(n,r)=>[4.1+r*.356,e+Math.sin(r/8*Math.PI)*.34,t]);e.of(`metal`).tube(n(3),.035,K,30).tube(n(2.4),.03,K,30).of(`paint`);for(let t=1;t<60;t++)e.box(.052,.46,.05,4.1+t/60*2.85,2.46+Math.sin(t/60*Math.PI)*.34,10.61,uy);e.of(`metal`).tube(n(2.94).map(([e,t])=>[e,t,10.65]),.014,G,30).tube(n(2.5).map(([e,t])=>[e,t,10.65]),.014,G,30);for(let[t,n]of[[4.42,80],[6.63,100]])e.at(t,.14,10.5,n,e=>{e.of(`metal`).box(1.1,.05,.05,.55,.06,0,vl).box(1.1,.05,.05,.55,.8,0,vl).box(1.1,.7,.025,.55,.08,0,`#35506e`).box(.05,1.5,.05,.02,0,0,vl).box(.05,1.72,.05,1.08,0,0,vl);for(let t=1;t<8;t++)e.rod([.02+t*.133,.8,0],[.02+t*.133,1.45+t*.03,0],.014,vl).globe(.026,.02+t*.133,1.47+t*.03,0,G);e.of()})}function o2(e,t){let[n,r]={classroom:[-10.7,-5.3],hall:[-5.3,-.1],workshop:[-.1,5.1],computers:[5.1,10.5]}[t],[i,a]=[r-n+.06,(n+r)/2],o=hy.hall;e.box(i,.3,1.5,a,0,.75,gl).of(`gloss`).box(i,.04,1.42,a,.3,.74,ly).of();let s=(t,n)=>e.box(n-t+.08,2.9,.16,(t+n)/2,vy,0,ey).box(n-t+.08,.6,.18,(t+n)/2,vy,.01,ty).box(n-t,2.8,.03,(t+n)/2,vy,-.1,ny);if(t===`hall`){let t=1.5;s(n,o-t/2),s(o+t/2,r),e.box(t,.54,.16,o,2.71,0,ey).box(1.76,.12,.26,o,2.69,0,U);for(let t of[-1,1])e.box(.12,2.36,.26,o+t*.8,vy,0,U);u2(e,o)}else{s(n,r);for(let n of[-1.25,1.25]){let r=hy[t]+n;e.window(1.3,1.15,r,1.35,.06).box(1.5,.08,.22,r,1.26,.1,ny).box(1.5,.08,.16,r,2.5,.1,ny).box(1.4,1.2,.03,r,1.32,-.13,`#a9c4d4`);for(let t=0;t<7;t++)e.of(`metal`).rod([r-.57+t*.19,1.35,.15],[r-.57+t*.19,2.5,.15],.012,K);for(let t of[-1,1]){e.of(`paint`).box(.36,1.2,.05,r+t*.86,1.32,.11,`#3f7f78`);for(let n=0;n<9;n++)e.tilted(.3,.012,.06,r+t*.86,1.4+n*.13,.15,.7,`#4f938b`)}e.of()}for(let[n,r]of[[-1.2,bl],[1.45,t===`workshop`?G:`#f0e3c4`]])Tl(e,hy[t]+n,.33,1.02,.5,r)}for(let t=0;t<9;t++){let i=-10.4+t*2.6;i<n||i>=r||Math.abs(i-o)<1.2||e.box(.24,2.3,.24,i,.3,1.4,ey).box(.3,.5,.3,i,.3,1.4,ty).box(.32,.1,.32,i,2.5,1.4,ny)}for(let[i,a]of t===`hall`?[[n,o-1.75],[o+1.75,r]]:t===`workshop`?[[n,1.45],[3.2,r]]:[[n,r]])e.box(a-i,.42,.13,(i+a)/2,.3,1.4,ey).of(`gloss`).box(a-i,.06,.24,(i+a)/2,.72,1.4,ly).of();e.box(i,.14,.14,a,2.6,1.4,W).tilted(i,.09,2.1,a,2.93,.86,.29,ay);for(let t=0;t<7;t++)e.tilted(.06,.08,1.95,n+.38+t*.74,2.85,.82,.29,W);t===`classroom`&&e.of(`wood`).box(1.5,.06,.34,a,.72,.36,U).box(.07,.4,.3,a-.62,.33,.36,W).box(.07,.4,.3,a+.62,.33,.36,W).of()}var s2=[...[`hall`,`classroom`,`workshop`,`computers`].map(e=>({at:[0,0,_y],room:e,build:t=>o2(t,e)})),...[-1,1].map(e=>({at:[hy.hall+e*1.5/2,vy,.03],swing:e<0?100:-100,door:{on:0},build(t){t.box(.74,2.32,.07,-e*.375,0,0,`#7a4326`);for(let[n,r]of[[.12,.6],[.84,.5]])t.box(.54,r,.1,-e*.375,n,0,`#8d5230`).box(.42,r-.12,.125,-e*.375,n+.06,0,`#9a5d38`);t.window(.44,.7,-e*.375,1.46,0).box(.04,.7,.13,-e*.375,1.46,0,`#7a4326`).box(.46,.04,.13,-e*.375,1.79,0,`#7a4326`),t.of(`metal`).rod([-e*.66,.95,.09],[-e*.66,1.3,.09],.02,G).rod([-e*.66,.95,-.09],[-e*.66,1.3,-.09],.02,G).of()}})),{at:[0,0,0],build:function(e){Ty(e),Ey(e),Sy(e,3.45,2.2,.98,16),Sy(e,3.5,5.6,.9),Sy(e,3.4,8.6,.82,8),Sy(e,-9.2,-3.1,.62);for(let t of[2.2,8.6])e.of(`stone`).cylinder(.72,.76,.32,3.45,.12,t,gl,24).of(`gloss`).cylinder(.78,.78,.07,3.45,.42,t,ly,24).of();e2(e),t2(e),i2(e),e.box(3.9,1.7,1.9,-8.5,.1,9.2,ey).box(3.92,.3,1.92,-8.5,.1,9.2,ty).roof(4.5,.75,2.7,-8.5,1.8,9.2,ay),e.of(`wood`).box(1.5,.09,.4,-9,.95,8.1,U).of(`paint`).box(1.4,.62,.06,-9,1.04,8.24,`#3d2a22`).box(.62,1.35,.06,-7.35,.1,8.23,_l).of();for(let[t,n]of[[-9.4,G],[-9.1,yl],[-8.8,ml]])e.of(`gloss`).turned([[0,0],[.07,0],[.075,.13],[.04,.17]],t,1.04,8.06,n,14).of()}}],c2=`CHRIST KING COLLEGE`,l2=[{text:c2,at:[5.525,2.86,10.66],size:[2.6,.62],colour:`#f7ecc9`,arch:.3},{text:c2,at:[hy.hall,3.19,2.972],size:[2.02,.22],colour:`#f7ecc9`,on:0}];function u2(e,t){e.at(t,0,0,0,e=>{e.box(3.7,.32,1.5,0,0,2.1,gl).of(`gloss`).box(3.6,.04,2.8,0,.32,1.45,ly);for(let t=0;t<3;t++)e.box(3.2+t*.3,.12,.34,0,.22-t*.1,3+t*.3,t%2?`#a33a30`:`#8c3028`);e.of();for(let t of[-1.6,-.86,.86,1.6])for(let n of[1.6,2.6])e.box(.22,2.35,.22,t,.34,n,`#f8f3e6`).box(.3,.2,.3,t,.34,n,ty).box(.3,.1,.3,t,2.6,n,ny);e.box(3.7,.26,.24,0,2.7,2.6,`#f8f3e6`).box(.24,.26,2.5,-1.73,2.7,1.4,`#f8f3e6`).box(.24,.26,2.5,1.73,2.7,1.4,`#f8f3e6`);for(let t of[-1,1]){for(let n=0;n<4;n++)e.box(.03,.75,.04,t*(.98+n*.17),.36,2.6,`#f8f3e6`);e.box(.56,.06,.08,t*1.23,1.1,2.6,ly)}e.at(0,2.94,1.32,90,e=>e.roof(3.1,1.15,4.3,0,0,0,ay)),e.at(0,2.95,2.8,90,e=>e.of(`paint`).roof(.2,1.12,4.16,0,0,0,`#f8f3e6`).of());for(let t of[-1,1])e.of(`paint`).rod([t*2.12,2.98,2.92],[0,4.13,2.92],.055,`#f8f3e6`,.055,4).of();e.box(2.3,.34,.08,0,3.02,2.9,`#f8f3e6`).box(2.1,.24,.03,0,3.07,2.95,uy).of(`metal`).cylinder(.17,.17,.05,0,3.55,2.9,G,24).of(),e.of(`metal`).rod([0,2.95,1.6],[0,2.6,1.6],.012,K).turned([[.02,.16],[.13,.02],[.12,0],[.02,.14]],0,2.42,1.6,K,18).of(),e.window(.09,.09,0,2.38,1.6);for(let t of[-1,1])Tl(e,t*2.15,.1,3.1,.62,t>0?bl:G)})}var d2=1.85,f2=(e,t,n)=>({rooms:[n[0],t[0]],names:[t[1],n[1]],gap:{at:[e,1.4,xy.z],size:[.6,2.1,xy.w]},path:[[e+1.4,d2,-7.6,80,-75],[e,d2,xy.z,90,-90],[e-1.4,d2,-7.6,75,-80]]}),p2=[f2(-5.3,[`classroom`,`To my classroom`],[`hall`,`To the entrance`]),f2(-.1,[`hall`,`To the entrance`],[`workshop`,`To the workshop`]),f2(5.1,[`workshop`,`To the workshop`],[`computers`,`To the computer room`])];function m2(e,t,n,r,i){e.of(`plaster`).box(8,by,.1,0,0,-4,t).of(`paint`).box(7.9,1.45,.02,0,.06,-3.94,n).box(7.9,.06,.05,0,1.5,-3.93,r).box(7.9,.2,.05,0,0,-3.92,r).box(7.9,.1,.1,0,4.4,-3.92,r);for(let[a,o]of[[`left`,-1],[`right`,1]]){let s=i.includes(a)?[[1.85,-3.075],[4.45,1.775]]:[[8,0]];for(let[i,a]of s)e.of(`plaster`).box(.1,by,i,o*3.98,0,a,t).of(`paint`).box(.02,1.45,i-.1,o*3.92,.06,a,n).box(.05,.06,i-.1,o*3.91,1.5,a,r).box(.05,.2,i-.1,o*3.9,0,a,r);i.includes(a)&&e.of(`plaster`).box(.1,1.1400000000000001,1.7,o*3.98,3.36,-1.3,t),e.of(`paint`).box(.1,.1,7.9,o*3.9,4.4,0,r)}e.of(`gloss`).box(.16,.22,.03,3.4,2.1,-3.93,`#fbf8ef`).box(.05,.09,.03,3.4,2.16,-3.91,`#e6dfce`).of()}var h2=(e,t,n,r=8)=>{let i=8/r;for(let a=0;a<r;a++)for(let o=0;o<r;o++)e.of(`gloss`).box(i-.015,.06,i-.015,-4+i*(a+.5),0,-4+i*(o+.5),(a+o)%2?t:n);e.of(`stone`).box(8,.045,8,0,0,0,`#a89a82`).of()};function g2(e,t,n=1.9,r=1.4,i=1.45){e.window(r,i,t,n,-3.95).of(`paint`).box(r+.2,.08,.2,t,n-.08,-3.86,ny).box(r+.2,.09,.12,t,n+i,-3.89,ny);for(let a of[-1,1])e.box(.09,i,.12,t+a*(r/2+.04),n,-3.89,ny);for(let a=1;a<6;a++)e.of(`metal`).rod([t-r/2+r*a/6,n,-3.87],[t-r/2+r*a/6,n+i,-3.87],.014,K);e.of(`metal`).rod([t-r/2,n+i/2,-3.87],[t+r/2,n+i/2,-3.87],.012,K).of()}function _2({part:e,every:t},n=0,r=.4){e([n,0,r],e=>e.of(`metal`).rod([0,4.05,0],[0,4.5,0],.025,ny).turned([[0,0],[.16,.02],[.19,.09],[.14,.17],[0,.18]],0,3.94,0,ny,24).of());let i=e([n,4,r],e=>{for(let t=0;t<3;t++)e.at(0,0,0,t*120,e=>e.of(`metal`).box(.36,.015,.07,.3,0,0,fy).of(`paint`).box(1.05,.014,.2,.92,.004,0,ny));e.of()});t(e=>i.rotation.y=-e*3.4)}var v2=(e,t,n)=>{e.of(`wood`).rod([t,n,-3.95],[t,n,-3.86],.36,W,.36,32).of(`paint`).rod([t,n,-3.86],[t,n,-3.85],.31,q,.31,32);for(let r=0;r<12;r++)e.box(.022,.05,.01,t+Math.sin(r*.5236)*.265,n-.025+Math.cos(r*.5236)*.265,-3.845,K);e.of(`metal`).rod([t,n,-3.84],[t-.13,n+.09,-3.84],.013,K).rod([t,n,-3.835],[t+.18,n+.12,-3.835],.009,K).of()},y2=(e,t,n,r=0)=>e.at(t,.06,n,r,e=>{e.of(`wood`).tilted(1.7,.055,.72,0,1.08,0,.12,U).box(1.7,.05,.16,0,1.105,-.42,U).box(1.55,.04,.5,0,.78,-.05,W).box(1.55,.3,.03,0,.72,-.44,W);for(let t of[-1,1])e.box(.06,1.06,.08,t*.76,0,-.4,W).box(.06,.98,.08,t*.76,0,.28,W).box(.06,.07,1.4,t*.76,.1,.25,W).box(.06,.62,.08,t*.76,0,.9,W);e.box(1.7,.05,.36,0,.62,.86,U);for(let t of[-1,1])e.of(`gloss`).cylinder(.045,.045,.012,t*.5,1.152,-.42,K,14).of(`wood`);e.of()}),b2=(e,t,n,r,i,a,o,s)=>e.at(t,n,r,o,e=>e.of(`paint`).box(i,.012,a,0,0,0,s).box(i-.02,.04,a-.02,.005,.012,0,q).box(i,.012,a,0,.05,0,s).of()),x2=(e,t,n,r)=>{e.of(`metal`).rod([0,0,-.05],[0,0,.05],t,r,t,40).rod([0,0,-.07],[0,0,.09],t*.24,G,t*.24,20);for(let i=0;i<n;i++){let a=i/n*Math.PI*2;e.rod([Math.cos(a)*t*.98,Math.sin(a)*t*.98,0],[Math.cos(a)*(t+.085),Math.sin(a)*(t+.085),0],.05,r,.034,4)}for(let n=0;n<5;n++)e.rod([Math.cos(n*1.2566)*t*.6,Math.sin(n*1.2566)*t*.6,.045],[Math.cos(n*1.2566)*t*.6,Math.sin(n*1.2566)*t*.6,.056],t*.17,K,t*.17,16);e.of()},S2=(e,t,n,r=0)=>e.at(t,1.18,n,r,e=>{e.of(`gloss`).box(.86,.54,.05,0,.2,-.12,`#22262c`).box(.78,.46,.012,0,.245,-.09,`#101722`).of(`metal`).box(.08,.22,.05,0,0,-.16,`#3b4149`).box(.34,.02,.2,0,0,-.14,`#3b4149`),e.of(`paint`).box(.62,.025,.2,-.02,0,.2,`#2f343b`);for(let t=0;t<4;t++)for(let n=0;n<11;n++)e.box(.04,.012,.03,-.29+n*.054,.025,.13+t*.043,`#59616b`);e.of(`gloss`).pillow(.07,.04,.12,.42,.02,.2,`#2f343b`,0,.9).of()}),C2=(e,t,n,r)=>{e.of(`metal`);for(let r=0;r<4;r++)e.at(t,.06,n,45+r*90,e=>e.rod([0,0,.27],[0,.66,.18],.022,fy));e.of(`fabric`).cylinder(.25,.25,.07,t,.7,n,r,26).of()},w2=(e={})=>new ae({vertexColors:!0,...e}),T2=e=>(e.children.forEach(e=>e.castShadow=e.receiveShadow=!1),e),E2=e=>({id:e,at:[hy[e],vy,gy],scale:yy}),e4={wall:`#ffffff`,finish:my,ways:p2,entry:{gate:{at:[6.6,3.4,18.4],look:[5.3,1.9,6],over:[-22,26]},in:[[5.45,2.1,12.4,4],[5.45,2,6.5,4],[5.3,1.95,1.6,12],[4.1,1.9,-.55,50],[1.6,1.9,-1,66],[-.9,2,-.95,42],[-2.5,2.1,-2.1,6],[-2.7,1.95,-4.3,0],[-2.7,d2,-5.7,0]],out:[[-2.4,d2,-6.4,100],[-2.7,d2,-5.6,178],[-2.7,2,-3.4,180],[-2.4,2.1,-1.1,205],[-.2,2.5,1.6,215],[-1.6,5,9,330]],front:-4.95,door:[-2.7,2.6,-1.7],view:{target:[1.1,.6,.4],size:[25.5,18],from:[-.36,.62,1],room:[4.2,2.6]}},yard:{flags:{at:[r2[0],2.4,r2[2]],size:[3.4,5.2,1.2],alive:function({part:e,every:t,sound:n}){let r=n2.map(([t,n,r,i])=>{let a=Array.from({length:7},(t,i)=>e([0,0,0],e=>e.of(`fabric`).box(.17,.66,.012,.08,0,0,n).box(.17,.07,.016,.08,0,0,r).box(.17,.07,.016,.08,.59,0,r).box(i===6?.06:.001,.66,.016,.135,0,0,r).of()));return{x:t,high:i-.78,pieces:a,up:1}}),i=e=>r.forEach((t,n)=>{let[r,i]=[t.x+.04,0];t.pieces.forEach((a,o)=>{let s=Math.sin(e*2.6-o*.85+n*1.3)*(.12+o*.075);a.position.set(r,-1.4+(t.high-.9)*t.up-o*.012,i),a.rotation.y=s,r+=Math.cos(s)*.158,i-=Math.sin(s)*.158})});return i(.6),t(i),{press(){return n.ping(),e=>(r.forEach((t,n)=>t.up=e===1/0?1:1-B.smoothstep(e,0,1.4)+B.smoothstep(e,1.8+n*.5,4.6+n*.5)),e<5.8)},say:()=>`Raise them again`}}}},rooms:[{...E2(`hall`),shell(e){m2(e,`#f6e7c8`,`#d98d57`,uy,[`left`,`right`]),h2(e,`#eadfc8`,`#8c3a3c`),e.of(`wood`).box(2.7,.75,.62,-1.55,.06,-3.58,U).box(2.8,.07,.7,-1.55,.81,-3.56,W).box(2.7,2,.05,-1.55,.88,-3.88,`#7f2c3c`).box(2.8,.09,.7,-1.55,2.88,-3.56,W);for(let t of[-2.87,-1.55,-.23])e.box(.07,2,.07,t,.88,-3.28,U);for(let t of[-2.2,-.9])for(let n of[.18])e.box(1.18,.5,.03,t,n,-3.26,`#a8703f`).of(`metal`).globe(.03,t+.45,.45,-3.22,G).of(`wood`);e.box(2.62,.05,.5,-1.55,1.86,-3.6,U);for(let[t,n]of[-2.6,-2.05,-1.55,-1,-.5].entries())for(let r of[.88,1.91]){let i=.62+(t*7+(r>1?3:0))%4*.13,a=(t+ +(r>1))%3?G:J;e.of(`wood`).cylinder(.13*i,.16*i,.13*i,n,r,-3.6,K,20).of(`metal`).turned([[.1,0],[.05,.05],[.028,.2],[.06,.28],[.15,.42],[.2,.72],[.19,.72],[.13,.42],[0,.32]].map(([e,t])=>[e*i,t*i]),n,r+.13*i,-3.6,a,26);for(let t of[-1,1])e.tube([[n+t*.17*i,r+.76*i,-3.6],[n+t*.31*i,r+.72*i,-3.6],[n+t*.27*i,r+.56*i,-3.6],[n+t*.13*i,r+.52*i,-3.6]],.016*i,a)}e.of(),v2(e,.45,3.4),e.of(`wood`).box(.5,.07,2.4,-3.45,.72,2,U);for(let t of[1,3])e.box(.44,.68,.08,-3.45,.06,t,W);e.box(.06,.12,2.4,-3.72,1.15,2,U).of(),Tl(e,3.4,.06,2.9,1.05),e.of(`fabric`).box(1.9,.03,.8,0,.06,2.7,`#6b4630`).box(1.7,.036,.6,0,.06,2.7,`#a8855a`).of();for(let t=0;t<3;t++){e.of(`wood`).box(.86,.62,.05,-2.6+t*1.02,3.12,-3.92,W).of(`paint`).box(.74,.5,.02,-2.6+t*1.02,3.18,-3.89,`#dcd3bd`).box(.66,.2,.01,-2.6+t*1.02,3.42,-3.875,`#a9c4cc`).box(.66,.12,.01,-2.6+t*1.02,3.2,-3.875,`#9a8a62`);for(let n=0;n<7;n++)e.box(.055,.13,.01,-2.86+t*1.02+n*.087,3.2800000000000002,-3.87,ny).globe(.022,-2.86+t*1.02+n*.087,3.44,-3.87,`#8a5b3e`);e.of()}},alive:e=>_2(e),things:{notices:{at:[2.15,1.6,-3.9],build(e){e.of(`wood`).box(2.2,1.5,.06,0,0,0,W).of(`fabric`).box(2.04,1.34,.03,0,.08,.03,`#3f6b52`).of(`paint`),[[-.72,.72,.46,.58,q,-2],[-.14,.62,.5,.66,`#f2dd9a`,1],[.46,.76,.42,.5,`#cfe3ea`,2],[.82,.24,.32,.42,q,-3],[-.62,.18,.56,.38,`#f0c3c9`,2],[.24,.16,.62,.4,q,-1]].forEach(([t,n,r,i,a,o],s)=>{e.box(r,i,.008,t,n,.066+s*.001,a).of(`gloss`).globe(.03,t+o*.01,n+i-.05,.085,[yl,_l,G][s%3]).of(`paint`).box(r*.7,.03,.004,t,n+i-.15,.074+s*.001,uy);for(let a=0;a<Math.floor((i-.2)/.06);a++)e.box(r*(a%3==2?.5:.78),.012,.004,t-(a%3==2?r*.14:0),n+i-.22-a*.055,.074+s*.001,`#8a877e`)}),e.of()}},bell:{at:[2.95,.06,.55],build(e){for(let t of[-.55,.55])e.of(`wood`).box(.13,2.5,.13,t,0,0,W).box(.16,.12,.9,t,0,0,W).tilted(.08,.75,.08,t,.36,.24,-.62,U).tilted(.08,.75,.08,t,.36,-.24,.62,U);e.box(1.4,.15,.17,0,2.5,0,U).of(`metal`).box(.18,.1,.22,0,2.42,0,K).of()},swing:{at:[0,2.44,0],build(e){e.cylinder(.035,.035,.22,0,-.22,0,K,12).turned([[.44,0],[.46,.03],[.36,.16],[.29,.4],[.27,.55],[.17,.66],[0,.69]],0,-.88,0,`#c08a2e`,36).turned([[.375,0],[.38,.02],[.35,.05]],0,-.72,0,`#e3b04a`,36).globe(.09,0,-.9,0,K).rod([0,-.9,0],[.02,-1.55,.02],.016,`#e9dcc0`).globe(.045,.02,-1.56,.02,yl)}}},bat:{at:[-3.45,.06,.1],turn:70,look:40,build(e){e.at(0,0,0,0,e=>{e.of(`wood`).tilted(.3,1.12,.09,0,.6,0,-.17,`#e0c48f`).tilted(.05,1.05,.05,0,.62,-.055,-.17,`#d2b27a`).of(`fabric`).rod([0,1.13,-.09],[0,1.68,-.185],.036,`#2f5f9a`,.034,14);for(let t=0;t<9;t++)e.rod([0,1.18+t*.055,-.098-t*.0095],[0,1.195+t*.055,-.1-t*.0095],.041,`#264d7d`,.041,14);e.of(`paint`).tilted(.2,.26,.004,0,.82,.015,-.17,yl);for(let t of[.36,.5,.64])e.of(`wood`).rod([t,0,-.1],[t,1.42,-.16],.03,`#d9b67c`,.026,14);e.rod([.36,1.44,-.16],[.49,1.44,-.16],.018,U).rod([.51,1.44,-.16],[.64,1.44,-.16],.018,U),e.of(`gloss`).globe(.1,-.32,.1,.22,`#a32a26`).of(`fabric`).tube(Array.from({length:13},(e,t)=>[-.32+Math.cos(t*.5236)*.101,.1+Math.sin(t*.5236)*.101,.22]),.006,q,30).of()})}}}},{...E2(`classroom`),shell(e){m2(e,`#f3ecd8`,`#8fb3a6`,`#4f7f74`,[`right`]),h2(e,`#9c4a3a`,`#a4513f`,4);for(let t of[-3,3.02])t<0&&g2(e,t,1.9,1.15);e.of(`wood`).box(1.7,.07,.86,2.45,1.16,-2.75,U).box(1.55,.6,.05,2.45,.56,-2.4,W);for(let t of[1.7,3.2])for(let n of[-3.08,-2.42])e.box(.09,1.1,.09,t,.06,n,W);[`#b8322a`,`#4f7472`,`#d9a441`,`#3a5a80`,`#7a2238`].forEach((t,n)=>b2(e,2.95+n%2*.03,1.23+n*.062,-2.85,.4,.52,n*4-8,t)),ou(e,1.92,1.23,-2.6,q,null);for(let t=0;t<4;t++)e.of(`wood`).rod([1.92+(t-1.5)*.03,1.25,-2.6],[1.9+(t-1.5)*.07,1.6,-2.62],.012,[yl,G,vl,_l][t]).of();for(let[t,n]of[[-2.35,0],[-2.35,2.3],[.1,0],[2.5,2.3]])y2(e,t,n);b2(e,-2.7,1.2,0,.36,.48,6,`#3a5a80`),b2(e,.4,1.2,0,.36,.48,-5,`#4f7472`),b2(e,-2,1.2,2.3,.36,.48,4,uy),b2(e,2.7,1.2,2.32,.36,.48,-8,`#d9a441`),v2(e,2.9,3.75);for(let t=0;t<12;t++)e.of(`paint`).box(.26,.3,.01,-2.05+t*.33,3.86,-3.93,[`#f2dd9a`,`#cfe3ea`,`#f0c3c9`,`#d5e4c3`][t%4]).box(.13,.03,.006,-2.05+t*.33,3.9+t%3*.07,-3.92,vl).box(.03,.17,.006,-2.09+t*.33+t%4*.025,3.92,-3.92,vl).of();e.of(`paint`).box(.02,1.25,1.7,-3.9,2.1,.6,q).of(`wood`).rod([-3.88,3.36,-.3],[-3.88,3.36,1.5],.03,W).rod([-3.88,2.08,-.3],[-3.88,2.08,1.5],.03,W).of(`paint`),e.box(.01,1.1,1.55,-3.885,2.18,.6,`#9fcfe0`).pillow(.02,.62,.36,-3.88,2.7,.62,`#9dc27a`,0,.95).pillow(.024,.26,.2,-3.876,2.58,.62,`#d9b86a`,0,.95).of(),e.of(`wood`).box(.5,.06,1.7,-3.66,.62,3.05,U).box(.5,.06,1.7,-3.66,1.16,3.05,U).box(.5,1.2,.06,-3.66,.06,2.2,U).box(.5,1.2,.06,-3.66,.06,3.9,U).of();for(let t=0;t<9;t++)e.of(`paint`).box(.34,.3+t%3*.05,.1,-3.64,.68,2.36+t*.13,[`#3a5a80`,`#b8322a`,`#4f7472`,`#d9a441`][t%4]).of()},alive:e=>_2(e,0,.8),sun:[{at:[-3,1.9,-3.82],size:[1.15,1.45],reach:[1.7,-2.2,3.4]}],things:{board:{at:[-.2,1.75,-3.9],build(e){e.of(`wood`).box(3.9,1.95,.07,0,0,0,U).of(`paint`).box(3.7,1.75,.03,0,.1,.035,`#2c473e`).of(`wood`).box(3.8,.06,.2,0,-.05,.1,U).of(),e.of(`fabric`).box(.32,.1,.12,1.45,.01,.12,`#c9bda4`).of(`paint`);for(let[t,n]of[[-1.2,dy],[-.95,`#f2dd9a`],[-.74,`#f0c3c9`]])e.rod([t,.03,.12],[t+.14,.03,.13],.018,n,.018,10);for(let t=0;t<4;t++)e.box(.75-t%3*.16,.022,.006,-1.35-t%3*.08,1.62-t*.13,.067,`#8fa89d`);e.of()},sketch(e){let t=(t,n,r,i,a=dy)=>e.box(r,i,.008,t,n,.07,a);t(.1,.4,3.2,.028);for(let[e,n,r]of[[-1.05,.46,.38],[-.38,.34,.78],[.12,.38,.5],[.72,.46,.3]]){t(e-n/2,.4,.024,r),t(e+n/2,.4,.024,r),t(e,.4+r,n+.024,.024);for(let i=0;i<Math.floor(r/.2);i++)for(let r of[-1,1])t(e+r*n*.22,.47+i*.18,.07,.08,`#f2dd9a`)}t(1.4,.4,.024,.85),t(1.52,.4,.024,.85),t(1.46,1.25,.2,.12,`#f2dd9a`);for(let e=0;e<5;e++)t(-1.2+e*.64,.22+e%2*.06,.36,.02,`#8fc3cf`);e.rod([.72,1.5,.066],[.72,1.5,.076],.13,`#f2dd9a`,.13,20);for(let t=0;t<8;t++)e.rod([.72+Math.cos(t*.785)*.18,1.5+Math.sin(t*.785)*.18,.072],[.72+Math.cos(t*.785)*.25,1.5+Math.sin(t*.785)*.25,.072],.01,`#f2dd9a`,.01,4)}},desk:{at:[.1,0,2.3],build(e){y2(e,0,0),e.at(-.35,1.2,0,4,e=>{for(let t of[-1,1])e.of(`paint`).pillow(.34,.05,.46,t*.165,0,0,q,.12,.35);for(let t=0;t<6;t++)for(let n of[-1,1])e.box(.22,.004,.012,n*.17,.028-(t-2.5)*.007,-.15+t*.055,`#8a94a5`);e.of(`wood`).rod([.2,.05,-.1],[.34,.04,.16],.012,G).of()}),e.of(`metal`).soft(.42,.06,.16,.38,1.18,-.2,`#3f86a0`,.3).of(`paint`).tilted(.3,.012,.03,.4,1.165,.1,.12,`#e08a4f`).tilted(.03,.012,.24,.27,1.165,0,.12,`#e08a4f`).of(),e.of(`fabric`).soft(.56,.68,.32,.42,.72,.86,`#2d5378`,.35).soft(.44,.3,.13,.42,.76,1.06,`#254563`,.35).tube([[.3,1.36,.86],[.36,1.48,.86],[.48,1.48,.86],[.54,1.36,.86]],.022,K).of(`metal`).box(.05,.05,.02,.42,.96,1.13,G).of()}},globe:{at:[2.2,1.23,-2.95],build(e){e.of(`wood`).turned([[0,0],[.17,0],[.18,.03],[.05,.06],[.03,.12]],0,0,0,W,24).of(`metal`).tube(Array.from({length:11},(e,t)=>[Math.sin(.41+t*.314)*.31,.44+Math.cos(.41+t*.314)*.31,0]),.014,G,30).of()},alive({part:e,every:t}){let n=e([0,.44,0],e=>{e.of(`gloss`).globe(.27,0,0,0,`#4f93ad`).of(`paint`);for(let[t,n,r,i,a]of[[.3,.45,.24,.2,`#8aa858`],[1,.05,.2,.28,`#c2a35c`],[1.5,.75,.42,.2,`#8aa858`],[2.25,.2,.17,.17,`#a9b463`],[2.9,-.45,.2,.13,`#c98a4f`],[4.2,.6,.3,.22,`#8aa858`],[4.75,-.3,.2,.3,`#7f9f50`],[0,1.4,.2,.2,q],[0,-1.45,.26,.26,q]])e.pillow(r,i,r*.7,Math.cos(t)*Math.cos(n)*.205,Math.sin(n)*.215,Math.sin(t)*Math.cos(n)*.205,a,0,.95);e.of()});n.rotation.z=-.41;let r=0,i=0,a=0;return t(e=>{let t=Math.min(.1,Math.max(0,e-a));a=e,i*=Math.exp(-t*.7),r+=t*(.15+i),n.rotation.y=r}),{press:()=>{i=7},say:()=>`Spin it again`}}}}},{...E2(`workshop`),shell(e){m2(e,`#e7ecea`,`#6f97a8`,`#33566a`,[`left`,`right`]),h2(e,`#8d9290`,`#959a97`,4),e.of(`paint`).box(2.7,.012,.08,2.4,.06,-1.35,`#e8b52c`).box(.08,.012,2.5,1.05,.06,-2.6,`#e8b52c`),g2(e,.35,2.3,1.1,1.2),e.of(`wood`).box(3.1,.14,1.3,-1.3,1.08,1.5,U).box(2.9,.08,1.05,-1.3,.32,1.5,W);for(let t of[-2.7,.1])for(let n of[.98,2.02])e.box(.15,1.05,.15,t,.06,n,W);e.of(`metal`).box(.3,.16,.34,-2.45,1.22,1.75,py).box(.34,.24,.1,-2.45,1.32,1.92,py).box(.34,.24,.1,-2.45,1.32,2.12,py).rod([-2.45,1.38,2.1],[-2.45,1.38,2.36],.03,J).rod([-2.6,1.38,2.34],[-2.3,1.38,2.34],.014,J),e.of(`wood`);for(let t of[1.25,1.6]){e.box(1.35,.035,.035,-.8,1.25,t,`#d9b67c`).box(1,.035,.035,-.8,1.6,t,`#d9b67c`);for(let n=0;n<6;n++)e.rod([-1.45+n*.26,n%2?1.6:1.26,t],[-1.19+n*.26,n%2?1.26:1.6,t],.014,`#cfa669`)}for(let t=0;t<7;t++)e.box(.05,.02,.38,-1.4+t*.2,1.285,1.425,`#e2c48d`);e.soft(.42,.1,.12,-1.75,1.22,1.25,`#8a5430`,.3).of(`metal`).box(.4,.02,.11,-1.75,1.22,1.25,J).of(`wood`);for(let t=0;t<12;t++)e.tube([[0,0,0],[.03,.03,.01],[.05,.01,.03],[.03,0,.05]].map(([e,n,r])=>[-2.1+t%4*.13+e,1.225+n,1.08+t%3*.13+r]),.006,`#e6cf9f`,8);e.of(),C2(e,-.6,2.75,yl),C2(e,-2,2.8,vl);for(let[t,n]of[[-.75,`#2f6fae`],[-.4,`#e8b52c`]])e.of(`paint`).rod([t,3.55,-3.94],[t,3.55,-3.92],.15,n,.15,28).box(.13,.05,.01,t,3.52,-3.915,q).of();for(let[t,n]of[[1.3,`#e8b52c`],[1.85,q],[2.4,`#e8b52c`]])e.of(`metal`).rod([3.93,2.7,t],[3.78,2.7,t],.014,K).of(`gloss`).turned([[.24,0],[.2,.02],[.18,.12],[.1,.2],[0,.22]],3.72,2.46,t,n,24).of();e.of(`gloss`).cylinder(.13,.13,.62,3.6,.5,3.1,yl,22).turned([[.13,0],[.09,.08],[.04,.12]],3.6,1.12,3.1,yl,22).of(`metal`).box(.05,.08,.2,3.6,1.24,3.1,K).tube([[3.6,1.26,3.18],[3.6,1.2,3.34],[3.6,.8,3.32]],.018,K).box(.3,.44,.3,3.6,.06,3.1,`#59616b`).of(),e.at(-3.35,.06,2.6,65,e=>{e.of(`wood`).tilted(1.3,.9,.04,0,1.55,0,-.35,`#d9b67c`).of(`paint`).tilted(1.12,.74,.006,0,1.558,.026,-.35,`#2e5f91`).of(`wood`);for(let t of[-1,1])e.rod([t*.5,0,.3],[t*.45,1.5,0],.03,W).rod([t*.5,0,-.4],[t*.45,1.5,-.02],.03,W);e.of(`paint`).tilted(.7,.012,.004,-.05,1.66,-.006,-.35,q).tilted(.7,.012,.004,-.05,1.46,.067,-.35,q).tilted(.012,.21,.004,-.4,1.56,.03,-.35,q).tilted(.012,.21,.004,.3,1.56,.03,-.35,q).of()})},alive:e=>_2(e,0,.8),things:{wheels:{at:[-2.35,0,-3.84],build(e){e.of(`wood`).box(2.6,2,.07,0,1.35,0,`#b98a55`).box(2.7,.07,.12,0,1.3,.02,W).box(2.7,.07,.12,0,3.35,.02,W).of(`metal`);for(let[t,n]of[[-.4,2.35],[.58,2.67],[.22,1.63]])e.rod([t,n,0],[t,n,.1],.06,K,.06,16);for(let t=0;t<4;t++)e.rod([-1.12+t*.13,1.55,.06],[-1.12+t*.13,1.8+t*.04,.06],.02,J).rod([-1.12+t*.13,1.83+t*.04,.045],[-1.12+t*.13,1.83+t*.04,.075],.05,J,.05,6);e.of()},alive:function({part:e,every:t,sound:n}){let r=[[0,0,.52,16,J],[.98,.32,.35,11,`#c98a3a`],[.62,-.72,.3,9,`#7f9aa6`]].map(([t,n,r,i,a])=>({g:e([t-.4,n+2.35,.14],e=>x2(e,r,i,a)),teeth:i})),i=!0,a=.4,o=0,s=0;return t(e=>{let t=Math.min(.1,Math.max(0,e-s));s=e,a+=(+!!i-a)*Math.min(1,t*1.6),o+=a*t*.8,r.forEach(({g:e,teeth:t},n)=>e.rotation.z=(n?-1:1)*o*16/t+n*.17)}),{press:()=>{i=!i,n.step()},say:()=>i?`Stop the wheels`:`Set them turning`}}},drill:{at:[2.3,.06,-3],build(e){e.of(`metal`).box(1.1,.7,.8,0,0,0,`#59616b`).box(1.2,.07,.9,0,.7,0,fy).box(.62,.07,.62,0,.77,.08,py).rod([0,.8,-.18],[0,2.3,-.18],.075,J,.075,22).box(.5,.05,.42,0,1.18,.16,py).rod([0,1.2,-.18],[0,1.3,-.18],.13,py,.13,20),e.of(`gloss`).soft(.44,.42,.78,0,1.84,.02,py,.25).soft(.5,.17,.86,0,2.24,0,`#3f6a5f`,.3).of(`metal`).cylinder(.16,.16,.34,0,2.02,-.52,fy,20),e.of(`gloss`).rod([.12,1.98,.41],[.12,1.98,.44],.035,`#3fae5a`,.035,14).rod([-.12,1.98,.41],[-.12,1.98,.45],.045,yl,.045,16),e.of(`wood`).box(.34,.09,.2,0,1.23,.2,`#d9b67c`).of()},alive:function({part:e,every:t,sound:n}){let r=e([0,1.74,.22],e=>{e.of(`metal`).rod([0,.18,0],[0,-.02,0],.05,J).rod([0,0,0],[0,-.14,0],.075,fy,.045,18).rod([0,-.13,0],[0,-.42,0],.017,J,.012);for(let t=0;t<6;t++)e.box(.04,.012,.018,0,-.38+t*.045,0,K);e.of()}),i=e([.24,1.86,.12],e=>{for(let t=0;t<3;t++)e.of(`metal`).rod([0,0,0],[.05,Math.cos(t*2.094)*.3,Math.sin(t*2.094)*.3],.014,J).of(`gloss`).globe(.035,.05,Math.cos(t*2.094)*.3,Math.sin(t*2.094)*.3,K);e.of()}),a=0,o=0;return t(e=>{r.rotation.y+=a*Math.min(.1,Math.max(0,e-o))*30,o=e}),{press(){return n.purr(),e=>{let t=B.smoothstep(e,.4,1.5)*(1-B.smoothstep(e,2.4,3.4));return a=e<3.6?B.smoothstep(e,0,.5)*(1-B.smoothstep(e,3,3.6)):0,r.position.y=1.74-.24*t,i.rotation.x=t*1.9,e<3.7}},say:()=>`Drill again`}}},tools:{at:[3.86,1.75,1.75],turn:-90,look:-60,build(e){e.of(`wood`).box(.001,.001,.001,0,0,0,U),e.box(1.9,.62,.34,0,-1.1,.12,yl).of(`metal`);for(let t=0;t<3;t++)e.box(1.8,.16,.02,0,-1.07+t*.2,.3,`#a82f2a`).box(.5,.025,.04,0,-.95+t*.2,.32,J);e.of(`gloss`).rod([-.5,-.26,.12],[.16,-.26,.12],.2,`#3f6a8a`,.2,28).of(`metal`);for(let t=0;t<9;t++)e.rod([-.46+t*.07,-.26,.12],[-.43+t*.07,-.26,.12],.215,`#355c79`,.215,28);e.rod([.16,-.26,.12],[.3,-.26,.12],.15,`#c0703a`,.13,24).rod([.28,-.26,.12],[.56,-.26,.12],.035,J,.035,16).box(.6,.06,.3,-.17,-.48,.12,K).of()}}}},{...E2(`computers`),shell(e){m2(e,`#eef3f4`,`#9db9d3`,`#3f5f86`,[`left`]),h2(e,`#dfe3e2`,`#cfd6d8`),g2(e,2.95,2.1,1.2,1.3);let t=(t,n,r,i)=>{e.of(`wood`).box(r,.06,i,t,1.12,n,`#c99a62`).of(`metal`);for(let a of[-1,1])for(let o of[-1,1])e.box(.06,1.08,.06,t+a*(r/2-.08),.06,n+o*(i/2-.08),`#59616b`);e.of(`paint`).box(r-.2,.3,.02,t,.8,n-i/2+.06,`#8fa3b3`).of()};t(1.4,-3.3,4.6,.95),t(-1.1,1.5,3.4,.95);for(let t of[1.5,2.9])S2(e,t,-3.35);for(let t of[-1.95,-.3])S2(e,t,1.45);for(let[t,n,r]of[[.2,-2.35,vl],[1.5,-2.3,_l],[2.9,-2.35,vl],[-1.95,2.55,_l],[-.3,2.5,vl]])C2(e,t,n,r);e.of(`metal`).box(2,1.25,.05,-2.4,1.95,-3.92,J).of(`gloss`).box(1.88,1.13,.02,-2.4,2.01,-3.885,`#fbfcfa`).of(`paint`);for(let[t,n,r,i,a]of[[-2.4,2.84,.46,.18,`#2f6fae`],[-2.4,2.46,.5,.2,`#c43a33`],[-2.95,2.12,.4,.18,`#2f7a4c`],[-1.85,2.12,.4,.18,`#2f7a4c`]])e.box(r,.02,.006,t,n,-3.87,a).box(r,.02,.006,t,n+i,-3.87,a).box(.02,i,.006,t-r/2,n,-3.87,a).box(.02,i,.006,t+r/2,n,-3.87,a).box(r*.5,.02,.006,t,n+i/2,-3.87,K);e.box(.018,.18,.006,-2.4,2.66,-3.87,K);for(let t of[-1,1])e.box(.3,.018,.006,-2.4+t*.4,2.55,-3.87,K).box(.018,.25,.006,-2.4+t*.55,2.3,-3.87,K);for(let[t,n]of[K,yl,`#2f6fae`].entries())e.rod([-2.9+t*.2,1.97,-3.84],[-2.76+t*.2,1.97,-3.84],.018,n,.018,10);e.of(),e.of(`wood`).box(1.7,.05,.42,-2.4,1.1,-3.68,`#c99a62`).box(1.7,.05,.42,-2.4,.3,-3.68,`#c99a62`);for(let t of[-3.23,-1.57])e.box(.05,1.06,.42,t,.06,-3.68,`#c99a62`);e.of(),ru(e,-3.16,-1.64,.35,-3.72,.6),e.of(`gloss`).soft(1.5,.42,.34,.9,3.75,-3.76,`#f7f8f7`,.25).of(`paint`).box(1.3,.03,.02,.9,3.82,-3.585,`#b9c1c6`).box(.05,.02,.01,1.5,3.98,-3.585,`#6fe08a`).of(),v2(e,2.95,3.85),wl(e,3.4,.06,2.9,1,`#e9e2d2`),e.of(`leaf`).fronds(14,1.5,.18,3.4,.5,2.9,ml).of()},alive(e){_2(e,0,1);let{part:t}=e,n=w2();for(let[e,r,i]of[[1.5,-3.35,0],[2.9,-3.35,1],[-1.95,1.45,2],[-.3,1.45,3]])T2(t([e,1.18,r],e=>{if(e.box(.76,.44,.004,0,.255,-.078,[`#24507c`,`#1b2230`,`#2f6d5f`,`#24507c`][i]),i===1)for(let t=0;t<6;t++)e.box(.2+t*5%4*.08,.025,.004,-.3+t*5%4*.04+.1,.62-t*.055,-.074,[`#58d0c8`,`#f2c14e`,`#d8487f`][t%3]);else for(let t=0;t<4;t++)e.box(.12,.1,.004,-.25+t*.165,.32+t*i%3*.09,-.074,[`#f2c14e`,`#f7f1e2`,`#7fd0c4`,`#e08a4f`][t])},n))},sun:[{at:[2.95,2.1,-3.82],size:[1.2,1.3],reach:[-1.6,-2.3,3.4]}],things:{computer:{at:[.05,0,-3.4],build(e){e.of(`gloss`).soft(.92,.24,.72,0,1.18,0,`#d8d0bb`,.12).soft(.84,.7,.42,0,1.44,.06,`#e0d8c4`,.12).soft(.6,.5,.4,0,1.52,-.26,`#cdc5af`,.2).box(.68,.52,.02,0,1.55,.27,`#3a3f3c`).box(.62,.46,.012,0,1.6,.279,`#10231a`),e.of(`paint`).box(.26,.02,.012,.2,1.3,.362,K).box(.26,.06,.008,.2,1.24,.362,`#bdb49d`).box(.03,.03,.01,-.34,1.25,.363,`#6fe08a`).tilted(.86,.045,.28,0,1.2,.52,.1,`#d8d0bb`);for(let t=0;t<4;t++)for(let n=0;n<13;n++)e.box(.046,.022,.044,-.36+n*.06,1.222-t*.006,.42+t*.06,n*t%5==4?`#b9b09a`:`#f3edde`);e.of()},alive:function({part:e,every:t}){let n=[`#7ee29a`,`#cfe8d6`,`#f2c14e`,`#7ee29a`,`#cfe8d6`],r=[[0,.36],[.05,.44],[.1,.3],[.05,.4],[0,.2]].map(([t,r],i)=>T2(e([-.3+t,2.02-i*.085,.292],e=>e.box(r,.03,.006,r/2,0,0,n[i]),w2())));t(e=>{let t=e*.8%(r.length+4);r.forEach((e,n)=>e.scale.x=B.clamp(t-n,.001,1))})}},network:{at:[3.55,.06,.4],turn:-90,look:-55,build(e){e.of(`metal`).box(1,1.9,.5,0,0,0,`#2b3036`).box(.88,1.74,.03,0,.08,.24,`#3b4149`);for(let t=0;t<4;t++)e.box(.84,.24,.03,0,.2+t*.42,.25,`#1d2126`).box(.3,.02,.01,.2,.4+t*.42,.268,fy);for(let t=0;t<6;t++)e.of(`fabric`).tube([[-.36+t*.13,1.08,.27],[-.32+t*.13,.98,.38],[-.3+t*.12,.8,.36],[-.36+t*.13,.68,.27]],.016,[yl,`#2f6fae`,G,`#2f7a4c`,yl,`#2f6fae`][t],16).of(`metal`);e.of()},alive:function({part:e,every:t}){let n=Array.from({length:12},(t,n)=>T2(e([-.36+n%6*.13,1.13+Math.floor(n/6)*.42,.262],e=>e.box(.045,.03,.012,0,0,0,n%5?`#6fe08a`:`#ffc14d`),w2())));t(e=>n.forEach((t,n)=>t.visible=Math.sin(e*(3.1+n%4*1.7)+n*2.3)>-.25))}}}}]},t4={home:function(e){e.box(12.6,.12,12.6,0,0,0,Sl);for(let[t,n]of[5.6,4.78,3.95].entries())e.at(2.1+(t%2?.1:-.06),.09,n,[4,-7,3][t],e=>e.of(`stone`).soft(1.3-t*.07,.09,.66,0,0,0,gl,.5).of());for(let t=0;t<46;t++){let[n,r]=[(e.random()-.5)*11.6,3.4+e.random()*2.4];Math.abs(n-2.1)>.95&&e.of(`leaf`).fronds(5,.2+e.random()*.14,.03,n,.1,r,t%3?`#6d9443`:`#8aae54`,1.3).of()}e.box(5.6,.35,7,-2.8,0,-1.6,gl).box(5.4,6,.16,-2.8,.35,-4.95,H).box(.16,6,6.7,-5.4,.35,-1.55,H);let[t,n]=[iv.z+iv.w/2,iv.z-iv.w/2];e.box(.16,6,n+4.9,-.12,.35,(n-4.9)/2,H).box(.16,6,rv-t,-.12,.35,(rv+t)/2,H);for(let[r,i]of[[.35,3.44],[3.44,6.35]]){e.box(.16,i-r-iv.h,iv.w,-.12,r+iv.h,iv.z,H).box(.49,.12,iv.w+.22,-.07,r+iv.h-.02,iv.z,U).box(.42,.03,iv.w,-.07,r,iv.z,W);for(let i of[t+.04,n-.04])e.box(.47,iv.h-.02,.1,-.065,r,i,U)}e.box(5.4,.12,4.47,-2.8,3.23,-2.665,pl).box(5.4,.12,.525,-2.8,3.23,1.54,pl).box(4.29,.12,1.705,-2.245,3.23,.4225,pl),e.box(5.4,.12,6.7,-2.8,6.25,-1.55,pl),e.roof(6.4,2.3,8.4,-2.8,6.35,-1.6,fl);let r=Math.atan2(2.3,4.2);for(let t=0;t<17;t++)e.of(`stone`).rod([-5.98+t*.385,8.6,-1.6],[-5.62+t*.385,8.62,-1.6],.15,`#a94726`,.165,14).of();for(let t of[2.56,-5.76])e.of(`paint`).box(6.4,.2,.06,-2.8,6.2,t,q).of(`metal`).rod([-6.02,6.3,t+Math.sign(t)*.09],[.42,6.3,t+Math.sign(t)*.09],.075,`#8d969b`).of();for(let t of[-6.01,.41])for(let n of[-1,1])e.of(`paint`).tilted(.06,.2,4.72,t,7.42,-1.6+n*2.1,n*r,q).of();e.of(`metal`).tube([[.3,6.25,-5.8],[.3,6.05,-5.5],[.02,5.9,-5.1],[.02,5.6,-5.08],[.02,.3,-5.08]],.05,`#8d969b`,40).of();for(let t of[.3,.62]){let[n,i]=[8.65-2.3*(1-t),-1.6+4.2*(1-t)];for(let t of[-.3,.3])e.of(`metal`).rod([-5.2,n+.02-t*.548,i+t],[-.45,n+.02-t*.548,i+t],.02,J).of();for(let t=0;t<3;t++){let a=-4.4+t*1.6;e.of(`metal`).tilted(1.47,.05,1.07,a,n+.08,i,r,`#b9c1c6`).of(`gloss`).tilted(1.4,.02,1,a,n+.108,i+.015,r,`#1c2d49`);for(let t=1;t<6;t++)e.tilted(.012,.004,1,a-.7+t*.2333,n+.121,i+.021,r,`#7d8ea3`);for(let t=1;t<4;t++)e.tilted(1.4,.004,.012,a,n+.121-(t-2)*.13,i+.021+(t-2)*.238,r,`#7d8ea3`);e.of()}}av(e,-5.48,1.3,-2,-1),av(e,-.04,4.5,-3,1),e.box(5.6,.35,7,2.7,0,-1.6,gl).box(5.4,2.9,.16,2.7,.35,-4.95,dl).box(.16,2.9,6.7,5.4,.35,-1.55,dl).box(5.7,.2,7.1,2.7,3.25,-1.6,`#d59a68`);for(let t=0;t<6;t++)e.box(5.4,.01,.04,2.7,3.45,-4.6+t*1.1,`#b87f50`);let i=(t,n)=>e.of(`paint`).turned([[.045,0],[.045,.05],[.026,.08],[.05,.22],[.05,.3],[.024,.44],[.026,.53],[.045,.56],[.045,.62]],t,3.47,n,H,10).of();for(let e=.3;e<=5.2;e+=.27)i(e,1.85);for(let e=-4.8;e<=1.7;e+=.27)i(5.4,e);for(let[t,n]of[[.05,1.85],[5.4,1.85],[5.4,-4.95]])e.of(`plaster`).box(.22,.86,.22,t,3.45,n,H).box(.3,.06,.3,t,4.31,n,H).globe(.11,t,4.46,n,H).of();e.box(5.3,.08,.16,2.72,4.09,1.85,U).box(.16,.08,6.7,5.4,4.09,-1.55,U),Tl(e,4.8,3.45,1.1,.9,bl),Tl(e,.6,3.45,1.1,.75,G),Tl(e,4.8,3.45,-4.4,1.2);for(let t of[.7,4])e.rod([t,3.45,-4.2],[t,5.15,-4.2],.045,U).box(.06,.05,.5,t,5.06,-4.2,U);e.of(`fabric`).tube([[.7,5.1,-4.2],[1.8,5,-4.2],[2.9,5,-4.2],[4,5.1,-4.2]],.01,q),[[1.2,.56,.84,`#b5372a`,2],[1.92,.62,.62,q,3],[2.66,.52,.92,_l,2],[3.38,.62,.68,G,3]].forEach(([t,n,r,i,a])=>{e.hanging(n,r,t,5.03,-4.18,i,a,.035);for(let r of[-1,1])e.of(`wood`).box(.025,.1,.05,t+r*n*.36,4.98,-4.18,`#d8b483`).of(`fabric`)}),e.of();for(let t of[-3.6,-.6])av(e,5.46,1.25,t,1)},school:function(e){e.box(21.8,.12,21.8,0,0,0,`#93a35e`),e.box(10.2,.03,13.6,-1.2,.115,3.3,sy).box(16,.028,2.2,-2.7,.115,-3.3,sy).box(2.2,.05,13.2,5.4,.115,4.2,cy);for(let t of[2.05,2.35,2.65,2.95])Cy(e,-1.2,5.1,t,1.5);for(let t=0;t<5;t++)e.of(`paint`).box(.05,.012,1.5,-4.15+t*.3,.151,5.1,ny);for(let t=0;t<10;t++)for(let n of[4.22,6.58])e.of(`plaster`).cylinder(.07,.085,.32,n,.12,-1.6+t*1.24,ny,10).of(`paint`).cylinder(.075,.075,.06,n,.3,-1.6+t*1.24,K,10);for(let t=0;t<7;t++)e.box(.08,.01,.7,5.4,.166,-1.2+t*1.7,ny);e.of();for(let t=0;t<90;t++){let[n,r]=[(e.random()-.5)*21,(e.random()-.5)*21];n>-6.4&&n<10.4&&r>-4.4||r<-4.4||n<-4.6&&r<4||e.of(`leaf`).fronds(4,.2+e.random()*.12,.03,n,.12,r,t%3?`#6d9443`:`#8aae54`,1.3).of()}wy(e),a2(e)},university:e=>{e.box(12,.8,9,0,0,0,.7).box(11,6,6,0,.8,-1).roof(12,2.4,8.6,0,6.8,.2).box(12,.5,8.6,0,6.5,.2,.7);for(let t=0;t<6;t++)e.cylinder(.35,.4,5.7,-5+t*2,.8,3.6,.9,14);e.windows(5,2,10,2.02,1.8)},offices:e=>e.box(6,15,6,-2.6,0,-1.5).box(5,9.5,5.5,3.4,0,.4,.72).box(1,2.4,1,-3.6,15,-2,.6).windows(3,6,5,1.52,1.2,-2.6,2.3).windows(3,4,4.2,3.17,1.2,3.4,2.1),lab:e=>e.box(11,3.6,8).dome(3.4,-2.2,3.6,0,.88).cylinder(.7,.9,6.5,4,0,-2,.66).cylinder(.7,.9,5,4,0,.4,.66).windows(4,1,9.5,4.02,1.3),"coffee-shop":e=>e.box(6,2.8,4,0,0,-1).roof(7.4,1.5,6,0,2.8,-.4,.56).box(5.6,1,.6,0,0,1.4,.6).cylinder(.1,.1,2.8,-3.2,0,2.2,.5,8).cylinder(.1,.1,2.8,3.2,0,2.2,.5,8).cylinder(.7,.7,.8,-4.6,0,4,.7,14).cylinder(.7,.7,.8,4.4,0,4.4,.7,14).window(4.4,1.2,0,1.2,1.02).cylinder(1.25,.9,.16,0,4.2,-.4,.8,24).cylinder(.95,.62,1.3,0,4.36,-.4,.9,24).box(.5,.14,.18,1.05,5.3,-.4,.9).box(.5,.14,.18,.95,4.75,-.4,.9).box(.14,.69,.18,1.32,4.75,-.4,.9),station:e=>e.box(12,.7,4,0,0,3,.7).box(11,3.8,4,0,0,-1.6).roof(12.6,1.8,7.6,0,4,.2,.58).cylinder(.14,.14,3.4,-5,.7,3.4,.5,8).cylinder(.14,.14,3.4,5,.7,3.4,.5,8).cylinder(.14,.14,3.4,0,.7,3.4,.5,8).windows(5,1,10,.42,1.3),"secret-lair":function(e){e.turned([[S1,.05],[S1,x1],[1.4000000000000001,1],[1.92,1],[2.02,.8899999999999999],[2.3,0],[S1,0]],0,0,0,f1,40),e.turned([[2.2,0],[2.2,.16],[3.1,.1],[3.2,0]],0,0,0,p1,28);for(let t=0;t<12;t++)e.at(0,0,0,t*30+15,e=>e.cylinder(.055,.055,.05,0,1,1.72,h1,6));for(let t=-3;t<=3;t++)e.at(0,0,0,t*9,e=>e.tilted(.17,.5,.03,0,.48,2.17,-.29,t%2?g1:_1));for(let t=0;t<24;t++)e.at(0,0,0,t*15+7.5,e=>e.box(.34,.025,.34,0,1,1.66,t%2?m1:g1));e.mesh(new R(1.99,.03,6,48).rotateX(Math.PI/2),0,.83,0,h1).mesh(new R(2.12,.035,6,48).rotateX(Math.PI/2),0,.42,0,h1),e.at(0,0,0,44,e=>{e.box(1,.3,.42,0,0,2.62,m1).box(1,.6,.4,0,0,2.24,m1);for(let[t,n]of[[.3,2.62],[.6,2.24]])for(let r=-3;r<=3;r++)e.box(.05,.016,.32,r*.14,t,n,h1);for(let t of[-1,1])e.tube([[t*.56,0,2.7],[t*.56,1,2.6],[t*.56,1.55,2.05],[t*.56,1.5,1.8],[t*.56,x1,1.76]],.035,_1,18)});for(let t of[80,135,225,280])e.at(0,0,0,t,e=>{e.cylinder(.1,.12,.08,0,1,1.86,g1,12).mesh(new sn(.075,12,8),0,1.14,1.86,1,!0);for(let t of[0,90])e.at(0,1.08,1.86,t,e=>e.mesh(new R(.11,.012,5,16,Math.PI),0,0,0,h1))});e.cylinder(.2,.26,.2,2.35,.05,-1.55,p1,16).cylinder(.1,.1,1.75,2.35,.2,-1.55,m1,16).cylinder(.14,.14,.1,2.35,1.5,-1.55,h1,16);for(let[t,n,r,i]of[[-3,0,.35,78],[-2.88,0,1,66],[-2.55,0,1.6,48],[-2.96,.25,.68,72],[-2.72,.25,1.3,56],[-2.86,.49,.98,64]])e.at(t,n,r,i,e=>e.pillow(.72,.29,.42,0,.14,0,y1,0,.6));e.at(3.05,0,-.45,24,e=>{e.box(.74,.56,.56,0,.06,0,b1);for(let t of[-.3,.3])e.box(.07,.6,.6,t,.04,0,m1);e.tube([[.1,.66,.1],[.3,.7,0],[.12,.72,-.16],[-.12,.7,-.02],[.1,.72,.12]],.03,g1,24)}),e.at(-1.75,0,2.55,24,e=>e.box(.07,1,.05,-.38,0,0,b1).box(.07,1,.05,.38,0,0,b1).box(1.24,.5,.05,0,.6,.03,b1)),e.box(.9,.34,.3,0,x1,-1.72,m1).rod([-.6,1.21,-1.66],[.6,1.21,-1.66],.09,h1),e.at(2.55,0,1.25,-14,e=>{e.cylinder(.34,.4,.14,0,.08,0,p1,16).box(.2,1.3,.16,0,.14,0,m1).tilted(.86,1.06,.2,0,1.72,.05,-.24,m1).tilted(.74,.94,.04,0,1.735,.16,-.24,g1),e.tilted(.96,.05,.42,0,2.27,0,-.24,h1),e.tube([[0,.6,-.08],[-.3,.25,-.25],[-.62,.14,-.62]],.045,g1,14)}),e.cylinder(.24,.24,.8,-2.5,0,-1.5,m1,14).cylinder(.4,.4,.09,-2.5,.86,-1.5,m1,14).cylinder(.12,.4,.12,-2.5,.95,-1.5,m1,14);for(let[t,n,r]of[[-2.9,.9,.24],[-2.6,1.25,.15],[2.4,-1.9,.3],[2.85,-1.5,.17]])e.ball(r,t,r*.5,n,p1)},"clock-tower":function(e){for(let[t,n]of[[6,0],[5.4,.22],[4.8,.44]])e.box(t,.22,t,0,n,0,s0);e.box(3.7,3,3.7,0,.66,0,c0);for(let t=0;t<6;t++)e.box(3.96,.42,3.96,0,.7+t*.49,0,t%2?o0:s0);e.box(4.3,.24,4.3,0,3.64,0,s0).box(4,.18,4,0,3.88,0,o0),e.box(1.5,2.05,.2,0,.66,2,c0).box(1.16,1.8,.16,0,.66,2.1,u0).box(.04,1.8,.04,0,.66,2.19,f0).ball(.05,.14,1.5,2.22,d0).ball(.05,-.14,1.5,2.22,d0),e.box(1.8,.2,.42,0,2.7,2.06,s0);for(let t of[-1.25,1.25])e.rod([t,2.15,1.98],[t,2.25,2.3],.03,f0).box(.2,.3,.2,t,1.92,2.3,f0).window(.14,.2,t,1.97,2.41);e.box(2.9,7,2.9,0,4,0,o0);for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])for(let r=0;r<14;r++)e.box(r%2?.62:.44,.44,r%2?.44:.62,t*(r%2?1.2:1.29),4.06+r*.49,n*(r%2?1.29:1.2),s0);e.box(3.2,.2,3.2,0,7.3,0,s0);for(let t of[0,90,180,270])e.at(0,0,0,t,e=>{g0(e,.72,1.45,4.85,1.46),g0(e,.72,1.45,8.2,1.46);for(let t of[-1.35,-.45,.45,1.35])e.box(.24,.34,.62,t,10.66,1.72,s0).box(.24,.3,.34,t,10.38,1.58,s0);for(let t=-1.95;t<=1.96;t+=.3)e.turned([[.05,0],[.09,.14],[.05,.3],[.05,.46]],t,11.28,2.12,o0,8);e.box(4.4,.12,.24,0,11.74,2.12,s0),e.box(.34,.76,.34,2.12,11.24,2.12,s0).ball(.17,2.12,12.12,2.12,s0),e.box(.42,3.9,.42,1.62,11.24,1.62,s0),e.box(.5,2.5,.5,1.3,16,1.3,o0).box(.62,.16,.62,1.3,17.7,1.3,s0);let t=Array.from({length:19},(e,t)=>[Math.cos(t*Math.PI/18)*1.04,17.34+Math.sin(t*Math.PI/18)*.92]);e.board([[1.1,17.34],[1.1,18.4],[-1.1,18.4],[-1.1,17.34],...[...t].reverse()],.4,1.3,o0),e.box(.3,.42,.52,0,18.05,1.32,s0),e.box(2.2,.1,.12,0,16.55,1.3,f0);for(let t=-.9;t<=.91;t+=.3)e.box(.05,.55,.05,t,16,1.3,f0);e.turned([[.16,0],[.2,.2],[.08,.4],[.14,.56],[0,.95]],1.75,15.7,1.75,s0,10)});e.box(4.6,.26,4.6,0,11,0,s0),e.box(3.5,3.9,3.5,0,11.24,0,o0),e.box(3.9,.2,3.9,0,15.1,0,s0).box(4.3,.24,4.3,0,15.3,0,o0).box(4,.18,4,0,15.54,0,s0).box(3.2,.3,3.2,0,15.72,0,o0),e.box(3.3,.2,3.3,0,18.4,0,o0).box(3.7,.18,3.7,0,18.6,0,s0),e.at(0,0,0,45,e=>e.cylinder(2,2.75,.55,0,18.78,0,l0,4).cylinder(.14,2,2.9,0,19.33,0,l0,4)),e.turned([[.2,0],[.24,.12],[.1,.3],[.2,.5],[.06,.72]],0,22.1,0,d0,12).rod([0,22.7,0],[0,24,0],.04,d0),e.rod([-.55,23.4,0],[.55,23.4,0],.03,d0).rod([.5,23.4,0],[.8,23.4,0],.13,d0,.01,8).box(.34,.3,.03,-.6,23.25,0,d0).ball(.1,0,24,0,d0)},cinema:function(e){e.box(10.4,5.5,7.2,0,0,-2.4,d_).box(10.7,.3,7.4,0,5.4,-2.4,f_);for(let t=0;t<9;t++){let n=(t+.5)/9*Math.PI;e.at(0,5.6,-2.4,0,e=>e.mesh(new en(1.86,.14,7.3).rotateZ(n-Math.PI/2),Math.cos(n)*5.05,Math.sin(n)*1.75-.05,0,x_))}e.mesh(new f(1,1,7.1,28,1,!1,-Math.PI/2,Math.PI).rotateX(-Math.PI/2).scale(5.1,1.75,1),0,5.55,-2.4,d_);for(let t of[-1,1])for(let n=0;n<5;n++)e.box(.28,5.3,.42,t*5.28,0,-5.2+n*1.45,f_),n<4&&e.box(.1,1.5,.7,t*5.22,2.6,-4.48+n*1.45,p_);e.box(1.5,.7,1.1,-2.2,7.1,-4.4,f_).box(.06,2.1,1.2,5.25,0,-4.48,__),e.box(11.4,6.75,2,0,0,2.2,d_).box(9,.5,1.9,0,6.75,2.2,d_).box(6.2,.5,1.8,0,7.25,2.2,d_),e.box(11.5,.12,2.1,0,6.7,2.2,g_).box(9.1,.1,2,0,7.2,2.2,g_).box(6.3,.1,1.9,0,7.72,2.2,g_);for(let t of[-1,1]){e.box(4.4,2.9,.14,t*3.45,0,3.23,p_).box(4.44,.34,.2,t*3.45,0,3.25,m_);for(let n of[0,.24,.48])e.cylinder(.62-n*.3,.62-n*.3,6.75+n,t*(5.6-n*.2),0,2.7800000000000002,n===.24?g_:d_,20);e.box(4.55,2.62,.12,t*T_.middle,3.98,3.2600000000000002,m_).box(4.7,.1,.22,t*T_.middle,3.9,3.2800000000000002,g_).box(4.7,.1,.22,t*T_.middle,6.62,3.2800000000000002,g_);for(let n of[-1,1])e.box(.09,2.72,.2,t*T_.middle+n*2.32,3.94,3.2800000000000002,g_);for(let n of[-1,0,1]){let r=t*T_.middle+n*T_.step;e.tube([[r,6.66,3.3000000000000003],[r,6.98,3.6],[r,6.86,3.9800000000000004]],.022,__,10).mesh(new lt(.13,.17,14,1,!0).rotateX(.7),r,6.8,4,h_)}}for(let t of[-1,1])e.box(.16,2.72,.34,t*(t1.half+.08),.18,3.2600000000000002,g_);e.box(2.72,.2,.34,0,t1.high+.2,3.2600000000000002,g_),e.box(1.7,6.55,.9,0,3.6,3.22,m_).box(1.36,6.2,.1,0,3.8,3.64,__);for(let t of[-1,1])e.box(.12,6.9,.98,t*.88,3.6,3.22,g_).cylinder(.05,.05,1.1,t*.5,10.1,C_,g_,8);e.box(1.9,.14,1.04,0,10.12,3.22,g_).cylinder(.045,.07,1.8,0,10.2,C_,g_,8).ball(.13,0,12.05,C_,h_);for(let t of l1())for(let n=1;n<t.length;n++){let[r,i]=[t[n-1],t[n]];e.rod([r.x,r.y,r.z],[i.x,i.y,i.z],.075,h_,.075,7)}let{low:t,high:n,out:r,half:i}=w_;e.box(i*2,n-t,r-C_-.1,0,t,(C_+r)/2,d_);for(let a of[t-.02,n-.05])e.box(i*2+.16,.09,r-C_,0,a,(C_+r)/2+.02,h_);e.mesh(new f(.62,.62,1.05,20,1,!1,-Math.PI/2,Math.PI),n1[0],.7,3.25,h_),e.mesh(new f(.72,.72,.09,20,1,!1,-Math.PI/2,Math.PI),n1[0],1.24,3.25,g_),e.mesh(new f(.72,.68,.36,20,1,!1,-Math.PI/2,Math.PI),n1[0],2.42,3.25,h_);for(let t of[-60,0,60])e.at(n1[0],0,3.25,t,e=>e.box(.035,1.02,.035,0,1.24,.6,g_));e.box(.3,.05,.12,n1[0],1.27,3.92,__);for(let t of E_)e.box(e1.w+.2,e1.h+.2,.12,t,e1.y-e1.h/2-.1,3.3200000000000003,g_).box(e1.w+.04,e1.h+.04,.02,t,e1.y-e1.h/2-.02,3.3800000000000003,__);e.box(.92,1.3,.24,r1[0],.88,r1[2],g_).box(.8,1.16,.04,r1[0],.95,r1[2]+.12,m_),e.box(9.4,.09,2.6,0,0,4.4,v_).box(8.4,.09,2.1,0,.09,4.2,v_);for(let t of[-1,1]){for(let n of[5.75,7])e.cylinder(.14,.17,.05,t*1.25,0,n,g_,14).cylinder(.028,.028,.85,t*1.25,0,n,g_,8).ball(.06,t*1.25,.88,n,g_);e.tube([[t*1.25,.8,5.75],[t*1.25,.55,6.37],[t*1.25,.8,7]],.032,h_,14),e.cylinder(.34,.27,.5,t*5.35,0,4.15,h_,16).bush(.5,t*5.35,.9,4.15,`#4d8a45`,110)}},"basketball-court":e=>{e.box(13,.16,8,0,0,0,.66);let t=(t,n,r,i)=>e.box(t,.05,n,r,.16,i,.95);for(let e of[-3.6,3.6])t(12,.12,0,e);for(let e of[-6,0,6])t(.12,7.2,e,0);for(let t=0;t<24;t++)e.at(0,0,0,t*15,e=>e.box(.28,.05,.12,0,.16,1.05,.95));for(let n of[-1,1]){for(let e of[-1.1,1.1])t(2.4,.12,n*4.8,e);t(.12,2.3,n*3.6,0),e.cylinder(.14,.18,3.5,n*6.3,.16,0,.6,10).rod([n*6.3,3.4,0],[n*5.5,3.7,0],.09,.6).box(.1,1.2,1.9,n*5.45,3.1,0,.92);for(let t=0;t<12;t++)e.at(n*5.02,3.3,0,t*30,e=>e.box(.2,.06,.06,0,0,.36,.6))}e.ball(.26,1.7,.42,1.5,.8);for(let t=0;t<3;t++)e.box(9,.5+t*.5,.8,0,0,-4.7-t*.8,.76);for(let t of[-6,6])e.cylinder(.12,.16,8.5,t,0,-4.6,.55,8).window(1.6,.9,t,8.3,-4.5)},"banyan-park":e=>{e.cylinder(6.4,6.4,.2,0,0,0,.62,36).tube([[0,.15,0],[.1,2.2,.06],[-.08,4.6,0]],.95,.5,14);for(let t=0;t<7;t++){let n=t*Math.PI*2/7;e.tube([[0,1.4,0],[Math.cos(n)*1.1,.45,Math.sin(n)*1.1],[Math.cos(n)*2.1,.15,Math.sin(n)*2.1]],.22,.48,10)}for(let[t,n,r]of[[-3.1,5.6,1],[3.1,5.8,-.6],[.6,5.6,2.9],[-.8,5.8,-2.8]])e.tube([[0,3.6,0],[t*.55,4.8,r*.55],[t,n,r]],.34,.5,10),e.rod([t*.92,n-.3,r*.92],[t*.92,.2,r*.92],.13,.5,.18,7),e.rod([t*.62,n-.6,r*.62],[t*.62,1.4,r*.62],.055,.5,.035,6);for(let[t,n,r,i]of[[0,7.1,0,3.3],[-3.1,6,1,2.45],[3.1,6.2,-.6,2.55],[.6,6,2.9,2.15],[-.8,6.2,-2.8,2.25],[1.4,6.9,-1.5,2]])e.bush(i,t,n,r,.72,140,void 0,.76,1);e.box(2.4,.4,.7,3.6,.5,3.6,.85)},museum:e=>{e.box(12,.6,9,0,0,0,.7).box(10.5,5,7,0,.6,-.6).box(11.4,.6,8.2,0,5.6,-.2,.68).dome(2.6,0,6.2,-.6,.86);for(let t of[-4.4,-2.2,2.2,4.4])e.box(.7,5,.7,t,.6,3.4,.9);e.window(2.2,3,0,.7,2.94)},"signal-tower":e=>{e.box(4,2.4,4,0,0,0,.72).cylinder(.16,.9,19,0,2.4,0,.8,6);for(let t of[8,12,16])e.cylinder(1.6-t*.05,1.6-t*.05,.25,0,t,0,.6,12);e.window(.6,.6,0,21.4,0).window(1.6,1,0,.8,2.02)},harbour:function(e){hg(e),gg(e),_g(e),vg(e),yg(e),lg(e,eh[0],lh),lg(e,eh[1],_l),bg(e,[[-30,32],[-23,36.5],[-14,38.4],th[0]],yl),bg(e,[[21,-4],[31,2.6],[39,12],th[1]],_h);for(let[t,n,r]of[[-20.3,-8.6,1],[-19.4,-9.3,.8],[-20.4,-10,.9],[-1.6,-5.9,.8]])e.of(`wood`).cylinder(.32*r,.32*r,.86*r,t,.04,n,U,14).of(`metal`).cylinder(.335*r,.335*r,.05,t,.2,n,Z,14).cylinder(.335*r,.335*r,.05,t,.62*r,n,Z,14).of();for(let[t,n,r]of[[-19.2,.04,-3.4],[-19.8,.04,-2.6],[-19.4,.62,-3.1]])e.of(`wood`).box(.7,.56,.6,t,n,r,`#b98a54`).of();e.of(`fabric`).turned([[.14,0],[.42,.04],[.44,.12],[.36,.2],[.4,.28],[.18,.32]],-9.8,.1,-1.6,`#c9a869`,16).of(),El(e,-20.2,0,-6.4,1.5),El(e,-10.4,0,-5.2,1.4),El(e,-2.4,0,-11.4,1.5);let t=`#d7e04a`;Cp(e,Cm.x+.5,.09,12.4,80,_l,`#26384f`,!0),Cp(e,Cm.x-.3,.09,21.5,0,`#e08aa8`,`#5b4a7a`),Cp(e,Cm.x+.2,.09,22,-160,`#3b7dd8`,`#e8dcc6`),Cp(e,Cm.x+.9,.09,4,-40,`#e0a33a`,`#39424f`,!0),Cp(e,7.4,.06,-2.4,0,t,`#2f4858`),Cp(e,17,.06,-3,30,t,`#2f4858`,!0),Cp(e,-4.6,.3,-6.9,10,H,H),Cp(e,-17.4,.04,-2.2,60,`#7a5fb0`,`#39424f`)},lighthouse:e=>e.cylinder(5,6,1.4,0,-.8,0,.5,9).cylinder(1.2,2,11,0,.6,0,.92).cylinder(1.8,1.8,.3,0,11.6,0,.6).cylinder(.3,1.6,1.4,0,13.7,0,.55).box(3,2.2,2.6,2.6,.6,.6,.8).window(1.5,1.7,0,11.95,0).window(1.5,1.7,0,11.95,0,`side`),airport:function(e){mm(e),vf(e),Cf(e),wf(e),function(e,t,n){for(let r=0;r<12;r++)e.at(t,.06,n,r*30,e=>e.box(.42,.05,.22,0,0,1.05,r%2?md:q));e.cylinder(.18,.22,.18,t,.04,n,ed,10),e.cylinder(.038,.065,3.3,t,.22,n,q,10)}(e,bm[0],bm[2]),sm(e,-32.2,-6.5),sm(e,1.8,-6.5),sm(e,16.4,-6.2),e.at(33.4,.09,4.6,180,e=>nm(e)),e.at(-23.5,.07,-19.2,0,e=>im(e)),em(e,-14.6,-18.6,0,`#e6b238`,!0),em(e,-11.9,-18.6,0,`#e6b238`,!0),[`#c4d2dc`,`#3b6ea5`,`#b8433a`,`#f0ece2`,`#4b5a52`].forEach((t,n)=>n!==3&&em(e,8+n*2.2,-22.1,n%2?90:-90,t)),Ep(e),_5()&&ym(e)},"night-market":e=>{for(let[t,n]of[[-4.2,-3.6],[0,-3.6],[4.2,-3.6],[-4.2,2.6],[0,2.6],[4.2,2.6]])e.box(3,1.2,2,t,0,n,.7).box(3.4,.24,2.8,t,2.7,n,.56).cylinder(.07,.07,2.7,t-1.4,0,n+1.1,.5,6).cylinder(.07,.07,2.7,t+1.4,0,n+1.1,.5,6).window(2.4,.24,t,2.3,n+1.2)}},n4={university:{wall:`#f0e2c4`,roof:`#b5533a`},offices:{wall:`#a9c4d4`},lab:{wall:`#cfe3dc`},"coffee-shop":{wall:`#f2c572`,roof:`#2f7f7c`},station:{wall:`#e9d3b0`,roof:`#8f3f34`},"secret-lair":{wall:`#ffffff`},"clock-tower":{wall:`#ffffff`},cinema:{wall:`#ffffff`},"basketball-court":{wall:`#d98a54`},"banyan-park":{wall:`#9dc074`},museum:{wall:`#f1e3cc`},"signal-tower":{wall:`#e2685c`},harbour:{wall:`#ffffff`},lighthouse:{wall:`#f7ece0`},airport:{wall:`#ffffff`},"night-market":{wall:`#ec8a5c`}},r4={cinema:S_,"secret-lair":w1,harbour:yh,home:Cl,school:my,"clock-tower":p0,airport:Sd},i4=e=>e===`clock-tower`||e===`airport`||e===`cinema`,a4=e=>({home:sv,school:s2})[e]??[],o4=e=>({cinema:a1,school:l2,airport:vm,harbour:xg})[e]??[],s4=e=>({airport:[72,48],"secret-lair":[6,6],harbour:[48,30]})[e]??[c4(e),c4(e)],c4=e=>e===`school`?21.4:13;function l4(e,t){let n=new Tu(r4[e]);if(n.roofing=n4[e]?.roof??.62,(t4[e]??(e=>e.box(8,5,8)))(n),t){let e=n.height+.6;for(let t of[-6.4,-2.1,2.1,6.4])n.cylinder(.09,.09,e,t,0,5.6,.45,6);for(let t=2.4;t<e;t+=2.4)n.box(13.2,.12,.9,0,t,5.4,.55)}return n}var u4=3.2,d4=5.5,f4=6.9,p4=[2.05,.8,17.96],m4=[0,4.55,-10],h4=1.12,g4=.3,_4=.42,[v4,y4,b4,x4,S4,C4,w4,T4]=[`#22292f`,`#39434c`,`#46525c`,`#a9b4ba`,`#c79a45`,`#e9e4d4`,`#e3b23c`,`#c8402f`],[E4,e3]=[`#f2bd1d`,`#e0561d`],t3=Math.PI*2;function n3(e){let t=e*20;return t>14?Math.sqrt(Math.max(0,1-Math.min(1,(t-14)/6)**2.2)):t>-6?1:.12+.88*Math.max(0,1-Math.min(1,(-6-t)/14)**1.9)**.75}var r3=e=>u4*n3(e/20);function i3(e,t){let[n,r]=[80,48],i=[...Array.from({length:n-11},(e,t)=>-20+40*t/n),...Array.from({length:16},(e,t)=>14+6*Math.sin((t+1)/16*(Math.PI/2)))],a=new cn(i.map(e=>new u(Math.max(.004,r3(e)),e)),r).rotateX(Math.PI/2).toNonIndexed(),o=a.attributes.position,s=new Float32Array(o.count*3),[c,l,d,f]=[new z(e),new z(t),new z(C4),new z],p=(e,t)=>(Math.sin(e*12.9898+t*78.233)*43758.5453%1+1)%1;for(let e=0;e<o.count;e+=3){let[t,n,i]=[0,1,2].map(t=>(o.getComponent(e,t)+o.getComponent(e+1,t)+o.getComponent(e+2,t))/3),a=Math.round(Math.atan2(n,t)/t3*r-.5),u=Math.floor((i+20)/2.5),m=Math.asin(Math.max(-1,Math.min(1,n/Math.hypot(t,n))))/(t3/r),h=.94+.12*p(u,Math.floor((a+u%2*3)/6));m>-2?f.copy(c).multiplyScalar(h*(m<2?.93:1)*(.985+.03*p(a,3))):m>-3?f.copy(d).multiplyScalar(.94+.06*p(u,a)):f.copy(l).multiplyScalar(h*(.92+.16*p(Math.floor(i*1.4),a)));for(let t=0;t<3;t++)f.toArray(s,(e+t)*3)}return a.setAttribute(`color`,new hn(s,3)),a}var a3=(e,t,n,r,i=0)=>{let a=Math.atan2(r3(t-.05)-r3(t+.05),.1);return e.rotateX(a).translate(0,r3(t)+i,0).rotateZ(-n*r)},o3=(e,t,n=_u?24:44,r=6)=>new R(e,t,r,n),s3=(e,t,n=18,r=6)=>o3(e,t,n,r).rotateX(Math.PI/2),c3=(e,t,n=18,r=e)=>new f(e,r,t,n),l3=(e,t,n)=>new en(e,t,n);function u3(e,t,n,r,i,a){if(e.of(`metal`),e.mesh(a3(s3(i,i*.2,a>9?30:20,7),t,n,r,.03),0,0,t,S4),e.mesh(a3(s3(i*1.32,i*.07,a>9?30:20,5),t,n,r,.01),0,0,t,v4),!_u)for(let o=0;o<a;o++){let s=(o+.5)/a*t3;e.mesh(a3(c3(i*.075,i*.12,6).translate(Math.cos(s)*i*1.03,i*.2,Math.sin(s)*i*1.03),t,n,r,.03),0,0,t,`#8d6a2b`)}e.of(`paint`).mesh(a3(c3(i*.9,.06,20),t,n,r,.02),0,0,t,1,!0)}var d3=(e,t,n,r,i=.16)=>new ue(new I([[0,-t/2],[0,t/2],[e,n/2-r],[e,-n/2-r]].map(([e,t])=>new u(e,t))),{depth:i*.4,bevelEnabled:!0,bevelSize:.1,bevelThickness:i*.3,bevelSegments:2}).rotateX(Math.PI/2).translate(0,i*.2,0);function f3(e,t=`#5d6b77`,n=`#8d3227`){e.of(`paint`).mesh(i3(t,n),0,0,0,t);for(let t=-15;t<=15;t+=_u?5:2.5)e.mesh(o3(r3(t)+.002,.018,_u?26:48,4),0,0,t,y4);e.mesh(o3(r3(17.05),.055),0,0,17.05,v4).of(`metal`).mesh(o3(r3(17.3)+.01,.035),0,0,17.3,S4).of(`paint`);for(let t of[-1,1]){for(let n of[1.5,1.95])e.mesh(a3(s3(.36,.03,18,4).scale(.8,1,1.35),18.35,t,n,.005),0,0,18.35,v4);let[r,i,a]=[t*p4[0],p4[1],p4[2]];e.mesh(c3(.44,.8,20,.5).rotateX(Math.PI/2),r,i,a-.4,v4).rod([r*.86,i*.8,a-1.2],[r,i,a-.6],.22,y4,.3,10),e.of(`metal`).mesh(o3(.44,.06,22),r,i,a,S4);for(let t of[0,Math.PI/2])e.mesh(l3(.88,.035,.035).rotateZ(t),r,i,a+.09,S4);e.of(`paint`).mesh(c3(.38,.06,20).rotateX(Math.PI/2),r,i,a,1,!0),e.mesh(a3(l3(.95,.03,1.15),13.2,t,1.98,0),0,0,13.2,v4).of(`metal`).mesh(a3(l3(.13,.12,.95),13.2,t,1.98,.05),0,0,13.2,x4).mesh(a3(new R(.36,.08,6,14,Math.PI).rotateX(-Math.PI/2),12.95,t,1.98,.07),0,0,12.95,x4).of(`paint`);for(let n of[15.7,-13])for(let r=0;r<5;r++)e.mesh(a3(l3(.07,.02,r%2?.24:.4),n,t,1.52+r*.13,.005),0,0,n,C4);u3(e,15.35,t,1.1,.82,12),e.of(`metal`);for(let n of[0,Math.PI/2])e.mesh(a3(l3(1.6,.07,.07).rotateY(n),15.35,t,1.1,.07),0,0,15.35,S4);e.of(`paint`);for(let n=0;n<9;n++)u3(e,-7.6+n*1.9,t,1.18,.42,8);for(let n of[-3.4,1.2,5.8])e.mesh(a3(l3(.62,.05,4.2),n,t,1.52,.012),0,0,n,y4);e.mesh(new en(.1,.62,15).translate(0,3.4200000000000004,0).rotateZ(-t*2.36),0,0,0,n);for(let n=-12;n<=11;n+=3.8)e.mesh(a3(l3(.2,.09,.62),n,t,2.02,.03),0,0,n,`#bcc3c4`);if(!_u)for(let n=0;n<6;n++)e.of(`metal`).mesh(a3(l3(.05,.05,.55).translate(0,.08,0),-8.6,t,.34+n*.16,.03),0,0,-8.6,x4);e.of(`paint`);for(let n=-13.4;n<=13.6;n+=_u?1.8:.9)e.mesh(a3(l3(.5,.04,.2),n,t,.46,.012),0,0,n,v4)}let r=3.29;e.box(1.42,.12,25.4,0,3.1700000000000004,.4,y4);for(let t=-12;t<=13;t+=_u?1.2:.6)(t<.6||t>10.4)&&e.box(1.3,.025,.1,0,r,t,`#56626b`);for(let t of[-1,1])e.box(.05,.035,25.2,t*.68,r,.4,w4);for(let t of[12.4,-1.6,-14]){let n=t<-13?r3(t)-.05:r;e.cylinder(.56,.62,.2,0,n,t,b4,20).mesh(s3(.56,.035,20),0,n+.2,t,v4).of(`metal`).mesh(s3(.26,.032,14,5),0,n+.34,t,S4).cylinder(.04,.04,.16,0,n+.2,t,x4,6),_u||e.rod([-.26,n+.34,t],[.26,n+.34,t],.024,S4,.024,5).rod([0,n+.34,t-.26],[0,n+.34,t+.26],.024,S4,.024,5),e.of(`paint`)}e.of(`metal`);for(let[t,n]of[[-6.2,-.2],[10.9,14.3]])for(let i of[-1,1]){let a=Math.round((n-t)/1.2);for(let o=0;o<=a;o++){let s=t+(n-t)*o/a;e.rod([i*.66,Math.min(r,r3(s)),s],[i*.72,4.3100000000000005,s],.026,x4,.022,5)}for(let a of[.55,1.02])e.rod([i*.71,r+a,t],[i*.71,r+a,n],.018,x4,.018,4)}for(let t of[14.9,9.9,-6.9,-13])for(let n of[-1,1])e.mesh(a3(c3(.09,.3,8),t,n,.3,.13),0,0,t,x4).mesh(a3(l3(.12,.08,.5),t,n,.3,.28),0,0,t,x4);e.of(`paint`).mesh(a3(c3(.52,.16,20,.6),-15.6,1,0,.04),0,0,-15.6,e3).mesh(a3(s3(.56,.05,20),-15.6,1,0,.06),0,0,-15.6,C4);for(let t of[-11.9,-10.5,-9])for(let n of[-1,1])e.box(.2,.36,.3,n*.7,r3(t)-.12,t,v4);let i=(e,t)=>{let n=new I;return n.absellipse(0,0,e,t,0,t3),n},a=_u?18:32,o=(e,t,n)=>new ue(i(e,t),{depth:n,bevelEnabled:!1,curveSegments:a}).rotateX(-Math.PI/2);e.mesh(new ue(i(1.05,4.6),{depth:4,bevelEnabled:!0,bevelSize:.22,bevelThickness:.25,bevelSegments:3,curveSegments:a}).rotateX(-Math.PI/2),0,2.6500000000000004,d4,t);let s=(e,t)=>new ue(i(1.05,4.6),{depth:e,bevelEnabled:!0,bevelSize:.22+t,bevelThickness:.001,bevelSegments:1,curveSegments:a}).rotateX(-Math.PI/2);e.mesh(o(1.62,5.35,.12),0,3.08,d4,y4).mesh(o(1.44,5.08,.12),0,u4,d4,t),e.mesh(s(.24,.025),0,6.28,d4,w4).mesh(s(.05,.014),0,5.04,d4,y4),e.mesh(o(.86,1.5,.05),0,6.880000000000001,7.5,v4).mesh(o3(1,.09,30).scale(.88,1.52,1).rotateX(Math.PI/2),0,6.98,7.5,t),e.mesh(new f(.92,.98,.52,16,1,!0,-1.1,2.2).scale(.86,1,1.5),0,7.24,7.55,`#9fd6e2`).of(`metal`);for(let t of[-1.1,-.37,.37,1.1])e.rod([Math.sin(t)*.84,6.98,7.55+Math.cos(t)*1.47],[Math.sin(t)*.79,7.5200000000000005,7.55+Math.cos(t)*1.38],.028,x4,.028,5);for(let t of[-1,1]){for(let n=0;n<4;n++)e.rod([t*.62,f4,5.3-n*1.05],[t*.62,7.62,5.3-n*1.05],.024,x4,.024,5);e.rod([t*.62,7.62,5.3],[t*.62,7.62,2.15],.022,x4,.022,5).rod([t*.62,7.28,5.3],[t*.62,7.28,2.15],.016,x4,.016,4)}e.of(`paint`).mesh(c3(.2,.34,14,.24).rotateX(Math.PI/2),0,7.5200000000000005,9.120000000000001,v4).mesh(c3(.17,.04,14).rotateX(Math.PI/2),0,7.5200000000000005,9.3,1,!0).rod([0,f4,9.05],[0,7.4,9.1],.05,v4,.05,6);let c=e=>1.27*Math.sqrt(Math.max(0,1-(e/4.82)**2));for(let n of[-1,1]){for(let t of[-1.2,.1,1.4,2.7]){let r=Math.atan2(c(t-.1)-c(t+.1),.2),i=(i,a,o,s=!1)=>e.mesh(i.rotateY(-n*r),n*(c(t)+a),5.720000000000001,d4+t,o,s);i(l3(.08,.66,.94),0,v4),i(l3(.08,.46,.74),.03,1,!0)}e.box(.2,.22,.36,n*(c(3.6)+.08),5.75,9.1,n>0?`#e8352a`:`#2bd17a`).box(.3,.05,.44,n*(c(3.6)+.08),5.970000000000001,9.1,v4),e.box(.06,1.7,.92,n*(c(-2.6)+.015),3.56,2.9,y4).box(.06,1.52,.74,n*(c(-2.6)+.045),3.6500000000000004,2.9,t),e.of(`metal`).mesh(o3(.19,.03,14,5).rotateY(Math.PI/2),n*(c(-2.6)+.17),4.42,2.9,S4);for(let t=0;t<8;t++)e.box(.09,.045,.46,n*(c(-3.65)+.07),3.6+t*.4,1.85,x4);e.of(`paint`).mesh(c3(.52,.1,20).rotateZ(Math.PI/2),n*c(2.9),4.800000000000001,8.4,y4);let[r,i,a]=[2.05,1.5,.85];e.mesh(n>0?d3(r,i,a,.4):d3(r,i,a,-.4).rotateY(Math.PI),n*(c(2.9)-.05),4.800000000000001,8.4,b4),e.box(.1,.24,.95,n*(c(2.9)+r-.02),4.68,8,w4)}e.of(`metal`);let l=(t,n,r,i,a=x4)=>e.cylinder(r*1.7,r*1.9,.5,t,6.8500000000000005,n,y4,10).cylinder(r,r*1.2,i,t,f4,n,a,10);if(l(.36,5.6,.11,3.5).of(`paint`).box(.3,.42,.42,.36,10.3,5.64,v4).box(.18,.2,.03,.36,10.440000000000001,5.86,`#7fc8dc`).of(`metal`),l(-.34,5.15,.085,2.9).of(`paint`).mesh(new nn(.15,.26,4,10),-.34,9.9,5.15,v4).mesh(c3(.09,.05,10).rotateX(Math.PI/2),-.34,9.940000000000001,5.3,`#7fc8dc`).of(`metal`),l(.3,4,.09,2.1).of(`paint`).box(1.7,.2,.14,.3,9.100000000000001,4.08,C4).box(1.5,.1,.03,.3,9.15,4.16,y4).box(.24,.2,.3,.3,8.95,4,v4),l(-.3,3.3,.17,1.9,b4).cylinder(.27,.27,.5,-.3,8.75,3.3,v4,14).mesh(new sn(.29,14,6,0,t3,0,Math.PI/2),-.3,9.23,3.3,w4),!_u)for(let t=0;t<4;t++)e.mesh(s3(.275,.018,14,4),-.3,8.84+t*.11,3.3,x4);e.cylinder(.025,.035,3.8,0,f4,4,v4,6).cylinder(.02,.03,2.7,.2,f4,2.5,v4,6).cylinder(.12,.14,.3,.1,f4,3,x4,10).globe(.24,.1,7.36,3,C4),e.of(`paint`);for(let t=0;t<4;t++){let n=t*Math.PI/2;e.mesh(d3(3.3,2.3,1.15,.5,.24).translate(.8,0,-17.7).rotateZ(n),0,0,0,b4),e.mesh(l3(2.7,.27,.05).translate(2.5,0,-18.5).rotateZ(n),0,0,0,v4),e.mesh(l3(.12,.34,1.3).translate(4.2,0,-18.2).rotateZ(n),0,0,0,t%2?T4:w4),e.mesh(l3(.16,2.9,.7).translate(0,1.7,-19.85).rotateZ(n+Math.PI/4),0,0,0,v4)}let d=[[3.02,-.95],[3.14,-.3],[3.34,.35],[3.36,.7],[3.22,.9],[3.04,.75],[2.98,.2],[3.02,-.95]].map(([e,t])=>new u(e,t));e.mesh(new cn(d,_u?30:52).rotateX(Math.PI/2),0,0,-20.3,y4).of(`metal`).mesh(o3(3.23,.07,52),0,0,-19.4,S4).mesh(o3(3.03,.05,52),0,0,-21.24,x4),e.mesh(o3(r3(-19)+.02,.06,26),0,0,-19,S4).of()}function p3(e){e.of(`metal`).mesh(new cn([[.5,.9],[.52,.35],[.46,-.3],[.28,-.9],[.05,-1.2],[.001,-1.22]].map(([e,t])=>new u(e,t)).reverse(),18).rotateX(Math.PI/2),0,0,.1,S4);for(let t=0;t<7;t++){let n=new b(1,1,6,9),r=n.attributes.position;for(let e=0;e<r.count;e++){let[t,n]=[r.getX(e),r.getY(e)+.5],[i,a,o]=[.36+n*2.52,.55+.95*Math.sin(Math.min(1,n*1.12)*Math.PI*.86),.95-.55*n],s=t*a,c=.5*n*n,l=(s*Math.cos(o)+c)/Math.max(.7,i);r.setXYZ(e,Math.sin(l)*i,Math.cos(l)*i,s*Math.sin(o)-.1*n)}n.computeVertexNormals();let i=n.clone();i.index.array.reverse(),i.computeVertexNormals(),e.mesh(n.rotateZ(t/7*t3),0,0,0,S4).mesh(i.rotateZ(t/7*t3),0,0,-.03,`#a87f35`)}e.of()}function m3(e){e.of(`paint`).mesh(new sn(1,28,18).scale(.98,.8,1.9),0,0,-.5,E4).mesh(new sn(1,28,8,0,t3,Math.PI*.62,Math.PI*.38).scale(1,.83,1.93),0,0,-.5,e3);for(let t of[-1.55,-.6]){let n=Math.sqrt(1-((t+.5)/1.9)**2);e.mesh(o3(1,.02,30,4).scale(.985*n,.805*n,1),0,0,t,`#a87c10`)}e.box(.62,.12,.55,0,-.18,.95,v4).box(.56,.72,.12,0,-.1,.68,v4).box(.56,.3,.16,0,-.12,1.62,y4).box(.4,.03,.12,0,.18,1.6,1).cylinder(.17,.2,.5,0,-.09,1,e3,10).ball(.14,0,.55,1.03,`#8a5a3c`).mesh(new sn(.15,12,6,0,t3,0,Math.PI/2),0,.57,1.02,C4).rod([-.18,.28,1.04],[-.16,.12,1.5],.045,e3,.04,6).rod([.18,.28,1.04],[.16,.12,1.5],.045,e3,.04,6),e.mesh(o3(.845,.036,30),0,.28,1.15,v4).mesh(o3(.845,.03,30).rotateY(Math.PI/2),0,.28,1.15,v4).mesh(c3(.24,.06,16),0,1.12,1.1,v4).of(`metal`).mesh(s3(.13,.02,12,4),0,1.2,1.1,S4).of(`paint`);for(let t of[-1,1]){e.mesh(new nn(.22,2.3,5,12).rotateX(Math.PI/2),t,-.35,-.6,e3);for(let n of[-1.4,-.6,.2])e.mesh(o3(.232,.025,14,4),t,-.35,n,v4);e.rod([t*.62,-1,-2.1],[t*.62,-1,1.3],.07,v4,.07,8).rod([t*.62,-1,1.3],[t*.62,-.84,1.62],.07,v4,.05,8);for(let n of[-1.6,-.4,.8])e.rod([t*.62,-1,n],[t*.7,-.5,n],.045,v4,.05,6);for(let[n,r]of[[.3,-.5],[.66,-.46]])e.mesh(c3(.14,.18,12,.17).rotateX(Math.PI/2),t*n,r,1.84,v4).mesh(c3(.115,.03,12).rotateX(Math.PI/2),t*n,r,1.94,1,!0);e.mesh(new f(.36,.33,.34,18,1,!0).rotateX(Math.PI/2),t*1.32,.22,-1.2,v4).mesh(o3(.36,.035,18,5),t*1.32,.22,-1.03,E4).rod([t*.9,.16,-1.2],[t*1.3,.22,-1.2],.07,v4,.07,6);for(let n=0;n<3;n++)e.of(`metal`).mesh(l3(.09,.6,.03).rotateY(.5).rotateZ(n*Math.PI/3),t*1.32,.22,-1.2,S4);e.of(`paint`).box(.62,.05,.55,t*.62,.1,-2.05,E4).box(.05,.42,.5,t*.92,-.06,-2.05,e3).box(.06,.16,.16,t*.93,.14,-.1,t>0?`#e8352a`:`#2bd17a`),e.mesh(c3(.2,.05,14).rotateZ(Math.PI/2),t*.94,.12,-.62,v4).mesh(c3(.15,.06,14).rotateZ(Math.PI/2),t*.95,.12,-.62,1,!0),e.rod([t*.45,-.62,1.4],[t*.6,-.92,2],.055,e3,.05,7).ball(.075,t*.6,-.92,2,v4).rod([t*.6,-.92,2],[t*.36,-.78,2.6],.045,x4,.04,7);for(let n of[-1,1])e.rod([t*.36,-.78,2.6],[t*.32+n*.09,-.76,2.76],.025,v4,.02,5).rod([t*.32+n*.09,-.76,2.76],[t*.3+n*.03,-.75,2.9],.02,v4,.012,5)}e.box(1.75,.06,.09,0,-.38,1.76,v4).box(.05,.95,.7,0,.05,-2,E4).box(.06,.95,.12,0,.05,-2.36,e3).box(.9,.24,.42,0,-1.02,1.05,y4),e.mesh(new f(.44,.4,.34,20,1,!0).rotateX(Math.PI/2),0,0,-2.6,v4).mesh(o3(.44,.03,20,5),0,0,-2.44,E4).rod([0,0,-2.2],[0,0,-2.62],.12,v4,.07,8);for(let t=0;t<2;t++)e.of(`metal`).mesh(l3(.11,.74,.03).rotateY(.5).rotateZ(t*Math.PI/2),0,0,-2.6,S4);e.of(`metal`).rod([.3,.7,-.6],[.3,1.35,-.8],.018,x4,.012,4).of()}var h3=e=>{e.at(0,_4,0,0,e=>e.scaled(g4,e=>{f3(e),e.at(0,0,-20.4,0,p3),e.at(...m4,0,e=>e.scaled(h4,e=>m3(e)))}))},g3=[-1,1].map(e=>({text:`ABYSS`,at:[e*3.25*g4,.525,10.9*g4],size:[5.4*g4,1.15*g4],colour:`#eef3f4`,turn:e*90})),_3=.33,v3=.42*_3,[y3,b3,x3]=[-44,30,4.6],S3=7,C3=`#8d969d`,w3=`#a4adb3`,T3=`#6d767d`,Q=`#343b42`,E3=`#20252a`,e6=`#6b757c`,t6=`#c3c9ce`,n6=`#7c241c`,r6=`#b8382e`,i6=`#db5d24`,a6=`#e9edef`,o6=`#e3bd3c`,s6=`#56664b`,c6=`#767d7f`,{clamp:l6,lerp:u6}=B,d6=e=>e<.22?.82+.18*Math.sin(e/.22*(Math.PI/2)):e<.69?1:Math.max(1-((e-.69)/.31)**1.7,0)**.62,f6=e=>2.6+1.6*l6(e,0,1)**3.2,p6=e=>-2*(1-e**5)*(.72+.28*Math.min(e/.15,1)),m6=e=>l6((e-y3)/(b3-y3),0,1),$=e=>f6(m6(e));function h6(e,t){let[n,r]=[f6(e),p6(e)],i=l6((n-t)/Math.max(.01,n-r),0,1)**1.25;return[Math.max(.03,x3*d6(e)*Math.sqrt(1-i*i)*(1+.14*e**2.5*(1-i))),t,u6(y3,b3,e)-3.2*e**7*i**1.2]}function g6(e){let t=[0,.04,.1,.18,.3,.45,.6,.69,.75,.8,.85,.89,.925,.955,.978,.992,1],n=(e,n,r)=>t.map(t=>{let i=[0,.3,.62,1].map(i=>{let[a,o,s]=h6(t,u6(Math.max(e,p6(t)+.02),n(t),i));return[a+r,o,s]}),a=i.map(([e,t,n])=>[-e,t,n]).reverse(),o=([e,t,n])=>[e-Math.sign(e)*.012,t,n];return[...i,o(i[3]),o(a[0]),...a,o(a[3]),o(i[0])]}).reverse();e.loft(n(.12,f6,0),C3).loft(n(-1.9,()=>.16,.02),n6),e.loft(t.map(e=>{let[t,n,r]=h6(e,f6(e));return[[t*.985,n+.03,r],[-t*.985,n+.03,r],[-t*.98,n-.05,r],[t*.98,n-.05,r]]}).reverse(),e6)}function _6(e){let t=(t,n)=>{if(e.rod(t,[t[0],t[1]+1,t[2]],.05,t6,.05,4),n)for(let r of[.5,1])e.rod([t[0],t[1]+r,t[2]],[n[0],n[1]+r,n[2]],.04,t6,.04,3)};for(let e of[-1,1]){let n=Array.from({length:27},(t,n)=>{let[r,,i]=h6(u6(.006,.985,n/26),99);return[e*r*.97,$(i),i]});n.forEach((e,r)=>t(e,n[r+1]))}let n=[-3.6,-1.8,0,1.8,3.6].map(e=>[e,$(y3),y3+.35]);n.forEach((e,r)=>t(e,n[r+1]))}function v6(e,t,n,r){let[i,a]=[h6(m6(t-.5),n),h6(m6(t+.5),n)],o=B.radToDeg(Math.atan2(i[0]-a[0],a[2]-i[2]));for(let t of[-1,1])e.at(t*(i[0]+a[0])/2,n,(i[2]+a[2])/2,t>0?-o:180+o,e=>r(e,t))}var y6=(e,[t,n,r],i,a,o=0)=>e.at(t,n,r,a,e=>{for(let t of[-.3,.3])e.rod([t,0,.12+o],[t,i,.12],.045,t6,.045,4);let t=Math.round(i/(_u?.8:.4));for(let n=1;n<t;n++)e.box(.6,.05,.09,0,i*n/t,.12+o*(1-n/t),t6)}),b6=(e,t,n,r,i)=>e.at(t,n,r,i,e=>{if(e.box(1.02,1.9,.07,0,.1,.02,T3).box(.82,1.7,.09,0,.2,.04,w3).mesh(new R(.17,.03,5,12),0,1.05,.13,Q),!_u)for(let[t,n]of[[-.44,.45],[-.44,1.55],[.44,.45],[.44,1.55]])e.box(.16,.06,.06,t,n,.08,Q)});function x6(e,t,n=1.3){t.slice(1).forEach((r,i)=>{let a=t[i],o=Math.max(1,Math.round(Math.hypot(r[0]-a[0],r[2]-a[2])/(_u?n*2:n)));for(let t=0;t<=o;t++)e.rod([u6(a[0],r[0],t/o),a[1],u6(a[2],r[2],t/o)],[u6(a[0],r[0],t/o),a[1]+.95,u6(a[2],r[2],t/o)],.035,t6,.035,4);for(let t of[.5,.95])e.rod([a[0],a[1]+t,a[2]],[r[0],r[1]+t,r[2]],.03,t6,.03,3)})}function S6(e){let t=_u?14:30;for(let n of[-1,1])for(let[r,i,a]of[[.32,.13,E3],[.52,.04,a6]]){let o=e=>{let[i,a,o]=h6(.004+.985*(e/t)**.8,r);return[n*(i+.02),a,o]};for(let n=0;n<t;n++)e.rod(o(n),o(n+1),i,a,i,5)}for(let n of[-1,1]){let r=e=>{let[r,i,a]=h6(.004+.985*e/t,99);return[n*r,Math.min(i,$(a))-.04,a]};for(let n=0;n<t;n++)e.rod(r(n),r(n+1),.085,T3,.085,5)}if(!_u)for(let t=-41;t<24;t+=4.6)v6(e,t,1.5,e=>e.box(.03,1.75,.05,.01,-.85,0,`#7f888f`));for(let t=0;t<17;t++){let n=-36.5+t*2.75;n>9.5||v6(e,n,1.72,e=>e.mesh(new R(.21,.05,6,14).rotateY(Math.PI/2),.04,0,0,T3).mesh(new f(.19,.19,.05,14).rotateZ(Math.PI/2),.03,0,0,1,!0))}for(let t of[-41.6,25])v6(e,t,.75,e=>{for(let t=0;t<6;t++)e.box(.04,.09,t%2?.2:.4,.06,t*.27,0,a6)});v6(e,25.8,2.15,e=>e.cylinder(.42,.42,.12,0,.5,0,E3,12).box(.24,1.3,.2,.22,-.62,0,E3).box(.26,.24,1.2,.26,-.78,0,E3).rod([.28,-.7,-.55],[.26,-.2,-.72],.13,E3,.05,6).rod([.28,-.7,.55],[.26,-.2,.72],.13,E3,.05,6));for(let t of[-1,1]){for(let n=0;n<(_u?6:13);n++){let r=n/(_u?6:13);e.mesh(new R(.13,.045,4,7).scale(1,1,1.5).rotateX(n%2?Math.PI/2:.2),t*u6(.6,1.5,r),$(26)+.1,24.8+r*2.3,Q)}e.cylinder(.3,.34,.14,t*1.55,$(27.2),27.2,T3,10)}for(let t of[-1,1]){e.at(t*1.45,$(18.4),18.4,t*22,e=>e.box(2.9,.75,.1,0,0,0,w3).box(.08,.5,.5,.8,0,-.26,w3).box(.08,.5,.5,-.8,0,-.26,w3));for(let n of[27.8,17.4,11.7,-20.2,-31.6,-42.4]){let r=t*(h6(m6(n),99)[0]*.97-.55);e.box(.4,.07,1.15,r,$(n)+.02,n,Q);for(let t of[-.32,.32])e.cylinder(.13,.13,.46,r,$(n)+.02,n+t,Q,8).cylinder(.18,.18,.07,r,$(n)+.44,n+t,Q,8)}for(let[n,r]of[[2.7,12.2],[1.7,25.2],[2.7,-27.6],[1.2,-32.6]])e.cylinder(.15,.17,.5,t*n,$(r),r,w3,8).mesh(new sn(.32,10,6,0,Math.PI*2,0,Math.PI/2),t*n,$(r)+.46,r,w3)}for(let[t,n]of[[1.5,19.8],[-1.5,19.8],[1.6,-30.4],[-2.4,-31.2]])e.box(1,.16,1,t,$(n),n,T3).mesh(new R(.2,.04,5,12).rotateX(Math.PI/2),t,$(n)+.24,n,Q);for(let t of[-1,1]){b6(e,t*3.41,2.58,-4.4,t*90),b6(e,t*2.81,5.08,-1.9,t*90),b6(e,t*2.51,7.28,.75,t*90),y6(e,[t*2.4,5.05,-5.75],.1,180),y6(e,[t*1.9,2.6,-5.75],2.45,180,1.1),y6(e,[t*1.6,5.1,-2.8],2.15,180,.9),x6(e,[[t*2.9,5.1,5.8],[t*3.3,5.1,5.6],[t*3.3,5.1,-5.6],[t*2.5,5.1,-5.6]]),x6(e,[[t*2.7,7.28,-.2],[t*2.7,7.28,-2.6],[t*.6,7.28,-2.6]]),x6(e,[[t*2.6,9.33,.4],[t*2.6,9.33,5.3],[0,9.33,5.3]]),e.box(.1,.55,1.7,t*4.55,8.1,3.3,T3).rod([t*3.1,7.2,3.2],[t*4.3,7.9,3.2],.07,T3,.07,5),e.cylinder(.1,.14,.75,t*4,8.1,3.6,Q,8).mesh(w6(.3,.36,.5,14),t*4,9.05,3.7,Q).mesh(new f(.31,.31,.04,14).rotateX(Math.PI/2),t*4,9.05,3.97,1,!0),e.cylinder(.08,.1,.6,t*3.2,8.1,3.8,`#a98a4a`,8).ball(.16,t*3.2,8.8,3.8,`#a98a4a`).box(.25,.3,.5,t*4.68,8.2,3,t>0?`#e8352a`:`#2bd17a`),e.mesh(new R(.34,.1,6,16).rotateY(Math.PI/2),t*3.47,4,6.2,i6).box(.14,.62,.55,t*3.46,3.1,-1.6,r6).box(.14,.62,.55,t*2.36,3.1,-15.4,r6);for(let n of[-15.1,-16.5,-17.9])e.mesh(w6(.36,.36,1.15,14),t*3.75,$(n)+.62,n,a6).mesh(w6(.375,.375,.07,14),t*3.75,$(n)+.62,n,Q).box(.75,.24,.12,t*3.75,$(n),n-.35,Q).box(.75,.24,.12,t*3.75,$(n),n+.35,Q);e.at(t*2.55,$(-20),-20.1,t*62,e=>{e.box(1.5,.3,1.6,0,0,0,T3);for(let t of[-.36,.36])for(let n of[.55,1.22])e.mesh(w6(.31,.31,2.7,14).rotateX(-.2),t,n+.2,.1,w3).mesh(w6(.325,.325,.09,14).rotateX(-.2),t,n+.2+.27,1.42,Q).mesh(w6(.25,.25,.04,14).rotateX(-.2),t,n+.2+.285,1.48,r6);e.box(1.45,.1,.12,0,.98,.7,T3).box(1.45,.1,.12,0,.85,-.6,T3)});for(let n of[-1.7,1.7])e.tube([[t*2.8,$(-9.6),n-9.6],[t*2.9,$(-9.6)+2.2,n-9.6],[t*3.55,$(-9.6)+2.5,n-9.6]],.09,t6,9).rod([t*3.55,$(-9.6)+2.5,n-9.6],[t*3.6,$(-9.6)+1.5,n-9.6],.03,Q,.03,4);e.box(1.1,.16,.24,t*3.65,$(-9.6)+1.48,-8.7,Q).box(.5,.4,.36,t*3.65,$(-9.6)+1.1,-11.9,Q)}if(b6(e,0,2.58,6.76,0),y6(e,[1.6,2.55,-18.62],2,180),x6(e,[[-2.2,4.72,-14.5],[2.2,4.72,-14.5],[2.2,4.72,-18.5],[-2.2,4.72,-18.5],[-2.2,4.72,-14.5]]),!_u)for(let t=-2;t<=2;t++)e.box(.05,.05,.6,t*.85,8.2,5.45,Q);e.box(.5,.3,.6,0,9.35,4.7,Q).cylinder(.24,.3,.9,0,9.35,3.9,`#a98a4a`,10);for(let t of[-8.3,-13]){for(let n of[-1,1]){for(let r=0;r<4;r++)e.box(.08,.1,1.5,n*1.72,3.9+r*.26,t-.2,Q);e.mesh(new f(.62,.62,.1,20).rotateZ(Math.PI/2),n*1.63,6.6,t-.4,`#26415c`).mesh(new f(.4,.4,.12,5).rotateZ(Math.PI/2),n*1.64,6.6,t-.4,o6),e.rod([n*.75,2.6,t+2.25],[n*.7,10.9,t+1.45],.11,w3,.11,7).rod([n*.7,10.7,t+1.45],[n*.7,11,t+1.42],.15,Q,.15,7),e.mesh(new f(.5,.5,.35,14).scale(1,1,1.3).rotateX(-.09),n*.62,10.35,t-.7,E3)}if(e.mesh(new R(1,.05,5,28).scale(1.95,2.75,1).rotateX(Math.PI/2-.09),0,8.95,t-.6,t6).mesh(new f(1.1,1.1,.07,28).scale(1.72,1,2.45).rotateX(-.09),0,8.1,t-.55,T3),!_u)for(let n=0;n<12;n++){let r=n/12*Math.PI*2;e.rod([Math.cos(r)*1.87,8.12-Math.sin(r)*.2,t-.55+Math.sin(r)*2.62],[Math.cos(r)*1.93,8.95-Math.sin(r)*.2,t-.62+Math.sin(r)*2.72],.035,t6,.035,4)}}let{y:n,z:r}=nb;if(!_u)for(let t of[-1,1])e.rod([t*1.45,n+1.3,r+1.15],[0,n+3,r-.8],.06,w3,.06,5).rod([t*1.45,n+1.3,r+1.15],[-t*.95,n+2.7,r+.75],.06,w3,.06,5);e.mesh(new R(1.24,.04,5,20).rotateX(Math.PI/2),0,n+6.15,r,t6);for(let t=0;t<8;t++)e.rod([Math.cos(t*.785)*1.2,n+5.45,r+Math.sin(t*.785)*1.2],[Math.cos(t*.785)*1.24,n+6.15,r+Math.sin(t*.785)*1.24],.03,t6,.03,4);for(let t of[-1,1])e.rod([t*2.4,n+7,r],[t*2.2,9.35,r-.9],.015,Q,.015,3).rod([t*1.5,n+7,r],[t*1.6,9.35,r-.9],.015,Q,.015,3).cylinder(.07,.07,.5,t*2.4,n+7,r,a6,6).ball(.14,t*1.2,n+7.15,r,`#fff3cf`),e.cylinder(.16,.2,.4,t*1.7,9.8,1,T3,8).globe(.48,t*1.7,10.5,1,a6),e.rod([t*2.35,9.35,.4],[t*2.6,14.2,.1],.03,t6,.012,4).rod([t*2.1,4.6,-18.3],[t*2.5,9.6,-18.8],.03,t6,.012,4),e.rod([t*1.7,4.6,-15.2],[0,9.4,-16.4],.08,w3,.07,5);e.rod([0,n+8.6,r-.1],[0,13.2,-16.4],.02,Q,.02,3).box(.8,.5,.35,0,n+6.1,r+.4,Q);let i=$(sb)+.05;for(let t of[-1,1]){for(let n=0;n<4;n++){let r=-41.6+n*2.7,i=h6(m6(r),99)[0]*.97;if(e.box(.7,.05,2.4,t*(i+.35),$(r)-.02,r,Q),!_u)for(let n of[-1.1,-.55,0,.55,1.1])e.box(.72,.03,.04,t*(i+.35),$(r)+.03,r+n,t6)}e.box(.12,.02,12,t*1.9,$(-29)+.055,-29.6,o6)}for(let t=0;t<12;t++)e.cylinder(.08,.1,.07,Math.cos(t*.5236)*3.75,i,sb+Math.sin(t*.5236)*3.75,t%3?`#fff3cf`:`#7fe0a0`,8);e.rod([3.7,i,-33],[3.7,i+2,-33],.04,t6,.04,4).mesh(new f(.12,.24,1,10).rotateZ(Math.PI/2),3.2,i+1.9,-33,i6)}function C6(e,t,n,r,i,a,o=!1){if(e.box(t,n,r,0,i,a,w3).box(t+.2,.16,r+.2,0,i+n-.02,a,T3),o){e.window(t-.3,.8,0,i+n*.46,a+r/2).window(r-.4,.8,t/2,i+n*.46,a,`side`).window(r-.4,.8,-t/2,i+n*.46,a,`side`);for(let o=-t/2+.9;o<t/2-.3;o+=.85)e.box(.09,.84,.08,o,i+n*.45,a+r/2+.06,w3);return}let s=Math.round(r/2.1);if(!_u){for(let o=0;o<s;o++)for(let c of[-1,1])e.box(.06,.72,1.3,c*t/2,i+n*.46-.08,a-r/2+r*(o+.5)/s,T3).box(.16,.05,1.4,c*(t/2+.06),i+n*.46+.62,a-r/2+r*(o+.5)/s,T3);for(let o=0;o<3;o++)for(let s of[-1,1])e.box(1.25,.72,.06,(o-1)*(t/3.2),i+n*.46-.08,a+s*r/2,T3)}for(let o=0;o<s;o++)for(let c of[-1,1])e.window(1.15,.56,t/2*c,i+n*.46,a-r/2+r*(o+.5)/s,`side`);for(let o=0;o<3;o++)e.window(1.1,.56,(o-1)*(t/3.2),i+n*.46,a+r/2).window(1.1,.56,(o-1)*(t/3.2),i+n*.46,a-r/2)}var w6=(e,t,n,r=10)=>new f(t,e,n,r).rotateX(Math.PI/2);function T6(e,t,n,r=!1){e.scaled(n,e=>{let n=new I([[-1.5,2],[1.5,2],[1.85,1.3],[1.85,-1.5],[1.15,-2.15],[-1.15,-2.15],[-1.85,-1.5],[-1.85,1.3]].map(([e,t])=>new u(e,t)));if(e.mesh(new ue(n,{depth:1.2,bevelEnabled:!r,bevelSize:.12,bevelThickness:.12,bevelSegments:1}).rotateX(-Math.PI/2),0,.12,0,w3).box(3.2,1,.5,0,.25,2.05,T3),r||e.box(.9,.12,.9,.7,1.4,-.4,Q).box(.9,.12,.9,-.7,1.4,-.4,Q).rod([-1.9,1.62,-1.5],[1.9,1.62,-1.5],.16,T3,.16,6).ball(.24,1.9,1.62,-1.5,Q).ball(.24,-1.9,1.62,-1.5,Q),!r&&!_u){for(let t of[-1,1]){for(let n=0;n<4;n++)e.box(.07,.05,.42,t*1.95,.35+n*.27,-.6,t6);e.cylinder(.12,.12,.2,t*1.25,1.42,.9,Q,8).mesh(new sn(.2,8,5,0,Math.PI*2,0,Math.PI/2),t*1.25,1.6,.9,w3).box(.05,.75,.6,t*1.98,.4,.5,T3),e.rod([t*1.7,1.45,1.6],[t*1.7,1.75,1.6],.025,t6,.025,4).rod([t*1.7,1.45,0],[t*1.7,1.75,0],.025,t6,.025,4).rod([t*1.7,1.75,1.6],[t*1.7,1.75,0],.025,t6,.025,4)}e.box(.5,.22,.4,0,1.4,1.3,T3).box(.34,.12,.04,0,1.46,1.51,`#7fc8dc`).box(.8,.95,.06,0,.3,-2.3,T3)}if(!r)for(let t of[-1,0,1])e.mesh(new sn(.42,12,8).scale(1,1,.8),t,.82,2.28,`#4c4a42`).rod([t,1.02,4.55],[t,1.05,4.95],.225,T3,.215,10);let i=t===3?[-1,0,1]:[-.65,.65];for(let t of i)e.rod([t,.8,2.1],[t,1.35,8.4],.2,T3,.14,r?6:10).rod([t,.8,2.1],[t,.95,3.8],.32,Q,.32,r?6:10).rod([t,1.31,7.95],[t,1.36,8.5],.24,Q,.24,r?6:10)})}var E6=[[22,0,0],[14.5,1.25,0],[-23.5,.6,180]],eb=e=>e.scaled(_3,e=>T6(e.of(`paint`),3,.95)).of(),tb=E6.map(([e,t,n])=>({at:[0,($(e)+t+.95)*_3,(e+S3)*_3],turn:n})),nb={y:9.35,z:2},rb={y:4.55,z:-16.5},ib=[{at:[0,(nb.y+8.3)*_3,(nb.z+S3)*_3],wide:3.4},{at:[0,(rb.y+8.9)*_3,(rb.z+S3)*_3],wide:2.8}],ab=(e,t)=>e.scaled(_3,e=>e.of(`paint`).cylinder(.2,.28,.5,0,-.25,0,Q,8).box(t,.6,.2,0,.25,0,a6).box(.24,.7,.32,t/2,.2,0,Q)).of(),ob=[-8.3,-13].map(e=>[0,10.2*_3,(e-.7+S3)*_3]),sb=-37.5,cb=[0,($(sb)+.05)*_3,-30.5*_3];function lb(e,t=!0){e.scaled(_3,e=>e.at(0,0,S3,0,e=>{e.of(`paint`),g6(e),_6(e);for(let[t,n]of E6)e.cylinder(2.1,2.4,n+.95,0,$(t),t,T3,20);for(let[t,n]of[[6,1],[1,1],[-4,1],[6,-1],[1,-1],[-4,-1]])e.at(n*3.85,$(t)+.26,t,n*90,e=>T6(e.cylinder(.55,.6,.3,0,-.26,0,T3,10),2,.26,!0));C6(e,6.8,2.5,12.5,2.55,.5),C6(e,5.6,2.2,8.6,5.05,1.5),C6(e,5,1.9,5,7.25,2.8,!0),e.box(9.2,.22,1.7,0,7.89,3.3,T3).box(9.2,.5,.1,0,8.1,4.15,T3).box(5.5,.18,5.5,0,9.16,2.8,T3).box(1.4,.5,1.4,-1.6,9.35,1,Q).box(1.4,.5,1.4,1.6,9.35,1,Q);for(let[t,n,r]of[[-2,-4.4,.6],[-1,-3.6,.4],[.2,-4.2,.55],[2.2,-3.4,.5]])e.box(.7,r,.7,t,5.05,n,Q);for(let t of[-8.3,-13]){let n=(n,r,i,a,o,s=1)=>e.mesh(new f(n,r,i,22).scale(1.55*s,1,2.3*s).translate(0,a,0).rotateX(-.09),0,2.55,t,o);n(1,1.12,6.8,3.4,w3),n(1.03,1.03,.5,5.5,r6,1.015),n(1.02,1,.9,7,E3,.985)}let{y:n,z:r}=nb;for(let[t,i]of[[1.9,1.5],[-1.9,1.5],[0,-1.8]])e.rod([t,n,r+i],[0,n+5.4,r],.12,w3,.1,6);e.rod([0,n,r],[0,n+9.2,r],.2,w3,.16,8).cylinder(1.25,1.25,.14,0,n+5.33,r,Q,18).rod([-2.5,n+7,r],[2.5,n+7,r],.08,w3,.08,5).ball(.7,0,n+4.2,r+.2,a6).rod([0,n+9.2,r],[0,n+12.2,r],.06,t6,.04,5),C6(e,4.6,2,4.2,2.55,rb.z),e.rod([0,4.55,-16.5],[0,13.35,-16.5],.18,w3,.14,8).ball(.9,0,10.35,-16.5,a6).rod([-2.2,11.95,-16.5],[2.2,11.95,-16.5],.08,w3,.08,5).rod([0,13.4,-16.5],[0,16,-16.5],.05,t6,.04,5),e.box(5.5,.16,3,0,$(9.5)-.02,9.5,T3);for(let t=0;t<6;t++)for(let n=0;n<3;n++)e.box(.7,.07,.7,(t-2.5)*.86,$(9.5)+.13,9.5+(n-1)*.86,Q);for(let[t,n,r]of[[1.9,5.07,-4.1],[0,$(26),26]])e.cylinder(.6,.72,.5,t,n,r,T3,12).ball(.52,t,n+.78,r,a6).rod([t,n+.9,r],[t,n+1,r+1.05],.08,Q,.07,6);e.cylinder(.5,.55,.7,0,$(24.6),24.6,Q,12).cylinder(.1,.12,1.9,0,$(29.2),29.2,t6,6);for(let t of[-1,1]){let[n,,r]=h6(.93,2.6);e.box(.2,.9,.5,t*(n+.05),2.2,r,E3),e.pillow(1.6,1,4.5,t*3.65,$(-9.6)+1,-9.6,i6,0,.8).box(.9,.12,3,t*3.65,$(-9.6)+1.36,-9.6,a6);for(let n of[-1.2,1.2])e.rod([t*3.65,$(-9.6),n-9.6],[t*3.65,$(-9.6)+.7,n-9.6],.07,Q,.07,5);e.cylinder(.08,.08,1.2,t*3.4,$(-32),-32,t6,5).box(.34,.24,.34,t*3.4,$(-32)+1.15,-32,Q)}let i=$(sb)+.03;e.cylinder(3.5,3.5,.04,0,i,sb,E3,36);for(let[t,n,r]of[[3.25,.2,o6],[2.55,.12,a6]])e.mesh(new v(t-n,t,40).rotateX(-Math.PI/2),0,i+.06,sb,r);for(let t of[-.62,.62])e.box(.34,.02,2,t,i+.05,sb,a6);if(e.box(1.2,.02,.34,0,i+.05,sb,a6),S6(e),!t)return;e.scaled(1.95,e=>{for(let[t,n,r,i]of[[-3.7,9.2,-90,!1],[-3.65,11,-90,!1],[-3.5,12.8,-90,!0],[3.75,-26.4,90,!1],[3.75,-28.2,90,!0]])Cp(e,t/1.95,$(n)/1.95,n/1.95,r,a6,a6,i);Cp(e,-3.6/1.95,8.12/1.95,3/1.95,-60,a6,`#26384f`),Cp(e,2.6/1.95,$(-32.4)/1.95,-32.4/1.95,200,i6,`#2f4858`,!0)}),e.of(`paint`);let a=[`#c23a2c`,`#f2c744`,`#2c5fa8`,`#f4f0e4`,`#2d8a5b`,`#e67a35`],o=(t,n,r,i)=>{let o=e=>[u6(t[0],n[0],e),u6(t[1],n[1],e)-Math.sin(e*Math.PI)*.9,u6(t[2],n[2],e)];for(let t=0;t<6;t++)e.rod(o(t/6),o((t+1)/6),.035,t6,.035,3);for(let t=1;t<r;t++){let[n,s,c]=o(t/r);e.of(`fabric`).box(.06,.95,.8,n,s-1,c,a[(t+i)%a.length]).of(`paint`)}};o([0,$(29.2)+1.8,29.2],[0,n+11.8,r],19,0),o([0,n+11.8,r],[0,15.8,-16.5],13,2),o([0,15.8,-16.5],[0,$(y3)+3.6,y3+.6],19,3),e.rod([0,$(y3),y3+.6],[0,$(y3)+3.8,y3+.6],.07,t6,.05,5)})),e.of()}var ub=(()=>{let[e,t]=[13,1.75],[n,r]=[h6(m6(e-1.6),t),h6(m6(e+1.6),t)];return{x:(n[0]+r[0])/2+.14,y:t,z:e,turn:90-B.radToDeg(Math.atan2(n[0]-r[0],3.2))}})(),db=[...[-1,1].map(e=>({text:`57`,at:[e*ub.x*_3,ub.y*_3,(ub.z+S3)*_3],size:[3.4*_3,1.7*_3],colour:`#f6f7f7`,turn:e*ub.turn})),{text:`SENTINEL`,at:[0,1.6*_3,(y3+S3-.08)*_3],size:[5.4*_3,+_3],colour:`#f6f7f7`,turn:180}];function fb(e){e.scaled(v3,e=>e.at(0,1.32,0,0,e=>{let t=(t,n,r,i,a,o,s)=>e.mesh(new sn(1,16,12).scale(t,n,r),i,a,o,s);e.of(`paint`),t(1.05,1.15,3.6,0,0,.6,s6),t(.85,.8,1.7,0,-.15,3.9,s6),e.of(`gloss`),t(.72,.5,1.1,0,.62,3.6,`#2b4c5e`),t(.82,.62,1.25,0,1.08,1.7,`#2b4c5e`),e.of(`paint`).mesh(w6(.22,.6,7,12),0,.55,-6,s6).tilted(.16,2.6,1.7,0,1.6,-9.1,-.45,s6).box(3.4,.1,.75,0,.25,-8.5,s6),e.box(7.4,.16,1.3,0,.27,.8,s6).cylinder(.38,.5,.9,0,1.55,.1,c6,12).cylinder(.14,.14,1.2,0,2.1,.1,c6,8).ball(.32,0,-.2,5.15,c6);for(let t of[-1,1])e.box(.12,.95,2.5,t*.98,-.38,2.6,Q).mesh(w6(.5,.5,3.4,14),t*.95,1.3,-.3,s6).mesh(w6(.42,.42,.1,12),t*.95,1.3,1.45,Q).mesh(w6(.45,.3,.8,12),t*.95,1.25,-2.4,c6),e.rod([t*.8,-.3,1],[t*1.35,-.95,1],.09,c6,.09,6).mesh(new f(.34,.34,.24,14).rotateZ(Math.PI/2),t*1.4,-1,1,Q).rod([t*.35,.45,4.6],[t*.35,.45,5.7],.05,c6,.05,5),e.mesh(w6(.38,.38,2.2,14),t*3.3,-.4,.9,`#4a5240`).mesh(w6(.2,.38,.4,14),t*3.3,-.4,-.4,c6).box(.8,.8,2,t*2,-.75,.85,c6).box(.15,.6,.9,t*3.3,-.2,.9,c6);for(let t of[-.42,0,.42])e.tube([[t,.42,4.75],[t*1.05,.98,4.15],[t*1.1,1.18,3.4]],.035,s6,8);e.mesh(new R(1,.035,5,22).scale(.85,.65,1),0,1.08,1.55,s6).mesh(new R(1.03,.03,5,24).scale(1,1.1,1),0,0,.2,`#465440`).mesh(new R(.98,.03,5,24).scale(1,1.08,1),0,0,-1,`#465440`),e.mesh(w6(.375,.41,.6,14),0,.55,-5.4,o6).mesh(w6(.33,.345,.2,14),0,.55,-6.2,a6).box(.19,.5,1.15,0,2.4,-9.65,o6);for(let t of[-1,1]){e.box(.05,1.15,1.3,t*1.02,-.52,.35,`#4b5941`).box(.07,.42,.44,t*1.03,.05,.02,`#2b4c5e`).box(.07,.42,.44,t*1.03,.05,.66,`#2b4c5e`).box(.07,.05,2.9,t*1.02,-.6,.3,c6).box(.06,.08,.26,t*1.05,-.2,.84,c6),e.mesh(new f(.34,.34,.05,18).rotateZ(Math.PI/2),t*.86,.12,-1.75,a6).mesh(new f(.2,.2,.07,18).rotateZ(Math.PI/2),t*.86,.12,-1.75,r6),e.box(.5,.08,.3,t*1.3,-.72,1.6,c6).rod([t*1.2,-.35,.4],[t*1.35,-.95,.95],.06,c6,.06,5).mesh(new f(.16,.16,.27,10).rotateZ(Math.PI/2),t*1.4,-1,1,c6);for(let n=0;n<6;n++)e.mesh(new f(.07,.07,.06,6).rotateX(Math.PI/2),t*3.3+Math.cos(n*1.047)*.22,-.4+Math.sin(n*1.047)*.22,2.02,E3);e.box(.5,.1,.42,t*1.95,.24,-8.5,s6)}e.rod([0,.95,-3],[0,1.6,-3.3],.03,c6,.015,4).rod([.3,-.9,2.6],[.3,-1.25,2.3],.03,c6,.02,4).box(.3,.16,.34,0,-.75,4.2,Q).mesh(new f(.12,.12,.08,10),0,-.98,3.4,`#fff3cf`).rod([1,1.25,1.1],[1.55,1.3,1.1],.07,c6,.07,6).mesh(w6(.13,.13,.3,8),1.5,1.28,1.1,Q),e.rod([0,-.1,-8.2],[0,-.95,-8.2],.06,c6,.06,5).mesh(new f(.22,.22,.16,10).rotateZ(Math.PI/2),0,-1.1,-8.2,Q)})),e.of()}var pb=(e,t,n)=>[e*v3,(t+1.32)*v3,n*v3],mb=pb(0,3.3,.1),hb=pb(.34,1.1,-9.6),gb={red:pb(-3.75,.35,.8),green:pb(3.75,.35,.8),flash:pb(0,3,-9.7)},_b=8.8*v3,vb=e=>e.scaled(v3,e=>{e.of(`paint`).cylinder(.26,.26,.34,0,-.17,0,Q,10).mesh(new sn(1,14,10).scale(.5,.34,.5),0,.65,0,`#3a403c`).cylinder(.1,.1,.5,0,.1,0,c6,6);for(let t=0;t<5;t++)e.at(0,0,0,t*72,e=>e.box(.9,.16,.24,.55,-.08,0,c6).rod([.6,-.35,.3],[.8,-.02,.28],.035,c6,.035,4).box(7.8,.08,.6,4.3,-.04,0,E3).box(.5,.09,.62,8.4,-.045,0,r6))}).of(),yb=e=>e.scaled(v3,e=>{e.of(`paint`).mesh(new f(.12,.12,.3,8).rotateZ(Math.PI/2),0,0,0,Q);for(let t of[.6,2.54,3.74,5.68])e.rod([.1,0,0],[.1,Math.cos(t)*1.5,Math.sin(t)*1.5],.13,E3,.09,4)}).of(),{clamp:bb,lerp:xb,smoothstep:Sb}=B,Cb=(e,t,n)=>{let r=bb((e-t)/(n-t),0,1);return r*r*r*(r*(r*6-15)+10)},wb=Math.PI*2,[Tb,Eb,e8,t8,n8,r8]=[46,54,134,144,160,196],i8=204,a8=new vt([[34,178],[32,120],[30,70],[28.5,36],[23,18],[15.5,9.4],[Em.x,6.4]].map(([e,t])=>new P(e,0,t)),!1,`centripetal`),o8=new vt([[10,14],[12,34],[19,70],[27,120],[32,178]].map(([e,t])=>new P(e,0,t)),!1,`centripetal`),s8=Math.PI*1.5;function c8(e,t){let{at:n}=t;if(t.speed=0,e<Tb){let r=1-(1-e/Tb)**2.1;a8.getPointAt(r,n);let i=a8.getTangentAt(r);t.turn=xb((Math.atan2(i.x,i.z)+wb)%wb,s8,Sb(r,.8,1)),t.speed=(1-e/Tb)**1.1}else if(e<t8)n.set(Em.x,0,xb(6.4,Em.z,Cb(e,Tb,Eb))),n.z=xb(n.z,13,Cb(e,e8,t8+4)),t.turn=s8;else if(n.set(xb(Em.x,10,Cb(e,t8,n8)),0,xb(13,14,Cb(e,t8,n8))),n.z=Math.min(n.z,xb(Em.z,13,Cb(e,e8,t8+4))+Cb(e,t8,n8)),t.turn=xb(s8,wb+.1,Cb(e,t8,n8)),e>n8){let r=bb((e-n8)/(r8-n8),0,1)**1.9;o8.getPointAt(r,n);let i=o8.getTangentAt(r);t.turn=xb(wb+.1,wb+Math.atan2(i.x,i.z),Sb(r,0,.12)),t.speed=Math.min(1,r*5)}return n.y=Sm-9*Sb(n.z,105,172),e<r8}var l8=132,[u8,d8,f8,p8,m8]=[34,42,47,104,113],h8=new P(Tm.x+cb[0],Sm+cb[1],Tm.z+cb[2]),g8=h8.clone().add(new P(0,5.2,0)),_8=new vt([g8.clone(),new P(-20,9.5,24),new P(-10,11.5,45),new P(18,12.5,52),new P(43,13,34),new P(37,12.5,12),new P(12,14,-1),new P(-12,12,-6),new P(-22,8.5,-2),g8.clone()],!1,`centripetal`),v8=6.7,y8=-3,b8=1.62,x8=Sm+ag[0][1]+1.12,S8=[[0,y8,v8],[3.4,Em.z,v8],[6.6,Em.z,x8],[7.4,Em.z,x8],[10.6,Em.z,v8],[14.4,y8,v8],[17.6,y8,b8],[18.4,y8,b8],[21.4,y8,v8]],C8=[[.6,y8,v8],[3.8,y8,b8],[4.6,y8,b8],[7.8,y8,v8],[11.6,Em.z,v8],[14.8,Em.z,x8],[15.6,Em.z,x8],[18.8,Em.z,v8],[22.6,y8,v8]],w8=(e,t)=>{let n=e.findIndex(e=>e[0]>t);if(n===0)return[e[0][1],e[0][2]];if(n<0)return[e.at(-1)[1],e.at(-1)[2]];let[r,i]=[e[n-1],e[n]],a=Cb(t,r[0],i[0]);return[xb(r[1],i[1],a),xb(r[2],i[2],a)]},T8=40,E8=[[18.6,y8],[-2.6,y8],[-3.3,-3.7],[-3.3,-6.1],[-2.6,-6.8],[18.6,-6.8],[19.3,-6.1],[19.3,-3.7]],ex=new pe;E8.forEach(([e,t],n)=>{let[r,i]=E8[(n+1)%E8.length];ex.add(new ht(new P(e,.05,t),new P(r,.05,i)))});function tx(e,n,r){let i=new b(n*4.4,e*2.5,1,1).rotateX(-Math.PI/2).translate(0,.075,-e*.62),a={value:0},o=new t({uniforms:{uTime:r,uPower:a,uLight:nx,uShape:{value:new u(n/(n*4.4),.4)}},vertexShader:`varying vec2 vAt; void main() { vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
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
      }`,transparent:!0,depthWrite:!1}),s=new d(i,o);return s.renderOrder=2,{mesh:s,power:a}}var nx={value:1};function rx(e){let t=new re({color:4890542,roughness:.24,metalness:.1,transparent:!0,depthWrite:!1});t.onBeforeCompile=t=>{t.uniforms.uTime=e,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`)};let n=new d(new b(94,76).rotateX(-Math.PI/2).translate(6,Sm+.045,24),t);return n.renderOrder=1,n}function ix(e){let t=new Float32Array(e*12*3),n=new dt().setAttribute(`position`,new hn(t,3)),r=new d(n,new ae({color:0xf5f6f4,side:2}));r.frustumCulled=!1;let[i,a,o]=[new P,new P,new P];return{mesh:r,set(r){let s=0,c=(e,n,r)=>{t[s++]=i.x+o.x*e+a.x*r,t[s++]=i.y+n,t[s++]=i.z+o.z*e+a.z*r};for(let t=0;t<e;t++){let e=r*(.11+t%3*.022)*(t%2?1:-1)+t*2.4,[n,s]=[9+t%4*4,7+t%3*4];i.set((t%2?2:-14)+Math.cos(e)*n,6.5+t%5*1.5+Math.sin(r*.31+t)*1.2,20+Math.sin(e)*s),a.set(-Math.sin(e)*n,0,Math.cos(e)*s).normalize().multiplyScalar(t%2?1:-1),o.set(a.z,0,-a.x);let l=Math.sin(r*7.5+t*1.7)*Sb(Math.sin(r*.6+t*2.1),-.2,.5),[u,d]=[.12+l*.13,.05+l*.3];for(let e of[-1,1])c(0,0,.17),c(0,0,-.14),c(e*.36,u,.05),c(e*.36,u,.05),c(e*.34,u,-.12),c(e*.8,d,-.14)}n.attributes.position.needsUpdate=!0}}}function ax(t){let n=new Ct({color:0xd8dcdf,transparent:!0,opacity:.2,depthWrite:!1}),r=new e(new et(1,1),n,t);r.frustumCulled=!1;let i=new er;return{mesh:r,set(e,t,n,a){let o=a*(.16+n*.62)*Sb(n,0,.12)*(1-Sb(n,.62,1));i.position.set(t.x-n*1.6,t.y+n*3.1,t.z+n*1.1+Math.sin(n*5+e)*.12),i.scale.setScalar(Math.max(1e-4,o)),i.updateMatrix(),r.setMatrixAt(e,i.matrix)},done:()=>r.instanceMatrix.needsUpdate=!0}}function ox(e,t){let n=new O,r={value:0},i=(r,i=[],a=!1)=>{let o=e(r,a);return i.forEach(e=>o.add(t(e))),n.add(o),o},a=(e,[t,n,r])=>e.position.set(t,n,r);n.add(rx(r));let o=i(e=>lb(e),db);o.position.set(Tm.x,Sm,Tm.z);let s=ib.map(({at:t,wide:n})=>{let r=e(e=>ab(e,n));return a(r,t),o.add(r),r}),c=tb.map(({at:t,turn:n})=>{let r=e(eb);return a(r,t),r.rotation.y=B.degToRad(n),o.add(r),{o:r,turn:r.rotation.y}}),l=i(fb);l.rotation.order=`YXZ`;let u=e(vb),f=e(yb);a(u,mb),a(f,hb);let p=new d(new gt(_b,30).rotateX(-Math.PI/2),new ae({color:1777700,transparent:!0,opacity:0,depthWrite:!1,side:2}));a(p,mb);let m=new sn(.045,7,5),h=(e,t,n,r=1)=>{let i=new d(m,new ae({color:t,toneMapped:!1}));return a(i,e),i.scale.setScalar(r),n.add(i),i},g=h(gb.flash,0xffffff,l,1.3);h(gb.red,0xff3b30,l),h(gb.green,3731594,l),l.add(u,f,p);let _=i(ng,Sg),y=eh.map((e,t)=>i(e=>fg(e,t*3+1))),b=[i(e=>og(e,yl)),i(e=>og(e,_l))],x=eh.map(()=>i(ug)),S=eh.map(()=>i(dg)),C=new rn(new dt().setAttribute(`position`,new hn(new Float32Array(eh.length*8*3),3)),new ft({color:2896440}));C.frustumCulled=!1,n.add(C);let w=eh.map(()=>i(pg)),T=i(e=>sg(e,`#2f7fb8`,`#f2c744`)),E=i(cg);E.userData.canoe=!0;let D=[[`#d8573c`,`#f4e9cf`,-26.6,7.5,24],[`#3a9a72`,`#f2c744`,-29.6,12.5,40],[`#e8b23c`,`#a8382c`,-8.4,9.6,176]].map(([e,t,n,r,a],o)=>{let s=i(n=>sg(n,e,t));return s.position.set(n,Sm,r),s.rotation.y=B.degToRad(a),{o:s,i:o}}),k=i(h3,g3,!0),[ee,A]=[new z,{h:0,s:0,l:0}];k.traverse(e=>{let t=e instanceof d?e.geometry.getAttribute(`color`):void 0;if(t)for(let e=0;e<t.count;e++)ee.fromBufferAttribute(t,e).getHSL(A),A.s<.5&&ee.b>ee.r&&ee.r<.3&&t.setXYZ(e,ee.r*.42,ee.g*.86,ee.b*1.02)});let j=new d(new sn(.83,24,16),new re({color:0xbfe9f5,roughness:.05,transparent:!0,opacity:.26,depthWrite:!1}));j.position.set(0,.28,1.15).multiplyScalar(h4).add(new P(...m4)).multiplyScalar(g4).setY(j.position.y+_4),j.scale.setScalar(h4*g4),k.add(j),k.rotation.order=`YXZ`;let M=[-1,1].map(e=>h([e*p4[0]*g4,_4+p4[1]*g4,p4[2]*g4],0xfff2c4,k,2)),N={cargo:tx(25,4.3,r),tugs:b.map(()=>tx(4.4,1.75,r)),trawler:tx(5.2,1.55,r),canoe:tx(5,.8,r),sub:tx(12,2,r)};_.add(N.cargo.mesh),b.forEach((e,t)=>e.add(N.tugs[t].mesh)),T.add(N.trawler.mesh),E.add(N.canoe.mesh),n.add(N.sub.mesh);let te=ix(_u?6:10),ne=ax(_u?8:14);n.add(te.mesh,ne.mesh);let ie=new d(new v(.4,1,40).rotateX(-Math.PI/2),new ae({color:0xffffff,transparent:!0,opacity:0,depthWrite:!1}));ie.renderOrder=3,n.add(ie);let oe={at:new P,turn:0,speed:0},se=new P,ce=[[-6.8,3.2],[-6.8,5.6]],[le,ue,de]=[new P,new P,new P],fe=(e,t,n)=>{let r=Math.max(Cb(t,22+e*3,42)*(1-Cb(t,57,71-e*2)),Cb(t,116+e*2,131)*(1-Cb(t,161,178-e*3)));c8(t,oe);let i=3.08+.7*Cb(t,Eb,Eb+3)-.7*Cb(t,e8-6,e8-1);se.set(i+1.3,0,e?-6.4:6.2).applyAxisAngle(er.DEFAULT_UP,oe.turn).add(oe.at);let[a,o]=ce[e];return n.set(xb(a,se.x,r),0,xb(o,se.z,r)+Math.sin(r*Math.PI)*(e?10:6)),r},pe=0,me=-1e3,F=0,he=0,ge={group:n,dive:null,rise:null,submarine:k,near(e){let t=(t,n,r,i)=>(le.set(0,i,-n).applyMatrix4(t.matrix),ue.set(0,i,n).applyMatrix4(t.matrix),e.distanceSqToSegment(le,ue)<r*r);return ge.dive===null&&ge.rise===null&&t(k,5,1.5,.8)?`submarine`:e.distanceToPoint(l.position)<1.3?`helicopter`:t(o,9.5,2.6,1.8)?`ship`:null},salute(){return F<u8||F>m8+6?(me=he,pe=he-u8+2,!0):!1},move(e,t){he=r.value=e,nx.value=1-.72*t;let n=(t,n=1)=>(Math.sin(e*.8+t)*.03+Math.sin(e*.47+t*2)*.03)*n;o.position.y=Sm+n(1,.7),o.rotation.z=Math.sin(e*.42)*.006,s.forEach((t,n)=>t.rotation.y=e*(n?-1.1:.8));let i=Cb(e-me,.4,5)*(1-Cb(e-me,16,22));c.forEach(({o:t,turn:n},r)=>t.rotation.y=n+i*(r===2?-.62:.62)+Math.sin(e*.11+r)*.03),F=((e-pe)%l8+l8)%l8;let a=Cb(F,u8+5,u8+7.5)*(1-Cb(F,m8,m8+1.6)),d=Sb(F,u8-1,u8+7)*(1-Sb(F,m8+1,m8+9)),m=d>=1?F:F<m8?Math.max(0,F-u8+1)**2/16:m8+1+(F-m8-1)*(1-(F-m8-1)/18);u.rotation.y=-m*13,f.rotation.x=m*19,p.material.opacity=.13*Sb(d,.4,1),u.visible=!0;let h=l;if(F<=f8||F>=p8){let t=F<=f8?Cb(F,d8-1,f8+1.5):1-Cb(F,p8-1.5,m8);h.position.copy(h8).lerp(g8,t),h.position.y+=n(1,.7)*(1-t)+Math.sin(e*1.7)*.05*t}let v=(()=>{let e=bb((F-f8)/(p8-f8),0,1);return e<.14?e*e/.28/.86:e>.86?1-(1-e)*(1-e)/.28/.86:(e-.07)/.86})();F>f8&&F<p8&&_8.getPointAt(bb(v,0,1),h.position);let O=F>f8&&F<p8?Math.min(1,Math.min(F-f8,p8-F)/8):0;_8.getTangentAt(bb(v,.001,.999),de),_8.getTangentAt(bb(v+.02,.001,.999),ue);let ee=Math.atan2(de.x,de.z),A=Math.atan2(ue.x,ue.z)-ee;A=Math.atan2(Math.sin(A),Math.cos(A)),h.rotation.y=O?ee*((f8+p8)/2,1)*Sb(O,0,1):0,h.rotation.x=.13*Sb(O,0,.5)*(F<p8-8?1:-.8),h.rotation.z=bb(-A*1.7,-.34,.34)*O,g.visible=a>0||d>0?e%1.2<.12:!1;let j=(e+60)%i8;_.visible=c8(j,oe),_.position.copy(oe.at),_.position.y+=n(3),_.rotation.y=oe.turn,N.cargo.power.value=oe.speed*.9,N.cargo.mesh.visible=oe.speed>.02;let re=_.visible?.45+.55*oe.speed:0;le.set(0,5.5,-10.7).applyAxisAngle(er.DEFAULT_UP,oe.turn).add(_.position);let P=Math.floor(ne.mesh.count/2);for(let t=0;t<ne.mesh.count;t++){let n=(e*.17+t/P)%1;if(t<P)ne.set(t,le,n,re);else{let[e,r,i]=ob[t%2];ne.set(t,ue.set(e,r,i).add(o.position),n,.42)}}ne.done(),ne.mesh.material.opacity=.2-.08*t,b.forEach((t,r)=>{let i=fe(r,j,le);fe(r,j+.4,ue),de.subVectors(ue,le);let a=de.length()/.4,o=Math.PI*.5;c8(j,oe);let s=i>.5?oe.turn-Math.PI/2:o,c=Sb(a,.25,1.1)*(i>.97?.35:1),l=a>.02?Math.atan2(de.x,de.z):s,u=Math.atan2(Math.sin(l)*c+Math.sin(s)*(1-c),Math.cos(l)*c+Math.cos(s)*(1-c)),d=Math.atan2(Math.sin(u-t.rotation.y),Math.cos(u-t.rotation.y));t.rotation.y+=d*.05,t.position.set(le.x,Sm+n(5+r,1.4),le.z),t.rotation.z=Math.sin(e*.9+r*2)*.025;let f=j>Tb&&j<Eb||j>e8&&j<n8?.6:0,p=N.tugs[r];p.power.value+=(Math.max(f,Math.min(.8,a*.28))-p.power.value)*.05,p.mesh.visible=p.power.value>.03});let ae=j-Eb,se=ae>=0&&ae<e8-Eb,ce=Math.floor(ae/T8),_e=(ae%T8+T8)%T8,ve=C.geometry.attributes.position;eh.forEach((e,t)=>{let n=t*.7,[r,i]=se?w8(ce?C8:S8,_e-n):[y8,v8];x[t].position.set(e,0,r),S[t].position.set(e,i,r),[[-.9,-.36],[.9,-.36],[-.9,.36],[.9,.36]].forEach(([n,a],o)=>{ve.setXYZ(t*8+o*2,e+n,7.72,r+a),ve.setXYZ(t*8+o*2+1,e+n,i,r+a)});let a=ae<0||ae>=e8-Eb+T8?0:Cb(_e,ce===1?6:ce===0?20:4,39),o=function(e){let t=1.1/ex.getLength(),[n,r]=[ex.getPointAt((e+t)%1),ex.getPointAt((e-t+1)%1)];return sx.at.addVectors(n,r).multiplyScalar(.5),sx.turn=Math.atan2(n.x-r.x,n.z-r.z),sx}(((E8[0][0]-(e-.3))/ex.getLength()+a)%1),s=w[t];s.position.copy(o.at),s.rotation.y=o.turn;let c=y[t],[l,u]=ce===0?[6.9,18]:[4.2,15.2],d=se&&ce<2&&_e-n>l&&_e-n<u,f=se&&(ce===0?_e-n>=u:ce===1&&_e-n<=l);c.visible=d||f||_.visible,d?(c.position.set(e,i,r),c.rotation.y=0):f?(c.position.set(0,1.58,-.3).applyAxisAngle(er.DEFAULT_UP,o.turn).add(o.at),c.rotation.y=o.turn-Math.PI/2):(c.position.set(0,ag[t][1]+1.12,ag[t][2]).applyAxisAngle(er.DEFAULT_UP,oe.turn).add(_.position),c.rotation.y=oe.turn-Math.PI/2)}),ve.needsUpdate=!0;let ye=(t,r,i,a,o,s,c,l,u)=>{t.position.set(a+Math.cos(i)*s,Sm+n(u,2),o+Math.sin(i)*c),t.rotation.set(Math.sin(e*1.1+u)*.03,Math.atan2(-Math.sin(i)*s*l,Math.cos(i)*c*l),Math.sin(e*.8+u)*.045),r.power.value=.55};ye(T,N.trawler,e*.055,-14,53,26,8.5,1,11),ye(E,N.canoe,-e*.034+2,8,46,17,6,-1,14),N.canoe.power.value=.3,D.forEach(({o:t,i:r})=>{t.position.y=Sm+n(20+r,1.8),t.rotation.z=Math.sin(e*.9+r*2)*.05}),te.mesh.visible=t<.75,te.mesh.visible&&te.set(e);let be=ge.rise===null,xe=ge.dive??0,Se=Cb(xe,1,12.5),Ce=be?0:1-Cb(ge.rise,2.5,9),we=be?Cb(xe,4.6,10.6):1-Cb(ge.rise,.4,5.2);k.position.set(wm.x+Se*Se*9,Sm+n(7,1.1)*(1-we)-we*4.3,wm.z+Se*17.5+Ce*2.4),k.rotation.set(we*(1-we)*(be?.42:-.5),Math.atan2(18*Se,17.5)*Sb(Se,0,.25),Math.sin(e*.7)*.012*(1-we));let Te=Sb(Se,.02,.2)*(1-Sb(we,.45,.95));N.sub.power.value=Te,N.sub.mesh.visible=Te>.02,N.sub.mesh.position.set(k.position.x,Sm,k.position.z),N.sub.mesh.rotation.y=k.rotation.y,ie.position.set(k.position.x,Sm+.08,k.position.z+1),ie.scale.set(1+we*3.4,1,3+we*5),ie.material.opacity=Math.sin(we*Math.PI)*.4*nx.value,M.forEach(e=>e.visible=ge.dive!==null||!be||t>.4)}};return ge}var sx={at:new P,turn:0},cx=th.map(([e,t],n)=>({at:[e,Sm+5.8,t],colour:n?3797132:0xff4338})),lx=0xffa850,ux=250,dx=[5,0],fx=[0xff5f7e,0xffc24a,5234881,5941759,0xd077ff,0xff8c42],px={uLamps:{value:null},uNight:{value:0},uLit:{value:1e3},uHome:{value:new u},uSnow:{value:0},uField:{value:new Tt(0,9999,1,0)},uDark:{value:0},uTree:{value:1e3},uTreeA:{value:new z(1,1,1)},uTreeB:{value:new z(1,1,1)},uTreeOwn:{value:1},uWasA:{value:new z(1,1,1)},uWasB:{value:new z(1,1,1)},uWasOwn:{value:1},uSwap:{value:100},uFlash:{value:new z(0,0,0)}};function mx(e,t=1,n=0){let r=e.onBeforeCompile,i=Object.hasOwn(e,`customProgramCacheKey`)?e.customProgramCacheKey():`plain`;return e.onBeforeCompile=(i,a)=>{r.call(e,i,a),Object.assign(i.uniforms,px,{uKeeps:{value:t},uOwn:{value:n}}),i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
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
          vec3 lamps = texture2D(uLamps, (vInCity.xz - vec2(${dx[0]}.0, ${dx[1]}.0)) / ${ux}.0 + 0.5).rgb;
          // The lamps are lower than the roofs, so walls catch the light and roofs stay dark
          float reaches = exp(-max(vInCity.y, 0.0) / 7.5) * (1.0 - 0.85 * smoothstep(0.2, 0.7, up) * smoothstep(2.2, 4.5, vInCity.y));
          float on = 1.0 - smoothstep(uLit - 9.0, uLit, distance(vInCity.xz, uHome));
          totalEmissiveRadiance += diffuseColor.rgb * lamps * reaches * on * uNight * mix(2.6, 1.25, white);
        }`)},e.customProgramCacheKey=()=>`${i}, under lamps`,e}var hx={home:[[-3,7,8,lx,.55],[5,6,7,0xffcf8a,.4],[7,-4,7,0xff9a5c,.35]],school:[[0,9,11,lx,.75],[-7,1,11,0xffb96a,.65],[4,-7,10,0xff9a4c,.55],[9,4,9,0xffc26b,.6]],university:[[-4,6,9,0xffc460,.8],[4,6,9,0xffc460,.8],[0,-6,9,8359423,.6],[7,0,7,0xff9d4d,.5],[-7,0,7,0xff9d4d,.5]],offices:[[-3,3,8,5086719,.9],[4,5,8,5625599,.8],[-7,-2,7,7041791,.7],[7,-2,7,5086719,.6]],lab:[[-3,6,9,4452532,.8],[5,5,8,4966655,.8],[-7,-1,7,4186252,.6],[7,-2,7,8031487,.6]],"coffee-shop":[[0,4,9,0xffa03c,.95],[-5,3,6,0xff6b57,.6],[5,3,6,0xffcf57,.6]],station:[[-4,5,8,0xffc983,.8],[4,5,8,0xffc983,.8],[0,-4,9,0xff8f5a,.5]],"secret-lair":[[0,0,7,0x9a4dff,.8]],"clock-tower":[[0,0,11,0xffb347,.95],[5,5,6,0xff6f91,.5],[-5,5,6,5232352,.5],[5,-5,6,0xb57bff,.5],[-5,-5,6,0xffd24f,.5]],cinema:[[0,6.2,9.6,0xffd9a8,.62],[-6,3,7,0xffb08a,.42],[6,3,7,0xffb08a,.42],[0,-7,8,8227839,.45]],"basketball-court":[[0,0,11,0xffd9a0,.6],[0,3,8,0xffb46a,.35]],"banyan-park":[[0,0,9,9305968,.55],[4,4,6,0xffc65c,.6],[-4,3,6,4646576,.5]],museum:[[-4,6,8,0xffd58a,.9],[4,6,8,0xffd58a,.9],[-7,-2,7,0xc77dff,.6],[7,-2,7,0xff8f6b,.6]],"signal-tower":[[0,1,8,0xff5247,.85],[-3,4,6,0xff9b4a,.5]],harbour:[...[-19,-8,3,14].map(e=>[e,-3,12,0xffbb6e,.42]),[8,2,14,0xffe0ad,.4],[6,-10,12,0xffa24a,.4],[-6.6,-5,8,0xffc983,.4],[-15,-4.5,9,5233151,.75],...[4.6,11,17.4,23.8].map(e=>[-15,e,8,0xffc470,.5]),[-18.9,14,13,0xcfe2ff,.55],[-11.9,15,8,5233151,.6],[-5,37.5,8,0xff5a4a,.4],[43,25,8,3797132,.35]],airport:[[-22,-7.5,15,0xffb866,1.15],[-8,-7.5,15,0xffb866,1.15],[6.8,-10,12,0xcfdcff,.75],[21.6,-8.5,13,0xffc675,1.25],[-29,1,15,0xfff0d4,.6],[-10,3,16,0xfff0d4,.6],[9,3,17,0xfff0d4,.75],[27,2,14,0xfff0d4,.55],[12,-21,9,0xffd9a0,.6],...[-34,-20,-6,8,22,36,50,64,77].map(e=>[e,19.2,13,e>70?0x9fd0ff:0xffe6bd,.4])],"night-market":[[-4,4,6,0xff5f7e,.9],[0,4,6,0xffb63f,.9],[4,4,6,5234881,.8],[-4,-2,6,0xd077ff,.8],[0,-2,6,0xff8c42,.8],[4,-2,6,5941759,.8]]},gx=(e,t)=>`rgba(${e>>16&255},${e>>8&255},${e&255},${t})`;function _x(e){let t=1024,n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`);r.fillStyle=`#000`,r.fillRect(0,0,t,t),r.globalCompositeOperation=`lighter`;let i=t/ux;for(let[t,n,a,o,s]of e){let[e,c,l]=[(t-dx[0]+ux/2)*i,(n-dx[1]+ux/2)*i,a*i],u=r.createRadialGradient(e,c,0,e,c,l);for(let e of[0,.15,.3,.45,.6,.75,.9,1])u.addColorStop(e,gx(o,s*(1-e)**1.5*(1+.4*e)/1.05));r.fillStyle=u,r.fillRect(e-l,c-l,l*2,l*2)}let a=new ln(n);return a.flipY=!1,a.colorSpace=Ee,a}function vx(e){let n=new dt,r=new z;n.setAttribute(`position`,new i(e.flatMap(([e,t,n])=>[e,t,n]),3)),n.setAttribute(`tint`,new i(e.flatMap(([,,,,e])=>r.set(e).convertLinearToSRGB().toArray()),3)),n.setAttribute(`kind`,new i(e.flatMap(([,,,e,,t=0],n)=>[e,t,n*.618%1]),3));let a={value:1},o={value:0},s=new t({uniforms:{...px,uHeight:a,uTime:o},vertexShader:`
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
      }`,blending:2,transparent:!0,depthWrite:!1}),c=new fn(n,s);c.frustumCulled=!1,c.renderOrder=5;let l=new u;return c.onBeforeRender=e=>{a.value=e.getDrawingBufferSize(l).y},{points:c,move:e=>o.value=e}}var yx=[null,[0xff9a2a,0xffb648],[2059263,8376575],[0xff2a1f,0xffb02a],[0xa03cff,0xff4fb4]];function bx(t,n,r){let a=new O,o=[...r?.spots??[]],s=[...r?.sparks??[]];px.uSnow.value=+!!r;let c=t.find(e=>e.id===`airport`);if(c){let e=B.degToRad(c.turn);px.uField.value.set(...c.position,Math.cos(e),Math.sin(e))}let l=11,d=()=>(l=l*16807%0x7fffffff)/0x7fffffff,p=e=>{let t=B.degToRad(e.turn);return(n,r)=>[e.position[0]+n*Math.cos(t)+r*Math.sin(t),e.position[1]-n*Math.sin(t)+r*Math.cos(t)]},h=[],g=new er,_=n.rail.getSpacedPoints(300),v=(e,n)=>!nh(e,n)&&!_.some(t=>Math.hypot(t.x-e,t.z-n)<2)&&!h.some(t=>Math.hypot(t.elements[12]-e,t.elements[14]-n)<5.5)&&!t.some(t=>{let[r,i]=[e-t.position[0],n-t.position[1]];if(t.id===`airport`)return r>-46&&r<96&&i>-25&&i<34;if(t.id===`cinema`&&t.open){let e=t.turn*Math.PI/180,[n,a]=[r*Math.cos(e)-i*Math.sin(e),r*Math.sin(e)+i*Math.cos(e)];if(Math.abs(n)<6&&a>0&&a<17)return!0}return Math.hypot(r,i)<(c4(t.id)>13?14:8)}),y=(e,t,n,r)=>{let i=Math.floor(e.getLength()/n);for(let n=0;n<i;n++){let a=(n+.5)/i,c=e.getPointAt(a),l=e.getTangentAt(a),u=r&&n%2?-1:1,[d,f]=[c.x+l.z*t*u,c.z-l.x*t*u];if(!v(d,f))continue;g.position.set(d,0,f),g.rotation.set(0,Math.atan2(c.x-d,c.z-f),0),g.updateMatrix(),h.push(g.matrix.clone());let[p,m]=[B.lerp(d,c.x,.42),B.lerp(f,c.z,.42)];o.push([p,m,8.5,lx,1.05]),s.push([p,3.62,m,3.1,0xffbd6e])}};y(n.ring,2.75,7.5,!0),n.streets.forEach(e=>y(e,1.95,7,!0));let b=mn([new f(.07,.11,3.7,6).translate(0,1.85,0),new f(.2,.24,.3,8).translate(0,.15,0),new en(.08,.08,1.15).translate(0,3.7,.5),new en(.34,.08,.6).translate(0,3.74,1.05)]),x=new e(b,mx(new re({color:4015696,roughness:.6})),h.length);h.forEach((e,t)=>x.setMatrixAt(t,e)),x.frustumCulled=!1,x.castShadow=!0;let S=new ae,C=new e(new en(.28,.08,.52).translate(0,3.66,1.05),S,h.length);h.forEach((e,t)=>C.setMatrixAt(t,e)),C.frustumCulled=!1,a.add(x,C),n.shore.forEach(([e,t,n,r],i)=>{i%5==0&&o.push([n,r,8,2082761,.4]),i%9==4&&v(e,t)&&(o.push([e,t,5,0xffa659,.6]),s.push([e,.7,t,1.5,0xffb56b]))});let w=[],T=[],E=null,D=(e,t,n,r=.9)=>{let i=Math.max(3,Math.round(e.distanceTo(t)/r)),a=e;for(let r=1;r<=i;r++){let o=e.clone().lerp(t,r/i);if(o.y-=Math.sin(r/i*Math.PI)*n,T.push(a.x,a.y,a.z,o.x,o.y,o.z),a=o,r===i)break;let c=fx[w.length%fx.length];w.push({at:o,colour:c}),s.push([o.x,o.y-.1,o.z,1.7,c,1])}};for(let e of t){let t=p(e),n=(e,n,r)=>{let[i,a]=t(e,r);return new P(i,n,a)},i=(e,t,r,i,a,o=0)=>{let c=n(e,t,r);s.push([c.x,c.y,c.z,i,a,o])};switch(e.nightOnly||(hx[e.id]??[]).forEach(([n,r,i,a,s])=>o.push([...t(n,r),i,a,s*(e.open?1:.8)])),e.id){case`clock-tower`:let t={spark:s.length,bulb:w.length,wire:T.length/3,x:e.position[0],z:e.position[1]};for(let e=0;e<8;e++){if(r&&(e<2||e===7))continue;let t=(e+.5)*Math.PI/4,i=n(Math.sin(t)*7.4,3.4,Math.cos(t)*7.4);D(n(Math.sin(t)*1.8,8.6,Math.cos(t)*1.8),i,.9),T.push(i.x,0,i.z,i.x,3.4,i.z)}E={...t,lamp:s.length,bulbEnd:w.length,wireEnd:T.length/3,end:0},i(0,17,0,3,0xffa53d);for(let[e,t]of[[2.12,2.12],[-2.12,2.12],[2.12,-2.12],[-2.12,-2.12]])i(e,12.4,t,1.5,0xffc56b);for(let e of[-1.25,1.25])i(e,2.05,2.5,1.6,0xffc56b);E.end=s.length;break;case`night-market`:for(let e of[-5.9,-2,2,5.9])D(n(e,3.1,-4.6),n(e,3.1,4),.5,.8);for(let e of[-4.8,-.5,4.2])D(n(-6,3.2,e),n(6,3.2,e),.4,.8);break;case`coffee-shop`:D(n(-3.6,2.9,2.6),n(3.6,2.9,2.6),.35,.7),D(n(-3.6,2.9,2.6),n(-5.6,2.6,5.4),.3,.7),D(n(3.6,2.9,2.6),n(5.6,2.6,5.4),.3,.7);break;case`cinema`:i(0,12.05,3.2,2.2,0xff4338,2);break;case`banyan-park`:for(let[e,t,n,r]of[[0,7,0,3.5],[-3,6,1,2.6],[3,6.2,-.6,2.7],[.6,6,2.9,2.3]])for(let a=0;a<9;a++){let[o,s]=[d()*6.3,d()*1.3-.45],c=Math.sqrt(1-s*s)*r;i(e+Math.cos(o)*c,t+s*r,n+Math.sin(o)*c,.9,a%3?0xffd27a:0x9dff8a,1)}break;case`basketball-court`:for(let e of[-6,6])i(e,8.75,-4.5,5,0xe9f4ff);break;case`signal-tower`:i(0,21.8,0,3.6,0xff4338,2);for(let e of[8,12,16])i(0,e+.4,1,1.4,0xff6a50);break;case`offices`:for(let e of[-5.6,.4])i(e,15.2,1.5,1.5,0xff5247,2);break;case`harbour`:if(!e.open)break;for(let[e,t]of[[4.6,1],[11,-1],[17.4,1],[23.8,-1]])i(-15+t*1.06,2.5,e,2.2,0xffc470);for(let e of eh){for(let t of[-4,1.4,6])i(e,8,t,2.4,0xfff0d4);i(e,11.4,-1.4,2,0xff4338,2)}for(let{at:[e,t,n],colour:r}of cx)i(e,t,n,5,r,2);for(let e=0;e<12;e++)i(-15+Math.sin(e*.5236)*3.3,2.75,-5+Math.cos(e*.5236)*3.3,1.2,8382207,1);for(let e=-20;e<21;e+=5.8)i(e,.5,-.3,1.2,0xffb35c);D(n(-9.4,2.35,-6.4),n(-3.8,2.35,-6.4),.3,.7);break;case`airport`:for(let e=-39;e<=69;e+=6)for(let t of[14.15,24.25])i(e,.48,t,2.3,e<-30?0xff5a4a:0xffe9c4);for(let e=-36;e<=66;e+=4)i(e,.24,19.2,1.3,e<-28?0xff5a4a:0xf4f8ff);for(let e of[-3.6,-1.8,0,1.8,3.6])i(66.6,.3,19.2+e,2,4849547);for(let e=0;e<12;e++)i(77+Math.cos(e*.5236)*7.8,.3,19.2+Math.sin(e*.5236)*7.8,1.7,4892927);for(let e of[-24.6,-5.2,11])for(let t of[9.6,11.4,13.2,15]){i(e,.24,t,1.2,5963680);for(let n of[-2.7,2.7])t>11&&i(e+n,.3,t,1.5,4892927)}for(let e=0;e<5;e++)for(let t of[-1.4,-.7,0,.7,1.4])i(86+e*3.2,.62,19.2+t*(1-e*.06),2,0xfff6dd,e%2?0:1);for(let e=0;e<4;e++)i(51+e*.85,.36,25.95,1.1,e<2?0xffffff:0xff4b42);i(7.35,19.5,-11.82,2.8,0xff4338,2);for(let e of[-17.35,-12.25])i(e,2.25,-7.25,1.6,0xffc56b);for(let e of[-24.6,-14.8,-5])i(e,5.2,-7.6,2.1,0xffcb7d);for(let e of[18.6,21.6,24.6])i(e,4.3,-9.4,1.8,0xffc470);for(let[e,t]of[[-32.2,-6.2],[1.8,-6.2],[16.4,-5.9]])for(let n of[-.55,0,.55])i(e+n,7.65,t,2.3,0xfff0d4);if(r){for(let e of[-29.6,-10])for(let t=0;t<=18;t++)i(e+t*.55,5.05-Math.abs(Math.sin(t*.7))*.22,-8.1,.8,fx[t%fx.length],+(t%3==0));for(let e=0;e<16;e++)i(-9.2+Math.cos(e*2.4)*.9*(1-e/16),.75+e/16*1.9,-5.4+Math.sin(e*2.4)*.9*(1-e/16),.7,fx[e%fx.length],1);i(-9.2,2.9,-5.4,1.8,0xffd36b)}}}for(let e=0;e<70;e++){let e=n.trees[Math.floor(d()*n.trees.length)];s.push([e.x+d()*2-1,e.y+2.6+d()*1.6,e.z+1.4,1.5,d()>.4?0xd9ff6b:0xffd86b,3])}let k=new e(new sn(.15,7,5),new ae({toneMapped:!1}),w.length);w.forEach(({at:e,colour:t},n)=>{k.setMatrixAt(n,new m().makeTranslation(e.x,e.y-.1,e.z)),k.setColorAt(n,new z(t))}),k.frustumCulled=!1;let ee=new rn(new dt().setAttribute(`position`,new i(T,3)),new ft({color:4869980,transparent:!0,opacity:.45})),A=vx(s);a.add(k,ee,A.points);let j=t.find(e=>e.id===`home`),M=new u(...j?.position??[0,0]);px.uHome.value.copy(M);let N=px.uSnow.value;px.uLamps.value=_x(o);let te=1,ne=[0,1],ie=1/0,oe=0,se=0,ce={group:a,dress(){oe=(oe+1)%yx.length,px.uWasA.value.copy(px.uTreeA.value),px.uWasB.value.copy(px.uTreeB.value),px.uWasOwn.value=px.uTreeOwn.value,px.uSwap.value=-1;let e=yx[oe];px.uTreeOwn.value=+!e,e&&[px.uTreeA,px.uTreeB].forEach((t,n)=>t.value.set(e[n]).convertLinearToSRGB())},climb:e=>void(px.uSwap.value=e),move:A.move,sink(e,t){if(!E||e===se)return;se=e;let n=(t,n,r)=>n<.01?n:B.lerp(n,Math.max(.5,(Math.hypot(t-E.x,r-E.z)-5.6)*1.9),e),[r,i]=[A.points.geometry.attributes.position,ee.geometry.attributes.position];for(let i=E.spark;i<E.end;i++){let[a,o,c]=s[i];r.setY(i,i<E.lamp?n(a,o,c):o-e*t)}for(let e=E.wire;e<E.wireEnd;e++)i.setY(e,n(T[e*3],T[e*3+1],T[e*3+2]));let a=new m;for(let e=E.bulb;e<E.bulbEnd;e++){let{at:t}=w[e];k.setMatrixAt(e,a.makeTranslation(t.x,n(t.x,t.y-.1,t.z),t.z))}r.needsUpdate=i.needsUpdate=k.instanceMatrix.needsUpdate=!0},thaw:e=>void(px.uSnow.value=N*e),stage(e,t,n,r=1/0,i){i?px.uHome.value.set(i.x,i.z):px.uHome.value.copy(M),te=e,ie=r,px.uTree.value=t,px.uFlash.value.copy(n),ce.set(...ne)},set(e,t){ne=[e,t],px.uDark.value=e,px.uNight.value=e*te,px.uLit.value=ie<1e3?ie:t>=1?1e3:B.smoothstep(t,.25,1)*150,S.color.set(0x9aa0a4).lerp(new z(0xffd79a),e*te*(t<.6?0:1)),A.points.visible=e>.02,k.visible=ee.visible=t>.55}};return ce}var xx=`#8b5e3c`,Sx=`#d42a2f`,Cx=`#f4f7fb`,wx=[0,1,2].flatMap(e=>[-.52,.52].map(t=>({x:t,y:.3+e*.1,z:3+e*1.75,late:e*.9+(t>0?.55:0)}))),Tx=[[-.12,.36,0],[.12,.36,.5],[-.12,-.34,2.9],[.12,-.34,3.4]];function Ex(t=e=>e){let n=new O,r=t(hu(new re({vertexColors:!0,roughness:.7,emissive:0xffffff,emissiveIntensity:0}))),i=e=>{let t=new Tu(Cl);return e(t),t.build(r,r).children[0].geometry},a=new O;a.add(new d(i(e=>{e.of(`gloss`).soft(1.3,.55,2.2,0,.45,0,`#c4252b`,.4).soft(1.3,1,.3,0,.7,-.95,`#c4252b`,.4).box(1.36,.08,2.1,0,.98,.05,G);for(let t of[-.55,.55])e.of(`metal`).tube([[t,.12,-1.3],[t,.1,.9],[t,.3,1.45],[t,.7,1.45]],.05,G).rod([t,.12,-.6],[t,.5,-.6],.035,G).rod([t,.12,.6],[t,.5,.6],.035,G);e.of(`fabric`).globe(.55,0,1.25,-.55,`#8a5a34`).rod([0,1.6,-.55],[.05,1.95,-.6],.2,`#8a5a34`,.26).of(`paint`).box(.3,.3,.3,.38,1.35,-.6,`#2f7a4b`).box(.32,.06,.32,.38,1.47,-.6,G).box(.26,.34,.26,-.38,1.4,-.5,`#3f6fc0`).box(.28,.36,.06,-.38,1.4,-.5,Cx)}),r));let o=new O;o.position.set(0,1,.3),o.add(new d(i(e=>{e.of(`fabric`).globe(.44,0,.22,0,Sx).of(`paint`).cylinder(.45,.45,.09,0,.1,0,`#2b2f36`,18).box(.14,.11,.05,0,.09,.44,G),e.globe(.23,0,.8,.02,`#d9a07c`).globe(.045,0,.8,.25,`#c9705a`).of(`fabric`).globe(.2,0,.66,.13,Cx).globe(.13,-.1,.74,.16,Cx).globe(.13,.1,.74,.16,Cx),e.of(`gloss`).globe(.026,-.08,.87,.23,`#2b2f36`).globe(.026,.08,.87,.23,`#2b2f36`),e.of(`fabric`).cylinder(.24,.25,.09,0,.92,0,Cx,18).rod([0,.98,0],[.12,1.38,-.18],.22,Sx,.03).globe(.08,.13,1.39,-.2,Cx),e.rod([-.34,.42,.05],[-.28,.2,.5],.12,Sx,.1).globe(.12,-.28,.19,.52,Cx).globe(.09,-.27,.18,.6,`#2b2f36`)}),r));let s=new O;s.position.set(.34,.45,.02),s.add(new d(i(e=>e.of(`fabric`).rod([0,0,0],[.12,.5,.05],.12,Sx,.1).globe(.12,.13,.52,.05,Cx).globe(.1,.15,.62,.05,`#2b2f36`)),r)),o.add(s),a.add(o),n.add(a);let c=(t,i)=>{let a=new e(t,r,i);return a.frustumCulled=!1,a.instanceMatrix.setUsage(oe),n.add(a),a},l=c(i(e=>e.of(`fabric`).pillow(.36,.42,1,0,0,0,xx,0,.5).globe(.09,0,.12,-.5,Cx).of(`gloss`).box(.4,.07,.12,0,.02,.2,`#b5262b`).globe(.05,0,-.18,.28,G)),6),u=c(i(e=>{e.of(`fabric`).rod([0,0,0],[0,.4,.2],.12,xx,.09).pillow(.2,.2,.42,0,.45,.34,xx,.2,.5).of(`gloss`).globe(.045,0,.42,.55,`#2b2f36`).globe(.024,-.09,.52,.34,`#1b1d20`).globe(.024,.09,.52,.34,`#1b1d20`);for(let t of[-1,1])e.of(`fabric`).rod([t*.08,.52,.2],[t*.24,.58,.14],.05,xx,.015,6).of(`wood`).tube([[t*.06,.55,.2],[t*.25,.8,.1],[t*.22,1.05,.2]],.025,`#d9c29a`).rod([t*.22,.77,.12],[t*.36,.92,.26],.02,`#d9c29a`).rod([t*.24,.92,.15],[t*.34,1.05,.05],.016,`#d9c29a`)}),6),f=c(i(e=>e.of(`fabric`).rod([0,.04,0],[0,-.34,0],.085,xx,.05,8)),24),p=c(i(e=>e.of(`fabric`).rod([0,.02,0],[0,-.3,0],.048,`#74492d`,.035,7).of(`gloss`).rod([0,-.29,0],[0,-.36,.02],.045,`#2b2f36`,.05,7)),24),m=new d(new sn(.08,10,8),new ae({color:0xff3a30,toneMapped:!1}));n.add(m);let h=new Float32Array(168),g=new rn(new dt().setAttribute(`position`,new hn(h,3)),new ft({color:7028002}));g.frustumCulled=!1,n.add(g);let[_,v,y,b]=[0,1,2,3].map(()=>new er),x=(e,t,n,r)=>(e.updateMatrix(),t&&e.matrix.premultiply(t),n.setMatrixAt(r,e.matrix),e.matrix),S=new P,C=!1,[w,T]=[0,0];return{group:n,carry(e){C=e,o.scale.x=e?-1:1},hand:e=>s.localToWorld(e.set(.15,.62,.05)),pose(e,t,n){w+=B.clamp(e-T,0,.1)*(4.2+t*3.6),T=e,wx.forEach(({x:n,y:r,z:i,late:a},o)=>{let s=w+a;_.position.set(n,r+.55+Math.sin(s)*.13*(.35+t*.65),i+Math.cos(s)*.05),_.rotation.set(Math.cos(s)*.17*(.3+t*.7),0,Math.sin(s*.5)*.03);let c=x(_,null,l,o);v.position.set(0,.12,.42),v.rotation.set(-Math.cos(s+.5)*.2*(.4+t*.6)+.06,Math.sin(e*.7+o)*.12,0);let d=x(v,c,u,o);o===5&&m.position.copy(S.set(0,.44,.6).applyMatrix4(d)),Tx.forEach(([e,n,r],i)=>{let a=Math.sin(s+r);y.position.set(e,-.14,n),y.rotation.set(-a*(.3+.62*t)-(n>0?.25:-.2)*t,0,0);let l=x(y,c,f,o*4+i);b.position.set(0,-.33,0),b.rotation.set((n>0?1:.8)*Math.max(0,Math.cos(s+r))*(.5+.85*t)+.12,0,0),x(b,l,p,o*4+i)})});for(let e of[l,u,f,p])e.instanceMatrix.needsUpdate=!0;a.rotation.set(Math.sin(e*1.7)*.03,0,Math.sin(e*1.15)*.05),a.position.y=Math.sin(e*1.7+1)*.06,o.rotation.set(Math.sin(e*2.1)*.04,Math.sin(e*.6)*.2*n,Math.sin(e*1.3)*.05),C?s.rotation.set(.15,0,-.62+Math.sin(e*1.9)*.07):s.rotation.set(.5*(1-n),0,B.lerp(-1.5,-.25+Math.sin(e*8.5)*.42,n));let r=0;for(let t of[-1,1]){let n=(n,r)=>r===0?B.lerp(t*.18,t*.5,Math.min(1,n*1.6)):r===1?1.2+a.position.y*(1-n)-Math.sin(n*Math.PI)*(.16+.06*Math.sin(e*9))+Math.sin(n*13-e*11)*.03+n*.12:.9+n*5.9;for(let e=0;e<14;e++)for(let t of[e,e+1])for(let e=0;e<3;e++)h[r++]=n(t/14,e)}g.geometry.attributes.position.needsUpdate=!0}}}function e5(e=260,n=.7){let[r,i]=[new Float32Array(e*3),new Float32Array(e*2).fill(-100)],a=new dt().setAttribute(`position`,new hn(r,3)).setAttribute(`born`,new hn(i,2)),o={uTime:{value:0},uHeight:{value:1},uSize:{value:n}},s=new fn(a,new t({uniforms:o,vertexShader:`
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
      }`,blending:2,transparent:!0,depthWrite:!1}));s.frustumCulled=!1,s.renderOrder=7;let c=new u;s.onBeforeRender=e=>o.uHeight.value=e.getDrawingBufferSize(c).y;let l=0;return{points:s,drop(t,n,o){for(let e=0;e<3;e++)r[l*3+e]=t.getComponent(e)+(Math.random()-.5)*2*n;i[l*2]=o,i[l*2+1]=Math.random(),l=(l+1)%e,a.attributes.position.needsUpdate=a.attributes.born.needsUpdate=!0},move:e=>o.uTime.value=e}}var t5=.62,n5=2/1.62,r5=e=>{let t=2/1.62,n=B.clamp(e,0,1);return n<t5?t*n:t*(n-(n-t5)**2/.76)},i5=7.5,a5=5,o5=1.15,s5=.4,c5=class{stops;group=new O;hit;guest=null;sleigh;trail=e5();gift;round=0;began=0;legs;last=-1;bank=0;heading=0;looped=-10;now=0;dropped=!1;constructor(e,t){this.stops=e,this.sleigh=Ex(t),this.sleigh.group.scale.setScalar(o5),this.hit=new d(new en(5,5,11),new ae({visible:!1})),this.hit.position.set(0,1,2.6),this.hit.userData.santa=!0,this.sleigh.group.add(this.hit);let n=new Tu(Cl).of(`paint`).box(.7,.6,.7,0,0,0,`#c62f36`).box(.12,.62,.72,0,0,0,G).box(.72,.62,.12,0,0,0,G).globe(.12,-.1,.68,0,G).globe(.12,.1,.68,0,G),r=t(hu(new re({vertexColors:!0,roughness:.6})));this.gift=n.build(r,r),this.gift.visible=!1,this.group.add(this.sleigh.group,this.trail.points,this.gift),this.plan()}plan(){let e=this.stops[this.round*3%this.stops.length],t=(e,t,n)=>new P(e,t,n),n=t(8,31,-58),r=t(e.x,e.top+2.6,e.z),i=this.round%2?-1:1;this.legs={stop:e,down:new vt([n,t(8-i*52,27,-36),t(8-i*62,24,8),t((e.x-i*40)/2,Math.max(19,e.top+8),Math.max(30,e.z+22)),t(e.x-i*7,e.top+5,e.z+5),r],!1,`centripetal`),off:new vt([r,t(e.x+i*8,e.top+5,e.z-2),t((e.x+i*52)/1.6,22,e.z/2+6),t(8+i*60,27,-20),t(8+i*34,31,-52),n],!1,`centripetal`),downFor:0,offFor:0},this.legs.downFor=this.legs.down.getLength()/i5*n5,this.legs.offFor=this.legs.off.getLength()/i5*n5,this.dropped=!1}greet(){this.now-this.looped>3.4&&(this.looped=this.now)}again(){this.began=this.now,this.plan()}get position(){return this.sleigh.group.position}carry(e){this.sleigh.carry(e)}hand(e){return this.sleigh.group.updateMatrixWorld(),this.sleigh.hand(e)}move(e){let t=this.sleigh.group;this.began||=e-9;let n=Math.min(.1,Math.max(0,e-this.now));this.now=e;let r=new P,i=1,a=B.smoothstep(Math.sin(e*.45),.25,.6),{down:o,off:s,downFor:c,offFor:l,stop:u}=this.legs,d=e-this.began,f=this.guest?.(t.position,r)||0;if(t.scale.setScalar(o5*(f||1)),f)a=1;else if(d<c){let e=r5(d/c);o.getPointAt(e,t.position),r.copy(t.position).add(o.getTangentAt(e)),i=B.lerp(s5,1,B.smoothstep(c-d,0,4))}else if(d<c+a5){let n=(d-c)/a5;t.position.copy(o.getPointAt(1)),t.position.y+=Math.sin(n*Math.PI*2)*Math.sin(n*Math.PI)*.45;let l=B.smootherstep(n,0,1);r.copy(o.getTangentAt(1)).lerp(s.getTangentAt(0),l).add(t.position),i=s5,a=1,this.deliver(n,u,e)}else{let n=1-r5(1-Math.min(1,(d-c-a5)/l));s.getPointAt(n,t.position),r.copy(t.position).add(s.getTangentAt(n)),i=B.lerp(s5,1,B.smoothstep(d-c-a5,0,3)),this.gift.visible=!1,n>=1&&(r.copy(t.position).add(s.getTangentAt(1)),this.round++,this.began=e,this.plan())}let p=Math.atan2(r.x-t.position.x,r.z-t.position.z),m=Math.atan2(Math.sin(p-this.heading),Math.cos(p-this.heading));this.heading=p,n&&(this.bank+=(B.clamp(-m/n*.55,-.42,.42)-this.bank)*Math.min(1,n*2.5)),t.lookAt(r),t.rotateZ(this.bank);let h=(e-this.looped)/2.8;if(h<1){let e=B.smootherstep(h,0,1)*Math.PI*2,n=new P(0,0,1).applyQuaternion(t.quaternion);t.position.addScaledVector(n,Math.sin(e)*5.5).add(new P(0,(1-Math.cos(e))*5.5,0)),t.rotateX(-e),a=1}this.sleigh.pose(e,i,a);let g=1/(h<1?85:20+i*34);for(e-this.last>1&&(this.last=e);this.last<e;)this.last+=g,t.updateMatrixWorld(),this.trail.drop(new P((Math.random()-.5)*1.2,.1,-1.4+(Math.random()<.3?5*Math.random():0)).applyMatrix4(t.matrixWorld),.35,e);this.trail.move(e)}deliver(e,t,n){let r=(e-.3)/.34;if(this.gift.visible=r>0&&r<1,this.gift.visible&&(this.gift.position.set(t.x,B.lerp(t.top+2.7,t.top-.3,r**1.7),t.z),this.gift.rotation.set(r*1.3,r*5,0),this.gift.scale.setScalar(1.15-.45*Math.max(0,r-.7)/.3)),r>=1&&!this.dropped){this.dropped=!0;for(let e=0;e<46;e++)this.trail.drop(new P(t.x,t.top+.5,t.z),1.3,n+Math.random()*.25)}}},l5=[{h:0,sky:1385020,fog:1385020,sun:0x9db4ea,sunPower:1,fill:8360912,fillPower:1.05},{h:5,sky:2043207,fog:2043207,sun:0x9fb4e0,sunPower:1,fill:8820684,fillPower:1.05},{h:6.5,sky:0xd9b7a0,fog:0xd9b7a0,sun:0xffc793,sunPower:2.4,fill:0xd6cfd0,fillPower:1.3},{h:9,sky:0xc4d6de,fog:0xc4d6de,sun:0xfff3df,sunPower:3.1,fill:0xdfe9ee,fillPower:1.7},{h:15.5,sky:0xc4d6de,fog:0xc4d6de,sun:0xfff3df,sunPower:3.1,fill:0xdfe9ee,fillPower:1.7},{h:17.9,sky:9274516,fog:9274516,sun:0xffc08a,sunPower:2.7,fill:0xaebbd6,fillPower:1.75},{h:18.5,sky:4672095,fog:4672095,sun:0xffa877,sunPower:1.5,fill:9411773,fillPower:1.3},{h:19.2,sky:1779524,fog:1779524,sun:0x9db4ea,sunPower:1,fill:8623568,fillPower:1.05},{h:24,sky:1385020,fog:1385020,sun:0x9db4ea,sunPower:1,fill:8360912,fillPower:1.05}],u5=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Colombo`,hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`});function d5(e=new Date){let t=u5.format(e),[n,r]=t.split(`:`).map(Number);return{text:t,hour:n+r/60}}var f5=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Colombo`,day:`numeric`,month:`numeric`,year:`numeric`});function p5(e=new Date){let[t,n,r]=f5.format(e).split(`/`).map(Number);return{day:t,month:n,year:r}}function m5(e){return e===`live`?d5().hour:{evening:18.05,day:11,night:21.5}[e]}var h5=e=>e>=18.5||e<6;function g5(e){let t=l5.findIndex(t=>t.h>e),n=l5[t===-1?l5.length-1:t],r=l5[Math.max(0,(t===-1?l5.length:t)-1)],i=n.h===r.h?0:(e-r.h)/(n.h-r.h),a=(e,t)=>new z(e).lerp(new z(t),i),o=h5(e),s=B.clamp((e-6)/12.5,0,1),c=o?new P(-40,80,45):new P(Math.cos(s*Math.PI)*90,30+Math.sin(s*Math.PI)*70,48),l=B.smoothstep(e,16.6,18.2),u=1-B.smoothstep(e,5.6,7);return{sky:a(r.sky,n.sky),sun:a(r.sun,n.sun),sunPower:B.lerp(r.sunPower,n.sunPower,i),fill:a(r.fill,n.fill),fillPower:B.lerp(r.fillPower,n.fillPower,i),sunAt:c,glow:Math.max(l,u)}}function _5(e=new Date){let{month:t,day:n}=p5(e);return t===12||t===1&&n<=6}var v5=`#1f5f3c`,y5=`#2f7a4b`,b5=`#f4f7fb`,x5=`#dcb863`,S5=[`#d8322f`,`#e8b53a`,`#3f7fd0`,`#c9417f`,`#f1ede0`],C5=[0xff4f4f,0xffc24a,5628042,5941759,0xff7ac8],w5={x:-3.2,z:4,tall:9.4,wide:2.9},T5={x:3,z:4.9,size:1.45};function E5(e,t,n,r,i=!0){let a=t*.1;e.of(`wood`).cylinder(n*.08,n*.11,a*1.6,0,0,0,W,10).of(`leaf`);for(let i=0;i<r;i++){let o=i/r,s=a+(t-a)*o,c=n*(1-o)**.92,l=(t-a)/r*1.75;e.at(0,s,0,i*23,e=>{e.of(`leaf`).cylinder(c*.3,c*.9,Math.min(l,t-s),0,0,0,i%2?v5:`#1b5636`,13);let r=Math.round(9+13*(1-o));for(let t=0;t<r;t++){let i=t/r*Math.PI*2,[a,s]=[Math.cos(i),Math.sin(i)];e.rod([a*c*.62,l*.36,s*c*.62],[a*c*1.08,-l*.07,s*c*1.08],n*.085*(1-o*.5),t%2?y5:v5,.01,5)}})}if(i)for(let i=0;i<r*6;i++){let o=(i+.5)/(r*6),s=i*2.4,c=n*(1-o)**.92*.93+n*.03;e.of(`gloss`).globe(n*.055,Math.cos(s)*c,a+(t-a)*o+t*.02,Math.sin(s)*c,S5[i%S5.length])}e.of()}function e7(e,t,n,r,i,a){e.of(`gloss`);for(let o=0;o<5;o++){let s=Math.PI/2+o*Math.PI*2/5;e.rod([n,r,i],[n+Math.cos(s)*t,r+Math.sin(s)*t,i],t*.3,a,.01,6)}e.of()}function t7(e,t,n,r,i,a,o,s){e.at(t,0,n,s,e=>{e.of(`paint`).box(r,i,r,0,0,0,a).box(r*.16,i+.02,r+.02,0,0,0,o).box(r+.02,i+.02,r*.16,0,0,0,o);for(let t of[-1,1])e.globe(r*.13,t*r*.13,i+r*.1,0,o);e.of()})}function n7(e,t,n,r,i,a,o=0){e.at(t,o,n,i,e=>{let t=e=>e*r;e.of(`paint`).globe(t(.62),0,t(.5),0,b5).globe(t(.45),0,t(1.32),0,b5).globe(t(.32),0,t(1.95),0,b5);for(let n of[1.12,1.34,1.56])e.globe(t(.045),0,t(n),t(.44-Math.abs(n-1.32)*.28),K);for(let n of[-1,1])e.globe(t(.045),t(n*.11),t(2.03),t(.29),K),e.of(`wood`).rod([t(n*.36),t(1.45),0],[t(n*.95),t(1.85),t(.1)],t(.035),W,t(.02),6).rod([t(n*.78),t(1.74),t(.07)],[t(n*.8),t(1.98),t(.1)],t(.02),W,t(.012),5).of(`paint`);e.rod([0,t(1.94),t(.28)],[0,t(1.9),t(.62)],t(.06),`#e8792b`,.004,8),e.of(`fabric`).cylinder(t(.33),t(.35),t(.15),0,t(1.62),0,a,18).box(t(.15),t(.5),t(.07),t(.2),t(1.2),t(.38),a),e.of(`paint`).cylinder(t(.42),t(.42),t(.05),0,t(2.18),0,K,18).cylinder(t(.25),t(.27),t(.4),0,t(2.2),0,K,18).cylinder(t(.275),t(.275),t(.08),0,t(2.23),0,a,18).of()})}function r7(e,t,n,r,i,a,o,s=`hood`,c=0){e.at(t,c,n,r,e=>{let t=e=>e*i;if(e.of(`fabric`).turned([[0,0],[.24,0],[.22,.12],[.15,.5],[.16,.72],[.09,.8],[0,.82]].map(([e,n])=>[t(e),t(n)]),0,0,0,a,14),e.turned([[.25,.02],[.2,.35],[.185,.72],[.08,.81]].map(([e,n])=>[t(e),t(n)]),0,0,t(-.035),o,14),e.of(`paint`).globe(t(.105),0,t(.89),t(.01),`#c48a62`),(s===`veil`||s===`hood`)&&e.of(`fabric`).globe(t(.125),0,t(.915),t(-.035),o),s===`crown`&&e.of(`metal`).cylinder(t(.12),t(.1),t(.1),0,t(.96),0,G,10).of(`gloss`).box(t(.13),t(.11),t(.11),0,t(.5),t(.2),G),s===`angel`){for(let n of[-1,1])e.of(`paint`).pillow(t(.42),t(.62),t(.06),n*t(.27),t(.62),t(-.12),q,0,.5);e.of(`metal`).cylinder(t(.13),t(.13),t(.02),0,t(1.05),0,G,16)}else for(let n of[-1,1])e.of(`fabric`).rod([n*t(.14),t(.68),0],[n*t(.05),t(.52),t(.19)],t(.045),a,t(.04),8);e.of()})}function i7(e,t,n,r,i,a,o){e.at(t,0,n,r,e=>{let t=e=>e*i;e.of(`fabric`).pillow(t(.46),t(.5),t(1),0,t(.62),0,a,0,.5);for(let n of[-1,1])for(let r of[-1,1])e.rod([n*t(.14),0,r*t(.32)],[n*t(.14),t(.45),r*t(.3)],t(.05),o===`sheep`?K:a,t(.07),7);e.rod([0,t(.75),t(.42)],[0,t(1),t(.62)],t(.15),a,t(.12),9).pillow(t(.25),t(.27),t(.44),0,t(1.02),t(.76),o===`sheep`?K:a,.25,.5);for(let n of[-1,1])o===`ox`?e.of(`paint`).rod([n*t(.1),t(1.13),t(.62)],[n*t(.27),t(1.3),t(.66)],t(.035),q,.004,6).of(`fabric`):e.rod([n*t(.08),t(1.12),t(.6)],[n*t(o===`donkey`?.13:.2),t(o===`donkey`?1.42:1.08),t(.55)],t(.045),a,t(.015),6);e.of()})}function a7(e){e.of(`stone`).soft(4.7,.16,3.3,0,0,.25,`#b9a37c`,.3).of(`wood`);for(let t of[-1.75,1.75])for(let n of[-.95,.75])e.rod([t,.1,n],[t,1.75,n],.075,W);for(let t=0;t<9;t++)e.box(.36,1.62+t%2*.05,.05,-1.6+t*.4,.12,-.98,t%3?U:W);for(let t of[-1.75,1.75])for(let n=0;n<3;n++)e.box(.05,.3,1.6,t,.2+n*.36,-.1,n%2?U:W);e.box(3.7,.1,.1,0,1.72,.75,W);for(let t of[-1,1])for(let n=0;n<9;n++)e.of(`fabric`).tilted(.46,.1,1.42,-1.92+n*.48,2.12+n%2*.025,-.1+t*.6,t*.62,n%2?x5:`#c9a352`);e.of(`fabric`).rod([-2.15,2.52,-.1],[2.15,2.52,-.1],.09,`#b98f42`);for(let t=0;t<40;t++)e.of(`leaf`).fronds(3,.22,.025,(e.random()-.5)*3.4,.17,(e.random()-.35)*1.9,x5,.6);e.at(0,.16,.42,0,e=>{e.of(`wood`).tilted(.72,.28,.04,0,.36,.17,.4,U).tilted(.72,.28,.04,0,.36,-.17,-.4,U);for(let t of[-.3,.3])e.rod([t,0,-.2],[t,.4,.16],.03,W).rod([t,0,.2],[t,.4,-.16],.03,W);e.of(`fabric`).pillow(.7,.18,.34,0,.4,0,x5,0,.5).pillow(.42,.16,.2,.05,.52,0,`#ffffff`,0,.6).of(`paint`).globe(.085,-.2,.58,0,`#d39a72`).of()}),r7(e,-.62,.3,50,1.05,`#f3eee2`,`#3a73c4`,`veil`,.16),r7(e,.66,.22,-50,1.28,`#8a6a48`,`#6a4a30`,`hood`,.16),i7(e,-1.2,-.42,40,.8,`#8c5a38`,`ox`),i7(e,1.22,-.45,-40,.8,`#8f8d8c`,`donkey`),r7(e,-1.75,1.35,120,1.15,`#a9713f`,`#5f7f45`),e.of(`wood`).tube([[-1.5,.1,1.55],[-1.5,1.25,1.55],[-1.42,1.42,1.55],[-1.32,1.34,1.55]],.025,W).of(),i7(e,-.95,1.5,65,.55,q,`sheep`),i7(e,-2.1,.5,60,.48,q,`sheep`),r7(e,1.25,1.35,-130,1.2,`#b5322c`,`#7d2a78`,`crown`),r7(e,1.75,1.05,-115,1.2,`#2f7f6d`,`#c9973a`,`crown`),r7(e,2.15,.6,-100,1.2,`#35509a`,`#a8432f`,`crown`),r7(e,0,.45,0,.72,q,`#f4e3b4`,`angel`,2.5),e7(e,.42,0,3.75,-.1,`#ffd35a`)}function o7(e,t){let n=new O;n.position.copy(e),n.rotation.y=B.degToRad(t+10);let r=mx(hu(new re({vertexColors:!0,roughness:.6})),.2),i=e=>{let t=new Tu(Cl).of(`paint`);return e(t),t.build(r,r)},a=i(e=>{e.box(1.12,.2,1.12,0,0,0,`#b3262d`).box(.18,.21,1.14,0,0,0,G).box(1.14,.21,.18,0,0,0,G);for(let t of[0,1,2,3])e.at(0,.2,0,t*90+45,e=>e.tube([[0,0,0],[.2,.2,0],[.4,.1,0],[.2,.02,0],[0,0,0]],.045,G))});n.add(i(e=>e.box(1,.75,1,0,0,0,`#c8323a`).box(.18,.76,1.02,0,0,0,G).box(1.02,.76,.18,0,0,0,G).box(.9,.02,.9,0,.75,0,`#ffe7a8`)),a);let o=e5(120,.42),s=new O;s.add(n,o.points);let c=0,l=-100;return{group:s,at:e.clone().setY(.6),open(){l=c;for(let t=0;t<70;t++)o.drop(e.clone().add(new P(0,.9+Math.random()*1.6,0)),.55,c+.15+Math.random()*.9)},move(e){c=e,o.move(e);let t=e-l,n=B.smootherstep(t,0,1.5),r=l<0||t<0?Math.max(0,Math.sin(e*1.3))**14*Math.sin(e*34)*.03:0;a.position.set(n*.92,.75+Math.sin(n*Math.PI)*1.5-n*.42,n*.1),a.rotation.set(0,n*5.4,r-n*1.05)}}}function s7(){let e=new Float32Array((_u?800:1500)*3),n=new Tu;for(let t=0;t<e.length;t++)e[t]=n.random();let r=new dt().setAttribute(`position`,new hn(e,3)),i={uTime:{value:0},uMiddle:{value:new P},uHeight:{value:1},uShare:{value:1},uTone:{value:new z(1,1,1)}},a=new u,o=new O,s=[0,1].map(()=>{let e={uBox:{value:100},uPart:{value:1}},n=new fn(r,new t({uniforms:{...i,...e},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1}));return n.frustumCulled=!1,n.renderOrder=6,n.onBeforeRender=e=>i.uHeight.value=e.getDrawingBufferSize(a).y,o.add(n),{points:n,own:e}});return{flakes:o,u:i,reach:e=>{let t=Math.log2(B.clamp(e*1.5,26,230)/26),n=Math.floor(t),r=t-n;s.forEach(({points:e,own:t},i)=>{let a=(n&1)===i?n:n+1;t.uBox.value=26*2**a;let o=a===n?1-r:r;t.uPart.value=Math.sqrt(o),e.visible=o>.01})}}}function c7(e,t){let n=e.find(e=>e.id===`clock-tower`);if(!_5()||!n)return null;let r=new O,i=[],a=[],o=mx(hu(new re({vertexColors:!0,roughness:.8})),.55),s=e=>{let t=new Tu(Cl);return e(t),t.build(o,o)},c=(e,t)=>{let n=s(t);return n.position.set(e.position[0],.1,e.position[1]),n.rotation.y=B.degToRad(e.turn),r.add(n),n.updateMatrixWorld(),(e,t,r)=>new P(e,t,r).applyMatrix4(n.matrixWorld)},{x:l,z:u,tall:d,wide:f}=w5,p=c(n,e=>{e.at(l,0,u,0,e=>{e.of(`stone`).cylinder(1.5,1.6,.28,0,0,0,`#a8362e`,24).of(),E5(e,d,f,9),e7(e,.75,0,d+.5,0,`#ffcf4a`);for(let[t,n,r,i,a,o,s]of[[-1.5,2.2,.8,.6,`#c62f36`,G,12],[-.6,2.6,.6,.75,`#2f7a4b`,q,-14],[.6,2.6,.85,.5,`#e8b53a`,`#c62f36`,24],[1.6,2.1,.7,.7,`#3f6fc0`,q,-8],[2.4,1.2,.6,.45,`#c9417f`,G,30],[-2.4,1.3,.65,.5,q,`#c62f36`,5]])t7(e,t,n,r,i,a,o,s)}),e.at(T5.x,0,T5.z,6,e=>{e.scaled(T5.size,a7)}),n7(e,-.45,6.9,.95,4,`#c62f36`),n7(e,-1.5,7.3,.62,16,`#2f7a4b`),n7(e,-6.7,1.6,1,-25,`#3f6fc0`)});for(let e=0;e<110;e++){let t=(e+.5)/110,n=f*(1-t)**.92+.12,r=t*Math.PI*2*8,i=p(l+Math.cos(r)*n,d*.1+d*.9*t+.1,u+Math.sin(r)*n);a.push([i.x,i.y,i.z,.85,C5[e%C5.length],4])}let m=p(l,d+.5,u+.1);a.push([m.x,m.y,m.z,4.5,0xffd35a,4]);let h=p(l,0,u+1.5);i.push([h.x,h.z,8,0xffb648,.5]);let g=p(T5.x,.1+3.75*T5.size,T5.z);a.push([g.x,g.y,g.z,2.6,0xffe08a]);let _=p(T5.x+.05,1.3,T5.z+.7);a.push([_.x,_.y,_.z,1.1,0xffb860]),i.push([_.x,_.z,5.5,0xffa23c,.5]);let v=o7(p(.55,.02,7.15),n.turn);r.add(v.group);let y=e.find(e=>e.id===`home`);if(y){let e=c(y,e=>n7(e,-1.1,4.7,.72,10,`#c62f36`,.1)),t=(t,n)=>{let r=Math.round(Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2])/.42);for(let i=0;i<=r;i++){let o=i/r,s=e(t[0]+(n[0]-t[0])*o,t[1]+(n[1]-t[1])*o-i%2*.12,t[2]+(n[2]-t[2])*o);a.push([s.x,s.y,s.z,.6,C5[i%C5.length],1])}};t([-6,6.12,2.74],[.4,6.12,2.74]),t([-6.06,6.2,2.6],[-6.06,8.55,-1.6]),t([.48,6.2,2.6],[.48,8.55,-1.6]),t([0,4,1.98],[5.4,4,1.98])}let b=new c5([`home`,`school`,`cinema`,`coffee-shop`,`museum`,`lab`,`station`,`offices`,`university`].flatMap(n=>{let r=e.find(e=>e.id===n),i=r&&t(n);return r&&i?[{x:r.position[0],z:r.position[1],top:i}]:[]}),e=>mx(e,0,.55));r.add(b.group);let{flakes:x,u:S,reach:C}=s7();return r.add(x),{group:r,spots:i,sparks:a,santa:b,gift:v,tree:new _n(p(l,0,u),p(l,d,u)),crib:p(T5.x,1.6,T5.z),move(e){S.uTime.value=e,v.move(e),b.move(e)},follow(e,t,n,r,i){S.uShare.value=i,x.visible=!n,C(e.distanceTo(t)),S.uMiddle.value.copy(t).setY(0),S.uTone.value.setRGB(1-r*.12,1-r*.08,1)}}}export{hm as $,m0 as A,wp as At,r_ as B,ul as Bt,a4 as C,Cp as Ct,o4 as D,tm as Dt,s4 as E,yp as Et,C1 as F,Cu as Ft,Eg as G,o_ as H,a0 as I,wu as It,nh as J,Tg as K,i1 as L,vu as Lt,y0 as M,Cd as Mt,b0 as N,_u as Nt,e4 as O,rp as Ot,v0 as P,Tu as Pt,np as Q,d1 as R,hu as Rt,l4 as S,Ed as St,c4 as T,vp as Tt,c_ as U,l_ as V,Cg as W,fp as X,yf as Y,mp as Z,f3 as _,tp as _t,m5 as a,rf as at,n4 as b,lp as bt,Ex as c,rm as ct,mx as d,pp as dt,lm as et,ox as f,gp as ft,f4 as g,ep as gt,d4 as h,Ef as ht,d5 as i,om as it,_0 as j,xm as jt,Ev as k,ip as kt,e5 as l,Td as lt,m4 as m,hp as mt,_5 as n,um as nt,h5 as o,am as ot,lb as p,_p as pt,wm as q,p5 as r,gm as rt,g5 as s,bf as st,c7 as t,bm as tt,bx as u,dp as ut,p3 as v,op as vt,i4 as w,bp as wt,r4 as x,sp as xt,m3 as y,cp as yt,n_ as z,ai as zt};