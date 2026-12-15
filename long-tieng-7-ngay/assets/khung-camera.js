/* Khung camera để bé tự chọn (chị Duyên yêu cầu 15/12/2026).
   Toàn bộ hình là tranh vẽ riêng bằng SVG (không dùng nhân vật có bản quyền): Siêu nhân, Capybara, Mây trời, Nơ hồng, Dơi đêm, Ma xinh.
   - Máy tính / máy tính bảng ngang: khung bao quanh camera ở cột bên cạnh (DOM #kf) VÀ vẽ vào video lưu (compose() trong trang bài).
   - Điện thoại / iPad dọc: camera là vòng tròn ở góc video -> vòng đổi màu theo khung + một hình nhỏ đội trên đầu vòng tròn.
   Bé chọn ở #fpick (cột bên, tab Lồng tiếng). Nhớ lựa chọn ở ô lt7-khung. Muốn thêm khung: thêm 1 mục vào mảng FR. */
(function(){
'use strict';
var KEY='lt7-khung';
var R=function(n){return Math.round(n*10)/10;};
function star(cx,cy,Ro,ri,fill){var p=[];for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,r=i%2?ri:Ro;p.push(R(cx+r*Math.cos(a))+','+R(cy+r*Math.sin(a)));}return '<polygon points="'+p.join(' ')+'" fill="'+fill+'"/>';}
function sparkle(cx,cy,s,fill){return '<path transform="translate('+cx+','+cy+') scale('+s+')" d="M0 -10 Q1.5 -1.5 10 0 Q1.5 1.5 0 10 Q-1.5 1.5 -10 0 Q-1.5 -1.5 0 -10Z" fill="'+fill+'"/>';}
function heart(cx,cy,s,fill){return '<path transform="translate('+cx+','+cy+') scale('+R(s/26)+')" d="M0 11 C-20 -2 -16 -16 -8 -16 C-3.5 -16 0 -13 0 -10 C0 -13 3.5 -16 8 -16 C16 -16 20 -2 0 11Z" fill="'+fill+'"/>';}
function cloud(cx,cy,s,fill){return '<g transform="translate('+cx+','+cy+') scale('+s+')" fill="'+(fill||'#fff')+'"><circle cx="-14" cy="2" r="12"/><circle cx="0" cy="-6" r="15"/><circle cx="15" cy="2" r="12"/><rect x="-26" y="2" width="52" height="12" rx="6"/></g>';}
function leaf(x,y,rot,s){return '<g transform="translate('+x+','+y+') rotate('+rot+') scale('+s+')"><path d="M0 0 C6 -22 26 -28 40 -22 C34 -4 14 6 0 0Z" fill="#5BAA5A"/><path d="M2 -1 C14 -8 24 -14 34 -20" stroke="#3E8A43" stroke-width="2" fill="none"/></g>';}
function dots(c,r,pts){return pts.map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" fill="'+c+'"/>';}).join('');}
function bolt(x,y,s){return '<path transform="translate('+x+','+y+') scale('+s+')" d="M2 -22 L-9 2 H-1 L-5 22 L10 -6 H2 Z" fill="#FFC83D"/>';}
var BORDER=function(c){return '<path fill-rule="evenodd" fill="'+c+'" d="M12 0H288A12 12 0 0 1 300 12V388A12 12 0 0 1 288 400H12A12 12 0 0 1 0 388V12A12 12 0 0 1 12 0Z M26 18H274A8 8 0 0 1 282 26V374A8 8 0 0 1 274 382H26A8 8 0 0 1 18 374V26A8 8 0 0 1 26 18Z"/>';};
var EDGE=function(c,w){return '<rect x="18" y="18" width="264" height="364" rx="8" fill="none" stroke="'+c+'" stroke-width="'+(w||4)+'"/>';};
var SIDES=function(f){var a=[],y;for(y=60;y<=340;y+=40)a.push([9,y],[291,y]);return a;};
var EDGES_TB=function(){var a=[],x;for(x=50;x<=250;x+=40)a.push([x,391]);return a;};

/* ---------- hình đội trên đầu khung (hệ toạ độ 200 x 100) ---------- */
function tHero(){
 return '<path d="M56 34 L26 20 L34 44 L24 54 L56 54Z" fill="#2F5BEA"/><path d="M144 34 L174 20 L166 44 L176 54 L144 54Z" fill="#2F5BEA"/>'
 +'<path d="M100 6 L144 18 V52 C144 76 122 92 100 99 C78 92 56 76 56 52 V18Z" fill="#E5382E" stroke="#FFC83D" stroke-width="6" stroke-linejoin="round"/>'
 +star(100,52,24,10,'#fff')+'<path d="M66 25 H134" stroke="#fff" stroke-opacity=".4" stroke-width="3" stroke-linecap="round"/>';}
function tCapy(){
 return '<circle cx="54" cy="32" r="11" fill="#A06B40"/><circle cx="54" cy="33" r="5" fill="#7C4E2C"/><circle cx="146" cy="32" r="11" fill="#A06B40"/><circle cx="146" cy="33" r="5" fill="#7C4E2C"/>'
 +'<ellipse cx="100" cy="64" rx="60" ry="36" fill="#B98355"/><rect x="68" y="66" width="64" height="30" rx="15" fill="#D3A675"/>'
 +'<ellipse cx="89" cy="76" rx="4" ry="5.5" fill="#5B3A21"/><ellipse cx="111" cy="76" rx="4" ry="5.5" fill="#5B3A21"/>'
 +'<circle cx="72" cy="56" r="5" fill="#2B1B10"/><circle cx="128" cy="56" r="5" fill="#2B1B10"/><circle cx="73.6" cy="54.4" r="1.7" fill="#fff"/><circle cx="129.6" cy="54.4" r="1.7" fill="#fff"/>'
 +'<ellipse cx="58" cy="68" rx="7" ry="4.5" fill="#E58E7B" opacity=".45"/><ellipse cx="142" cy="68" rx="7" ry="4.5" fill="#E58E7B" opacity=".45"/>'
 +'<path d="M91 87 Q100 94 109 87" stroke="#5B3A21" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
 +'<ellipse cx="62" cy="97" rx="14" ry="6" fill="#A06B40"/><ellipse cx="138" cy="97" rx="14" ry="6" fill="#A06B40"/>';}
function tCloud(){
 var cols=['#FF6B6B','#FFC83D','#5BC8A0','#59A8F5'],s='',i;
 for(i=0;i<4;i++){var r=62-i*10;s+='<path d="M'+(100-r)+' 84 A'+r+' '+r+' 0 0 1 '+(100+r)+' 84" fill="none" stroke="'+cols[i]+'" stroke-width="10"/>';}
 return s+cloud(42,84,1,'#fff')+cloud(158,84,1,'#fff');}
function tBow(){
 return '<path d="M100 50 C70 20 38 26 40 50 C38 74 70 80 100 50Z" fill="#E83A6B"/><path d="M100 50 C130 20 162 26 160 50 C162 74 130 80 100 50Z" fill="#E83A6B"/>'
 +'<path d="M94 50 C76 36 56 38 57 50 C56 62 76 64 94 50Z" fill="#F7769D"/><path d="M106 50 C124 36 144 38 143 50 C144 62 124 64 106 50Z" fill="#F7769D"/>'
 +dots('#fff',2.6,[[66,44],[74,56],[134,44],[126,56],[84,42],[116,42]])
 +'<path d="M93 62 L76 96 L93 90 L100 66Z" fill="#C42A58"/><path d="M107 62 L124 96 L107 90 L100 66Z" fill="#C42A58"/>'
 +'<ellipse cx="100" cy="50" rx="12" ry="15" fill="#C42A58"/><ellipse cx="97" cy="45" rx="3.5" ry="5" fill="#fff" opacity=".4"/>';}
function tBat(){
 var wing='<path d="M92 54 C82 30 54 28 22 42 C32 46 34 54 30 62 C40 58 46 62 48 70 C58 62 70 62 74 72 C82 66 90 64 94 68Z" fill="#6C74D6" stroke="#1B1F4D" stroke-width="2.5" stroke-linejoin="round"/>';
 return wing+'<g transform="translate(200,0) scale(-1,1)">'+wing+'</g>'
 +'<path d="M82 42 L83 14 L99 36Z" fill="#4B4FA8" stroke="#1B1F4D" stroke-width="2.5" stroke-linejoin="round"/><path d="M118 42 L117 14 L101 36Z" fill="#4B4FA8" stroke="#1B1F4D" stroke-width="2.5" stroke-linejoin="round"/>'
 +'<path d="M85 36 L86 23 L94 33Z" fill="#F6A3CF"/><path d="M115 36 L114 23 L106 33Z" fill="#F6A3CF"/>'
 +'<ellipse cx="100" cy="58" rx="23" ry="25" fill="#4B4FA8" stroke="#1B1F4D" stroke-width="2.5"/>'
 +'<circle cx="91" cy="54" r="6.5" fill="#fff"/><circle cx="109" cy="54" r="6.5" fill="#fff"/><circle cx="92" cy="55" r="3.2" fill="#1B1F4D"/><circle cx="108" cy="55" r="3.2" fill="#1B1F4D"/>'
 +'<path d="M93 67 Q100 73 107 67" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M95.5 68.5 L97.5 73 L99.5 69.5Z" fill="#fff"/><path d="M104.5 68.5 L102.5 73 L100.5 69.5Z" fill="#fff"/>';}
function tGhost(){
 return '<path d="M60 90 V48 C60 22 76 8 100 8 C124 8 140 22 140 48 V90 L128 82 L114 92 L100 82 L86 92 L72 82Z" fill="#fff" stroke="#CFC3F2" stroke-width="3" stroke-linejoin="round"/>'
 +'<ellipse cx="55" cy="62" rx="9" ry="5.5" transform="rotate(-25 55 62)" fill="#fff" stroke="#CFC3F2" stroke-width="3"/><ellipse cx="145" cy="62" rx="9" ry="5.5" transform="rotate(25 145 62)" fill="#fff" stroke="#CFC3F2" stroke-width="3"/>'
 +'<ellipse cx="86" cy="42" rx="4.2" ry="6.2" fill="#3A2A66"/><ellipse cx="114" cy="42" rx="4.2" ry="6.2" fill="#3A2A66"/><circle cx="87.4" cy="39.5" r="1.5" fill="#fff"/><circle cx="115.4" cy="39.5" r="1.5" fill="#fff"/>'
 +'<ellipse cx="77" cy="55" rx="6.5" ry="4" fill="#FFB3D1"/><ellipse cx="123" cy="55" rx="6.5" ry="4" fill="#FFB3D1"/>'
 +'<path d="M94 56 Q100 63 106 56" stroke="#3A2A66" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
 +star(143,16,9,4,'#FFC83D');}

/* ---------- thân khung (300 x 400, giữa trong suốt) ---------- */
function bHero(){var s=BORDER('#2F5BEA')+EDGE('#E5382E',5),i;
 [[22,22],[278,22],[22,378],[278,378]].forEach(function(p){s+=star(p[0],p[1],15,6.5,'#FFC83D');});
 s+=bolt(9,200,.9)+bolt(291,200,.9)+bolt(9,120,.7)+bolt(291,120,.7)+bolt(9,280,.7)+bolt(291,280,.7);
 s+=dots('#fff',3.2,EDGES_TB());return s;}
function bCapy(){var s=BORDER('#B07C4F')+EDGE('#D9B48A',4);
 s+=leaf(8,396,-70,.9)+leaf(292,396,-110,.9)+leaf(10,388,-15,.8)+leaf(290,388,195,.8);
 [100,150,200].forEach(function(x){s+='<circle cx="'+x+'" cy="391" r="7.5" fill="#FFA52E"/><circle cx="'+(x-2.5)+'" cy="388.5" r="2" fill="#FFD28A"/>';});
 s+=dots('#D9B48A',3,SIDES());return s;}
function bCloud(){var s=BORDER('#8FD3F5')+EDGE('#fff',4);
 s+=cloud(34,388,.85)+cloud(266,388,.85)+cloud(150,392,.7)+cloud(14,196,.55)+cloud(286,284,.55)+cloud(286,112,.55)+cloud(14,300,.5)
 +sparkle(24,28,.9,'#FFF5B5')+sparkle(276,28,.9,'#FFF5B5')+sparkle(150,9,.55,'#fff');return s;}
function bBow(){var s=BORDER('#FF8FB8')+EDGE('#FFD1E3',4);
 s+=dots('#fff',3.5,SIDES())+dots('#fff',3.5,EDGES_TB().concat([[50,9],[250,9]]));
 s+=heart(24,382,18,'#fff')+heart(276,382,18,'#fff')+heart(22,24,16,'#E83A6B')+heart(278,24,16,'#E83A6B');return s;}
function bBat(){var s=BORDER('#2A2F6B')+EDGE('#6C74D6',4),i;
 s+='<defs><mask id="cm"><rect width="300" height="400" fill="#fff"/><circle cx="284" cy="20" r="11" fill="#000"/></mask></defs><circle cx="278" cy="24" r="14" fill="#FFD84D" mask="url(#cm)"/>';
 [[40,9,.7],[150,391,.6],[250,391,.8],[9,120,.6],[291,160,.55],[9,260,.75],[291,320,.6],[60,391,.55],[110,9,.55],[200,9,.7]].forEach(function(p){s+=sparkle(p[0],p[1],p[2],'#FFE27A');});
 function mini(x,y,k){var w='<path d="M0 0 C-8 -10 -22 -10 -32 -4 C-27 -2 -26 2 -28 6 C-22 3 -18 5 -16 9 C-11 4 -5 5 -2 9Z" fill="#8C93E6"/>';return '<g transform="translate('+x+','+y+') scale('+k+')">'+w+'<g transform="scale(-1,1)">'+w+'</g><ellipse cx="0" cy="3" rx="5.5" ry="8" fill="#6C74D6"/><path d="M-4.5 -3 L-4 -11 L-0.5 -5Z M4.5 -3 L4 -11 L0.5 -5Z" fill="#6C74D6"/></g>';}
 s+=mini(36,388,.9)+mini(264,388,.9);return s;}
function bGhost(){var s=BORDER('#8E5BD6')+EDGE('#F5A3D2',4);
 s+=dots('#fff',3.2,SIDES())+dots('#F5A3D2',3.2,EDGES_TB());
 [[22,22],[278,22]].forEach(function(p){s+=star(p[0],p[1],13,5.5,'#FFC83D');});
 s+=heart(24,382,16,'#F5A3D2')+heart(276,382,16,'#F5A3D2')+sparkle(150,391,.8,'#FFF5B5');return s;}

var FR=[
 {id:'vang',name:'Khung vàng',ring:'#FFC83D',body:null},
 {id:'sieunhan',name:'Siêu nhân',ring:'#2F5BEA',body:bHero,top:tHero},
 {id:'capybara',name:'Capybara',ring:'#B07C4F',body:bCapy,top:tCapy},
 {id:'may',name:'Mây trời',ring:'#59A8F5',body:bCloud,top:tCloud},
 {id:'no',name:'Nơ hồng',ring:'#FF6F9F',body:bBow,top:tBow},
 {id:'doi',name:'Dơi đêm',ring:'#5A60C8',body:bBat,top:tBat},
 {id:'ma',name:'Ma xinh',ring:'#8E5BD6',body:bGhost,top:tGhost}
];

var NS='xmlns="http://www.w3.org/2000/svg"';
function full(f){return '<svg '+NS+' viewBox="0 0 300 400" width="300" height="400">'+f.body()+'<g transform="translate(75,0) scale(.75)">'+f.top()+'</g></svg>';}
function topOnly(f){return '<svg '+NS+' viewBox="0 0 200 100" width="200" height="100">'+f.top()+'</svg>';}
function thumb(f){var inner=f.body?f.body()+'<g transform="translate(75,0) scale(.75)">'+f.top()+'</g>':BORDER('#FFC83D');
 return '<svg '+NS+' viewBox="0 0 300 400" width="300" height="400"><rect width="300" height="400" fill="#FFF4DB"/><circle cx="150" cy="215" r="62" fill="#F2CFA0"/><ellipse cx="150" cy="380" rx="105" ry="72" fill="#F2CFA0"/>'+inner+'</svg>';}
function uri(s){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);}

var cache={};
function im(f,kind){var k=f.id+kind;if(!cache[k]){var i=new Image();i.src=uri(kind==='top'?topOnly(f):full(f));cache[k]=i;}return cache[k];}
function byId(id){for(var i=0;i<FR.length;i++)if(FR[i].id===id)return FR[i];return FR[0];}

var cur=FR[0];
try{cur=byId(JSON.parse(localStorage.getItem(KEY)));}catch(e){cur=FR[0];}

function ui(){
 var kf=document.getElementById('kf'),cf=document.getElementById('camframe');
 if(kf){if(cur.body){kf.src=uri(full(cur));kf.hidden=false;}else{kf.hidden=true;kf.removeAttribute('src');}}
 if(cf)cf.setAttribute('data-fr',cur.id);
 document.querySelectorAll('#fpick .fp-b').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.f===cur.id));});
}
function set(id){cur=byId(id);try{localStorage.setItem(KEY,JSON.stringify(cur.id));}catch(e){}ui();}

