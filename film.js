{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const film=$('#film'), stage=$('#stage'), END=9;      // film length, in scenes
let L=1;                                                  // 0 English, 1 Bangla (default)
try{L=+(localStorage.getItem('sunamganj-lang')??1)?1:0}catch(e){}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- Artwork drawn in code ---------- */
{ // Bridge: approaches, piers and a steel truss span
  let o='';const p=(d,c='')=>o+=`<path pathLength="1" class="${c}" d="${d}"/>`;
  p('M0 330L420 262H1180L1600 330','fat');p('M0 318L420 250H1180L1600 318','thin');
  for(const x of [90,200,310,1290,1400,1510]){const y=262+Math.abs(x-800)*.162-61;p(`M${x} ${y+10}V560`)}
  p('M420 262V570M404 570H436M1180 262V570M1164 570H1196','fat');
  p('M420 262L500 110H1100L1180 262','fat');
  for(let x=500;x<=1100;x+=75)p(`M${x} 262V110`,'thin');
  for(let i=0;i<8;i++){const x=500+i*75;p(i<4?`M${x} 110L${x+75} 262`:`M${x} 262L${x+75} 110`,'thin')}
  $('#bridge').innerHTML=`<svg viewBox="0 0 1600 580" aria-hidden="true">${o}</svg>`;
}
{ // Constellation: a dotara, the two-stringed lute of the bauls
  const P=[[26,74],[14,82],[12,93],[24,98],[36,92],[38,80],[47,51],[66,30],[80,10],[88,6],[84,15]],
  E=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,6],[6,7],[7,8],[8,9],[8,10],[5,6]];
  $('#sky').innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true">${E.map(([a,b])=>`<path pathLength="1" vector-effect="non-scaling-stroke" d="M${P[a]}L${P[b]}"/>`).join('')}${P.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?.7:1}"/>`).join('')}</svg>`+
   SINGERS.map((s,i)=>`<button class="star" data-i="${i}" style="left:${s.at[0]}%;top:${s.at[1]}%"><i></i><span></span></button>`).join('');
}
const petals=calm?[]:Array.from({length:34},(_,i)=>{const e=document.createElement('i');e.className='petal';$('#petals').append(e);
  const r=n=>{const x=Math.sin((i+1)*n)*1e4;return x-Math.floor(x)};return{e,x:r(12.9)*110,y:r(78.2),s:.5+r(37.7)*1.7,w:r(4.1)*6,v:.6+r(9.3)}});

/* ---------- Camera track ----------
   key: [scene time, x (vw), y (vh), scale, opacity, rotation]. Missing values keep 0,0,1,1,0. */
