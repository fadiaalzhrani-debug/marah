// شاشة تحميل Codex وضوّه (shared/Codex/marah-dec13/Web/sun.js): نفس الضبط، بلا أدوات التصوير
'use strict';
(function(){
var el=function(id){return document.getElementById(id)},sleep=function(t){return new Promise(function(r){setTimeout(r,t)})},started=false;
var L=['nightev:0.66','cut:0.62:1.13:2.4:1.39:0.64','glow:0.22:0.52','annight:1.32:1.30:1.26',
 'sunrot:43:63','sun:4.14','suncol:1:0.978:0.935','fill:0.56:18:-58:0.95:0.925:0.875',
 'shadow:0.90','catch:0.6:0.55:0.5:1','con:13','sat:0',
 'alb:p_frondshade:0.96:0.865:0.75','alb:adobe:0.71:0.65:0.61',
 'alb:fence_amud:0.65:0.595:0.545','alb:fence_amudj:0.65:0.56:0.475',
 'ao:fence_amud:1','ao:fence_amudj:1','bump:fence_amud:1.7','bump:fence_amudj:1.5',
 'bump:p_frondshade:1.3','alb:p_trough:0.65:0.705:0.72',
 'lawn:16:3:0.13:0.025:0.16:0.5:0.365','alb:camel:0.755:0.738:0.713','alb:sheep:0.76:0.75:0.73','alb:basin:0.76:0.71:0.655','alb:feeder:0.775:0.765:0.71','dirt:1.14:1.04:0.95'];
// الشريط: ملفات اللعبة أول، ثم صور الأشكال (n30)، وتكمل لما تبدا اللعبة
var game=0,pics=0;
function show(){var v=game>=1?1:Math.min(.98,.66*game+.36*pics);el('progress').value=v;el('percent').textContent=Math.round(100*v)+'%';if(v>.9&&!halt)el('message').textContent='نفتح لك مراح'}
function progress(v){game=v;show()}
function showError(e){console.error(e);el('intro').hidden=false;el('message').textContent='تعذّر فتح اللعبة. جرّب مرة ثانية.';el('retry').hidden=false;el('progress').hidden=el('percent').hidden=true}
async function begin(){
 if(started)return;started=true;
 while(!window.unityInstance)await sleep(80);
 await sleep(1000);
 L.forEach(function(s){window.unityInstance.SendMessage('Game','DebugGo','town:urp:'+s)});
 progress(1);el('c').focus();await sleep(320);el('intro').hidden=true;if(n30.ok)n30.ok();
 console.log('MARAH_LOOK applied '+L.length);
 // جوال ما يلحق ٣٠ إطار بالثانية: ننزّل دقة الرسم (نفس صفحة الآيفون القديمة)
 var M=window.unityInstance.Module;if(M.devicePixelRatio>2){var n=0,slow=0,last=0,f=function(t){if(last){var d=t-last;if(d<250){n++;if(d>30)slow++}}last=t;
  if(n<240)requestAnimationFrame(f);else if(slow>n/2){M.devicePixelRatio=2;window.marahDprDown=1}};setTimeout(function(){requestAnimationFrame(f)},5000)}
}

// ===== صور الأشكال المعتمدة (n30/، القرار ١٠٢٤): اللعبة تطلبها أول ما تشتغل، والصفحة تنزّلها وتحفظها وتفكّها =====
// اسم كل ملف فيه بصمته، فاللي محفوظ بالمتصفح ما ينزل مرة ثانية. لو انقطع النت يكمّل من وين وقف.
// ولو جوال طاحت صفحته وهي تفتح (ذاكرته ما تكفي)، المرة اللي بعدها تفتح نفس الأشكال بنص الدقة بدل ما تطيح كل مرة (القرار 1041).
var n30={size:{},got:{},all:0,open:0,list:null,cache:null,ok:null},halt=null;
function n30Bar(){var s=0;for(var k in n30.got)s+=n30.got[k];pics=Math.max(pics,.8*(n30.all?s/n30.all:0)+.2*n30.open);show()}
function netWait(){
 if(!halt)halt=new Promise(function(ok){
  var b=el('retry'),m=el('message'),said=m.textContent,word=b.textContent,click=b.onclick;
  function go(){removeEventListener('online',go);b.onclick=click;b.textContent=word;b.hidden=true;m.textContent=said;halt=null;ok()}
  b.textContent='كمّل التحميل';b.hidden=false;b.onclick=go;m.textContent='التحميل متوقف مؤقتًا';addEventListener('online',go)});
 return halt}
function n30Weak(t){
 if(!(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)))return false;
 var key='marah_n30',v=0,i,read=function(){try{return JSON.parse(localStorage.getItem(key))||{}}catch(e){return{}}},save=function(g){try{localStorage.setItem(key,JSON.stringify(g))}catch(e){}};
 for(i=0;i<t.length;i++)v=(v*31+t.charCodeAt(i))|0;
 var g=read();if(g.v!==v)g={v:v,n:0,t:0};
 var fell=g.t===1;if(fell)g.n++;                    // t: 1 تفتح الحين · 2 طلع منها وهي تفتح (مو طيحة) · 0 فتحت زين.  n: كم مرة طاحت
 if(fell||g.n>1){g.t=0;save(g);console.log('MARAH_N30 weak n='+g.n);return true}
 g.t=1;save(g);
 var away=function(h){var q=read();if(h?q.t===1:q.t===2){q.t=h?2:1;save(q)}},seen=function(){away(document.hidden)},left=function(){away(true)};
 document.addEventListener('visibilitychange',seen);addEventListener('pagehide',left);
 n30.ok=function(){setTimeout(function(){document.removeEventListener('visibilitychange',seen);removeEventListener('pagehide',left);var q=read();q.t=q.n=0;save(q)},8000)};
 return false}
async function n30Read(u){
 var t=typeof N30LIST==='string'?N30LIST:null;
 if(t===null){var r=await fetch(u,{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);t=await r.text()}
 t.split('\n').forEach(function(l){var q=l.split(' ');if(q.length>2)n30.size[q[1]]=+q[2]});
 try{var s=await navigator.storage.estimate();if(s.quota-s.usage>2e9){
  n30.cache=await caches.open('marah-n30-v1:'+new URL('./',location.href).pathname);
  for(var k of await n30.cache.keys())if(!n30.size[k.url.split('/').pop()])await n30.cache.delete(k)}}catch(e){n30.cache=null}
 return t}
async function n30List(u){var t=await n30Read(u);return n30Weak(t)?'half\n'+t:t}
async function n30Same(b,name){
 if(!window.crypto||!crypto.subtle)return true;
 var h=new Uint8Array(await crypto.subtle.digest('SHA-1',b)),s='';for(var i=0;i<4;i++)s+=h[i].toString(16).padStart(2,'0');
 return name.indexOf('_'+s+'.')>0}
async function n30Get(u,name){
 var size=n30.size[name],out,at=0,fails=0,wrong=0;if(!size)throw Error('no size '+name);out=new Uint8Array(size);
 while(at<size){
  if(halt)await halt;
  var ctl=new AbortController(),timer=0,from=at,tick=function(){clearTimeout(timer);timer=setTimeout(function(){ctl.abort()},45000)};
  try{
   tick();var r=await fetch(u,{headers:at?{Range:'bytes='+at+'-'}:{},signal:ctl.signal,cache:'no-store'});
   if(r.status===206){if((r.headers.get('Content-Range')||'').indexOf('bytes '+at+'-')!==0)throw Error('range')}
   else if(r.status===200)at=0;
   else{var bad=Error('HTTP '+r.status);bad.gone=r.status===404;throw bad}
   var rd=r.body.getReader();
   for(;;){tick();var c=await rd.read();if(c.done)break;if(at+c.value.length>size)throw Error('long');out.set(c.value,at);at+=c.value.length;n30.got[name]=at;n30Bar()}
   if(at<size)throw Error('short');
   if(!await n30Same(out,name)){at=0;if(++wrong>1){var no=Error('changed '+name);no.gone=true;throw no}throw Error('hash')}
  }catch(e){
   ctl.abort();if(e.gone)throw e;fails=at>from?1:fails+1;
   if(fails>=5||navigator.onLine===false){await netWait();fails=0}else await sleep(500*Math.pow(2,fails-1));
  }finally{clearTimeout(timer)}
 }
 return out}
// يونتي يستلم البايتات قطعة قطعة، ولو ما انعطت كذا يوصله ملف فاضي
function n30Give(b,i){
 var r=new Response(null,{status:200});r.parsedBody=b;
 if(i&&i.onProgress&&i.enableStreamingDownload)for(var o=0,S=1<<20;o<b.length;o+=S){var e=Math.min(o+S,b.length);i.onProgress({type:'progress',response:r,total:b.length,loaded:e,lengthComputable:true,chunk:b.subarray(o,e)})}
 return r}
async function n30Fetch(u,i){
 var name=u.split('?')[0].split('/').pop();
 if(!/\/n30\//.test(u)){var r=await fetch(u,i),x=new Uint8Array(await r.arrayBuffer()),g=n30Give(x,i);if(r.ok)return g;r.parsedBody=x;return r}
 if(name==='packs.txt'){n30.list=n30.list||n30List(u).catch(function(e){n30.list=null;throw e});return n30Give(new TextEncoder().encode(await n30.list),i)}
 if(!n30.all&&name[0]!=='d')for(var k in n30.size)if(k[0]===name[0]||k[0]==='d')n30.all+=n30.size[k];
 var b=null,c=n30.cache;
 if(c)try{var h=await c.match(u);if(h){b=new Uint8Array(await h.arrayBuffer());if(b.length!==n30.size[name]||!await n30Same(b,name)){b=null;await c.delete(u)}else{n30.got[name]=b.length;n30Bar()}}}catch(e){b=null}
 if(!b){b=await n30Get(u,name);if(c)try{await c.put(u,new Response(b))}catch(e){}}
 return n30Give(await n30Open(b),i)}
// الصور مضغوطة داخل الملف: المتصفح يفكّها أسرع بكثير من اللعبة. الشكل: ٨ بايت، ثم لكل صورة رأس (اسمها ومقاسها وطولها) وبياناتها (art/tools/n30/pack.py)
async function n30Open(b){
 if(!window.DecompressionStream)return b;
 try{
  var v=new DataView(b.buffer,b.byteOffset,b.byteLength),n=v.getInt32(4,true),E=[],o=8,size=8;
  for(var i=0;i<n;i++){var h=o;o+=2+v.getUint16(o,true);var raw=v.getInt32(o+8,true),z=v.getInt32(o+12,true),d=o+16;E.push([h,d-h,d,z,raw]);size+=d-h+raw;o=d+z}
  var out=new Uint8Array(size),w=new DataView(out.buffer),p=8;out.set(b.subarray(0,8));
  await Promise.all(E.map(function(q){var at=p+q[1],raw=q[4];out.set(b.subarray(q[0],q[2]),p);w.setUint8(at-9,1);w.setInt32(at-4,raw,true);p=at+raw;
   return new Response(new Blob([b.subarray(q[2],q[2]+q[3])]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer().then(function(a){if(a.byteLength!==raw)throw Error('raw');out.set(new Uint8Array(a),at)})}));
  return out
 }catch(e){return b}}

var N30LIST="b b_00_0299c428.bin 9027415\nb b_01_913ab6ee.bin 7535395\nb b_02_7c94b4bd.bin 6724824\nb b_03_dbf60746.bin 6600356\nb b_04_fd61f01a.bin 9342395\nb b_05_d7c4905d.bin 8719080\nb b_06_5f66027b.bin 8693784\nb b_07_cfda392a.bin 9177066\nb b_08_e5947ef4.bin 9338597\nb b_09_ca4d0e9e.bin 9189793\nb b_10_b0c7b159.bin 9310274\nb b_11_c75c2f47.bin 687304\nb b_12_20f497f8.bin 12204205\nb b_13_84bea78e.bin 9102426\nb b_14_3e883b92.bin 7297231\nb b_15_57cdbab2.bin 7612298\nb b_16_50b3327a.bin 8776279\nb b_17_7c8115f3.bin 8825792\nb b_18_4467acef.bin 9347114\nb b_19_98394096.bin 8468244\nb b_20_44c5bed3.bin 3338769\na a_00_e2f85902.bin 7415509\na a_01_d4c1b7cf.bin 7662070\na a_02_6cea8c4d.bin 7629072\na a_03_582cae87.bin 9367984\na a_04_7e6e73c5.bin 9226038\na a_05_4d4dfa02.bin 9399126\na a_06_3d17d9b7.bin 9366603\na a_07_39a8d19f.bin 7461583\na a_08_fca0724f.bin 7671586\na a_09_667cd930.bin 8746333\na a_10_6b96ecc6.bin 8096235\na a_11_31764307.bin 8995064\na a_12_f842a78f.bin 8898990\na a_13_84823842.bin 9382192\nd d_00_e57f4495.bin 4910866";
var PARTS=[["proto_web.data.part-eb381beda7882e26aa9a",26058,"eb381beda7882e26aa9a0aeaafb0baa3da8c085384982d703e447c3318d4acc7"],["proto_web.data.part-0be14e6c08c25d5e153c",1115529,"0be14e6c08c25d5e153c988ae6a2114609412d911639343e2af55ff8872e0bd0"],["proto_web.data.part-27857c1d916f95566f10",1343552,"27857c1d916f95566f10cd1e0e92144dce66ca702fb7fe21913baf8de3c0d2b2"],["proto_web.data.part-0a8a6a423b3e2e3c48a5",844150,"0a8a6a423b3e2e3c48a53c3657aba319a511e3025094fff7919f2ed310e3234f"],["proto_web.data.part-2c97af9d0dd92a372304",1089588,"2c97af9d0dd92a372304ba1fd199ad88e4eacdcf8abdb32bb053c490d9c40ed3"],["proto_web.data.part-ed5c7f4b3df9655de205",1827106,"ed5c7f4b3df9655de205b4538fcb1a09fa20f86dc7b0b2f821cbd4c171ae6c22"],["proto_web.data.part-a3f0ef4efeda7ac70d6e",926086,"a3f0ef4efeda7ac70d6e71f100d886021b2fd37886cb2855cbd66941a8c1462d"],["proto_web.data.part-9f703bfddd60c5a2392b",930899,"9f703bfddd60c5a2392bc2a2f69b2887c8b300647d261d6fda4e32ca214be7e7"],["proto_web.data.part-e02b01360ebcda19052c",2023100,"e02b01360ebcda19052c972388b698a41292c6c24308c18648204a367363a018"],["proto_web.data.part-f484431cb585c6a35b45",1637431,"f484431cb585c6a35b45a1a668305b9edbda82fb703da662cfb54b326a06ba46"],["proto_web.data.part-6760d2c1394faabd2fce",3751103,"6760d2c1394faabd2fce949703f0f6e8d03738e685dce863be2a87f801b29096"],["proto_web.data.part-9045253cd6233c1b2988",3304527,"9045253cd6233c1b2988163acf65c1c4c21ea8b8d9e12edfc172edf00aabe36e"],["proto_web.data.part-9fafbbf5395ff5412fee",3436987,"9fafbbf5395ff5412fee5367b95e4b2693c14c0ca05bb4306f17341cfec94d20"],["proto_web.data.part-dad09442dc998e593bb3",2675444,"dad09442dc998e593bb322612fd9cf6849b9f85baa2356946a3aa3477a0d4c24"],["proto_web.data.part-01799167f208db6a00ab",667304,"01799167f208db6a00ab211eee6b73b21d6bcb5d96b5f7041f05143f0c2180ce"],["proto_web.data.part-765c4dd584cfd7e5395c",1484975,"765c4dd584cfd7e5395cfb68b801bf7b9a29d71bcc45078fce39e6e3d92ca3c6"],["proto_web.data.part-f1ddd291e25de0da68e9",861489,"f1ddd291e25de0da68e9f311320dfcfd2d4e69d69da665a2f2486563e2cb62a3"],["proto_web.data.part-0bf1ed24e2b5f447ab8b",2647509,"0bf1ed24e2b5f447ab8b471b5c4a9cfd42f32c6179830af484533fa807f82a35"],["proto_web.data.part-35f3c896a38d9509e171",1439183,"35f3c896a38d9509e171cd3edd2e6d39600fbef6e1d1d721d13a528bc37c8ca8"],["proto_web.data.part-1ac44363bceae29c7d8c",1480312,"1ac44363bceae29c7d8c4249f2a366100ddf8ef97f3dc84216002180cf2061d6"],["proto_web.data.part-36f1433bb92ffbcaa3a9",2082508,"36f1433bb92ffbcaa3a90e1082971825567aa334299951fd5e189f6faf026cf1"],["proto_web.data.part-50d4aefd417a82c00c3d",780002,"50d4aefd417a82c00c3dcd0e8df42ecff555a46e48b4aaaba5ba80ae20032205"],["proto_web.data.part-d647f584accc1b44418a",662094,"d647f584accc1b44418ace07f9bc42d79b67976959ed043708f255c51a94dfe3"],["proto_web.data.part-c3b1c60cacd42d329cce",1231398,"c3b1c60cacd42d329cce9755a889154c0656bef81ae90286cfa1001e5e34e31c"],["proto_web.data.part-449cb1fbe29eed81964d",1034881,"449cb1fbe29eed81964de0425b29be0cc65186e4797eb9f39600713cb84e11fb"],["proto_web.data.part-afbb5ca08300314ac768",3263263,"afbb5ca08300314ac76839a75ff8873dae7911f971dd90a0d3f2a24b6514c307"],["proto_web.data.part-3cefa91ae8080a383d67",1578774,"3cefa91ae8080a383d67250deb71390fa8b20cd606a07f651944039b7ac0ea24"],["proto_web.data.part-94001bbdbbefd5b62c50",3971787,"94001bbdbbefd5b62c50c44de64ff8c84c42e0df7b99ad8d2b1c19f6e272c51d"],["proto_web.data.part-7f8867d13769408ef59d",3081688,"7f8867d13769408ef59d8abc39df69a942ec9f717b277f720b0da95e2bf9a850"],["proto_web.data.part-0832a089b71d10b103bf",741330,"0832a089b71d10b103bf08ecd95c39b3a22415f1064d55263ab7866f10fdbd78"],["proto_web.data.part-e58ccb6ddf0989dc01f5",1742897,"e58ccb6ddf0989dc01f5271b425df9f918ba1c23393012bd01455379c2afca5d"],["proto_web.data.part-e77879915b22aae1c4c7",2967991,"e77879915b22aae1c4c7556ba4e20eaaea5257f9a22d0e6bd680796721f27f8d"],["proto_web.data.part-a71d5d8f5c75ae9e3009",512104,"a71d5d8f5c75ae9e3009257cded2f14f5f4fed19145a5d0f3289cfd47aac8265"],["proto_web.data.part-3504033c74eb1aaa721f",626655,"3504033c74eb1aaa721ff974ee1baa75205d12cdc19197961c39adbeecaf905e"],["proto_web.data.part-c78bd21160a214e02d80",3832108,"c78bd21160a214e02d80b7c2b0ff7c7b481a6b12856e213ce7c486cc678bb3f0"],["proto_web.data.part-c22991ed181fc4bca154",3337750,"c22991ed181fc4bca1546df5d9413d88c630295e876166e2e1dfc498072a4510"],["proto_web.data.part-90ff1ef69798bbbeebf6",2865746,"90ff1ef69798bbbeebf6bf5df9f9d5d49da5ca2f4a4c8bb47ee639a1e3fe2101"],["proto_web.data.part-1aa9af027c83b69f9b19",4004505,"1aa9af027c83b69f9b197a7533f738b20e80c3eb128b0b7dec0e42b709912c22"],["proto_web.data.part-76825b5c0237e69e2bf3",3386034,"76825b5c0237e69e2bf3b3970f94af6c8e1c782b30fa65dc40238202ac0179c0"],["proto_web.data.part-bd26a60e3b17967ddb77",1708382,"bd26a60e3b17967ddb7720e9a1f08f26c0763276d0adbcdd38d1f01b9499336e"],["proto_web.data.part-8f3d2384c7cc3cde553e",2536737,"8f3d2384c7cc3cde553e7cb1ec11375e63ae11340b4ac82a9cca35569059bbda"],["proto_web.data.part-48366c032ad57f3941d6",722902,"48366c032ad57f3941d6b7861457853dc0e8814eafb807ec25803bfa19f27c41"],["proto_web.data.part-e062302c3248afc64f20",1548619,"e062302c3248afc64f2017589c57d3c1ef1144a77370818adae3a97635bfe552"],["proto_web.data.part-7287a3a33997ce72bb2b",1797886,"7287a3a33997ce72bb2b0f6c0086b82f28a2ac8e971a4586194d724d05f7bb1f"],["proto_web.data.part-461b8b83936945d02096",612213,"461b8b83936945d0209601144d1dc8601dd473ebcc45f1699fbe4ce044c3c415"],["proto_web.data.part-36a9c3eeb20a45b093b1",1530551,"36a9c3eeb20a45b093b18e525cfafabad6da2e5e3a390cc51a24ffcae9e6c637"],["proto_web.data.part-a4e7d41d368148a1914b",1210912,"a4e7d41d368148a1914b74a92cd03284a70ff9f3ef8fa5d266c0730c6cdf5500"],["proto_web.data.part-6bfc942bdfc68bb1cb20",1223053,"6bfc942bdfc68bb1cb20cc9d5474e9fb91e8b4ca58eb6a7a82989bbf93d5ca40"],["proto_web.data.part-3e5e503968ef3dba57e2",1180215,"3e5e503968ef3dba57e23cadba5c4459390fb7d61734c68bad6d6b05d6cdcc5a"],["proto_web.data.part-94f2dae80dc715aaa822",697169,"94f2dae80dc715aaa8225ac40d6c3d490be97a768b41d4f55a62a4442f385dc5"],["proto_web.data.part-7b598f8a076e98338330",1623694,"7b598f8a076e98338330b80d0c48ebe381d743f2144ca3783340f0e0c071763f"],["proto_web.data.part-9cd28a0a09749326283e",3737389,"9cd28a0a09749326283ebf2d73b3b3ebee1f5f9c0a2440824c680ffd22d2b545"],["proto_web.data.part-155e9ed47930f4e601bb",773245,"155e9ed47930f4e601bb89ebe07f350eebefd52d8fb8e2c01661d41710c0bc99"],["proto_web.data.part-eb7d447b0cfbaca2b643",4014397,"eb7d447b0cfbaca2b6438112bfefd9b6dc99af77e2313457e2d2fb0da3ba6621"],["proto_web.data.part-2fb1af92319b88889589",1554516,"2fb1af92319b88889589124fe4e0b901d6878acb2269cbac0ed135681486b093"],["proto_web.data.part-093b5f0984d4ef45e03c",1133581,"093b5f0984d4ef45e03c155af3970b8bc8189a0e5dc9311a06dc0f1928fd4e13"],["proto_web.data.part-9b367873c8f988d072c8",753805,"9b367873c8f988d072c8af5b1c8996fe594b61bd4022f10777c7f20b3baa43ce"],["proto_web.data.part-10256cfaa9b925f538ee",638357,"10256cfaa9b925f538eea7bb67a38b6b11be41f124b8f24ddcc758f497303a56"],["proto_web.data.part-96c2b0fa36dffba4c0ec",1255093,"96c2b0fa36dffba4c0ecb35da5bd84e600afa7562244b3be54d4c27a59a192c3"],["proto_web.data.part-1e61b9da624ba2e187ac",2055955,"1e61b9da624ba2e187ace41744145ee6097eea6a50908063bc8c67020092f8df"],["proto_web.data.part-8087e638eea69ea3ed1f",4062276,"8087e638eea69ea3ed1feb324e33ac9997d354a913607a233e56945e800d9f96"],["proto_web.data.part-df2c4309708694376fea",4032002,"df2c4309708694376fea72031375ffebd228614835c695a00cd1b6acdb5811aa"],["proto_web.data.part-ce6c0ed28fa676c41e65",526561,"ce6c0ed28fa676c41e65ba3fd09ee049008585816dc28ce9750bb5bb67174998"],["proto_web.data.part-b035a605bda4dec08f2a",517013,"b035a605bda4dec08f2ad6416cd7b2acd3fda4afcec7df27c56fb1269f9f9340"],["proto_web.data.part-d0d8ccff7f4f7ab7dc1a",3628431,"d0d8ccff7f4f7ab7dc1ad00df7b740fbfcf6e15e0e4196f368196a8ec87aab47"],["proto_web.data.part-31173afcd1726026ce6a",1815607,"31173afcd1726026ce6a5b266415cc8b8648787ce3840a0793475e5b977e8e88"],["proto_web.data.part-a2a304fe6605c6bf1f30",1038808,"a2a304fe6605c6bf1f306c3a5f1cabee21edf117f125c429398f3d6ec9979a97"],["proto_web.data.part-3829bca1630247732a00",1464193,"3829bca1630247732a0001c26775cd88024e314cf251a2482ddcb7520acd5f7a"],["proto_web.data.part-90299141c56d0b5ff8ea",3489898,"90299141c56d0b5ff8eaafd217666a829012b20341b2a13384a60b80725de840"],["proto_web.data.part-73fce3b4671964fe9d80",1815089,"73fce3b4671964fe9d80a8cc9eabc2add0f3ee0d0f767efa79c939b5d6a00607"],["proto_web.data.part-6b0d3f58d10031856795",829363,"6b0d3f58d100318567958fe6f3cf186b89a0da1fcea98354efe0ce81b059142b"],["proto_web.data.part-6d95fd0e0afe811d9f47",2825158,"6d95fd0e0afe811d9f474a925c87352f811b8e4e7cfe2ea142672f53fc67a953"],["proto_web.data.part-dec8e91cd60132cf89ad",937727,"dec8e91cd60132cf89ad29789af5c377f082eecae1afe4016b523a46409ae54c"],["proto_web.data.part-9949c87d01228ecdc9d7",1484561,"9949c87d01228ecdc9d77f0cb563595c07af189bca708dfcd5aeaeacf8f6f3ee"],["proto_web.data.part-4df2a2e441457b53395b",953601,"4df2a2e441457b53395bcbccf0a7936a55fcb77e40e65072d713e4fb30fc292c"],["proto_web.data.part-6fc001cae780bfd0ebb0",602070,"6fc001cae780bfd0ebb057f989adbe1c2ef8bba3f824918c97db029005e3e102"],["proto_web.data.part-aaf62f08fa2cfd285c6d",3712392,"aaf62f08fa2cfd285c6da95baa79fe8b989019b0df080064365d36cfc05fc329"],["proto_web.data.part-90a98ae6d3767e5cab2d",1187981,"90a98ae6d3767e5cab2d7ccb7cb471388ca8f9291e923650b5fc9fcdc5ddc1a3"],["proto_web.data.part-a8da2ba833f0267fbe84",622201,"a8da2ba833f0267fbe84704bec9dbd42b8d65f7b153c684379e18524d0a7c4d0"],["proto_web.data.part-20d48024aaef001272db",591389,"20d48024aaef001272db6d3c06f1222b2774da6d8ea0b946696435a28697e447"],["proto_web.data.part-d83a1c07f1eb5db1a462",834466,"d83a1c07f1eb5db1a4627dbccce16edc5eebce6f0551cd931749e2f307078b39"],["proto_web.data.part-cfb755e1091bdd4371d8",1395283,"cfb755e1091bdd4371d8bd006caa58a1c5094d4c3735454b87d64e959e0459e1"],["proto_web.data.part-e337e5b4ed8bf93789de",3927759,"e337e5b4ed8bf93789de088ca3b8344fc53e645d6ad8fd2a41a013bce362944f"],["proto_web.data.part-674ee9f6ea2e8cf065bf",3270087,"674ee9f6ea2e8cf065bfb04da461944914336359f792a06a64cc94ecdbbdb93b"],["proto_web.data.part-98874c9afc19c2959546",958858,"98874c9afc19c2959546850c6fd53508d983ef66142781829ad41b5d70177f1e"],["proto_web.data.part-e22738e9d9e439902273",898820,"e22738e9d9e43990227348e71a2d50da7ec75dfdc2ef061a31c8c1ff77ff50f5"],["proto_web.data.part-7070b9419261799aaeb4",989563,"7070b9419261799aaeb482dfd66a2cd4a6da9a725f097bf87d28f8855ff830ae"],["proto_web.data.part-5adf92930beace659809",2186710,"5adf92930beace659809da864ca18dd2c16357af0aef578cd3cd6eb6c8eba95a"],["proto_web.data.part-ec6b6dc1b4232ded7a4d",1210940,"ec6b6dc1b4232ded7a4d417ef4400e08cf48f95746337c86475e744d98dbce2c"],["proto_web.data.part-e5859b81c46bd8d61d5c",975411,"e5859b81c46bd8d61d5cb2cfa51175838d4a4c579df126d9c4316bf9ddb4dba2"],["proto_web.data.part-9d2961b24e42668a63a7",743279,"9d2961b24e42668a63a7173f53d91eaae2aea555ef65fa0aa3640c801407ab35"],["proto_web.data.part-b2be78a606d80c829842",486836,"b2be78a606d80c829842ad41ce800f78ed1c8c69c0f4a5a9c0e5725d5b13fc07"],["proto_web.data.part-02245d6fa9e140f24966",3300136,"02245d6fa9e140f249669df29419af8b8d3f7fe96fc371ea140e173b4a34f22f"],["proto_web.data.part-0b54fbf81f8beae1c690",1928521,"0b54fbf81f8beae1c6900d9eb72ff9b1a316d98aec9e950663097b4050415f0d"],["proto_web.data.part-7e873b29527cb38ef8b0",791391,"7e873b29527cb38ef8b03bc5bf2f29a5b4908063f4fd604f7ba855a86bed9a89"],["proto_web.data.part-44d2d6ce0220f7d8470c",469393,"44d2d6ce0220f7d8470c5fecce0d56a9fbe5c29f4055975f7cb408a342a4f1b1"],["proto_web.data.part-0fb68a4aa7f85f6696d6",376944,"0fb68a4aa7f85f6696d64e0930631e6a9355e596bdc39eca00c810098ee5bb5e"],["proto_web.data.part-e1aa06c3d06843b4a9c9",541081,"e1aa06c3d06843b4a9c95409f125f82a2356b8694e66a79bbe007e4f922f4748"],["proto_web.data.part-1e7c708b0c26d8d0187d",1308451,"1e7c708b0c26d8d0187df89660c3f674bdb38ae81706adff05b902e6a779cd7c"],["proto_web.data.part-4eea7047824d97cd8549",997200,"4eea7047824d97cd854960df5ac2417a9c6c7f2d344af3a96d7e7896bd7caffd"],["proto_web.data.part-b3c91a902db5ee64f5d6",1168063,"b3c91a902db5ee64f5d63b07b4d89da91ec8ed4595c7cf7b5486a202a720ef04"],["proto_web.data.part-8219401b31d163e71a37",446764,"8219401b31d163e71a3792ea18b1a24d15bb18f9e1c8983ad4082716488ade2c"],["proto_web.data.part-28bb0203844bb555b8df",1304169,"28bb0203844bb555b8dffe52c18ba5ab56865f3fb29fc2d0cacfd26ba913d6ca"],["proto_web.data.part-2effdda2cdf8d3f83aa6",1276390,"2effdda2cdf8d3f83aa6db232700bfd027ad887f2756b589709b30bc19b517e6"],["proto_web.data.part-3cf1b8f97b12c0399496",3651277,"3cf1b8f97b12c039949608e508aa70d9380d59681d13ff4a1326c375957183d5"],["proto_web.data.part-55e636c5ecd9a289911b",1132497,"55e636c5ecd9a289911b39c36f856471cdb383db5cb413ca056f67b231d02629"],["proto_web.data.part-198f609ad199988fa31f",400795,"198f609ad199988fa31f0e06df4faf5ca627300e5533baa89aadd70eb24a5bd0"],["proto_web.data.part-ba6553921222e8e4a449",1072377,"ba6553921222e8e4a449fe659fa58a404ac744543b8656a594cb408f96169f1b"],["proto_web.data.part-edcdbda6c6ee7ccf021a",1446161,"edcdbda6c6ee7ccf021ab22c8c410465ef39cb36244371eb8934674277cc2aa8"],["proto_web.data.part-6a3e87dc1cda931225ed",3500129,"6a3e87dc1cda931225ed04c1f4619701d54345c0c183e685f03646a3987e659e"],["proto_web.data.part-7590741883ddd5a78bac",1522099,"7590741883ddd5a78bacbb0e0570c8c24e78bb45cb958cb0e41b2610dda9b657"],["proto_web.data.part-81e1cd71f4f801f817a4",792639,"81e1cd71f4f801f817a42ede4ecf0f8b8abe24b7b8cb588534f653f314978339"],["proto_web.data.part-af5b91ff585ebc508286",1787659,"af5b91ff585ebc50828601605d1be4cbafbda56917e276288dcf34924eafee1c"],["proto_web.data.part-81d177764e224f45c9b8",1064877,"81d177764e224f45c9b86182b1f2cc22bafd5f5f1c4d8044d5fff21a8bbc7570"],["proto_web.data.part-bf9f2f57311f3226f54e",668430,"bf9f2f57311f3226f54e74436409c2513a3ca258ed08287b9ce6930368d7509e"],["proto_web.data.part-cfd7c76dcef101fd927a",3934452,"cfd7c76dcef101fd927a797a90b8c6f17ce51200344f674dc13be4e448d6ad64"],["proto_web.data.part-f179ee6179b6812b3eb6",2590410,"f179ee6179b6812b3eb67ecaad0971e91ffd613ec5c75566fec481e68352bd5d"],["proto_web.data.part-6c123a424e3b5178e598",584320,"6c123a424e3b5178e598a7cc19032bf6f4b6534d69ff6a81da6d19ec667885c4"],["proto_web.data.part-1a6b128203fdffcf79b0",2391699,"1a6b128203fdffcf79b08c00ebc1e73f08596feda63ca13cac6fc152cf06e63b"],["proto_web.data.part-5176f1831ed88e29baaa",521754,"5176f1831ed88e29baaaece95b0aab8ea8bce1111b7b8f80b8adc88cefc139aa"],["proto_web.data.part-d8e331dec0c8ed533ac5",1173726,"d8e331dec0c8ed533ac5b54a725cb5770be52b31eaa8d40018e0a1eae8aca430"],["proto_web.data.part-da032825bcab846d2f0e",3424871,"da032825bcab846d2f0e310f9918512526db18f6d9a724026f12cf48c0c4e7a7"],["proto_web.data.part-d9c9da3303413a0d331f",1425727,"d9c9da3303413a0d331fd9e554bf7750843e7f27438aa37f0076b6f83fecfd25"],["proto_web.data.part-1851b8e1c2c222d73285",3453979,"1851b8e1c2c222d732851ee41c5dae5c58cb9f415b2a223a69470d2300021200"],["proto_web.data.part-67cd2612a4e3dcf12651",1791353,"67cd2612a4e3dcf1265152a1bafcad50cee173c840e894ca24fd526e6ad0b605"],["proto_web.data.part-3e08867872537cabe6cf",857389,"3e08867872537cabe6cfc441350f07fe25df5c9bc45a4bc85ec3500b8bb50dd8"],["proto_web.data.part-bbbc413ccc34c6801d18",517972,"bbbc413ccc34c6801d18b44c7b13c91330b088b6e2fc9eacf7a0c286b046a7c1"],["proto_web.data.part-d72e4322be402fe37ff0",918867,"d72e4322be402fe37ff070418d5edeeff421274ccd127c12607b4d7b0b1633e6"],["proto_web.data.part-96afd0594318db7770d1",1444806,"96afd0594318db7770d112d824be54de3493f25c3243d4b38906e94b8fb30e9f"],["proto_web.data.part-235cc198f241ba09af8f",3802323,"235cc198f241ba09af8f06e6e828360cddba8fc056aa901ff12860714dca0e25"],["proto_web.data.part-689b2cee01b9bb85fcb2",678186,"689b2cee01b9bb85fcb2e54beed390d5c4354eb8a7809a9aee3f202a0a0e404b"],["proto_web.data.part-f1c328016f2c2b4785a5",481467,"f1c328016f2c2b4785a5ab27a42b1d257789deba357beab54bf0cedd9ae60a7f"],["proto_web.data.part-af5a40d70d0d1839d339",745168,"af5a40d70d0d1839d33972701a066f75b61be715fb9a488a7e33031070c33bdd"],["proto_web.data.part-0ed623777c6b4da80cd2",1231021,"0ed623777c6b4da80cd29afa47e8ba5fe8803afb75654a6813918f540af08a6b"],["proto_web.data.part-5a1318cad3e02626850c",1437857,"5a1318cad3e02626850cef6242e545f1c9904fe20bf314180a05515fd03a2f21"],["proto_web.data.part-f630cffa905b2dd21e46",3972591,"f630cffa905b2dd21e46c0045b0d7cd58d5a465115cdfab07a3505a226648b85"],["proto_web.data.part-797323d5ae916e223a8d",843235,"797323d5ae916e223a8df37156bd9035405d4443b92946b3e44de7bb7047860b"],["proto_web.data.part-3580cecd491219eee59a",4109583,"3580cecd491219eee59a98f43115e6072ede882c3f7563b1e40a67dfc42e7f96"],["proto_web.data.part-73194092789520ef330c",1641531,"73194092789520ef330c3758eaae2c1cf9f6f1aef6d601dff795c6e9fbb3be7e"],["proto_web.data.part-5639ab1114ee89e9b501",1141145,"5639ab1114ee89e9b5014302de3816acb50b346eabf98688e1a3a08beb8d46ce"],["proto_web.data.part-06fcc0a1baaf576f6f79",2227227,"06fcc0a1baaf576f6f7916debf008ef3808515ccf32ea1a65814c0f0b17c1d84"],["proto_web.data.part-d48180cd61171c690df4",628459,"d48180cd61171c690df4b4c98f0de875ddea234784db4370b960a75ee5814d73"],["proto_web.data.part-55ab4356f7da7cbd4f5c",974473,"55ab4356f7da7cbd4f5c28bbca50a5011d5cbcbf3f82384c20efcd2db5843f7e"],["proto_web.data.part-9bf53535cc19159c10ff",1956834,"9bf53535cc19159c10ffcdc09192025ea58bbbb759e2cef5f828827f3722184f"],["proto_web.data.part-4111a3be0390f1d7705c",1869519,"4111a3be0390f1d7705c31ca43aec9a7adb62d2817d5104060c619cdbfdcfa97"],["proto_web.data.part-df96f35d44f622421dd1",1814886,"df96f35d44f622421dd1c7ed6cb12fefed44d6423899293d1a7e4d5be5e0590a"],["proto_web.data.part-8414bec2297ab5a3d0b5",3431165,"8414bec2297ab5a3d0b5af2734d799e68d0bf3cdd1a99cb4e4d07da0c2b7c62a"],["proto_web.data.part-b2666bebfb6655b5cf61",1397919,"b2666bebfb6655b5cf615ee86c21a43f52890f694d10ef0d9d80d1d5882b75f3"],["proto_web.data.part-951351961be3b0d80f28",3762572,"951351961be3b0d80f2829aac6aad061aa1789ab3c94430806f508c7153f0aff"],["proto_web.data.part-41018b7d0cafa5551703",972048,"41018b7d0cafa5551703ef1a86f0020eeb0cc776fd30fae755e708a05157b9d8"],["proto_web.data.part-16b1ac60805f19a9d7c2",1982997,"16b1ac60805f19a9d7c2ff8ad2f720ad7a56ba6c7b5a595f38c5d160309f98d5"],["proto_web.data.part-156f7ac55efd9d74e2c9",680731,"156f7ac55efd9d74e2c9c895968be52c15a3937277a2dce6b56d0db0e7c30350"],["proto_web.data.part-e1fa7eb2cd792253fb8c",1275015,"e1fa7eb2cd792253fb8cd4fbcbaaf787d5a28849d79f9c409212a5fb39d62dba"],["proto_web.data.part-8f36864067c73ceed428",1726858,"8f36864067c73ceed428f6a848e6bf169eb2bf120ad8daa92482c66a882a0a95"],["proto_web.data.part-20bc7c59e12d02e46f17",3775326,"20bc7c59e12d02e46f17ddcb2d1f6c6eb20b696f51737feeb178941e4436a93d"],["proto_web.data.part-ad450aa3e363d0b561bc",436130,"ad450aa3e363d0b561bcc131874eb543d4637f7c9db3dec53417dc48576a5ebe"],["proto_web.data.part-a01929fefdda75c4d71a",2303898,"a01929fefdda75c4d71a6db8a3190c7b35a22eb0027d2765b67b59d28ec5a813"],["proto_web.data.part-d222b41f3da6f8e9ae34",414,"d222b41f3da6f8e9ae343e6be273c1820b1a4e437ac87a8f185a26fc969939f6"],["proto_web.data.part-5181733e4f1579c4280e",754,"5181733e4f1579c4280e7098f257f372ea092d58126ffaff7caa8ec232bb2447"],["proto_web.data.part-a6cc1e55dee21a71057f",102,"a6cc1e55dee21a71057fbd20849b46011e8095da5953190d260f6bfbd0f12a19"],["proto_web.data.part-e108b87a59de496a9b6a",542531,"e108b87a59de496a9b6aea147636e2ce313afedd215c6a3b03ca45c5d0aeb097"],["proto_web.data.part-708ef5030f31f7fc1618",209166,"708ef5030f31f7fc161817e357b9e370999cda37ee505a84cb390a893a28201b"],["proto_web.data.part-d707756249b5d487778d",321302,"d707756249b5d487778d5ad6003945c9b6daf0b202f0418a566b2003ea38ce2b"],["proto_web.data.part-9175fe0ca8a06513cf37",317525,"9175fe0ca8a06513cf3728ce0d48b44dd3a891f1c683f95b6be8da43ffa4d4c5"],["proto_web.data.part-886b6f2a023da3e71370",335502,"886b6f2a023da3e71370fe237316e404d430afcb077122d8593d3b551590d1d9"],["proto_web.data.part-d8af0ff8a6a7305c8c0e",78307,"d8af0ff8a6a7305c8c0eafa4554b628b4706eecf72d4e498520e9645a425a5f9"],["proto_web.data.part-a7d2c680d1913670b1b9",208768,"a7d2c680d1913670b1b9d3f1e355a5c08ff016d13518bdeac6903683c9bd23d4"],["proto_web.data.part-727e57cb00f327ac0576",10,"727e57cb00f327ac05766682e4de942db9b516c6be0624373fe5e3b0078c0b34"]];
var ENGINE=[["proto_web.wasm.unityweb",11874124,"cc3a64a5ae071e5a2dc4cda5b51ff3f7fc255a10ec39b2e1da260cb59b22d896"],["proto_web.framework.js.unityweb",91652,"bd46c95f808e91328e899961bf114aa8ebbe9a958b8446172602572be50a5c84"]];
async function marahFiles(parts, engine, el, progress, sleep) {
  const files = parts.concat(engine), total = files.reduce((n, f) => n + f[1], 0)
  const base = new URL('./', location.href)
  const urls = files.map(f => new URL('Build/' + f[0] + '?v=' + f[2].slice(0, 16), base).href)
  const result = new Array(files.length), received = files.map(() => 0)
  const message = el('message'), button = el('retry'), original = button.onclick, prompt = button.textContent
  const title = message.textContent, subtle = window.crypto && window.crypto.subtle
  const MiB = 1024 * 1024
  let next = 0, cache, paused, trying = 0, shown = -1, learned = MiB      // learned: كم ينزل بنص دقيقة (من آخر طلب)، عشان الجزء الصغير ياخذه طلب واحد
  function paint() {
    const ticks = Math.floor(800 * received.reduce((a,b) => a+b, 0) / total)
    if (ticks !== shown) { shown = ticks; progress(ticks / 1000) }
  }
  function status() {
    message.textContent = paused ? 'التحميل متوقف مؤقتًا' : trying ? 'نكمّل من آخر جزء' : title
  }
  function waitForNetwork() {
    if (!paused) {
      paused = new Promise(resolve => {
        function resume() {
          window.removeEventListener('online', resume)
          button.onclick = original; button.textContent = prompt; button.hidden = true
          paused = null; status(); resolve()
        }
        button.textContent = 'كمّل التحميل'; button.hidden = false; button.onclick = resume
        window.addEventListener('online', resume)
      })
      status()
    }
    return paused
  }
  async function matches(bytes, expected) {
    if (!subtle) return true
    const digest = new Uint8Array(await subtle.digest('SHA-256', bytes))
    return Array.from(digest, c => c.toString(16).padStart(2, '0')).join('') === expected
  }
  // Only cache verified, public game files, and only when there is ample space.
  // Never enumerate player data or caches from other apps on the same origin.
  try {
    if (subtle && window.caches && navigator.storage && navigator.storage.estimate) {
      const space = await navigator.storage.estimate()
      if (space.quota - space.usage > 4 * total) {
        cache = await caches.open('marah-build-v1:' + base.pathname)
        for (const key of await cache.keys()) if (!urls.includes(key.url)) await cache.delete(key)
      }
    }
  } catch { cache = null }

  async function get(i) {
    const [,size,hash] = files[i], url = urls[i]
    if (cache) {
      try {
        const saved = await cache.match(url)
        if (saved) {
          const blob = await saved.blob()
          if (blob.size === size && await matches(await blob.arrayBuffer(), hash)) {
            received[i] = size; result[i] = blob; paint(); return
          }
          await cache.delete(url)
        }
      } catch { cache = null }
    }
    const bytes = new Uint8Array(size)
    let span = learned, failures = 0, mismatches = 0
    while (received[i] < size) {
      if (paused) await paused
      // A local copy can work even if the device reports it is offline.
      const from = received[i], to = Math.min(size - 1, from + span - 1), start = performance.now()
      const control = new AbortController()
      let timer, reader
      function tick() {
        clearTimeout(timer)
        timer = setTimeout(() => control.abort(), 60000)
      }
      try {
        const headers = (from || to+1 < size) ? {Range: 'bytes=' + from + '-' + to} : {}
        tick()
        const res = await fetch(url, {headers, signal:control.signal, cache:'no-store'})
        let end
        if (res.status === 206) {
          const range = res.headers.get('Content-Range')
          if (range !== 'bytes ' + from + '-' + to + '/' + size) throw Error('range')
          end = to+1
        } else if (res.status === 200) {
          // Some hosts ignore Range. Replace this file only, never append a duplicate prefix.
          received[i] = 0; end = size
        } else throw Error('HTTP ' + res.status)
        reader = res.body.getReader()
        while (true) {
          tick()
          const chunk = await reader.read()
          if (chunk.done) break
          if (received[i] + chunk.value.byteLength > end) throw Error('oversize')
          bytes.set(chunk.value, received[i]); received[i] += chunk.value.byteLength; paint()
        }
        if (received[i] !== end) throw Error('short read')
        clearTimeout(timer)
        if (end === size && !await matches(bytes, hash)) {
          received[i] = 0; mismatches++; paint()
          throw Error('build changed')
        }
        const ms = Math.max(1, performance.now()-start)
        learned = Math.max(MiB/4, Math.floor(30000 * (end-from) / ms)); span = Math.min(size, learned)
        failures = 0
      } catch (err) {
        clearTimeout(timer); control.abort()
        if (received[i] >= size) received[i] = 0
        if (mismatches >= 2) throw Error('تغيّرت ملفات اللعبة، حدّث الصفحة.')
        learned = span = Math.max(MiB/4, Math.floor(span/2))
        failures = received[i] > from ? 1 : failures+1
        trying++; status()
        if (failures >= 5 || navigator.onLine === false) {
          await waitForNetwork(); failures = 0
        } else await sleep(500 * Math.pow(2, failures-1))
        trying--; status()
      } finally { clearTimeout(timer); if (reader) reader.releaseLock() }
    }
    const blob = result[i] = new Blob([bytes], {type:'application/octet-stream'})
    if (cache) try { await cache.put(url, new Response(blob)) } catch { cache = null }
  }
  async function worker() { while (next < files.length) await get(next++) }
  const slim = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.connection && navigator.connection.saveData)
  // القرار 1034: أجزاء صغيرة (٤ ميقا بالكثير) ← ضعف الطلبات مع بعض، والذاكرة أقل من قبل
  const count = (slim ? 2 : 4) * (parts.every(f => f[1] <= 5 * MiB) ? 2 : 1)
  await Promise.all(Array.from({length:Math.min(count, files.length)}, worker))
  const data = new Blob(result.slice(0,parts.length))
  if (data.size !== total - engine.reduce((n,f) => n + f[1],0)) throw Error('data length')
  const blobs = [data, result[parts.length], result[parts.length+1]]
  const src = blobs.map(b => URL.createObjectURL(b))
  return { dataUrl:src[0], codeUrl:src[1], frameworkUrl:src[2], release() { src.forEach(s=>URL.revokeObjectURL(s)) } }
}
var log=console.log;
console.log=function(){log.apply(console,arguments);var k=/MARAH_PACK (\d+)\/(\d+)/.exec(String(arguments[0]));if(k){n30.open=k[1]/k[2];n30Bar()}var w=String(arguments[0]);if(w.indexOf('MARAH_FAIL')>=0)showError(Error(w));if(w.indexOf('MARAH_READY')>=0)begin().catch(showError)};
if(typeof createUnityInstance!=='function')showError('Unity loader missing');else marahFiles(PARTS,ENGINE,el,progress,sleep).then(async function(files){try{return await createUnityInstance(el('c'),{
 cachedFetch:n30Fetch,cacheControl:function(){return 'no-store'},
 dataUrl:files.dataUrl,frameworkUrl:files.frameworkUrl,codeUrl:files.codeUrl,
 streamingAssetsUrl:'StreamingAssets',companyName:'TheLastFrame',productName:'Marah',productVersion:'0.1',
 devicePixelRatio:Math.min(window.devicePixelRatio||1,(navigator.deviceMemory||8)<=4?2:3)
},function(p){progress(.8+.14*p)})}finally{files.release()}}).then(function(u){window.unityInstance=u}).catch(showError);
})();
