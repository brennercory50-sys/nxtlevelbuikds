'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './immersive.module.css';

type Variant = 'chrome' | 'network';
const vertex = `
attribute vec3 aPosition;
attribute vec3 aNormal;
uniform float uAngle;
uniform float uAspect;
uniform float uScale;
uniform float uPointSize;
uniform float uTilt;
varying vec3 vNormal;
varying vec3 vPosition;
vec3 rotate(vec3 p) {
  float c=cos(uAngle), s=sin(uAngle);
  p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);
  c=cos(uTilt); s=sin(uTilt);
  return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);
}
void main(){
  vec3 p=rotate(aPosition);
  vNormal=normalize(rotate(aNormal));
  vPosition=p;
  float depth=4.3-p.z;
  gl_Position=vec4(p.x*uScale/uAspect,p.y*uScale,0.0,depth);
  gl_Position.z= (depth-4.3)*0.4;
  gl_PointSize=uPointSize*(4.3/depth);
}`;
const fragment = `
precision mediump float;
varying vec3 vNormal;
varying vec3 vPosition;
uniform float uMode;
void main(){
  if(uMode>1.5 && uMode<2.5){
    float d=length(gl_PointCoord-vec2(.5));
    if(d>.5) discard;
    gl_FragColor=vec4(mix(vec3(.15,.5,1.),vec3(.85,1.,1.),1.-smoothstep(0.,.4,d)),1.-smoothstep(.28,.5,d));
  }else if(uMode>.5 && uMode<1.5){
    gl_FragColor=vec4(.20,.62,1.,.40);
  }else{
    vec3 n=normalize(vNormal);
    vec3 eye=normalize(vec3(0.,0.,4.3)-vPosition);
    vec3 r=reflect(-eye,n);
    float strip=pow(max(0.,dot(r,normalize(vec3(-.3,.8,1.)))),18.);
    float rim=pow(1.-max(0.,dot(n,eye)),2.);
    // Procedural studio environment: bright softboxes, cool floor and rim strips.
    float overhead=pow(max(0.,dot(r,normalize(vec3(-.45,.9,.3)))),8.);
    // Broad neutral studio light bands make the letter faces read as metal rather than blue plastic.
    float upperPanel=smoothstep(.15,.22,r.y)*(1.-smoothstep(.52,.61,r.y))*smoothstep(-.85,-.55,r.x);
    float lowerPanel=smoothstep(-.65,-.56,r.y)*(1.-smoothstep(-.32,-.24,r.y));
    float verticalPanel=exp(-abs(r.x+.58)*9.)*smoothstep(-.75,-.3,r.y);
    float softbox=pow(max(0.,dot(r,normalize(vec3(.5,.22,1.)))),24.);
    float side=pow(max(0.,dot(r,normalize(vec3(-1.,.15,.2)))),14.);
    float horizon=exp(-abs(r.y+.12)*14.);
    float fresnel=.58+.42*pow(1.-max(0.,dot(n,eye)),5.);
    vec3 env=mix(vec3(.012,.025,.065),vec3(.19,.29,.45),smoothstep(-.3,.8,r.y));
    env+=overhead*vec3(1.6,1.8,2.)+softbox*vec3(2.8,3.1,3.5)+side*vec3(.18,.9,2.);
    env+=horizon*vec3(.10,.42,1.15)+strip*vec3(.8,.94,1.);
    if(uMode>2.5){
      env=mix(vec3(.035,.042,.055),vec3(.34,.38,.44),smoothstep(-.45,.75,r.y));
      env+=upperPanel*vec3(2.8,2.9,3.0)+lowerPanel*vec3(.8,.87,.96)+verticalPanel*vec3(1.3,1.4,1.6);
      env+=softbox*vec3(2.6,2.7,2.8)+overhead*vec3(.9,.95,1.)+horizon*vec3(.08,.28,.62);
    }
    vec3 metal=env*fresnel+rim*vec3(.05,.25,.75);
    metal=pow(metal/(1.+metal),vec3(.4545));
    gl_FragColor=vec4(metal,1.);
  }
}`;
function torus() {
  const vertices:number[]=[];
  const segments=64, sides=12;
  function point(i:number,j:number){
    const u=i/segments*Math.PI*2,v=j/sides*Math.PI*2;
    const c=Math.cos(u),s=Math.sin(u),cv=Math.cos(v),sv=Math.sin(v);
    return [(1.18+.07*cv)*c,(1.18+.07*cv)*s,.07*sv,cv*c,cv*s,sv];
  }
  for(let i=0;i<segments;i++)for(let j=0;j<sides;j++){
    const a=point(i,j),b=point(i+1,j),c=point(i+1,j+1),d=point(i,j+1);
    vertices.push(...a,...b,...c,...a,...c,...d);
  }
  return new Float32Array(vertices);
}
// Solid extruded letterforms made from oriented rectangular prisms.
// Coordinates and normals are stored together for the existing GPU pipeline.
function letterMesh(){
  const out:number[]=[];
  function beam(x1:number,y1:number,x2:number,y2:number,width=.19){
    const dx=x2-x1,dy=y2-y1,length=Math.hypot(dx,dy);
    const ux=dx/length,uy=dy/length,vx=-uy,vy=ux;
    const cx=(x1+x2)/2,cy=(y1+y2)/2;
    // Three bevel rings and a central extrusion yield real edge highlights.
    const rings=[{z:-.16,inset:.026},{z:-.134,inset:0},{z:.134,inset:0},{z:.16,inset:.026}];
    const corners=[[-1,-1],[1,-1],[1,1],[-1,1]];
    const ring=rings.map(({z,inset})=>corners.map(([a,b])=>[cx+ux*a*(length/2-inset)+vx*b*(width/2-inset),cy+uy*a*(length/2-inset)+vy*b*(width/2-inset),z]));
    function quad(a:number[],b:number[],c:number[],d:number[],normal:number[]){
      for(const v of [a,b,c,a,c,d])out.push(...v,...normal);
    }
    const front=ring[3],back=ring[0];
    quad(front[0],front[1],front[2],front[3],[0,0,1]);
    quad(back[3],back[2],back[1],back[0],[0,0,-1]);
    for(let k=0;k<3;k++)for(let i=0;i<4;i++){
      const j=(i+1)%4,a=ring[k][i],b=ring[k][j],c=ring[k+1][j],d=ring[k+1][i];
      const normals=[[ -vx,-vy,0],[ux,uy,0],[vx,vy,0],[-ux,-uy,0]];
      const n=normals[i].slice();n[2]=k===0?-.707:k===2?.707:0;
      if(k!==1){n[0]*=.707;n[1]*=.707;}
      quad(a,b,c,d,n);
    }
  }
  beam(-.92,-.38,-.92,.38);beam(-.92,.38,-.48,-.38);beam(-.48,-.38,-.48,.38);
  beam(-.27,.38,.27,-.38);beam(-.27,-.38,.27,.38);
  beam(.48,.38,.99,.38);beam(.735,.38,.735,-.38);
  return new Float32Array(out);
}
function network(){
  const nodes:number[][]=[], lines:number[]=[];
  for(let i=0;i<72;i++){
    const phi=Math.acos(1-2*(i+.5)/72),theta=i*Math.PI*(3-Math.sqrt(5));
    const x=Math.sin(phi)*Math.cos(theta),y=Math.cos(phi),z=Math.sin(phi)*Math.sin(theta);
    nodes.push([x,y,z,x,y,z]);
  }
  for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
    const a=nodes[i],b=nodes[j];
    if((a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2<.24)lines.push(...a,...b);
  }
  return {nodes:new Float32Array(nodes.flat()),lines:new Float32Array(lines)};
}
function shader(gl:WebGLRenderingContext,type:number,source:string){
  const result=gl.createShader(type);
  if(!result)return null;
  gl.shaderSource(result,source);gl.compileShader(result);
  if(!gl.getShaderParameter(result,gl.COMPILE_STATUS)){gl.deleteShader(result);return null;}
  return result;
}
function createRenderer(canvas:HTMLCanvasElement,variant:Variant){
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,powerPreference:'low-power',depth:true});
  if(!gl)return null;
  const vs=shader(gl,gl.VERTEX_SHADER,vertex),fs=shader(gl,gl.FRAGMENT_SHADER,fragment);
  const program=gl.createProgram();
  if(!vs||!fs||!program){if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);if(program)gl.deleteProgram(program);return null;}
  gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  gl.deleteShader(vs);gl.deleteShader(fs);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return null;}
  gl.useProgram(program);
  const position=gl.getAttribLocation(program,'aPosition'),normal=gl.getAttribLocation(program,'aNormal');
  if(position<0||normal<0){gl.deleteProgram(program);return null;}
  const angle=gl.getUniformLocation(program,'uAngle'),aspect=gl.getUniformLocation(program,'uAspect'),scale=gl.getUniformLocation(program,'uScale'),pointSize=gl.getUniformLocation(program,'uPointSize'),tilt=gl.getUniformLocation(program,'uTilt'),mode=gl.getUniformLocation(program,'uMode');
  const data=variant==='chrome'? [{vertices:torus(),kind:gl.TRIANGLES,mode:0},{vertices:letterMesh(),kind:gl.TRIANGLES,mode:3}]: (()=>{const n=network();return [{vertices:n.lines,kind:gl.LINES,mode:1},{vertices:n.nodes,kind:gl.POINTS,mode:2}];})();
  const buffers=data.map(item=>{
    const buffer=gl.createBuffer();
    if(buffer){gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,item.vertices,gl.STATIC_DRAW);}
    return {...item,buffer};
  });
  if(buffers.some(item=>!item.buffer)){buffers.forEach(item=>gl.deleteBuffer(item.buffer));gl.deleteProgram(program);return null;}
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  gl.enableVertexAttribArray(position);gl.enableVertexAttribArray(normal);
  function draw(t:number,progress:number){
    if(!gl||gl.isContextLost())return;
    const width=canvas.width,height=canvas.height;
    if(!width||!height)return;
    gl.viewport(0,0,width,height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(angle,t*.0003+progress*.4);
    gl.uniform1f(aspect,width/height);
    gl.uniform1f(scale,Math.min(3.0,3.0*width/height));
    gl.uniform1f(tilt,variant==='chrome'? .94+progress*.12 : .28);
    gl.uniform1f(pointSize,Math.min(6,Math.max(3,width/120)));
    if(variant==='chrome')gl.enable(gl.DEPTH_TEST);
    else gl.disable(gl.DEPTH_TEST);
    for(const item of buffers){
      gl.bindBuffer(gl.ARRAY_BUFFER,item.buffer);
      gl.vertexAttribPointer(position,3,gl.FLOAT,false,24,0);
      gl.vertexAttribPointer(normal,3,gl.FLOAT,false,24,12);
      gl.uniform1f(mode,item.mode);
      if(variant==='chrome'){
        gl.uniform1f(angle,item.mode===3? .12+Math.sin(t*.001)*.12+progress*.12 : t*.0003+progress*.4);
        gl.uniform1f(tilt,item.mode===3? -.09+progress*.10 : .94+progress*.12);
        gl.uniform1f(scale,Math.min(item.mode===3?4.3:3.0,(item.mode===3?4.3:3.0)*width/height));
      }
      gl.drawArrays(item.kind,0,item.vertices.length/6);
    }
  }
  return {draw,dispose(){buffers.forEach(item=>gl.deleteBuffer(item.buffer));gl.deleteProgram(program);}};
}

