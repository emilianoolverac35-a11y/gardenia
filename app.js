const intro=document.getElementById('intro');
const garden=document.getElementById('garden');
const enterBtn=document.getElementById('enterBtn');
const bloomBtn=document.getElementById('bloomBtn');
const bloom=document.querySelector('.bloom');
const hint=document.getElementById('hint');
const letterBtn=document.getElementById('letterBtn');
const envelope=document.getElementById('envelope');
const soundBtn=document.getElementById('soundBtn');
let audioCtx=null, soundOn=false, oscillator=null, gain=null;

enterBtn.addEventListener('click',()=>{
  intro.classList.add('out');
  setTimeout(()=>{intro.classList.add('hidden');garden.classList.remove('hidden')},850);
});
bloomBtn.addEventListener('click',()=>{
  bloom.classList.add('open');
  bloomBtn.classList.add('hidden');
  hint.textContent='Y así, poco a poco, floreció.';
  letterBtn.classList.remove('hidden');
  if(soundOn) playNotes();
});
letterBtn.addEventListener('click',()=>envelope.classList.remove('hidden'));
envelope.addEventListener('click',e=>{if(e.target===envelope)envelope.classList.add('hidden')});
soundBtn.addEventListener('click',()=>{
  soundOn=!soundOn;
  soundBtn.textContent=soundOn?'♫ Sonido activado':'♫ Sonido';
  if(soundOn){startAmbient();}else{stopAmbient();}
});
function startAmbient(){
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return;
  if(!audioCtx)audioCtx=new AC();
  audioCtx.resume();
  if(oscillator)return;
  oscillator=audioCtx.createOscillator();gain=audioCtx.createGain();
  oscillator.type='sine';oscillator.frequency.value=174.61;gain.gain.value=.018;
  oscillator.connect(gain);gain.connect(audioCtx.destination);oscillator.start();
}
function playNotes(){
  if(!audioCtx)return;
  [261.63,329.63,392,329.63].forEach((f,i)=>{
    const o=audioCtx.createOscillator(),g=audioCtx.createGain();
    o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,audioCtx.currentTime+i*.45);
    g.gain.exponentialRampToValueAtTime(.035,audioCtx.currentTime+i*.45+.08);
    g.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+i*.45+.7);
    o.connect(g);g.connect(audioCtx.destination);o.start(audioCtx.currentTime+i*.45);o.stop(audioCtx.currentTime+i*.45+.75);
  });
}
function stopAmbient(){if(oscillator){oscillator.stop();oscillator=null;gain=null;}}
