// Loop Lake • draw the postcard at one logical pixel per brush stroke.
(() => {
 const view=document.querySelector('#lake'), still=document.createElement('canvas'), water=document.createElement('canvas');
 const pref=matchMedia('(prefers-reduced-motion: reduce)');
 let W,H,shore,c,seed,time=0,frame,last=0,inView=true,paused=pref.matches,rock,house,moon;
 const {sin,cos,PI,round,floor,abs,sqrt}=Math, rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const ink='#101331',deep='#191b43',cream='#fff2b0',coral='#ec765f';
 function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(round(x),round(y),round(w),round(h))}
 function dot(x,y,col){r(x,y,1,1,col)}
 function line(x,y,X,Y,col,size=1){let n=Math.max(abs(X-x),abs(Y-y),1);for(let i=0;i<=n;i++)r(x+(X-x)*i/n,y+(Y-y)*i/n,size,size,col)}
 function oval(x,y,a,b,col){for(let i=-b;i<=b;i++){let d=round(a*sqrt(1-i*i/b/b));r(x-d,y+i,d*2+1,1,col)}}
 function glow(x,y,w,col){let g=c.createRadialGradient(x,y,0,x,y,w);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');r(x-w,y-w,w*2,w*2,g)}
 function pine(x,y,h,col,light){r(x-1,y-h,2,h,col);for(let k=0;k<5;k++){let top=y-h+round(k*h*.145),len=round(h*(.24+.023*k));for(let i=0;i<len;i++){let d=round(i*(.27+.047*k)+rand()*h*.019);r(x-d,top+i,d*2+1,1,col);if(light&&i>2&&rand()>.24)r(x+d-1,top+i,2,1,light)}}}
 function clouds(x,y,n){for(let i=0;i<n;i++){let u=rand()*2-1,d=round((1-u*u)*8*rand());r(x+u*44,y-d,rand()*33+4,d+1,'#fa98a43b')}r(x-32,y+1,63,1,'#ffbd9a66')}
 function base(){
  seed=10334;c=still.getContext('2d');let sky=c.createLinearGradient(0,0,0,shore);
  ['#101436','#1a2356','#373879','#8758a1','#e88193','#ffbb83'].forEach((v,i)=>sky.addColorStop([0,.27,.55,.75,.89,1][i],v));r(0,0,W,H,sky);
  for(let i=0;i<W*.88;i++){let x=rand()*W,y=rand()*shore*.78;dot(x,y,`rgba(255,240,198,${rand()*.8})`);if(i%31===0){r(x-1,y,3,1,'#ffdca1');r(x,y-1,1,3,cream)}}
  let [mx,my]=moon;glow(mx,my,60,'#ffc6804a');oval(mx,my,19,19,cream);oval(mx-8,my-5,4,3,'#ffdfa0');oval(mx+3,my+10,3,2,'#ffdfa0');oval(mx-5,my+6,2,2,'#ffdfa0');
  for(let i=0;i<19;i++)clouds(rand()*W,shore-20-rand()*shore*.32,8);
  for(let j=0;j<4;j++){
   let col=['#925392','#613f83','#39336b','#252854'][j],a=rand()*11;
   for(let x=0;x<W;x++){
    let u=abs(x/W-.5)*2, ridge=abs(sin(x*.021+a))*16+abs(sin(x*.042+a))*7+sin(x*.17)*1.4+rand()*1.5;
    let y=round(shore-47+j*16-u*52+ridge);r(x,y,1,shore-y+1,col);
    if(j===0&&cos(x*.021+a)*sin(x*.021+a)>0)r(x,y,1,3+rand()*7,'#c66d99');
    if(j>1&&rand()<.39)pine(x,y+4,4+rand()*10,col);
   }
  }
  for(let x=0;x<W;x++)if(rand()<.075)r(x,shore-4-rand()*6,2,1,'#ffca7c');
  for(let side of [0,1]){
   let x=side?house:rock, dir=side?1:-1;
   for(let k=-57;k<150;k++){
    let xx=x+k*dir,b=shore-3-Math.min(10,(k+57)/3)+sin(k*.13)*2;
    r(xx,b,1,shore-b+1,ink);if(k>-46&&rand()<.24)pine(xx,b+4,12+rand()*36+(k>24?rand()*37:0),'#171d42','#342c56');
   }
   for(let k=0;k<24;k++){let xx=x+(rand()*100-45)*dir,y=shore-6-rand()*5;oval(xx,round(y),round(rand()*9+2),4,'#282249');r(xx-4,y-4,6,1,'#774264')}
  }
  // Build the stone plinths first, then take the front steps down to the pier.
  const sill=shore-10;
  for(const [x,half] of [[rock,17],[house,41]]){
   r(x-half-1,sill-1,2*half+2,11,ink);
   for(let row=0;row<2;row++)for(let k=0;k<2*half;k+=9){
    const left=x-half+k,wide=Math.min(8,2*half-k);
    r(left,sill+1+row*4,wide,3,row?'#332c50':'#534061');
    r(left,sill+1+row*4,wide,1,row?'#493657':'#87546a');
   }
   r(x-half-1,sill-1,2*half+2,2,'#31213e');
   r(x-half,sill-1,2*half,1,'#ad6558');
  }
  glow(W*.5,shore-30,80,'#ffaf7433');
  lighthouse(rock,sill);lodge(house,sill);
  for(const [x,d,door,offset] of [[rock,1,rock,22],[house,-1,house+11,46]]){
   const end=x+d*78, start=door-d*10, left=Math.min(start,end), width=Math.abs(end-start);
   r(left,shore-5,width,4,ink);r(left,shore-5,width,1,'#d58662');r(left,shore-4,width,1,'#67364a');
   for(let k=3;k<width;k+=7)r(left+k,shore-5,1,2,'#42253c');
   for(let k=0;k<3;k++){
    const y=sill+k*2;
    r(door-5-k,y,11+k*2,2,'#573044');r(door-5-k,y,11+k*2,1,'#ffad65');
   }
   for(let i=0;i<3;i++){
    const u=x+d*round(offset+(75-offset)*i/2);
    r(u-1,shore-8,3,9,ink);r(u,shore-7,1,6,'#814553');
    r(u-1,shore-15,2,10,ink);r(u-2,shore-17,5,6,ink);
    r(u-1,shore-16,3,4,'#ffb549');r(u,shore-16,1,4,cream);
    glow(u,shore-14,8,'#ff913b88');
   }
  }
  for(let j=0;j<2;j++){let x=j?W-4:5;pine(x,shore,round(95+rand()*28),ink,'#342849');pine(x+(j?-16:16),shore,61,ink)}
  r(0,shore,W,1,ink);
  c=water.getContext('2d');let g=c.createLinearGradient(0,0,0,H-shore);g.addColorStop(0,'#b1618d');g.addColorStop(.37,'#3b3b79');g.addColorStop(1,ink);r(0,0,W,H-shore,g);
  for(let i=0;i<W*2;i++)r(rand()*W,rand()*(H-shore),rand()*16,1,rand()>.5?'#f595ad33':'#15153b55');
 }
 function windowAt(x,y,w,h){r(x-2,y-2,w+4,h+4,ink);r(x,y,w,h,'#f99a42');r(x,y+2,w,h-3,cream);r(x+floor(w/2),y,1,h,'#6e3440');r(x,y+3,w,1,'#6e3440');r(x-2,y+h+1,w+4,1,'#ffae6d');glow(x+w/2,y+h/2,w*1.7,'#ff9a3855')}
 function lighthouse(x,y){
  for(let i=0;i<59;i++){let w=7+floor(i/10),stripe=i>13&&i<25||i>38&&i<50;let v=y-59+i;r(x-w-2,v,w*2+4,1,ink);r(x-w,v,w*2,1,stripe?'#ae3949':'#bd88a0');r(x-2,v,w+2,1,stripe?coral:'#ffcfaa');r(x+w-2,v,2,1,stripe?'#ff9b68':cream)}
  // Shaded masonry, weathered courses and the gallery's cast shadow.
  for(let i=0;i<59;i++){
   const w=7+floor(i/10),v=y-59+i;
   r(x-w,v,3,1,'#371f568c');r(x-3,v,2,1,'#63325255');
   if(i%4===1)r(x-w+floor(rand()*(w+2)),v,3,1,'#672e554d');
   if(i%5===2)r(x+1+floor(rand()*3),v,3,1,'#fff5c559');
   if(i<5)r(x-w,v,2*w,1,'#321e5066');
  }
  for(let i of [-10,9])line(x+i,y-59,x+i*.56,y-52,ink,2);
  for(let k of [17,42]){r(x-2,y-k,4,7,ink);r(x-1,y-k+1,2,4,'#ffbb52')}
  r(x-15,y-62,31,4,ink);r(x-15,y-62,31,1,'#f37856');r(x-13,y-66,27,1,ink);for(let i=-12;i<=12;i+=4)r(x+i,y-66,1,5,ink);
  r(x-9,y-78,19,16,ink);r(x-7,y-76,15,12,'#ffa145');r(x-5,y-75,11,10,cream);
  for(let i of [-5,4])r(x+i,y-76,1,13,'#a95541');
  for(let k=0;k<9;k++){r(x-k-2,y-87+k,5+2*k,1,ink);r(x-k,y-86+k,1+2*k,1,'#933047');r(x,y-86+k,k+1,1,coral)}
  r(x-12,y-78,25,2,ink);r(x,y-95,1,10,ink);r(x+1,y-95,8,4,coral);r(x-4,y-10,8,10,ink);r(x-2,y-9,4,8,'#ffb05a');glow(x,y-70,27,'#ffd26080');
 }
 function lodge(x,y){
  r(x-38,y-37,78,37,ink);r(x-36,y-32,72,30,'#793749');for(let k=0;k<7;k++)r(x-36,y-4-k*4,72,1,'#46233d');
  r(x+20,y-73,10,27,ink);r(x+22,y-72,6,24,'#a3464e');r(x+18,y-74,14,4,ink);r(x+19,y-74,12,1,'#ff9c6b');
  // A long tiled roof, with a separate front-facing gable.
  for(let i=0;i<28;i++){let a=x-16-i,b=x+24+floor(i*.7),v=y-63+i;r(a-2,v,b-a+5,1,ink);r(a,v,b-a,1,i%5===0?'#a03650':'#d15450');if(i%5)for(let u=a+2;u<b-2;u+=7)dot(u,v,'#ff8560')}
  r(x-43,y-36,88,4,ink);r(x-16,y-64,41,2,'#ff9861');
  for(let i=0;i<=25;i++){let v=y-63+i;r(x-15-i,v,2*i+1,1,'#81354b');r(x-15-i,v,i+1,1,'#a44a46');if(i%4===0)r(x-15-i,v,2*i+1,1,'#532b45')}
  line(x-44,y-36,x-15,y-66,ink,4);line(x-15,y-66,x+12,y-36,ink,4);line(x-44,y-37,x-15,y-67,'#ffba70',2);line(x-15,y-67,x+13,y-37,'#ff8754',2);
  windowAt(x-19,y-49,9,10);windowAt(x-31,y-26,11,13);windowAt(x-12,y-26,11,13);windowAt(x+21,y-26,11,13);
  r(x+5,y-27,12,27,ink);r(x+7,y-25,8,21,'#d36640');r(x+8,y-24,6,11,cream);dot(x+13,y-9,cream);
  for(let i of [-37,-16,2,18,36])r(x+i,y-32,2,32,ink);
  r(x-40,y-4,81,4,ink);r(x-40,y-4,81,1,'#c0735d');r(x+6,y-3,11,3,'#703841');r(x+6,y-3,11,1,'#eca065');
  for(let i=0;i<16;i++){let u=x-36+i*5,v=y-33+round(3*abs(sin(i*PI/7.5)));r(u,v,2,2,i%2?'#ffb849':cream)}
  // Slate courses, brick chimney, shutters and flower boxes.
  for(let row=0;row<5;row++){
   const v=y-61+row*5;
   for(let u=x-7+row*5;u<x+21+row*3;u+=6){
    r(u,v,5,2,rand()>.5?'#f8835c':'#bf4753');r(u+1,v+2,5,1,'#822f47');
   }
   r(x+22,y-69+row*3,6,1,'#703048');
  }
  r(x+22,y-70,1,8,'#ff995b');r(x-35,y-32,70,4,'#311b423d');
  for(const u of [-31,-12,21]){
   for(const offset of [-4,13])for(let k=0;k<6;k++)r(x+u+offset,y-25+2*k,2,1,'#cd6756');
   r(x+u-2,y-10,15,4,'#42223e');r(x+u-1,y-9,13,1,'#d4724f');
   for(let i=0;i<13;i++)r(x+u-1+i,y-11-rand()*2,1,3,i%3?'#326064':'#70a475');
   for(let i=0;i<4;i++)r(x+u+i*3,y-12-rand()*2,2,2,i%2?cream:'#ff7863');
  }
  glow(x+10,y-14,23,'#ff9c444d');
 }
 function boat(x,y,dir){
  const b=(u,v,w,h,col)=>r(x+(dir>0?u:-u-w),y+v,w,h,col);
  for(let i=0;i<13;i++)b(-20-i*3,i%4,4+sin(time*5+i)*3,1,'#ffc4a071');
  for(let i=0;i<8;i++)b(-19+i,-8+i,41-i*2,1,[ink,cream,coral,'#bb4153','#803352',ink,'#263566',ink][i]);
  b(13,-12,1,4,ink);b(12,-13,3,2,cream);glow(x+dir*13,y-12,8,'#ffb65091');
  for(let i=-12;i<14;i+=6)b(i,-5,2,2,'#ffb559');
  b(-11,-14,20,8,ink);b(-12,-15,23,2,'#ffaa69');for(let i=-9;i<9;i+=6)b(i,-12,4,4,cream);
  for(let i=-9;i<9;i+=6){b(i,-12,4,1,'#ff9754');b(i+1,-11,1,3,'#c87044')}
  b(-12,-9,3,3,cream);b(-11,-8,1,1,ink);b(-8,-22,5,7,ink);b(-9,-23,7,3,coral);b(5,-21,1,6,ink);b(0,-21,5,3,'#77f0c8');
  for(let i=0;i<6;i++){let u=(time*11+5*i)%30;b(-9-u,-25-u*.56+2*sin(i+time),3+u*.16,3+u*.1,`rgba(255,223,210,${.68-u*.022})`)}
  for(let i=0;i<5;i++)b(-8+sin(time*3+i)*6,3+i*2,11-i,1,'#ffc76a9c');
 }
 function paint(){
  c=view.getContext('2d');c.drawImage(still,0,0);
  for(let i=0;i<19;i++){let u=sin(time*2+i*2.4);if(u>.35){let x=(i*113+45)%W,y=(i*53+11)%round(shore*.56);r(x-1,y,3,1,'#ffdead');if(u>.87)r(x,y-2,1,5,cream)}}
  let a=time%13;if(a<1.3){let x=W*.76-a*65,y=31+a*31;for(let i=0;i<21&&i<a*70;i++)r(x+i,y-i*.48,2,1,`rgba(255,246,204,${(1-i/21)*(1-a/1.3)})`)}
  let light=sin(time*.93),dx=round(light*W*.43);for(let i=0;i<abs(dx);i++){let w=round(2+i*.085);r(rock+i*Math.sign(dx),shore-80-w-i*.045,1,2*w,`rgba(255,226,144,${.24*(1-i/abs(dx))})`)}glow(rock,shore-80,23+9*cos(time*1.86),'#ffda886e');
  for(let i=0;i<9;i++){let v=(time*8+i*5)%45;oval(round(house+25+v*.34+sin(v*.23+time)*3),round(shore-88-v),round(2+v*.1),round(2+v*.08),`rgba(255,221,199,${.55-v/85})`)}
  c.drawImage(water,0,shore+1);c.globalAlpha=.57;
  for(let j=1;j<H-shore;j++){let dx=round((sin(j*16+time*2)+sin(j*3.2-time*3))*(2+j*.065));c.drawImage(still,0,shore-1-floor(j*.92),W,1,dx,shore+j,W,1)}c.globalAlpha=1;
  for(let i=0;i<245;i++){let x=(i*89+sin(i+time)*5)%W,y=shore+1+(i*29%(H-shore-1));r(x,y,3+3*sin(time*2+i),1,i%3?'#a78fe044':'#ffccb461')}
  for(let [x,col] of [[rock,'#ffc453ad'],[house,'#ff965987'],[W*.5,'#ffab9577']])for(let i=0;i<38;i++){let y=shore+2+(i*7)%(H-shore-3);r(x+sin(i*3+time*2)*(9+i*.45)-6,y,3+10*abs(sin(time+i)),1,col)}
  ferryX=round(W*(.5+.235*sin(time*.23-.55)));
  ferryY=shore+round((H-shore)*.48+sin(time*3));
  boat(ferryX,ferryY,cos(time*.23-.55)>0?1:-1);
  ferry.style.transform='translate('+ferryX/W*view.clientWidth+'px,'+ferryY/H*view.clientHeight+'px) translate(-50%,-78%)';
  seed=177; // Keep foreground needles still between frames.
  for(let j=0;j<2;j++){let x=j?W-2:1;for(let i=0;i<9;i++){let h=round(28+24*sin(i*7)+i*4);pine(x+(j?-1:1)*i*10,H+6,h,ink)}}
  for(let i=0;i<32;i++){
   const x=(i%2?W:0)+(i%2?-1:1)*(9+i*17%102+6*cos(time*.8+i)),y=shore-21+sin(time+i)*6+sin(i*7)*46;
   const pulse=sin(time*1.7+i*4);
   if(pulse>0){glow(x,y,6,'#ffe66a66');r(x,y,pulse>.8?2:1,1,cream)}
  }
  for(const effect of effects)drawEffect(effect);
 }
 const ferry=document.querySelector('#ferry'),effects=[];
 let ferryX,ferryY,clearStill;
 function drawEffect({kind,x,y,start}){
  const t=paused ? .27 : time-start;
  if(kind==='water'){
   for(let ring=0;ring<2;ring++){
    const age=t-ring*.18;if(age<0||age>1)continue;
    c.globalAlpha=1-age;
    for(let i=0;i<72;i++){
     const a=i*PI/36, v=y+sin(a)*age*10;
     if(v>shore)r(x+cos(a)*age*39,v,2,1,ring?cream:'#b5fffa');
    }
   }
   c.globalAlpha=1;
   for(let i=-5;i<=5;i++){
    const height=t*(118-abs(i)*11-185*t);
    if(height>0)r(x+i*t*8,y-height,2,3,i%2?cream:'#91f4ff');
   }
  }else if(kind==='beacon'){
   c.globalAlpha=Math.max(0,1-t/1.2);
   for(let i=0;i<W*.55;i++)r(x+i,y-2-i*.23,1,4+i*.21,'#ffe39855');
   glow(x,y,54,'#fff592ef');c.globalAlpha=1;
  }else{
   c.globalAlpha=Math.max(0,1-t/1.2);
   glow(x,y,34,'#ff9433cf');
   for(let i=0;i<16;i++){
    const a=i*PI/8,d=34*Math.sqrt(t),u=x+cos(a)*d,v=y+sin(a)*d-t*22;
    r(u,v,2,2,[cream,coral,'#80ffde'][i%3]);
    if(i%4===0){r(u-1,v,4,1,cream);r(u,v-1,1,4,cream)}
   }
   c.globalAlpha=1;
  }
 }
 function trigger(kind,x,y){
  if(effects.length>=8)effects.shift();
  effects.push({kind,x,y,start:time});
  if(paused){
   paint();clearTimeout(clearStill);
   clearStill=setTimeout(()=>{effects.length=0;paint()},550);
  }
 }
 document.querySelector('#splash').onclick=e=>{
  const bounds=view.getBoundingClientRect();
  trigger('water',e.detail?(e.clientX-bounds.left)*W/bounds.width:W/2,e.detail?(e.clientY-bounds.top)*H/bounds.height:(shore+H)/2);
 };
 document.querySelector('#beacon').onclick=()=>trigger('beacon',rock,shore-80);
 document.querySelector('#cabin').onclick=()=>trigger('spark',house,shore-52);
 ferry.onclick=()=>{trigger('spark',ferryX,ferryY-24);trigger('water',ferryX,ferryY)};
 function tick(now){if(now-last>=49){time+=Math.min(90,now-last)/1000;last=now;while(effects.length&&time-effects[0].start>1.2)effects.shift();paint()}frame=requestAnimationFrame(tick)}
 function play(){cancelAnimationFrame(frame);if(!paused&&inView)frame=requestAnimationFrame(tick)}
 function size(){let a=view.clientWidth/view.clientHeight;W=Math.max(320,Math.min(900,round(350*a)));H=round(W/a);shore=round(H-Math.min(91,H*.215));rock=round(W*.158);house=round(W*.831);moon=[round(W*.815),round(shore*.35)];if(W<470)moon=[W-36,shore-137];for(let v of [still,water,view]){v.width=W;v.height=H;v.getContext('2d').imageSmoothingEnabled=false}effects.length=0;
  const style=view.parentElement.style;
  style.setProperty('--shore',shore/H*100+'%');
  style.setProperty('--unit',view.clientWidth/W+'px');
  base();paint()}
 pref.onchange=()=>{paused=pref.matches;effects.length=0;paint();play()};new IntersectionObserver(([e])=>{inView=e.isIntersecting;play()}).observe(view);new ResizeObserver(size).observe(view);size();play();
})();