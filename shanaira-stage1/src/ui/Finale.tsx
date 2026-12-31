import {useEffect,useState,ReactNode} from 'react'
import {play,BIRTHDAY} from '../audio'
import {speak} from '../voice'
export default function Finale({vol,mute,scene,onMap}:{vol:number,mute:boolean,scene:(blown:boolean)=>ReactNode,onMap:()=>void}){
 const [blown,setBlown]=useState(false),[hide,setHide]=useState(false)
 const [voice,setVoice]=useState(!mute)
 useEffect(()=>play(BIRTHDAY,voice?vol*.25:vol),[vol,voice])
 useEffect(()=>{if(voice)return speak()},[voice])
 return <>{scene(blown)}
  <div className="finale absolute inset-0 flex flex-col items-center justify-between gap-2 pointer-events-none">
  {!hide?<div className="card pointer-events-auto max-w-xl min-h-0 max-h-[55%] overflow-auto text-center text-sm sm:text-base">
   <h2 className="text-xl sm:text-3xl font-extrabold">Happy 7th Birthday, Shanaira!</h2>
   <p className="whitespace-pre-line">{`Selamat ulang tahun, putri kecil Ayah dan Ibu.
Teruslah tersenyum, bermimpi, belajar, dan menjadi anak yang baik.
Semoga setiap langkahmu selalu dipenuhi kebahagiaan, keberanian, dan keajaiban.
Ayah dan Ibu selalu menyayangimu.
With all my love.`}</p></div>:<span/>}
  <div className="pointer-events-auto flex flex-wrap justify-center gap-2">
   <button className="btn main" onClick={()=>setBlown(!blown)}>{blown?'Nyalakan lilin':'Tiup lilin'}</button>
   <button className="btn" aria-pressed={voice} onClick={()=>setVoice(!voice)}>Suara ucapan: {voice?'Nyala':'Mati'}</button>
   <button className="btn" onClick={()=>setHide(!hide)}>{hide?'Tampilkan pesan':'Sembunyikan pesan'}</button>
   <button className="btn" onClick={onMap}>Kembali ke peta</button>
  </div>
  </div></>
}