const K={
 thola:[[.42,0,104,1.12,1],[.8,0,0,1.12,1],[1.45,0,0,1.02,1],[1.85,0,106,1.12,1],[1.87,0,110,1.12,0]],
 kshade:[[.74,0,0,1,0],[.9,0,0,1,1],[1.4,0,0,1,1],[1.52,0,0,1,0]],
 tshade:[[2.05,0,0,1,0],[2.25,0,0,1,1],[2.72,0,0,1,1],[2.88,0,0,1,0]],
 amin:[[.46,34,124,.9,1],[.84,33,17,.9,1],[1.45,34,17,.95,1],[1.82,36,124,1,1],[1.85,36,130,1,0]],
 mal:[[.5,9,140,1,1,-3],[.92,8,17,1,1,0],[1.45,7,15,1.12,1,0],[1.8,4,150,1.4,1,2],[1.83,4,156,1.4,0]],
 hero:[[0,0,0,1,1],[.4,0,0,1,1],[.7,0,0,1,0]],
 haor:[[0,0,0,1.02,1],[2,0,0,1.35,1],[3.05,0,-4,1.7,1],[3.2,0,-4,1.7,0],[8.1,0,0,1.3,0],[8.35,0,0,1.2,1],[9.25,0,0,1.02,1]],
 dusk:[[8.1,0,0,1,0],[8.35,0,0,1,.8],[9.25,0,0,1,.95]],
 cloud:[[0,38,-26,1,.95],[2,20,-34,1.5,.8],[2.4,6,-44,1.8,0],[5.9,44,-22,1,0],[6.15,40,-24,1,.9],[7,30,-30,1.1,.9],[7.15,28,-30,1.1,0]],
 boat:[[0,17,22,1,1],[0.45,15,23,1.12,1],[2.15,74,40,1.9,1],[2.2,80,42,2,0]],
 t0:[[0,-66,-6,1.5,1],[1.55,-104,-4,2.6,1],[1.6,-104,-4,2.7,0]],
 t1:[[0.2,74,-4,1.7,0],[0.32,70,-4,1.65,1],[1.8,50,0,1.7,1],[2.3,56,2,2.5,1],[2.6,96,4,4.2,1],[2.65,100,4,4.3,0]],
 t2:[[0.45,-40,-1,.7,0],[1.7,-38,-1,.86,1],[2.2,-40,-2,1.3,1],[2.75,-92,-4,3.3,1],[2.8,-96,-4,3.4,0]],
 t3:[[1.7,20,3,.4,0],[1.95,20,2,.5,1],[2.5,24,0,.95,1],[3.05,78,-4,3.4,1],[3.1,84,-4,3.6,0]],
 t4:[[1.8,-10,5,.3,0],[2.05,-9,5,.36,1],[2.6,-8,2,.75,1],[3.15,-60,-10,4.6,1],[3.25,-80,-14,5.6,0]],
 fishers:[[1.85,40,14,.42,0],[2,34,15,.46,1],[2.7,4,20,.75,1],[2.95,-14,26,.95,0]],
 ibis:[[2.12,66,-10,.7,1,4],[2.5,8,-24,1,1,-4],[2.95,-74,-50,1.7,1,-10],[3,-80,-52,1.7,0,-10]],
 ibis2:[[2.05,40,-30,.8,0],[2.15,34,-31,.9,1,2],[2.85,-30,-40,1.3,1,-6],[2.95,-40,-42,1.3,0]],
 niladri:[[2.85,0,0,1.5,0],[3.12,0,0,1.32,1],[3.8,0,0,1.04,1],[4.3,0,-22,1.04,1],[4.35,0,-22,1.04,0]],
 sand:[[4,0,103,1,0],[4.2,0,0,1,1],[4.6,0,0,1,1],[4.75,0,0,1,0]],
 nshade:[[3.05,0,0,1,0],[3.25,0,0,1,1],[3.75,0,0,1,1],[3.9,0,0,1,0]],
 jadukata:[[3.75,0,103,1.12,1],[4.2,0,0,1.12,1],[4.9,0,0,1.3,1],[5.15,0,0,1.6,1],[5.2,0,0,1.6,0]],
 lady:[[3.85,20,130,.9,1,-3],[4.25,20,33,1,1,0],[4.85,4,34,1.15,1,2],[5.1,-6,46,1.4,1],[5.15,-8,50,1.4,0]],
 s1:[[4.62,66,-52,1.6,1,8],[5,14,-8,1.35,1,0],[5.2,-84,-40,2.6,1,-5],[5.24,-110,-50,3,0]],
 s2:[[4.7,-86,34,1.7,1,-6],[5,-16,8,1.3,1,0],[5.22,96,50,2.8,1,5],[5.27,120,60,3.2,0]],
 shimul:[[4.92,0,0,1.5,0],[5.05,0,0,1.42,1],[5.6,0,0,1.08,1],[5.82,0,0,1.3,1],[5.86,0,0,1.3,0]],
 sshade:[[5.02,0,0,1,0],[5.15,0,0,1,1],[5.55,0,0,1,1],[5.66,0,0,1,0]],
 avenue:[[5.58,0,0,1,0],[5.72,0,0,1.06,1],[6.02,0,-14,3.6,1],[6.1,0,-18,4.6,0]],
 white:[[5.84,0,0,1,0],[6,0,0,1,1],[6.2,0,0,1,0]],
 river:[[5.9,0,0,1,0],[6,0,0,1,1],[6.95,0,0,1,1],[7.15,0,30,1,0]],
 bridge:[[5.98,5,25,.94,0],[6.04,5,25,.95,1],[6.72,3,23,1,1],[7.05,-10,-40,2.4,1],[7.12,-12,-50,2.7,0]],
 longboat:[[6.05,-82,37,.5,1],[6.9,40,36,.62,1],[7.1,80,40,.7,0],[8.15,-84,30,.8,0],[8.25,-80,30,.8,1],[9,4,28,.86,1]],
 stars:[[6.9,0,0,1,0],[7.12,0,0,1,1],[7.95,0,-10,1.2,1],[8.1,0,-20,1.2,0]],
 sky:[[6.95,20,20,.8,0],[7.15,20,3,1,1],[7.85,20,1,1.03,1],[8.05,20,-60,1.2,0]],
};
// Where narrow screens need another composition
const NARROW={
 amin:[[.46,36,124,.62,1],[.84,35,6,.62,1],[1.45,36,6,.66,1],[1.82,40,124,.8,1],[1.85,40,130,.8,0]],
 mal:[[.5,0,140,.8,1,-3],[.92,0,22,.8,1,0],[1.45,0,21,.88,1,0],[1.8,0,150,1.1,1,2],[1.83,0,156,1.1,0]],
 s1:[[4.55,150,-52,1.6,1,8],[4.95,20,-8,1.35,1,0],[5.2,-190,-30,2.4,1,-5],[5.25,-220,-34,2.5,0]],
 s2:[[4.6,-190,34,1.7,1,-6],[4.95,-20,8,1.3,1,0],[5.22,210,40,2.6,1,5],[5.27,240,44,2.7,0]],
 bridge:[[5.98,0,19,.56,0],[6.04,0,19,.57,1],[6.72,0,17,.61,1],[7.05,-20,-40,1.8,1],[7.12,-24,-50,2,0]],
 cloud:[[0,14,-26,1,.95],[2,2,-34,1.5,.8],[2.4,-6,-44,1.8,0],[5.9,30,-4,.7,0],[6.15,26,-5,.7,.9],[7,10,-10,.8,.9],[7.15,8,-10,.8,0]],boat:[[0,8,22,.98,1],[0.45,6,23,1.05,1],[2.15,120,40,1.9,1],[2.2,130,42,2,0]],
 sky:[[6.95,0,10,.8,0],[7.15,-4,-15,1,1],[7.85,-4,-17,1.02,1],[8.05,-4,-70,1.2,0]],
 t0:[[0,-86,-6,1.3,1],[1.55,-160,-4,2.6,1],[1.6,-170,-4,2.7,0]],
 lady:[[3.85,-10,92,.9,1,-3],[4.25,4,31,1,1],[4.85,-10,28,1.1,1,2],[5.1,-120,20,1.3,1],[5.15,-130,20,1.3,0]]};
