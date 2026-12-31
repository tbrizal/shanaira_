let ctx:AudioContext|undefined
export function play(notes:[number,number][],vol:number){
 ctx??=new AudioContext();void ctx.resume();let t=ctx.currentTime
 const out=ctx.createGain();out.connect(ctx.destination);out.gain.value=vol/400
 for(const [f,d] of notes){const o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(1,t);g.gain.exponentialRampToValueAtTime(.01,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d);t+=d}
 return ()=>out.disconnect()
}
export const CHIME:[number,number][]=[[660,.1],[880,.1],[1320,.35]]
const C=262,D=294,E=330,F=349,G=392,A=440,B=466,H=523
export const BIRTHDAY:[number,number][]=([[C,.3],[C,.2],[D,.5],[C,.5],[F,.5],[E,1],[C,.3],[C,.2],[D,.5],[C,.5],[G,.5],[F,1],[C,.3],[C,.2],[H,.5],[A,.5],[F,.5],[E,.5],[D,.8],[B,.3],[B,.2],[A,.5],[F,.5],[G,.5],[F,1.2]])

export function clap(vol:number){
 ctx??=new AudioContext();void ctx.resume()
 const buf=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate),d=buf.getChannelData(0)
 for(let n=0;n<350;n++){const at=Math.floor(Math.random()*(d.length-2000)),a=Math.random()*.6;for(let i=0;i<1500;i++)d[at+i]+=(Math.random()*2-1)*a*Math.exp(-i/250)}
 const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();src.buffer=buf;f.type='bandpass';f.frequency.value=1500;f.Q.value=.6;g.gain.value=vol/100
 src.connect(f).connect(g).connect(ctx.destination);src.start()
 return ()=>src.stop()
}
// Melodi asli buatan sendiri, satu per dunia (0 = jeda)
const TUNES=[[523,659,784,659,880,784,659,0,587,698,880,698,784,659,523,0],[440,523,659,784,659,523,587,0,392,494,587,784,659,587,440,0],[784,784,988,1175,988,784,880,0,698,880,1047,880,988,784,784,0]]
export function music(world:number,vol:number){
 if(!vol)return ()=>{}
 ctx??=new AudioContext();void ctx.resume()
 const c=ctx,out=c.createGain();out.gain.value=vol/900;out.connect(c.destination)
 const note=(f:number,len:number,type:OscillatorType)=>{const o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(1,t);g.gain.exponentialRampToValueAtTime(.01,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len)}
 let i=0
 const id=setInterval(()=>{const tune=TUNES[world],f=tune[i%16];if(f)note(f,.28,'triangle');if(i%4===0)note(tune[i%16-i%4]/4,.6,'sine');i++},world===1?300:240)
 return ()=>{clearInterval(id);out.disconnect()}
}
