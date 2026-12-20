const {createCanvas,loadImage,GlobalFonts,ImageData,Path2D}=require('@napi-rs/canvas'),fs=require('fs'),{spawn}=require('child_process'),{once}=require('events')
GlobalFonts.registerFromPath('assets/fonts/YanSong.ttf','Yan')
const W=1620,H=1080,canvas=createCanvas(W,H),base=createCanvas(W,H),bc=base.getContext('2d')
let c=canvas.getContext('2d'),cat,reader,icon,t,rawT
const gaps=require('./v23/cuts.json')
function clockFrame(f){
 let out=f
 for(let [a,b] of gaps){
 if(f>=a&&f<b)return false
 let radius=a<100?16:32
 let norm=clamp((f-(f>=b?b:a)+radius)/(2*radius))
 out+=(b-a)*(norm*norm*(3-2*norm)-(f>=b?1:0))
 }
 t=out/60;rawT=f/60;return true
}
const ink='#201e19',blue='#a83222',butter='#f8c240',paper='#f6ebce',sky='#ded4b9',red='#d44b35',white='#fffefa',green='#197963'
const clamp=x=>Math.min(1,Math.max(0,x)),v=(a,b)=>clamp((t-a)/(b-a)),q=(a,b)=>{let k=v(a,b);return k*k*k*(10+k*(-15+6*k))},ease=(a,b)=>1-(1-v(a,b))**3,between=(a,b)=>t>=a&&t<b
function box(x,y,w,h,r,fill,stroke,lw=3){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}}
function line(x,y,X,Y,col=ink,w=4){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineCap='round';c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function text(s,x,y,n,col=ink,align='center',font='Yan'){c.font=n+'px '+font+', PingFang SC';c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)}
function g(x,y,k,angle,fn,alpha=1){if(k<=0||alpha<=0)return;c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k);c.globalAlpha*=alpha;fn();c.restore()}
function oldraised(x,y,w,h,r,col=white){box(x+5,y+10,w,h,r,ink);box(x,y,w,h,r,col,ink,4)}
function mark(x,y,w,k){if(k>0){line(x,y,x+w*k,y-4,butter,38);line(x,y+8,x+w*k,y+10,'#ffdb6899',28)}}
function check(x,y,k){if(!k)return;line(x-23,y,x-23+Math.min(1,k*3)*17,y+Math.min(1,k*3)*16,green,10);if(k>.33)line(x-6,y+16,x-6+(k-.33)*50,y+16-(k-.33)*60,green,10)}
function sparkle(x,y,k,col=butter){g(x,y,k,.12,()=>{c.fillStyle=col;c.fill(new Path2D('M0 -40 Q3 -4 30 0 Q3 4 0 40 Q-3 4 -30 0 Q-3 -4 0 -40'))})}
function arrow(x,y,len,k){if(k<=0)return;line(x,y,x+len*k,y,ink,6);if(k>.82)for(let i of [-1,1])line(x+len*k,y,x+len*k-21,y+18*i,ink,6)}
function oldkitty(x,y,size,rot=0,blink=false){g(x,y,size/360,rot,()=>{c.drawImage(cat,-180,-180,360,360);if(blink){box(-105,-1,210,95,40,'black');for(let x of [-52,52]){c.beginPath();c.moveTo(x-27,56);c.quadraticCurveTo(x,13,x+27,56);c.lineWidth=11;c.strokeStyle='white';c.stroke()}}})}
function originalApp(x,y,size){g(x,y,size/360,0,()=>{raised(-180,-180,360,360,81,white);box(-176,-176,352,352,78,blue);c.clip();c.drawImage(icon,-177,-177,354,354)})}
function book(x,y,k=1,rot=0,title='福格行为模型'){g(x,y,k,rot,()=>{raised(-170,-218,348,449,14,white);scrap(-174,-229,343,442,blue);line(-145,-224,-145,206,'#d3936e');text(title,9,-134,44,paper);line(-117,-82,133,-82,paper,2);dot(10,45,91,butter);kitty(10,45,184,-.12);text('B = M A P',10,175,27,white)})}
const bg=createCanvas(W,H),b=bg.getContext('2d');b.fillStyle=paper;b.fillRect(0,0,W,H);b.fillStyle='#c9c4ae88';for(let y=0;y<H;y+=32)for(let x=0;x<W;x+=32)b.fillRect(x,y,2,2)
let seed=731
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
const grain=createCanvas(W,H),gc=grain.getContext('2d'),im=gc.createImageData(W,H)
for(let i=0;i<im.data.length;i+=4){let n=rnd()*255;im.data.set([n,n,n,27],i)}
gc.putImageData(im,0,0)
b.fillStyle=paper;b.fillRect(0,0,W,H)
b.fillStyle='#6c644b38';for(let j=40;j<H;j+=54)b.fillRect(0,j,W,1.6)
b.fillStyle='#b4312a50';b.fillRect(118,0,2,H)
for(let i=0;i<18000;i++){b.fillStyle='#66412318';b.fillRect(rnd()*W,rnd()*H,rnd()*7,1)}
for(let [x,y,a] of [[-120,80,-.31],[1310,965,-.22]]){
 b.save();b.translate(x,y);b.rotate(a);b.fillStyle='#ded5ba';b.fillRect(-150,-150,610,300);b.fillStyle='#413e36a0';b.font='17px Yan'
 for(let j=-125;j<145;j+=22)b.fillText('没有提示，任何行为都不会发生。  读到的好想法，今天就去试一试。',-140,j)
 b.restore()
}
b.drawImage(grain,0,0)
function scrap(x,y,w,h,color,rough=5){
 let p=new Path2D();p.moveTo(x,y)
 for(let [a,d,u,v] of [[x,y,w,0],[x+w,y,0,h],[x+w,y+h,-w,0],[x,y+h,0,-h]]){
 let m=Math.ceil((w+h)/12)
 for(let j=1;j<=m;j++){let z=rough*Math.sin(j*123.52+w)*Math.cos(j*4.27+h);p.lineTo(a+u*j/m+(u?0:z),d+v*j/m+(v?0:z))}
 }
 p.closePath();c.fillStyle=color;c.fill(p)
}
function raised(x,y,w,h,r,col=white){
 if(r>70){box(x-6,y-5,w+12,h+12,r,white);return}
 c.save();c.translate(x+w/2,y+h/2);c.rotate(.032*Math.sin(w*8+h));x=-w/2;y=-h/2
 scrap(x+5,y+10,w,h,'#301a0e35');scrap(x,y,w,h,col)
 c.save();box(x+5,y+6,w-10,h-12,0,null);c.clip();c.drawImage(grain,x,y);c.restore()
 if(w>310&&h>180){g(0,y,1,-.095,()=>scrap(-69,-17,138,36,'#cfad679e',3))}
 c.restore()
}
function kitty(x,y,size,rot=0,blink=false){
 let leap=between(.91,1.82)?Math.sin(Math.PI*v(.91,1.82)):0
 g(x,y,size/400,rot,()=>{
 let tail=new Path2D('M45 106 C200 180 127 -6 '+(178+21*Math.sin(t*6))+' 16')
 let body=new Path2D('M-56 -41 Q-110 69 -62 121 Q-1 155 66 122 Q103 63 51 -44Z')
 let head=new Path2D('M-106 -91 L-103 -188 L-44 -147 Q0 -157 48 -145 L105 -186 L109 -78 Q118 5 -4 6 Q-122 1 -106 -91Z')
 for(let out of [true,false]){
 let col=out?'#fffcf1':'#171715',pad=out?16:0
 c.lineJoin='round';c.lineCap='round';c.strokeStyle=col;c.lineWidth=30+pad;c.stroke(tail)
 for(let i of [-1,1]){
 line(i*44,95,i*(69+30*leap),159-16*leap,col,42+pad)
 line(i*45,22,i*(105+39*leap),54-129*leap,col,39+pad)
 }
 for(let path of [body,head]){c.fillStyle=col;c.fill(path);c.lineWidth=pad+1;c.stroke(path)}
 }
 for(let i of [-1,1]){
 dot(i*44,-75,30,'#fff6cf');dot(i*44+4,-74,19,'#151513');dot(i*44+10,-82,5,white)
 for(let j=0;j<2;j++)line(i*84,-49+j*14,i*139,-55+j*27,ink,3)
 }
 line(-5,-43,5,-43,'#f9a68d',7)
 line(-53,4,52,6,red,20);dot(10,20,13,butter)
 })
}

