(function(S){'use strict';
// All sounds are synthesized with the Web Audio API. No external audio files,
// so nothing here needs a license or a credit line.
const PROF={
verna:{b:52,s:235,m:[1,.5,2.01],t:['sawtooth','square','sawtooth'],f:1,g:1,w:[37,.004]},
taxi:{b:46,s:200,m:[1,.5,1.99],t:['square','square','sawtooth'],f:.75,g:1.05,w:[29,.012]},
micro:{b:38,s:165,m:[1,.5,1.5],t:['sawtooth','square','square'],f:.65,g:1.15,w:[23,.01]},
fiat:{b:60,s:270,m:[1,.5,2.01],t:['sawtooth','sawtooth','sawtooth'],f:1.25,g:.95,w:[47,.006]},
empow:{b:56,s:235,m:[1,.5,3],t:['sawtooth','sine','sawtooth'],f:1.1,g:.95,w:[41,.002]},
amg:{b:33,s:150,m:[1,.5,1.5],t:['sawtooth','square','sawtooth'],f:1.2,g:1.3,w:[19,.018]},
m4:{b:43,s:190,m:[1,.5,2.5],t:['sawtooth','sawtooth','square'],f:1.35,g:1.15,w:[31,.008]},
p911:{b:62,s:310,m:[1,.5,2.02],t:['sawtooth','sawtooth','square'],f:1.6,g:1.1,w:[53,.005]}};
class AudioEngine{
 constructor(){this.ctx=null;this.muted=false;try{this.muted=localStorage.getItem('er_mute')==='1'}catch(e){}this.pThr=0;this.crk=0}
 init(){try{if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});return}
 const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=this.ctx=new A();
 this.m=c.createGain();this.m.gain.value=this.muted?0:.55;const lim=c.createDynamicsCompressor();lim.threshold.value=-10;lim.knee.value=12;lim.ratio.value=6;lim.attack.value=.004;lim.release.value=.2;this.m.connect(lim);lim.connect(c.destination);if(!this.vis&&typeof document!=='undefined'){this.vis=1;document.addEventListener('visibilitychange',()=>{const x=this.ctx;if(!x)return;try{if(document.hidden){if(x.state==='running')x.suspend().catch(()=>{})}else if(x.state==='suspended')x.resume().catch(()=>{})}catch(e){}})}this.mg=c.createGain();this.mg.gain.value=this.musLvl===undefined?.5:this.musLvl;this.mg.connect(this.m);
 // Engine: saw + sub-square + detuned harmonic through a lowpass. Pitch and
 // filter follow RPM; a second pair of oscillators adds a growl an octave down.
 this.eo=[];const mk=(type,f,g)=>{const o=c.createOscillator();o.type=type;o.frequency.value=f;const gn=c.createGain();gn.gain.value=g;o.connect(gn);return{o,g:gn}};
 this.ef=c.createBiquadFilter();this.ef.type='lowpass';this.ef.frequency.value=400;this.ef.Q.value=1.1;
 this.eg=c.createGain();this.eg.gain.value=0;this.ef.connect(this.eg);this.eg.connect(this.m);
 const e1=mk('sawtooth',60,.5),e2=mk('square',30,.55),e3=mk('sawtooth',121,.16);
 for(const e of[e1,e2,e3]){e.g.connect(this.ef);e.o.start();this.eo.push(e)}
 // Tyre/skid noise
 const b=c.createBuffer(1,c.sampleRate,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const n=c.createBufferSource();n.buffer=b;n.loop=true;
 const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=1900;f.Q.value=.8;this.ng=c.createGain();this.ng.gain.value=0;
 n.connect(f);f.connect(this.ng);this.ng.connect(this.m);n.start();
 // Intake/exhaust breath: same noise through a low band that follows RPM
 const n2=c.createBufferSource();n2.buffer=b;n2.loop=true;
 this.xf=c.createBiquadFilter();this.xf.type='bandpass';this.xf.frequency.value=300;this.xf.Q.value=1.4;
 this.xg=c.createGain();this.xg.gain.value=0;n2.connect(this.xf);this.xf.connect(this.xg);this.xg.connect(this.m);n2.start();
 // Road rumble: very low noise that grows with speed (tyres on asphalt)
 const n3=c.createBufferSource();n3.buffer=b;n3.loop=true;const rf=c.createBiquadFilter();rf.type='lowpass';rf.frequency.value=110;rf.Q.value=.5;this.rg=c.createGain();this.rg.gain.value=0;n3.connect(rf);rf.connect(this.rg);this.rg.connect(this.m);n3.start();
 }catch(e){this.ctx=null}}
 ambInit(){const c=this.ctx;if(this.A||!c)return;const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const src=(type,fr,q)=>{const n=c.createBufferSource();n.buffer=b;n.loop=true;const f=c.createBiquadFilter();f.type=type;f.frequency.value=fr;f.Q.value=q;const g=c.createGain();g.gain.value=0;n.connect(f);f.connect(g);g.connect(this.m);n.start();return g};
 this.A={rain:src('highpass',3200,.5),wind:src('lowpass',500,.6),city:src('bandpass',140,.7)};
 const o=c.createOscillator();o.type='sine';o.frequency.value=4300;const l=c.createOscillator();l.frequency.value=13;const lg=c.createGain();lg.gain.value=.5;const cg=c.createGain();cg.gain.value=0;const lm=c.createGain();lm.gain.value=.5;
 l.connect(lg);lg.connect(lm.gain);o.connect(lm);lm.connect(cg);cg.connect(this.m);o.start();l.start();this.A.cri=cg;
 // City zone layer: waves (sea cities) and a faint river breeze with soft chirps (Luxor, Aswan)
 const sw=c.createBufferSource();sw.buffer=b;sw.loop=true;const sf=c.createBiquadFilter();sf.type='lowpass';sf.frequency.value=520;sf.Q.value=.4;const sg=c.createGain();sg.gain.value=0;const sl=c.createOscillator();sl.frequency.value=.13;const slg=c.createGain();slg.gain.value=.012;sl.connect(slg);slg.connect(sg.gain);sw.connect(sf);sf.connect(sg);sg.connect(this.m);sw.start();sl.start();this.zs=sg;
 const nw=c.createBufferSource();nw.buffer=b;nw.loop=true;const nf=c.createBiquadFilter();nf.type='bandpass';nf.frequency.value=1400;nf.Q.value=.6;const ng2=c.createGain();ng2.gain.value=0;nw.connect(nf);nf.connect(ng2);ng2.connect(this.m);nw.start();this.zn=ng2}
 zone(z,on){const c=this.ctx;if(!c||!this.zs)return;const t=c.currentTime;this.zs.gain.setTargetAtTime(on&&z==='sea'?.03:0,t,1.2);this.zn.gain.setTargetAtTime(on&&z==='nile'?.012:0,t,1.2);if(on&&z==='nile'&&Math.random()<.004)this.tone(3000+Math.random()*1500,.07,'sine',.012,0,2400+Math.random()*900)}
 amb(atm,on){const c=this.ctx;if(!c)return;this.ambInit();const t=c.currentTime,A=this.A,w=on?{rain:this.rainGain(),wind:atm==='fog'?.05:.018,city:this.cityGain(),cri:atm==='night'?.012:0}:{rain:0,wind:0,city:0,cri:0};
 for(const k in w)A[k].gain.setTargetAtTime(w[k],t,.6);this.zone(this.zn2,on)}
 update(pct,drift,on,thr){const c=this.ctx;if(!c)return;const t=c.currentTime;this.amb(this.atm,on);pct=Math.max(0,Math.min(1,pct||0));thr=thr||0;
 const P=PROF[this.prof]||PROF.verna;if(this._pk!==this.prof){this._pk=this.prof;for(let i=0;i<3;i++)this.eo[i].o.type=P.t[i]}
 const base=P.b+pct*P.s,load=on?(.35+thr*.65):0;
 for(let i=0;i<3;i++){const o=this.eo[i].o;o.frequency.setTargetAtTime(base*P.m[i]*(1+Math.sin(t*P.w[0]+i)*P.w[1]),t,.03)}
 this.ef.frequency.setTargetAtTime((280+pct*900+thr*1400)*P.f,t,.05);
 this.eg.gain.setTargetAtTime(on?(.06+pct*.05+thr*.09)*P.g:0,t,.06);
 this.xf.frequency.setTargetAtTime(160+pct*420,t,.05);
 this.xg.gain.setTargetAtTime(on?(.015+thr*.05):0,t,.08);
 this.ng.gain.setTargetAtTime(on&&drift?.13:0,t,.05);
 if(this.rg)this.rg.gain.setTargetAtTime(on?Math.min(.045,pct*pct*.06):0,t,.12);
 // Exhaust crackle when lifting off at revs
 if(on&&this.pThr>.55&&thr<.15&&pct>.45&&this.crk<=0){this.crk=.25+Math.random()*.3}
 this.pThr=thr;
 if(this.crk>0){this.crk-=1/60;if(Math.random()<.16)this.tone(70+Math.random()*90,.05,'square',.045)}}
 tone(f,d,type,v,w,to,bus){const c=this.ctx;if(!c)return;try{const t=c.currentTime+(w||0),o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
 if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(bus||this.m);o.start(t);o.stop(t+d+.02)}catch(e){}}
 horn(){const H={verna:[415,523,.55,'square'],taxi:[392,494,.7,'square'],micro:[311,392,.75,'square'],fiat:[587,740,.35,'square'],empow:[440,554,.5,'square'],amg:[349,440,.6,'sawtooth'],m4:[370,466,.55,'sawtooth'],p911:[494,622,.45,'sawtooth']},h=H[this.prof]||H.verna;this.hornV=h.join(',');this.tone(h[0],h[2],h[3],h[3]==='sawtooth'?.05:.08);this.tone(h[1],h[2],h[3],h[3]==='sawtooth'?.05:.08)}
 shipHorn(){this.shN=(this.shN||0)+1;this.tone(98,1.4,'sawtooth',.07);this.tone(147,1.4,'sawtooth',.045)}
 setMus(v){this.musLvl=v;if(this.mg)this.mg.gain.value=v}
 musGain(){return this.mg?this.mg.gain.value:(this.musLvl===undefined?.5:this.musLvl)}
 crashLevel(f){return Math.max(0,Math.min(1,((f===undefined?6:f)-2)/8))}
 thud(f){const L=this.crashLevel(f);this.tone(150-70*L,.18+.28*L,'sine',.1+.5*L,0,40-12*L)}
 coin(n){const now=(typeof performance!=='undefined'?performance.now():Date.now());this.cnT=this.cnT||0;this.cn=now-this.cnT<4000?Math.min(4,(this.cn||0)+1):1;this.cnT=now;const k=Math.min(4,Math.max(1,n||this.cn))-1,mu=Math.pow(2,k*2/12);this.tone(988*mu,.08,'square',.06);this.tone(1319*mu,.2,'square',.06,.08)}
 ping(){this.tone(880,.12,'sine',.07);this.tone(1175,.22,'sine',.07,.11)}
 fare(){this.tone(523,.14,'triangle',.07,.3);this.tone(659,.14,'triangle',.07,.42);this.tone(784,.14,'triangle',.07,.54);this.tone(1047,.4,'triangle',.08,.66)}
 flash(){this.tone(2200,.12,'triangle',.08)}
 unlock(){this.tone(660,.1,'square',.07);this.tone(880,.1,'square',.07,.1);this.tone(1320,.22,'square',.07,.2)}
 music(st){const c=this.ctx;if(!c)return;if(this.mtm){clearInterval(this.mtm);this.mtm=null}if(!st)return;let i=0;const T={1:{sc:[0,3,5,7,10,12,10,7],base:220,tp:'triangle',ms:290},2:{sc:[0,4,7,12,7,4],base:262,tp:'square',ms:290},3:{sc:[0,2,4,7,9,7,4,2],base:247,tp:'sine',ms:340},4:{sc:[0,3,7,10,7,3,5,2],base:196,tp:'triangle',ms:380}},t=T[st]||T[2],sc=t.sc,base=t.base,tp=t.tp;this.mtm=setInterval(()=>{if(this.muted)return;const n=sc[i%sc.length];i++;this.tone(base*Math.pow(2,n/12),.24,tp,.045,0,null,this.mg);if(i%2===0)this.tone(base/4,.32,'sine',.05,0,null,this.mg)},t.ms)}
 cityGain(){if(!this.ctx)return 0;const b=this.atm==='night'?.02:.035;return b*(.3+.7*(this.cityK===undefined?1:this.cityK))}
 rainGain(){if(!this.ctx||this.atm!=='rain')return 0;return .02+.08*(this.rainK||0)}
 mute(){this.muted=!this.muted;if(this.m)this.m.gain.value=this.muted?0:.55;try{localStorage.setItem('er_mute',this.muted?'1':'0')}catch(e){}return this.muted}
}
S.AudioEngine=AudioEngine;})(window.SS);
