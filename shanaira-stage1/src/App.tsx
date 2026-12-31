import {useState} from 'react'
import {useSave} from './store/save'
import {WorldMap,Character,Collection,Settings} from './ui/Screens'
const PAGES={map:['Mulai Petualangan',WorldMap],hero:['Pilih Karakter',Character],gifts:['Koleksi Hadiah',Collection],settings:['Pengaturan',Settings]} as const
export default function App(){
 const store=useSave()
 const [page,setPage]=useState<keyof typeof PAGES|null>(null)
 if(!page) return <main className="min-h-dvh flex flex-col items-center justify-center gap-5 p-5 text-center">
  <div className="rainbow relative" aria-hidden><img src="/shanaira.jpg" alt="" className="absolute bottom-0 left-1/2 w-2/5 -translate-x-1/2 rounded-3xl"/></div>
  <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight">Shanaira's Unicorn Kingdom</h1>
  <p className="text-xl">The Magical Rainbow Birthday Quest<br/>Edisi ulang tahun ke-7</p>
  <nav className="flex flex-col gap-4 w-full max-w-xs">{(Object.keys(PAGES) as (keyof typeof PAGES)[]).map(k=><button key={k} className={`btn ${k==='map'?'main':''}`} onClick={()=>setPage(k)}>{PAGES[k][0]}</button>)}</nav>
 </main>
 const [title,View]=PAGES[page]
 return <main className="max-w-3xl mx-auto p-5">
  <button className="btn" onClick={()=>setPage(null)}>Kembali</button>
  <h1 className="text-4xl font-extrabold my-5">{title}</h1>
  <View {...store}/>
 </main>
}