// CSS/SVG is always available. GPU rendering is a progressive enhancement.
// A short intro stops within five seconds; after that only scrolling repaints.
export default function RealtimeScene({variant}:{variant:Variant}){
  const canvas=useRef<HTMLCanvasElement>(null);
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    const el=canvas.current;
    if(!el||!('IntersectionObserver' in window)||!('ResizeObserver' in window))return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    const capable=window.matchMedia('(min-width: 768px) and (pointer: fine)');
    let renderer:ReturnType<typeof createRenderer>=null;
    let visible=false,raf=0,start=-1,last=0,elapsed=0,lost=false;
    function cancel(){cancelAnimationFrame(raf);raf=0;}
    function paint(now:number){
      raf=0;
      if(!el||!visible||document.hidden||reduced.matches||!capable.matches||lost||!renderer)return;
      if(start<0)start=now;
      const age=Math.min(4200,now-start);
      if(age>=4200||now-last>=33||last===0){
        const rect=el.getBoundingClientRect();
        const progress=Math.max(-1,Math.min(1,(innerHeight/2-rect.top-rect.height/2)/innerHeight));
        elapsed=age;
        renderer.draw(elapsed,progress);last=now;
      }
      if(age<4200)raf=requestAnimationFrame(paint);
    }
    function schedule(){if(!raf&&visible&&!document.hidden&&renderer&&!reduced.matches&&capable.matches&&!lost)raf=requestAnimationFrame(paint);}
    function size(){
      if(!el)return;
      const r=el.getBoundingClientRect();
      const ratio=Math.min(devicePixelRatio||1,1.5,850/Math.max(r.width,r.height,1));
      const width=Math.max(1,Math.round(r.width*ratio)),height=Math.max(1,Math.round(r.height*ratio));
      if(el.width!==width||el.height!==height){el.width=width;el.height=height;}
      schedule();
    }
    function configure(){
      if(!el)return;
      if(reduced.matches||!capable.matches||lost){cancel();renderer?.dispose();renderer=null;setReady(false);return;}
      if(!visible||document.hidden)return;
      if(!renderer){
        try{renderer=createRenderer(el,variant);}catch{renderer=null;}
        if(!renderer){setReady(false);return;}
        start=-1;last=0;size();
        renderer.draw(0,0);setReady(true);
      }
      schedule();
    }
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)configure();else cancel();});
    const resize=new ResizeObserver(size);
    observer.observe(el);resize.observe(el);
    function onLost(event:Event){event.preventDefault();lost=true;cancel();renderer=null;setReady(false);}
    function onRestored(){lost=false;configure();}
    function visibility(){if(document.hidden)cancel();else configure();}
    el.addEventListener('webglcontextlost',onLost);el.addEventListener('webglcontextrestored',onRestored);
    reduced.addEventListener('change',configure);capable.addEventListener('change',configure);
    window.addEventListener('scroll',schedule,{passive:true});document.addEventListener('visibilitychange',visibility);
    return ()=>{
      cancel();observer.disconnect();resize.disconnect();renderer?.dispose();
      el.removeEventListener('webglcontextlost',onLost);el.removeEventListener('webglcontextrestored',onRestored);
      reduced.removeEventListener('change',configure);capable.removeEventListener('change',configure);
      window.removeEventListener('scroll',schedule);document.removeEventListener('visibilitychange',visibility);
    };
  },[variant]);
  return <canvas ref={canvas} className={styles.realtimeCanvas} data-variant={variant} data-ready={ready} aria-hidden="true"/>;
}