// Text: [appears, fully in, starts leaving, gone]
const X={xk:[.84,.98,1.38,1.5],x0:[-1,-.5,.3,.5],hint:[-1,-.5,.06,.18],x1:[2.12,2.27,2.72,2.86],x2:[3.2,3.35,3.72,3.86],x3:[4.12,4.25,4.56,4.68],x4:[5.12,5.24,5.54,5.64],x5:[6.2,6.34,6.72,6.86],x6:[7.12,7.26,7.8,7.94],x8:[8.37,8.6,20,21]};
const BG=[[0,[18,87,224]],[6.9,[18,87,224]],[7.15,[5,15,52]],[7.95,[5,15,52]],[8.25,[40,30,110]]];
const DARKBAR=[[4.25,5.0]];                    // light scenes need dark top bar
const HOME=[0,1.12,2.45,3.52,4.4,5.4,6.5,7.45,8.95];     // where each rail dot lands

const els=Object.fromEntries($$('#stage [data-k]').map(e=>[e.dataset.k,e]));
const mix=(a,b,t)=>a+(b-a)*t, smooth=t=>t*t*(3-2*t);
const DEF=[0,0,0,1,1,0];
function at(k,t){
  if(t<k[0][0]||t>k.at(-1)[0]){const e=t<k[0][0]?k[0]:k.at(-1);const o=DEF.map((d,i)=>e[i]??d);if(t<k[0][0]&&k[0][0]>0||t>k.at(-1)[0]&&k.at(-1)[0]<END)o[4]=0;return o}
  let i=0;while(i<k.length-2&&t>k[i+1][0])i++;
  const a=k[i],b=k[i+1],u=(t-a[0])/(b[0]-a[0]),g=n=>[a[n]??DEF[n],b[n]??DEF[n]];
  const [s0,s1]=g(3);return[t,mix(...g(1),u),mix(...g(2),u),s0*(s1/s0)**u,mix(...g(4),smooth(u)),mix(...g(5),u)];
}
const paths=(s)=>$$(s+' path');const brP=paths('#bridge'),skP=paths('#sky');
const drawn=(ps,p)=>ps.forEach((e,i)=>{const d=i/ps.length*.6;e.style.strokeDashoffset=1-Math.max(0,Math.min(1,(p-d)/.4))});
const rail=$('#rail'),bar=$('#bar');
rail.innerHTML=SCENES.map((s,i)=>`<button data-i="${i}"><i></i><span></span></button>`).join('');

