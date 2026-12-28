(()=>{var ye,Ir,Ke,Pn,hc,uc=!0,Mu=!0,dc=!1,cc=0,Ls=0,yu={},bn={sector:0,mode:"menu"};function Bi(){if(!ye){try{ye=new(window.AudioContext||window.webkitAudioContext)}catch{return}Ir=ye.createGain();let n=ye.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=5,Ir.connect(n),n.connect(ye.destination),Pn=ye.createGain(),Pn.connect(Ir),Ke=ye.createGain(),Ke.connect(Ir),hc=ye.createBuffer(1,ye.sampleRate,ye.sampleRate);let t=hc.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;fc(),Ls=ye.currentTime+.1,setInterval(rp,40)}ye.state!=="running"&&ye.resume().catch(()=>{})}function fc(){ye&&(Ir.gain.value=dc?0:.6,Ke.gain.value=uc?1:0,Pn.gain.value=Mu?.42:0)}function Ga(n,t){uc=!!n,Mu=!!t,fc()}function pc(n){dc=n,fc()}function bu(n){ye&&(n?ye.suspend().catch(()=>{}):ye.resume().catch(()=>{}))}var vn=n=>440*2**((n-69)/12);function re(n,t,e,i,s="sine",r,a=Ke,o){let l=ye.createOscillator(),c=ye.createGain();if(l.type=s,l.frequency.setValueAtTime(n,t),r&&l.frequency.exponentialRampToValueAtTime(r,t+e),c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(i,t+.006),c.gain.exponentialRampToValueAtTime(1e-4,t+e),o){let h=ye.createBiquadFilter();h.type="lowpass",h.Q.value=6,h.frequency.setValueAtTime(o,t),h.frequency.exponentialRampToValueAtTime(Math.max(80,o*.25),t+e),l.connect(h),h.connect(c)}else l.connect(c);c.connect(a),l.start(t),l.stop(t+e+.02)}function on(n,t,e,i,s,r=1,a=Ke,o="bandpass"){let l=ye.createBufferSource(),c=ye.createBiquadFilter(),h=ye.createGain();l.buffer=hc,l.loop=!0,c.type=o,c.Q.value=r,c.frequency.setValueAtTime(i,n),s&&c.frequency.exponentialRampToValueAtTime(s,n+t),h.gain.setValueAtTime(e,n),h.gain.exponentialRampToValueAtTime(1e-4,n+t),l.connect(c),c.connect(h),h.connect(a),l.start(n,Math.random()*.7),l.stop(n+t+.02)}var ep=[[0,3,7],[8,12,15],[3,7,10],[10,14,17]],np=[45,47,43,48,41,46],ip=[0,1,2,1,0,2,1,2],sp=[12,0,0,15,0,14,0,12,0,0,19,0,17,0,15,0];function rp(){if(!ye||ye.state!=="running"||bn.mode==="off")return;Ls<ye.currentTime-.3&&(Ls=ye.currentTime+.05);let n=bn.mode==="boss",t=bn.mode==="menu",e=n?.108:t?.16:.122;for(;Ls<ye.currentTime+.14;){let i=cc%128,s=i%16,r=ep[(i>>4)%4],a=np[bn.sector],o=Ls,l=(cc>>7)%4;t||(s%4===0&&(re(150,o,.16,.9,"sine",42,Pn),on(o,.02,.25,3e3,0,1,Pn)),s%8===4&&(on(o,.14,.42,1900,900,.7,Pn),re(210,o,.08,.2,"triangle",120,Pn)),s%2===0&&on(o,.03,s%4===2?.2:.09,8500,0,1.2,Pn),n&&s%4===3&&on(o,.025,.12,9e3,0,1,Pn)),(t?s%8===0:s%2===0||n)&&re(vn(a-12+r[0]+(s%8===6?12:0)),o,t?.9:.13,t?.32:.34,"sawtooth",0,Pn,t?260:n?720:480),(t||l!==3)&&re(vn(a+12+r[ip[s%8]]+(s>=8?12:0)),o,.16,t?.09:.1,"square",0,Pn,t?1400:2400);let c=sp[s];if(c&&(n||l%2===1)&&!t&&re(vn(a+24+c-12+(r[0]%12===10?-2:0)),o,.2,.11,"sawtooth",0,Pn,3e3),s===0)for(let h of r)re(vn(a+12+h),o,e*15,.045,"sawtooth",0,Pn,900);cc++,Ls+=e}}var ap={shot:.055,spark:.05,boom:.05,clank:.09,spit:.07,scrap:.035,zap:.08,burst:.07,fizz:.05};function Me(n,t=0){if(!ye||!uc||dc||ye.state!=="running")return;let e=ye.currentTime,i=n==="shot"?n+t:n;if(e-(yu[i]??-9)<(ap[n]??.03))return;yu[i]=e;let s=(r,a,o)=>{on(e,a,r,1500,90,.5,Ke,"lowpass"),re(o,e,a*.8,r*.8,"sine",32),on(e,a*.25,r*.5,4200,900,.8)};switch(n){case"shot":t==="main"||t==="heavy"?re(t==="heavy"?420:920,e,.07,.035,"square",t==="heavy"?130:330):t==="gat"?on(e,.045,.07,2300,900,1.5):t==="fan"?on(e,.09,.1,1500,600,1):t==="rocket"?on(e,.32,.1,500,1900,1):t==="lance"?re(2300,e,.2,.07,"sawtooth",260):t==="orb"&&re(230,e,.28,.13,"sine",90);break;case"zap":on(e,.08,.09,5200,2600,3),re(1500,e,.06,.03,"sawtooth",700);break;case"spark":on(e,.03,.045,3600,0,2);break;case"clank":re(1900,e,.06,.03,"triangle",1500);break;case"burst":on(e,.2,.16,900,160,.7,Ke,"lowpass");break;case"boom":s(.16+Math.min(.3,t*.22),.25+t*.3,130);break;case"gunoff":s(.55,.7,150),[64,71,76].forEach((r,a)=>re(vn(r),e+.06+a*.05,.25,.1,"square",0,Ke,3e3));break;case"bossboom":s(.4,.5,120);break;case"bossgone":s(.95,2.2,110),on(e+.1,1.8,.4,700,60,.5,Ke,"lowpass");break;case"bolt":re(180,e,.1,.3,"square",90,Ke,1200),on(e,.05,.28,2800,0,2),re(vn(76+t*2),e+.07,.16,.13,"triangle"),re(vn(83+t*2),e+.13,.22,.13,"triangle");break;case"lost":s(.4,.4,170),re(520,e,.3,.12,"sawtooth",120);break;case"hurt":s(.6,.6,150),re(300,e,.45,.2,"sawtooth",60);break;case"block":re(620,e,.18,.18,"sine",1240),on(e,.1,.12,3e3,0,3);break;case"dead":s(.9,1.5,140),re(400,e,1.3,.2,"sawtooth",35);break;case"nova":s(.8,1.3,200),re(180,e,.9,.24,"sawtooth",1500,Ke,5e3);break;case"charge":re(260,e,.7,.07,"sawtooth",1200,Ke,2600);break;case"beam":on(e,.45,.2,900,500,2),re(150,e,.45,.16,"sawtooth",110,Ke,1800);break;case"spit":re(330,e,.06,.04,"triangle",170);break;case"launch":on(e,.4,.14,380,1500,1);break;case"lock":re(1250,e,.06,.08,"square"),re(1250,e+.1,.06,.08,"square");break;case"slam":s(.7,.8,95);break;case"warning":for(let r=0;r<3;r++)re(440,e+r*.62,.26,.14,"square",0,Ke,1800),re(330,e+r*.62+.28,.28,.14,"square",0,Ke,1500);break;case"open":re(220,e,.5,.2,"sawtooth",880,Ke,4e3),s(.4,.6,120);break;case"angry":re(110,e,.9,.3,"sawtooth",70,Ke,1500);break;case"scrap":re(vn(88+t%8),e,.05,.045,"triangle");break;case"cap":[72,79,84,91].forEach((r,a)=>re(vn(r),e+a*.05,.2,.12,"triangle"));break;case"ready":[79,86].forEach((r,a)=>re(vn(r),e+a*.08,.3,.11,"triangle"));break;case"won":[64,67,71,76,79,83,88].forEach((r,a)=>{re(vn(r),e+a*.09,.45,.13,"triangle"),re(vn(r-12),e+a*.09,.4,.06,"square",0,Ke,2e3)});break;case"star":re(vn(79+t*5),e,.5,.17,"triangle"),re(vn(91+t*5),e,.3,.06);break;case"tap":re(700,e,.05,.07,"triangle",900);break;case"buy":[76,83,88].forEach((r,a)=>re(vn(r),e+a*.06,.2,.12,"triangle"));break;case"no":re(170,e,.13,.12,"square",120,Ke,900);break}}function Su(n,t=.7,e={}){let i=n.p;if(e.t=(e.t||0)-1,e.t>0&&e.last)return e.last;e.t=Math.round(3+(1-t)*10);let s=null,r=1e9;for(let h of n.items)if(h.type!=="scrap"&&h.wait<=0){let d=Math.hypot(h.x-i.x,h.y-i.y);d<r&&(r=d,s={x:h.x,y:Math.min(h.y,n.H*.05)})}if(!s){let h=null,d=-1e9;for(let u of n.en){if(u.dead||u.inv||u.y<i.y+.5)continue;let f=(u.type==="gunner"?5:u.type==="hauler"?4:u.bossy?3:0)-Math.abs(u.x-i.x)*.6;f>d&&(d=f,h=u)}s={x:h?h.x+h.r*.3:0,y:-n.H*.6}}let a=i.x,o=i.y,l=-1e9,c=.25+t*.5;for(let h=0;h<25;h++){let d=h*2.4,u=h?.35+h/25*2.6:0,f=Math.max(-n.W+.7,Math.min(n.W-.7,i.x+Math.cos(d)*u)),m=Math.max(-n.H+1.2,Math.min(n.H*.1,i.y+Math.sin(d)*u)),x=-Math.hypot(f-s.x,(m-s.y)*.7)*1.1,g=(M,E,y,S,w)=>{for(let P of[.08,c*.5,c]){let _=Math.min(1,P*4),T=Math.hypot(i.x+(f-i.x)*_-M-y*P,i.y+(m-i.y)*_-E-S*P)-w;T<.65&&(x-=(.65-T)*34*t)}};for(let M of n.bullets)Math.hypot(M.x-i.x,M.y-i.y)<5&&g(M.x,M.y,M.vx,M.vy,M.r+.1);for(let M of n.en)!M.dead&&Math.hypot(M.x-i.x,M.y-i.y)<6&&g(M.x,M.y,M.vx||0,M.vy||0,M.r+.2);for(let M of n.beams){let E=Math.sin(M.a),y=Math.cos(M.a),S=f-M.x,w=m-M.y;if(S*E+w*y>0){let P=Math.abs(S*y-w*E)-M.w;P<.7&&(x-=(.7-P)*30*t)}}let p=n.boss;p&&p.warnRam&&Math.abs(f-p.x)<2&&(x-=20*t),p&&p.slamT>.8&&Math.abs(f-p.guns[p.slamI].x)<1.2&&(x-=20*t),x>l&&(l=x,a=f,o=m)}return e.last={tx:a,ty:o,nova:n.nova>=1&&(n.bullets.length>14||n.boss&&n.boss.in<=0&&!n.boss.dead)}}var bi={gat:{name:"Gatling",color:"#ffb52e",about:"Fast bolts, straight ahead"},fan:{name:"Scatter",color:"#a8ff3a",about:"A wide spray of shots"},rocket:{name:"Rockets",color:"#ff7a3c",about:"Chase aliens and blow up"},lance:{name:"Lance",color:"#3fd8ff",about:"Cuts through everything in line"},arc:{name:"Arc coil",color:"#b98aff",about:"Lightning that jumps between aliens"},orb:{name:"Plasma",color:"#3affc0",about:"Slow, huge, explodes wide"},plate:{name:"Armour",color:"#dfe9ff",about:"Takes two hits for you"}},j_=Object.keys(bi),Pr={shield:{name:"Shield",color:"#5ad1ff"},over:{name:"Overdrive",color:"#ffd23a"},repair:{name:"Repair",color:"#6dff8a"},slow:{name:"Slow time",color:"#c79bff"},nova:{name:"Nova charge",color:"#ff8ad8"}},as={sparrow:{name:"Sparrow",cost:0,need:0,speed:1,hull:3,gun:"twin",about:"Quick, honest, all-round"},manta:{name:"Manta",cost:500,need:4,speed:.95,hull:3,gun:"wide",about:"Its own guns fire three ways"},needle:{name:"Needle",cost:1100,need:8,speed:1.2,hull:2,gun:"pierce",about:"Very fast. Shots pass through aliens"},anvil:{name:"Anvil",cost:2e3,need:12,speed:.85,hull:5,gun:"heavy",about:"Slow, tough, hits like a hammer"},halo:{name:"Halo",cost:3200,need:20,speed:1.05,hull:3,gun:"seek",about:"Its shots bend towards aliens"}},Lr={gun:{name:"Main gun",max:6,base:80,about:"Your built-in gun hits harder"},hull:{name:"Hull",max:3,base:220,about:"One more hull point"},start:{name:"Head start",max:3,base:180,about:"Begin each level with one more gun"},bolts:{name:"Bolts",max:2,base:400,about:"Room for one more pair of guns"},magnet:{name:"Magnet",max:4,base:70,about:"Guns and scrap fly to you from further away"},nova:{name:"Nova",max:4,base:120,about:"Charges faster and hits harder"}},Wa=(n,t)=>Math.round(Lr[n].base*1.75**t/10)*10,Ln=[{name:"Ember Belt",guns:["gat","fan","rocket"],minis:["gunship","gunship","cruiser"],boss:"pincer"},{name:"Frost Ring",guns:["lance","gat","fan","plate"],minis:["cruiser","gunship","carrier"],boss:"breaker"},{name:"Green Bloom",guns:["orb","rocket","fan","gat"],minis:["carrier","cruiser","gunship"],boss:"queen"},{name:"Storm Foundry",guns:["arc","lance","plate","rocket"],minis:["cruiser","carrier","cruiser"],boss:"twins"},{name:"Dying Sun",guns:["orb","arc","gat","rocket"],minis:["gunship","carrier","cruiser"],boss:"eater"},{name:"Black Rift",guns:["lance","arc","orb","plate","rocket"],minis:["carrier","cruiser","gunship"],boss:"serpent"}],li=Ln.length*4,mc={dart:{hp:2,r:.5,scrap:1,score:10},wasp:{hp:5,r:.55,scrap:1,score:20},gunner:{hp:11,r:.72,scrap:2,score:50},kami:{hp:4,r:.5,scrap:1,score:25},rock:{hp:9,r:.85,scrap:1,score:15},pebble:{hp:2,r:.42,scrap:0,score:5},mine:{hp:4,r:.5,scrap:1,score:20},lancer:{hp:14,r:.7,scrap:2,score:45},jelly:{hp:12,r:.8,scrap:1,score:35},blob:{hp:3,r:.42,scrap:0,score:10},warden:{hp:22,r:.85,scrap:3,score:60},corvette:{hp:60,r:1.25,scrap:6,score:150},hauler:{hp:24,r:1,scrap:9,score:80},missile:{hp:2,r:.32,scrap:0,score:5}},Xa={dart:0,wasp:1,rock:2,kami:3,lancer:4,mine:5,jelly:8,warden:12,corvette:10},wu={gunship:{name:["Talon","Icefang","Thornback","Livewire","Cinder","Null"],hp:90,gunHp:32,r:1.2,core:[0,.1],guns:[[-1.7,-.35,"?"],[1.7,-.35,"?"]],open:["aimed","ring","fan"]},cruiser:{name:["Ironjaw","Glacier","Brackenhulk","Dynamo","Coronal","Eventide"],hp:120,gunHp:32,r:1.25,core:[0,-.5],guns:[[-1.35,.9,"?"],[1.35,.9,"?"],[-2.1,-.5,"?"],[2.1,-.5,"?"]],open:["fan","curtain","aimed"]},carrier:{name:["Hivemother","Floe","Sporeship","Galvanic","Prominence","Umbra"],hp:130,gunHp:40,r:1.3,core:[0,-.2],guns:[[-2.3,.2,"?"],[2.3,.2,"?"],[0,-1.7,"?"]],open:["brood","ring","fan"]},pincer:{name:"Old Pincer",hp:170,gunHp:46,r:1.35,core:[0,0],guns:[[-2.55,-1.1,"gat"],[2.55,-1.1,"rocket"],[-1.35,.9,"fan"],[1.35,.9,"fan"]],extra:"slam",open:["slam","fan","ring","slam","aimed"]},breaker:{name:"The Icebreaker",hp:190,gunHp:42,r:1.2,core:[0,1.4],guns:[[-1,-.6,"lance"],[1,-.6,"lance"],[-1.45,.7,"gat"],[1.45,.7,"gat"],[0,-1.9,"plate"]],extra:"ram",open:["ram","curtain","aimed","fan"]},queen:{name:"Brood Queen",hp:230,gunHp:48,r:1.5,core:[0,.2],guns:[[-2.2,.8,"orb"],[2.2,.8,"orb"],[-1.8,-1.1,"rocket"],[1.8,-1.1,"fan"]],extra:"brood",open:["spiral","brood","ring","spiral"]},twins:{name:"The Foundry Twins",hp:240,gunHp:46,r:1.25,core:[0,0],guns:[[-.9,-.8,"arc"],[.9,-.8,"rocket"],[-.9,.8,"lance"],[.9,.8,"plate"]],extra:"saw",open:["saw","aimed","curtain","ring"]},eater:{name:"Sun Eater",hp:280,gunHp:44,r:1.4,core:[0,0],ring:2.35,guns:[[0,0,"orb"],[0,0,"gat"],[0,0,"arc"],[0,0,"orb"],[0,0,"rocket"],[0,0,"arc"]],extra:"star",open:["star","spiral","ring","star","fan"]},serpent:{name:"Rift Serpent",hp:230,gunHp:24,r:1.25,core:[0,0],guns:[[0,0,"lance"],[0,0,"arc"],[0,0,"orb"],[0,0,"rocket"],[0,0,"gat"],[0,0,"plate"],[0,0,"arc"],[0,0,"orb"]],extra:"spiral",open:["spiral","star","aimed","ring","curtain"]}},gc=["gunship","cruiser","pincer","carrier","breaker","cruiser","queen","gunship","twins","carrier","eater","serpent"];var qa="wreckwing.save",ki=null;var ci={onLate:null,onMute:null,mobile:matchMedia("(pointer: coarse)").matches},Au=n=>{try{let t=JSON.parse(n);return t&&t.v?t:null}catch{return null}},Ya=window.Native,Eu=()=>{try{return Au(Ya?Ya.load():localStorage.getItem(qa))}catch{return null}};async function lp(){let n=window.CrazyGames&&window.CrazyGames.SDK;if(!n||(await n.init(),n.environment!=="crazygames"&&n.environment!=="local"))return null;try{ci.mobile=n.user.systemInfo.device.type!=="desktop"}catch{}try{let t=e=>ci.onMute&&ci.onMute(!!e.muteAudio);t(n.game.settings||{}),n.game.addSettingsChangeListener(t),ci.muted=!!(n.game.settings||{}).muteAudio}catch{}return n}var Tu=()=>{try{return Au(ki.data.getItem(qa))}catch{return null}};async function Ru(){let n=lp().catch(()=>null),t=await Promise.race([n,new Promise(e=>setTimeout(()=>e("late"),3e3))]);return t==="late"?(n.then(e=>{if(e){ki=e;let i=Tu();ci.onLate&&ci.onLate(i)}}),Eu()):(ki=t,ki&&Tu()||Eu())}function Cu(n){let t=JSON.stringify(n);if(ki)try{ki.data.setItem(qa,t);return}catch{}try{Ya?Ya.save(t):localStorage.setItem(qa,t)}catch{}}var xc=n=>{if(ki)try{ki.game[n]()}catch{}},vc=()=>xc("gameplayStart"),_c=()=>xc("gameplayStop"),yc=()=>xc("happytime");var Gn=Math.PI*2,dn=(n,t,e)=>n<t?t:n>e?e:n,Sn=Math.hypot;function zi(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Dr=[[-.78,-.05],[.78,-.05],[-1.22,-.35],[1.22,-.35],[-.42,-.85],[.42,-.85],[-1.66,-.68],[1.66,-.68],[-.98,-1.12],[.98,-1.12]],hp=30,$a=class{constructor({level:t=0,ship:e="sparrow",up:i={},W:s=8,H:r=7.2,seed:a=1,gauntlet:o=!1,parts:l=null,atBoss:c=!1}={}){Object.assign(this,{level:t,up:{gun:0,hull:0,start:0,bolts:0,magnet:0,nova:0,...i},W:s,H:r,gauntlet:o}),this.rand=zi(a*7919+t*131+17),this.sector=Math.min(5,t>>2),this.stage=t%4,this.t=0,this.events=[];let h=as[e];this.shipId=e,this.maxHull=h.hull+this.up.hull,this.slots=6+this.up.bolts*2,this.p={x:0,y:-r*.62,vx:0,vy:0,hull:this.maxHull,parts:[],shield:0,over:0,safe:1.5,cool:0,speed:h.speed,gun:h.gun,dead:!1,fired:0},this.nova=.35,this.slow=0,this.score=0,this.scrap=0,this.kills=0,this.spawned=0,this.hullLost=0,this.partsLost=0,this.stolen=0,this.combo=0,this.comboT=0,this.shots=[],this.bullets=[],this.en=[],this.items=[],this.beams=[],this.queue=[],this.timers=[],this.boss=null,this.round=0,this.sinceGun=0,this.state="play",this.endT=0,this.calm=0,this.setPower();let d=Ln[this.sector].guns;if(l)for(let f of l.slice(0,this.slots))this.attach(f.kind,f.lvl,!0);let u=this.up.start+(c?2:0);for(let f=this.p.parts.length;f<u;f++)this.attach(d[f%d.length],1,!0);o?(this.length=6,this.supply()):c?(this.length=1,this.t=0):this.script(),this.startLength=this.length}setPower(){let t=this.level;this.hard=t/(li-1),this.hpMul=1+t*.15+Math.max(0,t-9)*.075,this.speedMul=.86+this.hard*.44}say(...t){this.events.push(t)}later(t,e){this.timers.push({t,f:e})}pick(t){return t[Math.floor(this.rand()*t.length)]}script(){let t=this.level,e=this.rand,i=Ln[this.sector].guns,s=(m,x,g={})=>this.queue.push({t:m,type:x,...g});this.length=t===0?30:42+this.stage*5+this.sector*2;let r=Object.keys(Xa).filter(m=>Xa[m]<=t),a=r.filter(m=>Xa[m]===t),o=1.2,l=0,c=t===0?5.5:3.5,h=0,d=t===0?[20]:[this.length*.38,this.length*.78],u=m=>{let x=(e()*2-1)*.6,g=e()<.5?-1:1,p=Math.floor(this.hard*3);if(m==="dart"){let M=4+p+(t?1:0),E=Math.floor(e()*3);for(let y=0;y<M;y++)s(o+(E===1?0:y*.28),"dart",{x:E===1?(y/(M-1)-.5)*1.5:E===2?y%2?.6:-.6:x,wave:E===1?.1:.3,ph:E===0?y*.1:0});return 2.6}if(m==="wasp"){let M=3+Math.min(3,1+p);for(let E=0;E<M;E++)s(o+E*.18,"wasp",{x:g*1.15,slot:[(E/(M-1)-.5)*1.5,.72-E%2*.16]});return 4.2}if(m==="rock"){for(let M=0;M<4+p;M++)s(o+M*.55,"rock",{x:(e()*2-1)*.9});return 3}if(m==="kami"){for(let M=0;M<2+p;M++)s(o+M*.7,"kami",{x:(e()*2-1)*.8});return 3}if(m==="lancer"){for(let M=0;M<(t>10?3:2);M++)s(o+M*.8,"lancer",{x:M%2?.5:-.5,slot:[(M===2?0:M%2?.5:-.5)+(e()-.5)*.3,.8]});return 4.2}if(m==="mine"){for(let M=0;M<5+p;M++)s(o+e()*1.6,"mine",{x:((M+.5)/(5+p)-.5)*1.8});return 3}if(m==="jelly"){for(let M=0;M<2+(p>1?1:0);M++)s(o+M*.8,"jelly",{x:(e()*2-1)*.7});return 3.8}if(m==="warden"){s(o,"warden",{x,slot:[x,.5]});for(let M=0;M<3;M++)s(o+.4,"wasp",{x:x+(M-1)*.3,slot:[dn(x+(M-1)*.35,-.85,.85),.78]});return 5}return s(o,"corvette",{x:x*.6,slot:[x*.6,.62],gun:this.pick(i)}),6},f="";for(;o<this.length;){if(o>=c){let x=h<i.length?i[h]:this.pick(i);s(o,"gunner",{x:(e()*2-1)*.5,slot:[(e()*2-1)*.55,.62],gun:x}),t>5&&h%2&&s(o+1,"gunner",{x:.6,slot:[(e()*2-1)*.6,.76],gun:this.pick(i)}),h++,c+=t===0?9:10.5,o+=1.6}d.length&&o>=d[0]&&(d.shift(),s(o,"hauler",{side:e()<.5?-1:1}),o+=1);let m=l===1&&a.length?a[0]:this.pick(r);m===f&&(m=this.pick(r)),f=m,l++,o+=u(m)*(1.12-this.hard*.5)}this.queue.sort((m,x)=>m.t-x.t),this.total=this.queue.length}supply(){let t=Ln[this.sector].guns,e=this.t;this.queue.push({t:e+.5,type:"gunner",x:-.4,slot:[-.4,.6],gun:this.pick(t)},{t:e+1.2,type:"gunner",x:.4,slot:[.4,.6],gun:this.pick(t)},{t:e+2,type:"hauler",side:1})}spawn(t,e={}){let i=mc[t],s=i.hp*this.hpMul,r={type:t,x:0,y:this.H+1.2,vx:0,vy:0,hp:s,max:s,r:i.r,t:0,flash:0,dead:!1,a:0,cool:1+this.rand()*1.2,state:0,bossy:!1,...e};return e.x!==void 0&&!e.world&&(r.x=dn(e.x,-1.3,1.3)*this.W),t==="hauler"&&(r.x=r.side*(this.W+1.5),r.y=this.H*.55),e.x!==void 0&&(r.x0=r.x),Math.abs(r.x)>this.W&&!e.world&&(r.y=this.H*.7),r.spin=(this.rand()-.5)*3,this.en.push(r),!e.world&&t!=="missile"&&this.spawned++,r}attach(t,e=1,i){let s=this.p.parts,r=t==="plate",a=h=>(s.push({kind:t,lvl:e,slot:h,cool:0,hp:r?1+e:1,age:i?1:0,kick:0}),"new"),o,l=-1;for(let h=0;h<this.slots&&l<0;h++)s.some(d=>d.slot===h)||(l=h);let c=s.filter(h=>h.kind===t&&h.lvl<3).sort((h,d)=>h.lvl-d.lvl)[0];if(l>=0)o=a(l);else if(c)c.lvl=Math.min(3,c.lvl+1),c.age=0,r&&(c.hp=1+c.lvl),l=c.slot,o="up";else{let h=s.filter(d=>d.lvl<=e).sort((d,u)=>d.lvl-u.lvl)[0];if(!h)return this.gainScrap(5),"scrap";s.splice(s.indexOf(h),1),l=h.slot,o=a(l)}return i||(this.stolen++,this.say("bolt",t,l,o)),o}gainScrap(t){this.scrap+=t}power(){return 1+this.up.gun*.22}shoot(t,e,i,s,r,a,o={}){this.shots.length<260&&this.shots.push({x:t,y:e,vx:Math.sin(i)*s,vy:Math.cos(i)*s,d:r,kind:a,r:.16,life:2.2,pierce:0,home:0,splash:0,hit:null,t:0,...o})}fire(t){let e=this.p,i=e.over>0?1.8:1,s=this.power();if(e.cool-=t*i,e.cool<=0){if(e.fired=1,this.say("shot","main",e.x,e.y),e.gun==="twin"){e.cool=.13;for(let r of[-1,1])this.shoot(e.x+r*.2,e.y+.7,0,21,1.25*s,"main")}if(e.gun==="wide"){e.cool=.15;for(let r of[-1,0,1])this.shoot(e.x+r*.24,e.y+.5,r*.17,19,1.15*s,"main")}if(e.gun==="pierce"&&(e.cool=.17,this.shoot(e.x,e.y+.9,0,27,3.1*s,"main",{pierce:3})),e.gun==="heavy"){e.cool=.3;for(let r of[-1,1])this.shoot(e.x+r*.34,e.y+.6,0,18,3.6*s,"heavy",{splash:.9,r:.24})}if(e.gun==="seek"){e.cool=.14;for(let r of[-1,1])this.shoot(e.x+r*.3,e.y+.4,r*.35,17,1.3*s,"main",{home:5})}}for(let r of e.parts){if(r.age+=t,r.kick=Math.max(0,r.kick-t*7),r.kind==="plate"||(r.cool-=t*i,r.cool>0))continue;let[a,o]=Dr[r.slot],l=e.x+a,c=e.y+o+.45,h=r.lvl,d=1+(h-1)*.55;if(r.kick=1,r.kind==="gat"&&(r.cool=.14,this.shoot(l,c,(this.rand()-.5)*.07,22,1*d,"gat")),r.kind==="fan"){r.cool=.4;let u=2+h;for(let f=0;f<u;f++)this.shoot(l,c,(f/(u-1)-.5)*(.5+h*.1)+a*.06,17,.95*(1+h*.12),"fan",{life:.95})}if(r.kind==="rocket"&&(r.cool=.85,this.shoot(l,c,a*.4,9,3.6*d,"rocket",{home:7,splash:1.1,r:.24,life:2.6})),r.kind==="lance"&&(r.cool=.8,this.shoot(l,c,0,38,4.2*d,"lance",{pierce:99,r:.2})),r.kind==="orb"&&(r.cool=1.25,this.shoot(l,c,0,9.5,5.6*d,"orb",{splash:1.9,r:.42,life:2.4})),r.kind==="arc"){r.cool=.36;let u=this.zap(l,c,6.5,1+h,1.55*d);if(u)this.say("zap",u);else{r.kick=0,r.cool=.1;continue}}this.say("shot",r.kind,l,c)}}zap(t,e,i,s,r){let a=[[t,e]],o=[];for(let l=0;l<=s;l++){let c=null,h=l?3.4:i;for(let d of this.en){if(d.inv||d.dead||o.includes(d)||d.y>this.H+.3)continue;let u=Sn(d.x-t,d.y-e)-d.r;u<h&&(h=u,c=d)}if(!c)break;o.push(c),t=c.x,e=c.y,a.push([t,e])}for(let l of o)this.damage(l,r,l.x,l.y);return a.length>1?a:null}damage(t,e,i,s){return t.dead?!1:t.inv?(this.say("clank",i,s),!1):t.type==="warden"&&t.face>0&&s<t.y-.2?(t.face-=e,t.flash=.6,t.face<=0&&this.say("break",t.x,t.y-.6),!0):(t.hp-=e,t.flash=1,t.hp<=0&&this.kill(t),!0)}splash(t,e,i,s,r){for(let a of[...this.en])a!==r&&!a.dead&&!a.inv&&Sn(a.x-t,a.y-e)<i+a.r&&this.damage(a,s,a.x,a.y)}kill(t){t.dead=!0;let e=mc[t.type];if(this.combo++,this.comboT=2.2,t.type==="gun"){this.gunBroken(t);return}if(t.type==="core"){this.bossDown();return}this.kills+=t.type==="missile"||t.type==="pebble"||t.type==="blob"||t.minion?0:1,this.score+=Math.round(e.score*(1+Math.min(1,this.combo*.02))*(1+this.hard)),this.nova=Math.min(1,this.nova+(.012+e.hp*.0011)*(1+this.up.nova*.2)),this.say("boom",t.x,t.y,t.r,t.type);for(let i=0;i<e.scrap;i++)this.item("scrap",t.x,t.y);if((t.type==="gunner"||t.type==="corvette")&&this.item("part",t.x,t.y,{kind:t.gun,lvl:t.type==="corvette"?2:1}),t.type==="warden"&&this.item("part",t.x,t.y,{kind:"plate",lvl:1}),t.type==="hauler"?this.item("cap",t.x,t.y,{kind:this.p.hull<this.maxHull&&this.rand()<.6?"repair":this.pick(["shield","over","slow","nova"])}):!t.minion&&e.scrap&&this.rand()<.035&&this.item("cap",t.x,t.y,{kind:this.pick(["shield","over","slow","nova"])}),t.type==="rock")for(let i of[-1,1])this.spawn("pebble",{world:!0,x:t.x+i*.3,y:t.y,vx:i*1.6,vy:-2.4});if(t.type==="jelly")for(let i of[-1,0,1])this.spawn("blob",{world:!0,x:t.x+i*.4,y:t.y,vx:i*2.2,vy:1.4});t.type==="mine"&&this.ring(t.x,t.y,6+Math.round(this.hard*3),3.2,this.rand()*Gn)}item(t,e,i,s={}){this.items.length>90||this.items.push({type:t,x:dn(e,-this.W+.6,this.W-.6),y:i,vx:(this.rand()-.5)*(t==="scrap"?5:1.4),vy:1+this.rand()*2.4,t:0,life:t==="scrap"?9:12,...s})}hurt(t){let e=this.p;if(e.safe>0||e.dead||this.state!=="play")return!1;if(e.shield>0)return e.shield--,e.safe=.8,this.say("block",e.x,e.y),!0;let i=e.parts,s=i.find(a=>a.kind==="plate"),r=s||i.reduce((a,o)=>!a||o.slot>a.slot?o:a,null);if(this.combo=0,r&&!t){let[a,o]=Dr[r.slot],l=e.x+a,c=e.y+o;return e.safe=1.1,--r.hp>0?(this.say("block",l,c),!0):(i.splice(i.indexOf(r),1),this.partsLost++,this.say("lost",l,c,r.kind),r.kind!=="plate"&&this.rand()<.6-this.hard*.3&&this.item("part",l,c,{kind:r.kind,lvl:Math.max(1,r.lvl-1),vx:Math.sign(a)*2.4,vy:4.6,life:6,wait:.7}),!0)}return e.hull--,this.hullLost++,e.safe=1.9,this.say("hurt",e.x,e.y),this.wipe(2.6),e.hull<=0&&(e.dead=!0,this.state="lost",this.endT=0,this.say("dead",e.x,e.y)),!0}wipe(t){let e=this.p;this.bullets=this.bullets.filter(i=>Sn(i.x-e.x,i.y-e.y)>t?!0:(this.say("fizz",i.x,i.y),!1))}fireNova(){if(this.nova<1||this.p.dead)return!1;this.nova=0,this.say("nova",this.p.x,this.p.y),this.p.safe=Math.max(this.p.safe,1.2),this.wipe(hp),this.beams=this.beams.filter(e=>e.t>e.warn);let t=(26+this.up.nova*9)*this.hpMul**.75;for(let e of[...this.en])!e.inv&&e.y<this.H+.5&&this.damage(e,e.type==="gun"||e.type==="core"?t*.6:t,e.x,e.y);return!0}bullet(t,e,i,s,r={}){this.bullets.length<420&&this.bullets.push({x:t,y:e,vx:Math.sin(i)*s*this.speedMul,vy:Math.cos(i)*s*this.speedMul,r:.17,t:0,big:0,...r})}toPlayer(t,e){return Math.atan2(this.p.x-t,this.p.y-e)}aimed(t,e,i,s,r){let a=this.toPlayer(t,e);for(let o=0;o<i;o++)this.bullet(t,e,a+(i>1?(o/(i-1)-.5)*s:0),r);this.say("spit",t,e)}ring(t,e,i,s,r=0){for(let a=0;a<i;a++)this.bullet(t,e,r+a/i*Gn,s);this.say("spit",t,e)}beam(t,e,i,s,r=.34,a={}){let o={src:t,x:t.x,y:t.y,ox:0,oy:0,a:e,warn:i,dur:s,w:r,t:0,len:40,on:!1,...a};return this.beams.push(o),o}gunFire(t,e,i){let s=()=>!t.dead&&this.en.includes(t),r=this.hard;if(e==="gat"){let a=i?5+Math.round(r*4):3;for(let o=0;o<a;o++)this.later(o*.13,()=>s()&&this.aimed(t.x,t.y-.3,1,0,5.4))}if((e==="fan"||e==="plate")&&this.aimed(t.x,t.y-.3,3+(i?1:0)+Math.round(r*2),.9,4.6),e==="rocket")for(let a=0;a<(i?2:1);a++)this.later(a*.4,()=>s()&&(this.spawn("missile",{world:!0,x:t.x,y:t.y-.4,a:Math.PI+(t.x>0?-.5:.5),minion:!0}),this.say("launch",t.x,t.y)));e==="lance"&&(this.beam(t,Math.PI,.95-r*.2,.55,.3),this.say("charge",t.x,t.y)),e==="arc"&&this.ring(t.x,t.y,7+Math.round(r*4),3.6,this.rand()*Gn),e==="orb"&&this.bullet(t.x,t.y-.3,this.toPlayer(t.x,t.y),3,{big:1,r:.42,fuse:1.5,n:7+Math.round(r*3)})}startBoss(t,e=this.sector){let i=wu[t],s=this.W>7.5?1.35:.95,r=Ln[e].guns,a=!Array.isArray(i.name),o=this.hpMul,l=this.boss={id:t,def:i,sector:e,grand:a,name:a?i.name:i.name[e],s,x:0,y:this.H+5,home:this.H*(t==="serpent"?.38:s>1?.4:.44),t:0,in:3,a:0,sep:0,cool:1.4,n:0,open:!1,angry:!1,dy:0,slam:[0,0],slamT:0,bodies:[],segs:[],shake:0,dead:!1,turn:0};l.guns=i.guns.map(([h,d,u],f)=>{let m=i.gunHp*o*(this.gauntlet?.9:1);return{type:"gun",gun:u==="?"?r[(f+this.level)%r.length]:u,ox:h*s,oy:d*s,i:f,x:0,y:20,r:.62*s,hp:m,max:m,t:0,flash:0,dead:!1,inv:!0,bossy:!0}});let c=i.hp*o;l.core={type:"core",x:0,y:20,ox:i.core[0]*s,oy:i.core[1]*s,r:i.r*s*.72,hp:c,max:c,t:0,flash:0,dead:!1,inv:!0,bossy:!0},l.maxAll=c+l.guns.reduce((h,d)=>h+d.max,0),this.en.push(...l.guns,l.core),this.placeBoss(l),this.say("boss",l.name,t)}get bossLeft(){let t=this.boss;return t?(Math.max(0,t.core.hp)+t.guns.reduce((e,i)=>e+(i.dead?0:Math.max(0,i.hp)),0))/t.maxAll:0}placeBoss(t){let{id:e,s:i}=t,s=(o,l,c)=>{o.x=l,o.y=c};if(t.bodies=[],e==="serpent"){let o={x:t.x,y:t.y};t.path=t.path||[];let l=t.path[0];(!l||Sn(l.x-o.x,l.y-o.y)>.12)&&t.path.unshift(o),t.path.length>190&&(t.path.length=190),t.segs=[];for(let c=0;c<9;c++){let h=t.path[Math.min(t.path.length-1,Math.round((c+1)*1.35*i/.13))]||o,d=t.path[Math.min(t.path.length-1,Math.round((c+.6)*1.35*i/.13))]||o;t.segs.push({x:h.x,y:h.y,a:Math.atan2(d.x-h.x,d.y-h.y)})}t.guns.forEach((c,h)=>s(c,t.segs[h].x,t.segs[h].y)),s(t.core,t.x,t.y),t.bodies.push({m:"serpent",x:t.x,y:t.y,a:Math.PI+t.a});return}if(e==="twins"){let o=t.sep;t.bodies.push({m:"twin",x:t.x-o,y:t.y,a:t.a},{m:"twin",x:t.x+o,y:t.y,a:-t.a}),t.guns.forEach(l=>s(l,t.x+(l.i%2?o:-o)+(l.i%2?.35:-.35)*i,t.y+l.oy)),s(t.core,t.x,t.y);return}t.bodies.push({m:e,x:t.x,y:t.y,a:t.a});let r=Math.cos(t.a),a=Math.sin(t.a);for(let o of t.guns)if(t.def.ring){let l=t.turn+o.i/t.guns.length*Gn;s(o,t.x+Math.cos(l)*t.def.ring*i,t.y+Math.sin(l)*t.def.ring*i)}else{let l=e==="pincer"&&o.i<2?-t.slam[o.i]:0;s(o,t.x+o.ox*r+o.oy*a,t.y-o.ox*a+o.oy*r+l)}s(t.core,t.x+t.core.ox*r+t.core.oy*a,t.y-t.core.ox*a+t.core.oy*r)}gunBroken(t){let e=this.boss;this.score+=200,this.nova=Math.min(1,this.nova+.12),this.say("gunoff",t.x,t.y,t.gun),this.item("part",t.x,t.y,{kind:t.gun,lvl:e.grand?2:1,vy:-1});for(let i=0;i<4;i++)this.item("scrap",t.x,t.y);e.guns.every(i=>i.dead)&&!e.open&&(e.open=!0,e.core.inv=!1,e.cool=1.6,e.n=0,this.bullets=[],this.say("open",e.core.x,e.core.y))}bossDown(){let t=this.boss;t.dead=!0,t.deadT=0,this.bullets=[],this.beams=[],this.score+=t.grand?3e3:1e3,this.say("bossdown",t.x,t.y,t.id);for(let e of this.en)!e.bossy&&!e.dead&&this.kill(e);this.bullets=[];for(let e=0;e<(t.grand?34:18);e++)this.item("scrap",t.x+(this.rand()-.5)*3,t.y,{vx:(this.rand()-.5)*9,vy:(this.rand()-.3)*6})}attack(t,e){let i=t.core,s=this.hard,r=()=>!t.dead,a=t.angry?1.12:1;if(e==="aimed")for(let o=0;o<4+Math.round(s*2);o++)this.later(o*.2,()=>r()&&this.aimed(i.x,i.y-.4,2+o%2,.36,5.6*a));if(e==="fan")for(let o=0;o<2+(t.angry?1:0);o++)this.later(o*.45,()=>r()&&this.aimed(i.x,i.y-.4,6+Math.round(s*3)+o,1.7,4.4*a));if(e==="ring")for(let o=0;o<2;o++)this.later(o*.6,()=>r()&&this.ring(i.x,i.y,14+Math.round(s*6),3.6*a,o*.2));if(e==="spiral"){let o=26+Math.round(s*12),l=t.grand&&s>.3?3:2,c=this.rand()<.5?1:-1;for(let h=0;h<o;h++)this.later(h*.09,()=>{if(r()){for(let d=0;d<l;d++)this.bullet(i.x,i.y,c*h*.23+d/l*Gn,3.5*a);h%4===0&&this.say("spit",i.x,i.y)}})}if(e==="curtain"){let o=Math.round(this.W*2/.95),l=Math.floor(this.rand()*(o-4))+1;for(let c=0;c<2+(t.angry?1:0);c++)this.later(c*.95,()=>{if(!r())return;let h=dn(l+c*(this.rand()<.5?-1:1)*2,0,o-3);for(let d=0;d<o;d++)(d<h||d>h+2)&&this.bullet((d+.5)/o*this.W*2-this.W,t.y+.6,Math.PI,3.3);this.say("spit",i.x,i.y)})}if(e==="brood"){let o=3+Math.round(s*3);for(let l=0;l<o;l++)this.later(l*.3,()=>r()&&this.en.length<30&&this.spawn(t.id==="queen"?"blob":"dart",{world:!0,minion:!0,x:t.x+(l%2?1:-1)*1.2*t.s,y:t.y,x0:t.x,vx:(l%2?1:-1)*3.4,vy:-1,wave:.3}));this.say("launch",t.x,t.y)}if(e==="slam"){let o=this.p.x<t.x?0:1;if(t.slamT>0)return;t.slamT=2.2,t.slamI=o,t.wantX=dn(this.p.x-(o?1:-1)*2.4*t.s,-this.W*.5,this.W*.5),this.say("charge",t.x,t.y)}if(e==="ram"){if(t.ram)return;t.ram=.001,t.wantX=dn(this.p.x,-this.W+1.4,this.W-1.4),this.say("charge",t.x,t.y)}if(e==="saw"){for(let o of[-1,1])this.beam({get x(){return t.x+o*t.sep},get y(){return t.y}},Math.PI,1.1,2.6,.42);t.saw=3.7,this.say("charge",t.x,t.y)}if(e==="star"){let o=5+Math.round(s*2),l=this.toPlayer(i.x,i.y)+(this.rand()-.5)*.3;for(let c=0;c<2;c++)this.later(c*1.25,()=>{if(r()){for(let h=0;h<o;h++)this.beam(i,l+h/o*Gn+c*Math.PI/o,.95,.45,.32);this.say("charge",i.x,i.y)}})}}stepBoss(t){let e=this.boss,i=this.hard;if(e.t+=t,e.dead){e.deadT+=t,e.shake=1,e.y+=t*.25,this.placeBoss(e),e.deadT>.2&&Math.floor(e.deadT*9)!==Math.floor((e.deadT-t)*9)&&e.deadT<2.4&&this.say("bossboom",e.x+(this.rand()-.5)*4*e.s,e.y+(this.rand()-.5)*3*e.s),e.deadT>2.5&&(this.say("bossgone",e.x,e.y,e.grand),this.en=this.en.filter(o=>!o.bossy),this.boss=null,this.afterBoss());return}if(e.in>0){if(e.in-=t,e.y+=(e.home-e.y)*(1-Math.exp(-t*1.9)),e.id==="serpent"&&(e.x=Math.sin(e.t*1.3)*this.W*.4),e.id==="twins"&&(e.sep=1.5*e.s+.3),e.in<=0)for(let o of e.guns)o.inv=!1;this.placeBoss(e);return}let s=Math.max(0,this.W-3*e.s)*.55+.35,r=Math.sin(e.t*.55)*s,a=e.home+Math.sin(e.t*.9)*.3;if(e.id==="serpent")r=Math.sin(e.t*.62)*this.W*.74,a=e.home+Math.sin(e.t*1.24)*this.H*.28,e.x+=(r-e.x)*Math.min(1,t*3),e.y+=(a-e.y)*Math.min(1,t*3),e.a=0;else{if(e.slamT>0){e.slamT-=t,r=e.wantX;let o=2.2-e.slamT,l=e.slamI;e.slam[l]=o<.8?-.5*o:o<1.05?(o-.8)/.25*this.H*1.05:Math.max(0,(1-(o-1.15)/.9)*this.H*1.05),o>=1.05&&o-t<1.05&&(this.say("slam",e.guns[l].x,e.guns[l].y),this.ring(e.guns[l].x,e.guns[l].y,8,3.4)),e.slamT<=0&&(e.slam[l]=0)}if(e.ram){e.ram+=t;let o=e.ram;r=o<1?e.wantX:e.x,e.warnRam=o<1?o:0,o>1&&o<1.45?e.dy=-(o-1)/.45*this.H*1.05:o>=1.45&&(e.dy=-Math.max(0,1-(o-1.6)/1.2)*this.H*1.05),o>=1.45&&o-t<1.45&&this.say("slam",e.x,e.y),o>2.85&&(e.ram=0,e.dy=0),a=e.home+e.dy}if(e.x+=(r-e.x)*Math.min(1,t*(e.slamT>0||e.ram?3.2:1.6)),e.y=e.ram?a:e.y+(a-e.y)*Math.min(1,t*2.5),e.a=dn((r-e.x)*.08,-.18,.18),e.id==="twins"){e.saw=Math.max(0,(e.saw||0)-t);let o=Math.min(this.W-1.2,4.6),l=1.25*e.s;e.sep+=((e.saw>0&&e.saw<2.6?l+(Math.sin(e.t*1.5)+1)*.5*(o-l):l+(o-l)*.45)-e.sep)*Math.min(1,t*1.6)}e.def.ring&&(e.turn+=t*(e.open?1:.55))}if(this.placeBoss(e),e.angry=e.open&&e.core.hp<e.core.max*.45,e.cool-=t,e.cool<=0&&!this.p.dead){let o=e.guns.filter(l=>!l.dead);if(e.n++,e.open)this.attack(e,e.def.open[e.n%e.def.open.length]),e.cool=(e.angry?2.1:2.7)-i*(e.id==="serpent"?.1:.5);else if(e.def.extra&&e.n%4===0)this.attack(e,e.def.extra),e.cool=2.3;else{let l=o[e.n%o.length];this.gunFire(l,l.gun,!0),o.length>3&&i>.35&&this.gunFire(o[(e.n+2)%o.length],o[(e.n+2)%o.length].gun,!1),e.cool=1.75-i*.6}}e.angry&&!e.wasAngry&&(e.wasAngry=!0,this.say("angry",e.x,e.y))}afterBoss(){if(!this.gauntlet){this.state="won",this.endT=0,this.score+=Math.max(0,this.p.hull)*250,this.say("won");return}this.round++,this.level=Math.min(li-1,2+Math.floor(this.round*1.7)),this.sector=this.round%6,this.setPower(),this.round>=12&&(this.hpMul*=1+(this.round-11)*.12),this.length=this.t+7,this.say("round",this.round),this.supply()}step(t,e={}){this.t+=t;let i=this.p;this.slow=Math.max(0,this.slow-t);let s=this.slow>0?.4:1,r=t*s;this.state==="won"&&(this.endT+=t),this.state==="lost"&&(this.endT+=t),this.comboT-=t,this.comboT<=0&&(this.combo=0),i.dead||this.move(t,e);for(let a=this.timers.length-1;a>=0;a--){let o=this.timers[a];(o.t-=r)<=0&&(this.timers.splice(a,1),o.f())}this.state==="play"&&(this.script_(t),this.state==="play"&&(this.en.some(o=>!o.dead&&o.y<this.H+.8)||!this.boss)&&!(this.boss&&this.boss.dead)&&this.fire(t),e.nova&&this.fireNova()),this.boss&&this.stepBoss(r),this.stepEnemies(r),this.stepShots(t),this.stepBullets(r),this.stepBeams(r),this.stepItems(t),this.en=this.en.filter(a=>!a.dead||a.bossy)}script_(){for(;this.queue.length&&this.queue[0].t<=this.t;){let{type:t,t:e,...i}=this.queue.shift();this.spawn(t,i)}if(!this.queue.length&&!this.boss&&this.t>this.length){let t=this.en.filter(e=>!e.minion).length;this.calm=t?this.calm:this.calm+1/60,!this.warned&&(!t||this.t>this.length+7)&&(this.warned=this.t,this.say("warning")),this.warned&&this.t>this.warned+2.2&&(this.warned=0,this.startBoss(this.gauntlet?gc[this.round%gc.length]:this.stage===3?Ln[this.sector].boss:Ln[this.sector].minis[this.stage]))}}get progress(){return this.boss||this.warned?1:dn(this.t/this.length,0,1)}move(t,{tx:e,ty:i,dx:s=0,dy:r=0}){let a=this.p,o=17*a.speed,l,c;if(this.state==="won"){l=a.vx*.94,c=this.endT>.9?Math.min(26,a.vy+t*34):a.vy*.9,a.vx=l,a.vy=c,a.x+=l*t,a.y+=c*t,a.fired=0;return}if(s||r){let u=Math.max(1,Sn(s,r)),f=Math.min(1,t*14);l=a.vx+(s/u*9.5*a.speed-a.vx)*f,c=a.vy+(r/u*8.5*a.speed-a.vy)*f}else if(e!==void 0){l=(e-a.x)*20,c=(i-a.y)*20;let u=Sn(l,c);u>o&&(l*=o/u,c*=o/u)}else{let u=Math.exp(-t*12);l=a.vx*u,c=a.vy*u}let h=dn(a.x+l*t,-this.W+.7,this.W-.7),d=dn(a.y+c*t,-this.H+1.2,this.H*.45);a.vx=(h-a.x)/t,a.vy=(d-a.y)/t,a.x=h,a.y=d,a.safe=Math.max(0,a.safe-t),a.over=Math.max(0,a.over-t),a.fired=Math.max(0,a.fired-t*9)}stepEnemies(t){let e=this.p,i=this.H,s=this.W,r=this.speedMul;for(let a of[...this.en])if(!a.dead){if(a.t+=t,a.flash=Math.max(0,a.flash-t*7),!a.bossy){let o=a.slot&&[a.slot[0]*(s-.8),a.slot[1]*i],l=h=>{if(a.t<h){a.vx=(o[0]+Math.sin(a.t*1.2+(a.x0||0))*.4-a.x)*2.4,a.vy=(o[1]+Math.sin(a.t*1.9)*.18-a.y)*2.4;let d=Sn(a.vx,a.vy);d>7&&(a.vx*=7/d,a.vy*=7/d)}else a.vx*=.97,a.vy-=t*5};switch(a.y<i-.3&&a.y>-i*.25&&!e.dead&&(a.cool-=t),a.type){case"dart":a.vy=-4.6*r-Math.min(2,a.t*.6);{let h=(a.x0||0)+Math.sin(a.t*2.4+(a.ph||0))*(a.wave||.3)*Math.min(s,6);a.vx=(dn(h,-s+.5,s-.5)-a.x)*4}a.a=Math.atan2(a.vx,a.vy);break;case"wasp":l(9),a.cool<=0&&(this.aimed(a.x,a.y,1,0,4.7),a.cool=2.9-this.hard+this.rand()*1.2);break;case"gunner":l(17),a.cool<=0&&(this.gunFire(a,a.gun,!1),a.cool=2.9-this.hard*1.1);break;case"corvette":l(24),a.cool<=0&&(this.gunFire(a,a.gun,!0),a.cool=2.3-this.hard*.5);break;case"warden":a.face===void 0&&(a.face=a.max*1.1),l(16),a.cool<=0&&(this.aimed(a.x,a.y-.6,5,1.1,3.9),a.cool=3.2);break;case"lancer":l(13),a.cool<=0&&(this.beam(a,Math.PI,1-this.hard*.2,.5,.26),this.say("charge",a.x,a.y),a.cool=3.4);break;case"kami":a.state===0?(a.vy=-3.4,a.vx=(e.x-a.x)*.9,a.y<i*.68&&(a.state=1,a.wait=.65,this.say("lock",a.x,a.y)),a.a=Math.PI):a.state===1&&(a.vx=0,a.vy=.6,a.a=this.toPlayer(a.x,a.y),(a.wait-=t)<0&&(a.state=2,a.vx=Math.sin(a.a)*11*r,a.vy=Math.cos(a.a)*11*r));break;case"rock":a.vy=-2.6*r,a.a+=a.spin*t*.4;break;case"pebble":a.a+=a.spin*t;break;case"mine":if(a.vy=a.y>i*.55?-3:-1.7,a.a+=t,Sn(a.x-e.x,a.y-e.y)<1.5&&!e.dead){this.kill(a);continue}break;case"jelly":a.vy=-1.5-Math.max(0,Math.sin(a.t*3))*1.4,a.vx=Math.sin(a.t*1.1+(a.x0||0))*1.3;break;case"blob":a.vx+=dn(e.x-a.x,-1,1)*t*5,a.vy+=(-4.2*r-a.vy)*t*1.8,a.vx*=.985;break;case"missile":{let d=this.toPlayer(a.x,a.y)-a.a;for(;d>Math.PI;)d-=Gn;for(;d<-Math.PI;)d+=Gn;a.t<2.6&&(a.a+=dn(d,-1.9*t,1.9*t));let u=(3.4+Math.min(3,a.t*1.6))*r;if(a.vx=Math.sin(a.a)*u,a.vy=Math.cos(a.a)*u,a.t>6){this.kill(a);continue}break}case"hauler":a.vx=-a.side*2.7,a.vy=Math.sin(a.t*1.4)*.5,a.t>3&&Math.abs(a.x)>s+1.6&&(a.dead=!0);break}a.x+=a.vx*t,a.y+=a.vy*t,(a.y<-i-1.4||a.type==="missile"&&Math.abs(a.x)>s+2)&&(a.dead=!0)}!a.dead&&!e.dead&&Sn(a.x-e.x,a.y-e.y)<a.r*.8+.3&&this.hurt()&&!a.bossy&&this.damage(a,12*this.hpMul,a.x,a.y)}}stepShots(t){for(let e of this.shots){if(e.t+=t,e.life-=t,e.home){let s=null,r=11;for(let h of this.en){if(h.dead||h.inv||h.y>this.H+.3||h.y<e.y-1&&e.kind!=="rocket")continue;let d=Sn(h.x-e.x,h.y-e.y);d<r&&(r=d,s=h)}let a=Sn(e.vx,e.vy),o=e.kind==="rocket"?15:a,l=Math.atan2(e.vx,e.vy);if(s){let h=Math.atan2(s.x-e.x,s.y-e.y)-l;for(;h>Math.PI;)h-=Gn;for(;h<-Math.PI;)h+=Gn;l+=dn(h,-e.home*t,e.home*t)}let c=Math.min(o,a+t*14);e.vx=Math.sin(l)*c,e.vy=Math.cos(l)*c}let i=e.y;if(e.x+=e.vx*t,e.y+=e.vy*t,(e.y>this.H+1.4||Math.abs(e.x)>this.W+2||e.y<-this.H-1)&&(e.life=0),!(e.life<=0))for(let s of this.en){if(s.dead||e.hit&&e.hit.includes(s))continue;let r=s.x-e.x,a=dn(s.y,Math.min(i,e.y),Math.max(i,e.y)),o=s.r+e.r;if(!(Math.abs(r)>o||Sn(r,s.y-a)>o)&&!(s.type==="core"&&s.inv&&this.boss&&this.boss.id==="twins"))if(this.damage(s,e.d,e.x,a),this.say("spark",e.x,a,e.kind),e.splash&&(this.say("burst",e.x,a,e.splash,e.kind),this.splash(e.x,a,e.splash,e.d*.55,s)),e.pierce>0&&!s.inv)e.pierce--,(e.hit=e.hit||[]).push(s);else{e.life=0;break}}}this.shots=this.shots.filter(e=>e.life>0)}stepBullets(t){let e=this.p,i=[];for(let s of this.bullets){if(s.t+=t,s.x+=s.vx*t,s.y+=s.vy*t,Math.abs(s.x)>this.W+1||Math.abs(s.y)>this.H+2)continue;if(s.big&&s.t>s.fuse){let a=s.n;for(let o=0;o<a;o++)i.push({x:s.x,y:s.y,vx:Math.sin(o/a*Gn)*3.4*this.speedMul,vy:Math.cos(o/a*Gn)*3.4*this.speedMul,r:.17,t:0,big:0});this.say("fizz",s.x,s.y);continue}let r=Sn(s.x-e.x,s.y-e.y);if(!e.dead&&r<s.r+.2&&this.hurt()){this.say("fizz",s.x,s.y);continue}!s.near&&r<.75&&e.safe<=0&&(s.near=!0,this.nova=Math.min(1,this.nova+.006)),i.push(s)}this.bullets=i}stepBeams(t){let e=this.p;for(let i of this.beams){i.t+=t;let s=i.src;if(i.x=s.x,i.y=s.y,s.dead){i.t=99;continue}let r=i.t>i.warn&&i.t<i.warn+i.dur;if(r&&!i.on&&this.say("beam",i.x,i.y),i.on=r,r&&!e.dead){let a=Math.sin(i.a),o=Math.cos(i.a),l=e.x-i.x,c=e.y-i.y;l*a+c*o>0&&Math.abs(l*o-c*a)<i.w+.16&&this.hurt()}}this.beams=this.beams.filter(i=>i.t<i.warn+i.dur+.15)}stepItems(t){let e=this.p,i=this.state==="won",s=1.7+this.up.magnet*.8;for(let r of this.items){r.t+=t,r.wait=Math.max(0,(r.wait||0)-t),r.life-=t;let a=Math.exp(-t*1.7);r.vx*=a,r.vy=r.vy*a-(r.type==="scrap"?2.7:1.55)*(1-a)*1*(r.type==="scrap",1);let o=e.x-r.x,l=e.y-r.y,c=Sn(o,l),h=i||this.boss?.dead?40:r.type==="scrap"?s*1.25:s;if(!e.dead&&c<h&&r.wait<=0&&r.t>.35){let d=Math.max(9,15-c);r.x+=o/c*d*t||0,r.y+=l/c*d*t||0}else r.x=dn(r.x+r.vx*t,-this.W+.5,this.W-.5),r.y+=r.vy*t,r.type!=="scrap"&&r.y<-this.H+1.4&&(r.y=-this.H+1.4,r.vy=0);r.y<-this.H-.8&&(r.life=0),!e.dead&&c<.75&&r.wait<=0&&r.t>.3&&r.life>0&&(r.life=0,this.take(r))}this.items=this.items.filter(r=>r.life>0)}take(t){let e=this.p;if(t.type==="scrap"){this.gainScrap(1+(this.sector>>1)),this.score+=5,this.say("scrap",t.x,t.y);return}if(t.type==="part"){this.attach(t.kind,t.lvl);return}t.kind==="shield"&&(e.shield=Math.min(3,e.shield+1)),t.kind==="over"&&(e.over=7),t.kind==="repair"&&(e.hull=Math.min(this.maxHull,e.hull+1)),t.kind==="slow"&&(this.slow=5),t.kind==="nova"&&(this.nova=1),this.say("cap",t.kind,t.x,t.y)}get stars(){return this.state!=="won"?0:1+(this.hullLost===0?1:0)+(this.spawned&&this.kills>=this.spawned*.85?1:0)}};var hd=0,rh=1,ud=2;var _s=1,dd=2,hr=3,ji=0,cn=1,Rn=2,gi=0,ur=1,Li=2,ah=3,oh=4,dr=5;var ys=100,fd=101,pd=102,md=103,gd=104,xd=200,fr=201,vd=202,_d=203,lh=204,Ms=205,yd=206,Md=207,bd=208,Sd=209,wd=210,Ed=211,Td=212,Ad=213,Rd=214,bo=0,So=1,wo=2,Zs=3,Eo=4,To=5,Ao=6,Ro=7,ch=0,Cd=1,Id=2,ni=0,hh=1,uh=2,dh=3,Ma=4,fh=5,ph=6,mh=7;var gh=300,Qi=301,bs=302,rl=303,al=304,ba=306,di=1e3,ui=1001,Co=1002,an=1003,Pd=1004;var Sa=1005;var je=1006,ol=1007;var Xn=1008;var Cn=1009,xh=1010,vh=1011,pr=1012,ll=1013,ii=1014,qn=1015,In=1016,cl=1017,hl=1018,mr=1020,_h=35902,yh=35899,Mh=1021,bh=1022,Yn=1023,fi=1026,ts=1027,ul=1028,dl=1029,es=1030,fl=1031;var pl=1033,wa=33776,Ea=33777,Ta=33778,Aa=33779,ml=35840,gl=35841,xl=35842,vl=35843,_l=36196,yl=37492,Ml=37496,bl=37488,Sl=37489,Ra=37490,wl=37491,El=37808,Tl=37809,Al=37810,Rl=37811,Cl=37812,Il=37813,Pl=37814,Ll=37815,Dl=37816,Ul=37817,Nl=37818,Fl=37819,Ol=37820,Bl=37821,kl=36492,zl=36494,Hl=36495,Vl=36283,Gl=36284,Ca=36285,Wl=36286;var Xr=2300,Io=2301,yo=2302,Xc=2303,qc=2400,Yc=2401,$c=2402;var Ld=3200;var Xl=0,Dd=1,Di="",Nn="srgb",qr="srgb-linear",Yr="linear",Se="srgb";var Mo=7680;var Ud=519,Nd=512,Fd=513,Od=514,ql=515,Bd=516,kd=517,Yl=518,zd=519,Hd=35044,gr=35048;var Sh="300 es",ei=2e3,Js=2001;function up(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function dp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vd(){let n=$r("canvas");return n.style.display="block",n}var Iu={},Ks=null;function wh(...n){let t="THREE."+n.shift();Ks?Ks("log",t,...n):console.log(t,...n)}function Gd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qt(...n){n=Gd(n);let t="THREE."+n.shift();if(Ks)Ks("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Yt(...n){n=Gd(n);let t="THREE."+n.shift();if(Ks)Ks("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function fs(...n){let t=n.join(" ");t in Iu||(Iu[t]=!0,qt(...n))}function Wd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Xd={[bo]:So,[wo]:Ao,[Eo]:Ro,[Zs]:To,[So]:bo,[Ao]:wo,[Ro]:Eo,[To]:Zs},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,Hr=Math.PI/180,js=180/Math.PI;function Ss(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function Eh(n,t){return(n%t+t)%t}function fp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function pp(n,t,e){return n!==t?(e-n)/(t-n):0}function Vr(n,t,e){return(1-e)*n+e*t}function mp(n,t,e,i){return Vr(n,t,1-Math.exp(-e*i))}function gp(n,t=1){return t-Math.abs(Eh(n,t*2)-t)}function xp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function vp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function _p(n,t){return n+Math.floor(Math.random()*(t-n+1))}function yp(n,t){return n+Math.random()*(t-n)}function Mp(n){return n*(.5-Math.random())}function bp(n){n!==void 0&&(Pu=n);let t=Pu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sp(n){return n*Hr}function wp(n){return n*js}function Ep(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Tp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ap(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Rp(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*h,o*c);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ys(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function _n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ia={DEG2RAD:Hr,RAD2DEG:js,generateUUID:Ss,clamp:le,euclideanModulo:Eh,mapLinear:fp,inverseLerp:pp,lerp:Vr,damp:mp,pingpong:gp,smoothstep:xp,smootherstep:vp,randInt:_p,randFloat:yp,randFloatSpread:Mp,seededRandom:bp,degToRad:Sp,radToDeg:wp,isPowerOfTwo:Ep,ceilPowerOfTwo:Tp,floorPowerOfTwo:Ap,setQuaternionFromProperEuler:Rp,normalize:_n,denormalize:Ys},Ph=class Ph{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ph.prototype.isVector2=!0;var xt=Ph,yn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*x;g<0&&(u=-u,f=-f,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let M=Math.acos(g),E=Math.sin(M);p=Math.sin(p*M)/E,o=Math.sin(o*M)/E,l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+x*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lh=class Lh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mc.copy(this).projectOnVector(t),this.sub(Mc)}reflect(t){return this.sub(Mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lh.prototype.isVector3=!0;var D=Lh,Mc=new D,Lu=new yn,Dh=class Dh{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],x=s[0],g=s[3],p=s[6],M=s[1],E=s[4],y=s[7],S=s[2],w=s[5],P=s[8];return r[0]=a*x+o*M+l*S,r[3]=a*g+o*E+l*w,r[6]=a*p+o*y+l*P,r[1]=c*x+h*M+d*S,r[4]=c*g+h*E+d*w,r[7]=c*p+h*y+d*P,r[2]=u*x+f*M+m*S,r[5]=u*g+f*E+m*w,r[8]=u*p+f*y+m*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(t,e)),this}rotate(t){return fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-t)),this}translate(t,e){return fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Dh.prototype.isMatrix3=!0;var Qt=Dh,bc=new Qt,Du=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cp(){let n={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qr]:{primaries:t,whitePoint:i,transfer:Yr,toXYZ:Du,fromXYZ:Uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:Du,fromXYZ:Uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var fe=Cp();function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $s(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ds,Po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ds===void 0&&(Ds=$r("canvas")),Ds.width=t.width,Ds.height=t.height;let s=Ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ds}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ri(e[i]/255)*255):e[i]=Ri(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ip=0,Qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sc(s[a].image)):r.push(Sc(s[a]))}else r=Sc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Sc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Po.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Pp=0,wc=new D,wn=class n extends pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ui,s=ui,r=je,a=Xn,o=Yn,l=Cn,c=n.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Ss(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case Co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case Co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=gh;wn.DEFAULT_ANISOTROPY=1;var Uh=class Uh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,y=(f+1)/2,S=(p+1)/2,w=(h+u)/4,P=(d+x)/4,_=(m+g)/4;return E>y&&E>S?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=w/i,r=P/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=_/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=P/r,s=_/r),this.set(i,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uh.prototype.isVector4=!0;var Fe=Uh,Lo=class extends pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new wn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends Lo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zr=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Do=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sl=class sl{constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,m,x,g)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),a=1/Us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lp,t,Dp)}lookAt(t,e,i){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Hi.crossVectors(i,Dn),Hi.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Hi.crossVectors(i,Dn)),Hi.normalize(),Za.crossVectors(Dn,Hi),s[0]=Hi.x,s[4]=Za.x,s[8]=Dn.x,s[1]=Hi.y,s[5]=Za.y,s[9]=Dn.y,s[2]=Hi.z,s[6]=Za.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],M=i[3],E=i[7],y=i[11],S=i[15],w=s[0],P=s[4],_=s[8],T=s[12],L=s[1],F=s[5],N=s[9],W=s[13],B=s[2],V=s[6],Z=s[10],$=s[14],ht=s[3],Q=s[7],st=s[11],lt=s[15];return r[0]=a*w+o*L+l*B+c*ht,r[4]=a*P+o*F+l*V+c*Q,r[8]=a*_+o*N+l*Z+c*st,r[12]=a*T+o*W+l*$+c*lt,r[1]=h*w+d*L+u*B+f*ht,r[5]=h*P+d*F+u*V+f*Q,r[9]=h*_+d*N+u*Z+f*st,r[13]=h*T+d*W+u*$+f*lt,r[2]=m*w+x*L+g*B+p*ht,r[6]=m*P+x*F+g*V+p*Q,r[10]=m*_+x*N+g*Z+p*st,r[14]=m*T+x*W+g*$+p*lt,r[3]=M*w+E*L+y*B+S*ht,r[7]=M*P+E*F+y*V+S*Q,r[11]=M*_+E*N+y*Z+S*st,r[15]=M*T+E*W+y*$+S*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15],M=l*f-c*u,E=o*f-c*d,y=o*u-l*d,S=a*f-c*h,w=a*u-l*h,P=a*d-o*h;return e*(x*M-g*E+p*y)-i*(m*M-g*S+p*w)+s*(m*E-x*S+p*P)-r*(m*y-x*w+g*P)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],M=e*o-i*a,E=e*l-s*a,y=e*c-r*a,S=i*l-s*o,w=i*c-r*o,P=s*c-r*l,_=h*x-d*m,T=h*g-u*m,L=h*p-f*m,F=d*g-u*x,N=d*p-f*x,W=u*p-f*g,B=M*W-E*N+y*F+S*L-w*T+P*_;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return t[0]=(o*W-l*N+c*F)*V,t[1]=(s*N-i*W-r*F)*V,t[2]=(x*P-g*w+p*S)*V,t[3]=(u*w-d*P-f*S)*V,t[4]=(l*L-a*W-c*T)*V,t[5]=(e*W-s*L+r*T)*V,t[6]=(g*y-m*P-p*E)*V,t[7]=(h*P-u*y+f*E)*V,t[8]=(a*N-o*L+c*_)*V,t[9]=(i*L-e*N-r*_)*V,t[10]=(m*w-x*y+p*M)*V,t[11]=(d*y-h*w-f*M)*V,t[12]=(o*T-a*F-l*_)*V,t[13]=(e*F-i*T+s*_)*V,t[14]=(x*E-m*S-g*M)*V,t[15]=(h*S-d*E+u*M)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,x=a*h,g=a*d,p=o*d,M=l*c,E=l*h,y=l*d,S=i.x,w=i.y,P=i.z;return s[0]=(1-(x+p))*S,s[1]=(f+y)*S,s[2]=(m-E)*S,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(u+p))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(m+E)*P,s[9]=(g-M)*P,s[10]=(1-(u+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Us.set(s[0],s[1],s[2]).length(),o=Us.set(s[4],s[5],s[6]).length(),l=Us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let c=1/a,h=1/o,d=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=d,jn.elements[9]*=d,jn.elements[10]*=d,e.setFromRotationMatrix(jn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ei,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===ei)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Js)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ei,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===ei)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Js)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};sl.prototype.isMatrix4=!0;var _e=sl,Us=new D,jn=new _e,Lp=new D(0,0,0),Dp=new D(1,1,1),Hi=new D,Za=new D,Dn=new D,Nu=new _e,Fu=new yn,En=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Up=0,Ou=new D,Ns=new yn,Si=new _e,Ja=new D,Ur=new D,Np=new D,Fp=new yn,Bu=new D(1,0,0),ku=new D(0,1,0),zu=new D(0,0,1),Hu={type:"added"},Op={type:"removed"},Fs={type:"childadded",child:null},Ec={type:"childremoved",child:null},mn=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new En,i=new yn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Qt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(Bu,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(zu,t)}translateOnAxis(t,e){return Ou.copy(t).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bu,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ja.copy(t):Ja.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Ur,Ja,this.up):Si.lookAt(Ja,Ur,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(Si),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Op),Ec.child=t,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Np),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Fp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new D(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var us=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bp={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new us,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new us,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new us,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new us;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function Tc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=Eh(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Tc(a,r,t+1/3),this.g=Tc(a,r,t),this.b=Tc(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let i=qd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return fe.workingToColorSpace(pn.copy(this),t),Math.round(le(pn.r*255,0,255))*65536+Math.round(le(pn.g*255,0,255))*256+Math.round(le(pn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(pn.copy(this),e);let i=pn.r,s=pn.g,r=pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Nn){fe.workingToColorSpace(pn.copy(this),t);let e=pn.r,i=pn.g,s=pn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(Ka);let i=Vr(Vi.h,Ka.h,e),s=Vr(Vi.s,Ka.s,e),r=Vr(Vi.l,Ka.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Kt;Kt.NAMES=qd;var ps=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new D,wi=new D,Ac=new D,Ei=new D,Os=new D,Bs=new D,Vu=new D,Rc=new D,Cc=new D,Ic=new D,Pc=new Fe,Lc=new Fe,Dc=new Fe,qi=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qn.subVectors(s,e),wi.subVectors(i,e),Ac.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(wi),l=Qn.dot(Ac),c=wi.dot(wi),h=wi.dot(Ac),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Pc.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Pc.fromBufferAttribute(t,e),Lc.fromBufferAttribute(t,i),Dc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Pc,r.x),a.addScaledVector(Lc,r.y),a.addScaledVector(Dc,r.z),a}static isFrontFacing(t,e,i,s){return Qn.subVectors(i,e),wi.subVectors(t,e),Qn.cross(wi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Qn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,i),Bs.subVectors(r,i),Rc.subVectors(t,i);let l=Os.dot(Rc),c=Bs.dot(Rc);if(l<=0&&c<=0)return e.copy(i);Cc.subVectors(t,s);let h=Os.dot(Cc),d=Bs.dot(Cc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Os,a);Ic.subVectors(t,r);let f=Os.dot(Ic),m=Bs.dot(Ic);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Bs,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Vu.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(Vu,o);let p=1/(g+x+u);return a=x*p,o=u*p,e.copy(i).addScaledVector(Os,a).addScaledVector(Bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ja.copy(i.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),Qa.subVectors(this.max,Nr),ks.subVectors(t.a,Nr),zs.subVectors(t.b,Nr),Hs.subVectors(t.c,Nr),Gi.subVectors(zs,ks),Wi.subVectors(Hs,zs),os.subVectors(ks,Hs);let e=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-os.z,os.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,os.z,0,-os.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-os.y,os.x,0];return!Uc(e,ks,zs,Hs,Qa)||(e=[1,0,0,0,1,0,0,0,1],!Uc(e,ks,zs,Hs,Qa))?!1:(to.crossVectors(Gi,Wi),e=[to.x,to.y,to.z],Uc(e,ks,zs,Hs,Qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new D,new D,new D,new D,new D,new D,new D,new D],ti=new D,ja=new mi,ks=new D,zs=new D,Hs=new D,Gi=new D,Wi=new D,os=new D,Nr=new D,Qa=new D,to=new D,ls=new D;function Uc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ls.fromArray(n,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),h=i.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var We=new D,eo=new xt,kp=0,Xe=class extends pi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hd,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ys(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_n(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Jr=class extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Kr=class extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var pe=class extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},zp=new mi,Fr=new D,Nc=new D,Ci=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):zp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Fr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Nc)),this.expandByPoint(Fr.copy(t.center).sub(Nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hp=0,Wn=new _e,Fc=new mn,Vs=new D,Un=new mi,Or=new mi,rn=new D,Ue=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(up(t)?Kr:Jr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,i){return Wn.makeTranslation(t,e,i),this.applyMatrix4(Wn),this}scale(t,e,i){return Wn.makeScale(t,e,i),this.applyMatrix4(Wn),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Un.min,Or.min),Un.expandByPoint(rn),rn.addVectors(Un.max,Or.max),Un.expandByPoint(rn)):(Un.expandByPoint(Or.min),Un.expandByPoint(Or.max))}Un.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(rn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)rn.fromBufferAttribute(o,c),l&&(Vs.fromBufferAttribute(t,c),rn.add(Vs)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new D,l[_]=new D;let c=new D,h=new D,d=new D,u=new xt,f=new xt,m=new xt,x=new D,g=new D;function p(_,T,L){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,L),u.fromBufferAttribute(r,_),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,L),h.sub(c),d.sub(c),f.sub(u),m.sub(u);let F=1/(f.x*m.y-m.x*f.y);isFinite(F)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(F),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(F),o[_].add(x),o[T].add(x),o[L].add(x),l[_].add(g),l[T].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let _=0,T=M.length;_<T;++_){let L=M[_],F=L.start,N=L.count;for(let W=F,B=F+N;W<B;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let E=new D,y=new D,S=new D,w=new D;function P(_){S.fromBufferAttribute(s,_),w.copy(S);let T=o[_];E.copy(T),E.sub(S.multiplyScalar(S.dot(T))).normalize(),y.crossVectors(w,T);let F=y.dot(l[_])<0?-1:1;a.setXYZW(_,E.x,E.y,E.z,F)}for(let _=0,T=M.length;_<T;++_){let L=M[_],F=L.start,N=L.count;for(let W=F,B=F+N;W<B;W+=3)P(t.getX(W+0)),P(t.getX(W+1)),P(t.getX(W+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new Xe(u,h,d)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oc=new D,Vp=new D,Gp=new Qt,Fn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Oc.subVectors(i,e).cross(Vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Gp.getNormalMatrix(t),s=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wp=0,Ii=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=ur,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=Ms,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Fn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ai=new D,Bc=new D,no=new D,io=new D,nr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Bc.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),io.copy(this.origin).sub(Bc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(no),o=io.dot(this.direction),l=-io.dot(no),c=io.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Bc).addScaledVector(no,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let i=Ai.dot(this.direction),s=Ai.dot(Ai)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,x=e.y-a.y,g=e.z-a.z,p=i.x-a.x,M=i.y-a.y,E=i.z-a.z,y=Math.abs(l),S=Math.abs(c),w=Math.abs(h),P,_,T,L,F,N,W,B,V,Z,$,ht;if(y>=S&&y>=w?(T=l,N=d,V=m,ht=p,l>=0?(P=c,_=h,L=u,F=f,W=x,B=g,Z=M,$=E):(P=h,_=c,L=f,F=u,W=g,B=x,Z=E,$=M)):S>=w?(T=c,N=u,V=x,ht=M,c>=0?(P=h,_=l,L=f,F=d,W=g,B=m,Z=E,$=p):(P=l,_=h,L=d,F=f,W=m,B=g,Z=p,$=E)):(T=h,N=f,V=g,ht=E,h>=0?(P=l,_=c,L=d,F=u,W=m,B=x,Z=p,$=M):(P=c,_=l,L=u,F=d,W=x,B=m,Z=M,$=p)),T===0)return null;let Q=P/T,st=_/T,lt=1/T,Ct=L-Q*N,St=F-st*N,oe=W-Q*V,ne=B-st*V,Pt=Z-Q*ht,tt=$-st*ht,rt=Pt*ne-tt*oe,wt=Ct*tt-St*Pt,Xt=oe*St-ne*Ct;if(s){if(rt<0||wt<0||Xt<0)return null}else if((rt<0||wt<0||Xt<0)&&(rt>0||wt>0||Xt>0))return null;let At=rt+wt+Xt;if(At===0)return null;let Nt=lt*(rt*N+wt*V+Xt*ht);return(At>0?Nt<0:Nt>0)?null:this.at(Nt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jr=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gu=new _e,cs=new nr,so=new Ci,Wu=new D,ro=new D,ao=new D,oo=new D,kc=new D,lo=new D,Xu=new D,co=new D,Ne=class extends mn{constructor(t=new Ue,e=new jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(kc.fromBufferAttribute(d,t),a?lo.addScaledVector(kc,h):lo.addScaledVector(kc.sub(e),h))}e.add(lo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),so.copy(i.boundingSphere),so.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(so.containsPoint(cs.origin)===!1&&(cs.intersectSphere(so,Wu)===null||cs.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Gu.copy(r).invert(),cs.copy(t.ray).applyMatrix4(Gu),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,S=E;y<S;y+=3){let w=o.getX(y),P=o.getX(y+1),_=o.getX(y+2);s=ho(this,p,t,i,c,h,d,w,P,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let M=o.getX(g),E=o.getX(g+1),y=o.getX(g+2);s=ho(this,a,t,i,c,h,d,M,E,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,S=E;y<S;y+=3){let w=y,P=y+1,_=y+2;s=ho(this,p,t,i,c,h,d,w,P,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let M=g,E=g+1,y=g+2;s=ho(this,a,t,i,c,h,d,M,E,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Xp(n,t,e,i,s,r,a,o){let l;if(t.side===cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ji,o),l===null)return null;co.copy(o),co.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:n}}function ho(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ro),n.getVertexPosition(l,ao),n.getVertexPosition(c,oo);let h=Xp(n,t,e,i,ro,ao,oo,Xu);if(h){let d=new D;qi.getBarycoord(Xu,ro,ao,oo,d),s&&(h.uv=qi.getInterpolatedAttribute(s,o,l,c,d,new xt)),r&&(h.uv1=qi.getInterpolatedAttribute(r,o,l,c,d,new xt)),a&&(h.normal=qi.getInterpolatedAttribute(a,o,l,c,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};qi.getNormal(ro,ao,oo,u.normal),h.face=u,h.barycoord=d}return h}var ms=class extends wn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=an,h=an,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class extends Xe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new _e,qu=new _e,uo=[],Yu=new mi,qp=new _e,Br=new Ne,kr=new Ci,Qr=class extends Ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,qp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gs),Yu.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gs),kr.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(i),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),qu.multiplyMatrices(i,Gs),Br.matrixWorld=qu,Br.raycast(t,uo);for(let a=0,o=uo.length;a<o;a++){let l=uo[a];l.instanceId=r,l.object=this,e.push(l)}uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ms(new Float32Array(s*this.count),s,this.count,ul,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hs=new Ci,Yp=new xt(.5,.5),fo=new D,ir=class{constructor(t=new Fn,e=new Fn,i=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ei,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],M=r[12],E=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-a,f-h,p-m,S-M).normalize(),s[1].setComponents(c+a,f+h,p+m,S+M).normalize(),s[2].setComponents(c+o,f+d,p+x,S+E).normalize(),s[3].setComponents(c-o,f-d,p-x,S-E).normalize(),i)s[4].setComponents(l,u,g,y).normalize(),s[5].setComponents(c-l,f-u,p-g,S-y).normalize();else if(s[4].setComponents(c-l,f-u,p-g,S-y).normalize(),e===ei)s[5].setComponents(c+l,f+u,p+g,S+y).normalize();else if(e===Js)s[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=Yp.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(fo.x=s.normal.x>0?t.max.x:t.min.x,fo.y=s.normal.y>0?t.max.y:t.min.y,fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Uo=class extends Ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$u=new _e,Zc=new nr,po=new Ci,mo=new D,ta=class extends mn{constructor(t=new Ue,e=new Uo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),po.copy(i.boundingSphere),po.applyMatrix4(s),po.radius+=r,t.ray.intersectsSphere(po)===!1)return;$u.copy(s).invert(),Zc.copy(t.ray).applyMatrix4($u);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,x=f;m<x;m++){let g=c.getX(m);mo.fromBufferAttribute(d,g),Zu(mo,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,x=f;m<x;m++)mo.fromBufferAttribute(d,m),Zu(mo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zu(n,t,e,i,s,r,a){let o=Zc.distanceSqToPoint(n);if(o<e){let l=new D;Zc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ea=class extends wn{constructor(t=[],e=Qi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Yi=class extends wn{constructor(t,e,i=ii,s,r,a,o=an,l=an,c,h=fi,d=1){if(h!==fi&&h!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},No=class extends Yi{constructor(t,e=ii,i=Qi,s,r,a=an,o=an,l,c=fi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},na=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},sr=class n extends Ue{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2));function m(x,g,p,M,E,y,S,w,P,_,T){let L=y/P,F=S/_,N=y/2,W=S/2,B=w/2,V=P+1,Z=_+1,$=0,ht=0,Q=new D;for(let st=0;st<Z;st++){let lt=st*F-W;for(let Ct=0;Ct<V;Ct++){let St=Ct*L-N;Q[x]=St*M,Q[g]=lt*E,Q[p]=B,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=w>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(Ct/P),d.push(1-st/_),$+=1}}for(let st=0;st<_;st++)for(let lt=0;lt<P;lt++){let Ct=u+lt+V*st,St=u+lt+V*(st+1),oe=u+(lt+1)+V*(st+1),ne=u+(lt+1)+V*st;l.push(Ct,St,ne),l.push(St,oe,ne),ht+=6}o.addGroup(f,ht,T),f+=ht,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var rr=class n extends Ue{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new xt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tn=class n extends Ue{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],g=i/2,p=0;M(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new pe(d,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(f,2));function M(){let y=new D,S=new D,w=0,P=(e-t)/i;for(let _=0;_<=r;_++){let T=[],L=_/r,F=L*(e-t)+t;for(let N=0;N<=s;N++){let W=N/s,B=W*l+o,V=Math.sin(B),Z=Math.cos(B);S.x=F*V,S.y=-L*i+g,S.z=F*Z,d.push(S.x,S.y,S.z),y.set(V,P,Z).normalize(),u.push(y.x,y.y,y.z),f.push(W,1-L),T.push(m++)}x.push(T)}for(let _=0;_<s;_++)for(let T=0;T<r;T++){let L=x[T][_],F=x[T+1][_],N=x[T+1][_+1],W=x[T][_+1];(t>0||T!==0)&&(h.push(L,F,W),w+=3),(e>0||T!==r-1)&&(h.push(F,N,W),w+=3)}c.addGroup(p,w,0),p+=w}function E(y){let S=m,w=new xt,P=new D,_=0,T=y===!0?t:e,L=y===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,g*L,0),u.push(0,L,0),f.push(.5,.5),m++;let F=m;for(let N=0;N<=s;N++){let B=N/s*l+o,V=Math.cos(B),Z=Math.sin(B);P.x=T*Z,P.y=g*L,P.z=T*V,d.push(P.x,P.y,P.z),u.push(0,L,0),w.x=V*.5+.5,w.y=Z*.5*L+.5,f.push(w.x,w.y),m++}for(let N=0;N<s;N++){let W=S+N,B=F+N;y===!0?h.push(B,B+1,W):h.push(B+1,B,W),_+=3}c.addGroup(p,_,y===!0?1:2),p+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gs=class n extends Tn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fo=class n extends Ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let E=new D,y=new D,S=new D;for(let w=0;w<e.length;w+=3)f(e[w+0],E),f(e[w+1],y),f(e[w+2],S),l(E,y,S,M)}function l(M,E,y,S){let w=S+1,P=[];for(let _=0;_<=w;_++){P[_]=[];let T=M.clone().lerp(y,_/w),L=E.clone().lerp(y,_/w),F=w-_;for(let N=0;N<=F;N++)N===0&&_===w?P[_][N]=T:P[_][N]=T.clone().lerp(L,N/F)}for(let _=0;_<w;_++)for(let T=0;T<2*(w-_)-1;T++){let L=Math.floor(T/2);T%2===0?(u(P[_][L+1]),u(P[_+1][L]),u(P[_][L])):(u(P[_][L+1]),u(P[_+1][L+1]),u(P[_+1][L]))}}function c(M){let E=new D;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(M),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let M=new D;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let y=g(M)/2/Math.PI+.5,S=p(M)/Math.PI+.5;a.push(y,1-S)}m(),d()}function d(){for(let M=0;M<a.length;M+=6){let E=a[M+0],y=a[M+2],S=a[M+4],w=Math.max(E,y,S),P=Math.min(E,y,S);w>.9&&P<.1&&(E<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),S<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,E){let y=M*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function m(){let M=new D,E=new D,y=new D,S=new D,w=new xt,P=new xt,_=new xt;for(let T=0,L=0;T<r.length;T+=9,L+=6){M.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),w.set(a[L+0],a[L+1]),P.set(a[L+2],a[L+3]),_.set(a[L+4],a[L+5]),S.copy(M).add(E).add(y).divideScalar(3);let F=g(S);x(w,L+0,M,F),x(P,L+2,E,F),x(_,L+4,y,F)}}function x(M,E,y,S){S<0&&M.x===1&&(a[E]=M.x-1),y.x===0&&y.z===0&&(a[E]=S/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new xt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new _e;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ar=class extends Bn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new xt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oo=class extends ar{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Ju=new D,Ku=new D,zc=new Th,Hc=new Th,Vc=new Th,Bo=class extends Bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ku.subVectors(s[0],s[1]).add(s[0]),c=Ku);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ju.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ju),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),zc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,g),Hc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,g),Vc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Hc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Vc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(zc.calc(l),Hc.calc(l),Vc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ju(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function $p(n,t){let e=1-n;return e*e*t}function Zp(n,t){return 2*(1-n)*n*t}function Jp(n,t){return n*n*t}function Gr(n,t,e,i){return $p(n,t)+Zp(n,e)+Jp(n,i)}function Kp(n,t){let e=1-n;return e*e*e*t}function jp(n,t){let e=1-n;return 3*e*e*n*t}function Qp(n,t){return 3*(1-n)*n*n*t}function t0(n,t){return n*n*n*t}function Wr(n,t,e,i,s){return Kp(n,t)+jp(n,e)+Qp(n,i)+t0(n,s)}var ia=class extends Bn{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Wr(t,s.x,r.x,a.x,o.x),Wr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends Bn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Wr(t,s.x,r.x,a.x,o.x),Wr(t,s.y,r.y,a.y,o.y),Wr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends Bn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends Bn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Bn{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends Bn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y),Gr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(ju(o,l.x,c.x,h.x,d.x),ju(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Jc=Object.freeze({__proto__:null,ArcCurve:Oo,CatmullRomCurve3:Bo,CubicBezierCurve:ia,CubicBezierCurve3:ko,EllipseCurve:ar,LineCurve:sa,LineCurve3:zo,QuadraticBezierCurve:ra,QuadraticBezierCurve3:Ho,SplineCurve:aa}),Vo=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Jc[s.type]().fromJSON(s))}return this}},oa=class extends Vo{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new sa(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ra(this.currentPoint.clone(),new xt(t,e),new xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new ia(this.currentPoint.clone(),new xt(t,e),new xt(i,s),new xt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new aa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new ar(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},or=class extends oa{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new oa().fromJSON(s))}return this}};function e0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Yd(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=a0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=n[u],m=n[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return la(r,a,e,o,l,c,0),a}function Yd(n,t,e,i,s){let r;if(s===x0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Qu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Qu(a/i|0,n[a],n[a+1],r);return r&&lr(r,r.next)&&(ha(r),r=r.next),r}function xs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(lr(e,e.next)||Be(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function la(n,t,e,i,s,r,a){if(!n)return;!a&&r&&u0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?i0(n,i,s,r):n0(n)){t.push(l.i,n.i,c.i),ha(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=s0(xs(n),t),la(n,t,e,i,s,r,2)):a===2&&r0(n,t,e,i,s,r):la(xs(n),t,e,i,s,r,1);break}}}function n0(n){let t=n.prev,e=n,i=n.next;if(Be(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&zr(s,o,r,l,a,c,m.x,m.y)&&Be(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function i0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Be(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),x=Math.max(o,l,c),g=Math.max(h,d,u),p=Kc(f,m,t,e,i),M=Kc(x,g,t,e,i),E=n.prevZ,y=n.nextZ;for(;E&&E.z>=p&&y&&y.z<=M;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&zr(o,h,l,d,c,u,E.x,E.y)&&Be(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&zr(o,h,l,d,c,u,y.x,y.y)&&Be(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&zr(o,h,l,d,c,u,E.x,E.y)&&Be(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&zr(o,h,l,d,c,u,y.x,y.y)&&Be(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function s0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!lr(i,s)&&Zd(i,e,e.next,s)&&ca(i,s)&&ca(s,i)&&(t.push(i.i,e.i,s.i),ha(e),ha(e.next),e=n=s),e=e.next}while(e!==n);return xs(e)}function r0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&p0(a,o)){let l=Jd(a,o);a=xs(a,a.next),l=xs(l,l.next),la(a,t,e,i,s,r,0),la(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function a0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Yd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(f0(c))}s.sort(o0);for(let r=0;r<s.length;r++)e=l0(s[r],e);return e}function o0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function l0(n,t){let e=c0(n,t);if(!e)return t;let i=Jd(e,n);return xs(i,i.next),xs(e,e.next)}function c0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(lr(n,e))return e;do{if(lr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&$d(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);ca(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&h0(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function h0(n,t){return Be(n.prev,n,t.prev)<0&&Be(t.next,n,n.next)<0}function u0(n,t,e,i){let s=n;do s.z===0&&(s.z=Kc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,d0(s)}function d0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Kc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function f0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function $d(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function zr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&$d(n,t,e,i,s,r,a,o)}function p0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!m0(n,t)&&(ca(n,t)&&ca(t,n)&&g0(n,t)&&(Be(n.prev,n,t.prev)||Be(n,t.prev,t))||lr(n,t)&&Be(n.prev,n,n.next)>0&&Be(t.prev,t,t.next)>0)}function Be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function lr(n,t){return n.x===t.x&&n.y===t.y}function Zd(n,t,e,i){let s=xo(Be(n,t,e)),r=xo(Be(n,t,i)),a=xo(Be(e,i,n)),o=xo(Be(e,i,t));return!!(s!==r&&a!==o||s===0&&go(n,e,t)||r===0&&go(n,i,t)||a===0&&go(e,n,i)||o===0&&go(e,t,i))}function go(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function xo(n){return n>0?1:n<0?-1:0}function m0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Zd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ca(n,t){return Be(n.prev,n,n.next)<0?Be(n,t,n.next)>=0&&Be(n,n.prev,t)>=0:Be(n,t,n.prev)<0||Be(n,n.next,t)<0}function g0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Jd(n,t){let e=jc(n.i,n.x,n.y),i=jc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Qu(n,t,e,i){let s=jc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ha(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function jc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function x0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Qc=class{static triangulate(t,e,i=2){return e0(t,e,i)}},ds=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];td(t),ed(i,t);let a=t.length;e.forEach(td);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ed(i,e[l]);let o=Qc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function td(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ed(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ua=class n extends Ue{constructor(t=new or([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:v0,E,y=!1,S,w,P,_;if(p){E=p.getSpacedPoints(h),y=!0,u=!1;let it=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(h,it),w=new D,P=new D,_=new D}u||(g=0,f=0,m=0,x=0);let T=o.extractPoints(c),L=T.shape,F=T.holes;if(!ds.isClockWise(L)){L=L.reverse();for(let it=0,dt=F.length;it<dt;it++){let ft=F[it];ds.isClockWise(ft)&&(F[it]=ft.reverse())}}function W(it){let ft=10000000000000001e-36,mt=it[0];for(let Mt=1;Mt<=it.length;Mt++){let Gt=Mt%it.length,Vt=it[Gt],Ht=Vt.x-mt.x,Jt=Vt.y-mt.y,U=Ht*Ht+Jt*Jt,de=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(mt.x),Math.abs(mt.y)),ee=ft*de*de;if(U<=ee){it.splice(Gt,1),Mt--;continue}mt=Vt}}W(L),F.forEach(W);let B=F.length,V=L;for(let it=0;it<B;it++){let dt=F[it];L=L.concat(dt)}function Z(it,dt,ft){return dt||Yt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(dt,ft)}let $=L.length;function ht(it,dt,ft){let mt,Mt,Gt,Vt=it.x-dt.x,Ht=it.y-dt.y,Jt=ft.x-it.x,U=ft.y-it.y,de=Vt*Vt+Ht*Ht,ee=Vt*U-Ht*Jt;if(Math.abs(ee)>Number.EPSILON){let R=Math.sqrt(de),v=Math.sqrt(Jt*Jt+U*U),H=dt.x-Ht/R,Y=dt.y+Vt/R,et=ft.x-U/v,vt=ft.y+Jt/v,_t=((et-H)*U-(vt-Y)*Jt)/(Vt*U-Ht*Jt);mt=H+Vt*_t-it.x,Mt=Y+Ht*_t-it.y;let nt=mt*mt+Mt*Mt;if(nt<=2)return new xt(mt,Mt);Gt=Math.sqrt(nt/2)}else{let R=!1;Vt>Number.EPSILON?Jt>Number.EPSILON&&(R=!0):Vt<-Number.EPSILON?Jt<-Number.EPSILON&&(R=!0):Math.sign(Ht)===Math.sign(U)&&(R=!0),R?(mt=-Ht,Mt=Vt,Gt=Math.sqrt(de)):(mt=Vt,Mt=Ht,Gt=Math.sqrt(de/2))}return new xt(mt/Gt,Mt/Gt)}let Q=[];for(let it=0,dt=V.length,ft=dt-1,mt=it+1;it<dt;it++,ft++,mt++)ft===dt&&(ft=0),mt===dt&&(mt=0),Q[it]=ht(V[it],V[ft],V[mt]);let st=[],lt,Ct=Q.concat();for(let it=0,dt=B;it<dt;it++){let ft=F[it];lt=[];for(let mt=0,Mt=ft.length,Gt=Mt-1,Vt=mt+1;mt<Mt;mt++,Gt++,Vt++)Gt===Mt&&(Gt=0),Vt===Mt&&(Vt=0),lt[mt]=ht(ft[mt],ft[Gt],ft[Vt]);st.push(lt),Ct=Ct.concat(lt)}let St;if(g===0)St=ds.triangulateShape(V,F);else{let it=[],dt=[];for(let ft=0;ft<g;ft++){let mt=ft/g,Mt=f*Math.cos(mt*Math.PI/2),Gt=m*Math.sin(mt*Math.PI/2)+x;for(let Vt=0,Ht=V.length;Vt<Ht;Vt++){let Jt=Z(V[Vt],Q[Vt],Gt);wt(Jt.x,Jt.y,-Mt),mt===0&&it.push(Jt)}for(let Vt=0,Ht=B;Vt<Ht;Vt++){let Jt=F[Vt];lt=st[Vt];let U=[];for(let de=0,ee=Jt.length;de<ee;de++){let R=Z(Jt[de],lt[de],Gt);wt(R.x,R.y,-Mt),mt===0&&U.push(R)}mt===0&&dt.push(U)}}St=ds.triangulateShape(it,dt)}let oe=St.length,ne=m+x;for(let it=0;it<$;it++){let dt=u?Z(L[it],Ct[it],ne):L[it];y?(P.copy(S.normals[0]).multiplyScalar(dt.x),w.copy(S.binormals[0]).multiplyScalar(dt.y),_.copy(E[0]).add(P).add(w),wt(_.x,_.y,_.z)):wt(dt.x,dt.y,0)}for(let it=1;it<=h;it++)for(let dt=0;dt<$;dt++){let ft=u?Z(L[dt],Ct[dt],ne):L[dt];y?(P.copy(S.normals[it]).multiplyScalar(ft.x),w.copy(S.binormals[it]).multiplyScalar(ft.y),_.copy(E[it]).add(P).add(w),wt(_.x,_.y,_.z)):wt(ft.x,ft.y,d/h*it)}for(let it=g-1;it>=0;it--){let dt=it/g,ft=f*Math.cos(dt*Math.PI/2),mt=m*Math.sin(dt*Math.PI/2)+x;for(let Mt=0,Gt=V.length;Mt<Gt;Mt++){let Vt=Z(V[Mt],Q[Mt],mt);wt(Vt.x,Vt.y,d+ft)}for(let Mt=0,Gt=F.length;Mt<Gt;Mt++){let Vt=F[Mt];lt=st[Mt];for(let Ht=0,Jt=Vt.length;Ht<Jt;Ht++){let U=Z(Vt[Ht],lt[Ht],mt);y?wt(U.x,U.y+E[h-1].y,E[h-1].x+ft):wt(U.x,U.y,d+ft)}}}Pt(),tt();function Pt(){let it=s.length/3;if(u){let dt=0,ft=$*dt;for(let mt=0;mt<oe;mt++){let Mt=St[mt];Xt(Mt[2]+ft,Mt[1]+ft,Mt[0]+ft)}dt=h+g*2,ft=$*dt;for(let mt=0;mt<oe;mt++){let Mt=St[mt];Xt(Mt[0]+ft,Mt[1]+ft,Mt[2]+ft)}}else{for(let dt=0;dt<oe;dt++){let ft=St[dt];Xt(ft[2],ft[1],ft[0])}for(let dt=0;dt<oe;dt++){let ft=St[dt];Xt(ft[0]+$*h,ft[1]+$*h,ft[2]+$*h)}}i.addGroup(it,s.length/3-it,0)}function tt(){let it=s.length/3,dt=0;rt(V,dt),dt+=V.length;for(let ft=0,mt=F.length;ft<mt;ft++){let Mt=F[ft];rt(Mt,dt),dt+=Mt.length}i.addGroup(it,s.length/3-it,1)}function rt(it,dt){let ft=it.length;for(;--ft>=0;){let mt=ft,Mt=ft-1;Mt<0&&(Mt=it.length-1);for(let Gt=0,Vt=h+g*2;Gt<Vt;Gt++){let Ht=$*Gt,Jt=$*(Gt+1),U=dt+mt+Ht,de=dt+Mt+Ht,ee=dt+Mt+Jt,R=dt+mt+Jt;At(U,de,ee,R)}}}function wt(it,dt,ft){l.push(it),l.push(dt),l.push(ft)}function Xt(it,dt,ft){Nt(it),Nt(dt),Nt(ft);let mt=s.length/3,Mt=M.generateTopUV(i,s,mt-3,mt-2,mt-1);ce(Mt[0]),ce(Mt[1]),ce(Mt[2])}function At(it,dt,ft,mt){Nt(it),Nt(dt),Nt(mt),Nt(dt),Nt(ft),Nt(mt);let Mt=s.length/3,Gt=M.generateSideWallUV(i,s,Mt-6,Mt-3,Mt-2,Mt-1);ce(Gt[0]),ce(Gt[1]),ce(Gt[3]),ce(Gt[1]),ce(Gt[2]),ce(Gt[3])}function Nt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function ce(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return _0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jc[s.type]().fromJSON(s)),new n(i,t.options)}},v0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,a),new xt(o,l),new xt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new xt(a,1-l),new xt(c,1-d),new xt(u,1-m),new xt(x,1-p)]:[new xt(o,1-l),new xt(h,1-d),new xt(f,1-m),new xt(g,1-p)]}};function _0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var da=class n extends Fo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var kn=class n extends Ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let M=p*u-a;for(let E=0;E<c;E++){let y=E*d-r;m.push(y,-M,0),x.push(0,0,1),g.push(E/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let E=M+c*p,y=M+c*(p+1),S=M+1+c*(p+1),w=M+1+c*p;f.push(E,y,w),f.push(y,S,w)}this.setIndex(f),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},fa=class n extends Ue{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new D,m=new xt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let M=p+g,E=M,y=M+i+1,S=M+i+2,w=M+1;o.push(E,y,w),o.push(y,S,w)}}this.setIndex(o),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Pi=class n extends Ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,u=new D,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let M=[],E=p/i,y=a+E*o,S=t*Math.cos(y),w=Math.sqrt(t*t-S*S),P=0;p===0&&a===0?P=.5/e:p===i&&l===Math.PI&&(P=-.5/e);for(let _=0;_<=e;_++){let T=_/e,L=s+T*r;d.x=-w*Math.cos(L),d.y=S,d.z=w*Math.sin(L),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(T+P,1-E),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let E=h[p][M+1],y=h[p][M],S=h[p+1][M],w=h[p+1][M+1];(p!==0||a>0)&&f.push(E,y,w),(p!==i-1||l<Math.PI)&&f.push(y,S,w)}this.setIndex(f),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var An=class n extends Ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new D,f=new D,m=new D;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let p=0;p<=s;p++){let M=p/s*r;f.x=(t+e*Math.cos(g))*Math.cos(M),f.y=(t+e*Math.cos(g))*Math.sin(M),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(p/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,M=(s+1)*(x-1)+g-1,E=(s+1)*(x-1)+g,y=(s+1)*x+g;l.push(p,M,y),l.push(M,E,y)}this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ws(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(nd(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(nd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function gn(n){let t={};for(let e=0;e<n.length;e++){let i=ws(n[e]);for(let s in i)t[s]=i[s]}return t}function nd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function y0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ah(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Kd={clone:ws,merge:gn},M0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M0,this.fragmentShader=b0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=y0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[i].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _e().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Go=class extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pa=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Wo=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xo=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ws(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Gc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var $i=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qo=class extends $i{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yc:r=t,o=2*e-i;break;case $c:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yc:a=t,l=2*i-e;break;case $c:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,M=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,E=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+M*a[c+S]+E*a[l+S]+y*a[d+S];return r}},Yo=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},$o=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zo=class extends $i{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-e)/(s-e),x=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let x=a[c+m],g=a[l+m],p=f*u+m*2,M=d[p],E=d[p+1],y=t*u+m*2,S=h[y],w=h[y+1],P=w0(i,e,M,S,s);r[m]=jd(P,x,E,w,g)}return r}};function jd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function S0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function w0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=jd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=S0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ws(e,this.TimeBufferType),this.values=Ws(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ws(t.times,Array),values:Ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Gc(t.settings)&&(i.settings={inTangents:Ws(t.settings.inTangents,Array),outTangents:Ws(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case Io:e=this.InterpolantFactoryMethodLinear;break;case yo:e=this.InterpolantFactoryMethodSmooth;break;case Xc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Gc(this.settings)&&(id(this.settings.inTangents,t),id(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&dp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Gc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function id(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Io;var Zi=class extends zn{constructor(t,e,i){super(t,e,i)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Xr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};Jo.prototype.ValueTypeName="color";var Ko=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};Ko.prototype.ValueTypeName="number";var jo=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ma=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends zn{constructor(t,e,i){super(t,e,i)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Xr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};Qo.prototype.ValueTypeName="vector";var tl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qd=new tl,el=class{constructor(t){this.manager=t!==void 0?t:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Wc=new _e,sd=new D,rd=new D,xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(sd),rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Wc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Js||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vo=new D,_o=new yn,hi=new D,va=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vo,_o,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,_o,hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(vo,_o,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,_o,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xi=new D,ad=new xt,od=new xt,ln=class extends va{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,ad,od),e.subVectors(od,ad)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var th=class extends xa{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},_a=class extends ga{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new th}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ki=class extends va{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},eh=class extends xa{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cr=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new eh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var vs=class extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Xs=-90,qs=1,nl=class extends mn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Xs,qs,t,e);s.layers=this.layers,this.add(s);let r=new ln(Xs,qs,t,e);r.layers=this.layers,this.add(r);let a=new ln(Xs,qs,t,e);a.layers=this.layers,this.add(a);let o=new ln(Xs,qs,t,e);o.layers=this.layers,this.add(o);let l=new ln(Xs,qs,t,e);l.layers=this.layers,this.add(l);let c=new ln(Xs,qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Js)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},il=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Rh="\\[\\]\\.:\\/",E0=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",T0="[^"+Rh.replace("\\.","")+"]",A0=/((?:WC+[\/:])*)/.source.replace("WC",Ch),R0=/(WCOD+)?/.source.replace("WCOD",T0),C0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),P0=new RegExp("^"+A0+R0+C0+I0+"$"),L0=["material","materials","bones","map"],nh=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E0,"")}static parseTrackName(t){let e=P0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);L0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=nh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ny=new Float32Array(1);var ld=new _e,ya=class{constructor(t,e,i=0,s=1/0){this.ray=new nr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ld.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ld),this}intersectObject(t,e=!0,i=[]){return ih(t,this,i,e),i.sort(cd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ih(t[s],this,i,e);return i.sort(cd),i}};function cd(n,t){return n.distance-t.distance}function ih(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)ih(r[a],t,e,!0)}}var Nh=class Nh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Nh.prototype.isMatrix2=!0;var sh=Nh;function Ih(n,t,e,i){let s=D0(i);switch(e){case Mh:return n*t;case ul:return n*t/s.components*s.byteLength;case dl:return n*t/s.components*s.byteLength;case es:return n*t*2/s.components*s.byteLength;case fl:return n*t*2/s.components*s.byteLength;case bh:return n*t*3/s.components*s.byteLength;case Yn:return n*t*4/s.components*s.byteLength;case pl:return n*t*4/s.components*s.byteLength;case wa:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gl:case vl:return Math.max(n,16)*Math.max(t,8)/4;case ml:case xl:return Math.max(n,8)*Math.max(t,8)/2;case _l:case yl:case bl:case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ml:case Ra:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case kl:case zl:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vl:case Gl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ca:case Wl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D0(n){switch(n){case Cn:case xh:return{byteLength:1,components:1};case pr:case vh:case In:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case ii:case ll:case qn:return{byteLength:4,components:1};case _h:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function bf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function z0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,G0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,$0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,tm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,em=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,um=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,dm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_m=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Dm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,km=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Km=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Tg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Fg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$g=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Jg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ex=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,nx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ix=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ax=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,lx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,dx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,px=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,gx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_x=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ae={alphahash_fragment:H0,alphahash_pars_fragment:V0,alphamap_fragment:G0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:Y0,aomap_pars_fragment:$0,batching_pars_vertex:Z0,batching_vertex:J0,begin_vertex:K0,beginnormal_vertex:j0,bsdfs:Q0,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:am,color_pars_fragment:om,color_pars_vertex:lm,color_vertex:cm,common:hm,cube_uv_reflection_fragment:um,defaultnormal_vertex:dm,displacementmap_pars_vertex:fm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:xm,colorspace_pars_fragment:vm,envmap_fragment:_m,envmap_common_pars_fragment:ym,envmap_pars_fragment:Mm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Dm,envmap_vertex:Sm,fog_vertex:wm,fog_pars_vertex:Em,fog_fragment:Tm,fog_pars_fragment:Am,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Cm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Pm,lights_pars_begin:Lm,lights_toon_fragment:Um,lights_toon_pars_fragment:Nm,lights_phong_fragment:Fm,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:km,lights_fragment_begin:zm,lights_fragment_maps:Hm,lights_fragment_end:Vm,lightprobes_pars_fragment:Gm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:$m,map_pars_fragment:Zm,map_particle_fragment:Jm,map_particle_pars_fragment:Km,metalnessmap_fragment:jm,metalnessmap_pars_fragment:Qm,morphinstance_vertex:tg,morphcolor_vertex:eg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:ag,normal_pars_fragment:og,normal_pars_vertex:lg,normal_vertex:cg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:fg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:xg,project_vertex:vg,dithering_fragment:_g,dithering_pars_fragment:yg,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:wg,shadowmap_vertex:Eg,shadowmask_pars_fragment:Tg,skinbase_vertex:Ag,skinning_pars_vertex:Rg,skinning_vertex:Cg,skinnormal_vertex:Ig,specularmap_fragment:Pg,specularmap_pars_fragment:Lg,tonemapping_fragment:Dg,tonemapping_pars_fragment:Ug,transmission_fragment:Ng,transmission_pars_fragment:Fg,uv_pars_fragment:Og,uv_pars_vertex:Bg,uv_vertex:kg,worldpos_vertex:zg,background_vert:Hg,background_frag:Vg,backgroundCube_vert:Gg,backgroundCube_frag:Wg,cube_vert:Xg,cube_frag:qg,depth_vert:Yg,depth_frag:$g,distance_vert:Zg,distance_frag:Jg,equirect_vert:Kg,equirect_frag:jg,linedashed_vert:Qg,linedashed_frag:tx,meshbasic_vert:ex,meshbasic_frag:nx,meshlambert_vert:ix,meshlambert_frag:sx,meshmatcap_vert:rx,meshmatcap_frag:ax,meshnormal_vert:ox,meshnormal_frag:lx,meshphong_vert:cx,meshphong_frag:hx,meshphysical_vert:ux,meshphysical_frag:dx,meshtoon_vert:fx,meshtoon_frag:px,points_vert:mx,points_frag:gx,shadow_vert:xx,shadow_frag:vx,sprite_vert:_x,sprite_frag:yx},Et={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},vi={basic:{uniforms:gn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:gn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:gn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:gn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:gn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:gn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:gn([Et.points,Et.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:gn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:gn([Et.common,Et.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:gn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:gn([Et.sprite,Et.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:gn([Et.common,Et.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:gn([Et.lights,Et.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};vi.physical={uniforms:gn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var $l={r:0,b:0,g:0},Mx=new _e,Sf=new Qt;Sf.set(-1,0,0,0,1,0,0,0,1);function bx(n,t,e,i,s,r){let a=new Kt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let y=M.backgroundBlurriness>0;E=t.get(E,y)}return E}function m(M){let E=!1,y=f(M);y===null?g(a,o):y&&y.isColor&&(g(y,1),E=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(M,E){let y=f(E);y&&(y.isCubeTexture||y.mapping===ba)?(c===void 0&&(c=new Ne(new sr(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:ws(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sf),c.material.toneMapped=fe.getTransfer(y.colorSpace)!==Se,(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ne(new kn(2,2),new Pe({name:"BackgroundMaterial",uniforms:ws(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=fe.getTransfer(y.colorSpace)!==Se,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,E){M.getRGB($l,Ah(n)),e.buffers.color.setClear($l.r,$l.g,$l.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),o=E,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:m,addToRenderList:x,dispose:p}}function Sx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(F,N,W,B,V){let Z=!1,$=d(F,B,W,N);r!==$&&(r=$,c(r.object)),Z=f(F,B,W,V),Z&&m(F,B,W,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(F,N,W,B),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function d(F,N,W,B){let V=B.wireframe===!0,Z=i[N.id];Z===void 0&&(Z={},i[N.id]=Z);let $=F.isInstancedMesh===!0?F.id:0,ht=Z[$];ht===void 0&&(ht={},Z[$]=ht);let Q=ht[W.id];Q===void 0&&(Q={},ht[W.id]=Q);let st=Q[V];return st===void 0&&(st=u(l()),Q[V]=st),st}function u(F){let N=[],W=[],B=[];for(let V=0;V<e;V++)N[V]=0,W[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:B,object:F,attributes:{},index:null}}function f(F,N,W,B){let V=r.attributes,Z=N.attributes,$=0,ht=W.getAttributes();for(let Q in ht)if(ht[Q].location>=0){let lt=V[Q],Ct=Z[Q];if(Ct===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(Ct=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(Ct=F.instanceColor)),lt===void 0||lt.attribute!==Ct||Ct&&lt.data!==Ct.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function m(F,N,W,B){let V={},Z=N.attributes,$=0,ht=W.getAttributes();for(let Q in ht)if(ht[Q].location>=0){let lt=Z[Q];lt===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(lt=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(lt=F.instanceColor));let Ct={};Ct.attribute=lt,lt&&lt.data&&(Ct.data=lt.data),V[Q]=Ct,$++}r.attributes=V,r.attributesNum=$,r.index=B}function x(){let F=r.newAttributes;for(let N=0,W=F.length;N<W;N++)F[N]=0}function g(F){p(F,0)}function p(F,N){let W=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;W[F]=1,B[F]===0&&(n.enableVertexAttribArray(F),B[F]=1),V[F]!==N&&(n.vertexAttribDivisor(F,N),V[F]=N)}function M(){let F=r.newAttributes,N=r.enabledAttributes;for(let W=0,B=N.length;W<B;W++)N[W]!==F[W]&&(n.disableVertexAttribArray(W),N[W]=0)}function E(F,N,W,B,V,Z,$){$===!0?n.vertexAttribIPointer(F,N,W,V,Z):n.vertexAttribPointer(F,N,W,B,V,Z)}function y(F,N,W,B){x();let V=B.attributes,Z=W.getAttributes(),$=N.defaultAttributeValues;for(let ht in Z){let Q=Z[ht];if(Q.location>=0){let st=V[ht];if(st===void 0&&(ht==="instanceMatrix"&&F.instanceMatrix&&(st=F.instanceMatrix),ht==="instanceColor"&&F.instanceColor&&(st=F.instanceColor)),st!==void 0){let lt=st.normalized,Ct=st.itemSize,St=t.get(st);if(St===void 0)continue;let oe=St.buffer,ne=St.type,Pt=St.bytesPerElement,tt=ne===n.INT||ne===n.UNSIGNED_INT||st.gpuType===ll;if(st.isInterleavedBufferAttribute){let rt=st.data,wt=rt.stride,Xt=st.offset;if(rt.isInstancedInterleavedBuffer){for(let At=0;At<Q.locationSize;At++)p(Q.location+At,rt.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let At=0;At<Q.locationSize;At++)g(Q.location+At);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let At=0;At<Q.locationSize;At++)E(Q.location+At,Ct/Q.locationSize,ne,lt,wt*Pt,(Xt+Ct/Q.locationSize*At)*Pt,tt)}else{if(st.isInstancedBufferAttribute){for(let rt=0;rt<Q.locationSize;rt++)p(Q.location+rt,st.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let rt=0;rt<Q.locationSize;rt++)g(Q.location+rt);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let rt=0;rt<Q.locationSize;rt++)E(Q.location+rt,Ct/Q.locationSize,ne,lt,Ct*Pt,Ct/Q.locationSize*rt*Pt,tt)}}else if($!==void 0){let lt=$[ht];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(Q.location,lt);break;case 3:n.vertexAttrib3fv(Q.location,lt);break;case 4:n.vertexAttrib4fv(Q.location,lt);break;default:n.vertexAttrib1fv(Q.location,lt)}}}}M()}function S(){T();for(let F in i){let N=i[F];for(let W in N){let B=N[W];for(let V in B){let Z=B[V];for(let $ in Z)h(Z[$].object),delete Z[$];delete B[V]}}delete i[F]}}function w(F){if(i[F.id]===void 0)return;let N=i[F.id];for(let W in N){let B=N[W];for(let V in B){let Z=B[V];for(let $ in Z)h(Z[$].object),delete Z[$];delete B[V]}}delete i[F.id]}function P(F){for(let N in i){let W=i[N];for(let B in W){let V=W[B];if(V[F.id]===void 0)continue;let Z=V[F.id];for(let $ in Z)h(Z[$].object),delete Z[$];delete V[F.id]}}}function _(F){for(let N in i){let W=i[N],B=F.isInstancedMesh===!0?F.id:0,V=W[B];if(V!==void 0){for(let Z in V){let $=V[Z];for(let ht in $)h($[ht].object),delete $[ht];delete V[Z]}delete W[B],Object.keys(W).length===0&&delete i[N]}}}function T(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:L,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function wx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ex(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Yn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let _=P===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Cn&&P!==qn&&!_&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:y,maxSamples:S,samples:w}}function Tx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Fn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:i,E=M*4,y=p.clippingState||null;l.value=y,y=h(m,u,E,f);for(let S=0;S!==E;++S)y[S]=e[S];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,y=f;E!==x;++E,y+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var vr=4,Ax=6,Rx=20,Cx=256,Pa=new Ki,tf=new Kt,Fh=null,Oh=0,Bh=0,kh=!1,Ix=new D,Es=new D,yr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Ix}=r;Fh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Fh,Oh,Bh),this._renderer.xr.enabled=kh,t.scissorTest=!1,xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:je,minFilter:je,generateMipmaps:!1,type:In,format:Yn,colorSpace:qr,depthBuffer:!1},s=ef(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ef(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Px(r)),this._blurMaterial=Dx(r,t,e),this._ggxMaterial=Lx(r,t,e)}return s}_compileMaterial(t){let e=new Ne(new Ue,t);this._renderer.compile(e,Pa)}_sceneToCubeUV(t,e,i,s,r){let l=new ln(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(tf),d.toneMapping=ni,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ne(new sr,new jr({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,M=t.background;M?M.isColor&&(g.color.copy(M),t.background=null,p=!0):(g.color.copy(tf),p=!0);for(let E=0;E<6;E++){let y=E%3;y===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):y===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));let S=this._cubeSize;xr(s,y*S,E>2?S:0,S,S),d.setRenderTarget(s),p&&d.render(x,l),d.render(t,l)}d.toneMapping=f,d.autoClear=u,t.background=M}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Qi||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;xr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Pa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:m}=this,x=this._sizeLods[i],g=3*x*(i>m-vr?i-m+vr:0),p=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=m-e,xr(r,g,p,3*x,2*x),s.setRenderTarget(r),s.render(o,Pa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-i,xr(t,g,p,3*x,2*x),s.setRenderTarget(t),s.render(o,Pa)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,a),this._blurPass(r,t,i,i,a)}_blurPass(t,e,i,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-vr?s-this._lodMax+vr:0),u=4*(this._cubeSize-h);xr(e,d,u,3*h,2*h),a.setRenderTarget(e),a.render(l,Pa)}};function Px(n){let t=[],e=[],i=n,s=n-vr+1+Ax;for(let r=0;r<s;r++){let a=Math.pow(2,i);t.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,m=new Float32Array(f*u*d),x=new Float32Array(f*u*d);for(let p=0;p<d;p++){let M=p%3*2/3-1,E=p>2?0:-1,y=[M,E,0,M+2/3,E,0,M+2/3,E+1,0,M,E,0,M+2/3,E+1,0,M,E+1,0];m.set(y,f*u*p);for(let S=0;S<u;S++){let w=h[S*2]*2-1,P=h[S*2+1]*2-1;p===0?Es.set(1,P,w):p===1?Es.set(-w,1,-P):p===2?Es.set(-w,P,1):p===3?Es.set(-1,P,-w):p===4?Es.set(-w,-1,P):Es.set(w,P,-1),Es.toArray(x,(p*u+S)*f)}}let g=new Ue;g.setAttribute("position",new Xe(m,f)),g.setAttribute("outputDirection",new Xe(x,f)),e.push(new Ne(g,null)),i>vr&&i--}return{lodMeshes:e,sizeLods:t}}function ef(n,t,e){let i=new qe(n,t,e);return i.texture.mapping=ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Lx(n,t,e){return new Pe({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Cx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:jl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Dx(n,t,e){return new Pe({name:"SphericalGaussianBlur",defines:{SAMPLES:Rx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:jl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function nf(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function sf(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function jl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Jl=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ea(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new sr(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:gi});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===Xn&&(e.minFilter=je),new nl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}};function Ux(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===rl||f===al)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Jl(m.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,m=f===rl||f===al,x=f===Qi||f===bs;if(m||x){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new yr(n)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let M=u.image;return m&&M&&M.height>0||x&&M&&l(M)?(i===null&&(i=new yr(n)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===rl?u.mapping=Qi:f===al&&(u.mapping=bs),u}function l(u){let f=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Nx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fs("WebGLRenderer: "+i+" extension not supported."),s}}}function Fx(n,t,e,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],n.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,m=d.attributes.position,x=0;if(m===void 0)return;if(f!==null){let M=f.array;x=f.version;for(let E=0,y=M.length;E<y;E+=3){let S=M[E+0],w=M[E+1],P=M[E+2];u.push(S,w,w,P,P,S)}}else{let M=m.array;x=m.version;for(let E=0,y=M.length/3-1;E<y;E+=3){let S=E+0,w=E+1,P=E+2;u.push(S,w,w,P,P,S)}}let g=new(m.count>=65535?Kr:Jr)(u,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Ox(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function kx(n,t,e){let i=new WeakMap,s=new Fe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let T=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let y=o.attributes.position.count*E,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*S*4*d),P=new Zr(w,y,S,d);P.type=qn,P.needsUpdate=!0;let _=E*4;for(let L=0;L<d;L++){let F=g[L],N=p[L],W=M[L],B=y*S*4*L;for(let V=0;V<F.count;V++){let Z=V*_;f===!0&&(s.fromBufferAttribute(F,V),w[B+Z+0]=s.x,w[B+Z+1]=s.y,w[B+Z+2]=s.z,w[B+Z+3]=0),m===!0&&(s.fromBufferAttribute(N,V),w[B+Z+4]=s.x,w[B+Z+5]=s.y,w[B+Z+6]=s.z,w[B+Z+7]=0),x===!0&&(s.fromBufferAttribute(W,V),w[B+Z+8]=s.x,w[B+Z+9]=s.y,w[B+Z+10]=s.z,w[B+Z+11]=W.itemSize===4?s.w:1)}}u={count:d,texture:P,size:new xt(y,S)},i.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function zx(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Hx={[hh]:"LINEAR_TONE_MAPPING",[uh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[Ma]:"ACES_FILMIC_TONE_MAPPING",[ph]:"AGX_TONE_MAPPING",[mh]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function Vx(n,t,e,i,s,r){let a=new qe(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Ue;c.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new pe([0,2,0,0,2,0],2));let h=new Go({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ne(c,h),u=new Ki(-1,1,1,-1,0,1),f=null,m=null,x=!1,g,p=null,M=[],E=!1;this.setSize=function(y,S){a.setSize(y,S),o!==null&&o.setSize(y,S),l!==null&&l.setSize(y,S);for(let w=0;w<M.length;w++){let P=M[w];P.setSize&&P.setSize(y,S)}},this.setEffects=function(y){M=y,E=M.length>0&&M[0].isRenderPass===!0;let S=a.width,w=a.height;M.length>0&&o===null&&(o=new qe(S,w,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new qe(S,w,{type:In,depthBuffer:!1,stencilBuffer:!1}));for(let P=0;P<M.length;P++){let _=M[P];_.setSize&&_.setSize(S,w)}},this.begin=function(y,S){if(x||y.toneMapping===ni&&M.length===0)return!1;if(p=S,S!==null){let w=S.width,P=S.height;(a.width!==w||a.height!==P)&&this.setSize(w,P)}return E===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=ni,!0},this.hasRenderPass=function(){return E},this.end=function(y,S){y.toneMapping=g,x=!0;let w=a,P=o;for(let _=0;_<M.length;_++){let T=M[_];T.enabled!==!1&&(T.render(y,P,w,S),T.needsSwap!==!1&&(w=P,P=P===o?l:o))}if(f!==y.outputColorSpace||m!==y.toneMapping){f=y.outputColorSpace,m=y.toneMapping,h.defines={},fe.getTransfer(f)===Se&&(h.defines.SRGB_TRANSFER="");let _=Hx[m];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(p),y.render(d,u),p=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var wf=new wn,Vh=new Yi(1,1),Ef=new Zr,Tf=new Do,Af=new ea,rf=[],af=[],of=new Float32Array(16),lf=new Float32Array(9),cf=new Float32Array(4);function Mr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=rf[s];if(r===void 0&&(r=new Float32Array(s),rf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ql(n,t){let e=af[t];e===void 0&&(e=new Int32Array(t),af[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Gx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function Xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function Yx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;cf.set(i),n.uniformMatrix2fv(this.addr,!1,cf),tn(e,i)}}function $x(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;lf.set(i),n.uniformMatrix3fv(this.addr,!1,lf),tn(e,i)}}function Zx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;of.set(i),n.uniformMatrix4fv(this.addr,!1,of),tn(e,i)}}function Jx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function Qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function tv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function sv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Vh.compareFunction=e.isReversedDepthBuffer()?Yl:ql,r=Vh):r=wf,e.setTexture2D(t||r,s)}function rv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Tf,s)}function av(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Af,s)}function ov(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ef,s)}function lv(n){switch(n){case 5126:return Gx;case 35664:return Wx;case 35665:return Xx;case 35666:return qx;case 35674:return Yx;case 35675:return $x;case 35676:return Zx;case 5124:case 35670:return Jx;case 35667:case 35671:return Kx;case 35668:case 35672:return jx;case 35669:case 35673:return Qx;case 5125:return tv;case 36294:return ev;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return ov}}function cv(n,t){n.uniform1fv(this.addr,t)}function hv(n,t){let e=Mr(t,this.size,2);n.uniform2fv(this.addr,e)}function uv(n,t){let e=Mr(t,this.size,3);n.uniform3fv(this.addr,e)}function dv(n,t){let e=Mr(t,this.size,4);n.uniform4fv(this.addr,e)}function fv(n,t){let e=Mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function pv(n,t){let e=Mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function mv(n,t){let e=Mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function gv(n,t){n.uniform1iv(this.addr,t)}function xv(n,t){n.uniform2iv(this.addr,t)}function vv(n,t){n.uniform3iv(this.addr,t)}function _v(n,t){n.uniform4iv(this.addr,t)}function yv(n,t){n.uniform1uiv(this.addr,t)}function Mv(n,t){n.uniform2uiv(this.addr,t)}function bv(n,t){n.uniform3uiv(this.addr,t)}function Sv(n,t){n.uniform4uiv(this.addr,t)}function wv(n,t,e){let i=this.cache,s=t.length,r=Ql(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Vh:a=wf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ev(n,t,e){let i=this.cache,s=t.length,r=Ql(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Tf,r[a])}function Tv(n,t,e){let i=this.cache,s=t.length,r=Ql(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Af,r[a])}function Av(n,t,e){let i=this.cache,s=t.length,r=Ql(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ef,r[a])}function Rv(n){switch(n){case 5126:return cv;case 35664:return hv;case 35665:return uv;case 35666:return dv;case 35674:return fv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return xv;case 35668:case 35672:return vv;case 35669:case 35673:return _v;case 5125:return yv;case 36294:return Mv;case 36295:return bv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Av}}var Gh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=lv(e.type)}},Wh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rv(e.type)}},Xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},zh=/(\w+)(\])?(\[|\.)?/g;function hf(n,t){n.seq.push(t),n.map[t.id]=t}function Cv(n,t,e){let i=n.name,s=i.length;for(zh.lastIndex=0;;){let r=zh.exec(i),a=zh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hf(e,c===void 0?new Gh(o,n,t):new Wh(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Xh(o),hf(e,d)),e=d}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Cv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function uf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Iv=37297,Pv=0;function Lv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var df=new Qt;function Dv(n){fe._getMatrix(df,fe.workingColorSpace,n);let t=`mat3( ${df.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case Yr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ff(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Lv(n.getShaderSource(t),o)}else return r}function Uv(n,t){let e=Dv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Nv={[hh]:"Linear",[uh]:"Reinhard",[dh]:"Cineon",[Ma]:"ACESFilmic",[ph]:"AgX",[mh]:"Neutral",[fh]:"Custom"};function Fv(n,t){let e=Nv[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zl=new D;function Ov(){fe.getLuminanceCoefficients(Zl);let n=Zl.x.toFixed(4),t=Zl.y.toFixed(4),e=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function kv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function zv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Da(n){return n!==""}function pf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(n){return n.replace(Hv,Gv)}var Vv=new Map;function Gv(n,t){let e=ae[t];if(e===void 0){let i=Vv.get(t);if(i!==void 0)e=ae[i],qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return qh(e)}var Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gf(n){return n.replace(Wv,Xv)}function Xv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var qv={[_s]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function Yv(n){return qv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $v={[Qi]:"ENVMAP_TYPE_CUBE",[bs]:"ENVMAP_TYPE_CUBE",[ba]:"ENVMAP_TYPE_CUBE_UV"};function Zv(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":$v[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Jv={[bs]:"ENVMAP_MODE_REFRACTION"};function Kv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Jv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jv={[ch]:"ENVMAP_BLENDING_MULTIPLY",[Cd]:"ENVMAP_BLENDING_MIX",[Id]:"ENVMAP_BLENDING_ADD"};function Qv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":jv[n.combine]||"ENVMAP_BLENDING_NONE"}function t_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function e_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Yv(e),c=Zv(e),h=Kv(e),d=Qv(e),u=t_(e),f=Bv(e),m=kv(r),x=s.createProgram(),g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Da).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Da).join(`
`),p.length>0&&(p+=`
`)):(g=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),p=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?ae.tonemapping_pars_fragment:"",e.toneMapping!==ni?Fv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Uv("linearToOutputTexel",e.outputColorSpace),Ov(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),a=qh(a),a=pf(a,e),a=mf(a,e),o=qh(o),o=pf(o,e),o=mf(o,e),a=gf(a),o=gf(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=M+g+a,y=M+p+o,S=uf(s,s.VERTEX_SHADER,E),w=uf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,S),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(F){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",W=s.getShaderInfoLog(S)||"",B=s.getShaderInfoLog(w)||"",V=N.trim(),Z=W.trim(),$=B.trim(),ht=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ht=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,w);else{let st=ff(s,S,"vertex"),lt=ff(s,w,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+V+`
`+st+`
`+lt)}else V!==""?qt("WebGLProgram: Program Info Log:",V):(Z===""||$==="")&&(Q=!1);Q&&(F.diagnostics={runnable:ht,programLog:V,vertexShader:{log:Z,prefix:g},fragmentShader:{log:$,prefix:p}})}s.deleteShader(S),s.deleteShader(w),_=new _r(s,x),T=zv(s,x)}let _;this.getUniforms=function(){return _===void 0&&P(this),_};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,Iv)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var n_=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new $h(t),e.set(t,i)),i}},$h=class{constructor(t){this.id=n_++,this.code=t,this.usedTimes=0}};function i_(n){return n===es||n===Ra||n===Ca}function s_(n,t,e,i,s,r){let a=new tr,o=new Yh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,T,L,F,N,W){let B=F.fog,V=N.geometry,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?F.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ht=t.get(_.envMap||Z,$),Q=ht&&ht.mapping===ba?ht.image.height:null,st=f[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&qt("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let lt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ct=lt!==void 0?lt.length:0,St=0;V.morphAttributes.position!==void 0&&(St=1),V.morphAttributes.normal!==void 0&&(St=2),V.morphAttributes.color!==void 0&&(St=3);let oe,ne,Pt,tt;if(st){let gt=vi[st];oe=gt.vertexShader,ne=gt.fragmentShader}else{oe=_.vertexShader,ne=_.fragmentShader;let gt=o.getVertexShaderStage(_),kt=o.getFragmentShaderStage(_);o.update(_,gt,kt),Pt=gt.id,tt=kt.id}let rt=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Xt=N.isInstancedMesh===!0,At=N.isBatchedMesh===!0,Nt=!!_.map,ce=!!_.matcap,it=!!ht,dt=!!_.aoMap,ft=!!_.lightMap,mt=!!_.bumpMap&&_.wireframe===!1,Mt=!!_.normalMap,Gt=!!_.displacementMap,Vt=!!_.emissiveMap,Ht=!!_.metalnessMap,Jt=!!_.roughnessMap,U=_.anisotropy>0,de=_.clearcoat>0,ee=_.dispersion>0,R=_.retroreflectivity>0,v=_.iridescence>0,H=_.sheen>0,Y=_.transmission>0,et=U&&!!_.anisotropyMap,vt=de&&!!_.clearcoatMap,_t=de&&!!_.clearcoatNormalMap,nt=de&&!!_.clearcoatRoughnessMap,at=v&&!!_.iridescenceMap,bt=v&&!!_.iridescenceThicknessMap,A=H&&!!_.sheenColorMap,O=H&&!!_.sheenRoughnessMap,J=!!_.specularMap,z=!!_.specularColorMap,C=!!_.specularIntensityMap,ot=Y&&!!_.transmissionMap,I=Y&&!!_.thicknessMap,K=!!_.gradientMap,G=!!_.alphaMap,ut=_.alphaTest>0,pt=!!_.alphaHash,ct=!!_.extensions,Ft=ni;_.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Ft=n.toneMapping);let Lt={shaderID:st,shaderType:_.type,shaderName:_.name,vertexShader:oe,fragmentShader:ne,defines:_.defines,customVertexShaderID:Pt,customFragmentShaderID:tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:At,batchingColor:At&&N._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&N.instanceColor!==null,instancingMorph:Xt&&N.morphTexture!==null,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Nt,matcap:ce,envMap:it,envMapMode:it&&ht.mapping,envMapCubeUVHeight:Q,aoMap:dt,lightMap:ft,bumpMap:mt,normalMap:Mt,displacementMap:Gt,emissiveMap:Vt,normalMapObjectSpace:Mt&&_.normalMapType===Dd,normalMapTangentSpace:Mt&&_.normalMapType===Xl,packedNormalMap:Mt&&_.normalMapType===Xl&&i_(_.normalMap.format),metalnessMap:Ht,roughnessMap:Jt,anisotropy:U,anisotropyMap:et,clearcoat:de,clearcoatMap:vt,clearcoatNormalMap:_t,clearcoatRoughnessMap:nt,dispersion:ee,retroreflection:R,iridescence:v,iridescenceMap:at,iridescenceThicknessMap:bt,sheen:H,sheenColorMap:A,sheenRoughnessMap:O,specularMap:J,specularColorMap:z,specularIntensityMap:C,transmission:Y,transmissionMap:ot,thicknessMap:I,gradientMap:K,opaque:_.transparent===!1&&_.blending===ur&&_.alphaToCoverage===!1,alphaMap:G,alphaTest:ut,alphaHash:pt,combine:_.combine,mapUv:Nt&&m(_.map.channel),aoMapUv:dt&&m(_.aoMap.channel),lightMapUv:ft&&m(_.lightMap.channel),bumpMapUv:mt&&m(_.bumpMap.channel),normalMapUv:Mt&&m(_.normalMap.channel),displacementMapUv:Gt&&m(_.displacementMap.channel),emissiveMapUv:Vt&&m(_.emissiveMap.channel),metalnessMapUv:Ht&&m(_.metalnessMap.channel),roughnessMapUv:Jt&&m(_.roughnessMap.channel),anisotropyMapUv:et&&m(_.anisotropyMap.channel),clearcoatMapUv:vt&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:_t&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:A&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:O&&m(_.sheenRoughnessMap.channel),specularMapUv:J&&m(_.specularMap.channel),specularColorMapUv:z&&m(_.specularColorMap.channel),specularIntensityMapUv:C&&m(_.specularIntensityMap.channel),transmissionMapUv:ot&&m(_.transmissionMap.channel),thicknessMapUv:I&&m(_.thicknessMap.channel),alphaMapUv:G&&m(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Mt||U),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Nt||G),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&Mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:wt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:St,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Nt&&_.map.isVideoTexture===!0&&fe.getTransfer(_.map.colorSpace)===Se,decodeVideoTextureEmissive:Vt&&_.emissiveMap.isVideoTexture===!0&&fe.getTransfer(_.emissiveMap.colorSpace)===Se,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Rn,flipSided:_.side===cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ct&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&_.extensions.multiDraw===!0||At)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function g(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)T.push(L),T.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(p(T,_),M(T,_),T.push(n.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function M(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function E(_){let T=f[_.type],L;if(T){let F=vi[T];L=Kd.clone(F.uniforms)}else L=_.uniforms;return L}function y(_,T){let L=h.get(T);return L!==void 0?++L.usedTimes:(L=new e_(n,T,_,s),c.push(L),h.set(T,L)),L}function S(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function P(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:E,acquireProgram:y,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:P}}function r_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function a_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function vf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _f(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,x,g,p){let M=n[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:p},n[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=m,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=g,M.group=p),t++,M}function l(u,f,m,x,g,p,M){M.reversedDepth===!0&&(g=-g);let E=o(u,f,m,x,g,p);m.transmission>0?i.push(E):m.transparent===!0?s.push(E):e.push(E)}function c(u,f,m,x,g,p){let M=o(u,f,m,x,g,p);m.transmission>0?i.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||a_),i.length>1&&i.sort(f||vf),s.length>1&&s.sort(f||vf)}function d(){for(let u=t,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function o_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new _f,n.set(i,[a])):s>=r.length?(a=new _f,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function l_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Kt};break;case"SpotLight":e={position:new D,direction:new D,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function c_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var h_=0;function u_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function d_(n){let t=new l_,e=c_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new _e,a=new _e;function o(c){let h=0,d=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,M=0,E=0,y=0,S=0,w=0,P=0,_=0,T=0,L=0;c.sort(u_);for(let N=0,W=c.length;N<W;N++){let B=c[N],V=B.color,Z=B.intensity,$=B.distance,ht=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===es?ht=B.shadow.map.texture:ht=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=V.r*Z,d+=V.g*Z,u+=V.b*Z;else if(B.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(B.sh.coefficients[Q],Z);L++}else if(B.isSunLight){let Q=t.get(B);if(Q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let st=B.shadow,lt=e.get(B);lt.shadowIntensity=st.intensity,lt.shadowBias=st.bias,lt.shadowNormalBias=st.normalBias,lt.shadowRadius=st.radius,lt.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),i.sunShadow[m]=lt,i.sunShadowMap[m]=ht;let Ct=st.getViewportCount();for(let St=0;St<Ct;St++)i.sunShadowMatrix[x+St]=st.getMatrix(St),i.sunShadowCascade[x+St]=st._cascadeData[St];x+=Ct,m++}i.sun[f]=Q,f++}else if(B.isDirectionalLight){let Q=t.get(B);if(Q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let st=B.shadow,lt=e.get(B);lt.shadowIntensity=st.intensity,lt.shadowBias=st.bias,lt.shadowNormalBias=st.normalBias,lt.shadowRadius=st.radius,lt.shadowMapSize=st.mapSize,i.directionalShadow[g]=lt,i.directionalShadowMap[g]=ht,i.directionalShadowMatrix[g]=B.shadow.matrix,S++}i.directional[g]=Q,g++}else if(B.isSpotLight){let Q=t.get(B);Q.position.setFromMatrixPosition(B.matrixWorld),Q.color.copy(V).multiplyScalar(Z),Q.distance=$,Q.coneCos=Math.cos(B.angle),Q.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Q.decay=B.decay,i.spot[M]=Q;let st=B.shadow;if(B.map&&(i.spotLightMap[_]=B.map,_++,st.updateMatrices(B),B.castShadow&&T++),i.spotLightMatrix[M]=st.matrix,B.castShadow){let lt=e.get(B);lt.shadowIntensity=st.intensity,lt.shadowBias=st.bias,lt.shadowNormalBias=st.normalBias,lt.shadowRadius=st.radius,lt.shadowMapSize=st.mapSize,i.spotShadow[M]=lt,i.spotShadowMap[M]=ht,P++}M++}else if(B.isRectAreaLight){let Q=t.get(B);Q.color.copy(V).multiplyScalar(Z),Q.halfWidth.set(B.width*.5,0,0),Q.halfHeight.set(0,B.height*.5,0),i.rectArea[E]=Q,E++}else if(B.isPointLight){let Q=t.get(B);if(Q.color.copy(B.color).multiplyScalar(B.intensity),Q.distance=B.distance,Q.decay=B.decay,B.castShadow){let st=B.shadow,lt=e.get(B);lt.shadowIntensity=st.intensity,lt.shadowBias=st.bias,lt.shadowNormalBias=st.normalBias,lt.shadowRadius=st.radius,lt.shadowMapSize=st.mapSize,lt.shadowCameraNear=st.camera.near,lt.shadowCameraFar=st.camera.far,i.pointShadow[p]=lt,i.pointShadowMap[p]=ht,i.pointShadowMatrix[p]=B.shadow.matrix,w++}i.point[p]=Q,p++}else if(B.isHemisphereLight){let Q=t.get(B);Q.skyColor.copy(B.color).multiplyScalar(Z),Q.groundColor.copy(B.groundColor).multiplyScalar(Z),i.hemi[y]=Q,y++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let F=i.hash;(F.sunLength!==f||F.directionalLength!==g||F.pointLength!==p||F.spotLength!==M||F.rectAreaLength!==E||F.hemiLength!==y||F.numSunShadows!==m||F.numDirectionalShadows!==S||F.numPointShadows!==w||F.numSpotShadows!==P||F.numSpotMaps!==_||F.numLightProbes!==L)&&(i.sun.length=f,i.directional.length=g,i.spot.length=M,i.rectArea.length=E,i.point.length=p,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=P,i.spotShadowMap.length=P,i.spotLightMatrix.length=P+_-T,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=L,F.sunLength=f,F.directionalLength=g,F.pointLength=p,F.spotLength=M,F.rectAreaLength=E,F.hemiLength=y,F.numSunShadows=m,F.numDirectionalShadows=S,F.numPointShadows=w,F.numSpotShadows=P,F.numSpotMaps=_,F.numLightProbes=L,i.version=h_++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let y=c[M];if(y.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),u++}else if(y.isSpotLight){let S=i.spot[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function yf(n){let t=new d_(n),e=[],i=[],s=[];function r(u){d.camera=u,e.length=0,i.length=0,s.length=0}function a(u){e.push(u)}function o(u){i.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function f_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new yf(n),t.set(s,[o])):r>=a.length?(o=new yf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,g_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],x_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Mf=new _e,La=new D,Hh=new D;function v_(n,t,e){let i=new ir,s=new xt,r=new xt,a=new Fe,o=new Wo,l=new Xo,c={},h=e.maxTextureSize,d={[ji]:cn,[cn]:ji,[Rn]:Rn},u=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ue;m.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ne(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_s;let p=this.type;this.render=function(w,P,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===dd&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_s);let T=n.getRenderTarget(),L=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),N=n.state;N.setBlending(gi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let W=p!==this.type;W&&P.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=w.length;B<V;B++){let Z=w[B],$=Z.shadow;if($===void 0){qt("WebGLShadowMap:",Z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ht=$.getFrameExtents();s.multiply(ht),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,$.mapSize.y=r.y));let Q=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=Q,$.map===null||W===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===hr){if(Z.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new qe(s.x,s.y,{format:es,type:In,minFilter:je,magFilter:je,generateMipmaps:!1}),$.map.texture.name=Z.name+".shadowMap",$.map.depthTexture=new Yi(s.x,s.y,qn),$.map.depthTexture.name=Z.name+".shadowMapDepth",$.map.depthTexture.format=fi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=an,$.map.depthTexture.magFilter=an}else Z.isPointLight?($.map=new Jl(s.x),$.map.depthTexture=new No(s.x,ii)):($.map=new qe(s.x,s.y),$.map.depthTexture=new Yi(s.x,s.y,ii)),$.map.depthTexture.name=Z.name+".shadowMap",$.map.depthTexture.format=fi,this.type===_s?($.map.depthTexture.compareFunction=Q?Yl:ql,$.map.depthTexture.minFilter=je,$.map.depthTexture.magFilter=je):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=an,$.map.depthTexture.magFilter=an);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let st=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Z.isPointLight!==!0&&$.updateMatrices(Z,_);for(let lt=0;lt<st;lt++){let Ct=$.getCamera(lt);if(Z.isPointLight){let St=$.camera,oe=$.matrix,ne=Z.distance||St.far;ne!==St.far&&(St.far=ne,St.updateProjectionMatrix()),La.setFromMatrixPosition(Z.matrixWorld),St.position.copy(La),Hh.copy(St.position),Hh.add(g_[lt]),St.up.copy(x_[lt]),St.lookAt(Hh),St.updateMatrixWorld(),oe.makeTranslation(-La.x,-La.y,-La.z),Mf.multiplyMatrices(St.projectionMatrix,St.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Mf,St.coordinateSystem,St.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,lt),n.clear();else{lt===0&&(n.setRenderTarget($.map),n.clear());let St=$.getViewport(lt);a.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),N.viewport(a)}i=$.getFrustum(lt),y(P,_,Ct,Z,this.type)}$.isPointLightShadow!==!0&&this.type===hr&&M($,_),$.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(T,L,F)};function M(w,P){let _=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new qe(s.x,s.y,{format:es,type:In}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(P,null,_,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(P,null,_,f,x,null)}function E(w,P,_,T){let L=null,F=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)L=F;else if(L=_.isPointLight===!0?l:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let N=L.uuid,W=P.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let V=B[W];V===void 0&&(V=L.clone(),B[W]=V,P.addEventListener("dispose",S)),L=V}if(L.visible=P.visible,L.wireframe=P.wireframe,T===hr?L.side=P.shadowSide!==null?P.shadowSide:P.side:L.side=P.shadowSide!==null?P.shadowSide:d[P.side],L.alphaMap=P.alphaMap,L.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,L.map=P.map,L.clipShadows=P.clipShadows,L.clippingPlanes=P.clippingPlanes,L.clipIntersection=P.clipIntersection,L.displacementMap=P.displacementMap,L.displacementScale=P.displacementScale,L.displacementBias=P.displacementBias,L.wireframeLinewidth=P.wireframeLinewidth,L.linewidth=P.linewidth,_.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let N=n.properties.get(L);N.light=_}return L}function y(w,P,_,T,L){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===hr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let W=t.update(w),B=w.material;if(Array.isArray(B)){let V=W.groups;for(let Z=0,$=V.length;Z<$;Z++){let ht=V[Z],Q=B[ht.materialIndex];if(Q&&Q.visible){let st=E(w,Q,T,L);w.onBeforeShadow(n,w,P,_,W,st,ht),n.renderBufferDirect(_,null,W,st,w,ht),w.onAfterShadow(n,w,P,_,W,st,ht)}}}else if(B.visible){let V=E(w,B,T,L);w.onBeforeShadow(n,w,P,_,W,V,null),n.renderBufferDirect(_,null,W,V,w,null),w.onAfterShadow(n,w,P,_,W,V,null)}}let N=w.children;for(let W=0,B=N.length;W<B;W++)y(N[W],P,_,T,L)}function S(w){w.target.removeEventListener("dispose",S);for(let _ in c){let T=c[_],L=w.target.uuid;L in T&&(T[L].dispose(),delete T[L])}}}function __(n,t){function e(){let I=!1,K=new Fe,G=null,ut=new Fe(0,0,0,0);return{setMask:function(pt){G!==pt&&!I&&(n.colorMask(pt,pt,pt,pt),G=pt)},setLocked:function(pt){I=pt},setClear:function(pt,ct,Ft,Lt,gt){gt===!0&&(pt*=Lt,ct*=Lt,Ft*=Lt),K.set(pt,ct,Ft,Lt),ut.equals(K)===!1&&(n.clearColor(pt,ct,Ft,Lt),ut.copy(K))},reset:function(){I=!1,G=null,ut.set(-1,0,0,0)}}}function i(){let I=!1,K=!1,G=null,ut=null,pt=null;return{setReversed:function(ct){if(K!==ct){let Ft=t.get("EXT_clip_control");ct?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),K=ct;let Lt=pt;pt=null,this.setClear(Lt)}},getReversed:function(){return K},setTest:function(ct){ct?rt(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(ct){G!==ct&&!I&&(n.depthMask(ct),G=ct)},setFunc:function(ct){if(K&&(ct=Xd[ct]),ut!==ct){switch(ct){case bo:n.depthFunc(n.NEVER);break;case So:n.depthFunc(n.ALWAYS);break;case wo:n.depthFunc(n.LESS);break;case Zs:n.depthFunc(n.LEQUAL);break;case Eo:n.depthFunc(n.EQUAL);break;case To:n.depthFunc(n.GEQUAL);break;case Ao:n.depthFunc(n.GREATER);break;case Ro:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=ct}},setLocked:function(ct){I=ct},setClear:function(ct){pt!==ct&&(pt=ct,K&&(ct=1-ct),n.clearDepth(ct))},reset:function(){I=!1,G=null,ut=null,pt=null,K=!1}}}function s(){let I=!1,K=null,G=null,ut=null,pt=null,ct=null,Ft=null,Lt=null,gt=null;return{setTest:function(kt){I||(kt?rt(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(kt){K!==kt&&!I&&(n.stencilMask(kt),K=kt)},setFunc:function(kt,xe,we){(G!==kt||ut!==xe||pt!==we)&&(n.stencilFunc(kt,xe,we),G=kt,ut=xe,pt=we)},setOp:function(kt,xe,we){(ct!==kt||Ft!==xe||Lt!==we)&&(n.stencilOp(kt,xe,we),ct=kt,Ft=xe,Lt=we)},setLocked:function(kt){I=kt},setClear:function(kt){gt!==kt&&(n.clearStencil(kt),gt=kt)},reset:function(){I=!1,K=null,G=null,ut=null,pt=null,ct=null,Ft=null,Lt=null,gt=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],x=null,g=!1,p=null,M=null,E=null,y=null,S=null,w=null,P=null,_=new Kt(0,0,0),T=0,L=!1,F=null,N=null,W=null,B=null,V=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ht=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(Q)[1]),$=ht>=1):Q.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),$=ht>=2);let st=null,lt={},Ct=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),oe=new Fe().fromArray(Ct),ne=new Fe().fromArray(St);function Pt(I,K,G,ut){let pt=new Uint8Array(4),ct=n.createTexture();n.bindTexture(I,ct),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<G;Ft++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(K+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return ct}let tt={};tt[n.TEXTURE_2D]=Pt(n.TEXTURE_2D,n.TEXTURE_2D,1),tt[n.TEXTURE_CUBE_MAP]=Pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[n.TEXTURE_2D_ARRAY]=Pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),tt[n.TEXTURE_3D]=Pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(Zs),mt(!1),Mt(rh),rt(n.CULL_FACE),dt(gi);function rt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function wt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Xt(I,K){return u[I]!==K?(n.bindFramebuffer(I,K),u[I]=K,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=K),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=K),!0):!1}function At(I,K){let G=m,ut=!1;if(I){G=f.get(K),G===void 0&&(G=[],f.set(K,G));let pt=I.textures;if(G.length!==pt.length||G[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Ft=pt.length;ct<Ft;ct++)G[ct]=n.COLOR_ATTACHMENT0+ct;G.length=pt.length,ut=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,ut=!0);ut&&n.drawBuffers(G)}function Nt(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let ce={[ys]:n.FUNC_ADD,[fd]:n.FUNC_SUBTRACT,[pd]:n.FUNC_REVERSE_SUBTRACT};ce[md]=n.MIN,ce[gd]=n.MAX;let it={[xd]:n.ZERO,[fr]:n.ONE,[vd]:n.SRC_COLOR,[lh]:n.SRC_ALPHA,[wd]:n.SRC_ALPHA_SATURATE,[bd]:n.DST_COLOR,[yd]:n.DST_ALPHA,[_d]:n.ONE_MINUS_SRC_COLOR,[Ms]:n.ONE_MINUS_SRC_ALPHA,[Sd]:n.ONE_MINUS_DST_COLOR,[Md]:n.ONE_MINUS_DST_ALPHA,[Ed]:n.CONSTANT_COLOR,[Td]:n.ONE_MINUS_CONSTANT_COLOR,[Ad]:n.CONSTANT_ALPHA,[Rd]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(I,K,G,ut,pt,ct,Ft,Lt,gt,kt){if(I===gi){g===!0&&(wt(n.BLEND),g=!1);return}if(g===!1&&(rt(n.BLEND),g=!0),I!==dr){if(I!==p||kt!==L){if((M!==ys||S!==ys)&&(n.blendEquation(n.FUNC_ADD),M=ys,S=ys),kt)switch(I){case ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Li:n.blendFunc(n.ONE,n.ONE);break;case ah:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case oh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Yt("WebGLState: Invalid blending: ",I);break}else switch(I){case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Li:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ah:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",I);break}E=null,y=null,w=null,P=null,_.set(0,0,0),T=0,p=I,L=kt}return}pt=pt||K,ct=ct||G,Ft=Ft||ut,(K!==M||pt!==S)&&(n.blendEquationSeparate(ce[K],ce[pt]),M=K,S=pt),(G!==E||ut!==y||ct!==w||Ft!==P)&&(n.blendFuncSeparate(it[G],it[ut],it[ct],it[Ft]),E=G,y=ut,w=ct,P=Ft),(Lt.equals(_)===!1||gt!==T)&&(n.blendColor(Lt.r,Lt.g,Lt.b,gt),_.copy(Lt),T=gt),p=I,L=!1}function ft(I,K){I.side===Rn?wt(n.CULL_FACE):rt(n.CULL_FACE);let G=I.side===cn;K&&(G=!G),mt(G),I.blending===ur&&I.transparent===!1?dt(gi):dt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ut=I.stencilWrite;o.setTest(ut),ut&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Vt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(I){F!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),F=I)}function Mt(I){I!==hd?(rt(n.CULL_FACE),I!==N&&(I===rh?n.cullFace(n.BACK):I===ud?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),N=I}function Gt(I){I!==W&&($&&n.lineWidth(I),W=I)}function Vt(I,K,G){I?(rt(n.POLYGON_OFFSET_FILL),(B!==K||V!==G)&&(B=K,V=G,a.getReversed()&&(K=-K),n.polygonOffset(K,G))):wt(n.POLYGON_OFFSET_FILL)}function Ht(I){I?rt(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function Jt(I){I===void 0&&(I=n.TEXTURE0+Z-1),st!==I&&(n.activeTexture(I),st=I)}function U(I,K,G){G===void 0&&(st===null?G=n.TEXTURE0+Z-1:G=st);let ut=lt[G];ut===void 0&&(ut={type:void 0,texture:void 0},lt[G]=ut),(ut.type!==I||ut.texture!==K)&&(st!==G&&(n.activeTexture(G),st=G),n.bindTexture(I,K||tt[I]),ut.type=I,ut.texture=K)}function de(){let I=lt[st];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ee(){try{n.compressedTexImage2D(...arguments)}catch(I){Yt("WebGLState:",I)}}function R(){try{n.compressedTexImage3D(...arguments)}catch(I){Yt("WebGLState:",I)}}function v(){try{n.texSubImage2D(...arguments)}catch(I){Yt("WebGLState:",I)}}function H(){try{n.texSubImage3D(...arguments)}catch(I){Yt("WebGLState:",I)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Yt("WebGLState:",I)}}function et(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Yt("WebGLState:",I)}}function vt(){try{n.texStorage2D(...arguments)}catch(I){Yt("WebGLState:",I)}}function _t(){try{n.texStorage3D(...arguments)}catch(I){Yt("WebGLState:",I)}}function nt(){try{n.texImage2D(...arguments)}catch(I){Yt("WebGLState:",I)}}function at(){try{n.texImage3D(...arguments)}catch(I){Yt("WebGLState:",I)}}function bt(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function A(I,K){d[I]!==K&&(n.pixelStorei(I,K),d[I]=K)}function O(I){oe.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),oe.copy(I))}function J(I){ne.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ne.copy(I))}function z(I,K){let G=c.get(K);G===void 0&&(G=new WeakMap,c.set(K,G));let ut=G.get(I);ut===void 0&&(ut=n.getUniformBlockIndex(K,I.name),G.set(I,ut))}function C(I,K){let ut=c.get(K).get(I);l.get(K)!==ut&&(n.uniformBlockBinding(K,ut,I.__bindingPointIndex),l.set(K,ut))}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},st=null,lt={},u={},f=new WeakMap,m=[],x=null,g=!1,p=null,M=null,E=null,y=null,S=null,w=null,P=null,_=new Kt(0,0,0),T=0,L=!1,F=null,N=null,W=null,B=null,V=null,oe.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:wt,bindFramebuffer:Xt,drawBuffers:At,useProgram:Nt,setBlending:dt,setMaterial:ft,setFlipSided:mt,setCullFace:Mt,setLineWidth:Gt,setPolygonOffset:Vt,setScissorTest:Ht,activeTexture:Jt,bindTexture:U,unbindTexture:de,compressedTexImage2D:ee,compressedTexImage3D:R,texImage2D:nt,texImage3D:at,pixelStorei:A,getParameter:bt,updateUBOMapping:z,uniformBlockBinding:C,texStorage2D:vt,texStorage3D:_t,texSubImage2D:v,texSubImage3D:H,compressedTexSubImage2D:Y,compressedTexSubImage3D:et,scissor:O,viewport:J,reset:ot}}function y_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,d=new Set,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,v){return m?new OffscreenCanvas(R,v):$r("canvas")}function g(R,v,H){let Y=1,et=ee(R);if((et.width>H||et.height>H)&&(Y=H/Math.max(et.width,et.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let vt=Math.floor(Y*et.width),_t=Math.floor(Y*et.height);u===void 0&&(u=x(vt,_t));let nt=v?x(vt,_t):u;return nt.width=vt,nt.height=_t,nt.getContext("2d").drawImage(R,0,0,vt,_t),qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+vt+"x"+_t+")."),nt}else return"data"in R&&qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function p(R){return R.generateMipmaps}function M(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,v,H,Y,et,vt=!1){if(R!==null){if(n[R]!==void 0)return n[R];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _t;Y&&(_t=t.get("EXT_texture_norm16"),_t||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=v;if(v===n.RED&&(H===n.FLOAT&&(nt=n.R32F),H===n.HALF_FLOAT&&(nt=n.R16F),H===n.UNSIGNED_BYTE&&(nt=n.R8),H===n.UNSIGNED_SHORT&&_t&&(nt=_t.R16_EXT),H===n.SHORT&&_t&&(nt=_t.R16_SNORM_EXT)),v===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(nt=n.R8UI),H===n.UNSIGNED_SHORT&&(nt=n.R16UI),H===n.UNSIGNED_INT&&(nt=n.R32UI),H===n.BYTE&&(nt=n.R8I),H===n.SHORT&&(nt=n.R16I),H===n.INT&&(nt=n.R32I)),v===n.RG&&(H===n.FLOAT&&(nt=n.RG32F),H===n.HALF_FLOAT&&(nt=n.RG16F),H===n.UNSIGNED_BYTE&&(nt=n.RG8),H===n.UNSIGNED_SHORT&&_t&&(nt=_t.RG16_EXT),H===n.SHORT&&_t&&(nt=_t.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(nt=n.RG8UI),H===n.UNSIGNED_SHORT&&(nt=n.RG16UI),H===n.UNSIGNED_INT&&(nt=n.RG32UI),H===n.BYTE&&(nt=n.RG8I),H===n.SHORT&&(nt=n.RG16I),H===n.INT&&(nt=n.RG32I)),v===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),H===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),H===n.UNSIGNED_INT&&(nt=n.RGB32UI),H===n.BYTE&&(nt=n.RGB8I),H===n.SHORT&&(nt=n.RGB16I),H===n.INT&&(nt=n.RGB32I)),v===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),H===n.UNSIGNED_INT&&(nt=n.RGBA32UI),H===n.BYTE&&(nt=n.RGBA8I),H===n.SHORT&&(nt=n.RGBA16I),H===n.INT&&(nt=n.RGBA32I)),v===n.RGB&&(H===n.UNSIGNED_SHORT&&_t&&(nt=_t.RGB16_EXT),H===n.SHORT&&_t&&(nt=_t.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),v===n.RGBA){let at=vt?Yr:fe.getTransfer(et);H===n.FLOAT&&(nt=n.RGBA32F),H===n.HALF_FLOAT&&(nt=n.RGBA16F),H===n.UNSIGNED_BYTE&&(nt=at===Se?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&_t&&(nt=_t.RGBA16_EXT),H===n.SHORT&&_t&&(nt=_t.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function S(R,v){let H;return R?v===null||v===ii||v===mr?H=n.DEPTH24_STENCIL8:v===qn?H=n.DEPTH32F_STENCIL8:v===pr&&(H=n.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ii||v===mr?H=n.DEPTH_COMPONENT24:v===qn?H=n.DEPTH_COMPONENT32F:v===pr&&(H=n.DEPTH_COMPONENT16),H}function w(R,v){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==je?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function P(R){let v=R.target;v.removeEventListener("dispose",P),T(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&d.delete(v)}function _(R){let v=R.target;v.removeEventListener("dispose",_),F(v)}function T(R){let v=i.get(R);if(v.__webglInit===void 0)return;let H=R.source,Y=f.get(H);if(Y){let et=Y[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&L(R),Object.keys(Y).length===0&&f.delete(H)}i.remove(R)}function L(R){let v=i.get(R);n.deleteTexture(v.__webglTexture);let H=R.source,Y=f.get(H);delete Y[v.__cacheKey],a.memory.textures--}function F(R){let v=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let et=0;et<v.__webglFramebuffer[Y].length;et++)n.deleteFramebuffer(v.__webglFramebuffer[Y][et]);else n.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)n.deleteFramebuffer(v.__webglFramebuffer[Y]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let H=R.textures;for(let Y=0,et=H.length;Y<et;Y++){let vt=i.get(H[Y]);vt.__webglTexture&&(n.deleteTexture(vt.__webglTexture),a.memory.textures--),i.remove(H[Y])}i.remove(R)}let N=0;function W(){N=0}function B(){return N}function V(R){N=R}function Z(){let R=N;return R>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function $(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function ht(R,v){let H=i.get(R);if(R.isVideoTexture&&U(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let Y=R.image;if(Y===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(H,R,v);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+v)}function Q(R,v){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){wt(H,R,v);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+v)}function st(R,v){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){wt(H,R,v);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+v)}function lt(R,v){let H=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&H.__version!==R.version){Xt(H,R,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+v)}let Ct={[di]:n.REPEAT,[ui]:n.CLAMP_TO_EDGE,[Co]:n.MIRRORED_REPEAT},St={[an]:n.NEAREST,[Pd]:n.NEAREST_MIPMAP_NEAREST,[Sa]:n.NEAREST_MIPMAP_LINEAR,[je]:n.LINEAR,[ol]:n.LINEAR_MIPMAP_NEAREST,[Xn]:n.LINEAR_MIPMAP_LINEAR},oe={[Nd]:n.NEVER,[zd]:n.ALWAYS,[Fd]:n.LESS,[ql]:n.LEQUAL,[Od]:n.EQUAL,[Yl]:n.GEQUAL,[Bd]:n.GREATER,[kd]:n.NOTEQUAL};function ne(R,v){if(v.type===qn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===je||v.magFilter===ol||v.magFilter===Sa||v.magFilter===Xn||v.minFilter===je||v.minFilter===ol||v.minFilter===Sa||v.minFilter===Xn)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ct[v.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ct[v.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ct[v.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,St[v.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,St[v.minFilter]),v.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,oe[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===an||v.minFilter!==Sa&&v.minFilter!==Xn||v.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Pt(R,v){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",P));let Y=v.source,et=f.get(Y);et===void 0&&(et={},f.set(Y,et));let vt=$(v);if(vt!==R.__cacheKey){et[vt]===void 0&&(et[vt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[vt].usedTimes++;let _t=et[R.__cacheKey];_t!==void 0&&(et[R.__cacheKey].usedTimes--,_t.usedTimes===0&&L(v)),R.__cacheKey=vt,R.__webglTexture=et[vt].texture}return H}function tt(R,v,H){return Math.floor(Math.floor(R/H)/v)}function rt(R,v,H,Y){let vt=R.updateRanges;if(vt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,H,Y,v.data);else{vt.sort((A,O)=>A.start-O.start);let _t=0;for(let A=1;A<vt.length;A++){let O=vt[_t],J=vt[A],z=O.start+O.count,C=tt(J.start,v.width,4),ot=tt(O.start,v.width,4);J.start<=z+1&&C===ot&&tt(J.start+J.count-1,v.width,4)===C?O.count=Math.max(O.count,J.start+J.count-O.start):(++_t,vt[_t]=J)}vt.length=_t+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),at=e.getParameter(n.UNPACK_SKIP_PIXELS),bt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let A=0,O=vt.length;A<O;A++){let J=vt[A],z=Math.floor(J.start/4),C=Math.ceil(J.count/4),ot=z%v.width,I=Math.floor(z/v.width),K=C,G=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(n.UNPACK_SKIP_ROWS,I),e.texSubImage2D(n.TEXTURE_2D,0,ot,I,K,G,H,Y,v.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,at),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function wt(R,v,H){let Y=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=n.TEXTURE_3D);let et=Pt(R,v),vt=v.source;e.bindTexture(Y,R.__webglTexture,n.TEXTURE0+H);let _t=i.get(vt);if(vt.version!==_t.__version||et===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let G=fe.getPrimaries(fe.workingColorSpace),ut=v.colorSpace===Di?null:fe.getPrimaries(v.colorSpace),pt=v.colorSpace===Di||G===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let at=g(v.image,!1,s.maxTextureSize);at=de(v,at);let bt=r.convert(v.format,v.colorSpace),A=r.convert(v.type),O=y(v.internalFormat,bt,A,v.normalized,v.colorSpace,v.isVideoTexture);ne(Y,v);let J,z=v.mipmaps,C=v.isVideoTexture!==!0,ot=_t.__version===void 0||et===!0,I=vt.dataReady,K=w(v,at);if(v.isDepthTexture)O=S(v.format===ts,v.type),ot&&(C?e.texStorage2D(n.TEXTURE_2D,1,O,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,O,at.width,at.height,0,bt,A,null));else if(v.isDataTexture)if(z.length>0){C&&ot&&e.texStorage2D(n.TEXTURE_2D,K,O,z[0].width,z[0].height);for(let G=0,ut=z.length;G<ut;G++)J=z[G],C?I&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,J.width,J.height,bt,A,J.data):e.texImage2D(n.TEXTURE_2D,G,O,J.width,J.height,0,bt,A,J.data);v.generateMipmaps=!1}else C?(ot&&e.texStorage2D(n.TEXTURE_2D,K,O,at.width,at.height),I&&rt(v,at,bt,A)):e.texImage2D(n.TEXTURE_2D,0,O,at.width,at.height,0,bt,A,at.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){C&&ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,K,O,z[0].width,z[0].height,at.depth);for(let G=0,ut=z.length;G<ut;G++)if(J=z[G],v.format!==Yn)if(bt!==null)if(C){if(I)if(v.layerUpdates.size>0){let pt=Ih(J.width,J.height,v.format,v.type);for(let ct of v.layerUpdates){let Ft=J.data.subarray(ct*pt/J.data.BYTES_PER_ELEMENT,(ct+1)*pt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,ct,J.width,J.height,1,bt,Ft)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,J.width,J.height,at.depth,bt,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,G,O,J.width,J.height,at.depth,0,J.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?I&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,J.width,J.height,at.depth,bt,A,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,G,O,J.width,J.height,at.depth,0,bt,A,J.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{C&&ot&&e.texStorage2D(n.TEXTURE_2D,K,O,z[0].width,z[0].height);for(let G=0,ut=z.length;G<ut;G++)J=z[G],v.format!==Yn?bt!==null?C?I&&e.compressedTexSubImage2D(n.TEXTURE_2D,G,0,0,J.width,J.height,bt,J.data):e.compressedTexImage2D(n.TEXTURE_2D,G,O,J.width,J.height,0,J.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?I&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,J.width,J.height,bt,A,J.data):e.texImage2D(n.TEXTURE_2D,G,O,J.width,J.height,0,bt,A,J.data)}else if(v.isDataArrayTexture)if(C){if(ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,K,O,at.width,at.height,at.depth),I)if(v.layerUpdates.size>0){let G=Ih(at.width,at.height,v.format,v.type);for(let ut of v.layerUpdates){let pt=at.data.subarray(ut*G/at.data.BYTES_PER_ELEMENT,(ut+1)*G/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,at.width,at.height,1,bt,A,pt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,bt,A,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,at.width,at.height,at.depth,0,bt,A,at.data);else if(v.isData3DTexture)C?(ot&&e.texStorage3D(n.TEXTURE_3D,K,O,at.width,at.height,at.depth),I&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,bt,A,at.data)):e.texImage3D(n.TEXTURE_3D,0,O,at.width,at.height,at.depth,0,bt,A,at.data);else if(v.isFramebufferTexture){if(ot)if(C)e.texStorage2D(n.TEXTURE_2D,K,O,at.width,at.height);else{let G=at.width,ut=at.height;for(let pt=0;pt<K;pt++)e.texImage2D(n.TEXTURE_2D,pt,O,G,ut,0,bt,A,null),G>>=1,ut>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let G=n.canvas;if(G.hasAttribute("layoutsubtree")||G.setAttribute("layoutsubtree","true"),at.parentNode!==G){G.appendChild(at),d.add(v),G.onpaint=ut=>{let pt=ut.changedElements;for(let ct of d)pt.includes(ct.image)&&(ct.needsUpdate=!0)},G.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,at);else{let pt=n.RGBA,ct=n.RGBA,Ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,pt,ct,Ft,at)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(z.length>0){if(C&&ot){let G=ee(z[0]);e.texStorage2D(n.TEXTURE_2D,K,O,G.width,G.height)}for(let G=0,ut=z.length;G<ut;G++)J=z[G],C?I&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,bt,A,J):e.texImage2D(n.TEXTURE_2D,G,O,bt,A,J);v.generateMipmaps=!1}else if(C){if(ot){let G=ee(at);e.texStorage2D(n.TEXTURE_2D,K,O,G.width,G.height)}I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,A,at)}else e.texImage2D(n.TEXTURE_2D,0,O,bt,A,at);p(v)&&M(Y),_t.__version=vt.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Xt(R,v,H){if(v.image.length!==6)return;let Y=Pt(R,v),et=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);let vt=i.get(et);if(et.version!==vt.__version||Y===!0){e.activeTexture(n.TEXTURE0+H);let _t=fe.getPrimaries(fe.workingColorSpace),nt=v.colorSpace===Di?null:fe.getPrimaries(v.colorSpace),at=v.colorSpace===Di||_t===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let bt=v.isCompressedTexture||v.image[0].isCompressedTexture,A=v.image[0]&&v.image[0].isDataTexture,O=[];for(let ct=0;ct<6;ct++)!bt&&!A?O[ct]=g(v.image[ct],!0,s.maxCubemapSize):O[ct]=A?v.image[ct].image:v.image[ct],O[ct]=de(v,O[ct]);let J=O[0],z=r.convert(v.format,v.colorSpace),C=r.convert(v.type),ot=y(v.internalFormat,z,C,v.normalized,v.colorSpace),I=v.isVideoTexture!==!0,K=vt.__version===void 0||Y===!0,G=et.dataReady,ut=w(v,J);ne(n.TEXTURE_CUBE_MAP,v);let pt;if(bt){I&&K&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,ot,J.width,J.height);for(let ct=0;ct<6;ct++){pt=O[ct].mipmaps;for(let Ft=0;Ft<pt.length;Ft++){let Lt=pt[Ft];v.format!==Yn?z!==null?I?G&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft,0,0,Lt.width,Lt.height,z,Lt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft,ot,Lt.width,Lt.height,0,Lt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft,0,0,Lt.width,Lt.height,z,C,Lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft,ot,Lt.width,Lt.height,0,z,C,Lt.data)}}}else{if(pt=v.mipmaps,I&&K){pt.length>0&&ut++;let ct=ee(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,ot,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(A){I?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,O[ct].width,O[ct].height,z,C,O[ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ot,O[ct].width,O[ct].height,0,z,C,O[ct].data);for(let Ft=0;Ft<pt.length;Ft++){let gt=pt[Ft].image[ct].image;I?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft+1,0,0,gt.width,gt.height,z,C,gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft+1,ot,gt.width,gt.height,0,z,C,gt.data)}}else{I?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,z,C,O[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ot,z,C,O[ct]);for(let Ft=0;Ft<pt.length;Ft++){let Lt=pt[Ft];I?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft+1,0,0,z,C,Lt.image[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft+1,ot,z,C,Lt.image[ct])}}}p(v)&&M(n.TEXTURE_CUBE_MAP),vt.__version=et.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function At(R,v,H,Y,et,vt){let _t=r.convert(H.format,H.colorSpace),nt=r.convert(H.type),at=y(H.internalFormat,_t,nt,H.normalized,H.colorSpace),bt=i.get(v),A=i.get(H);if(A.__renderTarget=v,!bt.__hasExternalTextures){let O=Math.max(1,v.width>>vt),J=Math.max(1,v.height>>vt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,vt,at,O,J,v.depth,0,_t,nt,null):e.texImage2D(et,vt,at,O,J,0,_t,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Jt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,et,A.__webglTexture,0,Ht(v)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,et,A.__webglTexture,vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(R,v,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),v.depthBuffer){let Y=v.depthTexture,et=Y&&Y.isDepthTexture?Y.type:null,vt=S(v.stencilBuffer,et),_t=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Jt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht(v),vt,v.width,v.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht(v),vt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,vt,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,R)}else{let Y=v.textures;for(let et=0;et<Y.length;et++){let vt=Y[et],_t=r.convert(vt.format,vt.colorSpace),nt=r.convert(vt.type),at=y(vt.internalFormat,_t,nt,vt.normalized,vt.colorSpace);Jt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht(v),at,v.width,v.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht(v),at,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,at,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ce(R,v,H){let Y=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(v.depthTexture);if(et.__renderTarget=v,(!et.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y){if(et.__webglInit===void 0&&(et.__webglInit=!0,v.depthTexture.addEventListener("dispose",P)),et.__webglTexture===void 0){et.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),ne(n.TEXTURE_CUBE_MAP,v.depthTexture);let bt=r.convert(v.depthTexture.format),A=r.convert(v.depthTexture.type),O;v.depthTexture.format===fi?O=n.DEPTH_COMPONENT24:v.depthTexture.format===ts&&(O=n.DEPTH24_STENCIL8);for(let J=0;J<6;J++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,O,v.width,v.height,0,bt,A,null)}}else ht(v.depthTexture,0);let vt=et.__webglTexture,_t=Ht(v),nt=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,at=v.depthTexture.format===ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===fi)Jt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,nt,vt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,at,nt,vt,0);else if(v.depthTexture.format===ts)Jt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,nt,vt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,at,nt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(R){let v=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let Y=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){let et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",et)};Y.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=Y}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(H)for(let Y=0;Y<6;Y++)ce(v.__webglFramebuffer[Y],R,Y);else{let Y=R.texture.mipmaps;Y&&Y.length>0?ce(v.__webglFramebuffer[0],R,0):ce(v.__webglFramebuffer,R,0)}else if(H){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=n.createRenderbuffer(),Nt(v.__webglDepthbuffer[Y],R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=v.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,vt)}}else{let Y=R.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Nt(v.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,vt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(R,v,H){let Y=i.get(R);v!==void 0&&At(Y.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&it(R)}function ft(R){let v=R.texture,H=i.get(R),Y=i.get(v);R.addEventListener("dispose",_);let et=R.textures,vt=R.isWebGLCubeRenderTarget===!0,_t=et.length>1;if(_t||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=v.version,a.memory.textures++),vt){H.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer[nt]=[];for(let at=0;at<v.mipmaps.length;at++)H.__webglFramebuffer[nt][at]=n.createFramebuffer()}else H.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer=[];for(let nt=0;nt<v.mipmaps.length;nt++)H.__webglFramebuffer[nt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(_t)for(let nt=0,at=et.length;nt<at;nt++){let bt=i.get(et[nt]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Jt(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let nt=0;nt<et.length;nt++){let at=et[nt];H.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[nt]);let bt=r.convert(at.format,at.colorSpace),A=r.convert(at.type),O=y(at.internalFormat,bt,A,at.normalized,at.colorSpace,R.isXRRenderTarget===!0),J=Ht(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,O,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,H.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Nt(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(vt){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),ne(n.TEXTURE_CUBE_MAP,v);for(let nt=0;nt<6;nt++)if(v.mipmaps&&v.mipmaps.length>0)for(let at=0;at<v.mipmaps.length;at++)At(H.__webglFramebuffer[nt][at],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,at);else At(H.__webglFramebuffer[nt],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);p(v)&&M(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let nt=0,at=et.length;nt<at;nt++){let bt=et[nt],A=i.get(bt),O=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,A.__webglTexture),ne(O,bt),At(H.__webglFramebuffer,R,bt,n.COLOR_ATTACHMENT0+nt,O,0),p(bt)&&M(O)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,Y.__webglTexture),ne(nt,v),v.mipmaps&&v.mipmaps.length>0)for(let at=0;at<v.mipmaps.length;at++)At(H.__webglFramebuffer[at],R,v,n.COLOR_ATTACHMENT0,nt,at);else At(H.__webglFramebuffer,R,v,n.COLOR_ATTACHMENT0,nt,0);p(v)&&M(nt),e.unbindTexture()}R.depthBuffer&&it(R)}function mt(R){let v=R.textures;for(let H=0,Y=v.length;H<Y;H++){let et=v[H];if(p(et)){let vt=E(R),_t=i.get(et).__webglTexture;e.bindTexture(vt,_t),M(vt),e.unbindTexture()}}}let Mt=[],Gt=[];function Vt(R){if(R.samples>0){if(Jt(R)===!1){let v=R.textures,H=R.width,Y=R.height,et=n.COLOR_BUFFER_BIT,vt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(R),nt=v.length>1;if(nt)for(let bt=0;bt<v.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);let at=R.texture.mipmaps;at&&at.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let bt=0;bt<v.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[bt]);let A=i.get(v[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,A,0)}n.blitFramebuffer(0,0,H,Y,0,0,H,Y,et,n.NEAREST),l===!0&&(Mt.length=0,Gt.length=0,Mt.push(n.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(Mt.push(vt),Gt.push(vt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Gt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let bt=0;bt<v.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[bt]);let A=i.get(v[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,A,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ht(R){return Math.min(s.maxSamples,R.samples)}function Jt(R){let v=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function U(R){let v=a.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function de(R,v){let H=R.colorSpace,Y=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==qr&&H!==Di&&(fe.getTransfer(H)===Se?(Y!==Yn||et!==Cn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",H)),v}function ee(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=W,this.getTextureUnits=B,this.setTextureUnits=V,this.setTexture2D=ht,this.setTexture2DArray=Q,this.setTexture3D=st,this.setTextureCube=lt,this.rebindTextures=dt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Jt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function M_(n,t){function e(i,s=Di){let r,a=fe.getTransfer(s);if(i===Cn)return n.UNSIGNED_BYTE;if(i===cl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xh)return n.BYTE;if(i===vh)return n.SHORT;if(i===pr)return n.UNSIGNED_SHORT;if(i===ll)return n.INT;if(i===ii)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===In)return n.HALF_FLOAT;if(i===Mh)return n.ALPHA;if(i===bh)return n.RGB;if(i===Yn)return n.RGBA;if(i===fi)return n.DEPTH_COMPONENT;if(i===ts)return n.DEPTH_STENCIL;if(i===ul)return n.RED;if(i===dl)return n.RED_INTEGER;if(i===es)return n.RG;if(i===fl)return n.RG_INTEGER;if(i===pl)return n.RGBA_INTEGER;if(i===wa||i===Ea||i===Ta||i===Aa)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ml||i===gl||i===xl||i===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_l||i===yl||i===Ml||i===bl||i===Sl||i===Ra||i===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_l||i===yl)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ml)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===bl)return r.COMPRESSED_R11_EAC;if(i===Sl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ra)return r.COMPRESSED_RG11_EAC;if(i===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Il||i===Pl||i===Ll||i===Dl||i===Ul||i===Nl||i===Fl||i===Ol||i===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===El)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Al)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Il)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ll)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ul)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ol)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kl||i===zl||i===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===kl)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vl||i===Gl||i===Ca||i===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Pe({vertexShader:b_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new kn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends pi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Zh,p={},M=e.getContextAttributes(),E=null,y=null,S=[],w=[],P=new xt,_=null,T=null,L=new ln;L.viewport=new Fe;let F=new ln;F.viewport=new Fe;let N=[L,F],W=new il,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let rt=S[tt];return rt===void 0&&(rt=new er,S[tt]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(tt){let rt=S[tt];return rt===void 0&&(rt=new er,S[tt]=rt),rt.getGripSpace()},this.getHand=function(tt){let rt=S[tt];return rt===void 0&&(rt=new er,S[tt]=rt),rt.getHandSpace()};function Z(tt){let rt=w.indexOf(tt.inputSource);if(rt===-1)return;let wt=S[rt];wt!==void 0&&(wt.update(tt.inputSource,tt.frame,c||a),wt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function $(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ht);for(let tt=0;tt<S.length;tt++){let rt=w[tt];rt!==null&&(w[tt]=null,S[tt].disconnect(rt))}B=null,V=null,g.reset();for(let tt in p)delete p[tt];if(t.setRenderTarget(E),f=null,u=null,d=null,s=null,y=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(P.width,P.height,!1),T!==null){let tt=T.camera;tt.fov=T.fov,tt.zoom=T.zoom,tt.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ht),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Xt=null,At=null;M.depth&&(At=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=M.stencil?ts:fi,Xt=M.stencil?mr:ii);let Nt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new qe(u.textureWidth,u.textureHeight,{format:Yn,type:Cn,depthTexture:new Yi(u.textureWidth,u.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new qe(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ht(tt){for(let rt=0;rt<tt.removed.length;rt++){let wt=tt.removed[rt],Xt=w.indexOf(wt);Xt>=0&&(w[Xt]=null,S[Xt].disconnect(wt))}for(let rt=0;rt<tt.added.length;rt++){let wt=tt.added[rt],Xt=w.indexOf(wt);if(Xt===-1){for(let Nt=0;Nt<S.length;Nt++)if(Nt>=w.length){w.push(wt),Xt=Nt;break}else if(w[Nt]===null){w[Nt]=wt,Xt=Nt;break}if(Xt===-1)break}let At=S[Xt];At&&At.connect(wt)}}let Q=new D,st=new D;function lt(tt,rt,wt){Q.setFromMatrixPosition(rt.matrixWorld),st.setFromMatrixPosition(wt.matrixWorld);let Xt=Q.distanceTo(st),At=rt.projectionMatrix.elements,Nt=wt.projectionMatrix.elements,ce=At[14]/(At[10]-1),it=At[14]/(At[10]+1),dt=(At[9]+1)/At[5],ft=(At[9]-1)/At[5],mt=(At[8]-1)/At[0],Mt=(Nt[8]+1)/Nt[0],Gt=ce*mt,Vt=ce*Mt,Ht=Xt/(-mt+Mt),Jt=Ht*-mt;if(rt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Jt),tt.translateZ(Ht),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),At[10]===-1)tt.projectionMatrix.copy(rt.projectionMatrix),tt.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let U=ce+Ht,de=it+Ht,ee=Gt-Jt,R=Vt+(Xt-Jt),v=dt*it/de*U,H=ft*it/de*U;tt.projectionMatrix.makePerspective(ee,R,v,H,U,de),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function Ct(tt,rt){rt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(rt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let rt=tt.near,wt=tt.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),W.near=F.near=L.near=rt,W.far=F.far=L.far=wt,(B!==W.near||V!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),B=W.near,V=W.far),W.layers.mask=tt.layers.mask|6,L.layers.mask=W.layers.mask&-5,F.layers.mask=W.layers.mask&-3;let Xt=tt.parent,At=W.cameras;Ct(W,Xt);for(let Nt=0;Nt<At.length;Nt++)Ct(At[Nt],Xt);At.length===2?lt(W,L,F):W.projectionMatrix.copy(L.projectionMatrix),T===null&&tt.isPerspectiveCamera&&(T={camera:tt,fov:tt.fov,zoom:tt.zoom}),St(tt,W,Xt)};function St(tt,rt,wt){wt===null?tt.matrix.copy(rt.matrixWorld):(tt.matrix.copy(wt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(rt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(rt.projectionMatrix),tt.projectionMatrixInverse.copy(rt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=js*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(tt){l=tt,u!==null&&(u.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(tt){return p[tt]};let oe=null;function ne(tt,rt){if(h=rt.getViewerPose(c||a),m=rt,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Xt=!1;wt.length!==W.cameras.length&&(W.cameras.length=0,Xt=!0);for(let it=0;it<wt.length;it++){let dt=wt[it],ft=null;if(f!==null)ft=f.getViewport(dt);else{let Mt=d.getViewSubImage(u,dt);ft=Mt.viewport,it===0&&(t.setRenderTargetTextures(y,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(y))}let mt=N[it];mt===void 0&&(mt=new ln,mt.layers.enable(it),mt.viewport=new Fe,N[it]=mt),mt.matrix.fromArray(dt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(dt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(ft.x,ft.y,ft.width,ft.height),it===0&&(W.matrix.copy(mt.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Xt===!0&&W.cameras.push(mt)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let it=d.getDepthInformation(wt[0]);it&&it.isValid&&it.texture&&g.init(it,s.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let it=0;it<wt.length;it++){let dt=wt[it].camera;if(dt){let ft=p[dt];ft||(ft=new na,p[dt]=ft);let mt=d.getCameraImage(dt);ft.sourceTexture=mt}}}}for(let wt=0;wt<S.length;wt++){let Xt=w[wt],At=S[wt];Xt!==null&&At!==void 0&&At.update(Xt,rt,c||a)}oe&&oe(tt,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),m=null}let Pt=new bf;Pt.setAnimationLoop(ne),this.setAnimationLoop=function(tt){oe=tt},this.dispose=function(){}}},w_=new _e,Rf=new Qt;Rf.set(-1,0,0,0,1,0,0,0,1);function E_(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ah(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,E,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,E):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=t.get(p),E=M.envMap,y=M.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Rf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=E*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function T_(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){let w=S.program;i.uniformBlockBinding(y,w)}function c(y,S){let w=s[y.id];w===void 0&&(g(y),w=h(y),s[y.id]=w,y.addEventListener("dispose",M));let P=S.program;i.updateUBOMapping(y,P);let _=t.render.frame;r[y.id]!==_&&(u(y),r[y.id]=_)}function h(y){let S=d();y.__bindingPointIndex=S;let w=n.createBuffer(),P=y.__size,_=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,P,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,w),w}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let S=s[y.id],w=y.uniforms,P=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let _=0,T=w.length;_<T;_++){let L=w[_];if(Array.isArray(L))for(let F=0,N=L.length;F<N;F++)f(L[F],_,F,P);else f(L,_,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,S,w,P){if(x(y,S,w,P)===!0){let _=y.__offset,T=y.value;if(Array.isArray(T)){let L=0;for(let F=0;F<T.length;F++){let N=T[F],W=p(N);m(N,y.__data,L),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(L+=W.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(T,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,y.__data)}}function m(y,S,w){typeof y=="number"||typeof y=="boolean"?S[0]=y:y.isMatrix3?(S[0]=y.elements[0],S[1]=y.elements[1],S[2]=y.elements[2],S[3]=0,S[4]=y.elements[3],S[5]=y.elements[4],S[6]=y.elements[5],S[7]=0,S[8]=y.elements[6],S[9]=y.elements[7],S[10]=y.elements[8],S[11]=0):ArrayBuffer.isView(y)?S.set(new y.constructor(y.buffer,y.byteOffset,S.length)):y.toArray(S,w)}function x(y,S,w,P){let _=y.value,T=S+"_"+w;if(P[T]===void 0)return typeof _=="number"||typeof _=="boolean"?P[T]=_:ArrayBuffer.isView(_)?P[T]=_.slice():P[T]=_.clone(),!0;{let L=P[T];if(typeof _=="number"||typeof _=="boolean"){if(L!==_)return P[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(L.equals(_)===!1)return L.copy(_),!0}}return!1}function g(y){let S=y.uniforms,w=0,P=16;for(let T=0,L=S.length;T<L;T++){let F=Array.isArray(S[T])?S[T]:[S[T]];for(let N=0,W=F.length;N<W;N++){let B=F[N],V=Array.isArray(B.value)?B.value:[B.value];for(let Z=0,$=V.length;Z<$;Z++){let ht=V[Z],Q=p(ht),st=w%P,lt=st%Q.boundary,Ct=st+lt;w+=lt,Ct!==0&&P-Ct<Q.storage&&(w+=P-Ct),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=w,w+=Q.storage}}}let _=w%P;return _>0&&(w+=P-_),y.__size=w,y.__cache={},this}function p(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",y),S}function M(y){let S=y.target;S.removeEventListener("dispose",M);let w=a.indexOf(S.__bindingPointIndex);a.splice(w,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function E(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:E}}var A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function R_(){return xi===null&&(xi=new ms(A_,16,16,es,In),xi.name="DFG_LUT",xi.minFilter=je,xi.magFilter=je,xi.wrapS=ui,xi.wrapT=ui,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Kl=class{constructor(t={}){let{canvas:e=Vd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Cn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=f,g=new Set([pl,fl,dl]),p=new Set([Cn,ii,pr,mr,cl,hl]),M=new Uint32Array(4),E=new Int32Array(4),y=new D,S=null,w=null,P=[],_=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,F=!1,N=null,W=null,B=null,V=null;this._outputColorSpace=Nn;let Z=0,$=0,ht=null,Q=-1,st=null,lt=new Fe,Ct=new Fe,St=null,oe=new Kt(0),ne=0,Pt=e.width,tt=e.height,rt=1,wt=null,Xt=null,At=new Fe(0,0,Pt,tt),Nt=new Fe(0,0,Pt,tt),ce=!1,it=new ir,dt=!1,ft=!1,mt=new _e,Mt=new D,Gt=new Fe,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function Jt(){return ht===null?rt:1}let U=i;function de(b,k){return e.getContext(b,k)}let ee,R,v,H,Y,et,vt,_t,nt,at,bt,A,O,J,z,C,ot,I,K,G,ut,pt,ct;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",xe,!1),U===null){let k="webgl2";if(U=de(k,b),U===null)throw de(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(b){throw e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",xe,!1),Yt("WebGLRenderer: "+b.message),b}function Ft(){ee=new Nx(U),ee.init(),ut=new M_(U,ee),R=new Ex(U,ee,t,ut),v=new __(U,ee),R.reversedDepthBuffer&&u&&v.buffers.depth.setReversed(!0),W=U.createFramebuffer(),B=U.createFramebuffer(),V=U.createFramebuffer(),H=new Bx(U),Y=new r_,et=new y_(U,ee,v,Y,R,ut,H),vt=new Ux(L),_t=new z0(U),pt=new Sx(U,_t),nt=new Fx(U,_t,H,pt),at=new zx(U,nt,_t,pt,H),I=new kx(U,R,et),z=new Tx(Y),bt=new s_(L,vt,ee,R,pt,z),A=new E_(L,Y),O=new o_,J=new f_(ee),ot=new bx(L,vt,v,at,m,l),C=new v_(L,at,R),ct=new T_(U,H,R,v),K=new wx(U,ee,H),G=new Ox(U,ee,H),H.programs=bt.programs,L.capabilities=R,L.extensions=ee,L.properties=Y,L.renderLists=O,L.shadowMap=C,L.state=v,L.info=H}x!==Cn&&(T=new Vx(x,e.width,e.height,o,s,r));let Lt=new Jh(L,U);this.xr=Lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=ee.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ee.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(b){b!==void 0&&(rt=b,this.setSize(Pt,tt,!1))},this.getSize=function(b){return b.set(Pt,tt)},this.setSize=function(b,k,j=!0){if(Lt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=b,tt=k,e.width=Math.floor(b*rt),e.height=Math.floor(k*rt),j===!0&&(e.style.width=b+"px",e.style.height=k+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(Pt*rt,tt*rt).floor()},this.setDrawingBufferSize=function(b,k,j){Pt=b,tt=k,rt=j,e.width=Math.floor(b*j),e.height=Math.floor(k*j),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(x===Cn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(lt)},this.getViewport=function(b){return b.copy(At)},this.setViewport=function(b,k,j,X){b.isVector4?At.set(b.x,b.y,b.z,b.w):At.set(b,k,j,X),v.viewport(lt.copy(At).multiplyScalar(rt).round())},this.getScissor=function(b){return b.copy(Nt)},this.setScissor=function(b,k,j,X){b.isVector4?Nt.set(b.x,b.y,b.z,b.w):Nt.set(b,k,j,X),v.scissor(Ct.copy(Nt).multiplyScalar(rt).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(b){v.setScissorTest(ce=b)},this.setOpaqueSort=function(b){wt=b},this.setTransparentSort=function(b){Xt=b},this.getClearColor=function(b){return b.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,j=!0){let X=0;if(b){let q=!1;if(ht!==null){let Rt=ht.texture.format;q=g.has(Rt)}if(q){let Rt=ht.texture.type,Ut=p.has(Rt),Tt=ot.getClearColor(),Ot=ot.getClearAlpha(),zt=Tt.r,se=Tt.g,he=Tt.b;Ut?(M[0]=zt,M[1]=se,M[2]=he,M[3]=Ot,U.clearBufferuiv(U.COLOR,0,M)):(E[0]=zt,E[1]=se,E[2]=he,E[3]=Ot,U.clearBufferiv(U.COLOR,0,E))}else X|=U.COLOR_BUFFER_BIT}k&&(X|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",xe,!1),ot.dispose(),O.dispose(),J.dispose(),Y.dispose(),vt.dispose(),at.dispose(),pt.dispose(),ct.dispose(),bt.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",uu),Lt.removeEventListener("sessionend",du),rs.stop()};function gt(b){b.preventDefault(),wh("WebGLRenderer: Context Lost."),F=!0}function kt(){wh("WebGLRenderer: Context Restored."),F=!1;let b=H.autoReset,k=C.enabled,j=C.autoUpdate,X=C.needsUpdate,q=C.type;Ft(),H.autoReset=b,C.enabled=k,C.autoUpdate=j,C.needsUpdate=X,C.type=q}function xe(b){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function we(b){let k=b.target;k.removeEventListener("dispose",we),Jn(k)}function Jn(b){Kn(b),Y.remove(b)}function Kn(b){let k=Y.get(b).programs;k!==void 0&&(k.forEach(function(j){bt.releaseProgram(j)}),b.isShaderMaterial&&bt.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,j,X,q,Rt){k===null&&(k=Vt);let Ut=q.isMesh&&q.matrixWorld.determinantAffine()<0,Tt=jf(b,k,j,X,q);v.setMaterial(X,Ut);let Ot=j.index,zt=1;if(X.wireframe===!0){if(Ot=nt.getWireframeAttribute(j),Ot===void 0)return;zt=2}let se=j.drawRange,he=j.attributes.position,Bt=se.start*zt,be=(se.start+se.count)*zt;Rt!==null&&(Bt=Math.max(Bt,Rt.start*zt),be=Math.min(be,(Rt.start+Rt.count)*zt)),Ot!==null?(Bt=Math.max(Bt,0),be=Math.min(be,Ot.count)):he!=null&&(Bt=Math.max(Bt,0),be=Math.min(be,he.count));let Ge=be-Bt;if(Ge<0||Ge===1/0)return;pt.setup(q,X,Tt,j,Ot);let Le,Ce=K;if(Ot!==null&&(Le=_t.get(Ot),Ce=G,Ce.setIndex(Le)),q.isMesh)X.wireframe===!0?(v.setLineWidth(X.wireframeLinewidth*Jt()),Ce.setMode(U.LINES)):Ce.setMode(U.TRIANGLES);else if(q.isLine){let un=X.linewidth;un===void 0&&(un=1),v.setLineWidth(un*Jt()),q.isLineSegments?Ce.setMode(U.LINES):q.isLineLoop?Ce.setMode(U.LINE_LOOP):Ce.setMode(U.LINE_STRIP)}else q.isPoints?Ce.setMode(U.POINTS):q.isSprite&&Ce.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))Ce.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let un=q._multiDrawStarts,Dt=q._multiDrawCounts,xn=q._multiDrawCount,ve=Ot?_t.get(Ot).bytesPerElement:1,Vn=Y.get(X).currentProgram.getUniforms();for(let oi=0;oi<xn;oi++)Vn.setValue(U,"_gl_DrawID",oi),Ce.render(un[oi]/ve,Dt[oi])}else if(q.isInstancedMesh)Ce.renderInstances(Bt,Ge,q.count);else if(j.isInstancedBufferGeometry){let un=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Dt=Math.min(j.instanceCount,un);Ce.renderInstances(Bt,Ge,Dt)}else Ce.render(Bt,Ge)};function yi(b,k,j,X){N!==null&&b.isNodeMaterial&&N.setObject(X,b),dt===!0&&z.setState(b,j,!1),b.transparent===!0&&b.side===Rn&&b.forceSinglePass===!1?(b.side=cn,b.needsUpdate=!0,Va(b,k,X),b.side=ji,b.needsUpdate=!0,Va(b,k,X),b.side=Rn):Va(b,k,X)}this.compile=function(b,k,j=null){j===null&&(j=b),N!==null&&N.renderStart(b,k,j),w=J.get(j),w.init(k),_.push(w),j.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),b!==j&&b.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),ft=this.localClippingEnabled,dt=z.init(this.clippingPlanes,ft),dt===!0&&z.setGlobalState(this.clippingPlanes,k),N!==null&&C.render(w.state.shadowsArray,j,k);let X=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Rt=q.material;if(Rt)if(Array.isArray(Rt))for(let Ut=0;Ut<Rt.length;Ut++){let Tt=Rt[Ut];yi(Tt,j,k,q),X.add(Tt)}else yi(Rt,j,k,q),X.add(Rt)}),w=_.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(b,k,j=null){let X=this.compile(b,k,j);return new Promise(q=>{function Rt(){if(X.forEach(function(Ut){let Ot=Y.get(Ut).currentProgram;(Ot===void 0||Ot.isReady())&&X.delete(Ut)}),X.size===0){q(b);return}setTimeout(Rt,10)}ee.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Mi=null;function Cs(b){Mi&&Mi(b)}function uu(){rs.stop()}function du(){rs.start()}let rs=new bf;rs.setAnimationLoop(Cs),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(b){Mi=b,Lt.setAnimationLoop(b),b===null?rs.stop():rs.start()},Lt.addEventListener("sessionstart",uu),Lt.addEventListener("sessionend",du),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;N!==null&&N.renderStart(b,k);let j=Lt.enabled===!0&&Lt.isPresenting===!0,X=T!==null&&(ht===null||j)&&T.begin(L,ht);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(k),k=Lt.getCamera()),b.isScene===!0&&b.onBeforeRender(L,b,k,ht),w=J.get(b,_.length),w.init(k),w.state.textureUnits=et.getTextureUnits(),_.push(w),mt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),it.setFromProjectionMatrix(mt,ei,k.reversedDepth),ft=this.localClippingEnabled,dt=z.init(this.clippingPlanes,ft),S=O.get(b,P.length),S.init(),P.push(S),Lt.enabled===!0&&Lt.isPresenting===!0){let Ut=L.xr.getDepthSensingMesh();Ut!==null&&lc(Ut,k,-1/0,L.sortObjects)}lc(b,k,0,L.sortObjects),S.finish(),N!==null&&N.updateLights(w.state.lightsArray),L.sortObjects===!0&&S.sort(wt,Xt),Ht=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,Ht&&ot.addToRenderList(S,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),dt===!0&&z.beginShadows();let q=w.state.shadowsArray;if(C.render(q,b,k),dt===!0&&z.endShadows(),(X&&T.hasRenderPass())===!1){let Ut=S.opaque,Tt=S.transmissive;if(w.setupLights(),k.isArrayCamera){let Ot=k.cameras;if(Tt.length>0)for(let zt=0,se=Ot.length;zt<se;zt++){let he=Ot[zt];pu(Ut,Tt,b,he)}Ht&&ot.render(b);for(let zt=0,se=Ot.length;zt<se;zt++){let he=Ot[zt];fu(S,b,he,he.viewport)}}else Tt.length>0&&pu(Ut,Tt,b,k),Ht&&ot.render(b),fu(S,b,k)}ht!==null&&$===0&&(et.updateMultisampleRenderTarget(ht),et.updateRenderTargetMipmap(ht)),X&&T.end(L),b.isScene===!0&&b.onAfterRender(L,b,k),pt.resetDefaultState(),Q=-1,st=null,_.pop(),_.length>0?(w=_[_.length-1],et.setTextureUnits(w.state.textureUnits),dt===!0&&z.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,P.pop(),P.length>0?S=P[P.length-1]:S=null,N!==null&&N.renderEnd()};function lc(b,k,j,X){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLightProbeGrid)w.pushLightProbeGrid(b);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||b.intersectsFrustum(it)){X&&Gt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(mt);let Ut=at.update(b),Tt=b.material;Tt.visible&&S.push(b,Ut,Tt,j,Gt.z,null,k)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||b.intersectsFrustum(it))){let Ut=at.update(b),Tt=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Gt.copy(b.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Gt.copy(Ut.boundingSphere.center)),Gt.applyMatrix4(b.matrixWorld).applyMatrix4(mt)),Array.isArray(Tt)){let Ot=Ut.groups;for(let zt=0,se=Ot.length;zt<se;zt++){let he=Ot[zt],Bt=Tt[he.materialIndex];Bt&&Bt.visible&&S.push(b,Ut,Bt,j,Gt.z,he,k)}}else Tt.visible&&S.push(b,Ut,Tt,j,Gt.z,null,k)}}let Rt=b.children;for(let Ut=0,Tt=Rt.length;Ut<Tt;Ut++)lc(Rt[Ut],k,j,X)}function fu(b,k,j,X){let{opaque:q,transmissive:Rt,transparent:Ut}=b;w.setupLightsView(j),dt===!0&&z.setGlobalState(L.clippingPlanes,j),X&&v.viewport(lt.copy(X)),q.length>0&&Ha(q,k,j),Rt.length>0&&Ha(Rt,k,j),Ut.length>0&&Ha(Ut,k,j),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function pu(b,k,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let Bt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new qe(1,1,{generateMipmaps:!0,type:Bt?In:Cn,minFilter:Xn,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Rt=w.state.transmissionRenderTarget[X.id],Ut=X.viewport||lt;Rt.setSize(Ut.z*L.transmissionResolutionScale,Ut.w*L.transmissionResolutionScale);let Tt=L.getRenderTarget(),Ot=L.getActiveCubeFace(),zt=L.getActiveMipmapLevel();L.setRenderTarget(Rt),L.getClearColor(oe),ne=L.getClearAlpha(),ne<1&&L.setClearColor(16777215,.5),L.clear(),Ht&&ot.render(j);let se=L.toneMapping;L.toneMapping=ni;let he=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),dt===!0&&z.setGlobalState(L.clippingPlanes,X),Ha(b,j,X),et.updateMultisampleRenderTarget(Rt),et.updateRenderTargetMipmap(Rt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let be=0,Ge=k.length;be<Ge;be++){let Le=k[be],{object:Ce,geometry:un,material:Dt,group:xn}=Le;if(Dt.side===Rn&&Ce.layers.test(X.layers)){let ve=Dt.side;Dt.side=cn,Dt.needsUpdate=!0,mu(Ce,j,X,un,Dt,xn),Dt.side=ve,Dt.needsUpdate=!0,Bt=!0}}Bt===!0&&(et.updateMultisampleRenderTarget(Rt),et.updateRenderTargetMipmap(Rt))}L.setRenderTarget(Tt,Ot,zt),L.setClearColor(oe,ne),he!==void 0&&(X.viewport=he),L.toneMapping=se}function Ha(b,k,j){let X=k.isScene===!0?k.overrideMaterial:null;for(let q=0,Rt=b.length;q<Rt;q++){let Ut=b[q],{object:Tt,geometry:Ot,group:zt}=Ut,se=Ut.material;se.allowOverride===!0&&X!==null&&(se=X),Tt.layers.test(j.layers)&&mu(Tt,k,j,Ot,se,zt)}}function mu(b,k,j,X,q,Rt){N!==null&&q.isNodeMaterial&&N.setObject(b,q),b.onBeforeRender(L,k,j,X,q,Rt),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(L,k,j,X,b,Rt),q.transparent===!0&&q.side===Rn&&q.forceSinglePass===!1?(q.side=cn,q.needsUpdate=!0,L.renderBufferDirect(j,k,X,q,b,Rt),q.side=ji,q.needsUpdate=!0,L.renderBufferDirect(j,k,X,q,b,Rt),q.side=Rn):L.renderBufferDirect(j,k,X,q,b,Rt),b.onAfterRender(L,k,j,X,q,Rt)}function Va(b,k,j){k.isScene!==!0&&(k=Vt);let X=Y.get(b),q=w.state.lights,Rt=w.state.shadowsArray,Ut=q.state.version,Tt=bt.getParameters(b,q.state,Rt,k,j,w.state.lightProbeGridArray),Ot=bt.getProgramCacheKey(Tt),zt=X.programs;X.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let se=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;X.envMap=vt.get(b.envMap||X.environment,se),X.envMapRotation=X.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,zt===void 0&&(b.addEventListener("dispose",we),zt=new Map,X.programs=zt);let he=zt.get(Ot);if(he!==void 0){if(X.currentProgram===he&&X.lightsStateVersion===Ut)return xu(b,Tt),he}else Tt.uniforms=bt.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,j,Tt),b.onBeforeCompile(Tt,L),he=bt.acquireProgram(Tt,Ot),zt.set(Ot,he),X.uniforms=Tt.uniforms;let Bt=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Bt.clippingPlanes=z.uniform),xu(b,Tt),X.needsLights=tp(b),X.lightsStateVersion=Ut,X.needsLights&&(Bt.ambientLightColor.value=q.state.ambient,Bt.lightProbe.value=q.state.probe,Bt.sunLights.value=q.state.sun,Bt.sunLightShadows.value=q.state.sunShadow,Bt.directionalLights.value=q.state.directional,Bt.directionalLightShadows.value=q.state.directionalShadow,Bt.spotLights.value=q.state.spot,Bt.spotLightShadows.value=q.state.spotShadow,Bt.rectAreaLights.value=q.state.rectArea,Bt.ltc_1.value=q.state.rectAreaLTC1,Bt.ltc_2.value=q.state.rectAreaLTC2,Bt.pointLights.value=q.state.point,Bt.pointLightShadows.value=q.state.pointShadow,Bt.hemisphereLights.value=q.state.hemi,Bt.sunShadowMatrix.value=q.state.sunShadowMatrix,Bt.sunShadowCascade.value=q.state.sunShadowCascade,Bt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Bt.spotLightMatrix.value=q.state.spotLightMatrix,Bt.spotLightMap.value=q.state.spotLightMap,Bt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.lightProbeGrid=w.state.lightProbeGridArray.length>0,X.currentProgram=he,X.uniformsList=null,he}function gu(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=_r.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function xu(b,k){let j=Y.get(b);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function Kf(b,k){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;y.setFromMatrixPosition(k.matrixWorld);for(let j=0,X=b.length;j<X;j++){let q=b[j];if(q.texture!==null&&q.boundingBox.containsPoint(y))return q}return null}function jf(b,k,j,X,q){k.isScene!==!0&&(k=Vt),et.resetTextureUnits();let Rt=k.fog,Ut=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,Tt=ht===null?L.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:fe.workingColorSpace,Ot=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,zt=vt.get(X.envMap||Ut,Ot),se=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,he=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Bt=!!j.morphAttributes.position,be=!!j.morphAttributes.normal,Ge=!!j.morphAttributes.color,Le=ni;X.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Le=L.toneMapping);let Ce=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,un=Ce!==void 0?Ce.length:0,Dt=Y.get(X),xn=w.state.lights;if(dt===!0&&(ft===!0||b!==st)){let Ie=b===st&&X.id===Q;z.setState(X,b,Ie)}let ve=!1;X.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==xn.state.version||Dt.outputColorSpace!==Tt||q.isBatchedMesh&&Dt.batching===!1||!q.isBatchedMesh&&Dt.batching===!0||q.isBatchedMesh&&Dt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Dt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Dt.instancing===!1||!q.isInstancedMesh&&Dt.instancing===!0||q.isSkinnedMesh&&Dt.skinning===!1||!q.isSkinnedMesh&&Dt.skinning===!0||q.isInstancedMesh&&Dt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Dt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Dt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Dt.instancingMorph===!1&&q.morphTexture!==null||Dt.envMap!==zt||X.fog===!0&&Dt.fog!==Rt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==z.numPlanes||Dt.numIntersection!==z.numIntersection)||Dt.vertexAlphas!==se||Dt.vertexTangents!==he||Dt.morphTargets!==Bt||Dt.morphNormals!==be||Dt.morphColors!==Ge||Dt.toneMapping!==Le||Dt.morphTargetsCount!==un||!!Dt.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(ve=!0):(ve=!0,Dt.__version=X.version);let Vn=Dt.currentProgram;ve===!0&&(Vn=Va(X,k,q),N&&X.isNodeMaterial&&N.onUpdateProgram(X,Vn,Dt));let oi=!1,Ni=!1,Is=!1,Te=Vn.getUniforms(),He=Dt.uniforms;if(v.useProgram(Vn.program)&&(oi=!0,Ni=!0,Is=!0),X.id!==Q&&(Q=X.id,Ni=!0),Dt.needsLights){let Ie=Kf(w.state.lightProbeGridArray,q);Dt.lightProbeGrid!==Ie&&(Dt.lightProbeGrid=Ie,Ni=!0)}if(oi||st!==b){v.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Te.setValue(U,"projectionMatrix",b.projectionMatrix),Te.setValue(U,"viewMatrix",b.matrixWorldInverse);let Oi=Te.map.cameraPosition;Oi!==void 0&&Oi.setValue(U,Mt.setFromMatrixPosition(b.matrixWorld)),R.logarithmicDepthBuffer&&Te.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Te.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),st!==b&&(st=b,Ni=!0,Is=!0)}if(Dt.needsLights&&(xn.state.sunShadowMap.length>0&&Te.setValue(U,"sunShadowMap",xn.state.sunShadowMap,et),xn.state.directionalShadowMap.length>0&&Te.setValue(U,"directionalShadowMap",xn.state.directionalShadowMap,et),xn.state.spotShadowMap.length>0&&Te.setValue(U,"spotShadowMap",xn.state.spotShadowMap,et),xn.state.pointShadowMap.length>0&&Te.setValue(U,"pointShadowMap",xn.state.pointShadowMap,et)),q.isSkinnedMesh){Te.setOptional(U,q,"bindMatrix"),Te.setOptional(U,q,"bindMatrixInverse");let Ie=q.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),Te.setValue(U,"boneTexture",Ie.boneTexture,et))}q.isBatchedMesh&&(Te.setOptional(U,q,"batchingTexture"),Te.setValue(U,"batchingTexture",q._matricesTexture,et),Te.setOptional(U,q,"batchingIdTexture"),Te.setValue(U,"batchingIdTexture",q._indirectTexture,et),Te.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&Te.setValue(U,"batchingColorTexture",q._colorsTexture,et));let Fi=j.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&I.update(q,j,Vn),(Ni||Dt.receiveShadow!==q.receiveShadow)&&(Dt.receiveShadow=q.receiveShadow,Te.setValue(U,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(He.envMapIntensity.value=k.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=R_()),Ni){if(Te.setValue(U,"toneMappingExposure",L.toneMappingExposure),Dt.needsLights&&Qf(He,Is),Rt&&X.fog===!0&&A.refreshFogUniforms(He,Rt),A.refreshMaterialUniforms(He,X,rt,tt,w.state.transmissionRenderTarget[b.id]),Dt.needsLights&&Dt.lightProbeGrid){let Ie=Dt.lightProbeGrid;He.probesSH.value=Ie.texture,He.probesMin.value.copy(Ie.boundingBox.min),He.probesMax.value.copy(Ie.boundingBox.max),He.probesResolution.value.copy(Ie.resolution)}_r.upload(U,gu(Dt),He,et)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(_r.upload(U,gu(Dt),He,et),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Te.setValue(U,"center",q.center),Te.setValue(U,"modelViewMatrix",q.modelViewMatrix),Te.setValue(U,"normalMatrix",q.normalMatrix),Te.setValue(U,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Ie=X.uniformsGroups;for(let Oi=0,Ps=Ie.length;Oi<Ps;Oi++){let _u=Ie[Oi];ct.update(_u,Vn),ct.bind(_u,Vn)}}return Vn}function Qf(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function tp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(b,k,j){let X=Y.get(b);X.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Y.get(b.texture).__webglTexture=k,Y.get(b.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let j=Y.get(b);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,j=0){ht=b,Z=k,$=j;let X=null,q=!1,Rt=!1;if(b){let Tt=Y.get(b);if(Tt.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(U.FRAMEBUFFER,Tt.__webglFramebuffer),lt.copy(b.viewport),Ct.copy(b.scissor),St=b.scissorTest,v.viewport(lt),v.scissor(Ct),v.setScissorTest(St),Q=-1;return}else if(Tt.__webglFramebuffer===void 0)et.setupRenderTarget(b);else if(Tt.__hasExternalTextures)et.rebindTextures(b,Y.get(b.texture).__webglTexture,Y.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let se=b.depthTexture;if(Tt.__boundDepthTexture!==se){if(se!==null&&Y.has(se)&&(b.width!==se.image.width||b.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(b)}}let Ot=b.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Rt=!0);let zt=Y.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(zt[k])?X=zt[k][j]:X=zt[k],q=!0):b.samples>0&&et.useMultisampledRTT(b)===!1?X=Y.get(b).__webglMultisampledFramebuffer:Array.isArray(zt)?X=zt[j]:X=zt,lt.copy(b.viewport),Ct.copy(b.scissor),St=b.scissorTest}else lt.copy(At).multiplyScalar(rt).floor(),Ct.copy(Nt).multiplyScalar(rt).floor(),St=ce;if(j!==0&&(X=W),v.bindFramebuffer(U.FRAMEBUFFER,X)&&v.drawBuffers(b,X),v.viewport(lt),v.scissor(Ct),v.setScissorTest(St),q){let Tt=Y.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Tt.__webglTexture,j)}else if(Rt){let Tt=k;for(let Ot=0;Ot<b.textures.length;Ot++){let zt=Y.get(b.textures[Ot]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ot,zt.__webglTexture,j,Tt)}}else if(b!==null&&j!==0){let Tt=Y.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Tt.__webglTexture,j)}Q=-1};function vu(b){let k=Y.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=R.textureFormatReadable(b.format),k.__typeReadable=R.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,j,X,q,Rt,Ut,Tt=0){if(!(b&&b.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Y.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ot=Ot[Ut]),Ot){v.bindFramebuffer(U.FRAMEBUFFER,Ot);try{let zt=b.textures[Tt],se=zt.format,he=zt.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt);let Bt=vu(zt);if(Bt.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-X&&j>=0&&j<=b.height-q&&U.readPixels(k,j,X,q,ut.convert(se),ut.convert(he),Rt)}finally{let zt=ht!==null?Y.get(ht).__webglFramebuffer:null;v.bindFramebuffer(U.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(b,k,j,X,q,Rt,Ut,Tt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Y.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ot=Ot[Ut]),Ot)if(k>=0&&k<=b.width-X&&j>=0&&j<=b.height-q){v.bindFramebuffer(U.FRAMEBUFFER,Ot);let zt=b.textures[Tt],se=zt.format,he=zt.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt);let Bt=vu(zt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,be),U.bufferData(U.PIXEL_PACK_BUFFER,Rt.byteLength,U.STREAM_READ),U.readPixels(k,j,X,q,ut.convert(se),ut.convert(he),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Ge=ht!==null?Y.get(ht).__webglFramebuffer:null;v.bindFramebuffer(U.FRAMEBUFFER,Ge);let Le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Wd(U,Le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,be),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Rt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(be),U.deleteSync(Le),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,j=0){let X=Math.pow(2,-j),q=Math.floor(b.image.width*X),Rt=Math.floor(b.image.height*X),Ut=k!==null?k.x:0,Tt=k!==null?k.y:0;et.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,Ut,Tt,q,Rt),v.unbindTexture()},this.copyTextureToTexture=function(b,k,j=null,X=null,q=0,Rt=0){let Ut,Tt,Ot,zt,se,he,Bt,be,Ge,Le=b.isCompressedTexture?b.mipmaps[Rt]:b.image;if(j!==null)Ut=j.max.x-j.min.x,Tt=j.max.y-j.min.y,Ot=j.isBox3?j.max.z-j.min.z:1,zt=j.min.x,se=j.min.y,he=j.isBox3?j.min.z:0;else{let He=Math.pow(2,-q);Ut=Math.floor(Le.width*He),Tt=Math.floor(Le.height*He),b.isDataArrayTexture?Ot=Le.depth:b.isData3DTexture?Ot=Math.floor(Le.depth*He):Ot=1,zt=0,se=0,he=0}X!==null?(Bt=X.x,be=X.y,Ge=X.z):(Bt=0,be=0,Ge=0);let Ce=ut.convert(k.format),un=ut.convert(k.type),Dt;k.isData3DTexture?(et.setTexture3D(k,0),Dt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(et.setTexture2DArray(k,0),Dt=U.TEXTURE_2D_ARRAY):(et.setTexture2D(k,0),Dt=U.TEXTURE_2D),v.activeTexture(U.TEXTURE0),v.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),v.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),v.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let xn=v.getParameter(U.UNPACK_ROW_LENGTH),ve=v.getParameter(U.UNPACK_IMAGE_HEIGHT),Vn=v.getParameter(U.UNPACK_SKIP_PIXELS),oi=v.getParameter(U.UNPACK_SKIP_ROWS),Ni=v.getParameter(U.UNPACK_SKIP_IMAGES);v.pixelStorei(U.UNPACK_ROW_LENGTH,Le.width),v.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Le.height),v.pixelStorei(U.UNPACK_SKIP_PIXELS,zt),v.pixelStorei(U.UNPACK_SKIP_ROWS,se),v.pixelStorei(U.UNPACK_SKIP_IMAGES,he);let Is=b.isDataArrayTexture||b.isData3DTexture,Te=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let He=Y.get(b),Fi=Y.get(k),Ie=Y.get(He.__renderTarget),Oi=Y.get(Fi.__renderTarget);v.bindFramebuffer(U.READ_FRAMEBUFFER,Ie.__webglFramebuffer),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let Ps=0;Ps<Ot;Ps++)Is&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Y.get(b).__webglTexture,q,he+Ps),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Y.get(k).__webglTexture,Rt,Ge+Ps)),U.blitFramebuffer(zt,se,Ut,Tt,Bt,be,Ut,Tt,U.DEPTH_BUFFER_BIT,U.NEAREST);v.bindFramebuffer(U.READ_FRAMEBUFFER,null),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||Y.has(b)){let He=Y.get(b),Fi=Y.get(k);v.bindFramebuffer(U.READ_FRAMEBUFFER,B),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Ie=0;Ie<Ot;Ie++)Is?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.__webglTexture,q,he+Ie):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,He.__webglTexture,q),Te?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fi.__webglTexture,Rt,Ge+Ie):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Fi.__webglTexture,Rt),q!==0?U.blitFramebuffer(zt,se,Ut,Tt,Bt,be,Ut,Tt,U.COLOR_BUFFER_BIT,U.NEAREST):Te?U.copyTexSubImage3D(Dt,Rt,Bt,be,Ge+Ie,zt,se,Ut,Tt):U.copyTexSubImage2D(Dt,Rt,Bt,be,zt,se,Ut,Tt);v.bindFramebuffer(U.READ_FRAMEBUFFER,null),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Te?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Dt,Rt,Bt,be,Ge,Ut,Tt,Ot,Ce,un,Le.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Dt,Rt,Bt,be,Ge,Ut,Tt,Ot,Ce,Le.data):U.texSubImage3D(Dt,Rt,Bt,be,Ge,Ut,Tt,Ot,Ce,un,Le):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Rt,Bt,be,Ut,Tt,Ce,un,Le.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Rt,Bt,be,Le.width,Le.height,Ce,Le.data):U.texSubImage2D(U.TEXTURE_2D,Rt,Bt,be,Ut,Tt,Ce,un,Le);v.pixelStorei(U.UNPACK_ROW_LENGTH,xn),v.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ve),v.pixelStorei(U.UNPACK_SKIP_PIXELS,Vn),v.pixelStorei(U.UNPACK_SKIP_ROWS,oi),v.pixelStorei(U.UNPACK_SKIP_IMAGES,Ni),Rt===0&&k.generateMipmaps&&U.generateMipmap(Dt),v.unbindTexture()},this.initRenderTarget=function(b){Y.get(b).__webglFramebuffer===void 0&&et.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?et.setTextureCube(b,0):b.isData3DTexture?et.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?et.setTexture2DArray(b,0):et.setTexture2D(b,0),v.unbindTexture()},this.resetState=function(){Z=0,$=0,ht=null,v.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var Ts=`
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
float noise3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); vec2 e = vec2(0., 1.);
  return mix(mix(mix(hash3(i), hash3(i + e.yxx), f.x), mix(hash3(i + e.xyx), hash3(i + e.yyx), f.x), f.y), mix(mix(hash3(i + e.xxy), hash3(i + e.yxy), f.x), mix(hash3(i + e.xyy), hash3(i + e.yyy), f.x), f.y), f.z); }
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + 17.; a *= .5; } return s; }
float fbm3(vec3 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * noise3(p); p = p * 2.03 + 17.; a *= .5; } return s; }
`,Cf=`
float tnoise(vec2 p, float per) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); vec2 a = mod(i, per), b = mod(i + 1., per); return mix(mix(hash(a), hash(vec2(b.x, a.y)), f.x), mix(hash(vec2(a.x, b.y)), hash(b), f.x), f.y); }
float tfbm(vec2 p, float per) { float s = 0., a = .5; for (int i = 0; i < 6; i++) { s += a * tnoise(p, per); p *= 2.; per *= 2.; a *= .5; } return s; }
`;var $t={GLOW:0,BOLT:1,ORB:2,FLAME:3,BEAM:4,WARN:5,RING:6,FIRE:7,BUBBLE:8,ZAP:9,BEACON:10,MARK:11},br=class{constructor(t,e,{order:i=5,depth:s=!0,time:r}){let a=new vs,o=new kn(1,1);a.index=o.index,a.setAttribute("position",o.attributes.position),this.cap=t,this.n=0,this.a=["at","shape","hue"].map(c=>{let h=new On(new Float32Array(t*4),4);return h.setUsage(gr),a.setAttribute(c,h),h}),this.g=a;let l=new Pe({transparent:!0,depthWrite:!1,depthTest:s,blending:dr,blendSrc:fr,blendDst:Ms,uniforms:{time:r},side:Rn,vertexShader:`attribute vec4 at, shape, hue; varying vec2 vP; varying vec4 vHue; varying vec3 vK;
        void main() { vP = position.xy * 2.; vHue = hue; vK = vec3(shape.z, shape.w, shape.y / max(shape.x, .001)); float c = cos(at.w), s = sin(at.w); vec2 p = position.xy * shape.xy; p = vec2(p.x * c + p.y * s, -p.x * s + p.y * c); vec4 v;
          if (shape.z == 0. || shape.z == 2. || shape.z == 7. || shape.z == 8.) { v = viewMatrix * vec4(at.xyz, 1.); v.xy += p; } else v = viewMatrix * vec4(at.x + p.x, at.y, at.z - p.y, 1.); gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec2 vP; varying vec4 vHue; varying vec3 vK; uniform float time; ${Ts}
        void main() { float d = length(vP), k = vHue.a, seed = vK.y; vec3 c = vHue.rgb; vec4 o = vec4(0.); int kind = int(vK.x + .5);
          if (kind == 0) { float g = max(0., 1. - d); o.rgb = c * g * g * k; }
          else if (kind == 1) { vec2 q = vec2(vP.x, vP.y * vK.z); q.y = max(abs(q.y) - (vK.z - 1.), 0.); float e = length(q), tail = .35 + .65 * smoothstep(-1., .6, vP.y); o.rgb = (c * pow(max(0., 1. - e), 1.6) * 1.8 + vec3(1.) * smoothstep(.42, .1, e) * 1.7) * tail * k; }
          else if (kind == 2) { float body = smoothstep(.72, .62, d), rim = smoothstep(1., .74, d); vec3 hot = mix(c * 2.2, vec3(2.6, 2.4, 2.3), smoothstep(.5, .22, d)); o = vec4(mix(vec3(.05, 0., .02), hot, body), rim * .85); o.rgb *= rim; o.a = max(o.a, body); }
          else if (kind == 3) { float y = (1. - vP.y) * .5, n = vnoise(vec2(vP.x * 3. + seed, y * 5. - time * 14.)); float w = mix(.95, .12, pow(1. - y, 1.) ) ; y = 1. - y; float e = abs(vP.x) / mix(.75, .1, y); float f = smoothstep(1., .1, e) * (1. - y) * (.55 + n * .7); o.rgb = (c * f * 2.4 + vec3(1.) * pow(f, 3.) * 2.) * k; }
          else if (kind == 4) { float e = abs(vP.x), n = vnoise(vec2(vP.y * vK.z * 1.5 - time * 22., seed)); float w = .5 + n * .14; o.rgb = c * exp(-e * 2.4) * 1.5 * smoothstep(1., .7, e) + mix(c, vec3(1.), .6) * smoothstep(w * .6, w * .1, e) * 1.3; o.rgb *= k; o.a = smoothstep(.9, .2, e) * .4 * k; }
          else if (kind == 5) { float e = abs(vP.x), dash = smoothstep(.3, .4, fract(vP.y * vK.z * .12 + time * 2.5)); o.rgb = c * (smoothstep(.16, .04, e) * (.5 + dash) * 1.6 + smoothstep(1., .85, e) * .16) * k; }
          else if (kind == 6) { float r = 1. - pow(1. - k, 3.); float e = abs(d - r * .92); o.rgb = c * (smoothstep(.10 * (1. - k) + .02, 0., e) * 2.6 + smoothstep(r, r * .3, d) * step(d, r) * .10) * pow(1. - k, 1.4); }
          else if (kind == 7) { vec2 q = vP * 1.6; float n = fbm(q * 1.5 + seed * 13. + vec2(0., k * 1.3)), m = fbm(q * 3.2 - seed * 7. - k); float edge = 1. - d * (1.02 - k * .12) + (n - .5) * 1.1 - k * .75; float body = smoothstep(0., .24, edge), heat = clamp(edge * 1.9 + (m - .5) * 1.2 - k * 1.25 + .35, 0., 1.6);
            vec3 fire = mix(vec3(.05, .045, .05), c * 1.3, smoothstep(.05, .5, heat)); fire = mix(fire, vec3(3.2, 2.5, 1.5), smoothstep(.65, 1.35, heat)); float a = body * smoothstep(1., .55, k); o = vec4(fire * a, a * mix(.75, .35, smoothstep(.2, .9, heat))); }
          else if (kind == 8) { vec2 h = vP * 6.; h.y *= 1.1547; h.x += h.y * .5; vec2 f = abs(fract(h) - .5); float cell = smoothstep(.40, .5, max(f.x, f.y)); float r = pow(d, 5.) * step(d, 1.) * smoothstep(1., .94, d); o.rgb = c * (r * 1.7 + cell * smoothstep(.3, 1., d) * step(d, .97) * .35 + step(d, 1.) * .04) * k; }
          else if (kind == 9) { float y = vP.y * .5 + .5, amp = sin(y * 3.1416), t = floor(time * 28.); float x = (vnoise(vec2(y * vK.z * 1.1 + seed * 9., t)) - .5) * 1.5 * amp, x2 = (vnoise(vec2(y * vK.z * 2.4 + seed * 5., t + 7.)) - .5) * 1.7 * amp; float e = abs(vP.x - x), e2 = abs(vP.x - x2); o.rgb = (c * (exp(-e * 7.) * 1.5 + exp(-e2 * 14.) * .8) + vec3(1.) * smoothstep(.12, .02, e) * 2.4) * k; }
          else if (kind == 10) { float a = atan(vP.y, vP.x), dash = smoothstep(.15, .3, sin(a * 3. + time * 4.)); o.rgb = c * (smoothstep(.06, .02, abs(d - .86)) * dash * 2. + smoothstep(.9, .1, d) * .22 + smoothstep(.04, .0, abs(d - .64 - .05 * sin(time * 5.))) * .6) * k; }
          else { float e = smoothstep(1., .75, d); o = vec4(mix(vec3(.02, .05, .1), mix(c * 1.6, vec3(2.4), smoothstep(.55, .3, d)), smoothstep(.8, .7, d)) * e, e) * k; }
          if (o.r + o.g + o.b + o.a < .004) discard; gl_FragColor = o; }`});this.mesh=new Ne(a,l),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i,e.add(this.mesh)}add(t,e,i,s,r,a,o,l,c=1,h=0){let d=this.n;if(d>=this.cap)return;this.n++;let[u,f,m]=this.a,x=d*4;u.array[x]=e,u.array[x+1]=i,u.array[x+2]=s,u.array[x+3]=o,f.array[x]=r,f.array[x+1]=a,f.array[x+2]=t,f.array[x+3]=h,m.array[x]=l[0],m.array[x+1]=l[1],m.array[x+2]=l[2],m.array[x+3]=c}flush(){if(this.g.instanceCount=this.n,this.mesh.visible=this.n>0,this.n)for(let t of this.a)t.clearUpdateRanges(),t.addUpdateRange(0,this.n*4),t.needsUpdate=!0;this.n=0}},tc=class{constructor(t,e,i,s){this.count=t,this.time=i,this.next=0,this.lo=1e9,this.hi=-1;let r=new Ue,a=l=>{let c=new Xe(new Float32Array(t*l),l);return c.setUsage(gr),c};this.p=a(3),this.v=a(3),this.c=a(3),this.i=a(3),this.i.array.fill(-99),r.setAttribute("position",this.p),r.setAttribute("vel",this.v),r.setAttribute("tint",this.c),r.setAttribute("info",this.i);let o=new ta(r,new Pe({transparent:!0,depthWrite:!1,blending:Li,uniforms:{time:i,scale:s},vertexShader:"attribute vec3 vel, tint, info; uniform float time, scale; varying vec3 vT; varying float vL; void main() { float t = time - info.x, k = t / info.y; vL = 1. - k; vT = tint; vec3 p = position + vel * (1. - exp(-t * 2.4)) / 2.4; vec4 m = viewMatrix * vec4(p, 1.); gl_Position = k < 0. || k > 1. ? vec4(2., 2., 2., 1.) : projectionMatrix * m; gl_PointSize = max(1.5, info.z * (.3 + .7 * vL) * scale / -m.z); }",fragmentShader:"varying vec3 vT; varying float vL; void main() { float d = length(gl_PointCoord - .5) * 2.; if (d > 1.) discard; gl_FragColor = vec4((vT * pow(1. - d, 2.) * 1.6 + vec3(1.) * smoothstep(.4, .1, d) * vL) * min(1., vL * 1.7), 1.); }"}));o.frustumCulled=!1,o.renderOrder=7,e.add(o)}add(t,e,i,s,r,a,o,l,c){let h=this.next;this.next=(h+1)%this.count,this.p.array.set([t,e,i],h*3),this.v.array.set([s,r,a],h*3),this.c.array.set(o,h*3),this.i.array.set([this.time.value,l,c],h*3),this.lo=Math.min(this.lo,h),this.hi=Math.max(this.hi,h)}burst(t,e,i,s,r,a=.12,o=.6,l=.2){for(let c=0;c<s;c++){let h=Math.random()*6.283,d=r*(.25+Math.random()**2*1.2),u=(Math.random()-.35)*r*.7;this.add(t,l,e,Math.cos(h)*d,u,Math.sin(h)*d,i,o*(.5+Math.random()),a*(.5+Math.random()))}}flush(){if(!(this.hi<0)){for(let t of[this.p,this.v,this.c,this.i])t.clearUpdateRanges(),t.addUpdateRange(this.lo*3,(this.hi-this.lo+1)*3),t.needsUpdate=!0;this.lo=1e9,this.hi=-1}}},Kh=new Ne(new kn(2,2)),C_=new Ki(-1,1,1,-1,0,1);Kh.frustumCulled=!1;var jh="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";function ns(n,t,e){Kh.material=t,n.setRenderTarget(e),n.render(Kh,C_)}function If(n){let e={type:In,depthBuffer:!1},i=()=>({value:new xt}),s=(u,f,m={})=>new Pe({vertexShader:jh,fragmentShader:u,uniforms:f,depthTest:!1,depthWrite:!1,...m}),r=s(`varying vec2 vUv; uniform sampler2D map; uniform vec2 px; uniform float first; vec3 s(vec2 o) { return min(texture2D(map, vUv + o * px).rgb, vec3(16.)); }
    void main() { vec3 c = (s(vec2(0.)) * 4. + s(vec2(1., 1.)) + s(vec2(-1., 1.)) + s(vec2(1., -1.)) + s(vec2(-1., -1.))) / 8.; if (first > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.85, 2.4, l); } gl_FragColor = vec4(c, 1.); }`,{map:{value:null},px:i(),first:{value:0}}),a=s(`varying vec2 vUv; uniform sampler2D map; uniform vec2 px; void main() { vec3 c = texture2D(map, vUv + px * vec2(-2., 0.)).rgb + texture2D(map, vUv + px * vec2(2., 0.)).rgb + texture2D(map, vUv + px * vec2(0., 2.)).rgb + texture2D(map, vUv + px * vec2(0., -2.)).rgb;
    c += 2. * (texture2D(map, vUv + px).rgb + texture2D(map, vUv - px).rgb + texture2D(map, vUv + px * vec2(1., -1.)).rgb + texture2D(map, vUv + px * vec2(-1., 1.)).rgb); gl_FragColor = vec4(c / 12., 1.); }`,{map:{value:null},px:i()},{blending:Li,transparent:!0}),o=s("varying vec2 vUv; uniform sampler2D map; void main() { vec3 c = vec3(0.); float n = 0.; for (int i = -8; i <= 8; i++) { float w = exp(-float(i * i) * .04); c += texture2D(map, vUv + vec2(float(i) * .016, 0.)).rgb * w; n += w; } gl_FragColor = vec4(c / n, 1.); }",{map:{value:null}}),l=s(`varying vec2 vUv; uniform sampler2D map, glow, lens; uniform float time, flash, hurt; uniform vec3 slow; ${Ts}
    void main() { vec2 d = vUv - .5; float r2 = dot(d, d); vec2 sh = d * r2 * .012 * (1. + hurt * 6.); vec3 c = vec3(texture2D(map, vUv + sh).r, texture2D(map, vUv).g, texture2D(map, vUv - sh).b); c += texture2D(glow, vUv).rgb * .34 + texture2D(lens, vUv).rgb * vec3(.08, .14, .26); c *= 1. - r2 * .85; c += flash * vec3(.10, .09, .08); c += vec3(.9, .04, .03) * hurt * smoothstep(.12, .5, r2) * .8; c += slow * smoothstep(.1, .5, r2);
      gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb += (hash(vUv * 900. + fract(time)) - .5) * .014; }`,{map:{value:null},glow:{value:null},lens:{value:null},time:{value:0},flash:{value:0},hurt:{value:0},slow:{value:new Kt(0)}}),c=null,h=[],d=null;return{get target(){return c},final:l.uniforms,resize(u,f,m){c?.dispose(),d?.dispose(),h.forEach(x=>x.dispose()),c=new qe(u,f,{type:In,samples:m}),d=new qe(Math.max(2,u>>3),Math.max(2,f>>3),e),h=[];for(let x=0;x<5;x++)u=Math.max(2,u>>1),f=Math.max(2,f>>1),h.push(new qe(u,f,e))},finish(u){let f=n.autoClear;n.autoClear=!1;let m=c;for(let g of h)r.uniforms.map.value=m.texture,r.uniforms.px.value.set(1/m.width,1/m.height),r.uniforms.first.value=m===c?1:0,ns(n,r,g),m=g;o.uniforms.map.value=h[2].texture,ns(n,o,d);for(let g=4;g>0;g--)a.uniforms.map.value=h[g].texture,a.uniforms.px.value.set(.5/h[g].width,.5/h[g].height),ns(n,a,h[g-1]);let x=l.uniforms;x.map.value=c.texture,x.glow.value=h[0].texture,x.lens.value=d.texture,x.time.value=u,ns(n,l,null),n.autoClear=f}}}function Lf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ue,c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Pf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let m=Pf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Pf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Xe(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){let x=h.getComponent(u,m);o.setComponent(u+d,m,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Df=new _e,I_=new yn,P_=new En,ke=new D,L_=new D;function It(n,{hard:t=!0,sides:e=14,cut:i=.42,flat:s=0}={}){let r=t?8:e,a=[],o=[],l=[];for(let d=0;d<r;d++)if(t){let u=1-i;l.push([[1,-u*.9],[1,u*.9],[u,1],[-u,1],[-1,u*.9],[-1,-u*.9],[-u,-1],[u,-1]][d])}else{let u=d/r*Math.PI*2;l.push([Math.cos(u),Math.sin(u)*(Math.sin(u)<0?1-s:1)])}n.forEach(([d,u,f,m=0,x=0])=>l.forEach(([g,p])=>a.push(x+g*u,m+p*f,d)));for(let d=0;d<n.length-1;d++)for(let u=0;u<r;u++){let f=d*r+u,m=d*r+(u+1)%r,x=f+r,g=m+r;o.push(f,x,m,m,x,g)}let c=(d,u)=>{let f=a.length/3,[m,,,x=0,g=0]=n[d];a.push(g,x,m);for(let p=0;p<r;p++){let M=d*r+p,E=d*r+(p+1)%r;o.push(...u?[f,M,E]:[f,E,M])}};c(0,!0),c(n.length-1,!1);let h=new Ue;if(h.setAttribute("position",new pe(a,3)),h.setIndex(o),n[0][0]<n[n.length-1][0]){let d=h.index.array;for(let u=0;u<d.length;u+=3){let f=d[u];d[u]=d[u+1],d[u+1]=f}}return t?(h=h.toNonIndexed(),h.computeVertexNormals()):(h.computeVertexNormals(),h=h.toNonIndexed()),h}function Ye(n,t=.08,e=.03){let i=new or(n.map(([r,a])=>new xt(r,-a))),s=new ua(i,{depth:t,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelSegments:1,steps:1});return s.rotateX(-Math.PI/2),s.translate(0,-t/2,0),s}var Wt=(n,t,e)=>It([[-e/2,n/2,t/2],[e/2,n/2,t/2]],{cut:Math.min(.4,.05/Math.min(n,t)+.12)}),nn=(n,t,e,i=14)=>{let s=new Tn(n,t,e,i);return s.rotateX(-Math.PI/2),s},Ee=(n,t=16)=>new Pi(n,t,Math.round(t*.7)),Hn=(n,t,e=28)=>{let i=new An(n,t,8,e);return i.rotateX(Math.PI/2),i},Zt=class{constructor(){this.g=[],this.skin("#8a93a3")}skin(t,{m:e=.75,r:i=.42,g:s=0,l:r=0}={}){return this.c=new Kt(t),this.s=[e,i,s,r],this}add(t,e=0,i=0,s=0,r=0,a=0,o=0,l=1,c=l,h=l){let d=t.index?t.toNonIndexed():t.clone();for(let x of Object.keys(d.attributes))x!=="position"&&x!=="normal"&&d.deleteAttribute(x);if(Df.compose(ke.set(e,i,s),I_.setFromEuler(P_.set(r,a,o)),L_.set(l,c,h)),d.applyMatrix4(Df),l*c*h<0)for(let x of["position","normal"]){let g=d.attributes[x].array;for(let p=0;p<g.length;p+=9)for(let M=0;M<3;M++){let E=g[p+3+M];g[p+3+M]=g[p+6+M],g[p+6+M]=E}}let u=d.attributes.position.count,f=new Float32Array(u*3),m=new Float32Array(u*4);for(let x=0;x<u;x++)f.set([this.c.r,this.c.g,this.c.b],x*3),m.set(this.s,x*4);return d.setAttribute("color",new Xe(f,3)),d.setAttribute("surf",new Xe(m,4)),this.g.push(d),this}pair(t){return t(1),t(-1),this}greeble(t,e,i,s,r,a,o,l=.09){let c=zi(t);for(let h=0;h<e;h++){let d=(.4+c())*l,u=(.4+c()*1.6)*l,f=l*(.25+c()*.5);this.add(c()<.75?Wt(d,f,u):nn(d*.3,d*.3,u*1.3,8),i+(c()-.5)*r,o+f*.3,s+(c()-.5)*a)}return this}done(){let t=Lf(this.g);return t.computeBoundingSphere(),t}},Ae={m:0,r:.5,g:1},ze={m:0,r:.5,g:2.2},me={m:.35,r:.32,l:1};var Ve={m:.95,r:.3},ie={m:.85,r:.5},ge={m:.25,r:.38},ec="#b4bcc9",Mn="#2c3340",en="#8d97a8",Uf="#ff6a1f",Sr=(n,t,e,i,s,r,a="#0a1a30")=>n.skin(a,{m:.9,r:.06}).add(It([[t-e,.02,.02,r-s*.4],[t-e*.45,i*.75,s*.75,r],[t,i,s,r+s*.12],[t+e*.7,i*.55,s*.5,r]],{hard:!1})),hn=(n,t,e,i,s,r=Mn)=>n.skin(r,ie).add(nn(s*.85,s,s*2.4),t,e,i).skin(en,Ve).add(new An(s*.92,s*.16,8,16),t,e,i+s*1.2).skin("#ffffff",ze).add(new rr(s*.75,14),t,e,i+s*1.1),Qh={sparrow(){let n=new Zt;return n.skin(ec,ge).add(It([[-1.12,.03,.03,-.02],[-.8,.11,.08],[-.25,.22,.17,.03],[.35,.27,.2,.04],[.72,.2,.15,.03]])),n.skin(Uf,ge).add(It([[-.98,.075,.06,.012],[-.82,.112,.085,.004],[-.7,.13,.1,.006]])).add(Wt(.1,.05,.55),0,.235,.42),n.pair(t=>{n.skin(ec,ge).add(Ye([[.2,-.28],[.86,.22],[.92,.52],[.2,.48]].map(([e,i])=>[e*t,i]),.06),0,0,0),n.skin(Uf,ge).add(Ye([[.68,.1],[.89,.25],[.95,.53],[.74,.52]].map(([e,i])=>[e*t,i]),.075),0,.003,0),n.skin(Mn,ie).add(Wt(.13,.12,.5),t*.2,-.05,-.32).skin(en,Ve).add(nn(.034,.034,.5),t*.2,-.03,-.62),n.skin(ec,ge).add(Ye([[0,.1],[0,.55],[.26,.62],[.1,.62-.4]],.035,.012),t*.24,.12,.12,0,0,t>0?1.1:Math.PI-1.1),hn(n,t*.17,.02,.76,.11),n.skin("#ffffff",Ae).add(Wt(.035,.03,.2),t*.9,.03,.4)}),n.skin(Mn,ie).greeble(3,14,0,.45,.36,.5,.19,.07),Sr(n,-.12,.42,.13,.13,.17).done()},manta(){let n=new Zt;return n.skin("#2b6cb8",ge).add(It([[-.75,.16,.05],[-.35,.3,.15,.02],[.3,.3,.19,.03],[.68,.2,.12]])),n.pair(t=>{n.skin("#2b6cb8",ge).add(Ye([[.2,-.62],[.5,-.42],[1.08,.2],[1,.62],[.62,.36],[.2,.55]].map(([e,i])=>[e*t,i]),.07)),n.skin("#f4d35e",ge).add(Ye([[.46,-.44],[1.06,.18],[1,.22],[.42,-.36]].map(([e,i])=>[e*t,i]),.09,.02)),n.skin(Mn,ie).add(It([[-.95,.03,.03],[-.6,.075,.07],[-.2,.08,.08]]),t*.26,0,0),hn(n,t*.32,.03,.55,.12),n.skin("#ffffff",Ae).add(Wt(.03,.03,.3),t*.7,.06,.2,0,-t*.7,0)}),n.skin(Mn,ie).greeble(9,16,0,.4,.4,.4,.18,.07),Sr(n,-.2,.36,.15,.12,.13).done()},needle(){let n=new Zt;return n.skin("#c8283c",ge).add(It([[-1.45,.015,.015],[-.9,.08,.07],[-.1,.17,.15,.02],[.6,.19,.16,.02],[.85,.12,.1]])),n.pair(t=>{n.skin(ec,ge).add(Ye([[.12,0],[.55,.62],[.6,.98],[.12,.6]].map(([e,i])=>[e*t,i]),.05)).add(Ye([[.08,-.72],[.34,-.45],[.34,-.33],[.08,-.45]].map(([e,i])=>[e*t,i]),.035)),n.skin(Mn,ie).add(It([[-.35,.05,.05],[0,.09,.09],[.75,.08,.08]]),t*.27,-.02,.1),hn(n,t*.27,-.02,.92,.085)}),hn(n,0,.02,.9,.12),n.skin(Mn,ie).greeble(4,12,0,.45,.24,.6,.16,.06),Sr(n,-.2,.5,.1,.11,.13).done()},anvil(){let n=new Zt;return n.skin("#5d6b3e",ge).add(It([[-.62,.3,.16],[-.45,.42,.24],[.3,.44,.27],[.65,.3,.2]])),n.skin("#d9a441",ge).add(It([[-.66,.24,.1],[-.6,.31,.17]])).add(Wt(.12,.05,.7),0,.28,.1),n.pair(t=>{n.skin("#5d6b3e",ge).add(It([[-.35,.16,.16],[-.2,.22,.22],[.45,.22,.22],[.6,.14,.15]]),t*.62,0,0),n.skin(Mn,ie).add(Wt(.18,.18,.4),t*.34,.02,-.55),n.skin(en,Ve).add(nn(.085,.07,.62,12),t*.34,.02,-.78).add(nn(.11,.11,.12,12),t*.34,.02,-1.05),hn(n,t*.62,0,.68,.15),hn(n,t*.2,.02,.72,.13),n.skin(Mn,ie).greeble(t+7,9,t*.62,.1,.3,.6,.21,.08)}),Sr(n,-.15,.26,.15,.13,.25).done()},halo(){let n=new Zt;return n.skin("#bfb49c",ge).add(It([[-.85,.04,.03],[-.4,.16,.12,.02],[.1,.22,.18,.03],[.55,.12,.1]],{hard:!1})),n.skin("#c9a24b",{m:1,r:.22}).add(Hn(.72,.055,48),0,0,.12),n.skin("#ffffff",Ae).add(Hn(.72,.022,48),0,.055,.12),n.pair(t=>{n.skin("#bfb49c",ge).add(Ye([[.1,-.15],[.68,0],[.68,.18],[.1,.3]].map(([e,i])=>[e*t,i]),.05)),n.skin("#c9a24b",{m:1,r:.22}).add(It([[-.5,.02,.02],[-.1,.07,.07],[.45,.05,.05]]),t*.74,0,.08),hn(n,t*.13,.02,.6,.085)}),Sr(n,-.05,.34,.13,.13,.12,"#1a1038").done()},gat(){let n=new Zt;n.skin("#d79a2b",ge).add(It([[-.1,.13,.12],[.24,.16,.15],[.36,.1,.1]])),n.skin(en,Ve);for(let t=0;t<6;t++){let e=t/6*6.283;n.add(nn(.028,.028,.52,7),Math.cos(e)*.075,Math.sin(e)*.075,-.34)}return n.add(nn(.115,.115,.05),0,0,-.5).add(nn(.115,.115,.05),0,0,-.24),n.skin("#fff",Ae).add(Wt(.05,.03,.22),0,.155,.13).done()},fan(){let n=new Zt;n.skin("#5f8f2c",ge).add(It([[-.12,.2,.12],[.2,.17,.15],[.34,.1,.1]]));for(let t of[-.42,0,.42])n.skin(en,Ve).add(nn(.075,.05,.36,10),Math.sin(t)*.3,0,-.1-Math.cos(t)*.2,0,-t,0).skin("#fff",Ae).add(new rr(.05,10),Math.sin(t)*.49,0,-.1-Math.cos(t)*.385,0,Math.PI-t,0);return n.skin("#fff",Ae).add(Wt(.2,.03,.05),0,.15,.12).done()},rocket(){let n=new Zt;n.skin("#8c3a24",ge).add(It([[-.32,.19,.15],[.26,.19,.16],[.36,.12,.1]]));for(let t of[-.09,.09])for(let e of[-.07,.07])n.skin("#11151c",ie).add(nn(.068,.068,.04),t,e,-.33).skin("#f1f1ee",ge).add(It([[-.2,.005,.005],[-.1,.05,.05],[.1,.05,.05]],{hard:!1,sides:10}),t,e,-.27);return n.skin("#fff",Ae).add(Wt(.24,.03,.05),0,.155,0).add(Wt(.24,.03,.05),0,.155,.12).done()},lance(){let n=new Zt;return n.skin("#27506e",ge).add(It([[-.05,.12,.13],[.3,.14,.15],[.4,.08,.08]])),n.pair(t=>n.skin(en,Ve).add(Wt(.045,.13,.78),t*.085,0,-.38)),n.skin("#fff",Ae).add(nn(.032,.032,.72,8),0,0,-.35).add(Wt(.05,.03,.24),0,.15,.16),n.done()},arc(){let n=new Zt;n.skin("#4a3672",ge).add(It([[0,.13,.12],[.3,.15,.14],[.38,.09,.09]])),n.skin("#c47a3c",{m:1,r:.25});for(let t=0;t<4;t++)n.add(new An(.115-t*.012,.024,8,18),0,0,-.04-t*.075);return n.skin(en,Ve).add(nn(.03,.05,.4,8),0,0,-.18).skin("#fff",ze).add(Ee(.095,14),0,0,-.42).done()},orb(){let n=new Zt;return n.skin("#1f6d5c",ge).add(It([[-.02,.19,.17],[.28,.18,.17],[.4,.1,.1]])),n.skin(en,Ve).add(nn(.19,.15,.3,16),0,0,-.16).add(new An(.185,.035,8,20),0,0,-.32),n.skin("#fff",ze).add(Ee(.14,14),0,0,-.27).done()},plate(){let n=new Zt;return n.skin("#aeb9cc",Ve).add(Ye([[-.3,-.22],[0,-.42],[.3,-.22],[.26,.26],[0,.38],[-.26,.26]],.16,.05)),n.skin("#5a6880",ie).add(Ye([[-.18,-.13],[0,-.26],[.18,-.13],[.15,.16],[0,.24],[-.15,.16]],.2,.03)),n.skin("#fff",Ae).add(Hn(.09,.02,6),0,.14,0).done()},mount(){return new Zt().skin(Mn,ie).add(Wt(.3,.09,.16),0,-.05,.1).skin(en,Ve).add(Hn(.15,.035,16),0,-.04,.1).done()},strut(){return new Zt().skin("#4b5566",ie).add(Wt(1,.09,.13)).skin(en,Ve).add(Wt(1,.04,.05),0,.06,0).done()},dart(){let n=new Zt;return n.skin("#5b2a6e",me).add(It([[-.62,.02,.02],[-.3,.17,.12,.02],[.1,.2,.16,.05],[.5,.03,.03,.02]],{hard:!1})),n.pair(t=>{n.skin("#8a3f9c",me).add(It([[-.62,.012,.01,-.02,.34*t],[-.2,.09,.04,0,.42*t],[.25,.15,.04,.02,.26*t],[.42,.05,.03,.02,.12*t]],{hard:!1})),n.skin("#fff",ze).add(Ee(.05,8),t*.085,.09,-.27,0,0,0,1,.7,1.5)}),n.skin("#fff",Ae).add(Ee(.07,8),0,.03,.46).done()},wasp(){let n=new Zt;n.skin("#23303f",me).add(It([[-.5,.05,.04],[-.3,.2,.17,.03],[-.02,.15,.13,.02],[.18,.25,.2,.03],[.45,.17,.14,.01],[.78,.02,.02,-.04]],{hard:!1})),n.skin("#fff",Ae);for(let[t,e]of[[.2,.235],[.34,.215],[.48,.165]])n.add(new An(e,.024,6,20),0,.03,t);return n.pair(t=>{n.skin("#fff",ze).add(Ee(.075,10),t*.12,.1,-.34,0,0,0,.8,.8,1.3),n.skin("#a8c4dd",{m:.6,r:.15,l:1}).add(Ye([[.1,-.05],[.75,-.42],[.86,-.2],[.42,.12],[.12,.12]].map(([e,i])=>[e*t,i]),.02,.012),0,.12,0).add(Ye([[.1,.05],[.6,.25],[.56,.42],[.12,.2]].map(([e,i])=>[e*t,i]),.02,.012),0,.09,0)}),n.done()},gunner(){let n=new Zt;return n.skin("#3d2436",me).add(It([[-.42,.16,.1,0],[-.18,.4,.22,.02],[.2,.46,.27,.03],[.55,.26,.17],[.72,.08,.06]],{hard:!1,sides:18,flat:.3})),n.skin("#5a3550",me).add(It([[-.2,.1,.03,.22],[.15,.24,.06,.25],[.5,.1,.03,.2]],{hard:!1})),n.pair(t=>{n.skin("#5a3550",me);for(let[e,i]of[[-.12,-.5],[.15,0],[.42,.5]])n.add(It([[0,.055,.055],[.3,.05,.05,.08],[.62,.015,.015,-.12]],{hard:!1,sides:8}),t*.36,0,e,0,t*(Math.PI/2)-t*i,0);n.skin("#fff",ze).add(Ee(.055,8),t*.2,.14,-.26).add(Ee(.04,8),t*.3,.12,-.16)}),n.done()},kami(){let n=new Zt;n.skin("#7a1f1a",me).add(It([[-.6,.015,.015],[-.25,.16,.14],[.2,.22,.2],[.45,.1,.1]],{hard:!1}));for(let t=0;t<4;t++){let e=t*Math.PI/2+.785;n.skin("#b2392c",me).add(It([[-.42,.01,.01,.34],[0,.03,.06,.24],[.45,.02,.09,.16]],{hard:!1,sides:8}),0,0,0,0,0,e)}return n.skin("#fff",ze).add(Ee(.1,10),0,0,.42).add(new An(.2,.025,6,20),0,0,.05).done()},rock(){let n=new da(.85,5),t=n.attributes.position,e=zi(5),i=Array.from({length:9},()=>new D(e()-.5,e()-.5,e()-.5).normalize());for(let s=0;s<t.count;s++){ke.fromBufferAttribute(t,s).normalize();let r=.85+Math.sin(ke.x*4+1)*.06+Math.sin(ke.y*5+ke.z*3)*.07+Math.sin(ke.z*9+ke.x*7)*.03;for(let a of i){let o=ke.distanceTo(a);o<.42&&(r-=.13*(1-(o/.42)**2)-.03)}r+=Math.sin(ke.x*23)*Math.sin(ke.y*19)*Math.sin(ke.z*21)*.018,t.setXYZ(s,ke.x*r,ke.y*r*.85,ke.z*r)}return n.computeVertexNormals(),new Zt().skin("#7a675c",{m:.05,r:.92,l:2}).add(n).done()},mine(){let n=new Zt;n.skin("#39404d",ie).add(Ee(.32,18));for(let t of[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0],[.7,.4,.7],[-.7,.4,.7],[.7,.4,-.7],[-.7,.4,-.7]]){ke.set(...t).normalize();let e=new yn().setFromUnitVectors(new D(0,1,0),ke),i=new En().setFromQuaternion(e);n.skin(en,Ve).add(new Tn(.02,.06,.2,8),ke.x*.38,ke.y*.38,ke.z*.38,i.x,i.y,i.z).skin("#fff",ze).add(Ee(.035,6),ke.x*.49,ke.y*.49,ke.z*.49)}return n.skin("#fff",Ae).add(Hn(.325,.022,28)).done()},lancer(){let n=new Zt;return n.skin("#1f4a5e",me).add(It([[-.35,.06,.05],[0,.16,.14,.02],[.5,.1,.08],[1.1,.012,.012]],{hard:!1})),n.pair(t=>n.skin("#2f7390",me).add(It([[-.5,.02,.012,-.03,.62*t],[-.2,.2,.035,0,.5*t],[.12,.3,.05,.03,.24*t],[.4,.06,.03,.01,.06*t]],{hard:!1})).skin("#fff",Ae).add(Wt(.02,.02,.3),t*.36,.065,-.06,0,t*.5,0)),n.skin(en,Ve).add(new An(.1,.03,8,16),0,0,-.4).skin("#fff",ze).add(Ee(.08,12),0,0,-.4).done()},jelly(){let n=new Zt;n.skin("#2f8a5a",{m:0,r:.12,g:.12,l:1}).add(new Pi(.62,24,14,0,6.283,0,1.75),0,0,0,0,0,0,1,.8,1),n.skin("#fff",Ae);for(let t=0;t<7;t++){let e=t/7*6.283;n.add(Ee(.055,8),Math.cos(e)*.5,.2,Math.sin(e)*.5)}n.add(Ee(.13,10),0,.47,0),n.skin("#5fd69a",{m:0,r:.2,g:.3,l:1});for(let t=0;t<8;t++){let e=t/8*6.283+.2;n.add(It([[0,.055,.05],[.35,.04,.035,.05],[.7,.008,.008,-.05]],{hard:!1,sides:7}),Math.cos(e)*.45,-.1,Math.sin(e)*.45,0,Math.PI/2-e,0)}return n.done()},blob(){return new Zt().skin("#2f8a5a",{m:0,r:.15,g:.15,l:1}).add(Ee(.34,16),0,0,0,0,0,0,1,.8,1.15).skin("#fff",ze).add(Ee(.12,10),0,.2,-.1).done()},warden(){let n=new Zt;return n.skin("#33405e",me).add(It([[-.3,.3,.14],[0,.46,.26,.03],[.4,.4,.24,.02],[.75,.12,.08]],{hard:!1,sides:18})),n.skin("#495b86",me).add(It([[-.1,.2,.05,.22],[.3,.26,.07,.22],[.6,.08,.04,.12]],{hard:!1})),n.pair(t=>n.skin(en,Ve).add(It([[-.62,.05,.05,0,.5*t],[-.1,.08,.07,0,.46*t],[.2,.05,.05,0,.3*t]],{hard:!1,sides:8})).skin("#fff",ze).add(Ee(.06,8),t*.16,.14,-.22)),n.done()},face(){let n=new Zt;n.skin("#9fb0cc",Ve);for(let t=-2;t<=2;t++){let e=t*.36;n.add(Wt(.36,.42,.09),Math.sin(e)*.98,0,.45-Math.cos(e)*1.2,0,-e,0)}return n.skin("#fff",Ae).add(Wt(.1,.24,.1),0,0,-.76).done()},hauler(){let n=new Zt;n.skin("#a06a2c",ge).add(It([[-1.1,.2,.18],[-.85,.34,.28],[-.45,.34,.28],[-.35,.22,.2]])),n.skin(Mn,ie).add(Wt(.24,.2,1.7),0,0,.35);for(let t of[-.05,.42,.89])n.pair(e=>n.skin(t===.42?"#c9d1dc":"#b5472e",ge).add(Wt(.36,.4,.42),e*.28,.04,t).skin("#fff",Ae).add(Wt(.05,.03,.3),e*.28,.25,t));return n.pair(t=>hn(n,t*.2,0,1.25,.15)),Sr(n,-.85,.2,.2,.12,.24),n.done()},corvette(){let n=new Zt;return n.skin("#4b4357",ie).add(It([[-1.5,.08,.08],[-1,.3,.2],[-.2,.42,.3,.02],[.8,.5,.34,.02],[1.3,.34,.24]])),n.skin("#7a3340",ge).add(It([[-1.05,.12,.05,.2],[.2,.2,.08,.32],[.6,.16,.08,.34]])),n.pair(t=>{n.skin("#5d5368",ie).add(Ye([[.3,-.5],[1.05,.2],[1.2,.95],[.4,.9]].map(([e,i])=>[e*t,i]),.14,.04)),n.skin("#7a3340",ge).add(It([[-.75,.05,.05],[-.2,.13,.13],[.7,.13,.13]]),t*1.1,0,.4),n.greeble(t+21,22,t*.7,.5,.6,.7,.1,.11),hn(n,t*.27,0,1.4,.18),n.skin("#fff",Ae).add(Wt(.03,.03,.8),t*.36,.2,-.3,0,-t*.1,0)}),n.skin("#39323f",ie).add(Wt(.34,.3,.42),0,.42,.75).add(Wt(.2,.16,.26),0,.62,.75).greeble(33,20,0,0,.5,1.4,.3,.1),n.skin("#fff",ze).add(Wt(.3,.05,.03),0,.5,.53).done()},missile(){let n=new Zt;n.skin("#d8d4cc",ge).add(It([[-.42,.01,.01],[-.25,.08,.08],[.25,.08,.08],[.32,.05,.05]],{hard:!1})),n.skin("#c62f2f",ge).add(nn(.085,.085,.1),0,0,-.12);for(let t=0;t<4;t++)n.add(Ye([[.06,.05],[.2,.25],[.2,.34],[.06,.28]],.02,.008),0,0,0,0,0,t*Math.PI/2+.785);return n.done()},scrap(){let n=new Zt;return n.skin("#ffcf5a",{m:1,r:.2,g:.25}).add(new Tn(.17,.17,.07,6)),n.skin("#8a5a18",{m:1,r:.3}).add(new Tn(.08,.08,.085,6)).done()},capsule(){let n=new Zt;n.skin("#e6ebf4",ge).add(nn(.2,.2,.18,18),0,0,-.24).add(nn(.2,.2,.18,18),0,0,.24).skin(en,Ve);for(let t of[-.14,.14])n.add(new An(.2,.03,8,20),0,0,t);return n.skin("#fff",ze).add(nn(.15,.15,.3,16)).done()},shard(){return new Zt().skin("#5a5f6c",ie).add(Ye([[-.2,-.1],[.05,-.22],[.2,.02],[.08,.2],[-.14,.12]],.05,.015)).add(Wt(.1,.08,.2),.02,.05,0).done()},core(){let n=new Zt;n.skin(en,Ve).add(Hn(.86,.13,36)).skin(Mn,ie).add(new Tn(.82,.9,.3,28),0,-.1,0);for(let t=0;t<8;t++){let e=t/8*6.283;n.skin(en,Ve).add(Wt(.12,.16,.3),Math.cos(e)*.95,.03,Math.sin(e)*.95,0,Math.PI/2-e,0)}return n.skin("#fff",ze).add(Ee(.62,24),0,.08,0,0,0,0,1,.75,1).done()},lid(){let n=new Zt;n.skin("#59616f",ie);for(let t=0;t<6;t++){let e=t/6*6.283;n.add(Ye([[0,0],[.42,-.72],[-.42,-.72]],.1,.02),Math.sin(e)*.03,.55,Math.cos(e)*.03,0,e+Math.PI,0)}return n.skin("#fff",Ae).add(Hn(.12,.03,12),0,.64,0).done()},socket(){return new Zt().skin(Mn,ie).add(new Tn(.42,.5,.26,20),0,-.12,0).skin(en,Ve).add(Hn(.42,.06,24)).done()},gunship(){let n=new Zt;return n.skin("#554a5e",ie).add(It([[-1.7,.1,.1],[-1.2,.45,.3],[-.2,.85,.5],[.9,.9,.55],[1.7,.55,.35]])),n.skin("#8e2f3b",ge).add(It([[-1.35,.2,.08,.26],[-.9,.42,.12,.36],[-.75,.46,.08,.38]])),n.pair(t=>{n.skin("#645770",ie).add(Ye([[.6,-.7],[1.6,-.3],[2.3,.6],[2.35,1.5],[1.4,.95],[.6,1.1]].map(([e,i])=>[e*t,i]),.26,.07)),n.skin("#8e2f3b",ge).add(Ye([[1.95,.35],[2.33,.68],[2.38,1.5],[2,1.2]].map(([e,i])=>[e*t,i]),.32,.05)).add(It([[-.6,.02,.05],[.4,.05,.3,.25],[1,.05,.5,.45]]),t*.95,.35,.7),n.skin("#4a4152",ie).greeble(t+40,40,t*1.45,.45,1.3,1.1,.18,.17),hn(n,t*.42,0,1.75,.3),hn(n,t*1.15,0,1.15,.2),n.skin("#fff",Ae).add(Wt(.05,.05,1.3),t*.72,.42,-.1,0,-t*.18,0).add(Wt(.5,.05,.05),t*1.6,.21,0,0,-t*.6,0)}),n.skin("#4a4152",ie).greeble(50,40,0,1,1.4,1.1,.52,.17).add(Wt(.6,.4,.5),0,.72,1.25),n.skin("#fff",ze).add(Wt(.5,.07,.04),0,.8,.98).done()},cruiser(){let n=new Zt;return n.skin("#46505c",ie).add(It([[-1.9,.5,.2],[-1.5,.75,.42],[-.2,.7,.5],[.2,1.15,.55],[1.5,1.2,.6],[2.2,.7,.4]])),n.skin("#b5892f",ge).add(Wt(1.55,.14,.3),0,.42,-1.3).add(Wt(.5,.12,1.4),0,.6,1.1),n.pair(t=>{n.skin("#515c69",ie).add(It([[-1.6,.14,.16],[-1.1,.34,.3],[.7,.4,.36],[1.5,.22,.22]]),t*2.1,0,.3).add(Wt(1.3,.22,.5),t*1.4,0,.2).add(Wt(1,.2,.4),t*1.3,0,.95),n.skin("#b5892f",ge).add(It([[-.3,.36,.33],[0,.42,.38]]),t*2.1,0,.2),n.skin("#3c4651",ie).greeble(t+60,34,t*2.1,.5,.6,1.8,.34,.16).greeble(t+63,26,t*.7,1,.8,1.6,.56,.17),hn(n,t*.55,0,2.25,.32),hn(n,t*2.1,0,1.85,.24),n.skin("#fff",Ae).add(Wt(.05,.06,1.5),t*1.75,.33,.1).add(Wt(.05,.05,1),t*.55,.46,-.9)}),n.skin("#3c4651",ie).add(Wt(.8,.45,.6),0,.85,1.7).add(Wt(.5,.3,.4),0,1.15,1.7).add(nn(.03,.03,.9,6),.2,1.4,1.7,Math.PI/2),n.skin("#fff",ze).add(Wt(.6,.08,.04),0,.95,1.38).add(Wt(.36,.06,.04),0,1.2,1.48).done()},carrier(){let n=new Zt;n.skin("#2e2a45",me).add(It([[-1.9,.12,.1],[-1.3,.6,.32],[-.2,1.25,.55],[.9,1.4,.6],[1.8,.8,.4],[2.3,.2,.15]],{hard:!1,sides:26,flat:.3})),n.skin("#4b4275",me);for(let[t,e]of[[-.9,.8],[.95,1.2],[1.45,.95]])n.add(It([[t-.22,e*.94,.4,.12],[t,e,.5,.14],[t+.24,e*.86,.42,.12]],{hard:!1,sides:22,flat:.4}));return n.pair(t=>{n.skin("#4b4275",me).add(It([[-1.3,.02,.02,0,2.6*t],[-.7,.22,.12,0,2.7*t],[.1,.45,.24,0,2.3*t],[.7,.4,.22,0,1.6*t],[1,.3,.2,0,1*t]],{hard:!1,sides:16})),n.skin("#120d1c",ie).add(Ee(.34,16),t*.85,.3,.2,0,0,0,1,.8,1.4).skin("#fff",Ae).add(Hn(.34,.04,24),t*.85,.44,.2,0,0,t*.35,1,1,1.35).add(Ee(.09,10),t*.35,.3,-1.25);for(let e=0;e<4;e++)n.add(Ee(.06,8),t*(.5+e*.1),.62-e*.03,.9+e*.25)}),n.done()},pincer(){let n=new Zt;n.skin("#7c2d1c",me).add(It([[-1.25,.5,.16],[-.9,1.15,.4],[0,1.75,.65],[.8,1.55,.62],[1.4,.8,.36]],{hard:!1,sides:30,flat:.4})),n.skin("#a9472a",me).add(It([[-.75,.6,.1,.36],[.2,1.1,.14,.58],[1,.7,.1,.42]],{hard:!1,sides:22})),n.skin("#d57a3e",me);for(let t=0;t<9;t++){let e=(t/8-.5)*2.6;n.add(new gs(.1,.36,8),Math.sin(e)*1.5,.35,.35+Math.cos(e)*.95,.9*Math.cos(e),0,-.9*Math.sin(e))}return n.pair(t=>{n.skin("#7c2d1c",me);for(let[e,i,s]of[[0,.25,1.1],[.45,-.05,1.15],[.9,-.4,1]])n.add(It([[0,.14,.14],[.55*s,.1,.11,.28],[1.25*s,.02,.02,-.35]],{hard:!1,sides:10}),t*1.45,0,e,0,t*(Math.PI/2+i),0);n.skin("#a9472a",me).add(It([[0,.02,.02],[.5,.2,.2],[1.5,.22,.2],[1.8,.1,.1]],{hard:!1,sides:14}),t*2.45,0,-.95,0,t*-.65,0),n.skin("#3a1810",me).add(nn(.05,.07,.5,8),t*.4,.3,-1.2,.5).skin("#fff",ze).add(Ee(.13,12),t*.4,.44,-1.45),hn(n,t*.5,0,1.45,.26)}),n.skin(en,Ve).add(Wt(.9,.1,.18),0,.62,.95).add(Wt(.18,.1,.9),.95,.52,.35),n.skin(Mn,ie).greeble(71,26,0,1,1.4,.5,.56,.16),n.done()},claw(){let n=new Zt;n.pair(t=>n.skin("#a9472a",me).add(It([[-1.15,.015,.03,0,.06*t],[-.75,.14,.16,0,.32*t],[-.2,.22,.26,0,.36*t],[.3,.2,.26,0,.12*t]],{hard:!1,sides:14})).skin("#fff",Ae).add(Wt(.03,.05,.6),t*.22,.12,-.5,0,t*.35,0)),n.skin("#d57a3e",me);for(let t of[-.8,-.55,-.3])n.pair(e=>n.add(new gs(.05,.16,6),e*.13,0,t,0,0,e*Math.PI/2));return n.done()},breaker(){let n=new Zt;return n.skin("#3f5a74",ie).add(It([[-2.7,.02,.5],[-2,.42,.5],[-.8,.85,.55],[1,1.05,.6],[2.4,.85,.5],[2.8,.5,.35]])),n.skin("#dfeefa",{m:.6,r:.18}).add(It([[-3.25,.015,.55,.05],[-2.5,.3,.58,.03],[-1.7,.6,.56,.01],[-1.55,.6,.5]])),n.skin("#c8452e",ge).add(Wt(1.5,.1,.22),0,.56,-.3).add(Wt(1.9,.1,.22),0,.6,2.05),n.pair(t=>{n.skin("#4d6d8c",ie).add(Ye([[.7,-.6],[1.75,.1],[1.9,1.9],[.8,2.1]].map(([e,i])=>[e*t,i]),.3,.07)),n.skin("#dfeefa",{m:.6,r:.18}).add(It([[-.9,.02,.1],[-.1,.13,.26],[1.6,.13,.26]]),t*1.85,0,.5),n.skin("#34495e",ie).greeble(t+80,44,t*1.3,1.1,.7,1.7,.2,.17).greeble(t+83,26,t*.5,0,.5,1.6,.56,.16),hn(n,t*.42,0,2.85,.32),hn(n,t*1.35,0,2.25,.24),n.skin("#fff",Ae).add(Wt(.05,.06,1.8),t*.7,.55,0,0,-t*.06,0)}),n.skin("#34495e",ie).add(Wt(.9,.5,.6),0,.82,.6).add(Wt(.6,.3,.45),0,1.15,.6),n.skin("#fff",ze).add(Wt(.7,.08,.04),0,.92,.28).done()},queen(){let n=new Zt;n.skin("#2d5a2b",me).add(It([[-1.7,.2,.16,.05],[-1.35,.55,.4,.05],[-.8,.5,.36],[-.3,1,.6],[.3,1.05,.62],[.7,.7,.45]],{hard:!1,sides:26})),n.skin("#8fbf3f",{m:0,r:.2,g:.1,l:1}).add(It([[.6,.6,.4],[1.1,1.3,.8,.05],[1.9,1.5,.9,.05],[2.7,.95,.6],[3.2,.15,.1]],{hard:!1,sides:28})),n.skin("#2d5a2b",me);for(let[e,i]of[[1.15,1.3],[1.75,1.47],[2.35,1.22]])n.add(new An(i,.09,8,34),0,.03,e,0,0,0,1,.62,1);n.skin("#fff",Ae);let t=zi(8);for(let e=0;e<16;e++){let i=t()*2-1,s=1+t()*1.7;n.add(Ee(.09+t()*.1,10),i*1.05,.62+.26*Math.cos(i*1.4)-Math.abs(s-1.8)*.22,s)}return n.pair(e=>{n.skin("#447a36",me);for(let[i,s,r]of[[-.5,.7,1.4],[0,.15,1.5],[.4,-.35,1.5]])n.add(It([[0,.15,.15],[.8*r,.1,.12,.4],[1.7*r,.02,.02,-.4]],{hard:!1,sides:10}),e*.8,0,i,0,e*(Math.PI/2+s),0);n.add(It([[-1.1,.02,.02,0,.12*e],[-.5,.11,.1,0,.36*e],[0,.14,.12,0,.2*e]],{hard:!1,sides:10}),e*.12,0,-1.5),n.skin("#fff",ze).add(Ee(.16,14),e*.33,.3,-1.38).add(Ee(.08,10),e*.16,.42,-1.2),n.skin("#cfe6a0",{m:.4,r:.12,l:1}).add(Ye([[.2,0],[1.9,.5],[2.3,1.3],[1.7,1.7],[.5,.7]].map(([i,s])=>[i*e,s]),.03,.02),0,.72,-.2)}),n.done()},twin(){let n=new Zt;n.skin("#51486a",ie).add(new Tn(1.05,1.2,.6,8),0,0,0,0,.39,0).add(It([[-1.6,.35,.22],[-1,.55,.35],[1,.55,.35],[1.7,.35,.22]])),n.skin("#d08a2a",ge).add(new Tn(.78,.86,.72,8),0,.02,0,0,.39,0),n.skin(en,Ve).add(Hn(.6,.08,28),0,.42,0).skin("#fff",ze).add(new Tn(.46,.46,.1,24),0,.38,0),n.skin("#c47a3c",{m:1,r:.25});for(let t=0;t<4;t++)n.add(new An(.3-t*.03,.05,8,20),0,0,-1.5-t*.16);return n.skin("#fff",ze).add(Ee(.2,16),0,0,-2.15),n.skin("#3d3650",ie).greeble(91,40,0,0,1,2.6,.32,.18),n.pair(t=>{n.skin("#51486a",ie).add(Wt(.36,.3,1.6),t*1.2,0,.1),n.skin("#fff",Ae).add(Wt(.05,.05,1.2),t*1.2,.17,.1),hn(n,t*.3,0,1.75,.2)}),n.done()},eater(){let n=new Zt;n.skin("#3b1d1a",me).add(Ee(1.35,34),0,0,0,0,0,0,1,.6,1),n.skin("#6b2f1c",me);for(let t=0;t<10;t++){let e=t/10*6.283;n.add(It([[-1.75,.02,.03],[-1.2,.17,.12,.1],[-.6,.2,.12,.5]],{hard:!1,sides:10}),0,0,0,0,e,0)}n.skin("#fff",Ae);for(let t=0;t<10;t++){let e=(t+.5)/10*6.283;n.add(Wt(.06,.05,.55),Math.sin(e)*1.05,.5,Math.cos(e)*1.05,.55,e,0)}return n.done()},halo_ring(){let n=new Zt;n.skin("#594038",ie).add(Hn(2.35,.16,72),0,0,0,0,0,0,1,1.4,1),n.skin("#d08a2a",{m:1,r:.25}).add(Hn(2.55,.05,72),0,.12,0).add(Hn(2.15,.05,72),0,.12,0);for(let t=0;t<24;t++){let e=t/24*6.283;n.skin(t%4?Mn:"#fff",t%4?ie:Ae).add(Wt(.16,.14,.3),Math.cos(e)*2.35,.2,Math.sin(e)*2.35,0,-e+Math.PI/2,0)}return n.done()},serpent(){let n=new Zt;return n.skin("#1f2a4f",me).add(It([[-2,.25,.16],[-1.4,.62,.38],[-.5,.95,.55,.04],[.4,1,.58,.04],[1.2,.6,.4]],{hard:!1,sides:28})),n.skin("#3c56a8",me).add(It([[-1.5,.14,.06,.34],[-.4,.42,.12,.52],[.7,.34,.1,.52]],{hard:!1})),n.pair(t=>{n.skin("#8fa8ff",me);for(let[e,i,s]of[[.35,1.5,.2],[.7,1.2,.5],[.05,1.3,-.1]])n.add(It([[0,.15,.13],[.6*i,.1,.1,.15],[1.2*i,.015,.015,.05]],{hard:!1,sides:10}),t*.6,.25,s,.15,t*e,0);n.skin("#1f2a4f",me).add(It([[-2.6,.02,.03,0,.3*t],[-2,.13,.1,0,.62*t],[-1.1,.2,.2,0,.72*t]],{hard:!1,sides:12})),n.skin("#fff",ze).add(Ee(.17,14),t*.5,.36,-.95,0,t*.5,0,.8,.7,1.7).add(Ee(.09,10),t*.4,.3,-1.45),n.skin("#e8edff",{m:.2,r:.2,l:1});for(let e=0;e<4;e++)n.add(new gs(.05,.24,6),t*(.12+e*.12),-.02,-2+e*.14,-Math.PI/2)}),n.done()},segment(){let n=new Zt;return n.skin("#1f2a4f",me).add(It([[-.85,.35,.28],[-.45,.72,.5],[.25,.68,.48],[.85,.32,.26]],{hard:!1,sides:22})),n.skin("#3c56a8",me).add(It([[-.5,.34,.1,.42],[.1,.5,.12,.44],[.6,.2,.08,.34]],{hard:!1})),n.pair(t=>n.skin("#8fa8ff",me).add(It([[0,.12,.1],[.5,.07,.06,.05],[1,.01,.01]],{hard:!1,sides:8}),t*.55,0,0,0,t*1,0).skin("#fff",Ae).add(Ee(.07,8),t*.5,.36,.25)),n.done()}};var Nf=[{a:"#0a0512",b:"#5a1f38",c:"#ff8a3c",sun:"#ffd9b0",rim:"#5f8cff",body:0,kind:0,at:[7,-30,0],r:15,glow:"#ff7a3a"},{a:"#030a18",b:"#12406e",c:"#8fe0ff",sun:"#e8f4ff",rim:"#7fa8ff",body:0,kind:1,at:[-8,-32,0],r:15,glow:"#7fd0ff",ring:1},{a:"#04100a",b:"#0f4a35",c:"#a8e85a",sun:"#f2ffd0",rim:"#3fd6b0",body:0,kind:2,at:[9,-33,0],r:17,glow:"#8fe070"},{a:"#080518",b:"#35206e",c:"#b07aff",sun:"#efe4ff",rim:"#ff9a4a",body:0,kind:3,at:[-6,-30,0],r:18,glow:"#a070ff"},{a:"#140503",b:"#6e1a0a",c:"#ffb04a",sun:"#ffe0b0",rim:"#ff5a2a",body:1,kind:0,at:[3,-44,0],r:17,glow:"#ff8a2a"},{a:"#02030a",b:"#141a48",c:"#6a7cff",sun:"#dfe4ff",rim:"#ff8a5a",body:2,kind:0,at:[0,-40,0],r:11,glow:"#ffae6a"}],Na=n=>new Kt(n);function Ff(n,t,e){let i=(Z,$={})=>new Pe({vertexShader:jh,fragmentShader:`varying vec2 vUv;
${Ts}
${Cf}
${Z}`,uniforms:$,depthTest:!1,depthWrite:!1}),s=(Z,$,ht)=>new qe(Z,$,{depthBuffer:!1,generateMipmaps:!0,minFilter:Xn,wrapS:ht,wrapT:ht}),r=s(1024,1024,di),a=s(1024,512,di),o=s(512,512,di),l=()=>({value:new Kt}),c=i(`uniform vec3 a, b, c; uniform float seed; void main() { vec2 p = vUv * 4. + seed * 9.; vec2 q = vec2(tfbm(p, 4.), tfbm(p + 5.2, 4.)); vec2 r = vec2(tfbm(p + q * 2.6 + 1.7, 4.), tfbm(p + q * 2.6 + 8.3, 4.)); float f = tfbm(p + r * 2.4, 4.), dust = tfbm(p * 2. + r * 3., 8.);
      vec3 col = mix(a, b, smoothstep(.28, .75, f)); col = mix(col, c, smoothstep(.55, .95, f * r.x * 2.1) * .8); col += c * pow(max(0., r.y - .45), 2.) * 2.2 * f; col *= .35 + smoothstep(.72, .3, dust) * 1.05; gl_FragColor = vec4(sqrt(col), 1.); }`,{a:l(),b:l(),c:l(),seed:{value:0}}),h=i(`uniform float kind; void main() { float lon = vUv.x * 6.28318, lat = (vUv.y - .5) * 3.14159; vec3 d = vec3(cos(lat) * cos(lon), sin(lat), cos(lat) * sin(lon)); vec3 c; float e = 0.;
      if (kind < .5) { float n = fbm3(d * 2.6 + 3.), m = fbm3(d * 7. + n * 3.), cr = abs(fbm3(d * 4.6 + 9.) - .5) + abs(fbm3(d * 11.) - .5) * .35; c = mix(vec3(.13, .07, .06), vec3(.46, .27, .19), smoothstep(.3, .7, n * .6 + m * .4)); c *= .6 + m * .7; e = smoothstep(.055, .0, cr) * smoothstep(.42, .62, n); }
      else if (kind < 1.5) { float n = fbm3(d * 3. + 1.), m = abs(fbm3(d * 8. + n * 2.) - .5) * 2.; c = mix(vec3(.20, .42, .62), vec3(.86, .95, 1.), smoothstep(.3, .7, n + (m - .3) * .3)); c = mix(c, vec3(.06, .22, .42), smoothstep(.10, .0, m) * .7); }
      else if (kind < 2.5) { float w = fbm3(d * 3.) - .5, bands = fbm(vec2(d.y * 9. + w * 2.4, 3.)), s = fbm3(vec3(d.x * 2., d.y * 14. + w * 4., d.z * 2.)); c = mix(vec3(.05, .22, .16), vec3(.62, .82, .36), smoothstep(.25, .75, bands * .6 + s * .4)); c = mix(c, vec3(.88, .95, .70), smoothstep(.62, .8, s) * .6); }
      else { float w = fbm3(d * 2.4) - .5; vec3 q = d * 3.4 + w * 3.; float s = fbm3(q + fbm3(q * 1.7) * 1.6); c = mix(vec3(.08, .05, .20), vec3(.50, .36, .78), smoothstep(.3, .72, s)); c = mix(c, vec3(.92, .84, 1.), smoothstep(.62, .82, s) * .7); e = smoothstep(.55, .75, fbm3(d * 5. + 20.)); }
      gl_FragColor = vec4(sqrt(c), 1. - e); }`,{kind:{value:0}});ns(n,i("void main() { vec2 p = vUv * 6.; float n = tfbm(p + tfbm(p + 3., 6.) * 2., 6.); gl_FragColor = vec4(n, tfbm(p * 3. + n, 18.), tnoise(p * 14., 84.), 1.); }"),o),n.setRenderTarget(null);let d={value:0},u={value:new xt(1,1)},f={value:0},m=new Ne(new kn(2,2),new Pe({depthTest:!1,depthWrite:!1,uniforms:{map:{value:r.texture},grain:{value:o.texture},scroll:d,view:u,time:e,warp:f},vertexShader:"varying vec2 vUv; void main() { vUv = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`varying vec2 vUv; uniform sampler2D map, grain; uniform float scroll, time; uniform vec2 view; ${Ts}
      float stars(vec2 p, float n) { p *= n; vec2 i = floor(p), f = fract(p) - .5; float h = hash(i); vec2 o = (vec2(hash(i + 3.1), hash(i + 7.7)) - .5) * .7; float d = length(f - o), tw = .6 + .4 * sin(time * (1. + h * 4.) + h * 40.); return step(.86, h) * (smoothstep(.09 * h, 0., d) * 3. + exp(-d * 26.) * .7) * tw; }
      void main() { vec2 p = vUv * view * .5; vec3 a = texture2D(map, p * .42 + vec2(.3, scroll * .010 + .1)).rgb; a *= a; vec3 b = texture2D(map, p * .8 + vec2(.7, scroll * .019)).rgb; b *= b; vec3 c = a * .85 + b * .28; float veil = texture2D(grain, p * .9 + vec2(0., scroll * .035)).r; c *= .17 + veil * .40;
        float s = stars(p + vec2(0., scroll * .012), 26.) + stars(p + vec2(4., scroll * .020), 14.); c += vec3(.8, .9, 1.) * s * (.45 + .5 * veil); gl_FragColor = vec4(c, 1.); }`}));m.frustumCulled=!1,m.renderOrder=-10,t.add(m);let x=new D(-.55,.62,-.56).normalize(),g={map:{value:a.texture},grain:{value:o.texture},time:e,sun:{value:x},sunColor:l(),glow:l(),body:{value:0},kind:{value:0},storm:{value:0}},p=new Ne(new Pi(1,72,48),new Pe({uniforms:g,vertexShader:"varying vec3 vN, vW; varying vec2 vUv; void main() { vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vN, vW; varying vec2 vUv; uniform sampler2D map, grain; uniform vec3 sun, sunColor, glow; uniform float time, body, kind, storm; void main() { vec3 n = normalize(vN), v = normalize(cameraPosition - vW); float f = 1. - max(dot(n, v), 0.); vec3 c;
      if (body > .5) { vec2 u = vUv * vec2(5., 2.6); float a = texture2D(grain, u + time * .006).r, b = texture2D(grain, u * 1.9 - time * .009).g, g = a * .6 + b * .5; c = mix(vec3(.85, .16, .02), vec3(1.9, .85, .2), smoothstep(.35, .75, g)); c = mix(c, vec3(2.6, 1.9, 1.0), smoothstep(.62, .82, g)); c *= mix(1., .55, smoothstep(.0, .35, .44 - g)); c = c * (1. - f * .45) + vec3(1.6, .5, .08) * pow(f, 3.); }
      else { vec2 e = vec2(1. / 1024., 1. / 512.); vec4 t = texture2D(map, vUv); float l0 = dot(t.rgb, vec3(.33)), lx = dot(texture2D(map, vUv + vec2(e.x * 1.5, 0.)).rgb, vec3(.33)) - l0, ly = dot(texture2D(map, vUv + vec2(0., e.y * 1.5)).rgb, vec3(.33)) - l0; vec3 tx = normalize(cross(vec3(0., 1., .001), n)), ty = cross(n, tx); vec3 nn = normalize(n - (tx * lx + ty * ly) * 3.2); float day = max(dot(nn, sun), 0.), soft = smoothstep(-.12, .3, dot(n, sun));
        c = t.rgb * t.rgb * sunColor * (day * 1.55 + .025); if (kind < .5) c += vec3(2.2, .55, .08) * (1. - t.a) * (.6 + .4 * sin(time * .7 + vUv.x * 40.)); if (kind > 2.5) c += vec3(1.2, 1., 2.) * (1. - t.a) * storm * (1. - soft * .6); c += glow * (pow(f, 2.6) * .9 + .05) * (soft + .06); }
      c *= body > .5 ? .25 : .38; gl_FragColor = vec4(c, 1.); }`}));p.renderOrder=-8,p.material.depthWrite=!1,t.add(p);let M=new Ne(new kn(1,1),new Pe({transparent:!0,depthWrite:!1,blending:Li,uniforms:{glow:g.glow,body:g.body,time:e,grain:g.grain,sun:g.sun},vertexShader:"varying vec2 vP; void main() { vP = position.xy * 2.; vec4 m = modelViewMatrix * vec4(0., 0., 0., 1.); m.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 vP; uniform vec3 glow, sun; uniform float body, time; uniform sampler2D grain; void main() { float d = length(vP) * 1.6, a = atan(vP.y, vP.x); float side = body > .5 ? 1. : clamp(dot(normalize(vP), normalize(vec2(sun.x, -sun.z))) * .7 + .4, 0., 1.);
      float ray = body > .5 ? .6 + texture2D(grain, vec2(a * .8, d * .35 - time * .02)).r * .9 : 1.; float o = exp(-max(d - 1., 0.) * (body > .5 ? 4.2 : 13.)) * smoothstep(.9, 1., d) * smoothstep(1.6, 1.25, d); gl_FragColor = vec4(glow * o * side * ray * (body > .5 ? .9 : .4), 1.); }`}));M.renderOrder=-9,t.add(M);let E=new Ne(new fa(1.35,2.3,128,1),new Pe({transparent:!0,depthWrite:!1,side:Rn,uniforms:{grain:g.grain,sunColor:g.sunColor},vertexShader:"varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec3 vP; uniform sampler2D grain; uniform vec3 sunColor; void main() { float r = (length(vP) - 1.35) / .95; float b = texture2D(grain, vec2(r * 1.7, .3)).r * .65 + texture2D(grain, vec2(r * 7., .7)).b * .5; float a = smoothstep(.0, .06, r) * smoothstep(1., .9, r) * smoothstep(.3, .75, b); float shade = smoothstep(-.95, -.4, dot(normalize(vP.xy), vec2(-.6, .8))); gl_FragColor = vec4(sunColor * vec3(.62, .78, .92) * (.35 + b * .6) * shade, a * .75); }"}));E.renderOrder=-7,t.add(E);let y=new Ne(new kn(1,1),new Pe({transparent:!0,depthWrite:!1,blending:dr,blendSrc:fr,blendDst:Ms,uniforms:{grain:g.grain,time:e},vertexShader:M.material.vertexShader,fragmentShader:`varying vec2 vP; uniform sampler2D grain; uniform float time; vec3 disc(vec2 p, float r0, float r1) { float r = length(p), a = atan(p.y, p.x), k = (r - r0) / (r1 - r0); if (k < 0. || k > 1.) return vec3(0.); float n = texture2D(grain, vec2(a * .477 + time * .05 / (r + .1), r * 2.6)).r * .7 + texture2D(grain, vec2(a * .95 + time * .09 / (r + .1), r * 7.)).g * .5; float beam = 1. + .75 * sin(a + 2.6); vec3 c = mix(vec3(2.6, 2.0, 1.4), vec3(1.5, .35, .06), smoothstep(0., .55, k)); return c * smoothstep(.0, .05, k) * pow(1. - k, 1.4) * smoothstep(.3, .9, n) * beam * 1.5; }
      void main() { float c = cos(.35), s = sin(.35); vec2 p = mat2(c, -s, s, c) * vP; float r = length(p); vec3 col = disc(p, .235, .42) * .85; vec2 q = vec2(p.x, p.y * 3.1); vec3 front = disc(q, .27, .98); float shadow = smoothstep(.232, .222, r); float hide = p.y > 0. ? smoothstep(.22, .24, r) : 1.; col = col * (1. - shadow) + front * hide; col += vec3(2.2, 1.7, 1.2) * exp(-abs(r - .234) * 120.) + vec3(.35, .22, .5) * exp(-r * 4.5) * (1. - shadow) * .7; col *= smoothstep(1., .8, r); gl_FragColor = vec4(col * .28, shadow * (1. - step(.05, dot(front * hide, vec3(1.))) * .5)); }`}));y.renderOrder=-8,t.add(y);let S=260,w=new vs,P=new kn(1,1);w.index=P.index,w.setAttribute("position",P.attributes.position),w.setAttribute("s",new On(Float32Array.from({length:S*4},Math.random),4)),w.instanceCount=S;let _={value:new xt(12,12)},T=new Ne(w,new Pe({transparent:!0,depthWrite:!1,blending:Li,uniforms:{scroll:d,span:_,warp:f,glow:g.glow},vertexShader:"attribute vec4 s; uniform float scroll, warp; uniform vec2 span; varying vec2 vP; varying float vA; void main() { float depth = mix(-14., 2.5, s.y * s.y), sp = mix(.35, 1.5, s.y); float z = (fract(s.z + scroll * sp / (span.y * 3.)) - .5) * span.y * 3.; float x = (s.x - .5) * span.x * 3.; vP = position.xy * 2.; vA = (.25 + s.w * .6) * (.6 + warp); vec3 p = vec3(x + position.x * .045, depth, z + position.y * (.25 + sp * .55) * (1. + warp * 9.)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:"varying vec2 vP; varying float vA; uniform vec3 glow; void main() { float a = (1. - abs(vP.x)) * (1. - vP.y * vP.y); gl_FragColor = vec4(mix(vec3(.7, .85, 1.), glow, .35) * a * vA * .8, 1.); }"}));T.frustumCulled=!1,T.renderOrder=-5,t.add(T);let L=new yr(n),F=null,N=Nf[0],W=0,B=3;function V(Z){let $=new ps,ht=new Pe({side:cn,uniforms:{a:{value:Na(Z.a)},b:{value:Na(Z.b)},c:{value:Na(Z.c)},sun:{value:Na(Z.sun)},rim:{value:Na(Z.rim)}},vertexShader:"varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vD; uniform vec3 a, b, c, sun, rim; ${Ts} void main() { vec3 d = normalize(vD); float n = fbm3(d * 2.2 + 4.); vec3 o = mix(a * 2., b * 1.4, smoothstep(.3, .7, n)) + c * smoothstep(.55, .8, n) * .5; o += b * .5 * (.5 + .5 * d.y); o += sun * (smoothstep(.93, .97, dot(d, normalize(vec3(-.55, .62, -.56)))) * 9. + smoothstep(.55, 1., dot(d, normalize(vec3(-.2, 1., .15)))) * .9); o += rim * smoothstep(.80, .95, dot(d, normalize(vec3(.85, .25, .45)))) * 3.; o += sun * smoothstep(.05, .0, abs(d.y - .55)) * step(.3, d.z) * .9; gl_FragColor = vec4(o, 1.); }`}),Q=new Ne(new Pi(10,32,20),ht);$.add(Q);let st=L.fromScene($,0,.1,50);return Q.geometry.dispose(),ht.dispose(),st}return{get sky(){return N},warp:f,sunDir:x,flash:()=>W,set(Z){N=Nf[Z];let $=c.uniforms;$.a.value.set(N.a),$.b.value.set(N.b),$.c.value.set(N.c),$.seed.value=Z+1,ns(n,c,r),h.uniforms.kind.value=N.kind,N.body===0&&ns(n,h,a),n.setRenderTarget(null),g.sunColor.value.set(N.sun),g.glow.value.set(N.glow),g.body.value=N.body,g.kind.value=N.body===0?N.kind:9,F?.dispose(),F=V(N),t.environment=F.texture,p.visible=N.body<2,M.visible=N.body<2,E.visible=!!N.ring,y.visible=N.body===2},update(Z,$,ht,Q,st,lt){d.value+=Z*lt,u.value.set($,1).multiplyScalar($<1?1.35:1),_.value.set(Q,st);let Ct=$>1,St=Ct?1:.72,oe=N.at[0]*(Ct?1.7:.55),ne=(-.75+ht*.95)*(Ct?16:24),Pt=N.at[1];p.position.set(oe,Pt,ne),p.scale.setScalar(N.r*St),p.rotation.set(1.2,e.value*.012,0),M.position.copy(p.position),M.scale.setScalar(N.r*St*2*1.6),E.position.copy(p.position),E.scale.setScalar(N.r*St),E.rotation.set(-1.15,.35,0),y.position.set(0,Pt,ne*.6-4),y.scale.setScalar(N.r*St*5.4),N.kind===3&&N.body===0&&(B-=Z,B<0&&(B=1.2+Math.random()*4,W=1)),W=Math.max(0,W-Z*2.6),g.storm.value=W*(.6+.4*Math.sin(e.value*70))}}}var ue=512;function Bf(n,t,e){let i=new Uint8Array(ue*ue*4),s=(a,o)=>n[(o+ue)%ue*ue+(a+ue)%ue];for(let a=0;a<ue;a++)for(let o=0;o<ue;o++){let l=a*ue+o,c=(s(o+1,a)-s(o-1,a))*e,h=(s(o,a+1)-s(o,a-1))*e;i[l*4]=Math.max(0,Math.min(255,128+c*127)),i[l*4+1]=Math.max(0,Math.min(255,128+h*127)),i[l*4+2]=Math.max(0,Math.min(255,n[l]*255)),i[l*4+3]=Math.max(0,Math.min(255,t[l]*255))}let r=new ms(i,ue,ue);return r.wrapS=r.wrapT=di,r.magFilter=je,r.minFilter=Xn,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}function Fa(n,t){let e=Float32Array.from({length:t*t},n),i=new Float32Array(ue*ue),s=r=>r*r*(3-2*r);for(let r=0;r<ue;r++){let a=r/ue*t,o=a|0,l=s(a-o);for(let c=0;c<ue;c++){let h=c/ue*t,d=h|0,u=s(h-d),f=e[o*t+d],m=e[o*t+(d+1)%t],x=e[(o+1)%t*t+d],g=e[(o+1)%t*t+(d+1)%t];i[r*ue+c]=(f+(m-f)*u)*(1-l)+(x+(g-x)*u)*l}}return i}function D_(){let n=zi(77),t=new Float32Array(ue*ue).fill(.5),e=new Float32Array(ue*ue),i=Fa(n,9),s=Fa(n,64),r=(o,l,c,h,d)=>{for(let u=Math.max(0,l|0);u<Math.min(ue,l+h);u++)for(let f=Math.max(0,o|0);f<Math.min(ue,o+c);f++)d(u*ue+f,f-o,u-l)},a=(o,l,c,h,d)=>{if(d>0&&(c>60||h>60)&&(d>3||n()<.85)){let x=.3+Math.floor(n()*5)*.1;c>h*(.7+n()*.6)?(a(o,l,c*x,h,d-1),a(o+c*x,l,c-c*x,h,d-1)):(a(o,l,c,h*x,d-1),a(o,l+h*x,c,h-h*x,d-1));return}let u=.42+n()*.2,f=n();r(o,l,c,h,(x,g,p)=>{let M=Math.min(g,p,c-g,h-p);t[x]=M<1.6?.12:M<3.4?u-.08:u,e[x]=f});let m=n();if(m<.2&&c>30&&h>30)for(let x=0;x<5;x++)r(o+c*.2,l+h*(.24+x*.11),c*.6,4,g=>{t[g]=.16,e[g]=.05});else m<.34&&c>34&&h>34&&r(o+c*.25,l+h*.25,c*.5,h*.5,(x,g,p)=>{t[x]=Math.min(g,p,c*.5-g,h*.5-p)<2?.2:u+.16,e[x]=1-f});if(c>20&&h>20)for(let[x,g]of[[7,7],[c-9,7],[7,h-9],[c-9,h-9]])r(o+x,l+g,3,3,p=>{t[p]=u+.22})};a(0,0,ue,ue,9);for(let o=0;o<t.length;o++)e[o]=e[o]*.5+i[o]*.4+s[o]*.1,t[o]+=(s[o]-.5)*.02;return Bf(t,e,1.5)}function U_(){let n=zi(12),t=15,e=Array.from({length:t*t},()=>[n()*.8+.1,n()*.8+.1,n()]),i=new Float32Array(ue*ue),s=new Float32Array(ue*ue),r=Fa(n,12),a=Fa(n,40),o=Fa(n,110);for(let l=0;l<ue;l++)for(let c=0;c<ue;c++){let h=l*ue+c,d=c/ue*t+(r[h]-.5)*1.1,u=l/ue*t+(r[h*7%r.length]-.5)*.1,f=9,m=9,x=0,g=Math.floor(d),p=Math.floor(u);for(let E=-1;E<=1;E++)for(let y=-1;y<=1;y++){let S=e[(p+E+t)%t*t+(g+y+t)%t],w=Math.hypot(g+y+S[0]-d,p+E+S[1]-u);w<f?(m=f,f=w,x=S[2]):w<m&&(m=w)}let M=Math.min(1,(m-f)*3.2);i[h]=.25+M*.38+a[h]*.16+o[h]*.1,s[h]=x*.35+r[h]*.4+M*.2}return Bf(i,s,1.7)}function kf(){let n={plates:{value:D_()},shell:{value:U_()},rimPower:{value:1}},t=new pa({vertexColors:!0,metalness:1,roughness:1});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 surf, fx, tint; varying vec4 vSurf, vFx, vTint; varying vec3 vOP, vON; varying mat3 vM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSurf = surf; vFx = fx; vTint = tint; vOP = position * tint.w; vON = normal; vM = normalMatrix * mat3(instanceMatrix);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vSurf, vFx, vTint; varying vec3 vOP, vON; varying mat3 vM; uniform sampler2D plates, shell; uniform float rimPower;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 ob = normalize(vON), an = abs(ob); vec2 pu; int ax = 0; if (an.y >= an.x && an.y >= an.z) { pu = vOP.xz; ax = 1; } else if (an.x > an.z) { pu = vOP.zy; } else { pu = vOP.xy; ax = 2; }
        float life = min(vSurf.w, 1.), rocky = step(1.5, vSurf.w); vec4 tx = mix(texture2D(plates, pu * .8), texture2D(shell, pu * mix(.9, .45, rocky)), life);
        vec2 sl = (tx.rg * 2. - 1.) * mix(.55, .75 + rocky * .5, life) * (1. - step(.5, vSurf.z)); vec3 bump = ax == 1 ? vec3(sl.x, 0., sl.y) : ax == 0 ? vec3(0., sl.y, sl.x) : vec3(sl.x, sl.y, 0.);
        diffuseColor.rgb *= vTint.rgb * mix(.62 + tx.a * .75, .5 + tx.a * .85, life) * (.55 + smoothstep(.1, .45, tx.b) * .5); if (vSurf.z > .5) diffuseColor.rgb = vec3(0.);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(vSurf.y * mix(1.25 - tx.a * .5, .8 + tx.a * .5, life), .05, 1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor = vSurf.x;").replace("#include <normal_fragment_maps>","normal = normalize(vM * normalize(ob - bump)); if (dot(normal, normalize(vViewPosition)) < -.2) normal = -normal;").replace("#include <emissivemap_fragment>",`float rim = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.);
        totalEmissiveRadiance += vFx.rgb * (vSurf.z * 1.9 + rim * .55 * rimPower * (.4 + life)) + vec3(1., .92, .85) * vFx.a * (.22 + rim) * .8;`)},Object.assign(t,{rimPower:n.rimPower})}var Of=new _e,N_=new yn,F_=new En(0,0,0,"YXZ"),O_=new D,tu=new D,nc=class{constructor(t,e,i,s){let r=t.clone();this.fx=new On(new Float32Array(i*4),4),this.tint=new On(new Float32Array(i*4),4),r.setAttribute("fx",this.fx),r.setAttribute("tint",this.tint),this.mesh=new Qr(r,e,i),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.cap=i,this.n=0;for(let a of[this.fx,this.tint,this.mesh.instanceMatrix])a.setUsage(gr);s.add(this.mesh)}add(t,e,i,s=0,r=0,a=0,o=1,l=null,c=0,h=1,d=null){let u=this.n;if(u>=this.cap)return;this.n++,Array.isArray(o)?tu.set(...o):tu.setScalar(o),Of.compose(O_.set(t,e,i),N_.setFromEuler(F_.set(r,s,a,"YXZ")),tu),Of.toArray(this.mesh.instanceMatrix.array,u*16);let f=this.fx.array,m=this.tint.array;f[u*4]=l?l[0]:1,f[u*4+1]=l?l[1]:1,f[u*4+2]=l?l[2]:1,f[u*4+3]=c,m[u*4]=d?d[0]:1,m[u*4+1]=d?d[1]:1,m[u*4+2]=d?d[2]:1,m[u*4+3]=h}flush(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n)for(let t of[this.fx,this.tint,this.mesh.instanceMatrix])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0;this.n=0}};var zf=[{dpr:2,pixels:32e5,samples:4,shadow:2048},{dpr:2,pixels:16e5,samples:4,shadow:2048},{dpr:1.75,pixels:95e4,samples:2,shadow:1024},{dpr:1.25,pixels:55e4,samples:0,shadow:0}],B_=22,eu=34,ri=(n,t=1)=>{let e=new Kt(n);return[e.r*t,e.g*t,e.b*t]},$e=Object.fromEntries(Object.entries(bi).map(([n,t])=>[n,ri(t.color)])),si=Object.fromEntries(Object.entries(Pr).map(([n,t])=>[n,ri(t.color)])),ic=Object.fromEntries(Object.entries({dart:"#ff4fa8",wasp:"#ffc42e",gunner:"#ff5a5a",kami:"#ff3018",rock:"#000000",pebble:"#000000",mine:"#ff2a2a",lancer:"#38ccff",jelly:"#4dffa0",blob:"#4dffa0",warden:"#6fa4ff",corvette:"#ff6a4a",hauler:"#ffe08a",missile:"#ff5030"}).map(([n,t])=>[n,ri(t)])),Hf=["#ff4a2a","#4ac8ff","#a8ff3a","#c07aff","#ff9a2a","#6a86ff"].map(n=>ri(n)),As=ri("#ff1f4f"),k_=ri("#ff3fb0"),Ui=[1,1,1],Ze=ri("#ff8a2a",1.5),Rs=ri("#59c8ff"),nu=ri("#ffc23a"),_i=ri("#ff2a3a"),z_={sparrow:"#4ab8ff",manta:"#ffc04a",needle:"#ff5a7a",anvil:"#ff8a2a",halo:"#c59aff"},H_={sparrow:[[-.17,.92,.2],[.17,.92,.2]],manta:[[-.32,.72,.22],[.32,.72,.22]],needle:[[-.27,1.05,.16],[.27,1.05,.16],[0,1.08,.22]],anvil:[[-.62,.88,.26],[.62,.88,.26],[-.2,.9,.22],[.2,.9,.22]],halo:[[-.13,.72,.16],[.13,.72,.16]]},V_={gunship:.55,cruiser:.62,carrier:.62,pincer:.68,breaker:.62,queen:.66,twins:.1,eater:.75,serpent:.55};function Vf(n,t){let e;try{e=new Kl({canvas:n,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"})}catch{return null}if(!e.extensions.has("EXT_color_buffer_float")&&!e.extensions.has("EXT_color_buffer_half_float"))return e.dispose(),null;e.toneMapping=Ma,e.toneMappingExposure=1.08,e.shadowMap.type=_s,e.setPixelRatio(1),e.info.autoReset=!1;let i={value:0},s={value:1},r=new ps,a=new ln(eu,1,.5,160),o=If(e),l=Ff(e,r,i),c=kf();r.environmentIntensity=.7;let h=new cr("#fff",2.7),d=new cr("#88f",1.5),u=new _a("#ff9a4a",0,14,1.6);h.position.set(-7,11,-6),d.position.set(9,3.5,7),h.shadow.bias=-8e-4,h.shadow.normalBias=.025,h.shadow.radius=2.5,r.add(h,d,u,h.target);let f={},m={gat:40,fan:40,rocket:40,lance:40,arc:40,orb:40,plate:40,mount:30,strut:30,scrap:90,shard:140,rock:60,dart:60,blob:50,wasp:50,missile:40,segment:12,socket:12},x=A=>f[A]||(f[A]=new nc(Qh[A](),c,m[A]||16,r)),g=new br(500,r,{order:1,time:i}),p=new br(700,r,{order:5,time:i}),M=new br(700,r,{order:8,depth:!1,time:i}),E=new tc(t?900:1600,r,i,s),y=1,S=1,w=t?1:0,P=!1,_=!1,T=1,L=8,F=7.2,N=30,W=0,B=()=>(S>y?67:60)*Math.PI/180;n.addEventListener("webglcontextlost",A=>{A.preventDefault(),_=!0});function V(){let A=zf[w],O=Math.min(window.devicePixelRatio||1,A.dpr);O*=Math.min(1,Math.sqrt(A.pixels/(y*S*O*O)));let J=Math.max(2,Math.round(y*O)),z=Math.max(2,Math.round(S*O));e.setSize(J,z,!1),o.resize(J,z,A.samples),T=z;let C=A.shadow>0;e.shadowMap.enabled!==C&&(e.shadowMap.enabled=C,c.needsUpdate=!0),h.castShadow=C,C&&h.shadow.mapSize.x!==A.shadow&&(h.shadow.mapSize.set(A.shadow,A.shadow),h.shadow.map?.dispose(),h.shadow.map=null)}let Z=new ya,$=new Fn(new D(0,1,0),0),ht=new D,Q=new xt,st=(A,O)=>(Z.setFromCamera(Q.set(A,O),a),Z.ray.intersectPlane($,ht)||ht);function lt(){a.fov=eu,a.aspect=y/S,a.clearViewOffset();let A=B();a.position.set(0,Math.sin(A),Math.cos(A)),a.up.set(0,1,0),a.lookAt(0,0,0),a.updateMatrixWorld(),a.updateProjectionMatrix();let O=st(0,1).z,J=st(0,-1).z,z=st(1,-1).x;N=Math.max(8/((J-O)/2),4.8/z),L=Math.min(11.5,z*N);let C=(J-O)/2*N;F=Math.min(10.8,C),W=-(J+O)/2*N-(C-F);let ot=h.shadow.camera;Object.assign(ot,{left:-L-2,right:L+2,top:F+2,bottom:-F-2,near:1,far:34}),ot.updateProjectionMatrix()}let Ct=[],St=[],oe=[],ne=[],Pt=0,tt=0,rt=0,wt=0,Xt=90,At=A=>{Ct.length>Xt&&Ct.shift(),Ct.push({t:0,...A})},Nt=(A,O,J,z,C=.45,ot=0)=>At({k:$t.RING,x:A,y:O,r:J,c:z,life:C,t:-ot}),ce=(A,O,J,z=Ze,C=.7,ot=0,I=.4)=>At({k:$t.FIRE,x:A,y:O,r:J,c:z,life:C,t:-ot,up:I,a:Math.random()*6.28,s:Math.random()}),it=(A,O,J,z,C=.2,ot=1)=>At({k:$t.GLOW,x:A,y:O,r:J,c:z,life:C,p:ot}),dt=(A,O,J,z,C=1,ot=Ui)=>{for(let I=0;I<J&&St.length<130;I++){let K=Math.random()*6.28,G=z*(.4+Math.random());St.push({x:A,y:O,h:.2,vx:Math.cos(K)*G,vy:Math.sin(K)*G,vh:(Math.random()-.4)*z,a:[Math.random()*6,Math.random()*6,Math.random()*6],w:Math.random()*9-4.5,s:C*(.4+Math.random()*.9),t:0,life:.9+Math.random()*.8,c:ot})}},ft=(A,O,J,z=Ze)=>{if(ce(A,O,J*3.1,z,.55+J*.22),J>.6)for(let C=0;C<3;C++){let ot=Math.random()*6.28;ce(A+Math.cos(ot)*J*.7,O+Math.sin(ot)*J*.7,J*1.9,z,.5+Math.random()*.4,.05+C*.06)}it(A,O,J*7,z,.22,1.2),Nt(A,O,J*4.4,z,.4),E.burst(A,-O,z.map(C=>C*1.5),Math.round(10+J*14),6+J*3,.13,.55),u.position.set(A,1.8,-O),u.intensity=Math.max(u.intensity,60*J),u.color.setRGB(...z)};function mt(A,O){let[J,z,C,ot,I]=A;switch(J){case"spark":{let K=ot==="main"||ot==="heavy"?Rs:$e[ot]||Rs;E.burst(z,-C,K.map(G=>G*1.4),3,4.5,.09,.28),it(z,C,.7,K,.09,.9);break}case"clank":Math.random()<.4&&(E.burst(z,-C,[1.6,1.6,1.8],2,5,.07,.2),it(z,C,.6,Ui,.08,.6));break;case"burst":{let K=$e[I]||Rs;Nt(z,C,ot*1.7,K,.3),I==="rocket"||I==="heavy"?ce(z,C,ot*1.7,Ze,.4):(it(z,C,ot*3,K,.25,1),E.burst(z,-C,K,10,6,.14,.4));break}case"boom":{let K=ic[I]||Ze;I==="rock"||I==="pebble"?(dt(z,C,I==="rock"?9:4,4,1.4,[1.2,.9,.75]),ce(z,C,ot*2.2,[.5,.36,.28],.5),E.burst(z,-C,[.8,.6,.45],12,5,.1,.5)):I==="jelly"||I==="blob"?(it(z,C,ot*5,K,.3,1.2),Nt(z,C,ot*4,K,.4),E.burst(z,-C,K.map(G=>G*1.4),24,7,.2,.6)):(ft(z,C,ot,[.65*Ze[0]+.35*K[0],.65*Ze[1]+.35*K[1],.65*Ze[2]+.35*K[2]]),dt(z,C,Math.round(3+ot*5),5,.8+ot*.4)),ot>.9&&(Pt=Math.max(Pt,.25*ot));break}case"bolt":{let K=$e[z],[G,ut]=Dr[C];At({k:$t.RING,x:O.p.x+G,y:O.p.y+ut,r:3,c:K,life:.35,t:0}),it(O.p.x+G,O.p.y+ut,3,K,.25,1.4),E.burst(O.p.x+G,-O.p.y-ut,K.map(pt=>pt*1.6),22,5,.13,.45);break}case"lost":ft(z,C,.5),dt(z,C,6,6,.9),Pt=Math.max(Pt,.35),rt=Math.max(rt,.35);break;case"block":Nt(z,C,2.6,Rs,.3),E.burst(z,-C,Rs,16,6,.12,.35),Pt=Math.max(Pt,.15);break;case"hurt":ft(z,C,.7,_i),Pt=Math.max(Pt,.7),rt=1,Nt(z,C,8,_i,.5);break;case"dead":for(let K=0;K<7;K++)ce(z+(Math.random()-.5)*1.6,C+(Math.random()-.5)*1.6,2.6,Ze,.9,K*.09);ft(z,C,1.7),dt(z,C,26,8,1.3),Pt=1.1;break;case"nova":Nt(z,C,44,si.nova,.8),Nt(z,C,32,Ui,.6,.06),it(z,C,26,si.nova,.5,1),tt=.7,Pt=Math.max(Pt,.6),E.burst(z,-C,si.nova.map(K=>K*1.5),90,22,.2,.9);break;case"gunoff":{ft(z,C,1.3);let K=$e[ot];Nt(z,C,9,K,.55),dt(z,C,14,7,1.4),Pt=Math.max(Pt,.6),tt=.2;break}case"break":dt(z,C,10,6,1.4),Nt(z,C,4,si.shield,.35);break;case"open":Nt(z,C,16,Ui,.6),it(z,C,14,Ui,.4,.8),Pt=Math.max(Pt,.7),dt(z,C,16,8,1.6);break;case"slam":Pt=Math.max(Pt,.8),Nt(z,C,8,_i,.45),E.burst(z,-C,Ze,40,10,.16,.5);break;case"bossboom":ft(z,C,1.1+Math.random()*.6),Pt=Math.max(Pt,.4);break;case"bossdown":tt=.5,Pt=.8,Nt(z,C,14,Ui,.6);break;case"bossgone":for(let K=0;K<9;K++)ce(z+(Math.random()-.5)*5,C+(Math.random()-.5)*4,6,Ze,1.3,K*.05);ft(z,C,3.2),Nt(z,C,40,Ze,1.1),Nt(z,C,26,Ui,.8,.1),dt(z,C,60,12,2.2),tt=1,Pt=1.5,E.burst(z,-C,Ze,160,20,.22,1.2);break;case"zap":for(let K=1;K<z.length;K++)oe.push({a:z[K-1],b:z[K],t:0,s:Math.random()});for(let[K,G]of z.slice(1))it(K,G,1.6,$e.arc,.12,1.2);break;case"fizz":it(z,C,.8,As,.18,1);break;case"scrap":E.burst(z,-C,nu,4,3,.09,.3);break;case"cap":Nt(C,ot,5,si[z],.45),it(C,ot,4,si[z],.3,1.2),E.burst(C,-ot,si[z],26,6,.14,.5);break;case"angry":Nt(z,C,14,_i,.6),Pt=Math.max(Pt,.6);break;case"beam":Pt=Math.max(Pt,.12);break;case"spit":it(z,C,1.3,As,.1,1);break}}function Mt(A){Ct=Ct.filter(O=>(O.t+=A)<O.life);for(let O of Ct){if(O.t<0)continue;let J=O.t/O.life;O.k===$t.RING?p.add($t.RING,O.x,.25,-O.y,O.r*2,O.r*2,0,O.c,J):O.k===$t.FIRE?p.add($t.FIRE,O.x,.5+O.up*J,-O.y,O.r*(.55+J*.6),O.r*(.55+J*.6),O.a+J*.5,O.c,J,O.s):p.add($t.GLOW,O.x,.4,-O.y,O.r,O.r,0,O.c,(1-J)*O.p)}oe=oe.filter(O=>(O.t+=A)<.13);for(let O of oe){let J=O.b[0]-O.a[0],z=O.b[1]-O.a[1],C=Math.hypot(J,z);p.add($t.ZAP,(O.a[0]+O.b[0])/2,.45,-(O.a[1]+O.b[1])/2,.8,C,Math.atan2(J,z),$e.arc,1.5*(1-O.t/.16),O.s)}St=St.filter(O=>(O.t+=A)<O.life);for(let O of St){let J=Math.exp(-A*.9);O.vx*=J,O.vy*=J,O.x+=O.vx*A,O.y+=O.vy*A,O.h+=O.vh*A,O.a[0]+=O.w*A,O.a[1]+=O.w*.7*A;let z=O.t/O.life;x("shard").add(O.x,O.h,-O.y,...O.a,O.s*Math.min(1,(1-z)*3),Ze,0,1,O.c),O.s>1&&Math.random()<A*14&&E.add(O.x,O.h,-O.y,0,0,0,Ze.map(C=>C*(1-z)),.35,.13)}u.intensity*=Math.exp(-A*9)}function Gt(A,O,J,{x:z=A.x,y:C=A.y,h:ot=0,thrust:I=1,size:K=1}={}){let G=Ia.clamp(-(A.vx||0)*.034,-.55,.55),ut=A.safe>0&&!A.calm&&Math.sin(J*40)>.3?.5:0,pt=ri(z_[O]),ct=Math.cos(G),Ft=Math.sin(G);x(O).add(z,ot,-C,0,(A.vy||0)*-.012,G,K,pt,ut,1.25);for(let[gt,kt,xe]of H_[O]){let we=(1+I*.8+Math.sin(J*50+gt*9)*.12+Math.max(0,A.vy||0)*.07)*xe*4;p.add($t.FLAME,z+gt*ct,ot+.02+gt*Ft,-C+kt*K+we*.42,xe*1.25,we,0,pt,1.1,gt),p.add($t.GLOW,z+gt*ct,ot+gt*Ft,-C+kt*K,xe*3.2,xe*3.2,0,pt,.55)}A.fired>.3&&p.add($t.GLOW,z,ot+.1,-C-1,.8,.8,0,pt,A.fired*.7);let Lt={};for(let gt of A.parts){let[kt,xe]=Dr[gt.slot],we=Math.max(0,1-gt.age*3.2),Jn=.95+(gt.lvl-1)*.16+we*.9,Kn=z+kt*ct,yi=ot-.02+kt*Ft,Mi=-C-xe;x(gt.kind).add(Kn,yi+.05,Mi+gt.kick*.09,0,0,G,Jn,$e[gt.kind],Math.max(we,ut),1.4),x("mount").add(Kn,yi,Mi,0,0,G,1,null,0,1.6);let Cs=Math.sign(kt)+"|"+xe;Lt[Cs]=Math.max(Lt[Cs]||0,Math.abs(kt)),gt.kick>.55&&gt.kind!=="arc"&&p.add($t.GLOW,Kn,yi+.1,Mi-.5,.75,.75,0,$e[gt.kind],gt.kick*.9)}for(let gt in Lt){let[kt,xe]=gt.split("|").map(Number),we=.16,Jn=Lt[gt]-we,Kn=kt*(we+Jn/2);x("strut").add(z+Kn*ct,ot-.05+Kn*Ft,-C-xe+.08,kt*-.12,0,G,[Jn,1,1],null,0,1.4)}A.shield>0&&p.add($t.BUBBLE,z,ot+.2,-C,3.8,3.8,0,si.shield,.35+A.shield*.15),A.over>0&&p.add($t.GLOW,z,ot-.2,-C,5,5,0,si.over,.45+.15*Math.sin(J*20))}function Vt(A,O,J){let z=A.gun&&A.type!=="gun"?$e[A.gun]:ic[A.type],C=Math.PI,ot=A.flash,I=-C,K=Ia.clamp(-A.vx*.05,-.5,.5)*-1,G=1;switch(A.type){case"dart":case"kami":case"missile":I=-A.a,G=A.type==="dart"?1.05:1.1,A.type==="missile"&&(p.add($t.FLAME,A.x-Math.sin(A.a)*.65,.1,-(A.y-Math.cos(A.a)*.65),.28,.9,A.a,Ze,1.2,A.spin),Math.random()<.35&&E.add(A.x,.1,-A.y,0,0,0,[.5,.45,.45],.5,.16)),A.type==="kami"&&(A.state===1&&M.add($t.WARN,A.x+Math.sin(A.a)*9,.2,-(A.y+Math.cos(A.a)*9),.5,18,A.a,_i,.7),p.add($t.FLAME,A.x-Math.sin(A.a)*.9,0,-(A.y-Math.cos(A.a)*.9),.4,1.2,A.a,ic.kami,A.state===2?1.4:.6,A.spin));break;case"rock":case"pebble":x("rock").add(A.x,0,-A.y,A.a,A.a*.7+A.spin*5,A.spin,A.type==="rock"?1.05:.5,[0,0,0],ot*.6,1);return;case"mine":I=A.a,K=Math.sin(J*2+A.spin*9)*.3,G=1.15,p.add($t.GLOW,A.x,.3,-A.y,2.2,2.2,0,_i,.3+.3*Math.sin(J*9+A.spin*5));break;case"jelly":case"blob":{let ut=Math.max(0,Math.sin(A.t*3));I=-Math.atan2(A.vx,A.vy),G=[1.15-ut*.16,1.1,1.05+ut*.2],p.add($t.GLOW,A.x,0,-A.y,2.8*A.r/.8,2.8*A.r/.8,0,z,.3);break}case"hauler":I=A.side*Math.PI/2,K=0,G=.95;for(let ut of[-.2,.2])p.add($t.FLAME,A.x+A.side*1.9,0,-A.y+ut,.3,1.2,-A.side*Math.PI/2,Ze,1,ut);break;case"gunner":G=1.12,x(A.gun).add(A.x,.26,-A.y+.55,-O.toPlayer(A.x,A.y),0,0,1.45,$e[A.gun],ot,1.4),p.add($t.BEACON,A.x,.1,-A.y,2.7,2.7,0,$e[A.gun],.55);break;case"corvette":G=1.05,p.add($t.BEACON,A.x,.1,-A.y,4.4,4.4,0,$e[A.gun],.45),x(A.gun).add(A.x,.42,-A.y+.5,-O.toPlayer(A.x,A.y),0,0,1.75,$e[A.gun],ot,1.4);for(let ut of[-.27,.27])p.add($t.FLAME,A.x+ut,0,-A.y-2,.34,1.1,Math.PI,Ze,1,ut);break;case"warden":G=1.1,A.face>0&&(x("face").add(A.x,.05,-A.y,I,0,0,1.1,$e.plate,ot,1.2),p.add($t.GLOW,A.x,.2,-A.y+1,2.6,1.4,0,si.shield,.35+ot*.6));break;case"lancer":G=1.1;break}x(A.type).add(A.x,0,-A.y,I,0,K,G,z,ot,A.type==="corvette"?.9:1.2)}let Ht=0;function Jt(A,O,J,z){let C=A.s,ot=Hf[A.sector],I=A.dead?()=>(Math.random()-.5)*.16:()=>0,K=Math.max(A.core.flash*.55,...A.guns.map(gt=>gt.flash*.18)),G=(V_[A.id]||.6)*C,ut=A.angry?_i:ot;for(let gt of A.bodies){let kt=gt.x+I(),xe=gt.y+I(),we=-(Math.PI+gt.a);gt.m==="serpent"?x("serpent").add(kt,0,-xe,0+Math.PI,0,Math.sin(J)*.1,1.15*C,ut,K,.6):x(gt.m).add(kt,0,-xe,we,0,Ia.clamp(A.a,-.2,.2),C,ut,K,.55),g.add($t.GLOW,kt,-1.2,-xe-1.5*C,7*C,5*C,0,ot,.35)}if(A.def.ring&&x("halo_ring").add(A.x,.1,-A.y,A.turn,0,0,C,ut,K*.5,.5),A.id==="serpent"&&A.segs.forEach((gt,kt)=>x("segment").add(gt.x+I(),-.05,-gt.y,-gt.a,0,0,C*(1.12-kt*.055),ut,K,.6)),A.id==="twins"){let gt=A.x-A.sep+.8*C,kt=A.x+A.sep-.8*C;for(let xe of[0,1])p.add($t.ZAP,(gt+kt)/2,.4,-A.y,1.1,kt-gt,Math.PI/2,ot,.7,xe*.4+.1)}A.id==="pincer"&&A.guns.slice(0,2).forEach((gt,kt)=>{let xe=kt?1:-1,we=A.x+xe*1.7*C,Jn=A.y-.55*C,Kn=gt.x-we,yi=gt.y-Jn,Mi=Math.hypot(Kn,yi),Cs=Math.atan2(Kn,yi);x("strut").add((we+gt.x)/2,0,-(Jn+gt.y)/2,Math.PI/2-Cs,0,0,[Mi,3.6*C,2.6*C],ut,0,.8,[.75,.35,.25]),(!gt.dead||A.slamT>0)&&(x("claw").add(gt.x,0,-gt.y+.2,Math.PI,0,0,1.45*C,ut,gt.flash,.8),A.slamT>1.4&&A.slamI===kt&&M.add($t.WARN,gt.x,.2,-gt.y+8,2.4,16,0,_i,.8))}),A.warnRam&&M.add($t.WARN,A.x,.2,-A.y+9,3.2,20,0,_i,.9);for(let gt of A.guns){let kt=gt.x+I(),xe=-gt.y,we=A.id==="serpent"?.5*C:A.def.ring?.25*C:A.id==="pincer"&&gt.i<2?.35:(A.id==="twins",.42*C);if(x("socket").add(kt,we,xe,0,0,0,C*.8,null,0,1),gt.dead){Math.random()<z*16&&E.add(kt,we,xe,(Math.random()-.5)*2,2+Math.random()*2,(Math.random()-.5)*2,Math.random()<.5?Ze:[.25,.23,.24],.7,.24),Math.random()<z*2.5&&ce(gt.x,gt.y,1.4,Ze,.6);continue}let Jn=gt.gun==="lance"?Math.PI:-O.toPlayer(gt.x,gt.y);x(gt.gun).add(kt,we+.22*C,xe,Jn,0,0,1.6*C,$e[gt.gun],gt.flash*.4,1.1),gt.inv||p.add($t.BEACON,kt,we+.05,xe,2.1*C,2.1*C,0,$e[gt.gun],.8)}Ht+=((A.open?1:0)-Ht)*Math.min(1,z*5);let pt=A.core,ct=pt.r/.72*.74,Ft=A.open?A.angry?_i:Ui.map((gt,kt)=>gt*.3+ot[kt]):ot.map(gt=>gt*.3),Lt=1+Math.sin(J*(A.angry?16:7))*.05*Ht;x("core").add(pt.x+I(),G,-pt.y,J*.5,0,0,ct*.72*Lt,Ft,pt.flash,1),Ht<.95&&x("lid").add(pt.x,G+Ht*1.6,-pt.y,Ht*2,0,0,ct*.72*(1+Ht*.8)*(1-Ht*.6),ot,0,1),A.open&&(p.add($t.GLOW,pt.x,G+.4,-pt.y,4.6*C,4.6*C,0,Ft,.55+pt.flash*.4),p.add($t.BEACON,pt.x,G,-pt.y,3.5*C,3.5*C,0,Ui,.75))}function U(A,O){let J=i.value,z=A.p;z.dead||(Gt(z,A.shipId,J),M.add($t.MARK,z.x,.5,-z.y,.34,.34,0,Rs,.85));for(let C of A.en)!C.bossy&&!C.dead&&Vt(C,A,J);A.boss?Jt(A.boss,A,J,O):Ht=0;for(let C of A.shots){let ot=Math.atan2(C.vx,C.vy),I=C.kind==="main"||C.kind==="heavy",K=I?Rs:$e[C.kind],G=I?.8:.9,ut=.15;if(C.kind==="rocket")x("missile").add(C.x,.1,-C.y,-ot,0,0,.8,Ze),p.add($t.FLAME,C.x-Math.sin(ot)*.6,ut,-(C.y-Math.cos(ot)*.6),.26,1,ot,$e.rocket,1.2,C.t);else if(C.kind==="orb"){let pt=1.5+Math.sin(C.t*30)*.12;p.add($t.GLOW,C.x,ut,-C.y,pt*1.7,pt*1.7,0,K,.9),p.add($t.BOLT,C.x,ut,-C.y,pt*.8,pt*.8,C.t*9,K,1.1)}else{let pt={main:1,heavy:1.1,gat:.95,fan:.6,lance:3.8}[C.kind],ct={main:.2,heavy:.42,gat:.2,fan:.26,lance:.3}[C.kind];p.add($t.BOLT,C.x,ut,-C.y,ct,pt,ot,K,G)}}for(let C of A.bullets){let ot=C.big?C.r*2.9*(1+Math.sin(C.t*20)*.06):.52,I=C.big?k_:As;g.add($t.GLOW,C.x,.05,-C.y,ot*2.4,ot*2.4,0,I,.4),M.add($t.ORB,C.x,.3,-C.y,ot,ot,0,I,1)}for(let C of A.beams){let ot=C.x+Math.sin(C.a)*C.len/2,I=C.y+Math.cos(C.a)*C.len/2;if(C.t>C.warn){let G=Math.min(1,(C.t-C.warn)*14)*Math.min(1,Math.max(0,(C.warn+C.dur+.12-C.t)*9));M.add($t.BEAM,ot,.4,-I,C.w*3.4*(.5+G*.5),C.len,C.a,As,G),M.add($t.GLOW,C.x,.5,-C.y,3.4,3.4,0,As,G)}else{let G=C.t/C.warn;M.add($t.WARN,ot,.35,-I,C.w*2.4,C.len,C.a,As,.35+G*.8),M.add($t.GLOW,C.x,.5,-C.y,1+G*1.8,1+G*1.8,0,As,G)}}for(let C of A.items){let ot=C.life<2.5&&Math.sin(C.life*22)>.2?.25:1,I=.2+Math.sin(C.t*3)*.08;if(C.type==="scrap")x("scrap").add(C.x,I,-C.y,C.t*3,C.t*2.2,0,1.05,nu),ot===1&&g.add($t.GLOW,C.x,0,-C.y,.9,.9,0,nu,.3);else{let K=C.type==="part"?$e[C.kind]:si[C.kind];ot===1&&x(C.type==="part"?C.kind:"capsule").add(C.x,I+.2,-C.y,C.t*2.4,.45,0,C.type==="part"?1.55:1.35,K,.12,1.4),p.add($t.GLOW,C.x,0,-C.y,3.2,3.2,0,K,.4*ot),M.add($t.BEACON,C.x,.1,-C.y,2.3,2.3,C.t,K,ot),C.lvl>1&&M.add($t.RING,C.x,.1,-C.y,3.6,3.6,0,K,C.t*1.3%1)}}}let de=0,ee=0,R=2,v=0,H=16;function Y(){if(P)return;let A=performance.now(),O=A-v;if(v=A,O>400||document.hidden){de=ee=0;return}de+=O,!(++ee<20||de<1e3)&&(H=de/ee,de=ee=0,!(R-- >0)&&(R=0,H>B_&&w<zf.length-1&&(w++,R=1,V())))}let et=new D,vt=new D,_t={x:0},nt=0,at={swarm:x,get lost(){return _},get field(){return{W:L,H:F}},get info(){return{...e.info.render,level:w,ms:H}},set level(A){w=A,P=!0,V()},custom:null,sector(A){l.set(A),h.color.set(l.sky.sun),d.color.set(l.sky.rim),Ct=[],St=[],oe=[]},resize(A,O){y=A,S=O,V(),lt()},event:mt,sparks:E,boom:ft,toField(A,O){bt();let J=st(A/y*2-1,1-O/S*2);return{x:J.x,y:-J.z}},toScreen(A,O,J=0){return et.set(A,J,-O).project(a),{x:(et.x+1)/2*y,y:(1-et.y)/2*S}},warm(){for(let A of Object.keys(Qh))["serpent","segment","eater","halo_ring","twin","queen","breaker","carrier"].includes(A)===!1&&x(A);for(let A in f)f[A].flush()},draw(A,O,J){if(_)return;Y(),e.info.reset(),i.value+=A,Pt=Math.max(0,Pt-O*1.9),tt=Math.max(0,tt-O*2.4),rt=Math.max(0,rt-O*1.6);let z=J.game,C=J.speed??6;if(nt+=((z?z.gauntlet?.5:z.progress*.85:.3)-nt)*Math.min(1,O*.6),l.warp.value+=((J.warp||0)-l.warp.value)*Math.min(1,O*5),l.update(A,y/S,nt,L,F,C*(1+l.warp.value*5)),z&&U(z,A),J.hangar){let I={vx:Math.sin(i.value*.6)*5,vy:0,parts:J.parts||[],safe:0,shield:0,over:0,fired:0};Gt(I,J.ship,i.value,{x:0,y:0,thrust:.8})}if(at.custom&&at.custom(i.value,{swarm:x,low:g,mid:p,foe:M,drawPlayer:Gt,K:$t,GUN:$e,EYE:ic,BOSS_EYE:Hf}),Mt(A),J.hangar||J.cam){let I=J.cam||(()=>{let K=S>y,G=.5+Math.sin(i.value*.25)*.55,ut=K?15:9;return{eye:[Math.sin(G)*ut*.75,ut*.62,Math.cos(G)*ut*.75],look:[0,0,.1],fov:30,x:K?0:-.24,y:K?-.27:.02}})();a.clearViewOffset(),a.fov=I.fov,a.aspect=y/S,a.position.set(...I.eye),a.up.set(...I.up||[0,1,0]),a.lookAt(vt.set(...I.look)),a.setViewOffset(y,S,-(I.x||0)*y,-(I.y||0)*S,y,S),a.updateMatrixWorld()}else{bt();let I=z?z.p.x:0;if(_t.x+=(I-_t.x)*Math.min(1,O*3),a.position.x+=_t.x*.06,a.lookAt(_t.x*.045,0,W),Pt>0){let K=Pt*Pt*.35+Pt*.05;a.position.x+=(Math.random()-.5)*K,a.position.z+=(Math.random()-.5)*K}a.updateMatrixWorld()}s.value=T/(2*Math.tan(a.fov*Math.PI/360));for(let I in f)f[I].flush();g.flush(),p.flush(),M.flush(),E.flush();let ot=o.final;ot.flash.value=tt+l.flash()*.25,ot.hurt.value=Math.max(rt,z&&z.p.hull===1&&!z.p.dead&&z.state==="play"?.22+.1*Math.sin(i.value*5):0),ot.slow.value.setRGB(...z&&z.slow>0?[.1,.05,.22]:[0,0,0]),e.setRenderTarget(o.target),e.clear(),e.render(r,a),o.finish(i.value)}};function bt(){let A=B();a.clearViewOffset(),a.fov=eu,a.aspect=y/S,a.updateProjectionMatrix(),a.position.set(0,Math.sin(A)*N,Math.cos(A)*N+W),a.up.set(0,1,0),a.lookAt(0,0,W),a.updateMatrixWorld()}return at.sector(0),at}var te=n=>document.querySelector(n),cu=n=>{let t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstChild},Ar=matchMedia("(pointer: coarse)").matches,sc=1/60;document.body.classList.toggle("touch",Ar);var su=()=>({v:1,done:0,stars:[],scrap:0,up:{},ship:"sparrow",ships:["sparrow"],best:0,snd:1,mus:1,seen:{}}),yt=su(),Je,jt=null,Re="load",iu="map",Ba=0,ru=0,is=1,ac=0,wr=null,rc=0,au=0,ou="",hu=!1,Rr=0,Er=()=>Cu(yt),sn={hull:"",score:-1,scrap:-1,bar:-1,name:"",nova:-1},ss={},Oe={mouse:null,id:null,x:0,y:0,target:null},Cr=!1,Wf={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d"};addEventListener("keydown",n=>{Bi();let t=Wf[n.code];t&&(ss[t]=1,Oe.target=null,n.preventDefault()),n.code==="Space"&&Re==="play"&&(Cr=!0,n.preventDefault()),n.code==="KeyP"&&!n.repeat&&(Re==="play"?za():Re==="pause"&&$f()),n.code==="Enter"&&!n.repeat&&!document.activeElement?.closest?.("button")&&te("#modal:not([hidden]) .go, #menu:not([hidden]) .go")?.click()});addEventListener("keyup",n=>{let t=Wf[n.code];t&&(ss[t]=0)});addEventListener("contextmenu",n=>n.preventDefault());var oc=te("#cv");oc.addEventListener("pointerdown",n=>{if(Bi(),Re==="play"){if(n.pointerType==="mouse"){n.button===2&&(Cr=!0),Xf(n);return}if(Oe.id===null){Oe.id=n.pointerId,Oe.x=n.clientX,Oe.y=n.clientY,Oe.target={x:jt.p.x,y:jt.p.y};try{oc.setPointerCapture(n.pointerId)}catch{}}}});var Xf=n=>{let t=Je.toField(n.clientX,n.clientY);Oe.target={x:t.x,y:t.y}};addEventListener("pointermove",n=>{if(Re!=="play"||!jt)return;if(n.pointerType==="mouse"){(n.target===oc||n.buttons)&&Xf(n);return}if(n.pointerId!==Oe.id||!Oe.target)return;let t=Je.toField(Oe.x,Oe.y),e=Je.toField(n.clientX,n.clientY);Oe.x=n.clientX,Oe.y=n.clientY;let i=1.3,s=Oe.target;s.x=Math.max(-jt.W,Math.min(jt.W,s.x+(e.x-t.x)*i)),s.y=Math.max(-jt.H,Math.min(jt.H*.5,s.y+(e.y-t.y)*i)),ou==="move"&&(jt.moved=(jt.moved||0)+Math.abs(e.x-t.x))});for(let n of["pointerup","pointercancel"])addEventListener(n,t=>{t.pointerId===Oe.id&&(Oe.id=null,Oe.target=null)});var G_=()=>{let n=(ss.r||0)-(ss.l||0),t=(ss.u||0)-(ss.d||0),e=Cr;return Cr=!1,n||t?{dx:n,dy:t,nova:e}:Oe.target?{tx:Oe.target.x,ty:Oe.target.y,nova:e}:{nova:e}};te("#nova").addEventListener("pointerdown",n=>{n.stopPropagation(),Bi(),Re==="play"&&(jt.nova<1&&Me("no"),Cr=!0)});te("#bPause").onclick=()=>za();var qf=n=>{n&&Re==="play"&&za(),bu(n)};document.addEventListener("visibilitychange",()=>qf(document.hidden));window.nativeHidden=qf;window.nativeBack=()=>{if(Re==="play")za();else if(Re==="pause")te("#modal [data-a=menu]").click();else if(Re==="result")Zn("map");else return!1;return!0};addEventListener("blur",()=>{for(let n in ss)ss[n]=0;Re==="play"&&!window.filming&&za()});function Oa(n,t,e,i){let s=Je.toScreen(e,i,.5),r=cu(`<b style="left:${Math.max(70,Math.min(innerWidth-70,s.x))}px;top:${s.y}px;color:${t}"></b>`);for(r.textContent=n,te("#tags").append(r),setTimeout(()=>r.remove(),1100);te("#tags").children.length>7;)te("#tags").firstChild.remove()}function Tr(n,t="",e=2,i=!1){let s=te("#banner");s.hidden=!0,s.innerHTML="<h2></h2><p></p>",s.children[0].textContent=n,s.children[1].textContent=t,s.className=i?"warn":"",s.offsetWidth,s.hidden=!1,au=e}var W_='<svg class="hand" viewBox="0 0 24 24"><path fill="#ffb52e" d="M9 11V4.5a1.5 1.5 0 0 1 3 0V10l5.6 1.2c1 .2 1.6 1 1.5 2l-.7 5.3A3 3 0 0 1 15.400 21H11a3 3 0 0 1-2.300-1.100L4.500 15a1.400 1.400 0 0 1 2-2z"/></svg>';function ai(n,t){if(ou===n)return;ou=n;let e=te("#hint");e.hidden=!n,n&&(e.innerHTML=t)}function X_(){let n=jt;if(n.gauntlet||n.state!=="play")return ai("");let t=yt.seen;if(!t.move)if((n.moved||0)>4||n.t>7)t.move=1;else return ai("move",Ar?`${W_}Drag anywhere to fly. You fire by yourself.`:"Move with the mouse or arrow keys. You fire by yourself.");if(!t.bolt)if(n.stolen)t.bolt=1,n.boltAt=n.t;else{let e=n.en.find(s=>s.type==="gunner"&&s.y<n.H);if(n.items.find(s=>s.type==="part"))return ai("grab","Fly over the gun to bolt it on!");if(e)return ai("gun","Shoot the glowing alien to take its gun.")}if(n.boltAt&&n.t<n.boltAt+3.5)return ai("more","Now it fires for you. Collect more!");if(!t.boss&&n.boss&&n.boss.in<=0)if(n.boss.open)t.boss=1;else return ai("boss","Break off its guns, then hit the core.");if(!t.nova&&n.nova>=1){if(n.novaAt||(n.novaAt=n.t),n.t<n.novaAt+6)return ai("nova",Ar?"Nova is ready. Tap the button to clear the screen!":"Nova is ready. Press Space to clear the screen!");t.nova=1}ai("")}function q_(){let n=jt,t=n.p,e=`${t.hull}/${n.maxHull}/${t.shield}`;e!==sn.hull&&(sn.hull=e,te("#hull").innerHTML="<i></i>".repeat(Math.max(0,t.hull))+'<i class="off"></i>'.repeat(n.maxHull-Math.max(0,t.hull))+'<i class="sh"></i>'.repeat(t.shield),te("#hull").className=t.hull===1?"low":""),n.score!==sn.score&&(sn.score=n.score,te("#score").textContent=n.score.toLocaleString("en")),n.scrap!==sn.scrap&&(sn.scrap=n.scrap,te("#scrap span").textContent=n.scrap);let i=n.boss,s=i?i.name:n.gauntlet?`Boss ${n.round+1}`:`Level ${n.level+1}`,r=Math.round((i?n.bossLeft:n.gauntlet?0:n.progress)*500)/500;if(s!==sn.name&&(sn.name=s,te("#barName").textContent=s,te("#hud").classList.toggle("boss",!!i)),r!==sn.bar){sn.bar=r;for(let o of te("#bar").children)o.style.transform=`scaleX(${r})`}let a=Math.round(n.nova*100)/100;a!==sn.nova&&(a>=1&&sn.nova<1&&Me("ready"),sn.nova=a,te("#novaFill").style.strokeDashoffset=276.5*(1-a),te("#nova").classList.toggle("ready",a>=1))}function $n(n,{gauntlet:t=!1,parts:e=null,atBoss:i=!1}={}){let s=Je.field;jt=new $a({level:n,ship:yt.ship,up:yt.up,W:s.W,H:s.H,seed:Date.now()%9973+rc,gauntlet:t,parts:e,atBoss:i}),jt.fromBoss=i,Je.sector(jt.sector),Re="play",Ba=0,hu=!1,Rr=1,is=1,sn.hull=sn.name="",sn.score=sn.scrap=sn.bar=sn.nova=-1,Oe.target=Oe.id=null,Cr=!1,te("#menu").hidden=te("#modal").hidden=!0,te("#hud").hidden=!1,document.body.classList.add("fly"),bn.sector=jt.sector,bn.mode="fly",vc(),t?Tr("Boss rush","They keep coming. How many can you break?",2.4):i?Tr("Second try","Two guns to start you off",1.6):Tr(`Level ${n+1}`,Ln[jt.sector].name,1.8)}function Y_(n){let[t,e,i,s,r]=n;switch(Je.event(n,jt),t){case"shot":Me("shot",e);break;case"boom":Me("boom",s);break;case"scrap":Me("scrap",jt.scrap);break;case"bolt":Me("bolt",jt.p.parts.length),Oa(s==="up"?`${bi[e].name} level ${Math.max(...jt.p.parts.filter(a=>a.kind===e).map(a=>a.lvl))}`:`+ ${bi[e].name}`,bi[e].color,jt.p.x,jt.p.y+1.4);break;case"lost":Me("lost"),Oa(`${bi[s].name} lost`,"#ff8a8a",e,i);break;case"cap":Me("cap"),Oa(Pr[e].name,Pr[e].color,i,s+1);break;case"hurt":if(Me("hurt"),ac=.09,navigator.vibrate)try{navigator.vibrate(60)}catch{}break;case"warning":Me("warning"),Tr("Warning","A warship is coming",2.2,!0),bn.mode="boss";break;case"boss":Tr(e,"",2.4);break;case"gunoff":Me("gunoff"),ac=.07,Oa("Gun off!",bi[s].color,e,i);break;case"open":Me("open"),Oa("Core open!","#ffffff",e,i);break;case"bossdown":Me("bossboom"),bn.mode="off",is=.35,Rr=0;break;case"bossgone":Me("bossgone"),is=.5,yc();break;case"won":Me("won");break;case"dead":Me("dead"),bn.mode="off",is=.35;break;case"round":bn.mode="fly",bn.sector=jt.sector,Je.sector(jt.sector),Tr(`${e} down`,Ln[jt.sector].name,1.8);break;default:Me(t,e)}}function Yf(){let n=jt;hu=!0,_c(),ai(""),te("#banner").hidden=!0,document.body.classList.remove("fly"),yt.scrap+=n.scrap;let t=n.state==="won",e=cu('<div id="card"></div>'),i=`<div class="nums"><div><b>${n.score.toLocaleString("en")}</b>score</div><div><b>${n.stolen}</b>guns taken</div><div><b>+${n.scrap}</b>scrap</div></div>`;Re="result";let s=()=>lu()?` (${lu()})`:"";if(t){let a=n.stars,o=yt.done<=n.level,l=Math.max(0,a-(yt.stars[n.level]||0))*25;yt.scrap+=l,yt.stars[n.level]=Math.max(yt.stars[n.level]||0,a),yt.done=Math.max(yt.done,n.level+1),wr=n.p.parts.map(({kind:f,lvl:m})=>({kind:f,lvl:m})),rc=0;let c=n.level===li-1,h=l?[`New stars: +${l} scrap`]:[];if(o){for(let f of Object.values(as))f.need===yt.done&&h.push(`New ship to buy: ${f.name}`);yt.done===4&&h.push("Boss rush is open. Find it under Levels."),yt.done%4===0&&!c&&h.push(`Next sector: ${Ln[yt.done>>2].name}`)}let d=[!0,n.hullLost===0,a>1+(n.hullLost===0?1:0)||a===3],u=["Boss beaten","Hull never hit","Almost every alien shot down"];e.innerHTML=`<h2>${c?"The Rift is closed!":`Level ${n.level+1} clear`}</h2><div id="stars">${d.map((f,m)=>`<b class="${f?"on":""}" style="animation-delay:${.2+m*.22}s">\u2605</b>`).join("")}</div><div id="goals">${u.map((f,m)=>`<span class="${d[m]?"on":""}">${d[m]?"\u2605":"\u2606"} ${f}</span>`).join("")}</div>${i}${h.map(f=>`<div class="new">${f}</div>`).join("")}<button class="go">${c?"Back to the hangar":"Next level"}${c||!wr.length?"":"<small>You keep your guns</small>"}</button><div class="two"><button class="alt" data-a="up">Upgrades${s()}</button><button class="alt" data-a="again">Play again</button></div>`,d.forEach((f,m)=>f&&setTimeout(()=>Me("star",m),250+m*220)),e.querySelector(".go").onclick=()=>{Me("tap"),c?Zn("map"):$n(n.level+1,{parts:wr})},e.querySelector("[data-a=again]").onclick=()=>$n(n.level),c&&yc()}else if(n.gauntlet){let a=n.score>yt.best;a&&(yt.best=n.score),e.innerHTML=`<h2>${n.round} boss${n.round===1?"":"es"} broken</h2><p>${a?"Your best score yet!":`Best score: ${yt.best.toLocaleString("en")}`}</p>${i}<button class="go">Go again</button><div class="two"><button class="alt" data-a="up">Upgrades${s()}</button><button class="alt" data-a="menu">Hangar</button></div>`,e.querySelector(".go").onclick=()=>$n(2,{gauntlet:!0})}else{rc++,wr=null;let a=!!n.boss||n.fromBoss,o=["Guns take hits before your hull does. Keep collecting them.","Only the small bright dot on your ship can be hit.","Scrap you picked up is yours to keep. Spend it on upgrades.","Nova wipes out every shot on the screen.","A gun that is knocked off sometimes floats free. Grab it again!"];e.innerHTML=`<h2>${a?"So close!":"Ship lost"}</h2><p>${o[rc%o.length]}</p>${i}<button class="go">${a?"Retry from the boss":"Try again"}</button><div class="two"><button class="alt" data-a="up">Upgrades${s()}</button><button class="alt" data-a="${a?"again":"menu"}">${a?"Restart level":"Hangar"}</button></div>`,e.querySelector(".go").onclick=()=>{Me("tap"),$n(n.level,{atBoss:a})};let l=e.querySelector("[data-a=again]");l&&(l.onclick=()=>$n(n.level))}e.querySelector("[data-a=up]").onclick=()=>{Me("tap"),Zn("up")};let r=e.querySelector("[data-a=menu]");r&&(r.onclick=()=>{Me("tap"),Zn("map")}),te("#modal").replaceChildren(e),te("#modal").hidden=!1,te("#hud").hidden=!0,Er()}function za(){if(Re!=="play")return;Re="pause",ai(""),_c(),document.body.classList.remove("fly");let n=cu(`<div id="card"><h2>Paused</h2><p>${Ar?"Drag to fly. Tap Nova when it glows.":"Mouse or arrow keys to fly. Space for Nova. P to pause."}</p><button class="go">Carry on</button><div class="two"><button class="alt" data-a="snd"></button><button class="alt" data-a="mus"></button></div><div class="two"><button class="alt" data-a="again">Restart</button><button class="alt" data-a="menu">Hangar</button></div></div>`),t=()=>{n.querySelector("[data-a=snd]").textContent=`Sound ${yt.snd?"on":"off"}`,n.querySelector("[data-a=mus]").textContent=`Music ${yt.mus?"on":"off"}`};t();for(let i of["snd","mus"])n.querySelector(`[data-a=${i}]`).onclick=()=>{yt[i]=yt[i]?0:1,Ga(yt.snd,yt.mus),t(),Er()};let e=jt;n.querySelector(".go").onclick=$f,n.querySelector("[data-a=again]").onclick=()=>$n(e.gauntlet?2:e.level,{gauntlet:e.gauntlet}),n.querySelector("[data-a=menu]").onclick=()=>{yt.scrap+=e.scrap,Er(),Zn("map")},te("#modal").replaceChildren(n),te("#modal").hidden=!1}function $f(){Bi(),Re="play",te("#modal").hidden=!0,document.body.classList.add("fly"),Oe.target=Oe.id=null,Rr=1,vc()}var lu=()=>Object.keys(Lr).filter(n=>(yt.up[n]||0)<Lr[n].max&&Wa(n,yt.up[n]||0)<=yt.scrap).length,ka=null;function Zn(n=iu){iu=n,Re!=="menu"&&(Je.sector(Math.min(5,Math.min(yt.done,li-1)>>2)),bn.sector=Math.min(5,Math.min(yt.done,li-1)>>2),bn.mode="menu",ka=yt.ship),Re="menu",jt=null,ai(""),te("#banner").hidden=te("#hud").hidden=te("#modal").hidden=!0,te("#tags").replaceChildren(),document.body.classList.remove("fly");let t=Math.min(yt.done,li-1),e=lu(),i=te("#menu"),s=te("#page")?.scrollTop||0,r=i.dataset.t===n;i.dataset.t=n,i.hidden=!1,i.innerHTML=`<header><h1>Wreckwing</h1><div class="purse"><b></b>${yt.scrap.toLocaleString("en")}</div></header><div id="side"><nav>${[["map","Levels",0],["up","Upgrades",e],["ships","Ships",Object.entries(as).filter(([o,l])=>!yt.ships.includes(o)&&l.need<=yt.done&&l.cost<=yt.scrap).length]].map(([o,l,c])=>`<button data-t="${o}" class="${o===n?"on":""}">${l}${c?`<i>${c}</i>`:""}</button>`).join("")}</nav><div id="page"></div></div><footer><button class="go">Play<small>${yt.done>=li?"Boss rush":`Level ${t+1}`}</small></button>${["snd","mus"].map(o=>`<button class="alt icon ${yt[o]?"":"off"}" data-s="${o}" aria-label="${o==="snd"?"Sound":"Music"}"><svg viewBox="0 0 24 24" fill="currentColor"><path d="${o==="snd"?"M3 9v6h4l5 5V4L7 9zM15 8.500a5 5 0 0 1 0 7M17.500 5.500a9 9 0 0 1 0 13":"M9 18V5l12-2v13a3 3 0 1 1-2-2.800V7L11 8.600V18a3 3 0 1 1-2-2.800z"}"/></svg></button>`).join("")}</footer>`,i.querySelector(".go").onclick=()=>{Bi(),Me("tap"),yt.done>=li?$n(2,{gauntlet:!0}):$n(t,{parts:wr}),wr=null};for(let o of i.querySelectorAll("nav button"))o.onclick=()=>{Me("tap"),ka=yt.ship,Zn(o.dataset.t)};for(let o of i.querySelectorAll("[data-s]"))o.onclick=()=>{yt[o.dataset.s]=yt[o.dataset.s]?0:1,Ga(yt.snd,yt.mus),Er(),Zn(iu)};let a=te("#page");if(n==="map"){a.innerHTML=Ln.map((o,l)=>`<section class="sector"><h3>${o.name}<span>${[0,1,2,3].reduce((c,h)=>c+(yt.stars[l*4+h]||0),0)}/12 \u2605</span></h3><div>${[0,1,2,3].map(c=>{let h=l*4+c,d=yt.stars[h]||0;return`<button class="lv ${c===3?"big":""} ${h===yt.done?"now":""}" data-l="${h}" ${h>yt.done?"disabled":""}>${h+1}<small><b>${"\u2605".repeat(d)}</b>${"\u2605".repeat(3-d)}</small></button>`}).join("")}</div></section>`).join("")+`<div class="row"><div><b>Boss rush</b><p>${yt.done>=4?`Boss after boss, no end.${yt.best?` Best: ${yt.best.toLocaleString("en")}`:""}`:"Beat level 4 to open it."}</p></div><button class="alt cost plain ${yt.done>=4?"can":""}" id="rush" ${yt.done>=4?"":"disabled"}>${yt.done>=4?"Start":"Locked"}</button></div>`;for(let o of a.querySelectorAll(".lv"))o.onclick=()=>{Bi(),Me("tap"),$n(+o.dataset.l)};te("#rush").onclick=()=>{Bi(),$n(2,{gauntlet:!0})},r||a.querySelector(".now")?.closest(".sector").scrollIntoView({block:"nearest"})}if(n==="up"){a.innerHTML=Object.entries(Lr).map(([o,l])=>{let c=yt.up[o]||0,h=Wa(o,c),d=c>=l.max;return`<div class="row"><div><b>${l.name}</b><p>${l.about}</p><div class="pips">${Array.from({length:l.max},(u,f)=>`<i class="${f<c?"on":""}"></i>`).join("")}</div></div><button class="alt cost ${d?"plain":h<=yt.scrap?"can":""}" data-u="${o}" ${d?"disabled":""}>${d?"Full":h}</button></div>`}).join("");for(let o of a.querySelectorAll("[data-u]"))o.onclick=()=>{let l=o.dataset.u,c=Wa(l,yt.up[l]||0);if(c>yt.scrap)return Me("no");yt.scrap-=c,yt.up[l]=(yt.up[l]||0)+1,Me("buy"),Er(),Zn("up")}}if(n==="ships"){a.innerHTML=Object.entries(as).map(([o,l])=>{let c=yt.ships.includes(o),h=l.need<=yt.done;return`<div class="row" data-k="${o}"><div><b>${l.name}</b><p>${l.about}</p></div><button class="alt cost ${c||!h?"plain":l.cost<=yt.scrap?"can":""}" ${o===yt.ship?"disabled":""}>${o===yt.ship?"Flying":c?"Fly":h?l.cost.toLocaleString("en"):`Level ${l.need}`}</button></div>`}).join("");for(let o of a.querySelectorAll(".row")){let l=o.dataset.k,c=as[l];o.onclick=()=>{ka=l},o.querySelector("button").onclick=h=>{if(h.stopPropagation(),ka=l,yt.ships.includes(l))yt.ship=l,Me("tap");else if(c.need<=yt.done&&c.cost<=yt.scrap)yt.scrap-=c.cost,yt.ships.push(l),yt.ship=l,Me("buy");else return Me("no");Er(),Zn("ships")}}}r&&(a.scrollTop=s)}var $_=[["gat",2,0],["gat",2,1],["rocket",1,2],["rocket",1,3],["lance",1,6],["lance",1,7]].map(([n,t,e])=>({kind:n,lvl:t,slot:e,age:1,kick:0}));function Gf(){let n=innerWidth,t=innerHeight;!n||!t||(Je.resize(n,t),jt&&(jt.W=Je.field.W,jt.H=Je.field.H))}function Z_(n,t){if(ac>0)return ac-=n,0;is+=((is<1&&(jt.state==="lost"||jt.boss?.dead)?.5:1)-is)*Math.min(1,n*1.6),Rr=Math.max(0,Rr-n*.9);let e=n*is;Ba+=e;let i=0;for(;Ba>=sc&&i++<5;){Ba-=sc;let s=t();s.dx||s.dy?jt.moved=(jt.moved||0)+.15:s.tx!==void 0&&!Ar&&(jt.moved=(jt.moved||0)+Math.min(.4,Math.hypot(jt.p.vx,jt.p.vy)*sc)),jt.step(sc,s);for(let r of jt.events)Y_(r);jt.events.length=0}return i>=5&&(Ba=0),e}function Zf(n){requestAnimationFrame(Zf);let t=Math.min(.05,(n-ru)/1e3||.016);ru=n,Jf(t,G_)}function Jf(n,t){if(Re==="play"){let e=Z_(n,t);q_(),X_(),au>0&&(au-=n)<=0&&(te("#banner").hidden=!0);let i=jt,s=i.state==="won";Je.draw(e,n,{game:i,warp:s?Math.min(1,i.endT*.7):Rr,speed:i.boss?4:7}),!hu&&(s&&i.endT>1.9||i.state==="lost"&&i.endT>1.7)&&Yf()}else Re==="menu"?Je.draw(n,n,{hangar:!0,ship:ka||yt.ship,parts:$_,speed:7}):(Re==="pause"||Re==="result")&&Je.draw(Re==="result"?n*.4:0,n,{game:Re==="pause"?jt:null,warp:0,speed:6});Je.lost&&(Re="lost",te("#load").className="",te("#load p").textContent="The graphics stopped. Reload the page to carry on.")}async function J_(){if(Je=Vf(oc,Ar),!Je){te("#load p").textContent="This game needs WebGL 2. Try another browser.";return}Gf(),addEventListener("resize",Gf),Je.warm();let n=te("#sdk");await Promise.all([n&&!window.CrazyGames&&new Promise(e=>{n.addEventListener("load",e),n.addEventListener("error",e),setTimeout(e,2500)}),Promise.race([document.fonts.load("700 20px Chakra"),new Promise(e=>setTimeout(e,1200))])]);let t=await Ru();if(t&&(yt=Object.assign(su(),t)),ci.onMute=pc,ci.muted&&pc(!0),Ga(yt.snd,yt.mus),ci.onLate=e=>{e&&e.done>yt.done&&(yt=Object.assign(su(),e),Re==="menu"&&Zn())},window.filming)return window.ready?.();yt.done===0&&!yt.stars.length?$n(0):Zn("map"),requestAnimationFrame(e=>{ru=e,Zf(e),te("#load").classList.add("gone"),setTimeout(()=>te("#load").remove(),500)})}window.wreck={get view(){return Je},get game(){return jt},get save(){return yt},set save(n){yt=n},start:$n,menu:Zn,tick:Jf,botInput:Su,finish:Yf,get mode(){return Re},set mode(n){Re=n}};J_();})();
/*! For license information please see game.js.LEGAL.txt */
