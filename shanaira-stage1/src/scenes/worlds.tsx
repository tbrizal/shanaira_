import {useRef} from 'react'
import {useFrame} from '@react-three/fiber'
import type {Group} from 'three'
import {M,ball,cyl,cone,Scatter,Sparkles,Float,Rainbow,Waterfall,around,rnd,RAINBOW,V} from './parts'
import {TREES,SHROOMS,PINES,GEMS,LAKE,BLOCKS} from './obstacles'
const Blocks=({w,c}:{w:number,c:string})=><>{BLOCKS[w].map((b,i)=><M key={i} p={[b.x,b.top/2,b.z]} s={[2.4,b.top,2.4]} c={b.top%2?c:'#fff0c2'} g={<boxGeometry/>}/>)}</>
const many=(n:number)=>Array.from({length:n},(_,i)=>i)
const Ground=({c}:{c:string})=><M p={[0,-.5,0]} s={[34,1,34]} c={c} g={cyl}/>
function Meadow(_:{open?:boolean}){return <>
 <Ground c="#9fe08f"/>
 <Blocks w={0} c="#ffb6d5"/>
 {many(9).map(i=>{const a=i/9*6.28;return <M key={i} p={[Math.cos(a)*31,-.5,Math.sin(a)*31]} s={[4,2+rnd(i)*2,4]} c="#86d488" g={ball}/>})}
 {TREES.map(([x,z],i)=><group key={i} position={[x,0,z]}><M p={[0,1,0]} s={[.3,2,.3]} c="#a8745a" g={cyl}/><M p={[0,2.6,0]} s={1.3} c={i%2?'#ffa8cf':'#c9a6ff'} g={ball}/></group>)}
 <Scatter n={700} colors={RAINBOW} size={.16} y={.15} max={30}/>
 <Rainbow p={[0,0,-11]} s={1.3}/><Waterfall p={[11,0,-6]}/>
 {many(8).map(i=><Float key={i} p={[around(i,3,10)[0],3,around(i,3,10)[2]]}><M s={.35} c="#ffd84d" glow={.6} g={<octahedronGeometry/>}/></Float>)}
 <Sparkles n={150} color="#ffffff"/></>}
function Forest(_:{open?:boolean}){return <>
 <Ground c="#3f7f78"/>
 <Blocks w={1} c="#9d7be0"/>
 {SHROOMS.map(([x,z,s],i)=>{return <group key={i} position={[x,0,z]} scale={s}><M p={[0,1,0]} s={[.35,2,.35]} c="#fff0e0" g={cyl}/><M p={[0,2,0]} s={[1.5,1,1.5]} c={RAINBOW[i%6]} glow={.3} g={<sphereGeometry args={[1,24,12,0,6.3,0,1.6]}/>}/></group>})}
 {PINES.map(([x,z],i)=><group key={i} position={[x,0,z]}><M p={[0,2,0]} s={[.4,4,.4]} c="#6b5a8e" g={cyl}/><M p={[0,5,0]} s={[2,4,2]} c="#4fd8c0" glow={.35} g={cone}/></group>)}
 {GEMS.map(([x,z,i])=>{return <M key={i} p={[x,.6,z]} s={[.3,1+rnd(i),.3]} r={[rnd(i)-.5,0,rnd(i,2)-.5]} c={i%2?'#8ff0ff':'#e2a0ff'} glow={.7} g={<octahedronGeometry/>}/>})}
 <M p={[LAKE[0],.03,LAKE[1]]} s={[4,.05,3]} c="#5fc8ff" glow={.3} g={cyl}/><Waterfall p={[-3,0,-12]}/>
 <Sparkles n={350} color="#fff3a0"/></>}
function Tower({p,h}:{p:V,h:number}){return <group position={p}><M p={[0,h/2,0]} s={[1,h,1]} c="#ffc4dd" g={cyl}/><M p={[0,h+1,0]} s={[1.4,2,1.4]} c="#a98be8" g={cone}/><M p={[0,h+2.3,0]} s={.25} c="#ffd66b" glow={.5} g={ball}/></group>}
function Door({open}:{open?:boolean}){
 const l=useRef<Group>(null),r=useRef<Group>(null)
 useFrame((_,dt)=>{for(const [d,s] of [[l,-1],[r,1]] as const){const g=d.current!;g.rotation.y+=((open?s*1.9:0)-g.rotation.y)*Math.min(1,dt*1.5)}})
 return <><M p={[0,1.3,1.51]} s={[2,2.6,.02]} c="#fff0a8" glow={1} g={<boxGeometry/>}/>
  {[[l,-1] as const,[r,1] as const].map(([d,s])=><group key={s} ref={d} position={[s,1.3,1.6]}><M p={[-s*.5,0,0]} s={[1,2.6,.1]} c="#7a4fa8" g={<boxGeometry/>}/></group>)}</>
}
function Castle({open}:{open?:boolean}){return <>
 <M p={[0,-2,0]} s={[15,4,15]} r={[Math.PI,0,0]} c="#b7a0d8" g={cone}/><M p={[0,.01,0]} s={[15,.1,15]} c="#c9f0c0" g={cyl}/>
 <group position={[0,0,-6]}><M p={[0,2,0]} s={[8,4,3]} c="#e8c8ff" g={<boxGeometry/>}/><Door open={open}/>
  {([[-4.5,5],[4.5,5],[-2,7],[2,7],[0,9]] as const).map(([x,h])=><Tower key={x} p={[x,0,x===0?-1:0]} h={h}/>)}<Rainbow p={[0,1,1]} s={.65}/></group>
 <group position={[0,0,4]}><M p={[0,.25,0]} s={[2,.5,2]} c="#ffffff" g={cyl}/><M p={[0,.55,0]} s={[1.7,.05,1.7]} c="#8fe0ff" glow={.4} g={cyl}/><M p={[0,1.2,0]} s={[.2,1.5,.2]} c="#ffffff" g={cyl}/></group>
 {many(14).map(i=>{const [x,,z]=around(i,6,13);return <Float key={i} p={[x,3+rnd(i,7)*3,z]}><M s={[.5,.65,.5]} c={RAINBOW[i%6]} g={ball}/><M p={[0,-1.3,0]} s={[.02,1.4,.02]} c="#ffffff" g={cyl}/></Float>})}
 {many(16).map(i=>{const [x,,z]=around(i+20,19,30);return <Float key={i} p={[x,-3+rnd(i)*2,z]}><M s={[3,1.2,2]} c="#ffffff" g={ball}/></Float>})}
 <Scatter n={120} colors={RAINBOW} size={.18} y={.2} min={7} max={14}/><Sparkles n={200} color="#ffd66b"/></>}
export const SCENES=[
 {View:Meadow,sky:'#bfe6ff',light:1.6},
 {View:Forest,sky:'#2b2a5e',light:.8},
 {View:Castle,sky:'#f6c9ee',light:1.5}
]
