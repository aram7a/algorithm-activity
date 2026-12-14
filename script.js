var S=[
{t:"ابدأ",s:"term"},
{t:"أدخل العلامتين",s:"io"},
{t:"احسب المعدل = (العلامة ١ + العلامة ٢) ÷ ٢",s:"proc"},
{t:"هل المعدل ≥ ٥٠؟",s:"dec"},
{t:"اطبع «ناجح» أو «راسب»",s:"io"},
{t:"انتهِ",s:"term"}];
var N={term:"بداية / نهاية",io:"إدخال / إخراج",proc:"معالجة",dec:"قرار"};
var app=document.getElementById("app");
var phase=1,idx=0,order=[],placed=[],score=0,tries=0,msg="",bad=-1;
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=a[i];a[i]=a[j];a[j]=x}return a}
function reset(){phase=1;idx=0;placed=[];score=0;tries=0;msg="";bad=-1;do{order=shuffle(S.map(function(_,i){return i}))}while(order.every(function(v,i){return v===i}));draw()}
function e(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML}
function draw(){
 var h='';
 if(phase<3){h+='<div class="bar"><span>'+(phase===1?"المرحلة ١ من ٢: رتّب الخطوات":"المرحلة ٢ من ٢: ركّب المخطط")+'</span><span>النقاط: '+score+' / '+(S.length*2)+'</span></div>'}
 if(phase===1){
  h+='<div class="panel"><h2>انقر الخطوات بالترتيب الصحيح</h2>';
  if(placed.length){h+='<ol>'+placed.map(function(i){return '<li>'+e(S[i].t)+'</li>'}).join('')+'</ol>'}
  h+='<div class="chips" style="margin-top:10px">'+order.filter(function(i){return placed.indexOf(i)<0}).map(function(i){return '<button class="chip'+(bad===i?' bad':'')+'" data-i="'+i+'">'+e(S[i].t)+'</button>'}).join('')+'</div>';
  h+='<p class="msg'+(msg&&bad>=0?' bad':'')+'" aria-live="polite">'+msg+'</p></div>';
 }else if(phase===2){
  h+='<div class="panel"><h2>ما رمز هذه الخطوة؟</h2><div class="chart">';
  S.forEach(function(st,i){if(i<idx){h+=(i?'<div class="arrow"></div>':'')+'<div class="node '+st.s+'">'+e(st.t)+'</div>'}});
  h+=(idx?'<div class="arrow"></div>':'')+'<div class="node cur '+S[idx].s+'" style="clip-path:none;border-radius:8px">'+e(S[idx].t)+'</div></div>';
  h+='<div class="syms">'+Object.keys(N).map(function(k){return '<button class="sym'+(bad===k?' bad':'')+'" data-k="'+k+'"><span class="mini '+k+'"></span>'+N[k]+'</button>'}).join('')+'</div>';
  h+='<p class="msg'+(bad?' bad':'')+'" aria-live="polite">'+msg+'</p></div>';
 }else{
  var tot=S.length*2,out=Math.round(score/tot*100);
  h+='<div class="panel"><h2 class="center">النتيجة النهائية</h2><p class="score">'+score+' / '+tot+'</p><p class="center">'+(score===tot?"ممتاز! ركّبت الخوارزمية والمخطط بلا أخطاء.":score>=tot*0.7?"أحسنت! راجع الخطوات التي أخطأت فيها وأعد المحاولة.":"حاول مرة أخرى، وانتبه لترتيب الخطوات ولشكل كل رمز.")+'</p><div class="chart" style="margin:14px 0">';
  S.forEach(function(st,i){h+=(i?'<div class="arrow"></div>':'')+'<div class="node '+st.s+'">'+e(st.t)+'</div>'});
  h+='</div><p class="center"><button class="cta" id="again">أعد المحاولة</button></p></div>';
 }
 app.innerHTML=h;
}
app.addEventListener("click",function(ev){
 var b=ev.target.closest("button");if(!b)return;
 if(b.id==="again"){reset();return}
 if(phase===1&&b.dataset.i!==undefined){
  var i=+b.dataset.i;
  if(i===placed.length){if(tries===0)score++;tries=0;placed.push(i);bad=-1;msg="";if(placed.length===S.length){phase=2;idx=0;tries=0}}
  else{tries++;bad=i;msg="ليست هذه الخطوة التالية. فكّر: ماذا يحدث أولاً؟"}
  draw();
 }else if(phase===2&&b.dataset.k){
  if(b.dataset.k===S[idx].s){if(tries===0)score++;tries=0;bad=-1;msg="";idx++;if(idx===S.length)phase=3}
  else{tries++;bad=b.dataset.k;msg="هذا الرمز لا يناسب الخطوة. جرّب رمزاً آخر."}
  draw();
 }
});
reset();
