(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,95714,a=>{"use strict";let b,c;var d=a.i(43476),e=a.i(71645),f=a.i(90072),g=a.i(75056),h=a.i(98903),i=a.i(38408),j=a.i(31067),k=f,l=f;let m=new l.VQ,n=new l.cE;class o extends l.Kx{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new l.ki([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new l.ki([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(a){let b=this.attributes.instanceStart,c=this.attributes.instanceEnd;return void 0!==b&&(b.applyMatrix4(a),c.applyMatrix4(a),b.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(a){let b;a instanceof Float32Array?b=a:Array.isArray(a)&&(b=new Float32Array(a));let c=new l.hC(b,6,1);return this.setAttribute("instanceStart",new l.Zq(c,3,0)),this.setAttribute("instanceEnd",new l.Zq(c,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(a,b=3){let c;a instanceof Float32Array?c=a:Array.isArray(a)&&(c=new Float32Array(a));let d=new l.hC(c,2*b,1);return this.setAttribute("instanceColorStart",new l.Zq(d,b,0)),this.setAttribute("instanceColorEnd",new l.Zq(d,b,b)),this}fromWireframeGeometry(a){return this.setPositions(a.attributes.position.array),this}fromEdgesGeometry(a){return this.setPositions(a.attributes.position.array),this}fromMesh(a){return this.fromWireframeGeometry(new l.nw(a.geometry)),this}fromLineSegments(a){let b=a.geometry;return this.setPositions(b.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new l.VQ);let a=this.attributes.instanceStart,b=this.attributes.instanceEnd;void 0!==a&&void 0!==b&&(this.boundingBox.setFromBufferAttribute(a),m.setFromBufferAttribute(b),this.boundingBox.union(m))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new l.L0),null===this.boundingBox&&this.computeBoundingBox();let a=this.attributes.instanceStart,b=this.attributes.instanceEnd;if(void 0!==a&&void 0!==b){let c=this.boundingSphere.center;this.boundingBox.getCenter(c);let d=0;for(let e=0,f=a.count;e<f;e++)n.fromBufferAttribute(a,e),d=Math.max(d,c.distanceToSquared(n)),n.fromBufferAttribute(b,e),d=Math.max(d,c.distanceToSquared(n));this.boundingSphere.radius=Math.sqrt(d),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(a){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(a)}}var p=f,q=a.i(8560),r=a.i(31497);class s extends p.Zg{constructor(a){super({type:"LineMaterial",uniforms:p.SP.clone(p.SP.merge([q.O.common,q.O.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new p.wq(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${r.f>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(a){this.uniforms.diffuse.value=a}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(a){!0===a?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(a){this.uniforms.linewidth.value=a}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(a){!!a!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===a?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(a){this.uniforms.dashScale.value=a}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(a){this.uniforms.dashSize.value=a}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(a){this.uniforms.dashOffset.value=a}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(a){this.uniforms.gapSize.value=a}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(a){this.uniforms.opacity.value=a}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(a){this.uniforms.resolution.value.copy(a)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(a){!!a!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===a?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(a)}}let t=r.f>=125?"uv1":"uv2",u=new k.$i,v=new k.cE,w=new k.cE,x=new k.$i,y=new k.$i,z=new k.$i,A=new k.cE,B=new k.nd,C=new k._i,D=new k.cE,E=new k.VQ,F=new k.L0,G=new k.$i;function H(a,b,d){return G.set(0,0,-b,1).applyMatrix4(a.projectionMatrix),G.multiplyScalar(1/G.w),G.x=c/d.width,G.y=c/d.height,G.applyMatrix4(a.projectionMatrixInverse),G.multiplyScalar(1/G.w),Math.abs(Math.max(G.x,G.y))}class I extends k.kE{constructor(a=new o,b=new s({color:0xffffff*Math.random()})){super(a,b),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let a=this.geometry,b=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=new Float32Array(2*b.count);for(let a=0,e=0,f=b.count;a<f;a++,e+=2)v.fromBufferAttribute(b,a),w.fromBufferAttribute(c,a),d[e]=0===e?0:d[e-1],d[e+1]=d[e]+v.distanceTo(w);let e=new k.hC(d,2,1);return a.setAttribute("instanceDistanceStart",new k.Zq(e,1,0)),a.setAttribute("instanceDistanceEnd",new k.Zq(e,1,1)),this}raycast(a,d){let e,f,g=this.material.worldUnits,h=a.camera;null!==h||g||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let i=void 0!==a.params.Line2&&a.params.Line2.threshold||0;b=a.ray;let j=this.matrixWorld,l=this.geometry,m=this.material;if(c=m.linewidth+i,null===l.boundingSphere&&l.computeBoundingSphere(),F.copy(l.boundingSphere).applyMatrix4(j),g)e=.5*c;else{let a=Math.max(h.near,F.distanceToPoint(b.origin));e=H(h,a,m.resolution)}if(F.radius+=e,!1!==b.intersectsSphere(F)){if(null===l.boundingBox&&l.computeBoundingBox(),E.copy(l.boundingBox).applyMatrix4(j),g)f=.5*c;else{let a=Math.max(h.near,E.distanceToPoint(b.origin));f=H(h,a,m.resolution)}E.expandByScalar(f),!1!==b.intersectsBox(E)&&(g?function(a,d){let e=a.matrixWorld,f=a.geometry,g=f.attributes.instanceStart,h=f.attributes.instanceEnd,i=Math.min(f.instanceCount,g.count);for(let f=0;f<i;f++){C.start.fromBufferAttribute(g,f),C.end.fromBufferAttribute(h,f),C.applyMatrix4(e);let i=new k.cE,j=new k.cE;b.distanceSqToSegment(C.start,C.end,j,i),j.distanceTo(i)<.5*c&&d.push({point:j,pointOnLine:i,distance:b.origin.distanceTo(j),object:a,face:null,faceIndex:f,uv:null,[t]:null})}}(this,d):function(a,d,e){let f=d.projectionMatrix,g=a.material.resolution,h=a.matrixWorld,i=a.geometry,j=i.attributes.instanceStart,l=i.attributes.instanceEnd,m=Math.min(i.instanceCount,j.count),n=-d.near;b.at(1,z),z.w=1,z.applyMatrix4(d.matrixWorldInverse),z.applyMatrix4(f),z.multiplyScalar(1/z.w),z.x*=g.x/2,z.y*=g.y/2,z.z=0,A.copy(z),B.multiplyMatrices(d.matrixWorldInverse,h);for(let d=0;d<m;d++){if(x.fromBufferAttribute(j,d),y.fromBufferAttribute(l,d),x.w=1,y.w=1,x.applyMatrix4(B),y.applyMatrix4(B),x.z>n&&y.z>n)continue;if(x.z>n){let a=x.z-y.z,b=(x.z-n)/a;x.lerp(y,b)}else if(y.z>n){let a=y.z-x.z,b=(y.z-n)/a;y.lerp(x,b)}x.applyMatrix4(f),y.applyMatrix4(f),x.multiplyScalar(1/x.w),y.multiplyScalar(1/y.w),x.x*=g.x/2,x.y*=g.y/2,y.x*=g.x/2,y.y*=g.y/2,C.start.copy(x),C.start.z=0,C.end.copy(y),C.end.z=0;let i=C.closestPointToPointParameter(A,!0);C.at(i,D);let m=k.rB.lerp(x.z,y.z,i),o=m>=-1&&m<=1,p=A.distanceTo(D)<.5*c;if(o&&p){C.start.fromBufferAttribute(j,d),C.end.fromBufferAttribute(l,d),C.start.applyMatrix4(h),C.end.applyMatrix4(h);let c=new k.cE,f=new k.cE;b.distanceSqToSegment(C.start,C.end,f,c),e.push({point:f,pointOnLine:c,distance:b.origin.distanceTo(f),object:a,face:null,faceIndex:d,uv:null,[t]:null})}}}(this,h,d))}}onBeforeRender(a){let b=this.material.uniforms;b&&b.resolution&&(a.getViewport(u),this.material.uniforms.resolution.value.set(u.z,u.w))}}class J extends o{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(a){let b=a.length-3,c=new Float32Array(2*b);for(let d=0;d<b;d+=3)c[2*d]=a[d],c[2*d+1]=a[d+1],c[2*d+2]=a[d+2],c[2*d+3]=a[d+3],c[2*d+4]=a[d+4],c[2*d+5]=a[d+5];return super.setPositions(c),this}setColors(a,b=3){let c=a.length-b,d=new Float32Array(2*c);if(3===b)for(let e=0;e<c;e+=b)d[2*e]=a[e],d[2*e+1]=a[e+1],d[2*e+2]=a[e+2],d[2*e+3]=a[e+3],d[2*e+4]=a[e+4],d[2*e+5]=a[e+5];else for(let e=0;e<c;e+=b)d[2*e]=a[e],d[2*e+1]=a[e+1],d[2*e+2]=a[e+2],d[2*e+3]=a[e+3],d[2*e+4]=a[e+4],d[2*e+5]=a[e+5],d[2*e+6]=a[e+6],d[2*e+7]=a[e+7];return super.setColors(d,b),this}fromLine(a){let b=a.geometry;return this.setPositions(b.attributes.position.array),this}}class K extends I{constructor(a=new J,b=new s({color:0xffffff*Math.random()})){super(a,b),this.isLine2=!0,this.type="Line2"}}let L=e.forwardRef(function({points:a,color:b=0xffffff,vertexColors:c,linewidth:d,lineWidth:g,segments:h,dashed:k,...l},m){var n,p;let q=(0,i.f)(a=>a.size),r=e.useMemo(()=>h?new I:new K,[h]),[t]=e.useState(()=>new s),u=(null==c||null==(n=c[0])?void 0:n.length)===4?4:3,v=e.useMemo(()=>{let d=h?new o:new J,e=a.map(a=>{let b=Array.isArray(a);return a instanceof f.cE||a instanceof f.$i?[a.x,a.y,a.z]:a instanceof f.wq?[a.x,a.y,0]:b&&3===a.length?[a[0],a[1],a[2]]:b&&2===a.length?[a[0],a[1],0]:a});if(d.setPositions(e.flat()),c){b=0xffffff;let a=c.map(a=>a instanceof f.Es?a.toArray():a);d.setColors(a.flat(),u)}return d},[a,h,c,u]);return e.useLayoutEffect(()=>{r.computeLineDistances()},[a,r]),e.useLayoutEffect(()=>{k?t.defines.USE_DASH="":delete t.defines.USE_DASH,t.needsUpdate=!0},[k,t]),e.useEffect(()=>()=>{v.dispose(),t.dispose()},[v]),e.createElement("primitive",(0,j.f)({object:r,ref:m},l),e.createElement("primitive",{object:v,attach:"geometry"}),e.createElement("primitive",(0,j.f)({object:t,attach:"material",color:b,vertexColors:!!c,resolution:[q.width,q.height],linewidth:null!=(p=null!=d?d:g)?p:1,dashed:k,transparent:4===u},l)))});var M=a.i(30297),N=a.i(90004),O=a.i(92959),P=a.i(41687);let Q=new f.cE(.66,.44,.74).normalize();function R({texture:a,width:b,height:c,strips:g}){let h=(0,e.useMemo)(()=>{let a=[];for(let d of g){let e=Math.max(d.c-d.w/2,-c/2),g=Math.min(d.c+d.w/2,c/2);if(g-e<.002)continue;let h=new f.CQ(b,g-e),i=h.attributes.uv,j=(e+c/2)/c,k=(g+c/2)/c;for(let a=0;a<i.count;a++)i.setY(a,i.getY(a)>.5?k:j);i.needsUpdate=!0,a.push({geo:h,y:(e+g)/2})}return a},[g,b,c]);return(0,e.useEffect)(()=>()=>h.forEach(a=>a.geo.dispose()),[h]),(0,d.jsx)(d.Fragment,{children:h.map((b,c)=>(0,d.jsx)("mesh",{geometry:b.geo,position:[0,b.y,0],children:(0,d.jsx)("meshStandardMaterial",{map:a,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4})},c))})}function S({from:a,to:b,tick:c,getEl:e}){let f=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],g=(a,b)=>[a[0]+c[0]*b,a[1]+c[1]*b,a[2]+c[2]*b],h="#d9a66d";return(0,d.jsxs)("group",{children:[(0,d.jsx)(L,{points:[a,b],color:h,lineWidth:1.2,transparent:!0,opacity:.9}),(0,d.jsx)(L,{points:[g(a,-1),g(a,1)],color:h,lineWidth:1.2}),(0,d.jsx)(L,{points:[g(b,-1),g(b,1)],color:h,lineWidth:1.2}),(0,d.jsx)(O.N,{position:f,getEl:e})]})}function T({config:a,showDims:b,zoomEnabled:c,autoRotate:g,touch:j,api:k,labels:l}){var m;let n,o=a.width/100,p=a.height/100,q=a.depth/100,r=(0,e.useMemo)(()=>(0,N.Z)({W:o,H:p,D:q,slatW:.085,gap:a.slatGap/1e3,closed:a.closed,lid:a.lid}),[o,p,q,a.slatGap,a.closed,a.lid]),s=(m=a.brandText,n=(0,e.useMemo)(()=>{let a=document.createElement("canvas");a.width=1024,a.height=320;let b=a.getContext("2d");if(b){let a=getComputedStyle(document.documentElement).getPropertyValue("--font-geist").trim()||"Arial Narrow",c="rgba(36, 20, 9, 0.9)";b.strokeStyle=c,b.lineWidth=9,b.strokeRect(14,14,996,292),b.lineWidth=3,b.strokeRect(32,32,960,256),b.fillStyle=c,b.textAlign="center",b.textBaseline="middle";let d=(m.trim()||"YOUR LOGO").toUpperCase().slice(0,22),e=190;do b.font=`800 ${e}px ${a}, "Arial Narrow", Arial, sans-serif`,e-=6;while(b.measureText(d).width>880&&e>40)b.fillText(d,512,166);let f=(0,P.a)(77*d.length+5);b.globalCompositeOperation="destination-out";for(let a=0;a<1500;a++)b.globalAlpha=.5*f(),b.fillRect(1024*f(),320*f(),1+7*f(),1+2*f())}let c=new f.Nk(a);return c.colorSpace=f.nj,c.anisotropy=8,c},[m]),(0,e.useEffect)(()=>()=>n.dispose(),[n]),n),t=(0,e.useRef)(null),u=(0,e.useRef)(null),v=(0,i.f)(a=>a.camera),w=(0,i.f)(a=>a.gl.domElement),x=(0,i.f)(a=>a.events.connected);(0,e.useEffect)(()=>{let a=j?"pan-y":"none";w.style.setProperty("touch-action",a),x?.style.setProperty("touch-action",a)},[w,x,j]);let y=r.body,z=r.bounds.h,A=1.5+2.35*Math.max(o,1.15*z,q);(0,e.useImperativeHandle)(k,()=>({reset:()=>{u.current=Q.clone().multiplyScalar(A)},zoom:a=>{let b=f.rB.clamp(v.position.length()*a,1.3,7);u.current=v.position.clone().setLength(b)}}),[v,A]),(0,e.useEffect)(()=>{u.current=v.position.clone().setLength(A)},[A,v]),(0,h.f)((a,b)=>{u.current&&(v.position.lerp(u.current,1-Math.exp(-6*Math.min(b,.05))),.015>v.position.distanceTo(u.current)&&(u.current=null),t.current?.update())});let B="lid"!==a.brandFace||a.lid?a.brandFace:"front",C=null;if(a.brand)if("lid"===B){let a=Math.min(.66*o,.72*q*3.2),b=r.parts.filter(a=>"lid"===a.group).map(a=>({c:-a.pos[2],w:a.size[1]}));C=(0,d.jsx)("group",{position:[0,y.y0+p+y.t+.0012,0],rotation:[-Math.PI/2,0,0],children:(0,d.jsx)(R,{texture:s,width:a,height:a/3.2,strips:b})})}else{let a=Math.min(.68*("front"===B?o:q),.62*p*3.2),b=a/3.2,c=y.y0+p/2,e="front"===B?"front":"right",f=r.parts.filter(a=>a.group===e).map(a=>({c:a.pos[1]-c,w:a.size[1]}));C="front"===B?(0,d.jsx)("group",{position:[0,c,q/2+.0012],children:(0,d.jsx)(R,{texture:s,width:a,height:b,strips:f})}):(0,d.jsx)("group",{position:[o/2+.0012,c,0],rotation:[0,Math.PI/2,0],children:(0,d.jsx)(R,{texture:s,width:a,height:b,strips:f})})}return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("group",{position:[0,-z/2,0],children:[(0,d.jsx)(O.f,{parts:r.parts,tone:a.tone}),C,(0,d.jsx)(O.F,{y:-.003,scale:3.4*Math.max(o,q),opacity:.6}),b&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(S,{from:[-o/2,0,q/2+.07],to:[o/2,0,q/2+.07],tick:[0,0,.022],getEl:()=>l.current?.[0]??null}),(0,d.jsx)(S,{from:[o/2+.07,0,q/2],to:[o/2+.07,0,-q/2],tick:[.022,0,0],getEl:()=>l.current?.[1]??null}),(0,d.jsx)(S,{from:[-o/2-.07,0,q/2],to:[-o/2-.07,p,q/2],tick:[.022,0,0],getEl:()=>l.current?.[2]??null})]})]}),(0,d.jsx)(M.f,{ref:t,makeDefault:!0,enablePan:!1,enableZoom:c,enableDamping:!0,dampingFactor:.08,minDistance:1.3,maxDistance:7,maxPolarAngle:.62*Math.PI,rotateSpeed:j?.7:1,autoRotate:g,autoRotateSpeed:.7,onStart:()=>{u.current=null}})]})}a.s(["default",0,function({config:a,showDims:b,zoomEnabled:c,autoRotate:f,active:h,touch:i,api:j}){let k=(0,e.useRef)([]),l=[`W ${a.width} cm`,`D ${a.depth} cm`,`H ${a.height} cm`];return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(g.f,{shadows:!0,dpr:[1,1.75],frameloop:h?"always":"never",camera:{fov:30,position:[2.3,1.55,2.6],near:.05,far:50},gl:{antialias:!0,alpha:!0,powerPreference:"high-performance"},children:(0,d.jsxs)(e.Suspense,{fallback:null,children:[(0,d.jsx)(O.s,{shadowSize:2}),(0,d.jsx)(T,{config:a,showDims:b,zoomEnabled:c,autoRotate:f,touch:i,api:j,labels:k})]})}),(0,d.jsx)("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-300",style:{opacity:+!!b},children:l.map((a,b)=>(0,d.jsx)("span",{ref:a=>{k.current[b]=a},className:"absolute left-0 top-0 will-change-transform",children:(0,d.jsx)("span",{className:"label block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-charcoal/85 px-2 py-1 text-[0.62rem] text-wood-light ring-1 ring-wood-light/30",children:a})},b))})]})}],95714)},7064,function(a){a.n(a.i(95714))}]);