let T=0,want=0,narrow=false,unit=1,vw=1,vh=1,last=-1,scene=-1,running=false;
function size(){vw=innerWidth/100;vh=stage.clientHeight/100;narrow=innerWidth<=820;if(!vh)return;unit=vh*(narrow?105:135);film.style.height=END*unit+stage.clientHeight+'px';stars();last=-1;wake()}
function stars(){const c=$('#stars'),d=Math.min(2,devicePixelRatio||1),w=c.width=innerWidth*d,h=c.height=stage.clientHeight*d,g=c.getContext('2d');
  for(let i=0;i<420;i++){const r=n=>{const x=Math.sin((i+3)*n)*1e4;return x-Math.floor(x)};g.globalAlpha=.25+r(3.3)*.75;g.fillStyle=r(5.1)>.85?'#ffd98a':'#fff';g.beginPath();g.arc(r(12.9)*w,r(78.2)*h,(.4+r(37.7)**3*1.9)*d,0,7);g.fill()}}
function draw(){
  for(const k in K){const e=els[k];if(!e)continue;let[,x,y,s,o,r]=at(narrow&&NARROW[k]||K[k],T);
    if(calm&&e.classList.contains('f')){s=1.05;}
    if(o<.004){if(e.style.visibility!=='hidden'&&e._v){e.style.visibility='hidden';e._v=0}continue}
    if(!e._v){e.style.visibility='visible';e._v=1}
    e.style.opacity=o;
    e.style.transform=e.classList.contains('f')?`translate3d(${x*vw}px,${y*vh}px,0) scale(${s})`:`translate3d(calc(-50% + ${x*vw}px),calc(-50% + ${y*vh}px),0) scale(${s}) rotate(${r}deg)`;
  }
  for(const k in X){const e=els[k],[a,b,c,d]=X[k],o=T<b?(T-a)/(b-a):T>c?1-(T-c)/(d-c):1,v=Math.max(0,Math.min(1,o));
    e.style.opacity=v;e.style.visibility=v<.01?'hidden':'visible';e.style.pointerEvents=v>.5?'auto':'none';if(!calm)e.style.transform=`translateY(${(T<b?1-v:v-1)*28}px)`}
  let i=0;while(i<BG.length-2&&T>BG[i+1][0])i++;const u=Math.max(0,Math.min(1,(T-BG[i][0])/(BG[i+1][0]-BG[i][0])));
  stage.style.backgroundColor=`rgb(${BG[i][1].map((c,n)=>Math.round(mix(c,BG[i+1][1][n],u)))})`;
  if(T>5.9&&T<7.3)drawn(brP,(T-6)/.5);
  if(T>6.9&&T<8.2)drawn(skP,(T-7.05)/.35);
  const pt=(T-4.95)/1.05;for(const p of petals){const on=pt>0&&pt<1;if(!on){if(p.on){p.e.style.visibility='hidden';p.on=0}continue}
    if(!p.on){p.e.style.visibility='visible';p.on=1}
    const y=((p.y+pt*p.v*2.2)%1.15)*112-8,x=p.x-5+Math.sin(pt*9+p.w)*5-pt*14;p.e.style.opacity=Math.min(1,pt*8,(1-pt)*8);
    p.e.style.transform=`translate3d(${x*vw}px,${y*vh}px,0) scale(${p.s}) rotate(${pt*700*p.v+p.w*60}deg)`}
  const n=HOME.reduce((m,h,j)=>Math.abs(h-T)<Math.abs(HOME[m]-T)?j:m,0);
  if(n!==scene){scene=n;[...rail.children].forEach((b,j)=>j===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}
  const guide=$('#guide').getBoundingClientRect().top<60,dark=DARKBAR.some(([a,b])=>T>a&&T<b);
  bar.classList.toggle('solid',guide);bar.classList.toggle('dark',!guide&&dark);rail.style.color=dark?'#0a1633':'#fff';
}
let clock=0;
function frame(now){
  const dt=Math.min(100,now-clock||16);clock=now;
  want=Math.max(0,Math.min(END,scrollY/unit));
  T=calm||Math.abs(want-T)<.0008?want:T+(want-T)*(1-Math.exp(-dt/110));
  if(T!==last){draw();last=T;stage.dataset.t=T.toFixed(3);requestAnimationFrame(frame)}else running=false;
}
function wake(){if(!running){running=true;requestAnimationFrame(frame)}}
addEventListener('scroll',()=>{wake();if(scrollY/unit>END-.1)last=-1},{passive:true});
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw||!narrow){rw=innerWidth;const keep=scrollY/unit;size();if(keep<END)scrollTo(0,keep*unit)}});
rail.addEventListener('click',e=>{const b=e.target.closest('button');if(b)scrollTo({top:HOME[b.dataset.i]*unit,behavior:calm?'auto':'smooth'})});

