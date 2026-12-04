var LAW1="Pasal 287 ayat (1) jo. Pasal 106 ayat (4) huruf a dan b (rambu dan marka)";
var S=[
{t:"Lampu merah di simpang kampus",ty:"red",x:150,sig:"#e53935",q:"Pukul 07.40. Lampu merah menyala dan jalan terlihat sepi. Kamu sudah mulai terburu-buru.",
 c:[{l:"Berhenti di belakang garis stop",ok:1,r:0,sv:0,x:150,y:178,w:"Kamu berhenti sebelum garis. Zebra cross kosong, pejalan kaki bisa menyeberang dengan aman.",d:"Aman untuk semua orang. Kamu hanya menunggu sekitar 40 detik."},
 {l:"Maju sampai menutupi zebra cross",r:12,sv:10,x:150,y:118,w:"Ban depanmu melewati garis stop dan menutup zebra cross. Pejalan kaki harus berputar di antara kendaraan.",d:"Pejalan kaki terhambat dan berisiko tersenggol.",law:"Pasal 287 ayat (1) jo. Pasal 106 ayat (4) huruf b (marka garis stop)"},
 {l:"Terobos karena sepi",r:35,sv:40,x:150,y:20,w:"Kamu melaju saat merah. Sebuah mobil dari arah samping yang baru dapat hijau nyaris menabrakmu, dan kamera ETLE merekam pelat nomormu.",d:"Pengendara lain mengerem mendadak sehingga bisa terjadi tabrakan beruntun. Kamu bisa ditilang melalui ETLE.",law:"Pasal 287 ayat (2) jo. Pasal 106 ayat (4) huruf c (lampu lalu lintas)"}]},
{t:"Lampu berubah kuning",ty:"yel",x:150,sig:"#f2c200",q:"Kamu masih sekitar 30 meter dari garis stop dan melaju cukup cepat. Lampu berubah kuning.",
 c:[{l:"Perlambat dan berhenti sebelum garis",ok:1,r:0,sv:0,x:150,y:150,w:"Kamu berhenti dengan mulus. Pengendara di belakangmu ikut berhenti dengan tertib.",d:"Tidak ada risiko. Lampu kuning memang tanda bersiap berhenti."},
 {l:"Tancap gas supaya tidak kena merah",r:25,sv:10,x:150,y:20,sg:"#e53935",w:"Lampu berubah merah saat kamu masih di tengah persimpangan. Kendaraan dari samping mulai bergerak dan kamu nyaris tertabrak.",d:"Kamu membahayakan diri dan kendaraan yang baru mendapat hijau. Melewati garis stop saat sudah merah sama dengan menerobos.",law:"Pasal 287 ayat (2) jo. Pasal 106 ayat (4) huruf c (lampu lalu lintas)"}]},
{t:"Macet di depan kotak kuning",ty:"box",x:150,sig:"#2e9e57",q:"Lampu hijau, tetapi kendaraan di depan kotak kuning belum bergerak. Ada celah kecil di dalam kotak.",
 c:[{l:"Tunggu di belakang kotak sampai jalan di depan kosong",ok:1,r:0,sv:0,x:150,y:195,w:"Kamu menunggu. Beberapa detik kemudian antrean bergerak dan persimpangan tetap terbuka untuk arah lain.",d:"Arus dari semua arah tetap lancar."},
 {l:"Masuk dan berhenti di dalam kotak",r:15,sv:20,x:150,y:128,sg:"#e53935",w:"Lampu berganti merah dan kamu terjebak di dalam kotak. Kendaraan dari arah samping tidak bisa lewat dan klakson bersahutan.",d:"Persimpangan terkunci dan macet menjalar ke semua arah, termasuk arahmu sendiri.",law:"Pasal 287 ayat (1) (kotak kuning termasuk marka jalan)"}]},
{t:"Tempat putar balik terlalu jauh",ty:"uturn",x:110,q:"Tempat putar balik masih 300 meter di depan. Jalur sebelah, yang untuk arah berlawanan, tampak kosong dan bisa memotong jalan.",
 c:[{l:"Terus ke tempat putar balik",ok:1,r:0,sv:0,x:110,y:50,w:"Kamu berputar di tempat yang benar. Tambahan waktu sekitar dua menit.",d:"Tidak ada yang terancam. Bila jaraknya terlalu jauh, usulkan evaluasi lokasi putar balik ke Dinas Perhubungan."},
 {l:"Melawan arah supaya cepat",r:40,sv:120,x:190,y:150,w:"Kamu masuk jalur berlawanan. Dari tikungan, sebuah mobil muncul tanpa menyangka ada motor di jalurnya. Kamu hanya sempat mengerem mendadak.",d:"Tabrakan dari depan sangat berbahaya karena kecepatan kedua kendaraan saling bertambah. Pengendara yang patuh bisa jadi korban.",law:LAW1}]},
{t:"Truk lambat dan garis utuh",ty:"solid",x:110,q:"Di depanmu ada truk yang berjalan pelan. Di tengah jalan ada garis utuh, dan jalur sebelah tampak kosong untuk beberapa meter.",
 c:[{l:"Tetap di lajur dan ikuti truk",ok:1,r:0,sv:0,x:110,y:170,w:"Kamu menjaga jarak aman dan menunggu bagian jalan yang diizinkan untuk mendahului.",d:"Aman. Garis putus-putus nanti memberi izin mendahului dengan hati-hati."},
 {l:"Mendahului dengan melintasi garis utuh",r:30,sv:15,x:190,y:40,w:"Saat kamu keluar lajur, kendaraan dari arah berlawanan muncul. Kamu banting setir ke kiri dan nyaris menyenggol truk.",d:"Kamu dan pengendara arah berlawanan sama-sama terancam. Garis utuh tidak boleh dilintasi.",law:"Pasal 287 ayat (1) jo. Pasal 106 ayat (4) huruf b (marka jalan)"}]},
{t:"Anak sekolah menyeberang",ty:"zeb",x:150,q:"Jalan agak padat. Beberapa anak sekolah mulai menyeberang di zebra cross di depanmu.",
 c:[{l:"Berhenti dan beri jalan",ok:1,r:0,sv:0,x:150,y:175,w:"Kamu berhenti sebelum zebra cross dan anak-anak menyeberang dengan aman.",d:"Kamu kehilangan sekitar 10 detik, tetapi memberi contoh yang baik."},
 {l:"Klakson dan terus melaju pelan",r:30,sv:10,x:150,y:30,w:"Anak-anak terkejut dan salah satunya berhenti mendadak tepat di depan motormu. Kamu nyaris menabraknya.",d:"Pejalan kaki, terutama anak-anak, adalah pengguna jalan paling rentan. Kecelakaan dengan pejalan kaki bisa berakibat berat.",law:"Pasal 106 ayat (2): pengemudi wajib mengutamakan keselamatan pejalan kaki. Ancaman denda hingga Rp500.000"}]}
];
var st,app=document.getElementById("app");
function car(x,y,c){return '<rect x="'+(x-9)+'" y="'+(y-16)+'" width="18" height="32" rx="5" fill="'+c+'"/>'}
function draw(s){
 var o='<svg viewBox="0 0 300 260" role="img" aria-label="'+s.t+'"><rect width="300" height="260" fill="var(--grass)"/><rect x="70" width="160" height="260" fill="var(--road)"/><rect x="70" width="3" height="260" fill="#fff" opacity=".85"/><rect x="227" width="3" height="260" fill="#fff" opacity=".85"/>',i,t=s.ty;
 if(t=="uturn"||t=="solid"){
  if(t=="solid")o+='<rect x="148" width="4" height="260" fill="#fff"/>';
  else{o+='<rect x="146" width="3" height="260" fill="#f2c200"/><rect x="151" width="3" height="260" fill="#f2c200"/><rect x="146" y="26" width="8" height="24" fill="var(--road)"/><text x="236" y="42" font-size="11" fill="#fff">putar balik</text>'}
  o+=car(190,18,"#c0392b");
  if(t=="solid")o+='<rect x="100" y="95" width="22" height="48" rx="4" fill="#8d8f93"/>'
 }else{for(i=0;i<9;i++)o+='<rect x="148" y="'+(i*30+6)+'" width="4" height="16" fill="#fff" opacity=".6"/>'}
 function zebra(y){for(var k=0;k<8;k++)o+='<rect x="'+(76+k*18)+'" y="'+y+'" width="10" height="22" fill="#fff" opacity=".9"/>'}
 function line(y){o+='<rect x="73" y="'+y+'" width="154" height="5" fill="#fff"/>'}
 function sig(c){o+='<rect x="243" y="20" width="10" height="44" rx="3" fill="#222"/><circle id="sig" cx="248" cy="42" r="9" fill="'+c+'"/>'}
 if(t=="red"){zebra(96);line(140);sig(s.sig)}
 if(t=="yel"){line(112);sig(s.sig)}
 if(t=="box"){o+='<rect x="73" y="84" width="154" height="62" fill="#f2c200" opacity=".55"/><path d="M73 84L227 146M227 84L73 146" stroke="#f2c200" stroke-width="3"/>';line(160);o+=car(112,40,"#2f6f9f")+car(188,52,"#7a5c9e");sig(s.sig)}
 if(t=="zeb"){zebra(100);line(132);o+='<circle cx="112" cy="111" r="6" fill="#ffb74d"/><circle cx="135" cy="111" r="6" fill="#4fc3f7"/><circle cx="170" cy="111" r="6" fill="#f06292"/>'}
 return o+'<g id="m" style="transform:translate('+s.x+'px,235px);transition:transform 1.2s ease"><rect x="-6" y="-14" width="12" height="28" rx="6" fill="#f2c200" stroke="#17191c" stroke-width="2"/><circle cy="-5" r="5" fill="#fff" stroke="#17191c" stroke-width="2"/></g></svg>'
}
function hud(){return '<div class="hud"><span>Skenario <b>'+Math.min(st.i+1,S.length)+'/'+S.length+'</b></span><span>Skor <b>'+st.sc+'</b></span><span>Risiko</span><div class="meter" aria-label="Risiko"><i style="width:'+Math.min(100,st.r)+'%"></i></div></div>'}
function start(){st={i:0,sc:0,r:0,sv:0,law:[]};app.innerHTML='<div class="card"><h2>Bisakah kamu sampai ke kampus dengan selamat?</h2><p>Kamu akan menghadapi 6 situasi di jalan. Pilih apa yang akan kamu lakukan. Setiap pilihan punya akibat bagi dirimu dan bagi orang lain, dan kamu akan melihat dasar hukumnya.</p><button class="go" id="go">Mulai berkendara</button></div>';document.getElementById("go").onclick=play}
function play(){var s=S[st.i];app.innerHTML=hud()+'<div class="card">'+draw(s)+'<h2 style="margin-top:12px">'+s.t+'</h2><p>'+s.q+'</p><div id="ch">'+s.c.map(function(c,k){return '<button class="btn" data-k="'+k+'">'+c.l+'</button>'}).join("")+'</div></div><div id="fb"></div>';
 [].forEach.call(document.querySelectorAll(".btn"),function(b){b.onclick=function(){pick(+b.dataset.k)}})}
