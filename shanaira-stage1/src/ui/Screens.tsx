import {play,clap,music,CHIME} from '../audio'
import Finale from './Finale'
import Quiz from './Quiz'
import {unlockVoice} from '../voice'
import {useState,useEffect,lazy,Suspense} from 'react'
const WorldView=lazy(()=>import('../scenes/WorldView'))
import {WORLDS,DRESSES,unlocked,useSave} from '../store/save'
type P=ReturnType<typeof useSave>
export function WorldMap({save,update,reset}:P){
 const [view,setView]=useState<number|null>(null)
 const [party,setParty]=useState(false)
 const [gate,setGate]=useState(false)
 const [quiz,setQuiz]=useState(false)
 const bgm=save.mute?0:save.music
 useEffect(()=>{if(view!==null&&!party&&!gate)return music(view,bgm)},[view,party,gate,bgm])
 useEffect(()=>{if(!gate)return;const stop=clap(save.mute?0:save.sfx),id=setTimeout(()=>{setGate(false);setParty(true)},5000);return()=>{clearTimeout(id);stop()}},[gate])
 const [ask,setAsk]=useState(false)
 const total=save.crystals.reduce((a,b)=>a+b,0),done=save.crystals[2]>=WORLDS[2].crystals,vol=save.mute?0:save.sfx
 const get=(i:number)=>{const crystals=save.crystals.map((c,j)=>j===i?c+1:c),full=crystals[i]===WORLDS[i].crystals
  play(CHIME,vol);update({crystals,coins:save.coins+10,stars:save.stars+1,badges:full?[...save.badges,'Penjelajah '+WORLDS[i].name]:save.badges})
  if(i===2&&full)setGate(true)}
 const scene=(i:number,blown?:boolean)=><Suspense fallback={<p className="p-8 text-2xl">Membuka dunia ajaib…</p>}><WorldView index={i} high={save.quality==='tinggi'} dress={DRESSES[save.dress][1]} got={save.crystals[i]} need={WORLDS[i].crystals} onGet={()=>i===1?setQuiz(true):get(i)} onPortal={()=>{play(CHIME,vol);setView(i+1)}} gate={gate} party={party} blown={blown}/></Suspense>
 if(party) return <div className="fixed inset-0 z-10"><Finale mute={save.mute} vol={save.mute?0:save.music} scene={b=>scene(2,b)} onMap={()=>{setParty(false);setView(null)}}/></div>
 if(view!==null) return <div className="fixed inset-0 z-10">{scene(view)}
  <div className="hud absolute inset-x-3 flex items-start justify-between gap-2">
   <button className="btn shrink-0" onClick={()=>{setGate(false);setView(null)}}>Peta</button>
   <p className="card text-right text-sm sm:text-base leading-tight" role="status"><b>Kristal {save.crystals[view]}/{WORLDS[view].crystals}</b><br/>{save.crystals[view]>=WORLDS[view].crystals?(view<2?'Masuk ke portal!':'Gerbang terbuka!'):view===0?'Cari baik-baik. Naiki tangga balok!':view===1?'Naiki balok sampai ke puncak!':'Ikuti cahaya!'}</p>
  </div>
  {quiz&&<Quiz key={save.crystals[1]} n={save.crystals[1]} onRight={()=>{setQuiz(false);get(1)}}/>}
 </div>
 return <>
  <ol className="grid gap-4 sm:grid-cols-3">{WORLDS.map((w,i)=>{const ok=unlocked(save,i);return <li key={w.name} className="card">
   <h2 className="text-xl font-extrabold">{w.name}</h2><p>Kristal {save.crystals[i]} dari {w.crystals}</p>
   <button className="btn mt-3" disabled={!ok} onClick={()=>{play([],0);unlockVoice();setView(i)}}>{ok?'Main':'Terkunci'}</button></li>})}</ol>
  {done&&<div className="mt-5 flex flex-wrap gap-3"><button className="btn main" onClick={()=>setParty(true)}>Buka pesta ulang tahun</button>
   <button className="btn" onClick={()=>{if(ask)reset();setAsk(!ask)}}>{ask?'Ketuk lagi untuk mengulang':'Main dari awal'}</button></div>}
 </>
}
export function Character({save,update}:P){
 return <div className="card"><img src="/shanaira.jpg" alt="Shanaira" className="mx-auto mb-3 w-48 rounded-3xl"/><p className="mb-3">Pilih warna gaun Shanaira.</p>
  <div className="flex flex-wrap gap-3">{DRESSES.map(([n,c],i)=><button key={n} className="btn" style={{background:c}} aria-pressed={save.dress===i} onClick={()=>update({dress:i})}>{n}{save.dress===i&&' (dipakai)'}</button>)}</div></div>
}
export function Collection({save}:P){
 const total=save.crystals.reduce((a,b)=>a+b,0)
 return <div className="card text-xl"><p>Kristal pelangi: {total} dari 13</p><p>Bintang ajaib: {save.stars}</p><p>Koin ajaib: {save.coins}</p>
  <p>Lencana: {save.badges.join(', ')||'Belum ada. Selesaikan misi untuk mendapatkannya.'}</p></div>
}
export function Settings({save,update,reset}:P){
 const [ask,setAsk]=useState(false)
 return <div className="card grid gap-4">
  {([['music','Musik'],['sfx','Efek suara']] as const).map(([k,l])=><label key={k}>{l}: {save[k]}<input className="w-full" type="range" min="0" max="100" value={save[k]} onChange={e=>update({[k]:+e.target.value})}/></label>)}
  <label><input type="checkbox" checked={save.mute} onChange={e=>update({mute:e.target.checked})}/> Bisukan semua suara</label>
  <label>Kualitas grafis <select value={save.quality} onChange={e=>update({quality:e.target.value as 'rendah'|'tinggi'})}><option value="rendah">Rendah</option><option value="tinggi">Tinggi</option></select></label>
  <button className="btn" onClick={()=>{if(ask)reset();setAsk(!ask)}}>{ask?'Ketuk lagi untuk menghapus':'Hapus progres'}</button>
 </div>
}