/* ---------- Songs ---------- */
let who=0;const singer=$('#singer');
function sing(i){who=i;const s=SINGERS[i];singer.children[0].textContent=s.n[L];singer.children[1].textContent=s.y[L]+(L?'। ':'. ')+s.t[L];
  $$('.star').forEach((b,j)=>{b.setAttribute('aria-pressed',j===i);b.children[1].textContent=SINGERS[j].n[L]})}
$('#sky').addEventListener('click',e=>{const b=e.target.closest('.star');if(b)sing(+b.dataset.i)});

/* ---------- Map ---------- */
const BNU={'Bishwamvarpur':'বিশ্বম্ভরপুর','Chhatak':'ছাতক','Shantiganj':'শান্তিগঞ্জ','Derai':'দিরাই','Dharmapasha':'ধর্মপাশা','Dowarabazar':'দোয়ারাবাজার','Jagannathpur':'জগন্নাথপুর','Jamalganj':'জামালগঞ্জ','Shalla':'শাল্লা','Sunamganj Sadar':'সুনামগঞ্জ সদর','Tahirpur':'তাহিরপুর'};
let place=0;                                              // PLACES[0] opens first
function map(){
  $('#map').innerHTML=`<path class="hill" d="M20 8L70-22 120 0 190-34 250-4 330-38 400-6 480-32 560 2 640-26 720 4 800-20"/><text class="hl" x="610" y="-32">${L?'মেঘালয়, ভারত':'Meghalaya, India'}</text>`+
   MAP.map(u=>`<path class="u" d="${u.d}"/>`).join('')+MAP.map(u=>`<text class="un" x="${u.c[0]}" y="${u.c[1]+(u.n==='Sunamganj Sadar'?34:u.n==='Tahirpur'?30:6)}">${L?BNU[u.n]:u.n}</text>`).join('')+
   PLACES.map((p,i)=>[p,i]).sort((a,b)=>(a[1]===place)-(b[1]===place)).map(([p,i])=>`<g class="pin${i===place?' on':''}" data-i="${i}"><circle cx="${p.p[0]}" cy="${p.p[1]}" r="${i===place?15:10}"/><text x="${p.p[0]+24}" y="${p.p[1]+7}">${esc(p.n[L])}</text></g>`).join('');
}
function show(i){place=i;const p=PLACES[i];map();
  $('#card').innerHTML=`${p.draw?`<div class="draw bridge">${$('#bridge').innerHTML}</div>`:`<img class="${p.cut?'cut':''}" src="img/${p.img}.webp" alt="">`}${p.stand?`<p class="note">${L?'এই জায়গার উন্মুক্ত লাইসেন্সের ছবি এখনো পাওয়া যায়নি, তাই হাওরের নৌকা দেখানো হলো।':'No openly licensed photo of this place yet, so a haor boat stands in.'}</p>`:''}<h3>${esc(p.n[L])}</h3><p>${esc(p.t[L])}</p><dl><dt>${L?'কখন':'When'}</dt><dd>${esc(p.w[L])}</dd><dt>${L?'যেভাবে':'How'}</dt><dd>${esc(p.h[L])}</dd></dl>`;
  $('#pick').innerHTML=PLACES.map((q,j)=>`<button data-i="${j}" aria-pressed="${j===i}">${esc(q.n[L])}</button>`).join('')}
