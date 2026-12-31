import {useState} from 'react'
import {WORLDS,DRESSES,unlocked,useSave} from '../store/save'
type P=ReturnType<typeof useSave>
export function WorldMap({save}:P){
 const [open,setOpen]=useState<number|null>(null)
 return <>
  <ol className="grid gap-4 sm:grid-cols-3">{WORLDS.map((w,i)=>{const ok=unlocked(save,i);return <li key={w.name} className="card">
   <h2 className="text-xl font-extrabold">{w.name}</h2>
   <p>Kristal {save.crystals[i]} dari {w.crystals}</p>
   <button className="btn mt-3" disabled={!ok} onClick={()=>setOpen(i)}>{ok?'Lihat misi':'Terkunci'}</button>
  </li>})}</ol>
  {open!==null&&<section className="card mt-4"><h3 className="font-extrabold">Misi di {WORLDS[open].name}</h3>
   <ul className="list-disc pl-5">{WORLDS[open].missions.map(m=><li key={m}>{m}</li>)}</ul>
   <p className="mt-2">Dunia 3D ini belum bisa dimainkan. Masih dibangun.</p></section>}
 </>
}
export function Character({save,update}:P){
 return <div className="card"><p className="mb-3">Pilih warna gaun Shanaira.</p>
  <div className="flex flex-wrap gap-3">{DRESSES.map(([n,c],i)=><button key={n} className="btn" style={{background:c}} aria-pressed={save.dress===i} onClick={()=>update({dress:i})}>{n}{save.dress===i&&' (dipakai)'}</button>)}</div></div>
}
export function Collection({save}:P){
 const total=save.crystals.reduce((a,b)=>a+b,0)
 return <div className="card text-xl"><p>Kristal pelangi: {total} dari 7</p><p>Bintang ajaib: {save.stars}</p><p>Koin ajaib: {save.coins}</p>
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
