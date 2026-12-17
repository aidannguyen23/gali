{
const $=(s,e=document)=>e.querySelector(s), el=(t,c,p)=>{const n=document.createElement(t);if(c)n.className=c;if(p)p.append(n);return n};
const board=$('#board'),sheet=$('#sheet'),view=$('#view'),byId=Object.fromEntries(WORK.map(w=>[w.id,w])),ORDER=WORK.map(w=>w.id);
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const BAR=48;let open=null,filter='all',W=0,H=0,mode='wide',trees={};

/* ---------- board: trees of rows (r) and columns (c) with weights ---------- */
const r=(...k)=>({d:'r',k}),c=(...k)=>({d:'c',k}),n=(w,x)=>({w,x});
const LAMP=()=>Math.max(33,Math.min(44,33+(W/H-1.65)*26));
const BOARDS={
 wide:{
  all:()=>r(n(37,c(n(51,'ryan'),n(49,'workspace'))),n(12.5,'redline'),n(50.5,c(n(LAMP(),'lagergang'),n(100-LAMP(),r(n(40,'stand-out'),n(60,c(n(45,r(n(58,'waveplay'),n(42,'datafest'))),n(25,'take-la'),n(30,r(n(45,'posters'),n(55,'mixed-media')))))))))),
  product:()=>r(n(35,c(n(51,'ryan'),n(49,'workspace'))),n(13,'redline'),n(47,c(n(37,'lagergang'),n(63,r(n(45,'stand-out'),n(55,'waveplay'))))),n(5,c(n(1,'take-la'),n(1,'datafest'),n(1,'posters'),n(1,'mixed-media')))),
  graphic:()=>r(n(5,c(n(1,'lagergang'),n(1,'workspace'),n(1,'stand-out'),n(1,'redline'),n(1,'waveplay'),n(1,'mixed-media'))),n(36,c(n(51,'ryan'),n(49,'datafest'))),n(59,c(n(44,'take-la'),n(56,'posters')))),
  art:()=>r(n(5,c(n(1,'lagergang'),n(1,'workspace'),n(1,'stand-out'),n(1,'redline'),n(1,'waveplay'),n(1,'take-la'),n(1,'datafest'),n(1,'posters'))),n(36,'ryan'),n(59,'mixed-media'))},
 mid:{
  all:()=>c(n(27,'ryan'),n(24,r(n(64,'lagergang'),n(36,c(n(1,'take-la'),n(1,'datafest'))))),n(31,r(n(19,'redline'),n(32,'stand-out'),n(49,c(n(1,'workspace'),n(1,'waveplay'))))),n(18,r(n(45,'posters'),n(55,'mixed-media')))),
  product:()=>c(n(26,'ryan'),n(30,'lagergang'),n(38,r(n(19,'redline'),n(33,'stand-out'),n(48,c(n(54,'workspace'),n(46,'waveplay'))))),n(6,r(n(1,'take-la'),n(1,'datafest'),n(1,'posters'),n(1,'mixed-media')))),
  graphic:()=>c(n(32,'ryan'),n(62,c(n(44,'take-la'),n(56,r(n(50,'datafest'),n(50,'posters'))))),n(6,r(n(1,'lagergang'),n(1,'workspace'),n(1,'stand-out'),n(1,'redline'),n(1,'waveplay'),n(1,'mixed-media')))),
  art:()=>c(n(32,'ryan'),n(62,'mixed-media'),n(6,r(n(1,'lagergang'),n(1,'workspace'),n(1,'stand-out'),n(1,'redline'),n(1,'waveplay'),n(1,'take-la'),n(1,'datafest'),n(1,'posters'))))},
 phone:{
  all:()=>c(n(395,'ryan'),n(190,'lagergang'),n(330,r(n(60,'stand-out'),n(40,'redline'))),n(230,'workspace'),n(210,'waveplay'),n(150,r(n(62,'take-la'),n(38,'datafest'))),n(190,r(n(42,'posters'),n(58,'mixed-media')))),
  product:()=>c(n(395,'ryan'),n(200,'lagergang'),n(340,r(n(60,'stand-out'),n(40,'redline'))),n(240,'workspace'),n(220,'waveplay')),
  graphic:()=>c(n(395,'ryan'),n(170,'take-la'),n(220,'datafest'),n(420,'posters')),
  art:()=>c(n(395,'ryan'),n(420,'mixed-media'))}
};
const tree=()=>trees[mode+filter]??=BOARDS[mode][filter]();
const ids=t=>typeof t==='string'?[t]:t.k.flatMap(k=>ids(k.x));
/* turn a tree into whole-pixel rectangles, and collect its seams */
function rects(t,x,y,w,h,out,seams){
  if(typeof t==='string'){out[t]={x,y,w,h};return out}
  const sum=t.k.reduce((a,k)=>a+k.w,0),L=t.d==='r'?w:h;let a=0,p=0;
  t.k.forEach((k,i)=>{a+=k.w;const q=Math.round(L*a/sum);
    t.d==='r'?rects(k.x,x+p,y,q-p,h,out,seams):rects(k.x,x,y+p,w,q-p,out,seams);
    if(seams&&i<t.k.length-1)seams.push({t,i,d:t.d,x:t.d==='r'?x+q:x,y:t.d==='r'?y:y+q,l:t.d==='r'?h:w,L,sum});p=q});
  return out}

/* ---------- type that stretches to fill its box ---------- */
const CAP=.675,TOP=.1025,ring=.2,M={},probe=el('span','ln',document.body);probe.style.cssText='visibility:hidden;position:fixed;font-size:200px;transition:none';
const meas=s=>M[s]??=[50,100,150].map(v=>{probe.style.fontStretch=v+'%';probe.textContent=s;return probe.getBoundingClientRect().width/200});
const lb=v=>v<100?.006+(v-50)*.00064:.038+(v-100)*.00064;
function fitWord(lines,w,h,maxStretch=2.3){
  const N=lines.length,up=lines.map(s=>/Å/.test(s)?ring:0),gap=.07;let best=null;
  /* cap height every line could have if it used the full height */
  let cap=h/(N+gap*(N-1)+up.reduce((a,u)=>a+u/CAP,0));
  const at=(m,v)=>v<=100?m[0]+(m[1]-m[0])*(v-50)/50:m[1]+(m[2]-m[1])*(v-100)/50;
  lines.forEach(s=>{const m=meas(s),ink50=m[0]-2*lb(50);cap=Math.min(cap,w/ink50*CAP*maxStretch)});
  const out=lines.map(s=>{const m=meas(s);let fs=cap/CAP,v,ls=0;
    const need=w/fs,i50=m[0]-2*lb(50),i150=m[2]-2*lb(150);let sx=1,sy=1;
    if(need<=i50){v=50;ls=.022;fs=w/(i50+ls*(s.length-1));sy=cap/CAP/fs}
    else if(need>=i150){v=150;sx=Math.min(need/i150,1.35)}
    else{let lo=50,hi=150;for(let j=0;j<18;j++){v=(lo+hi)/2;(at(m,v)-2*lb(v)<need)?lo=v:hi=v}}
    return{s,fs,v,sx,sy,ls,inkW:(at(m,v)-2*lb(v)+ls*(s.length-1))*fs*sx}});
  let y=0;out.forEach((o,i)=>{y+=up[i]*cap/CAP;o.y=y;y+=cap*(1+gap)});
  const used=y-cap*gap;
  return{out,used,cap,score:(out.reduce((a,o)=>a+o.inkW*cap,0))/(w*h)-out.reduce((a,o)=>a+Math.max(0,o.sy-1.2)*.28+(o.sx-1)*.1,0)/N}}
function setWord(S,b,align){
  const p=b.pad??Math.max(5,Math.min(18,Math.min(b.w,b.h)*.05)),w=b.w-2*p,h=b.h-2*p;if(w<8||h<8)return;
  const f=(b.board&&(S.w.boardLines||mode==='wide'&&S.w.wideLines)||S.w.lines).map(l=>fitWord(l,w,h,b.max)).sort((a,z)=>z.score-a.score)[0];
  while(S.ln.length<f.out.length){const l=el('span','ln',S.word);l.setAttribute('aria-hidden','true');l.style.cssText=S.ln.at(-1)?.style.cssText||'';S.ln.push(l);void l.offsetWidth}
  const dy=align==='bottom'?h-f.used:align==='mid'?(h-f.used)/2:0;
  S.ln.forEach((l,i)=>{const o=f.out[i];l.style.opacity=o?1:0;if(!o)return;
    l.textContent=o.s;l.style.fontSize=o.fs.toFixed(2)+'px';l.style.fontStretch=o.v.toFixed(2)+'%';l.style.letterSpacing=o.ls+'em';
    const x=b.x+p-lb(o.v)*o.fs*o.sx+(w-o.inkW)*0,y=b.y+p+dy+o.y-TOP*o.fs*o.sy;
    l.style.transform=`translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${o.sx.toFixed(4)},${o.sy.toFixed(4)})`})}

/* ---------- build the slabs ---------- */
const CUTS={ /* [left, top, right, bottom] in % of the slab, per slab shape: tall, mid, wide */
 'stand-out':[{src:'cut/stool.webp',b:[0,30,-9,2],on:'tall'},{src:'cut/stool.webp',b:[50,-6,-2,2],on:'mid'},{src:'cut/stool.webp',b:[60,-8,0,2],on:'wide'}],
 redline:[{src:'cut/board-v.webp',b:[3,31,-9,5],on:'tall'},{src:'cut/board.webp',b:[4,44,4,4],on:'mid'},{src:'cut/board.webp',b:[44,6,-4,6],on:'wide'}],
 workspace:[{src:'cut/organizer-x.webp',b:[4,40,-4,0],on:'tall'},{src:'cut/organizer-x.webp',b:[43,-10,-2,-2],on:'mid'},{src:'cut/organizer-x.webp',b:[60,-10,-2,0],on:'wide'}],
 waveplay:[{src:'cut/speakers.webp',b:[1,47,-10,7],on:'tall'},{src:'cut/speakers.webp',b:[10,47,-3,-3],on:'mid'},{src:'cut/speakers.webp',b:[50,0,-3,0],on:'wide'}],
 datafest:[{src:'cut/df-mark.webp',b:[6,48,4,13],on:'tall'},{src:'cut/df-mark.webp',b:[50,6,3,6],on:'mid'},{src:'cut/df-mark.webp',b:[56,6,3,6],on:'wide'}]};
/* how much of a slab its name may fill on the board, as [height, width] for tall, mid and wide slabs */
const ROOM={'stand-out':[[.43,1],[1,.62],[1,.66]],redline:[[.36,1],[.5,1],[1,.5]],waveplay:[[.56,1],[.58,1],[.8,.56]],datafest:[[.5,1],[1,.54],[1,.6]],lagergang:[[.5,1],[.5,1],[.52,1]],workspace:[[.6,1],[1,.63],[1,.6]]};
const S={};
WORK.forEach(w=>{
  const s=el('article','slab',sheet);s.id='slab-'+w.id;s.style.setProperty('--bg',w.bg);s.style.setProperty('--ink',w.ink);if(w.pos)s.style.setProperty('--pos',w.pos);
  const clip=el('div','clip',s),o=S[w.id]={w,s,clip,ln:[],cuts:[]};
  if(w.photo){o.photo=el('img','photo',clip);o.photo.alt=''}
  o.word=el('div','word',clip);o.ln.push(el('span','ln',o.word));o.ln[0].setAttribute('aria-hidden','true');
  if(w.photoCut){const i=el('img','photo',clip);i.alt='';o.over=i}
  (CUTS[w.id]||[]).forEach(q=>{const i=el('img','cut',s);i.alt='';i.style.cssText=`left:${q.b[0]}%;top:${q.b[1]}%;width:${100-q.b[0]-q.b[2]}%;height:${100-q.b[1]-q.b[3]}%`;o.cuts.push([i,q])});
  const f=o.face=el('button','face',s);f.setAttribute('aria-label',w.kind==='me'?'About Ryan Gali':`${w.name}, ${w.tag.toLowerCase()}. Open`);f.onclick=()=>go(w.id);
  if(w.tag){const g=el('span','tag'+(w.tagTop?' top':''),s);g.textContent=w.tag;g.setAttribute('aria-hidden','true')}
  if(w.kind==='me'){
    const cnt=k=>WORK.filter(x=>x.kind===k).length,m=o.me=el('div','me',s);
    m.innerHTML=`<p>I'm a product designer with a background in graphic design, completing my BFA at Otis College of Art and Design in May 2027.</p>
    <div class="keys" role="group" aria-label="Show"><button data-f="all">All work</button><button data-f="product">Products</button><button data-f="graphic">Graphics</button><button data-f="art">Art</button><i></i><a href="#ryan" data-go="ryan">About</a><button data-mail>Email</button></div>`;
    m.addEventListener('click',e=>{const b=e.target.closest('[data-f]'),a=e.target.closest('[data-go]'),c=e.target.closest('[data-mail]');if(c)copyMail(c,'Email');if(b){filter=b.dataset.f;delete trees[mode+filter];board.scrollTo({top:0});layout()}if(a){e.preventDefault();go('ryan')}})}
});

/* ---------- pack a project: rows of uncropped pictures, the text tile takes the slack ---------- */
const AR={};WORK.forEach(w=>[w.hero,w.strip,...(w.pics||[])].flat().forEach(p=>{if(p)AR[p.f]=SIZES[p.f]?SIZES[p.f][0]/SIZES[p.f][1]:1}));
const ar=i=>Array.isArray(i)?1/i.reduce((a,p)=>a+1/AR[p.f],0):AR[i.f];
function parts(items,k){ /* split into k rows, keeping order, with rows as even as possible */
  const a=items.map(ar),N=a.length,pre=[0];a.forEach(v=>pre.push(pre.at(-1)+v));const t=pre[N]/k,memo={};
  const f=(i,k)=>{if(k===1)return[(pre[N]-pre[i]-t)**2,[N]];const key=i+'_'+k;if(memo[key])return memo[key];let b=[1e9];for(let j=i+1;j<=N-k+1;j++){const q=f(j,k-1),c=q[0]+(pre[j]-pre[i]-t)**2;if(c<b[0])b=[c,[j,...q[1]]]}return memo[key]=b};
  let s=0;return f(0,k)[1].map(e=>{const row=items.slice(s,e);s=e;return row})}
const textNeed=(w,tw)=>{w.paras??=[...Object.assign(document.createElement('div'),{innerHTML:w.text}).querySelectorAll('p,dd')].map(e=>[e.textContent.length,e.className==='lead',e.tagName==='DD']);
  const pad=2*Math.max(14,Math.min(26,innerWidth*.016)),cw=tw-pad;return pad+w.paras.reduce((h,[n,lead,dd])=>h+Math.ceil(n*(lead?9.6:7.1)/(dd?cw-75:cw)+.25)*(lead?24:21)+10,0)};
function packWide(w,W,H){
  const tiles=[];let X0=0;
  const put=(p,x,y,ww,hh)=>{if(Array.isArray(p)){let a=0;const tot=p.reduce((s,q)=>s+1/AR[q.f],0);let y0=0;p.forEach(q=>{a+=1/AR[q.f];const y1=Math.round(hh*a/tot);tiles.push({p:q,x,y:y+y0,w:ww,h:y1-y0});y0=y1})}else tiles.push({p,x,y,w:ww,h:hh})};
  if(w.side){const a=.62,sw=Math.round(Math.min(H*a,W*.42));tiles.push({side:1,x:0,y:0,w:sw,h:H});X0=sw}
  if(w.stack){
    const row=w.pics,sum=row.reduce((s,i)=>s+ar(i),0),y=Math.round(Math.min(W/AR[w.hero.f],H*.6)),rh=H-y;
    let minT=Math.max(280,W*.27);while(minT<W*.5&&textNeed(w,minT)>rh*.72)minT+=20;
    const tw=Math.round(Math.max(minT,W-sum*rh)),t=Math.round(Math.max(rh*.24,Math.min(rh*.42,rh-textNeed(w,tw)*1.06)));
    tiles.push({p:w.hero,x:0,y:0,w:W,h:y},{T:1,x:0,y,w:tw,h:t},{X:1,x:0,y:y+t,w:tw,h:rh-t});
    let s=0,x=tw;row.forEach(q=>{s+=ar(q);const x1=tw+Math.round((W-tw)*s/sum);put(q,x,y,x1-x,rh);x=x1});return{tiles,h:H}}
  const RW=W-X0;let best=null;
  for(let k=1;k<=Math.min(4,w.pics.length);k++){
    const rows=parts(w.pics,k),hs=rows.map(q=>RW/q.reduce((a,i)=>a+ar(i),0));
    const strip=w.strip?RW/AR[w.strip.f]:0;let fixed=hs.reduce((a,b)=>a+b,0)+strip;
    const natural=fixed-strip,minT=Math.max(280,RW*.23);
    for(let fh=Math.max(210,H*.26);fh<=H*.78;fh+=Math.max(6,H*.012)){
      const s=Math.max(.1,(H-fh-strip)/natural);if(s<.35&&best)break;let hw=0,tw=RW;
      if(w.hero){hw=Math.min(AR[w.hero.f]*fh,RW-minT);tw=RW-hw}
      const heroCrop=w.hero?Math.abs(Math.log(hw/fh/AR[w.hero.f])):0,crop=Math.abs(Math.log(s)),small=Math.max(0,130-Math.min(...hs)*s)/130;
      /* do not blow small pictures up past twice their size */
      let blur=0;rows.forEach((q,i)=>q.flat().forEach(p=>{const z=hs[i]*s/(Array.isArray(p)?1:SIZES[p.f][1]);blur+=Math.max(0,z-1.9);const tw=hs[i]*s*ar(p);if(tw<125)blur+=(125-tw)/300}));
      const side=tw/fh>2,need=textNeed(w,side?tw*.5:tw)/(side?fh:fh*.74);
      const score=-Math.max(0,need-1)*7-crop*2.4-heroCrop*5-small*1.4-blur*1.2-Math.max(0,tw*fh/(RW*H)-.24)*2.2-Math.max(0,tw/fh-2.6)*.2+(w.hero?hw*fh/(W*H):0)*.9;
      if(!best||score>best.score)best={score,rows,hs,s,fh,hw,tw,strip}}}
  const b=best,fh=Math.round(b.fh),hw=Math.round(b.hw);let y=fh;
  if(w.hero)tiles.push({p:w.hero,x:X0,y:0,w:hw,h:fh});
  const bx=X0+hw,bw=RW-hw;
  if(bw/fh>2){const t=Math.round(bw*.5);tiles.push({T:1,x:bx,y:0,w:t,h:fh},{X:1,x:bx+t,y:0,w:bw-t,h:fh})}
  else{const t=Math.round(Math.max(fh*.2,Math.min(fh*(bw/fh>1.2?.42:.36),fh-textNeed(w,bw)*1.06)));tiles.push({T:1,x:bx,y:0,w:bw,h:t},{X:1,x:bx,y:t,w:bw,h:fh-t})}
  if(w.strip){const sh=Math.round(b.strip);tiles.push({p:w.strip,x:X0,y,w:RW,h:sh});y+=sh}
  let acc=y;b.rows.forEach((row,i)=>{const last=i===b.rows.length-1;acc+=b.hs[i]*b.s;const y1=last?H:Math.round(acc);const tot=row.reduce((a,q)=>a+ar(q),0);let a=0,x=0;row.forEach(q=>{a+=ar(q);const x1=Math.round(RW*a/tot);put(q,X0+x,y,x1-x,y1-y);x=x1});y=y1});
  return{tiles,h:H}}
function packTall(w,W){ /* phone and narrow panes: same tiles, in scrolling rows */
  const tiles=[],th=Math.round(Math.min(W*.42,260));let y=0;
  tiles.push({T:1,x:0,y,w:W,h:th});y+=th;
  if(w.side){const h=Math.round(Math.min(W*1.15,720));tiles.push({side:1,x:0,y,w:W,h});y+=h}
  if(w.hero){const h=Math.round(W/AR[w.hero.f]);tiles.push({p:w.hero,x:0,y,w:W,h});y+=h}
  tiles.push({X:1,x:0,y,w:W,h:'auto'});
  const list=w.pics.flat(),target=W<600?1.9:3.4,rows=parts(list,Math.max(1,Math.min(list.length,Math.round(list.reduce((s,p)=>s+AR[p.f],0)/target))));
  let yy=0;const after=[];if(w.strip){const h=Math.max(W/AR[w.strip.f],112);after.push({p:w.strip,x:0,y:0,w:W,h,long:1});yy=h}
  rows.forEach(q=>{const t=q.reduce((s,p)=>s+AR[p.f],0),h=Math.round(Math.min(W/t,W*1.2));let s=0,x=0;q.forEach(p=>{s+=AR[p.f];const x1=Math.round(W*s/t);after.push({p,x,y:yy,w:x1-x,h});x=x1});yy+=h});
  return{tiles,after,afterH:yy,top:y}}

/* ---------- stage ---------- */
let stage=null,pics=[];
function closeStage(){if(stage){S[stage.dataset.id].word.style.transform='';stage.remove();stage=null}}
function buildStage(id,R){
  const same=stage&&stage.dataset.id===id,sy=same?stage.scrollTop:0,fx=same&&stage.contains(document.activeElement)?document.activeElement.dataset.i??'stage':null,bk=same&&back?back.dataset.i:null;closeStage();
  queueMicrotask(()=>{if(!stage)return;const t=i=>stage.querySelector(`[data-i="${i}"]`);if(bk!=null)back=t(bk);if(fx!=null)(t(fx)||stage).focus({preventScroll:true})});const w=byId[id],o=S[id];stage=el('div','stage',o.s);stage.dataset.id=id;stage.onscroll=()=>{if(mode==='wide'&&stage)o.word.style.transform=`translateY(${-stage.scrollTop}px)`};if(sy)requestAnimationFrame(()=>stage&&(stage.scrollTop=sy));stage.tabIndex=-1;stage.setAttribute('role','region');stage.setAttribute('aria-label',w.name);
  if(w.kind==='me')return aboutStage(w,o,R);
  stage.style.setProperty('--tb2',w.tb2);stage.style.setProperty('--ti2',w.ti2);
  const small=mode!=='wide',P=small?packTall(w,R.w):packWide(w,R.w,Math.max(R.h,R.w<960?690:610));pics=[];let T;
  const add=t=>{
    let e;
    if(t.T){T=t;e=el('h2','vh',stage);e.textContent=w.name;return}
    if(t.X){e=el('div','tile tx',stage);e.innerHTML=w.text}
    else if(t.side){e=el('div','tile side',stage);e.style.background=w.side.bg||w.bg;e.innerHTML=`<img src="${w.side.cut}" alt="${w.side.a}" style="--a:${w.side.box.split(' ').join(';--')}">`+(w.side.calls||[]).map(([s,x,y])=>`<span class="call" style="position:absolute;left:0;top:${y*100}%;background:#000;color:#fff;font-weight:700;font-size:15px;line-height:1.15;padding:7px 10px 8px;max-width:29%">${s}</span>`).join('')}
    else{e=el('button','tile'+(t.p.fit?' fit':''),stage);const i=pics.push(t.p)-1;e.dataset.i=i;e.setAttribute('aria-label','Enlarge: '+(t.p.c||t.p.a));const m=el('img','',e);m.src=`img/${t.p.f}.webp`;m.alt=t.p.a;m.decoding='async';if(t.long){e.classList.add('long')}if(t.p.c&&t.w>96&&t.h>70){const s=el('span','cap',e),sh=t.p.c.split(',')[0];s.textContent=t.p.c.length*7.6+20>t.w?sh:t.p.c}e.onclick=()=>show(i,e)}
    e.style.left=t.x+'px';e.style.top=t.y+'px';e.style.width=t.w+'px';e.style.height=t.h==='auto'?'auto':t.h+'px';t.e=e;return e};
  P.tiles.forEach(add);
  if(P.after){const tx=P.tiles.find(t=>t.X).e,top=P.top+tx.offsetHeight;P.after.forEach(t=>{t.y+=top;add(t)});const sp=el('div','',stage);sp.style.cssText=`position:absolute;left:0;top:${top+P.afterH}px;width:1px;height:52px`}
  else shrink(P.tiles.find(t=>t.X).e);
  return T}
function shrink(e,max=19){let s=Math.max(max,Math.min(34,Math.sqrt(e.clientWidth*e.clientHeight)/14));do{e.style.fontSize=s+'px';s-=.5}while(e.scrollHeight>e.clientHeight+1&&s>=14)}
function aboutStage(w,o,R){
  R={...R,h:Math.max(R.h,R.w<960?700:640)};stage.classList.add('about');const small=mode!=='wide';
  const li=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  const B={
   sum:['#FF4B12','#000',`<p style="font-weight:700;font-size:1.3em;line-height:1.24">I'm deeply driven by the intersection of graphic design and product design, where I use my skills in visual communication to blend creativity with practicality.</p>`],
   con:['#fff','#000',`<a class="mail" href="mailto:ryan05gali@gmail.com">ryan05gali<wbr>@gmail.com</a><div class="keys"><button id="copy">Copy email</button><a href="https://www.linkedin.com/in/ryangali" target="_blank" rel="noopener">LinkedIn</a></div><p>San Jose and Los Angeles, California</p>`],
   exp:['#000','#fff',`<h3>Experience</h3>`+li([`<b>Design Assistant, Otis Design Lab</b><br>May 2025 to present. Collaborate with student designers to deliver creative work for clients.`,`<b>Freelance Designer, UCLA DataFest</b><br>October 2022 to January 2023. Designed the logo used for the 2023 competition.`,`<b>Senior Design Editor, Carillon Yearbook</b><br>July 2022 to May 2023. Planned and oversaw the design of the 2022-2023 yearbook with the leadership team. Trained and led 37 designers.`,`<b>Social Media Designer, Bellarmine Football</b><br>April to August 2022. Designed social media graphics and posters for the team.`,`<b>Volunteer, Sacred Heart Community Service</b><br>October 2021 to March 2022. Sorted, packaged and distributed donated clothing and food.`])],
   edu:['#8CC6B4','#000',`<h3>Education</h3>`+li([`<b>Otis College of Art and Design</b><br>BFA in Product Design, minor in Graphic Design. Expected May 2027.`,`<b>Bellarmine College Preparatory</b><br>2019 to 2023`,`<b>CSPA Design Convention</b><br>Attendee, Columbia University, New York, March 2023`])],
   awa:['#FFC52E','#000',`<h3>Awards</h3>`+li([`<b>2023</b> Al Bihn Memorial Journalism Award, Bellarmine`,`<b>2023</b> Graphic Design Department Award, Bellarmine`,`<b>2022</b> Best large group yearbook theme, Herff Jones`,`<b>2022</b> Winner, Spring Art Contest, Bellarmine`])],
   mak:['#6FB7E9','#000',`<h3>Skills</h3><p>Woodworking, metalworking, hand sketching, prototyping, model making, sewing, 3D printing, molding, laser cutting and engraving, CNC</p>`],
   sof:['#fff','#000',`<h3>Software</h3><p>Rhino, SolidWorks, SketchUp, Figma, Photoshop, Illustrator, InDesign, Lightroom, After Effects, Aero, Dimension, Lumion, Twinmotion, HTML, CSS, JavaScript</p>`]};
  let T;
  if(small){const th=Math.round(Math.min(R.w*.5,300));T={x:0,y:0,w:R.w,h:th};let y=th;for(const k of ['con','sum','exp','edu','awa','mak','sof']){const[b,i,h]=B[k],e=el('div','tile',stage);e.style.cssText=`left:0;top:${y}px;width:${R.w}px;background:${b};color:${i}`;e.innerHTML=h;y+=e.offsetHeight}const sp=el('div','',stage);sp.style.cssText=`position:absolute;top:${y}px;width:1px;height:52px`}
  else{const Z=rects(r(n(36,c(n(40,'T'),n(25,'con'),n(35,'sum'))),n(33,c(n(R.h<740?62:66,'exp'),n(R.h<740?38:34,'awa'))),n(31,R.h<740?c(n(43,'edu'),n(23,'mak'),n(34,'sof')):c(n(30,'edu'),n(21,'mak'),n(26,'sof'),n(23,'px')))),0,0,R.w,R.h,{});T=Z.T;
   for(const k in B){const[b,i,h]=B[k],q=Z[k],e=el('div','tile',stage);e.style.cssText=`left:${q.x}px;top:${q.y}px;width:${q.w}px;height:${q.h}px;background:${b};color:${i}`;e.innerHTML=h;shrink(e)}
   const q=Z.px;if(q){pics=[I('pixelfont','Pixel font exploration','Pixel letterforms inked by hand on sheets of paper')];const e=el('button','tile bleed',stage);e.style.cssText=`left:${q.x}px;top:${q.y}px;width:${q.w}px;height:${q.h}px`;e.dataset.i=0;e.setAttribute('aria-label','Enlarge: Pixel font exploration');e.innerHTML='<img src="img/pixelfont.webp" alt="Pixel letterforms inked by hand on sheets of paper"><span class="cap">Pixel font exploration</span>';e.onclick=()=>show(0,e)}
}
  const h=el('h2','vh');h.textContent='About Ryan Gali';stage.prepend(h);
  const cp=$('#copy',stage);cp.onclick=()=>copyMail(cp,'Copy email');
  return T}

const copyMail=(b,label)=>{const say=t=>{b.textContent=t;clearTimeout(b.t);b.t=setTimeout(()=>b.textContent=label,4000)};let p;try{p=navigator.clipboard.writeText('ryan05gali@gmail.com')}catch{p=Promise.reject()}p.then(()=>say(label==='Email'?'Copied ryan05gali@gmail.com':'Copied'),()=>say('ryan05gali@gmail.com'))};

/* ---------- picture viewer ---------- */
let at=0,back=null;
function show(i,from){if(from)back=from;at=(i+pics.length)%pics.length;const p=pics[at],m=$('img',view);m.src=`img/${p.f}.webp`;m.alt=p.a;const z=SIZES[p.f];m.style.setProperty('--mw',z[0]*2.5+'px');m.style.setProperty('--mh',z[1]*2.5+'px');$('p',view).textContent=p.c||p.a;const first=!view.classList.contains('on');view.classList.add('on');$('#vp').hidden=$('#vn').hidden=pics.length<2;if(first)$('#vx').focus()}
function hide(){view.classList.remove('on');back?.focus({preventScroll:true})}
$('#vx').onclick=hide;$('#vp').onclick=()=>show(at-1);$('#vn').onclick=()=>show(at+1);$('.pic',view).onclick=hide;

/* ---------- layout ---------- */
const shape=q=>q.w<=q.h*1.02?'tall':q.w<q.h*1.75?'mid':'wide';
let seams=[],seamKey='',boardH=0,pulled=false;
function layout(only){
  W=board.clientWidth;H=innerHeight;mode=W<600?'phone':(W>=900&&W/H>1.05)?'wide':'mid';
  document.body.classList.toggle('phone',mode==='phone');document.body.classList.toggle('small',mode!=='wide');document.body.classList.toggle('isopen',!!open);
  const R={},rest=ORDER.filter(i=>i!==open);let sh=H,list=[];const top=open?board.scrollTop:0;
  if(only==='intro'){ORDER.forEach(i=>R[i]={x:W,y:0,w:0,h:H});R.ryan={x:0,y:0,w:W,h:H}}
  else if(open&&mode==='wide'){const rw=Math.round(Math.max(150,Math.min(230,W*.15)));rects(c(...rest.map(i=>n(1,i))),0,top+BAR,rw,H-BAR,R);R[open]={x:rw,y:top,w:W-rw,h:H};$('#x').style.width=rw+'px'}
  else if(open&&mode==='mid'){const rh=60;rects(r(...rest.map(i=>n(1,i))),0,top,W,rh,R);R[open]={x:0,y:top+rh,w:W,h:H-rh}}
  else if(open){rest.forEach(i=>R[i]={x:0,y:top,w:W,h:0});R[open]={x:0,y:top,w:W,h:H}}
  else{const t=tree();if(mode==='phone'){const k=W/390;sh=Math.round(t.k.reduce((a,q)=>a+q.w,0)*Math.min(k,1.25))}else sh=Math.max(H,mode==='mid'?760:560);
    rects(t,0,0,W,sh,R,list);ORDER.forEach(i=>R[i]??={x:0,y:sh,w:W,h:0});if(mode==='phone')list=[]}
  const key=mode+filter+!!open;if(seams.length===list.length&&key===seamKey)list.forEach((q,i)=>{place(seams[i],q);seams[i].q=q});else{seams.forEach(e=>e.remove());seams=list.map(seam)}seamKey=key;
  boardH=sh;if(!open)sheet.style.height=sh+'px';
  board.style.overflowY=!open&&sh>H?'auto':'hidden';
  if(!open)closeStage();
  if(board.clientWidth!==W&&!layout.again){layout.again=1;layout(only);layout.again=0;return}
  ORDER.forEach(i=>{const o=S[i],q=R[i],z=i===open,st=o.s.style;
    st.left=q.x+'px';st.top=q.y+'px';st.width=q.w+'px';st.height=q.h+'px';st.visibility=q.w&&q.h?'':'hidden';
    const mini=!z&&(open||(Math.min(q.w,q.h)<92||q.w<=W*.052));o.s.classList.toggle('mini',!!mini);o.s.classList.toggle('open',z);
    const quiet=o.w.quiet&&!mini&&!z;if(o.photo)o.photo.classList.toggle('dim',true),o.photo.style.opacity=mini||z?0:1;if(o.over)o.over.style.opacity=mini||z?0:1;
    o.word.style.opacity=quiet?0:1;
    if(!mini&&!z){const want=(e,s)=>{if(e&&e.getAttribute('src')!==s)e.src=s};want(o.photo,o.w.photoBig&&(q.w>380||q.w>q.h*1.5)?o.w.photoBig:o.w.photo);want(o.over,o.w.photoCut);o.cuts.forEach(([e,d])=>{const on=d.on===shape(q);e.style.display=on?'':'none';if(on)want(e,d.src)})}
    let b={x:0,y:0,w:q.w,h:q.h,max:2.3};
    if(z){const T=buildStage(i,q);b={x:T.x,y:T.y,w:T.w,h:T.h,max:2.3}}
    else if(i==='ryan'&&!mini&&only!=='intro'){b.board=1;o.me.style.width=q.w+'px';b.h=Math.max(60,q.h-o.me.offsetHeight-4)}
    else if(!mini&&ROOM[i]&&only!=='intro'){b.board=1;const m=ROOM[i][['tall','mid','wide'].indexOf(shape(q))];b.h=q.h*m[0];b.w=q.w*m[1];
      const th=o.s.querySelector('.tag').offsetHeight;if(o.w.tagTop){const s=Math.max(q.w/1921,q.h/780),lamp=359*s-(780*s-q.h)*.8;b.h=Math.max(52,Math.min(b.h,lamp*1.16));b.y=Math.max(0,Math.min(th-b.h*.24,lamp*1.16-b.h+8))}else b.h=Math.min(b.h,q.h-th)}
    if(q.w&&q.h)setWord(o,b,z||mini?'mid':'top')});
  $('[aria-pressed=true]',sheet)?.setAttribute('aria-pressed','false');document.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===filter));
}
const place=(e,q)=>{e.style.left=q.x+'px';e.style.top=q.y+'px';e.style[q.d==='r'?'height':'width']=q.l+'px'};
function seam(q0){const q=q0,e=el('div','seam '+(q.d==='r'?'v':'h'),sheet);place(e,q);e.q=q;
  e.onpointerdown=ev=>{if(ev.button)return;const q=e.q,T0=rects(tree(),0,0,W,boardH,{}),least=Math.min(56,...Object.values(T0).map(z=>Math.min(z.w,z.h))),rw=Math.min(300,T0.ryan.w),rh=Math.min(230,T0.ryan.h);ev.preventDefault();e.setPointerCapture(ev.pointerId);const a=q.t.k[q.i],b=q.t.k[q.i+1],sum=a.w+b.w,s0=q.d==='r'?ev.clientX:ev.clientY,a0=a.w,min=Math.min(sum*.2,q.sum*70/q.L);document.body.classList.add('still');
    e.classList.add('on');const mv=m=>{const dlt=((q.d==='r'?m.clientX:m.clientY)-s0)*q.sum/q.L;const pa=a.w,pb=b.w;a.w=Math.max(min,Math.min(sum-min,a0+dlt));b.w=sum-a.w;
      const T=rects(tree(),0,0,W,boardH,{});if(T.ryan.w<rw||T.ryan.h<rh||Object.values(T).some(z=>Math.min(z.w,z.h)<least)){a.w=pa;b.w=pb;return}pulled=true;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>layout())};
    const up=u=>{if(u.type==='pointerup'&&Math.abs(u.clientX-ev.clientX)+Math.abs(u.clientY-ev.clientY)<4){a.w=a0;b.w=sum-a0;const f=document.elementsFromPoint(u.clientX,u.clientY).find(z=>z.classList?.contains('face'));e.removeEventListener('pointermove',mv);e.classList.remove('on');document.body.classList.remove('still');clearTimeout(e.t);if(f&&u.timeStamp-(e.last||-999)>400)e.t=setTimeout(()=>f.click(),280);e.last=u.timeStamp;layout();return}
      e.removeEventListener('pointermove',mv);e.classList.remove('on');cancelAnimationFrame(raf);document.body.classList.remove('still');layout()};
    e.addEventListener('pointermove',mv);e.addEventListener('pointerup',up,{once:true});e.addEventListener('pointercancel',up,{once:true})};
  e.ondblclick=()=>{clearTimeout(e.t);e.classList.remove('on');pulled=false;delete trees[mode+filter];layout()};return e}
