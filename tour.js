const $=s=>document.querySelector(s);
// Small two-colour stamps share the same pixel grid as the landscape.
const icons={
 arrow:'....#..|....##.|.....##|#######|.....##|....##.|....#..',
 heart:'.##.##.|#######|#######|#######|.#####.|..###..|...#...',
 bot:'....#....|....#....|.#######.|.#ooooo#.|##o#o#o##|##ooooo##|.#o###o#.|.#######.',
 box:'...###...|.##ooo##.|#ooooooo#|###ooo###|#oo###oo#|#ooo#ooo#|#ooo#ooo#|.##o#o##.|...###...',
 cart:'##.......|.#.......|.########|.#ooooo#.|..######.|..#......|..######.|...#..#..',
 pc:'#########|#ooooooo#|#o##oooo#|#ooooooo#|#########|....#....|..#####..',
 phone:'.#####.|.#ooo#.|.#ooo#.|.#ooo#.|.#ooo#.|.#ooo#.|.##o##.',
 cloud:'...###...|..#ooo#..|.#oooo#..|#oooooo##|#ooooooo#|.#######.',
 shop:'.#######.|#o#o#o#o#|#o#o#o#o#|.#.#.#.#.|.#ooooo#.|.#o##oo#.|.#o##oo#.|.#######.',
 cli:'#########|#ooooooo#|#o#ooooo#|#oo#oooo#|#o#o###o#|#ooooooo#|#########',
 check:'.......##|......##.|.....##..|##..##...|.####....|..##.....',
 clock:'..#####..|.#oo#oo#.|#ooo#ooo#|#ooo#ooo#|#ooo###o#|#ooooooo#|#ooooooo#|.#ooooo#.|..#####..',
 star:'....#....|...###...|...###...|#########|.#######.|..#####..|.#######.|.##...##.',
 book:'####.####|#ooo#ooo#|#ooo#ooo#|#ooo#ooo#|#ooo#ooo#|####.####|....#....'};
function icon(name){let rows=icons[name==='back'?'arrow':name].split('|'),paths=['',''];rows.forEach((s,y)=>[...s].forEach((v,x)=>{if(v!=='.')paths[+(v==='o')]+=`M${x} ${y}h1v1h-1Z`}));return `<svg aria-hidden="true" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" ${name==='back'?'style="transform:rotate(180deg)"':''}><path fill="currentColor" d="${paths[0]}"/><path fill="var(--fill,#ffad68)" d="${paths[1]}"/></svg>`}
function stamp(name){return `<i>${icon(name)}</i>`}
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const scale=n=>[n+' cup'+(n===1?'':'s'),['','¾ cup','1½ cups','2¼ cups','3 cups'][n],2*n];
const names=['Flour','Milk','Eggs'];
function cakes(canvas,n,shopping=false){
 const c=canvas.getContext('2d'),dark='#411e38';c.clearRect(0,0,156,73);
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function oval(x,y,w,h,color){for(let j=-h;j<=h;j++){let d=Math.round(w*Math.sqrt(1-(j/(h+.5))**2));rect(x-d,y+j,d*2+1,1,color)}}
 oval(78,62,53,7,'#deb586');
 if(shopping){
  rect(46,11,23,36,dark);rect(48,13,19,30,'#fff1c9');rect(48,17,19,5,'#ff7959');rect(51,25,13,10,'#eda349');
  rect(74,10,21,39,dark);rect(76,12,17,33,'#99ded8');rect(74,10,21,5,dark);rect(77,11,15,2,'#48a9bd');rect(78,22,13,12,'#fff5da');
  for(let i=0;i<2*n;i++){let x=96+i*6;oval(x,32-i%2*5,6,9,dark);oval(x,32-i%2*5,5,8,'#ffe0ac')}
  for(let j=0;j<25;j++){let d=Math.floor(j/4);rect(33+d,39+j,90-2*d,1,dark);if(j>1&&j<23)rect(35+d,39+j,86-2*d,1,'#e66051')}
  for(let j=0;j<9;j++)rect(44+8*j,45,4,13,dark);rect(30,36,96,6,dark);rect(32,37,92,3,'#ffb05a');return;
 }
 oval(78,57,59,10,dark);oval(78,56,57,9,'#79bcca');oval(78,54,56,8,'#fff9da');
 let y=0;for(let i=0;i<n+2;i++){y=48-i*6;let x=78+(i%2)*2;oval(x,y+4,39,8,dark);oval(x,y+3,38,7,'#b95334');oval(x,y,39,8,dark);oval(x,y,37,7,'#ffbb54');oval(x-2,y-1,32,5,'#dd7a36')}
 oval(75,y,22,5,'#9e3926');rect(57,y+2,5,12,'#9e3926');rect(58,y+4,1,8,'#ff9953');rect(89,y+2,6,17,'#9e3926');rect(90,y+3,1,13,'#ff9953');rect(69,y-6,16,7,dark);rect(70,y-6,14,6,'#f3bd43');rect(70,y-7,14,4,'#fff698');
 for(let [x,v] of [[100,y-5],[106,y-3],[103,y-9],[49,55],[42,56]]){oval(x,v,4,4,dark);oval(x,v,3,3,'#4b498b');rect(x-2,v-2,2,1,'#a5b6ef')}
}
let shopping=false,servings=1;
function recipe(animate){
 $('.picnic').classList.toggle('shopping',shopping);$('#book').textContent=shopping?'Saturday market':'Family recipe box';$('#dish').textContent=shopping?'Grocery list':'Pancakes';
 $('#ingredients').innerHTML=scale(servings).map((q,i)=>`<div class="row">${shopping?`<label><input type="checkbox"> ${names[i]}</label>`:names[i]}<b>${q}</b></div>`).join('');
 $('#double').textContent=servings===2?'Back to four':shopping?'Double the list':'Double the recipe';$('#serves').textContent=(shopping?'Shopping for ':'Serves ')+4*servings;
 $('#switch span').textContent=shopping?'Back to the recipe':'Try it in a grocery list';$('#switch i').innerHTML=icon(shopping?'book':'cart');cakes($('#cakes'),servings,shopping);
 if(animate&&!reduced())$('#cakes').animate([{transform:'translateY(-8px)',opacity:.6},{transform:'none',opacity:1}],{duration:270,easing:'cubic-bezier(.16,1,.3,1)'});
}
$('#double').onclick=e=>{servings=3-servings;recipe(e.detail)};$('#switch').onclick=e=>{shopping=!shopping;recipe(e.detail)};recipe();
if(!reduced() && 'IntersectionObserver' in window){
 const arrivals=new IntersectionObserver(entries=>{
  let delay=0;
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   const el=entry.target;
   arrivals.unobserve(el);
   el.style.setProperty('--delay',Math.min(delay,140)+'ms');
   el.classList.add('arrive');
   delay+=24;
  }
 });
 document.querySelectorAll('.story > *, .picnic, #tour h2, .intro, #stops button, .deck, #why .split > *').forEach(el=>arrivals.observe(el));
}
$('details').ontoggle=e=>requestAnimationFrame(()=>requestAnimationFrame(()=>$('.flip').classList.toggle('on',e.target.open)));
