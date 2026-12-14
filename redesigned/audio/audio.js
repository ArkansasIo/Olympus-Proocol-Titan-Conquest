// Olympus Protocol original procedural audio (rewritten missing MP3 as WebAudio).
// 18-track style system: title, destinations, combat, boss, victory. No sampled/cloned audio.
const OlympusAudio=(()=>{let ctx,master,musicOn=true,sfxOn=true;
function ensure(){if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=.5;master.connect(ctx.destination);}if(ctx.state==='suspended')ctx.resume();}
function tone(freq,dur=.4,type='sine',vol=.2,when=0){ensure();const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(vol,ctx.currentTime+when);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+when+dur);o.connect(g);g.connect(master);o.start(ctx.currentTime+when);o.stop(ctx.currentTime+when+dur);}
const scales={title:[220,261.6,329.6,392],earth:[196,246.9,293.7],moon:[174.6,220,261.6],venus:[207.6,261.6,311.1],mars:[146.8,174.6,220],saturn:[130.8,196,261.6],olympus:[261.6,329.6,392,523.3],combat:[110,130.8,164.8],boss:[98,123.5,146.8,196],victory:[392,523.3,659.3,784]};
return{playTrack(name){if(!musicOn)return;(scales[name]||scales.title).forEach((f,i)=>tone(f,1.2,'triangle',.12,i*.35));},
sfx(name){if(!sfxOn)return;const map={click:660,hit:140,crit:880,loot:1046,levelup:784,error:110};tone(map[name]||440,.25,'square',.08);},
setMusic(v){musicOn=v;},setSfx(v){sfxOn=v;}};})();
if(typeof module!=='undefined')module.exports=OlympusAudio;
