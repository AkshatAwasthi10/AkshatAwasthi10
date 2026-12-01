// Deterministic canvas renderer: frame(t) -> PNG piped to ffmpeg. 1080x1920 @30fps.
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';

const W = 1080, H = 1920, FPS = 30, DUR = 47;
const OUT = process.argv[2];

const page_js = `
const W=${W},H=${H};
const cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.appendChild(cv);
const c=cv.getContext('2d');
let s=12345;const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const stars=Array.from({length:140},()=>({x:rnd()*W,y:rnd()*H,r:rnd()*1.8+.4,p:rnd()*6.28,v:rnd()*.6+.2}));
const dots=Array.from({length:34},()=>({x:140+rnd()*800,y:560+rnd()*800,p:rnd()*6.28}));
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const GOLD='255,214,140',BLUE='140,190,255';
function lines(txt,font,maxW){c.font=font;const w=txt.split(' ');const out=[];let l='';
 for(const x of w){const n=l?l+' '+x:x;if(c.measureText(n).width>maxW&&l){out.push(l);l=x}else l=n}out.push(l);return out}
// text block with fade in/out window [a,b]
function text(t,a,b,txt,y,size,opts={}){
 const fi=ease(seg(t,a,a+.9)),fo=1-ease(seg(t,b-.7,b));const al=Math.min(fi,fo);if(al<=0)return;
 const font=(opts.style||'')+' '+size+'px '+(opts.face||'"DejaVu Serif", serif');
 const ls=lines(txt,font,W-190);c.save();c.globalAlpha=al;c.fillStyle=opts.color||'rgb(235,238,248)';
 c.font=font;c.textAlign='center';c.shadowColor=opts.glow||'rgba('+BLUE+',.35)';c.shadowBlur=24;
 const lh=size*1.38;ls.forEach((l,i)=>c.fillText(l,W/2,y+(1-fi)*24+i*lh));c.restore()}
function bg(t){
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05060f');g.addColorStop(.55,'#0a0d24');g.addColorStop(1,'#120a22');
 c.fillStyle=g;c.fillRect(0,0,W,H);
 for(const st of stars){const tw=.5+.5*Math.sin(t*st.v*2+st.p);c.fillStyle='rgba(200,215,255,'+(.15+.5*tw)+')';
  c.beginPath();c.arc(st.x,(st.y-t*st.v*6+H)%H,st.r,0,6.283);c.fill()}}
function glowCircle(x,y,r,col,al){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+col+','+al+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,6.283);c.fill()}
function sceneAlpha(t,a,b){return Math.min(ease(seg(t,a,a+.8)),1-ease(seg(t,b-.8,b)))}

function clockDigits(t,al){ // scene1
 c.save();c.globalAlpha=al;const pulse=.85+.15*Math.sin(t*3);glowCircle(W/2,780,520,GOLD,.18*pulse);
 c.font='bold 260px "DejaVu Sans Mono", monospace';c.textAlign='center';c.fillStyle='rgb('+GOLD+')';
 c.shadowColor='rgba('+GOLD+',.9)';c.shadowBlur=50*pulse;
 const colon=(Math.floor(t*2)%2===0)?':':' ';c.fillText('11'+colon+'11',W/2,850);c.restore()}

function scene2(t,al){ // noise dots
 c.save();c.globalAlpha=al;for(const d of dots){const f=.5+.5*Math.sin(t*2+d.p);
  c.fillStyle='rgba('+BLUE+','+(.35+.5*f)+')';c.beginPath();c.arc(d.x+Math.sin(t+d.p)*8,d.y+Math.cos(t*.8+d.p)*8,6+3*f,0,6.283);c.fill()}c.restore()}
function scene3(t,al,p){ // web forms
 c.save();c.globalAlpha=al;const pos=dots.map(d=>[d.x+Math.sin(t+d.p)*8,d.y+Math.cos(t*.8+d.p)*8]);
 let n=0;for(let i=0;i<pos.length;i++)for(let j=i+1;j<pos.length;j++){
  const dx=pos[i][0]-pos[j][0],dy=pos[i][1]-pos[j][1],dd=Math.hypot(dx,dy);
  if(dd<260){n++;const k=clamp(p*2.2-(n%50)/50);if(k<=0)continue;
   c.strokeStyle='rgba('+GOLD+','+(.55*k*(1-dd/260)+.08)+')';c.lineWidth=2;c.beginPath();c.moveTo(pos[i][0],pos[i][1]);c.lineTo(pos[i][0]+(pos[j][0]-pos[i][0])*k,pos[i][1]+(pos[j][1]-pos[i][1])*k);c.stroke()}}
 for(const q of pos){glowCircle(q[0],q[1],26,GOLD,.5*p);c.fillStyle='rgb('+(p>.3?GOLD:'160,200,255')+')';c.beginPath();c.arc(q[0],q[1],7,0,6.283);c.fill()}
 c.restore()}
function ring(cx,cy,R){return i=>{const a=-Math.PI/2+i/12*6.283185;return[cx+Math.cos(a)*R,cy+Math.sin(a)*R]}}
function scene4(t,al,p){ // clock ring, hand sweeps to 12, line drawn
 c.save();c.globalAlpha=al;const cx=W/2,cy=800,R=330,P=ring(cx,cy,R);
 c.strokeStyle='rgba(180,200,255,.35)';c.lineWidth=3;c.beginPath();c.arc(cx,cy,R,0,6.283);c.stroke();
 for(let i=0;i<12;i++){const a=P(i),b=ring(cx,cy,R-(i%3===0?44:24))(i);c.strokeStyle='rgba(220,230,255,.8)';c.lineWidth=i===0?7:4;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
 const ang=-Math.PI/2-(1-ease(clamp(p*1.4)))*Math.PI*1.9;c.strokeStyle='rgb('+GOLD+')';c.lineWidth=7;c.lineCap='round';c.shadowColor='rgba('+GOLD+',.8)';c.shadowBlur=24;
 c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(ang)*(R-70),cy+Math.sin(ang)*(R-70));c.stroke();
 const L=ease(seg(p,.55,1));c.strokeStyle='rgba('+GOLD+',.9)';c.lineWidth=4;c.beginPath();c.moveTo(cx-R*L-60,cy-R-60);c.lineTo(cx+R*L+60,cy-R-60);c.stroke();
 c.fillStyle='rgb('+GOLD+')';c.beginPath();c.arc(cx,cy,12,0,6.283);c.fill();c.restore()}
function scene5(t,al,p,fillLast){ // 12 months
 c.save();c.globalAlpha=al;const cx=W/2,cy=800,R=320,P=ring(cx,cy,R);
 for(let i=0;i<12;i++){const q=P(i);const lit=i<11?clamp(p*14-i):0;const last=i===11?fillLast:0;
  const v=i<11?lit:last;
  glowCircle(q[0],q[1],90*(.4+.6*v),i===11?GOLD:BLUE,.55*v);
  c.strokeStyle='rgba('+(i===11?GOLD:BLUE)+','+(.35+.65*v)+')';c.lineWidth=4;c.fillStyle='rgba('+(i===11?GOLD:BLUE)+','+(.9*v)+')';
  c.beginPath();c.arc(q[0],q[1],30,0,6.283);c.fill();c.stroke()}
 c.restore()}
function scene6(t,al,p){ // gap opens, light inside
 c.save();c.globalAlpha=al;const gap=40+ease(p)*220;const cx=W/2,y0=520,y1=1180;
 const g=c.createLinearGradient(cx-gap,0,cx+gap,0);g.addColorStop(0,'rgba('+GOLD+',0)');g.addColorStop(.5,'rgba('+GOLD+','+(.15+.5*ease(p))+')');g.addColorStop(1,'rgba('+GOLD+',0)');
 c.fillStyle=g;c.fillRect(cx-gap-40,y0,2*gap+80,y1-y0);
 c.fillStyle='rgb(18,22,48)';c.strokeStyle='rgba(180,200,255,.5)';c.lineWidth=3;
 c.fillRect(0,y0,cx-gap,y1-y0);c.strokeRect(0,y0,cx-gap,y1-y0);c.fillRect(cx+gap,y0,cx-gap,y1-y0);c.strokeRect(cx+gap,y0,cx-gap,y1-y0);
 glowCircle(cx,(y0+y1)/2,260*ease(p)+20,GOLD,.5);c.restore()}

function draw(t){
 bg(t);
 // scene 1: 0-6
 let a=sceneAlpha(t,0,6.4);if(a>0)clockDigits(t,a);
 text(t,.4,6,'1 DECEMBER · 11:11 PM',470,44,{face:'"DejaVu Sans", sans-serif',color:'rgb('+GOLD+')'});
 text(t,2.6,6,'You didn\\'t find this moment.',1250,64);
 // scene 2: 6-13
 a=sceneAlpha(t,6,13.4);if(a>0)scene2(t,a);
 text(t,6.2,13,'Your mind did.',1360,86,{style:'bold'});
 text(t,8.6,13,'It is built to find patterns in noise.',1520,54);
 // scene 3: 13-20
 a=sceneAlpha(t,13,20.4);if(a>0)scene3(t,a,seg(t,13.2,17));
 text(t,13.4,20,'APOPHENIA',470,56,{face:'"DejaVu Sans", sans-serif',color:'rgb('+GOLD+')',style:'bold'});
 text(t,14.4,20,'The instinct to find meaning where there may be none. It once kept us alive.',1500,54);
 // scene 4: 20-28
 a=sceneAlpha(t,20,28.4);if(a>0)scene4(t,a,seg(t,20,26));
 text(t,20.4,28,'The universe doesn\\'t count.',1240,68);
 text(t,23.2,28,'Midnight is a line we drew.',1500,68,{style:'bold',color:'rgb('+GOLD+')'});
 // scene 5: 28-36
 a=sceneAlpha(t,28,36.4);if(a>0)scene5(t,a,seg(t,28.4,32.5),0);
 text(t,28.4,36,'Eleven months are behind you.',1240,62);
 text(t,31.2,36,'Not lost — they are what you are made of.',1500,52);
 // scene 6: 36-42
 a=sceneAlpha(t,36,42.4);if(a>0)scene6(t,a,seg(t,36.2,40.5));
 text(t,36.4,42,'Viktor Frankl',380,46,{face:'"DejaVu Sans", sans-serif',color:'rgb('+GOLD+')'});
 text(t,37,42,'When we can\\'t change the situation, we are challenged to change ourselves.',1330,52);
 // scene 7: 42-47
 a=sceneAlpha(t,42,48);if(a>0){const f=ease(seg(t,42.6,44.6));scene5(t,a,1,f);
  glowCircle(W/2,800,420*f,GOLD,.25*f)}
 text(t,42.6,46.6,'One month left.',1290,78,{style:'bold'});
 text(t,43.8,46.8,'Not a countdown — a canvas.',1430,56);
 text(t,45,47.2,'Make a wish. Then make it true.',1590,50,{color:'rgb('+GOLD+')'});
 // global fade in/out
 const f=Math.min(seg(t,0,.5),1-seg(t,DUR_-.6,DUR_));c.fillStyle='rgba(0,0,0,'+(1-f)+')';c.fillRect(0,0,W,H);
}
const DUR_=${DUR};
window.frame=t=>{draw(t);return cv.toDataURL('image/png').split(',')[1]};
`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.setContent('<html><body style="margin:0;background:#000"></body></html>');
await page.addScriptTag({ content: page_js });
const ff = spawn('ffmpeg', ['-y','-f','image2pipe','-framerate',String(FPS),'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-preset','medium', OUT], { stdio: ['pipe','inherit','inherit'] });
const total = DUR * FPS;
for (let i = 0; i < total; i++) {
  const b64 = await page.evaluate(t => window.frame(t), i / FPS);
  if (!ff.stdin.write(Buffer.from(b64, 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
  if (i % 150 === 0) console.log('frame', i, '/', total);
}
ff.stdin.end();
await new Promise(r => ff.on('close', r));
await browser.close();