function sheet(a,end,fn){if(!between(a,end))return;let k=(a===9.33?1:q(a,a+.32))-(end===9.33?0:q(end-.28,end));g(0,(1-k)*85,1,0,()=>{c.drawImage(bg,0,0);fn()},k)}
function label(s,x,y,w){box(x-w/2,y-33,w,66,33,ink);text(s,x,y,35,white)}
function side(a,end,fn){if(!between(a,end))return;let k=q(a,a+.5)-q(end-.48,end);g(-480*(1-k),0,1,0,fn,k)}
function app(x,y,size){tile(x,y,size*.77)}
function face(turn=0){
 const black='#000'
 c.fillStyle=black;c.fill(new Path2D('M-112 -9 Q-93 -112 -78 -117 Q-71 -122 -29 -65 Q-10 -70 25 -65 Q70 -118 80 -111 Q93 -103 103 -19 C142 86 62 110 -14 105 C-102 99 -132 68 -112 -9Z'))
 for(let i of [-1,1]){
 for(let j=0;j<3;j++)line(i*87,41+j*9,i*(157-j*6),25+j*21,black,2.8)
 let x=i*38-19,y=49+i*3;dot(x,y,19.5,'white');dot(x+turn,y-1,12.3,black)
 }
}
function tile(x,y,size,vis=1){
 g(x,y,size/320,0,()=>{
 box(-160,-160,320,320,70,'#0877d1');c.clip()
 g(0,10,1.19,.035,()=>face(3),vis)
 })
}
function furry(x,y,size,r,leap){
 g(x,y,size/400,r,()=>{
 let path=new Path2D('M48 102 C172 161 188 82 167 '+(53+25*Math.sin(t*8))+' Q145 9 134 32')
 c.lineCap='round';c.lineWidth=31;c.strokeStyle='black';c.stroke(path)
 c.fillStyle='black';c.fill(new Path2D('M-63 -27 Q-102 36 -73 118 Q-46 152 68 129 Q109 61 59 -32Z'))
 for(let i of [-1,1]){
 line(i*44,95,i*(53+25*leap),153-27*leap,'black',48)
 line(i*48,26,i*(86+47*leap),82-99*leap,'black',38)
 }
 g(-8,-95,1,-.06+.1*leap,()=>face(4))
 },1)
}
const walk=fs.readFileSync('walk.raw'),sprite=createCanvas(340,340),ctx=sprite.getContext('2d')
function pose(n){
 const B=new Uint8ClampedArray(walk.subarray(n*462400,(n+1)*462400))
 for(let j=0;j<340;j++)for(let i=0;i<340;i++){
 let o=(340*j+i)*4,r=B[o],a=clamp((235-r)/185)
 if(i>252&&i<288&&j>118&&j<164&&r>120&&B[o+1]<240&&B[o-44]<100&&B[o+44]<100)a=1
 if(j<135&&i>139&&i<211||j<115&&i>297||i<12||j>317)a=0
 if(a<1){B[o]=37;B[o+1]=35;B[o+2]=35}
 B[o+3]=255*a
 }
 ctx.putImageData(new ImageData(B,340,340),0,0)
}
const cobalt='#124a96',navy='#0d3369',cream='#fcf5de',sun='#ffcf56',ice='#cce8fb'
function shade(blur,y,alpha=.2){c.shadowColor='rgba(21,44,78,'+alpha+')';c.shadowBlur=blur;c.shadowOffsetY=y}
function plain(){c.shadowColor='transparent';c.shadowOffsetY=c.shadowBlur=0}
function dash(x,y,X,Y,col,w=2,d=10){c.save();c.setLineDash([d,d*.85]);line(x,y,X,Y,col,w);c.restore()}
function ticket(w,h,y,r,R){
 const a=w/2,b=h/2,m=new Path2D()
 m.moveTo(-a+R,-b);m.lineTo(a-R,-b);m.arcTo(a,-b,a,-b+R,R)
 m.lineTo(a,y-r);m.arc(a,y,r,-Math.PI/2,-Math.PI*1.5,true)
 m.lineTo(a,b-R);m.arcTo(a,b,a-R,b,R);m.lineTo(-a+R,b);m.arcTo(-a,b,-a,b-R,R)
 m.lineTo(-a,y+r);m.arc(-a,y,r,Math.PI/2,-Math.PI/2,true);m.lineTo(-a,-b+R);m.arcTo(-a,-b,-a+R,-b,R);m.closePath();return m
}
function fill18(path,color,edge,width){c.fillStyle=color;c.fill(path);plain();c.strokeStyle=edge;c.lineWidth=width;c.stroke(path)}
function icon18(x,y,size,blink,sh){
 g(x,y,size/230,0,()=>{
 if(sh){shade(26,13,.29);box(-114,-114,228,228,49,'#066cca');plain()}
 c.beginPath();c.roundRect(-115,-115,230,230,50);c.clip()
 c.drawImage(icon,-115,-115,230,230)
 if(blink>0)for(const [a,b] of [[-32,33],[33,42]]){
 c.save();c.translate(a,b);c.rotate(.13);c.beginPath();c.ellipse(0,0,30,33,0,0,Math.PI*2);c.fillStyle='black';c.fill()
 if(blink>.86){line(-21,0,21,0,"#fafafa",5);c.restore();continue}c.scale(1,1-.92*blink);c.rotate(-.13);c.drawImage(icon,(a-29+115)*96/230,(b-32+115)*96/230,58*96/230,64*96/230,-29,-32,58,64);c.restore()
 }
 })
}
GlobalFonts.registerFromPath('/System/Library/Fonts/STHeiti Medium.ttc','Hei20')
const hi20=fs.openSync('v20/hi.mask','r')
const fog=fs.openSync('v20/f.raw','r'),fm=fs.openSync('v20/f.mask','r'),mm=fs.openSync('v20/me.mask','r')
const fg=createCanvas(960,540),me=createCanvas(648,432),ui=[]
async function load20(){for(let i=0;i<264;i++)ui.push(await loadImage('v20/live/'+i+'.png'))}
function person(self,n){
 let pic=self?me:fg,{width:w,height:h}=pic,j=pic.getContext('2d'),N=w*h,alpha=Buffer.alloc(N),rgb
 if(self){j.drawImage(base,0,0,w,h);rgb=j.getImageData(0,0,w,h).data}
 else {rgb=new Uint8ClampedArray(N*4);fs.readSync(fog,rgb,0,N*4,n*N*4)}
 fs.readSync(self?maskFile:fm,alpha,0,N,n*N)
 for(let i=0;i<N;i++)rgb[i*4+3]=255*clamp((alpha[i]-37)/165)
 j.putImageData(new ImageData(rgb,w,h),0,0)
 return pic
}
function grad(x,y,X,Y,colors){let l=c.createLinearGradient(x,y,X,Y);colors.forEach((color,i)=>l.addColorStop(i/(colors.length-1),color));return l}
const A={},S=(a,b)=>q(a,b),lerp=(a,b,p)=>a+(b-a)*p,night='#102a51',gold='#ffce55',milk='#fff7e3',teal='#126d64'
const maskFile=fs.openSync('v21/host.mask','r')
async function init21(){
 for(let key of ['read','list','mini','task','done',...Array.from({length:20},(_,i)=>'goal'+i)])A[key]=await loadImage('v21/'+key+'.png')
 A.strip=await loadImage('v21/strip.jpg')
 for(let i of [0,39,112,140,174])A['sync'+i]=await loadImage('v20/live/'+i+'.png')
}
function fade(a,b,d=.28){return S(a,a+d)-S(b-d,b)}
function tx(s,x,y,n,col=navy,align='center',font='Hei20'){
 c.font='bold '+n+'px '+font;c.textBaseline='middle';c.textAlign=align;c.fillStyle=col;c.fillText(s,x,y)
}
function mat(col=cream){
 box(0,0,W,H,0,col)
 c.save();c.globalAlpha*=.39;c.drawImage(grain,0,0);c.restore()
}
function stamp(s,x,y,k=1,col=gold){
 g(x,y,k,-.039,()=>{c.font='bold 43px Hei20';let w=c.measureText(s).width+72;shade(11,6);box(-w/2,-38,w,76,9,col);plain();tx(s,0,0,43)})
}
function mouse(x,y,time,k=1){
 let arc=leap(time-.57,time-.03),p=v(time,time+.48),a=fade(time-.56,time+.55,.22)
 g(x+53*arc+106*(1-S(time-.57,time-.03)),y-28*arc+111*(1-S(time-.57,time-.03)),k*(1-.22*Math.sin(v(time-.07,time+.12)*Math.PI)),0,()=>{
 if(p>0&&p<1){c.beginPath();c.arc(0,0,13+66*ease(time,time+.48),0,7);c.strokeStyle='#ffae00';c.lineWidth=8*(1-p);c.stroke()}
 let pt=new Path2D('M0 0 L9 67 L25 51 L40 81 L55 73 L39 43 L68 43Z')
 c.strokeStyle=white;c.lineWidth=7;c.lineJoin='round';c.stroke(pt);c.fillStyle=night;c.fill(pt)
 },a)
}
function spark(x,y,time,R=210){
 for(let i=0;i<15;i++){let p=clamp((t-time-i%4*.041)/.86),r=65+(R+28*Math.cos(i*7))*(1-(1-p)**3),a=i*2.4
 if(p<=0||p>=1)continue
 g(x+r*Math.cos(a),y+r*Math.sin(a)-58*p+52*p*p,(.36+i%3*.28)*Math.sin(Math.PI*Math.pow(p,.69)),.77*p,()=>sparkle(0,0,1,i%3?gold:white))}
}
function panel(key,x,y,w,alpha=1,rot=0){
 const img=A[key];if(!img||alpha<=0)return
 g(x,y,w/620,rot,()=>{shade(20,9,.25);c.drawImage(img,-310,-img.height/2);plain()},alpha)
}
function host(x,scale,alpha=1,baseY=1080){
 if(alpha<=0)return
 const img=person(true,Math.min(1931,Math.floor(rawT*30+.001)))
 g(x,baseY,scale,0,()=>{shade(16,4,.2);c.drawImage(img,-810,-1080,1620,1080)},alpha)
}
function ribbon(s,x,y,w,k,col=gold){
 c.save();c.translate(x,y);c.rotate(-.012);if(k>0)box(-w/2,-44,w*k,88,5,col)
 text(s,0,0,69,night);c.restore()
}
function timeline(x,y,w,amount){
 g(x,y,w/1240,0,()=>{
 box(-625,-139,1250,280,24,'#0a1b35')
 c.save();box(-603,-61,1206,137,7,null);c.clip()
 for(let i=0;i<10;i++)c.drawImage(A.strip,i*200+40,0,120,134,-602+i*121,-61,119,137)
 box(-602+1204*amount,-63,1204*(1-amount),143,0,'#051b399e')
 c.restore()
 for(let i=0;i<=10;i++){let X=-600+i*120;line(X,-74,X,i%5?-88:-99,ice,2);if(i%5===0)tx(i+'s',X+(i===0?18:i===10?-20:0),-114,26,white)}
 box(-604,-63,1208*amount,142,6,null,gold,6)
 for(let i=0;i<168;i++)line(-598+i*7.14,103,-598+i*7.14,103+13*Math.sin(i*4.3)*Math.cos(i*.43),i<168*amount?gold:'#7a95b9',4)
 box(-613+1204*amount,-65,22,145,5,gold)
 },1)
}
function section(i,s,x,y,col=night){
 g(x,y,1,0,()=>{dot(0,0,44,gold);tx('0'+i,0,0,38,night);tx(s,73,0,78,col,'left')})
}
let sec=0
function review29(){
 const u=sec,R=(a,b)=>{let x=clamp((u-a)/(b-a));return x*x*(3-2*x)}
 if(u<8.88){wake();return}
 if(u>=11.77&&u<16.39){
 c.drawImage(base,0,0)
 if(u<12.91||u>=16.02)return
 let in1=R(12.91,13.37),exit=R(15.49,16.02),a=in1*(1-exit)
 box(0,0,W,H,0,'rgba(4,5,10,'+a*.66+')')
 g(810-1650*(1-in1)+exit*1700,535,1,-.115+.055*a,()=>{
 shade(45,22,.5);box(-601,-363,1202,726,12,'#ede8db');plain()
 for(let i=0;i<3;i++){
 let k=R(13.25+i*.41,13.58+i*.41)
 g(-342+i*334,12-58*k,1,.065*(i-1),()=>{
 shade(14,9,.4);box(-145,-206,290,430,3,'#ede7ce');plain()
 for(let m=0;m<5;m++)line(-141,210+m*3,142,210+m*3,'#aa9d84',1)
 box(-145,-215,290,423,2,['#232630','#c04d34','#bbb4a4'][i])
 box(-138,-215,8,423,1,'#ffffff30')
 c.save();c.beginPath();c.arc(0,0,100,0,Math.PI*2);c.clip();c.drawImage(A.pages,1020,180+i*360,920,370,-248,-100,496,200);c.restore()
 if(k)box(-92,1,184*k,16,1,'#ffe633c4')
 line(-86,153,86,153,'#ffffff77',2)
 })
 }
 for(let i=0;i<3;i++){
 let k=R(13.21+i*.48,13.5+i*.48)
 box(440,-276+i*106,222,77,5,k>.5?'#ffec32':'#242426')
 tx(['划重点','合上书','丢一边'][i],551,-238+i*106,38,k>.5?ink:white)
 }
 },a)
 for(let i=0;i<22;i++){
 let v=clamp((u-14.22-i*.033)/1.04)
 if(v<=0||v>=1)continue
 let angle=i*2.4
 g(761+Math.cos(angle)*(200+1020*v),492+Math.sin(angle)*810*v+380*v*v,.28+.58*v,angle+v*4,()=>{
 c.scale(.35+.65*Math.abs(Math.cos(v*5+i)),1)
 shade(16,6,.26);box(-115,-153,230,306,1,'#fffef3');plain()
 c.drawImage(A.pages,1040,164,925,1240,-108,-146,216,292)
 },Math.sin(v*Math.PI)**.5)
 }
 return
 }
 if(u<11.77){
 const second=false,open=R(10.12,10.48),zoom=R(10.22,10.65),rise=R(8.88,9.38),s=R(9.25,9.79)
 mat('#080809')
 g(810,540+855*(1-rise),.74+.26*rise,0,()=>{
 for(let i=-3;i<=3;i++)if(i){
 let side=Math.sign(i),off=side*(196+Math.abs(i)*136+185*open+145*zoom)
 if(i<0)off-=s*23
 let w=97+(i===-1?190*(1-s):0)
 g(off,0,1,0,()=>{
 let col=['#c85440','#d7d5cf','#29292c','#242426','#28282a','#cfcecb','#333336'][i+3]
 box(-w/2,-343,w,686,2,col);box(-w/2,-343,12,686,1,'#0004')
 for(let q=0;q<5;q++)line(-w/2+4+q*2,-341,-w/2+4+q*2,341,'#ffffff15',1)
 line(-w/2+17,-277,w/2-17,-277,'#888884',1)
 },1-zoom)
 }
 },1)
 let x=810-310*(1-open)-600*zoom
 g(x,540+295*zoom+855*(1-rise),.78+.22*s+1.04*zoom,0,()=>{
 let L=-620*Math.max(0,-Math.cos(open*Math.PI))
 box(0,-420,626,840,5,'#ded8c7')
 c.drawImage(A.pages,1024,151,944,1345,0,-420,620,840)
 let k=R(10.35,10.98)
 c.save();c.globalCompositeOperation='multiply'
 for(let [a,b,w,st,en] of [[304,-382,306,0,.27],[29,-336,582,.27,.82],[29,-289,196,.82,1]]){
 let len=w*clamp((k-st)/(en-st));if(len)box(a,b,len,32,2,'#ffec32')
 }
 c.restore()
 if(open>.5){
 c.drawImage(A.pages,0,151,975,1345,L,-420,-L,840)
 box(L,-420,-L,840,0,grad(L,0,0,0,['#00000000','#00000000','#00000045']))
 }
 box(0,-420,85,840,0,grad(0,0,85,0,['#00000050','#00000000']))
 if(open<1){
 let edge=620*Math.cos(open*Math.PI),bend=64*Math.sin(open*Math.PI)
 for(let j=0;j<80;j++){
 let a=j/80,b=(j+1)/80,X=a*edge,Y=b*edge
 let h=bend*a
 if(edge>0)c.drawImage(A.cover,j*8,0,8,840,X,-420-h,Y-X+1,840+2*h)
 else c.drawImage(A.pages,975-(j+1)*12,151,12,1345,Y,-420-h,X-Y+1,840+2*h)
 }
 }
 },1-R(11.63,11.77)*(1-Number(second)))
 if(u>11.63)g(0,0,1,0,()=>c.drawImage(base,0,0),R(11.63,11.77))
 return
 }
 if(u<18.87){
 mat('#edece5')
 for(let j=0;j<64;j++){line(j*27,143,j*27,944,'#6a626122',1);line(115,j*27,1510,j*27,'#6a626114',1)}
 let fly=R(18.19,18.87)
 g(810-1840*fly,540,1,-.03,()=>{
 box(-688,-122,1290,347,0,'#a09eb7')
 box(-618,141,823,137,0,'#e2dfc7')
 box(-625,-361,548*R(16.44,17.19),72,1,'#f3d62e')
 tx('福格博士',-605,-322,63,ink,'left')
 tx('行为科学家',-606,-232,33,ink,'left')
 tx('福格行为模型',-642,-39,43,white,'left')
 tx('Behavior happens when',-642,33,34,white,'left')
 tx('motivation, ability and',-642,85,34,white,'left')
 tx('a prompt come together.',-642,137,31,ink,'left')
 dot(457,-207,125,'#bf4e45')
 g(594,98,.70,.12,()=>{shade(12,8);box(-141,-217,296,450,3,'#d6cbb8');plain();box(-149,-228,293,444,3,'#fffef8');tx('TINY',0,-114,74,ink);tx('HABITS',0,-23,68,ink);line(-108,48,108,48,'#c24230',9);tx('BJ FOGG',0,142,34,ink)})
 let shot=person(false,35),ctx=shot.getContext('2d'),photo=ctx.getImageData(0,0,960,540)
 for(let i=0;i<photo.data.length;i+=4){let a=photo.data,y=.3*a[i]+.59*a[i+1]+.11*a[i+2];a[i]=y+6;a[i+1]=y+4;a[i+2]=y}
 ctx.putImageData(photo,0,0)
 c.drawImage(shot,-473,-340,1324,745)
 },R(16.39,16.65))
 if(!fly)return
 c.save();c.globalAlpha=fly
 }
 let z=R(18.91,19.58),k=R(19.21,19.63),m=R(19.99,20.48),n=R(20.65,21.3)
 mat('#d5d4cb')
 for(let i=0;i<60;i++){line(30*i,0,30*i,H,'#20262b18',1);line(0,30*i,W,30*i,'#20262b18',1)}
 function poly(points,color){c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fillStyle=color;c.fill()}
 g(1018,531+740*(1-z),.86+.14*z,-.12,()=>{
 shade(35,20,.32);poly([[-502,-334],[325,-334],[496,-165],[496,345],[-502,345]],'#f3d94a');plain()
 poly([[325,-334],[320,-155],[496,-165]],'#ffed8c')
 g(0,-62,1,0,()=>text('没有提示，',0,0,113,ink),k)
 g(0,84,1,0,()=>text('任何行为都不会发生。',0,0,89,ink),m)
 g(0,225,1,0,()=>tx('福格博士',0,0,36,ink),n)
 })
 let t1=R(18.24,19.54)
 g(-380+1040*t1,1090-681*t1,1.25+.4*t1,.16-.13*t1,()=>{
 shade(22,16,.33);poly([[0,0],[-404,166],[-179,173],[-148,356]],'#fdfcf7');plain()
 poly([[0,0],[-221,177],[-176,274]],'#8b928e')
 poly([[0,0],[-178,175],[-147,358]],'#e6e7dc')
 poly([[0,0],[-405,166],[-221,177]],'#ffffff')
 })
 if(u<18.87)c.restore()
}
function draw(){
 let f=Math.round(rawT*60)
 sec=(f-gaps.reduce((n,[a,b])=>n+(f>=b?b-a:0),0))/60
 if(t<22.18){review29();return}

 const a=t
 const scenes=[[-1,wake],[9.72,stack],[16.82,review29],[22.18,model],[26.14,goal21],[34.49,walk22],[39.36,drag],[44.34,prompt21],[52.86,recap],[58.33,final22]]
 let j=scenes.findLastIndex(([start])=>a>=start),[st,fn]=scenes[j]
 const p=S(st,st+.46)
 if(j&&j!==6&&p<1){
 scenes[j-1][1]()
 c.save()
 let r=p*1900
 if(j===3||j===6||j===9){c.beginPath();c.arc(810,540,p*1050,0,7);c.clip()}
 else{c.beginPath();c.moveTo(0,0);c.lineTo(r,0);c.lineTo(r-255,1080);c.lineTo(0,1080);c.clip()}
 fn();c.restore()
 if(j!==3&&j!==6&&j!==9)line(r,0,r-255,H,gold,10)
 }else fn()
}
function book21(){
 mat('#e6dbc2')
 let k=S(17.32,18.67),zoom=S(18.93,21.57)
 g(810-291*(1-k)-223*zoom,550,1+.24*zoom,-.083*(1-k)+.012,()=>{
 shade(45,35,.33);box(-610*k,-398,615*(1+k),804,17,cobalt);plain()
 for(let d of [1,-1]){
 if(d===-1&&k<.48)continue
 c.save();c.scale(d,1)
 for(let i=6;i>=0;i--)box(0,-370+4*i,579+i*2,744,7,i%2?'#ccbea0':'#fff6dc')
 box(0,-370,578,747,6,grad(0,0,578,0,['#bfad8e','#fff5d9','#fffcee','#f3e5c6']))
 for(let r=0;r<18;r++)line(69,-288+r*33,506-(r%5===4?99:0),-288+r*33,'#93816229',2)
 c.restore()
 }
 g(-282,0,1,0,()=>{turn23()
 text('福格行为模型',0,190,59,navy)},S(18.31,18.82))
 g(292,0,1,0,()=>{
 box(-239,-206,478,408,4,'#fffae9')
 tx('“',-185,-128,121,cobalt)
 text('没有提示，',0,-33,66,navy)
 const p=S(20.52,21.79);if(p)box(-225,39,456*p,71,5,gold)
 text('任何行为都不会发生',0,75,49,navy)
 },S(18.28,18.92))
 for(let i=0;i<5;i++){
 const p=S(17.36+i*.118,18.34+i*.118),x=580*Math.cos(p*Math.PI),h=130*Math.sin(Math.PI*p)
 if(p===1||Math.abs(x)<2)continue
 let path=new Path2D();path.moveTo(0,-370);path.bezierCurveTo(x*.31,-369-h,x*.8,-370-h,x,-370-h*.28);path.lineTo(x,376+h*.28);path.quadraticCurveTo(x*.42,376+h,0,376);path.closePath()
 shade(23,7,.24);c.fillStyle=i===4&&x>0?cobalt:grad(0,0,x,0,['#b29d7b','#fff6dc','#fffdf1','#e4d5b7']);c.fill(path);plain()
 if(i<4&&Math.abs(x)>54){
 c.save();c.clip(path)
 for(let j=0;j<15;j++){
 let Y=-289+39*j,dy=h*Y/370
 c.beginPath();c.moveTo(x*.085,Y);c.quadraticCurveTo(.55*x,Y+1.14*dy,.91*x,Y+.4*dy);c.strokeStyle='#846d4a38';c.lineWidth=2;c.stroke()
 }c.restore()}
 if(i===4&&x>0){c.save();c.scale(x/580,1);text('福格行为模型',288,-144,78,milk);line(64,-42,512,-42,gold,4);text('B = MAP',290,99,95,gold);c.restore()}
 }
 })
}
let real=0;function model(){
 soft33()
 g(810,545,1,0,()=>{
 shade(14,5,.45)
 text('福格行为模型',0,-303,89,white)
 plain()
 line(-610,-159,610,-159,'#ffffff60',2)
 for(let i=0;i<4;i++){
 let a=22.32+i*.13,p=ease(a,a+.35)
 g(-588+392*i,38+65*(1-p),1,0,()=>{
 tx('BMAP'[i],0,0,119,'#218cff')
 let reveal=S(23.15+i*.36,23.91+i*.36);g(0,245+32*(1-reveal),1,0,()=>text(['行为','动机','能力','提示'][i],0,0,74,white),reveal)
 if(i)tx(i===1?'=':'×',-196,0,67,white)
 },p)
 }
 },S(22.18,22.58))
}
function goal21(){
 presenter33()
 let p=S(27.15,28.08),r=S(29.61,30.56)

 section(1,'动机',132,134,white)
 tx('我想做什么？',1058,176+9*r,66,white)
 const num=Math.round(7*S(27.44,28.37)+12*S(28.53,29.74))
 panel('goal'+num,1055,548+27*(1-p),943,(1-r)*S(26.51,27.12))
 mouse(1369,722,29.64,.79)
 panel('read',1042,641+21*(1-r),954,r)
 if(r>0){
 const k=S(30.47,31.21),m=S(32.46,33.39)
 if(k)box(631,752,471*k,9,4,'#df332b')
 if(m)box(627,840,482*m,9,4,'#df332b')
 }
 mouse(1370,909,34.31,.82)
 pet(1356,1000+302*(1-S(27.19,27.8)),186,{dir:-1,look:-.19+.28*beat(28.34,29.32),energy:leap(27.19,27.8),alpha:fade(27.19,29.65)})
}
function prompt21(){
 presenter33()
 section(3,'提示',148,146,milk)
 const d=S(44.58,45.26)

 const a=S(46.67,47.04),b=S(48.6,49.06),r=S(49.61,50.3)
 let f=Math.max(0,Math.min(116,Math.round((t-46)*24)))
 g(1053,553,1,0,()=>{
 const img=ui[f];if(img&&d>0)g(0,0,1.36+.136*S(46.38,49.48),0,()=>{shade(17,9);c.drawImage(img,-310,-265)},d*(1-r))
 },1)
 mouse(1353,242,46.97,.74)
 g(460,230,.76,0,()=>{icon18(0,0,123+11*recoil(46.7),beat(46.66,46.86),true);spark(0,0,46.78,111)},fade(45.21,48.67,.44))
 panel('list',1053,625-67*r,930,r)
 if(r>0){let k=S(50.5,51.43);if(k)box(661,397,327*k,7,3,'#df332b')}
 g(1053,80,1,0,()=>tx('微信读书划线',0,0,55,milk),S(44.68,45.19))
 mouse(973,392,52.53)
}
function recap(){
 soft33()
 const q=(a,b)=>{let p=clamp((real-a)/(b-a));return p*p*(3-2*p)}
 let p=q(51.94,52.6),k=q(53.56,54.05),r=q(54.86,55.34)
 const arrow=q(52.22,52.64),hint=q(52.43,52.84)
 g(810-388*p+388*k,495-190*k,1-.27*p+.09*k,0,()=>{
 tx('微信读书划线',0,-176,65,white)
 text('「简单才能改变行为」',0,0,79,white)
 line(-318,74,-318+636*q(51.15,51.9),74,gold,12)
 })
 g(810,485,1,0,()=>{
 line(-90,0,-90+180*arrow,0,gold,10)
 g(90,0,q(52.5,52.67),0,()=>{line(-34,-31,0,0,gold,10);line(-34,31,0,0,gold,10)})
 },arrow*(1-q(53.42,53.66)))
 g(1187+68*(1-hint),494,1,0,()=>{
 tx('行动提示',0,-127,51,gold)
 text('先圈出视频前 5 秒',0,0,63,white)
 },hint*(1-q(53.42,53.66)))
 g(810-385*r,707+70*(1-k),1,0,()=>{
 shade(22,12);fill18(ticket(606,345,-56,20,22),cream,navy,3);dash(-265,-56,265,-56,cobalt)
 tx('我的目标',0,-111,46,cobalt);text('剪一条口播视频',0,48,68,navy)
 },k)
 g(1195,707+90*(1-r),1,0,()=>{
 shade(22,12);fill18(ticket(606,345,-56,20,22),gold,navy,3);dash(-265,-56,265,-56,navy)
 tx('现在先做',0,-111,46,night);text('圈选前 5 秒',0,48,80,night)
 },r)
 g(810,708,r,0,()=>{line(-47,0,47,0,white,8);line(22,-24,47,0,white,8);line(22,24,47,0,white,8)})
}
const pets={}
async function cutCat(){
 const sheet=await loadImage('assets/cat-sheet.png')
 for(let [name,x,w,mask] of [['front',150,310,[[105,435,25,22],[184,433,25,22],[137,450,26,23]]],['side',560,700,[[578,386,28,30],[629,400,23,25]]],['rear',1310,330,[]]]){
 const src=createCanvas(w,820),cx=src.getContext('2d');cx.drawImage(sheet,-x,0)
 const im=cx.getImageData(0,0,w,820),b=im.data
 // Remove the solid paper surrounding the drawn figure, preserving enclosed highlights.
 const seen=new Uint8Array(w*820),Q=[0]
 while(Q.length){let i=Q.pop();if(i<0||i>=seen.length||seen[i]||b[i*4]<108)continue
 seen[i]=1;Q.push(i+1,i-1,i+w,i-w)}
 for(let i=0;i<seen.length;i++)if(seen[i]){
 let j=i*4;let a=clamp((238-b[j])/190)
 b[j]=39;b[j+1]=34;b[j+2]=31;b[j+3]=a*255}
 cx.putImageData(im,0,0)
 const part=(path)=>{let m=createCanvas(w,820),a=m.getContext('2d');a.clip(new Path2D(path));a.drawImage(src,0,0);return m}
 let set=pets[name]={whole:src}
 if(name==='side'){
 set.tail=part('M0 80H231V435L204 487L127 471L0 470Z')
 set.head=part('M410 256H690V560L495 558L453 510L414 475Q406 456 410 435Z')
 set.body=part('M68 575L138 432L248 433L390 426L449 422L517 513L508 626L416 694Q382 636 258 651C221 655 231 686 104 697Z')
 set.hind=part('M0 564L152 555L192 682L166 777H0Z')
 set.fore=part('M415 555L533 557L581 740V790H408L404 694L378 660Z')
 set.farH=part('M192 685Q237 659 250 653L295 653L310 770H216Z')
 set.farF=part('M339 656Q390 665 406 696L380 764H309Z')
 }else{
 set.tail=part('M0 64H330V320L191 328L185 379L119 379L110 330L0 326Z')
 set.body=part('M0 490H330V792H0Z')
 set.head=part('M0 330H102L113 369L190 369L205 328H330V485Q164 620 0 485Z')
 }
 }
}
function beat(a,b){return Math.sin(Math.PI*v(a,b))**2}
function recoil(a,d=.5){let f=v(a,a+d);return Math.sin(f*Math.PI*3)*(1-f)**2}
function leap(a,b){let h=v(a,b);return 4*h*(1-h)}
function settle(a,d=.66){return ease(a,a+d*.65)+.085*recoil(a+d*.33,d*.67)}
function pet(x,y,h,opt={}){
 let {face='side',dir=1,step=0,look=0,paw=0,squish=0,lean=0,energy=0,alpha=1,shadow=1}=opt
 if(alpha<=0||h<1)return
 if(t>=34.49){
 let k=h/649,bob=step*Math.abs(Math.sin(t*12))
 g(x,y-14*bob,k,lean*.45+.035*step*Math.sin(t*12),()=>{
 c.scale(dir*(1+.04*squish),1-.06*squish+.01*Math.sin(t*4))
 c.shadowColor='#ffffff99';c.shadowBlur=29
 c.shadowColor='#ffffffcc';c.drawImage(pets.side.whole,-343,-762);c.shadowBlur=6;c.drawImage(pets.side.whole,-343,-762)
 },alpha);return
 }
 const side=face==='side',kit=pets[face],o=side?343:face==='front'?154:163
 const rhythm=t*3.4,motion=Math.sin(15.7*t)
 const blink=Math.max(...[.52,2.24,5.06,8.8,11.38,12.87,16.06,19.57,21.67,29.55,33.51,36.91,38.76,42.61,45.37,49.18,54.73,57.92,60.68,62.82,63.82].map(z=>beat(z,z+.18)))
 const k=h/649
 if(shadow>0)g(x,y-2,k,0,()=>{c.fillStyle='#381f1726';c.beginPath();c.ellipse(0,0,(side?262:129)*shadow,16*shadow,0,0,7);c.fill()},alpha*shadow)
 g(x,y-step*8*Math.abs(motion)*k,k,lean,()=>{
 c.scale(dir*(1+.049*squish),1-.077*squish+.005*Math.sin(rhythm))
 c.translate(-o,-762)
 const joint=(part,X,Y,r,fn)=>{
 c.save();c.translate(X,Y);c.rotate(r);c.translate(-X,-Y);c.drawImage(kit[part],0,0);if(fn)fn();c.restore()}
 const sw=.085*Math.sin(3.6*t-1)+.055*Math.sin(5*t)+.14*energy
 joint('tail',side?158:o,side?462:371,sw)
 if(side){
 joint('farH',254,640,step*.48*motion)
 joint('farF',365,659,-step*.41*motion)
 joint('hind',123,612,-step*.41*motion)
 joint('fore',467,605,step*.45*motion-paw*.89)
 }
 c.drawImage(kit.body,0,0)
 if(side){dot(460,533,58,'#262220');dot(466,601,45,'#262220')}
 else dot(o,470,100,'#262220')
 joint('head',side?468:o,side?478:521,look+.018*Math.sin(rhythm-.22),()=>{
 if(face==='rear'||blink<.02)return
 for(let [X,Y] of side?[[590,401]]:[[113,439],[193,439]]){
 c.save();c.translate(X,Y);c.beginPath();c.ellipse(0,0,14,13,0,0,7);c.clip()
 c.fillStyle='#241f1c';c.fillRect(-16,-14*blink-12,32,14*blink);c.fillRect(-16,11-12*blink,32,14*blink)
 if(blink>.77){c.beginPath();c.moveTo(-10,3);c.quadraticCurveTo(0,-7,10,3);c.strokeStyle='#ffe8cc';c.lineWidth=4;c.stroke()}c.restore()
 }
 })
 },alpha)
}
const smallBlur=createCanvas(135,90),blurCtx=smallBlur.getContext('2d')
function folds23(side,p){
 const hash=(i,j)=>{let a=Math.sin(481*i+j*7.98+side*2.17)*48726;return a-Math.floor(a)}
 let grid=[],span=340+640*p,depth=262-95*p
 for(let j=0;j<=5;j++){
 let row=[]
 for(let i=0;i<=15;i++){
 let u=i/15*2-1,v=j/5
 let x=span*(u*(1-.2*v*(1-p))+.051*(hash(i,j)-.5))
 let y=side*(v*depth+(hash(i,j+6)-.5)*60+39*Math.sin(u*7+j*.4+side*2+p*4)-u*u*118*(1-p)*v+(.65+u*.18)*1060*p*p-64*(1-p))
 let z=(hash(i,j+12)-.5)*117+Math.sin(u*7+v*2+p*4)*52
 row.push([x,y,z])
 }
 grid.push(row)
 }
 function tri(a,b,d){
 let u=b.map((x,i)=>x-a[i]),v=d.map((x,i)=>x-a[i])
 let x=u[1]*v[2]-u[2]*v[1],y=u[2]*v[0]-u[0]*v[2],z=u[0]*v[1]-u[1]*v[0]
 let light=(.24*x+.42*y+.86*z)*Math.sign(z)/Math.hypot(x,y,z)
 let q=Math.round(174+65*light)
 let col=(val)=>'rgb('+val+','+val+','+Math.min(255,val+6)+')'
 let grad=c.createLinearGradient(a[0],a[1],d[0],d[1]);grad.addColorStop(0,col(q-39));grad.addColorStop(1,col(q+15))
 c.fillStyle=c.strokeStyle=grad;c.lineWidth=1.7;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.closePath();c.stroke();c.fill()
 }
 for(let j=4;j>=0;j--)for(let i=0;i<15;i++){
 let a=grid[j][i],b=grid[j][i+1],d=grid[j+1][i],e=grid[j+1][i+1]
 if(hash(i,j)>.5){tri(a,b,e);tri(e,d,a)}else{tri(d,a,b);tri(b,e,d)}
 }
}
function unfold23(){
 let p=S(.69,1.32),z=S(2.39,3.04),entry=S(.55,.85)
 c.drawImage(base,0,0,W,H)
 if(z){c.save();c.globalAlpha=S(2.39,2.68);mat(cream);c.restore()}
 g(810,817-277*z,.475+.525*z,0,()=>{
 c.translate(-810,-540)
  const width=784+304*z, spread=S(.75,1.32)
 if(spread>0){
 c.save()
 if(p<.98){c.beginPath();c.roundRect(810-845*p,540-580*p*p,1690*p,1160*p*p,45);c.clip()}
 g(810,540,.8+.2*spread+.025*recoil(1.23),0,()=>{
 g(-501*spread+120*z,14-99*z,1,-.128*spread,()=>{
 shade(35,10,.36);box(-251,-285,502,570,24,white);plain()
 box(-237,-271,474,542,15,cobalt)
 text('福格行为模型',-74,-199,46,white);line(-194,-135,132,-135,gold,4)
 pet(-84,203,265,{look:-.15*beat(.94,1.73),energy:beat(1.22,1.78)})
 },1-z)
 g(504*spread-120*z,14+89*z,1,.14*spread,()=>{
 shade(35,10,.36);box(-237,-283,474,566,22,white);plain()
 box(-224,-269,448,538,14,night)
 tx('剪口播视频',63,-193,51,white)
 c.drawImage(A.strip,410,0,169,132,-126,-116,325,255)
 for(let i=0;i<4;i++)c.drawImage(A.strip,i*200+48,0,104,132,-159+i*90,162,86,80)
 line(60,157,60,247,gold,6)
 },1-z)
 g(0,-20*z,width/620,-.045*(1-z),()=>{
 shade(27*(1-z),12*(1-z),.32*(1-z));box(-319,-239,638,478,22,"rgba(255,255,255,"+(1-z)+")");plain()
 c.drawImage(A.read,-310,-230)
 if(z)box(-269,-58,260*z,6,2,'#df332b')
 if(z)box(-269,129,313*z,6,2,'#df332b')
 })
 },1)
 c.restore()
 }
 if(p<1)g(810,540+23*Math.sin(t*9),.24+.76*entry,-.23*(1-p),()=>{
 folds23(-1,p);folds23(1,p)
 },(1-S(1.00,1.145))*S(.55,.69))
 })
 g(268-90*z,352+25*(1-S(.68,1)),1,0,()=>{
 icon18(0,-159,104,0,true)
 tx('读书划线',0,-32,69,night)
 box(-200,24,400,93,10,gold)
 tx('变成具体任务',0,69,56,night)
 },S(.68,1)*(1-z))
}