let raf=0;

/* ---------- moving around ---------- */
let last=null;
function go(id,push=true){if(id===open)return;const was=open;open=id;view.classList.remove('on');layout();if(push){const h=id?'#'+id:'#all';if(location.hash!==h)history.pushState(null,'',h)}
  if(id){last=id;stage?.focus({preventScroll:true})}else{const o=S[was];(o&&o.s.style.visibility!=='hidden'?o.face:document.querySelector('[data-f][aria-pressed=true]'))?.focus({preventScroll:true})}}
const step=d=>{const i=ORDER.indexOf(open);go(ORDER[(i+d+ORDER.length)%ORDER.length])};
const hashId=()=>{const h=location.hash.slice(1);return Object.hasOwn(byId,h)?h:null},fromHash=()=>go(hashId(),false);
addEventListener('hashchange',fromHash);addEventListener('popstate',fromHash);
$('#x').onclick=()=>go(null);$('#nb').onclick=()=>go(null);$('#np').onclick=()=>step(-1);$('#nn').onclick=()=>step(1);
addEventListener('keydown',e=>{const v=view.classList.contains('on');if(e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='Escape'){v?hide():open&&go(null)}
  else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const d=e.key==='ArrowRight'?1:-1;if(v)show(at+d);else if(open){e.preventDefault();step(d)}}
  else if(e.key==='Tab'&&v){const b=[...view.querySelectorAll('button:not([hidden])')],i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus()}});
let rt;addEventListener('resize',()=>{if(mode==='phone'&&!open&&board.clientWidth===W)return;if(!pulled){W=board.clientWidth;H=innerHeight;trees={}}document.body.classList.add('still');layout();clearTimeout(rt);rt=setTimeout(()=>document.body.classList.remove('still'),120)});

/* ---------- start ---------- */
const start=()=>{for(const k in M)delete M[k];const h=hashId();document.body.classList.add('still');
  if(h){open=h;layout()}
  else if(calm.matches||location.hash==='#all')layout();
  else{layout();document.body.classList.add('intro');layout('intro');setTimeout(()=>{document.body.classList.remove('still','intro');layout()},420);return}
  requestAnimationFrame(()=>document.body.classList.remove('still'))};
Promise.race([document.fonts.load('900 100px Anybody','RYANÅ'),new Promise(q=>setTimeout(q,2500))]).then(start,start);
document.fonts.load('900 100px Anybody','RYANÅ').then(()=>{for(const k in M)delete M[k];if(W)layout()}).catch(()=>{});
}
