import {PointerEvent} from 'react'
import {input} from './input'
export default function Pad(){
 const move=(e:PointerEvent<HTMLDivElement>)=>{if(!e.currentTarget.hasPointerCapture(e.pointerId))return
  const r=e.currentTarget.getBoundingClientRect();input.x=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));input.z=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1))}
 const stop=()=>{input.x=input.z=0}
 return <div className="absolute inset-x-4 bottom-6 flex items-end justify-between select-none">
  <div aria-label="Joystick" className="h-32 w-32 rounded-full border-4 border-white bg-white/40 grid place-items-center touch-none" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);move(e)}} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop}><span className="h-12 w-12 rounded-full bg-white"/></div>
  <div className="flex flex-col items-end gap-3"><button className="btn" onClick={()=>input.wave=2}>Lambai</button><button className="btn" onClick={()=>input.dance=4}>Menari</button><button className="btn main" onPointerDown={()=>input.jump=true}>Lompat</button></div>
 </div>
}