function turn23(){
 const begin=18.94,end=19.94
 const h=S(18.99,19.62),b=S(19.08,19.82),tail=S(19.18,19.92)
 const dip=beat(18.89,19.2),rise=beat(19.16,19.66),settled=beat(19.62,19.94)
 const y=91+6*dip-11*rise+3*settled, strength=fade(begin,end,.163)
 const original=()=>pet(-3,y,322,{face:t<19.4?'rear':'side',look:.12*beat(20.43,21.58),paw:beat(20.41,21.24)})
 if(!strength){original();return}
const ctx=c,buf=createCanvas(420,460)
 c=buf.getContext('2d');c.translate(210,324)
 g(-3,y,322/649,0,()=>{
 const black='#262220',light='#ffead3'
 c.translate(0,-762)
 const mix=(a,z,u=b)=>a+(z-a)*u
 function shape(u,a,z,col=black){
 let k=0,pts=a.map(m=>typeof m==='string'?m:mix(m,z[k++],u))
 c.fillStyle=col;c.fill(new Path2D(pts.join(' ')))
 }
 function leg(x,y,w,r){
 g(x,y,1,r,()=>{c.beginPath();c.roundRect(-w/2,-174,w,174,w*.39);c.fillStyle=black;c.fill()})
 }
 dot(0,758,1,black)
 c.save();c.translate(0,758);c.scale(1+b,.12);dot(0,0,128,'#381f1726');c.restore()
 // The far paws emerge from behind the near pair in succession.
 let far=S(19.32,19.70)
 if(far>.05){
 leg(-44-42*far,656+102*far-29*beat(19.21,19.52),78*far,-.26)
 leg(40-19*far,645+93*far-19*beat(19.37,19.71),68*far,.25)
 }
 let hind=S(19.33,19.79),fore=S(19.06,19.58)
 leg(-64-199*hind,762-13*hind-43*beat(19.33,19.79),96-31*hind,.43*hind)
 leg(68+112*fore,762+2*fore-58*beat(19.06,19.58),92-5*fore,-.42*fore)
 shape(b,['M',-107,524,'C',-174,617,-106,701,-71,695,'Q',-41,655,76,680,'C',148,656,149,539,79,486,'C',40,434,-69,438,-107,524,'Z'],[-218,469,-294,615,-248,717,-156,684,-53,608,94,674,197,723,166,514,173,437,59,482,-74,423,-218,469])
 // Tail follows the pelvis with a delayed reverse curve.
 c.save()
 c.translate(mix(0,-187,tail),mix(391,472,tail))
 c.rotate(-.065*Math.sin(3.6*t-1)-.055*Math.sin(5*t)-.13*beat(19.24,19.77))
 c.strokeStyle=black;c.lineWidth=63;c.lineCap='round';c.beginPath();c.moveTo(0,94*beat(19.09,19.84))
 c.bezierCurveTo(mix(-68,117,tail),mix(-131,-224,tail),mix(89,-107,tail),mix(-142,-182,tail),mix(15,-92,tail),mix(-240,-320,tail));c.stroke();c.restore()
 // The muzzle leads the shoulder, followed by the visible ear and whiskers.
 g(177*h+18*beat(19.17,19.63),-30*h-16*rise,1,.048*beat(19.12,19.51),()=>{
 shape(h,['M',-104,429,'Q',-93,302,-66,344,'L',-27,375,'Q',0,363,36,371,'Q',111,286,104,423,'C',158,578,39,601,-85,555,'Q',-137,521,-104,429,'Z'],[-63,399,-108,275,-51,329,-32,345,-29,327,-21,315,-6,286,22,368,123,402,139,517,3,570,-177,563,-63,399])
 shape(h,['M',58,416,'Q',91,409,108,446,'Q',114,489,75,514,'L',32,503,'Z'],[50,407,86,416,134,464,142,503,35,566,-34,510])
 let eye=S(19.23,19.51)
 g(95-26*eye,454-24*eye,eye,0,()=>{
 c.fillStyle=light;c.fill(new Path2D('M-9 7Q-13 -23 0 -9Q22 7 7 10Z'))
 c.strokeStyle=light;c.lineWidth=2.7
 for(let j=0;j<3;j++)line(-47,30+j*5,-72+j*5,35+12*j,light,2.6)
 dot(55,28,8,black);dot(55,28,4,light)
 })
 })
 })
 if(strength<1){
 let a=c.getImageData(0,0,420,460);c.clearRect(-210,-324,420,460);original()
 c.resetTransform();c.putImageData(join23(a,c.getImageData(0,0,420,460),strength),0,0)
 }
 c=ctx
 c.drawImage(buf,-210,-324)
}
function edge23(img){
 let a=img.data,w=img.width,n=a.length/4,f=new Float32Array(n)
 for(let i=0;i<n;i++)f[i]=a[4*i+3]>127?300:-300
 for(let k of [1,-1])for(let i=k===1?w+1:n-w-2;i>=w+1&&i<n-w-1;i+=k){
 let s=f[i]>0?1:-1
 for(let j of [i-k,i-k*w,i-k*w-k,i-k*w+k]){
 let m=f[j]*s
 f[i]=s*Math.min(f[i]*s,m<0?.5:m+(Math.abs(i-j)===1||Math.abs(i-j)===w?1:1.414))
 }}
 return f
}
function join23(a,b,u){
 let p=edge23(a),q=edge23(b),o=a.data,r=b.data
 for(let i=0;i<p.length;i++){
 let j=i*4,d=p[i]*u+q[i]*(1-u)
 let f=clamp(d+.5)
 for(let k=0;k<3;k++)o[j+k]=(p[i]>0?o[j+k]:[38,34,32][k])*u+(q[i]>0?r[j+k]:[38,34,32][k])*(1-u)
 o[j+3]=Math.round(255*f)
 }
 return a
}

