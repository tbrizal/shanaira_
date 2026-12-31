import {useEffect,useState,ReactNode} from 'react'
import {play,BIRTHDAY} from '../audio'
export default function Finale({vol,scene,onMap}:{vol:number,scene:(blown:boolean)=>ReactNode,onMap:()=>void}){
 const [blown,setBlown]=useState(false),[hide,setHide]=useState(false)
 useEffect(()=>play(BIRTHDAY,vol),[vol])
 return <>{scene(blown)}
  {!hide&&<div className="card absolute top-3 left-3 right-3 mx-auto max-w-xl max-h-[46dvh] overflow-auto text-center">
   <h2 className="text-3xl font-extrabold">Happy 7th Birthday, Shanaira!</h2>
   <p className="whitespace-pre-line">{`Selamat ulang tahun, putri kecil Ayah dan Ibu.
Teruslah tersenyum, bermimpi, belajar, dan menjadi anak yang baik.
Semoga setiap langkahmu selalu dipenuhi kebahagiaan, keberanian, dan keajaiban.
Ayah dan Ibu selalu menyayangimu.
With all my love.`}</p></div>}
  <div className="absolute bottom-5 inset-x-3 flex flex-wrap justify-center gap-3">
   <button className="btn main" onClick={()=>setBlown(!blown)}>{blown?'Nyalakan lilin':'Tiup lilin'}</button>
   <button className="btn" onClick={()=>setHide(!hide)}>{hide?'Tampilkan pesan':'Sembunyikan pesan'}</button>
   <button className="btn" onClick={onMap}>Kembali ke peta</button>
  </div></>
}