/* vẽ khung lên video lưu (máy tính): trả false nếu là khung vàng mặc định hoặc hình chưa tải xong -> trang tự vẽ viền vàng */
function draw(c,x,y,w,h){
 if(!cur.body)return false;var m=im(cur,'full');if(!m.complete||!m.naturalWidth)return false;
 c.save();c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,28);else c.rect(x,y,w,h);c.clip();c.drawImage(m,x,y,w,h);c.restore();return true;}
/* điện thoại: hình đội trên đầu vòng tròn camera */
function topper(c,cx,cy,r){
 if(!cur.top)return;var m=im(cur,'top');if(!m.complete||!m.naturalWidth)return;
 var w=r*1.9,h=w/2;c.drawImage(m,cx-w/2,cy-r+18-h,w,h);}

function init(){
 var box=document.getElementById('fpick');
 if(!document.getElementById('kfcss')){var st=document.createElement('style');st.id='kfcss';st.textContent=
  '#fpick .fp-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}'
  +'#fpick .fp-b{width:64px;border-radius:14px;overflow:hidden;background:var(--sky,#E9F3FF);box-shadow:0 3px 0 var(--line,#D5E2F3);border:3px solid transparent;padding:0;font:800 12px/1.15 var(--f-body,system-ui);color:var(--ink,#1F2D45);cursor:pointer}'
  +'#fpick .fp-b img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover}'
  +'#fpick .fp-b span{display:block;padding:4px 2px 6px;text-align:center}'
  +'#fpick .fp-b[aria-pressed=true]{border-color:var(--accent,#E4473B)}'
  +'#fpick .fp-hint{margin:6px 0 0;font-size:13px;color:var(--muted,#5A6882)}'
  +'.camframe[data-fr]:not([data-fr=vang]){border-width:0;background:transparent}'
  +'.camframe .kf{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;display:block}.camframe .kf[hidden]{display:none}'
  +'@media(pointer:coarse){#fpick .fp-b{width:76px}}'
  +'body.focus #fpick{display:none}';
  document.head.appendChild(st);}
 if(box&&!box.firstChild){
  box.innerHTML='<div class="t-no">Con chọn khung cho video</div><div class="fp-row" role="group" aria-label="Chọn khung camera">'
   +FR.map(function(f){return '<button type="button" class="fp-b" data-f="'+f.id+'" aria-pressed="false" aria-label="Khung '+f.name+'"><img alt="" src="'+uri(thumb(f))+'"><span>'+f.name+'</span></button>';}).join('')
   +'</div>';
  box.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.fp-b');if(b)set(b.dataset.f);});}
 FR.forEach(function(f){if(f.body){im(f,'full');im(f,'top');}});
 ui();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();

window.LTKHUNG={list:FR,get:function(){return cur;},set:set,ring:function(){return cur.ring;},draw:draw,topper:topper};
})();