function wake(){
 let u=rawT-(rawT>=.61?13/60:0),b=clamp((sec-.265)/.13),p=clamp((sec-.46)/.34)**1.25,h=S(3.27,3.85)
 c.drawImage(base,0,0)
 if(b){
 blurCtx.drawImage(base,0,0,135,90)
 let img=blurCtx.getImageData(0,0,135,90),data=img.data
 for(let step of [4,540,4,540]){
 let src=data.slice()
 for(let i=0;i<data.length;i++){
 let pos=step===4?(i>>2)%135:Math.floor(i/540),n=step===4?135:90,sum=0
 for(let j=-3;j<=3;j++)sum+=src[i+step*Math.max(-pos,Math.min(j,n-1-pos))]
 data[i]=sum/7
 }}
 blurCtx.putImageData(img,0,0)
 g(0,0,1,0,()=>{c.filter='none';c.save();c.resetTransform();c.drawImage(smallBlur,-60,-40,1740,1160);box(0,0,W,H,0,'#07152477');c.restore()},b)
 }
 let cx=1060-396*h,cy=541,w=902+354*h
 if(p){
 c.save()
 if(p<1){c.beginPath();c.roundRect(810-828*p,540-535*p,1656*p,1070*p,42);c.clip()}
 g(306,530,1,-.025,()=>{
 icon18(0,-320,137,0,true)
 tx('明天试一下',0,-190,47,white)
 text('把读书笔记',0,63,84,white);text('变成行动',0,191,99,white)
 line(-197,260,196,256,gold,10)

 },(1-h)*S(.88,1.08))
 g(cx,cy,w/620,-.025*(1-h),()=>{
 if(t<8.94)c.drawImage(A.read,-310,-230)
 let k=S(4.05,4.59),a=S(5.31,5.84),d=S(6.74,7.33),e=S(8.54,8.94)
 if(k)box(-269,-58,260*k,6,2,'#df332b')
 if(a)box(-270,27,245,39,11,null,'rgba(223,51,43,'+a+')',4)
 if(d)box(-269,129,313*d,6,2,'#df332b')
 if(e)g(0,0,1,0,()=>{c.drawImage(A.task,-310,-230,620,460)},e)
 })
 c.restore()
 }

 if(sec>.24&&sec<.89){
 let q=clamp((sec-.35)/.49),v=5*q*q*(3-2*q),i=Math.min(4,Math.floor(v)),mix=v-i
 let rise=1-(1-clamp((sec-.24)/.19))**3
 let k=(.54+.27*rise+.96*q*q)*(1+.03*Math.sin(q*3))
 g(810,547+115*(1-rise),k,-.37*(1-rise)+.07*Math.sin(q*5),()=>{
 for(let j=0;j<2;j++)g(0,0,1,0,()=>c.drawImage(A['m'+[2,5,7,9,11,13][i+j]],-540,-450),j?mix:1-mix)
 },rise*clamp((.89-sec)/.15))
 }
 g(1456,840+50*(1-h),.62,0,()=>{
 c.save();c.beginPath();c.roundRect(-221,-385,442,770,63);c.clip();c.drawImage(base,470,0,620,1080,-221,-385,442,770);c.restore()

 },h)
 mouse(430,618,5.41,.87);mouse(1170,894,8.52,.94)
}
function poster25(){
 const a=S(10.26,10.79)
 mat('#f4f3ef')
 g(810,540,.675,0,()=>{
 c.drawImage(A.poster,0,0,1130,602,-565,-800,1130,602)
 box(-512,-198,1024,942,1,'#e9e1d1')
 for(let i=5;i>=0;i--)box(-499,-192+i*6,998,893,7,i%2?'#b9ab91':'#fffdf6')
 box(-499,-192,998,894,7,grad(-499,0,499,0,['#f6eedc','#fffef9','#fffdf6','#efe4d2']))
 tx('读书笔记   /   福格行为模型',0,-114,36,night)
 line(-404,-67,404,-67,'#ac9f87',2)

 const lines=['每次看书划重点，我都觉得醍醐灌顶，想着明天就去试试。','可实际上，划完重点就把书丢到一边，跟没看一样。','','如果把书里的观点放进今天的生活里，会发生什么？','我想先从一件很小的事开始。','','','','比如，我想剪一条口播视频。打开剪辑软件，面对一长串','素材时，光是决定从哪儿开始，就已经让我犹豫了很久。','','这次，我只需要选中视频的前十秒。','把这一步写下来，下次打开素材，就知道要做什么了。']
 lines.forEach((l,i)=>{if(l)tx(l,-405,-4+i*49,29,'#625c51','left')})
 if(a){box(-289,-199,23,463*a,2,'#f6e10088');if(a>.87)line(-287,255,-287+621*S(10.75,11.28),249,'#ffe400cc',78)}
 text('简单才能改变行为',12,256,72,'#201e19')
 tx('7',0,665,25,night)
 })
}
function stack(){c.drawImage(base,0,0)}
function oldStack(){
 if(t<12.1){poster25();return}
 const p=S(9.46,10.15),k=S(10.71,11.31),z=S(13.25,14.02)
 mat(cream)
 host(800-467*z,.95-.19*z)
 g(0,74*(1-p),1,-.025,()=>{
 shade(20,9);box(65,248,471,219,15,milk,cobalt,3);plain()
 text('我每次看书',295,318,57,navy)
 if(k)box(171,360,237*k,78,4,gold)
 text('划重点',291,401,69,night)
 g(168+251*k,403-79*leap(10.41,10.8)-180*S(11.24,11.69),1,.22-.16*k,()=>{
 box(-32,-182,64,149,10,'#ffd32a',night,2);box(-34,-64,68,27,3,night);box(-14,-39,28,28,2,night);box(-11,-11,22,19,2,'#faa71e')
 },fade(10.23,11.58))
 },p*(1-z))
 stamp('明天就试试',287,617,fade(12.08,13.52)*1.04)
 const pile=S(11.31,14.79),sweep=S(14.78,15.56),peek=leap(14.11,14.76),spring=leap(14.93,15.46)
 const px=1360-338*z-41*beat(14.65,14.98)+126*sweep
 const py=906-156*spring-112*peek+21*recoil(15.42)
 pet(px,py,372+87*z,{dir:-1,step:leap(13.23,14.03),look:-.28+.37*k-.11*peek+.15*Math.sin(6*t)*pile,energy:peek-spring,paw:beat(14.75,15.36),squish:.86*beat(14.65,14.98)+.8*beat(15.39,15.63),shadow:1-.91*spring})
 for(let i=0;i<16;i++){
 let start=11.4+2.89*(1-(1-i/16)**1.74),a=v(start,start+.51),b=v(14.78+(15-i)*.018,15.47+(15-i)*.018)
 if(a<=0||b>=1)continue
 const left=1300-269*z+51*Math.sin(4*i),top=921-i*30
 let e=settle(start,.63)
 g(left+232*(1-e)+1190*b*b-37*beat(14.73,14.97),top-907*(1-a*a)-174*leap(14.78+(15-i)*.018,15.47+(15-i)*.018)+13*recoil(start+.46),.84+.06*Math.cos(i),.086*Math.sin(i*12.1)+.55*(1-e)+b*(1.5+i%4),()=>{
 shade(13,7,.25);fill18(ticket(615,183,-30,13,9),i%4===1?ice:milk,cobalt,3)
 dash(-274,-30,274,-30,'#4774ab',2,7)
 tx('书摘    /    '+String(i+1).padStart(2,'0'),-265,-59,30,navy,'left')
 if(i===15)text('简单才能改变行为',0,30,55,navy)
 else {line(-256,10,173+i%3*27,10,i%2?gold:'#ced9de',15);line(-256,53,52+i*6,53,'#c8d2d2',12)}
 },S(start,start+.21))
 }
 g(1066,270+57*(1-settle(15.76)),1,-.036,()=>{text('跟没看一样',0,0,96,navy);line(-214,78,218,70,gold,9)},S(15.76,16.14))
}
function walk22(){
 const ramp=(a,b)=>{const x=clamp((real-a)/(b-a));return x*x*(3-2*x)}
 const solo=ramp(34.12,35.36)-ramp(37.65,38.45)
 if(solo>0){
 soft33()
 let w=454+(1152/.845-454)*solo,h=797+(768/.845-797)*solo,x=294+516*solo-w/2,y=230-85*solo
 c.save();c.beginPath();c.roundRect(x,y,w,h,52);c.clip()
 const sw=1080*w/h;c.drawImage(base,(1-solo)*775.5+solo*810-sw/2,0,sw,1080,x,y,w,h);c.restore()
 const catIn=ramp(34.34,35.19),catOut=ramp(37.34,37.95)
 const progress=catIn-catOut
 pet(x+w+215-229*progress,y+h-18-55*Math.sin(Math.PI*progress),234,{dir:-1,alpha:progress,step:Math.sin(Math.PI*progress)})
 const sx=x+w+215-229*progress,sy=y+h-18
 for(let [dx,dy,delay,size,col] of [[-142,-191,35.15,.89,gold],[15,-279,35.47,.62,white],[144,-146,35.76,.78,gold],[-99,-255,35.97,.53,white],[89,-269,36.24,.72,gold],[-169,-140,36.51,.58,white]]){
 const pulse=Math.sin(Math.PI*clamp((real-delay)/1.18))**2
 if(pulse>.001)sparkle(sx+dx,sy+dy-24*ramp(delay,delay+.92),1.22*size*pulse*progress,col)
 }
 if(solo>=1)return
 }else presenter33()
 g(0,0,1,0,()=>{
 section(2,'能力',132,134,white)
 const k=S(40.78,41.24),p=S(37.82,38.34),d=S(41.02,42.24)
 tx('从哪儿下手？',1058,185,66,white)
 panel('read',1042,641,954,1-p)
 panel('task',1042,641-114*k,954-176*k,p*(1-k))
 panel('mini',1042,527,778,k)
 let u=S(35.25,36.01)*(1-p)
 if(u)box(627,840,482*u,9,4,'#df332b')
 mouse(1030,885,40.78,.8)
 g(1042,927+50*(1-k),1,0,()=>timeline(0,0,871,1-.5*d),k)
 },1-ramp(34.02,34.39)+ramp(38.32,38.61))
}
function drag(){walk22()}
function final22(){
 const e=S(60.21,60.86),z=S(61.83,62.7)
 soft33()
 const x=810+225*e
 panel('mini',x,423+120*e,812,1-e)
 g(810,902,1,0,()=>timeline(0,0,812,.5),1-e)
 mouse(1074,658,60.24,.8)
 panel('done',x,528+146*z,906-550*z,e*(1-z))
 const h=leap(61.96,62.6),k=S(61.94,62.65)
 const squeeze=beat(61.69,61.99)+.82*beat(62.51,62.81)-.49*h
 const catX=245+565*k,catY=786-176*h-112*k+13*recoil(62.61)

 const a=S(60.28,60.94)
 if(a){
 const blueIn=S(62.16,62.8)
 g(972,411,blueIn,0,()=>dot(0,0,165,'#047bd2'),blueIn)
 pet(catX,catY+459*(1-a),364+66*k,{face:"front",lean:(-.126+.224*S(62.10,62.48))*h,step:leap(60.38,61.03),squish:squeeze,energy:-h+.55*recoil(62.56,.91),look:.11*Math.sin(t*5)+.13*beat(62.54,63.15),shadow:1-h,alpha:a})
 }
 spark(1056,433,60.68,374)
 for(let [x,y,off,size,col] of [[518,392,0,.92,gold],[625,204,.17,.62,white],[1155,239,.27,.9,gold],[1225,478,.44,.57,white],[1093,655,.15,.72,gold],[532,605,.33,.55,white]]){
 const f=clamp((real-60.46-off)/.33)
 sparkle(x,y+36*(1-f),size*f*(.77+.25*Math.sin(9*(real-off))),col)
 }
 
 g(810,855+61*(1-settle(62.68)),1,0,()=>{text('今天，先做一件小事。',0,0,91,white);line(-159,93,159,93,gold,9)},S(62.65,63.09))
}
function soft33(){
 blurCtx.drawImage(base,0,0,135,90)
 let img=blurCtx.getImageData(0,0,135,90),data=img.data
 for(let step of [4,540,4,540]){
 let src=data.slice()
 for(let i=0;i<data.length;i++){
 let pos=step===4?(i>>2)%135:Math.floor(i/540),n=step===4?135:90,sum=0
 for(let j=-3;j<=3;j++)sum+=src[i+step*Math.max(-pos,Math.min(j,n-1-pos))]
 data[i]=sum/7
 }}
 blurCtx.putImageData(img,0,0)
 g(0,0,1,0,()=>{c.filter='none';c.save();c.resetTransform();c.drawImage(smallBlur,-60,-40,1740,1160);box(0,0,W,H,0,'#07152477');c.restore()},1)
 
}
function presenter33(){
 soft33()
 c.save();c.beginPath();c.roundRect(67,230,454,797,52);c.clip()
 c.drawImage(base,468,0,615,1080,67,230,454,797);c.restore()
}
async function main(){
 for(let i of [2,5,7,9,11,13])A['m'+i]=await loadImage('v29/m'+i+'.png')
 A.pages=await loadImage('v29/sheet.png')
 A.cover=createCanvas(640,840)
 let saved=c;c=A.cover.getContext('2d')
 box(0,0,640,840,0,'#e7e6e1');box(7,0,22,840,0,'#a6a4a0')
 for(let i=0;i<15;i++)line(35+i,0,35+i,840,'#0000000c',1)
 let face=person(false,35),fc=face.getContext('2d'),buf=fc.getImageData(0,0,960,540)
 for(let j=0;j<buf.data.length;j+=4){let b=buf.data,l=18+.37*b[j+1];b[j]=l;b[j+1]=l;b[j+2]=l}
 fc.putImageData(buf,0,0);c.drawImage(face,-205,125,1070,603)
 c.globalCompositeOperation='source-atop';c.globalCompositeOperation='source-over'
 box(0,713,640,127,0,'#e7e6e1')
 c=saved
 await cutCat();await init21();A.poster=await loadImage('v25/poster.jpg');for(let n=0;n<=116;n++)ui[n]=await loadImage("v20/live/"+n+".png")

 ;[icon,cat,reader]=await Promise.all(['own.png','assets/cutcat.png','reader.png'].map(f=>loadImage(f)))
function soft33(){
 blurCtx.drawImage(base,0,0,135,90)
 let img=blurCtx.getImageData(0,0,135,90),data=img.data
 for(let step of [4,540,4,540]){
 let src=data.slice()
 for(let i=0;i<data.length;i++){
 let pos=step===4?(i>>2)%135:Math.floor(i/540),n=step===4?135:90,sum=0
 for(let j=-3;j<=3;j++)sum+=src[i+step*Math.max(-pos,Math.min(j,n-1-pos))]
 data[i]=sum/7
 }}
 blurCtx.putImageData(img,0,0)
 g(0,0,1,0,()=>{c.filter='none';c.save();c.resetTransform();c.drawImage(smallBlur,-60,-40,1740,1160);box(0,0,W,H,0,'#07152477');c.restore()},1)
 
}
function presenter33(){
 soft33()
 c.save();c.beginPath();c.roundRect(67,230,454,797,52);c.clip()
 c.drawImage(base,468,0,615,1080,67,230,454,797);c.restore()
}
function scene31(u){
 const R=(a,b)=>{let x=clamp((u-a)/(b-a));return x*x*(3-2*x)}
 function poly(pts,col){c.beginPath();for(let [x,y] of pts)c.lineTo(x,y);c.closePath();c.fillStyle=col;c.fill()}
 function grid(){for(let i=0;i<52;i++){line(i*34,0,i*34,H,'#42626330',1.6);line(0,i*34,W,i*34,'#42626330',1.6)}}
 function plane(x,y,z,r){
 g(x,y,z,r,()=>{
 shade(30,16,.28);poly([[0,0],[-669,346],[-443,440],[-18,751]],'#dddeda');plain()
 poly([[0,0],[-669,346],[-444,441]],grad(-550,430,0,0,['#f7f7f4','#d4d5d2']))
 poly([[0,0],[-444,441],[-390,620]],'#929e9e')
 poly([[0,0],[-390,620],[-283,546]],'#b2bdbc')
 poly([[0,0],[-283,546],[-18,751]],grad(-193,644,0,0,['#eae9e4','#cacbc9']))
 line(0,0,-284,546,'#ffffff85',2)
 })
 }

 c.save();c.resetTransform();c.drawImage(base,0,0);c.restore()
 if(u<16.405){
 if(u>=13.26){
 soft33()
 const progress=R(13.28,13.72)*(1-R(16.12,16.40))
 c.save();c.resetTransform()
 c.globalAlpha=progress
 const w=1320*(.96+.04*progress+.035*R(13.72,15.98)),h=w/1.5
 c.beginPath();c.roundRect(810-w/2,516-h/2,w,h,44);c.clip()
 c.drawImage(base,810-w/2,516-h/2,w,h);c.restore()
 if(u>=13.54)return
 }
 if(u<10.66)return
 let p=R(10.66,11.03),out=R(13.26,13.54),a=p*(1-out),ease=1-Math.pow(1-clamp((u-10.66)/1.22),2.4)
 if(u<13.26)g(0,0,1,0,soft33,a)
 g(809+831*(1-ease),459-955*(1-ease)+55*out,1.035-.065*ease+.02*R(11.88,13.26),.14*(1-ease),()=>{
 shade(27,11,.38);box(-675,-346,1268,729,1,'#e7e6e2');plain()
 shade(25,8,.24);box(-594,-396,1264,728,1,'#fffefa');plain()
 text('练习1：对困难习惯进行分析',-527,-287,68,ink,'left')
 tx('《福格行为模型》   只要足够简单，就能实现改变',-526,-198,31,'#64625f','left')
 line(-527,-144,605,-144,'#aca9a3',2)
 const lines=['写下一个你过去尝试养成','却没能坚持下来的困难习惯。','如果你没有任何想法，那可以分析这个习惯：','每天多吃蔬菜。']
 for(let i=0;i<4;i++){
 let y=-64+i*98
 if(i<2){
 c.font='66px Yan'
 let w=c.measureText(lines[i]).width
 box(-532,y-36,(w+9)*(i?R(11.68,12.07):R(11.21,11.68)),79,2,'#ffcc55')
 }
 text(lines[i],-527,y,i<2?66:46,'#23201a','left')
 }
 },a)
 g(810,935+12*(1-R(11.58,12.05)),1,0,()=>{shade(9,3,.7);
 line(-610,-47,610,-47,'#ffffff52',2);dot(-610+1220*R(11.58,13.24),-47,7,'#ffca52')
 text('这句，明天就试试。',0,20,52,white)
 },a*R(11.58,12.05))
 return
 }
 let enter=R(16.405,16.88),fly=R(18.02,18.69)
 blurCtx.drawImage(base,0,0,135,90)
 let img=blurCtx.getImageData(0,0,135,90),data=img.data
 for(let step of [4,540,4,540]){
 let src=data.slice()
 for(let i=0;i<data.length;i++){
 let pos=step===4?(i>>2)%135:Math.floor(i/540),n=step===4?135:90,sum=0
 for(let j=-3;j<=3;j++)sum+=src[i+step*Math.max(-pos,Math.min(j,n-1-pos))]
 data[i]=sum/7
 }}
 blurCtx.putImageData(img,0,0)
 g(0,0,1,0,()=>{c.filter='none';c.save();c.resetTransform();c.drawImage(smallBlur,-60,-40,1740,1160);box(0,0,W,H,0,'#07152477');c.restore()},1)
 
 if(u<18.69){
 g(810+24*fly,540-64*fly,.93-.08*fly,-.025,()=>{
 const plate=R(16.43,16.84),who=R(16.56,16.97),title=R(16.65,16.98)
 g(-702,0,1,0,()=>{
 box(0,-211,1365*plate,467,0,'#aaa6bf')
 },plate)
 g(-620,-334+25*(1-title),1,0,()=>{
 box(0,-44,335,88,2,'#f8d452')
 c.font='bold 54px Helvetica';c.fillStyle=ink;c.textBaseline='middle';c.textAlign='center';c.fillText('B. J. FOGG',167,0)
 tx('行为科学家',365,0,36,white,'left')
 },title)
 g(-593,0,1,0,()=>{
 text('福格行为模型',0,-94,82,'#16213a','left')
 line(0,-13,428,-13,'#33324970',2)
 tx('动机、能力、提示',0,69,37,'#1a2034','left')
 tx('同时出现，行为就会发生。',0,145,36,'#1a2034','left')
 },R(16.77,17.12))
 let pop=R(16.71,17.04),lift=R(17.03,17.44)
 g(386,-170,pop,0,()=>dot(0,0,136,'#bd5149'))
 g(83,210*(1-who),.89,0,()=>c.drawImage(A.fogg,-460,-340,1324,745),who)
 },1-fly)
 }
 let k=R(18.29,19.03)
 g(810,431+50*(1-k),1,0,()=>{
 let msg='没有提示，任何行为都不会发生',w=91
 shade(12,4,.74)
 for(let i=0;i<msg.length;i++)text(msg[i],(i-(msg.length-1)/2)*w,0,80,white)
 for(let d of [-1,1])line(d*717-18,42,d*717+18,-42,white,4)
 },k)
 let lift=R(16.46,16.9),move=R(17.84,19.25),out=R(20.38,21.18)
 if(lift&&fly<1)g(1350-190*fly,717+185*(1-lift)-140*fly,.73*lift*(1-.68*fly),.12*(1-move),()=>{shade(14,8);box(-144,-219,290,444,2,'#fffdf8');plain();tx('TINY',0,-114,74,ink);tx('HABITS',0,-23,68,ink);line(-108,48,108,48,'#c24230',9);tx('BJ FOGG',0,142,34,ink)},1-R(17.87,18.45))
 let show=R(17.92,18.39)*(1-out)
 if(show>0)g(0,0,1,0,()=>{
 const x=421+516*move+880*out,y=686-23*move+129*Math.sin(Math.PI*move)-700*out
 plane(x,y,.12+.29*move,1.42-1.25*move)
 },show)

}
GlobalFonts.registerFromPath('assets/fonts/Cherolina.otf','Hand31');A.fogg=person(false,35)
let fc31=A.fogg.getContext('2d'),data=fc31.getImageData(0,0,960,540)
for(let i=0;i<data.data.length;i+=4){let b=data.data,y=b[i]*.3+b[i+1]*.59+b[i+2]*.11;b[i]=y+6;b[i+1]=y+3;b[i+2]=y}
fc31.putImageData(data,0,0)
A.closed=createCanvas(560,780)
c=A.closed.getContext('2d')
box(0,0,560,780,1,'#ce4d31');box(10,0,18,780,0,'#922f21');line(38,0,38,780,'#e59978',2)
dot(299,383,183,'#ece8df');dot(299,383,112,'#232324')
for(let j=0;j<9;j++)line(99,659+j*5,477,659+j*5,'#8b2d21',1)
c=canvas.getContext('2d')
let test=process.argv.length>2
for(let n of test?process.argv.slice(2).map(Number):Array.from({length:+process.env.LEN},(_,i)=>i+Number(process.env.FIRST))){

 let f=n+(n>=1470?46:n>=904?18:0)
 for(let [a,b] of gaps)if(f>=a)f+=b-a
 let idx=Math.floor(f/2),dir=idx<261?'v34':idx<281||idx>=774?'v33':'v32'
 if(idx<113||n>=3055||n>=1246&&n<1470)dir='v35'
 else if(idx>=1324)idx-=268
 real=n/60
 if(n>=1981&&n<=2286){dir='v38';idx=Math.round((real+32.4554)*36)}
 if(n>=1470&&n<1981){dir='v39';idx=Math.round((real+32.5384)*36)}
 if(n>=2287&&n<2552){dir='v39';idx=Math.round((real+(real<42.76?32.4554:32.3774))*36)}
 bc.drawImage(await loadImage(n<62?'v50/h'+idx+'.png':dir+'/h'+idx+'.jpg'),0,0,W,H)
 if(n>=1246&&n<=1310){
 const blend=clamp((n-1246)/64)
 bc.save();bc.globalAlpha=1-blend*blend*(3-2*blend)
 bc.drawImage(await loadImage('v32/h'+Math.min(690,idx)+'.jpg'),0,0,W,H);bc.restore()
 }
 clockFrame(f)
 c.save()
 let strength=n<581?Math.min(clamp((n-190)/33),clamp((580-n)/44)**2):n<900?.76*clamp((n-660)/22):1
 let sc=1-.155*strength
 c.translate(810*(1-sc),9*strength);c.scale(sc,sc)
 if(n>=1470)draw()
 else if(n<581){
 sec=n/60
 c.save();c.resetTransform();c.drawImage(base,0,0);c.restore()
 let p=clamp((sec-8.94)/.73);p=p*p*(3-2*p)
 if(p===0)wake()
 else{
 soft33()
 g(664-500*p,541,2.026*(1-.44*p),-.045*p,()=>{c.drawImage(A.task,-310,-230,620,460)},1-p)
 let w=274+1346*p,h=478+602*p,x=1456-646*p,y=840-300*p
 c.save();c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,39*(1-p));c.clip()
 c.drawImage(base,(780+30*p)-540*w/h,0,1080*w/h,1080,x-w/2,y-h/2,w,h);c.restore()
 }
 }else{
 let j=n+(n>=904?18:0)
 rawT=t=j/60;scene31(t)
 if(n>=1246){t=(j+67)/60;c.save();if(t<22.64){c.beginPath();c.arc(810,540,S(22.18,22.64)*1050,0,7);c.clip()}model();c.restore()}
 }
 c.restore()
 if(test){let small=createCanvas(375,250);small.getContext('2d').drawImage(canvas,0,0,375,250);fs.writeFileSync('v50/test'+n+'.jpg',small.toBuffer('image/jpeg'))}
 else fs.writeFileSync('v50/f'+n+'.jpg',canvas.toBuffer('image/jpeg',97))
}
}
main()