$('#map').addEventListener('click',e=>{const g=e.target.closest('.pin');if(g)show(+g.dataset.i)});
$('#pick').addEventListener('click',e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);$(`#pick [data-i="${place}"]`).focus()}});

/* ---------- Year ---------- */
let month=new Date().getMonth();
function season(m){month=m;const s=MONTHS[m],l=s.lv;
  $('#now').innerHTML=`<h3>${esc(s.l[L])}</h3><p>${esc(s.t[L])}</p>`;
  $('#pond').style.setProperty('--lv',88-l*42+'%');$('.pond .land').style.background=s.c;
  $$('#months button').forEach((b,j)=>b.setAttribute('aria-pressed',j===m))}
$('#months').innerHTML=MON.map((m,i)=>`<button data-i="${i}"></button>`).join('');
$('#months').addEventListener('click',e=>{const b=e.target.closest('button');if(b)season(+b.dataset.i)});

/* ---------- Phone menu ---------- */
const burger=$('#burger');
function menu(on){bar.classList.toggle('open',on);burger.setAttribute('aria-expanded',on);burger.setAttribute('aria-label',on?(L?'মেনু বন্ধ করুন':'Close menu'):(L?'মেনু খুলুন':'Open menu'))}
burger.addEventListener('click',()=>menu(!bar.classList.contains('open')));
$('#menu').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('#bar'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){menu(false);burger.focus()}});
matchMedia('(min-width:1101px)').addEventListener('change',()=>menu(false));

// Mark the section being read
const links=$$('#menu a'),secs=links.map(a=>$(a.hash));
const seen=new IntersectionObserver(()=>{const y=innerHeight*.4,n=secs.findIndex(s=>{const r=s.getBoundingClientRect();return r.top<=y&&r.bottom>y});
  links.forEach((a,i)=>i===n?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))},{rootMargin:'-40% 0px -59% 0px'});
secs.forEach(s=>seen.observe(s));

/* ---------- Language ---------- */
$$('[data-bn]').forEach(e=>e.dataset.en=e.textContent);
function speak(){
  document.documentElement.lang=L?'bn':'en';
  $$('[data-bn]').forEach(e=>e.textContent=L?e.dataset.bn:e.dataset.en);
  document.title=L?'সুনামগঞ্জ, হাওরের দেশ':'Sunamganj, land of haors';menu(bar.classList.contains('open'));
  const b=$('#lang');b.textContent=L?'English':'বাংলা';b.lang=L?'en':'bn';
  [...rail.children].forEach((r,i)=>{r.children[1].textContent=SCENES[i][L];r.setAttribute('aria-label',SCENES[i][L])});
  $$('#months button').forEach((r,i)=>r.textContent=MON[i][L]);
  $('#time').innerHTML=HISTORY.map(([y,t])=>`<li><b>${esc(y[L])}</b>${esc(t[L])}</li>`).join('');
  $('#rounds').innerHTML=ROUNDS.map(([y,t])=>`<li><h3>${esc(y[L])}</h3><p>${esc(t[L])}</p></li>`).join('');
  $('#words').innerHTML=WORDS.map(([y,t])=>`<div><dt>${esc(y[L])}</dt><dd>${esc(t[L])}</dd></div>`).join('');
  $('#folk').innerHTML=FOLK.map(([y,t])=>`<div><h3>${esc(y[L])}</h3><p>${esc(t[L])}</p></div>`).join('');
  sing(who);show(place);season(month);
}
$('#lang').addEventListener('click',()=>{L=L?0:1;try{localStorage.setItem('sunamganj-lang',L)}catch(e){}speak()});
$('#credits').innerHTML=CREDITS.map(c=>`<li><a href="${esc(c[3])}" target="_blank" rel="noopener">${esc(c[0])}</a>, ${esc(c[1])}, ${esc(c[2])}</li>`).join('');
$('#sources').innerHTML=SOURCES.map(c=>`<li><a href="${esc(c[1])}" target="_blank" rel="noopener">${esc(c[0])}</a></li>`).join('');
speak();size();
}