function pick(k){var s=S[st.i],c=s.c[k],m=document.getElementById("m");
 [].forEach.call(document.querySelectorAll(".btn"),function(b){b.disabled=true;b.style.opacity=b.dataset.k==k?1:.45});
 m.style.transform="translate("+c.x+"px,"+c.y+"px)";if(c.sg){var g=document.getElementById("sig");if(g)g.setAttribute("fill",c.sg)}
 if(c.ok)st.sc+=10;else{st.r+=c.r;st.sv+=c.sv;if(c.law&&st.law.indexOf(c.law)<0)st.law.push(c.law)}
 setTimeout(function(){var f=document.getElementById("fb");
  f.innerHTML='<div class="card"><span class="tag '+(c.ok?"t-ok":"t-bad")+'">'+(c.ok?"Tepat":"Melanggar")+'</span><dl><dt>Yang terjadi</dt><dd>'+c.w+'</dd><dt>Dampak</dt><dd>'+c.d+'</dd>'+(c.law?'<dt>Dasar hukum</dt><dd>'+c.law+'</dd>':'')+'</dl><button class="go" id="nx">'+(st.i<S.length-1?"Lanjut berkendara":"Lihat hasil")+'</button></div>';
  document.getElementById("hudbar");f.scrollIntoView({behavior:"smooth",block:"nearest"});
  var h=document.querySelector(".hud");h.outerHTML=hud();
  document.getElementById("nx").onclick=function(){st.i++;st.i<S.length?play():end()}},1100)}
