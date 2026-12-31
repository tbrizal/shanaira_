import {useEffect,useRef} from 'react'
import {useFrame,useThree} from '@react-three/fiber'
import * as THREE from 'three'
import {M,ball,cyl,cone,V} from '../scenes/parts'
import {input} from './input'
import {push,climb} from '../scenes/obstacles'
const HAIR='#2e1c17',SKIN='#f8cba8'
type G=THREE.Group
// seret untuk memutar kamera, gulir atau cubit untuk memperbesar
function useOrbit(){
 const el=useThree(s=>s.gl.domElement)
 useEffect(()=>{const pts=new Map<number,{x:number,y:number}>()
  const zoom=(d:number)=>input.dist=Math.max(6,Math.min(55,input.dist+d))
  const gap=()=>{const [a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
  const down=(e:PointerEvent)=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY})}
  const move=(e:PointerEvent)=>{const o=pts.get(e.pointerId);if(!o)return
   const before=pts.size===2?gap():0;const dx=e.clientX-o.x,dy=e.clientY-o.y;pts.set(e.pointerId,{x:e.clientX,y:e.clientY})
   if(before)zoom((before-gap())*.08);else{input.yaw-=dx*.008;input.pitch=Math.max(.08,Math.min(1.45,input.pitch+dy*.006))}}
  const up=(e:PointerEvent)=>pts.delete(e.pointerId),wheel=(e:WheelEvent)=>{e.preventDefault();zoom(e.deltaY*.02)}
  el.style.touchAction='none';el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('wheel',wheel,{passive:false})
  return()=>{el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);el.removeEventListener('wheel',wheel)}},[el])
}
export default function Play({dress,limit,gate,solid,world}:{world:number,dress:string,limit:number,gate?:boolean,solid:[number,number,number][]}){
 const girl=useRef<G>(null),body=useRef<G>(null),uni=useRef<G>(null)
 const arms=[useRef<G>(null),useRef<G>(null)],legs=[useRef<G>(null),useRef<G>(null)]
 const hooves=useRef<(G|null)[]>([])
 const vy=useRef(0),keys=useRef(new Set<string>())
 useEffect(()=>{const d=(e:KeyboardEvent)=>{keys.current.add(e.code);if(e.code==='Space'){e.preventDefault();input.jump=true}},u=(e:KeyboardEvent)=>keys.current.delete(e.code),clear=()=>keys.current.clear()
  addEventListener('keydown',d);addEventListener('keyup',u);addEventListener('blur',clear)
  return()=>{removeEventListener('keydown',d);removeEventListener('keyup',u);removeEventListener('blur',clear);Object.assign(input,{x:0,z:0,jump:false,wave:0,dance:0,px:0,pz:9,py:0,yaw:0,pitch:.4,dist:13})}},[])
 useOrbit()
 useFrame(({camera,clock},dt)=>{
  dt=Math.min(dt,.05);const t=clock.elapsedTime,g=girl.current!,u=uni.current!,k=keys.current
  const has=(a:string,b:string)=>k.has(a)||k.has(b)?1:0
  let x=input.x+has('KeyD','ArrowRight')-has('KeyA','ArrowLeft'),z=input.z+has('KeyS','ArrowDown')-has('KeyW','ArrowUp')
  const m=Math.min(Math.hypot(x,z),1)
  if(m>.1){const a=Math.atan2(x,z)+input.yaw;g.rotation.y=a;g.position.x+=Math.sin(a)*m*6*dt;g.position.z+=Math.cos(a)*m*6*dt;input.wave=input.dance=0}
  push(g.position,solid)
  const r=Math.hypot(g.position.x,g.position.z);if(r>limit){g.position.x*=limit/r;g.position.z*=limit/r}
  const floor=climb(g.position,world)
  if(input.jump&&g.position.y<=floor+.01)vy.current=7.8
  input.jump=false;vy.current-=18*dt;g.position.y+=vy.current*dt;if(g.position.y<=floor){g.position.y=floor;vy.current=0}
  input.wave=Math.max(0,input.wave-dt);input.dance=Math.max(0,input.dance-dt)
  input.px=g.position.x;input.pz=g.position.z;input.py=g.position.y
  const air=g.position.y>floor+.05,swing=Math.sin(t*(m>.7?13:8))*m
  legs.forEach((l,i)=>l.current!.rotation.x=air?-.5:(i?-swing:swing)*.8)
  arms.forEach((l,i)=>{const s=i?1:-1;l.current!.rotation.x=(i?swing:-swing)*.7;l.current!.rotation.z=s*(air||input.dance?2.4+Math.sin(t*9)*.3:i&&input.wave?2.5+Math.sin(t*10)*.4:.35)})
  body.current!.position.y=m>.1?Math.abs(swing)*.08:Math.sin(t*2)*.025
  body.current!.rotation.y=input.dance?Math.sin(t*5)*.9:0
  const dx=g.position.x-u.position.x,dz=g.position.z-u.position.z,d=Math.hypot(dx,dz),go=d>2.6
  if(go){const s=Math.min(d-2.6,7*dt);u.position.x+=dx/d*s;u.position.z+=dz/d*s}
  push(u.position,solid)
  climb(u.position,world)
  u.rotation.y=Math.atan2(dx,dz)
  u.position.y=input.dance||input.wave?Math.abs(Math.sin(t*7))*.6:0
  hooves.current.forEach((l,i)=>{if(l)l.rotation.x=go?Math.sin(t*11+(i%3?3.14:0))*.6:0})
  if(gate){g.position.set(0,0,1);g.rotation.y=Math.PI;u.position.set(2,0,2);input.dance=1;camera.position.lerp(new THREE.Vector3(0,5,11+Math.max(0,1-innerWidth/innerHeight)*10),1-Math.exp(-3*dt));camera.lookAt(0,2,-4);return}
  const far=input.dist*(1+Math.max(0,1-innerWidth/innerHeight)*.7),flat=Math.cos(input.pitch)*far
  camera.position.lerp(new THREE.Vector3(g.position.x+Math.sin(input.yaw)*flat,g.position.y+1.6+Math.sin(input.pitch)*far,g.position.z+Math.cos(input.yaw)*flat),1-Math.exp(-8*dt));camera.lookAt(g.position.x,g.position.y+1.6,g.position.z)
 })
 return <>
  <group ref={girl} position={[0,0,9]}><group ref={body}>
   <M p={[0,1.05,0]} s={[.6,1,.6]} c={dress} g={cone}/><M p={[0,1.35,0]} s={[.26,.5,.26]} c={dress} g={cyl}/>
   <M p={[0,2.15,0]} s={.55} c={SKIN} g={ball}/>
   <M p={[0,2.27,-.09]} s={[.61,.58,.57]} c={HAIR} g={ball}/><M p={[0,1.65,-.33]} s={[.55,.85,.25]} c={HAIR} g={ball}/>
   {[-.36,-.18,0,.18,.36].map(x=><M key={x} p={[x,2.49,.43-x*x*.6]} s={[.11,.17,.08]} c={HAIR} g={ball}/>)}
   {[-.19,.19].map(x=><group key={x}><M p={[x,2.17,.5]} s={[.075,.09,.05]} c="#24140f" g={ball}/><M p={[x+.025,2.2,.55]} s={.022} c="#ffffff" glow={1} g={ball}/><M p={[x*1.6,2.01,.45]} s={[.09,.055,.03]} c="#f59a98" g={ball}/></group>)}
   <M p={[0,2,.52]} r={[0,0,Math.PI]} c="#c4585c" g={<torusGeometry args={[.11,.022,8,16,Math.PI]}/>}/>
   {[-.2,0,.2].map((x,i)=><M key={x} p={[x,2.9+(i===1?.07:0),.05]} s={[.09,i===1?.3:.22,.09]} c="#ffd35c" glow={.4} g={cone}/>)}
   {arms.map((a,i)=><group key={i} ref={a} position={[i?.3:-.3,1.55,0]}><M p={[0,-.05,0]} s={.16} c={dress} g={ball}/><M p={[0,-.35,0]} s={[.08,.6,.08]} c={SKIN} g={cyl}/><M p={[0,-.68,0]} s={.1} c={SKIN} g={ball}/></group>)}
  </group>
  {legs.map((l,i)=><group key={i} ref={l} position={[i?.17:-.17,.65,0]}><M p={[0,-.28,0]} s={[.09,.55,.09]} c={SKIN} g={cyl}/><M p={[0,-.56,.06]} s={[.13,.09,.2]} c="#ff8fc0" g={ball}/></group>)}
  </group>
  <group ref={uni} position={[-2,0,10]}>
   <M p={[0,1.1,0]} s={[.55,.5,.85]} c="#ffffff" g={ball}/><M p={[0,1.6,.6]} s={[.25,.8,.3]} r={[.4,0,0]} c="#ffffff" g={cyl}/>
   <M p={[0,2.05,.9]} s={[.4,.38,.48]} c="#ffffff" g={ball}/><M p={[0,2.6,1]} s={[.09,.6,.09]} r={[.25,0,0]} c="#ffcc4d" glow={.5} g={cone}/>
   {[-.2,.2].map(x=><group key={x}><M p={[x,2.45,.75]} s={[.1,.28,.1]} c="#ffffff" g={cone}/><M p={[x*1.3,2.12,1.25]} s={.085} c="#3a2457" g={ball}/></group>)}
   {(['#ff94bd','#c3a1ff','#ff94bd','#c3a1ff'] as const).map((c,i)=><M key={i} p={[0,2.35-i*.3,.55-i*.17]} s={.24} c={c} g={ball}/>)}
   <M p={[0,1.05,-.95]} s={[.2,.55,.25]} r={[.6,0,0]} c="#c3a1ff" g={ball}/>
   {([[-.3,.5],[.3,.5],[-.3,-.5],[.3,-.5]] as const).map(([x,z],i)=><group key={i} ref={e=>{hooves.current[i]=e}} position={[x,.9,z] as V}><M p={[0,-.42,0]} s={[.12,.8,.12]} c="#ffffff" g={cyl}/><M p={[0,-.83,0]} s={[.15,.14,.15]} c="#ffb6d5" g={cyl}/></group>)}
  </group>
 </>
}
