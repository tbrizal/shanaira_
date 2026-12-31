import {PointerEvent} from 'react'
import {input} from './input'
export default function Pad(){
 const move=(e:PointerEvent<HTMLDivElement>)=>{if(!e.currentTarget.hasPointerCapture(e.pointerId))return
  const r=e.currentTarget.getBoundingClientRect();input.x=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));input.z=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1))}
 const stop=()=>{input.x=input.z=0}
 return <div className="pad absolute inset-x-3 flex items-end justify-between gap-2 select-none">
  <div aria-label="Joystick" className="h-28 w-28 shrink-0 rounded-full border-4 border-white bg-white/40 grid place-items-center touch-none" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);move(e)}} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop}><span className="h-12 w-12 rounded-full bg-white"/></div>
  <div className="grid grid-cols-2 gap-2"><button className="btn" onClick={()=>input.wave=2}>Lambai</button><button className="btn" onClick={()=>input.dance=4}>Menari</button><button className="btn main col-span-2" onPointerDown={()=>input.jump=true}>Lompat</button></div>
 </div>
}