function end(){var max=0,n=S.length*10;S.forEach(function(s){max+=Math.max.apply(null,s.c.map(function(c){return c.sv||0}))});
 var rk=st.sc==n?"Teladan Jalanan":st.sc>=40?"Cukup Tertib":st.sc>=20?"Perlu Belajar Lagi":"Berbahaya di Jalan";
 var msg=st.sc==n?"Kamu memilih patuh di semua situasi. Kamu menjaga dirimu dan orang lain, dan waktu yang kamu korbankan sangat kecil.":"Kamu melanggar di "+(n-st.sc)/10+" dari "+S.length+" situasi. Lihat kembali dampak dan dasar hukumnya di bawah.";
 app.innerHTML='<div class="card"><small>Hasil perjalananmu</small><div class="rank">'+rk+'</div><p>Skor <b>'+st.sc+'</b> dari '+n+'. Risiko yang kamu timbulkan: <b>'+Math.min(100,st.r)+'</b> dari 100.</p><p>'+msg+'</p></div>'+
 '<div class="card"><h2>Seberapa banyak waktu yang bisa dihemat?</h2><p>Dari pelanggaranmu kamu menghemat sekitar <b>'+st.sv+' detik</b>. Kalau kamu melanggar di semua situasi, total penghematan maksimalnya hanya sekitar <b>'+max+' detik (±'+(max/60).toFixed(1).replace(".",",")+' menit)</b>, dengan risiko tabrakan, tilang, dan korban jiwa. Selisih waktunya kecil, sedangkan akibatnya bisa seumur hidup.</p></div>'+
 (st.law.length?'<div class="card"><h2>Aturan yang kamu langgar</h2><ul>'+st.law.map(function(l){return '<li>'+l+'</li>'}).join("")+'</ul></div>':'')+
 '<button class="go" id="again">Main lagi</button>';document.getElementById("again").onclick=start}
start();
