const LINES:[string,string][]=[
 ['en-US','Happy seventh birthday, Shanaira!'],
 ['id-ID','Selamat ulang tahun, putri kecil Ayah dan Ibu.'],
 ['id-ID','Teruslah tersenyum, bermimpi, belajar, dan menjadi anak yang baik.'],
 ['id-ID','Semoga setiap langkahmu selalu dipenuhi kebahagiaan, keberanian, dan keajaiban.'],
 ['id-ID','Ayah dan Ibu selalu menyayangimu.'],
 ['en-US','With all my love.']
]
// Jika public/ucapan.mp3 ada (rekaman asli), itu yang diputar. Jika tidak, suara bawaan perangkat.
export function speak(){
 let off=false
 const tts=()=>{if(off||!('speechSynthesis' in window))return
  speechSynthesis.cancel()
  for(const [lang,text] of LINES){const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=.85;u.pitch=1.1
   const v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').startsWith(lang.slice(0,2)));if(v)u.voice=v
   speechSynthesis.speak(u)}}
 const rec=new Audio('/ucapan.mp3');rec.play().catch(tts)
 return ()=>{off=true;rec.pause();window.speechSynthesis?.cancel()}
}
export const unlockVoice=()=>window.speechSynthesis?.speak(new SpeechSynthesisUtterance(''))
