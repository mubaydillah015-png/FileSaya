B.length=0;B.push(0,4.4,7.3,12.6,16.7,24.3,30.1,33.9,36.7,40.3,45.1,49.55,51.57);
const NK=174;
const kupon=(x,y,w,ts)=>A(`<g>${P(`<rect x="${x}" y="${y}" width="${w}" height="56" rx="6" fill="${DARK}"/>`)}<rect x="${x+8}" y="${y+8}" width="${w-16}" height="40" rx="4" fill="none" stroke="${R}" stroke-width="2" stroke-dasharray="6 4"/><text x="${x+w/2}" y="${y+22}" class="mono" font-size="9" fill="#ccc" text-anchor="middle">KODE REFERRAL</text><text x="${x+w/2}" y="${y+42}" class="hd" font-size="22" fill="#fff" text-anchor="middle" letter-spacing="3">M3C5AJ</text></g>`,ts,'stamp',0.3);
const berkas=(x,y,judul,isi,ts,r)=>A(`<g transform="rotate(${r} ${x+70} ${y+50})">${P(`<path d="M${x} ${y+12} h44 l8 -12 h88 v12 v88 h-140z" fill="${KRAFT}"/>`)}<text x="${x+10}" y="${y+34}" class="hd" font-size="15" fill="${INK}">${judul}</text><text x="${x+10}" y="${y+56}" class="cap" font-size="11" fill="${INK}">${isi}</text></g>`,ts,'down',0.35);
const cek=(x,y,t,ts)=>A(`<g><circle cx="${x}" cy="${y-5}" r="11" fill="#2e8b57"/><path d="M${x-5} ${y-5} l4 4 l7 -8" stroke="#fff" stroke-width="3" fill="none"/><text x="${x+20}" y="${y}" class="cap" font-size="15" fill="${INK}">${t}</text></g>`,ts,'left',0.3);
// 1 HOOK
S.push(()=>{const sw=TG>2.02;let s=bg('cork')+label('// 01 · HOOK',1)+head('PEMBELI MAKIN',0.06,100,42,'#fff')+head('JARANG BAWA CASH...',0.5,145,34,'#fff');
 s+=A(`<g transform="translate(110,290) rotate(-8)" opacity="${sw?0.35:1}" filter="url(#sh)"><image href="ICON-UANG.png" x="-75" y="-75" width="150" height="150"/></g>`,0.3,'pop');
 if(sw)s+=A(phone(190,190,130,230,`<text x="255" y="250" class="mono" font-size="9" fill="#777" text-anchor="middle">SCAN UNTUK BAYAR</text>${qr(210,265,90,8)}`),2.02,'right',0.3)+(TG>3.0?cap('WARUNG LU SIAP?',180,480,3.0,-6,22):'');
 return s});
// 2 bukan salah QRIS
S.push(()=>bg('cork')+label('// 02 · TKP',1)+caption('Tiga kasus kemarin,','bukan salah QRIS.','',1,4.68)
 +A(`<g transform="rotate(8 290 150)">${P(`<rect x="242" y="110" width="100" height="56" fill="${KRAFT}"/>`)}<text x="292" y="134" class="mono" font-size="11" fill="${INK}" text-anchor="middle">KASUS</text><text x="292" y="155" class="hd" font-size="20" fill="${R}" text-anchor="middle">#9</text></g>`,4.9,'stamp',0.3)
 +A(P(`<rect x="70" y="210" width="220" height="200" rx="10" fill="#fff"/>`)+qr(110,240,140,4),4.8,'pop',0.3)
 +(TG>6.2?cap('BUKAN SALAH QRIS',180,450,6.2,-6,24):''));
// 3 tiga berkas
S.push(()=>bg('cork')+label('// 02 · TKP',1)+caption(TG<9.29?'Bontang,':TG<10.82?'Bandung,':'Terus admin',TG<9.29?'bukti editan.':TG<10.82?'stiker palsu.':'ke pembeli.','',1,TG<9.29?7.45:TG<10.82?9.29:10.82)
 +berkas(30,110,'KASUS #6 · BONTANG','bukti bayar editan',7.5,-4)+berkas(190,200,'KASUS #7 · BANDUNG','stiker QRIS palsu',9.3,4)+berkas(40,300,'KASUS #8 · ADMIN','+Rp1.000 ke pembeli',10.85,-2)
 +D([[T0,'squint']],232,480,.6));
// 4 solusi: QRIS usaha sendiri resmi
S.push(()=>bg('paper')+label('// 02 · TKP')+caption('Pegang QRIS usaha','sendiri.','',0,12.71)
 +A(`<g transform="translate(180,270)" filter="url(#sh)"><path d="M0 -90 L80 -60 V10 Q80 70 0 100 Q-80 70 -80 10 V-60Z" fill="#2e8b57" stroke="#fff" stroke-width="5"/><path d="M-30 0 l20 22 l40 -46" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/></g>`,13.0,'stamp',0.35)
 +A(darkBox(`QRIS USAHA <tspan fill="#7fd6a0">RESMI</tspan>`,60,400,240,28,'#fff',-3),15.1,'stamp',0.3)
 +D([[T0,'point']],232,480,.6));
// 5 bukti 1: keuntungan
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption(TG<18.66?'Barang bukti':'Keuntungan',TG<18.66?'pertama.':'DANA Bisnis.','',0,TG<18.66?16.81:18.66)+badge(1,16.9)
 +fotoTKP('PRODUK.jpg',24,100,150,173,17.0,{rot:-3,kb:false})
 +cek(40,330,'Terima semua e-wallet & m-banking',19.55)+cek(40,368,'Potongan 0% usaha mikro*',21.42)+cek(40,406,'Notif suara tiap uang masuk',23.24)
 +A(`<text x="40" y="440" class="mono" font-size="9" fill="#6b5a3a">*transaksi s.d. Rp500rb, sesuai aturan BI &amp; S&amp;K DANA</text>`,21.8,'fade',0.3)
 +D([[T0,'point']],232,480,.5));
// 6 bukti 2: cara daftar
S.push(()=>{let s=bg('paper')+label('// 03 · BARANG BUKTI')+caption(TG<27.88?'Kedua, tab Bisnis,':'Tempel kode',TG<27.88?'Buat QRIS Usaha.':'referral.','',0,TG<27.88?24.44:27.88)+badge(2,24.5);
 s+=fotoTKP('STEP-1.jpg',20,110,150,175,25.0,{rot:-3,kb:false})+tag('1. TAB BISNIS',24,310,25.9);
 s+=fotoTKP('STEP-2.jpg',190,120,140,256,26.6,{rot:3,kb:false})+tag('2. ISI PROFIL',196,402,26.9);
 if(TG>27.88)s+=fotoTKP('STEP-3.jpg',60,250,240,283,27.88,{rot:-1,kb:false})+`<ellipse cx="160" cy="447" rx="104" ry="26" fill="none" stroke="${R}" stroke-width="3" ${draw(680,28.6,0.5)}/>`+tag('3. TEMPEL KODE',190,560,28.9);
 return s});
// 7 positif: ribet? nggak
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption(TG<32.08?'Gua coba':'Ribet?','positif dulu.'.replace('positif dulu.',TG<32.08?'positif dulu.':'Nggak.'),'',0,TG<32.08?30.29:32.08)
 +A(`<text x="180" y="290" class="hd" font-size="70" fill="${INK}" text-anchor="middle">RIBET?</text>`,32.08,'stamp',0.25)
 +(TG>32.6?`<path d="M60 270 L300 240" stroke="${R}" stroke-width="8" stroke-linecap="round" ${draw(250,32.6,0.2)}/>`+A(`<text x="180" y="370" class="hd" font-size="64" fill="#2e8b57" text-anchor="middle">NGGAK.</text>`,32.71,'stamp',0.25):'')
 +D([[T0,'shrug'],[32.7,'point']],232,480,.6));
// 8 funfact lintas negara
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption('Fun fact','nih…','',0,34.44)
 +funfact('QRIS udah lintas negara: Thailand, Malaysia, Singapura, Jepang, Korea Selatan, dan Tiongkok.','Bank Indonesia',30,120,300,35.3)
 +['THAILAND','MALAYSIA','SINGAPURA','JEPANG','KOREA SEL.','TIONGKOK'].map((n,i)=>tag(n,40+(i%3)*96,300+Math.floor(i/3)*30,35.5+i*0.12)).join('')
 +A(`<text x="30" y="410" class="kw" font-size="16" fill="#555">"tapi proteksi dasar kayak notif suara</text><text x="30" y="430" class="kw" font-size="16" fill="#555">di kasir masih sering diremehin"</text>`,36.0,'fade',0.3)
 +D([[T0,'glasses']],232,490,.55));
// 9 twist: menit vs sebulan
S.push(()=>bg('paper')+label('// 04 · TWIST')+caption(TG<38.49?'Daftarnya cuma':'Ruginya bisa',TG<38.49?'beberapa menit.':'sebulan.','',0,TG<38.49?36.83:38.49)
 +A(`<g transform="rotate(-4 100 260)">${P(`<rect x="24" y="170" width="150" height="160" fill="#fff"/>`)}<text x="99" y="200" class="mono" font-size="10" fill="#777" text-anchor="middle">DAFTAR QRIS</text><text x="99" y="270" class="hd" font-size="44" fill="#2e8b57" text-anchor="middle">±MENIT</text></g>`,36.9,'left',0.3)
 +A(`<g transform="rotate(4 260 300)">${P(`<rect x="186" y="220" width="150" height="160" fill="#fff"/>`)}<text x="261" y="250" class="mono" font-size="10" fill="#777" text-anchor="middle">DITIPU (BONTANG)</text><text x="261" y="320" class="hd" font-size="40" fill="${R}" text-anchor="middle">±SEBULAN</text></g>`,38.5,'right',0.3)
 +D([[T0,'squint']],-10,500,.55));
// 10 PAPIYYAR
S.push(()=>{const lt=TG-T0;const slash=cl(lt/0.15);const punch=lt<0.5?1+0.35*(1-outCubic(cl(lt/0.5))):1;
 const stut=(lt>0.15&&lt<0.45)?[[0,0],[8,-6],[-7,5],[5,4]][Math.floor(lt*30)%4]:[0,0];const shake=lt<0.6?Math.sin(lt*80)*4*(1-lt/0.6):0;
 let body=`<rect width="360" height="640" fill="${R}"/><path d="M-20 520 L380 120" stroke="#fff" stroke-width="16"/><path d="M-20 545 L380 145" stroke="${DARK}" stroke-width="6"/>`
 +A(torn(-10,-10,90,90,PAPER,1),T0+0.1,'left',0.2)+A(torn(280,-10,90,90,PAPER,2),T0+0.13,'right',0.2)+A(torn(-10,560,90,90,PAPER,3),T0+0.16,'left',0.2)+A(torn(280,560,90,90,PAPER,4),T0+0.19,'right',0.2)
 +A(`<g transform="rotate(-8 180 150)"><text x="180" y="165" class="hd" font-size="76" fill="#fff" text-anchor="middle" stroke="${DARK}" stroke-width="3" paint-order="stroke">PAPI<tspan fill="${DARK}" stroke="#fff">YY</tspan>AR!</text></g>`,T0+0.12,'stamp',0.22);
 body+=A(darkBox(`YANG BIKIN RUGI: <tspan fill="#fff">BUKAN QRIS</tspan>`,16,230,328,22,'#ff8a9a',-3),41.37,'left',0.3);
 body+=A(darkBox(`TAPI: <tspan fill="#fff">QRIS BUKAN PUNYA LU</tspan>`,16,300,328,22,'#ff8a9a',3),43.24,'right',0.3);
 body+=A(`<text x="290" y="420" class="kw" font-size="40" fill="#fff" text-anchor="middle">Cong.</text>`,44.6,'pop')+D([[T0,'glasses'],[44.6,'squint']],40,430,1.05);
 const wipe=slash<1?`<rect width="360" height="640" fill="#fff" opacity="${1-slash}"/>`:'';
 return `<g transform="translate(${stut[0]+shake} ${stut[1]}) translate(180 320) scale(${punch}) translate(-180 -320)">${body}</g>${wipe}`});
// 11 CTA: yuk daftar
S.push(()=>{let s=bg('paper')+label('// 05 · KOPER BUKTI')+caption(TG<46.51?'Yuk daftar':'Panduan & kode,',TG<46.51?'DANA Bisnis.':'link di bio.','',0,TG<46.51?45.2:46.51);
 s+=fotoTKP(klip('KLIP-1',15,NK,45.2),20,90,150,267,45.15,{sumber:'Koper Bukti Papiyyar',rot:-2,kb:false});
 s+=A(`<g>${P(`<rect x="186" y="96" width="154" height="196" fill="${KRAFT}"/>`)}<text x="263" y="118" class="hd" font-size="15" fill="${INK}" text-anchor="middle">DANA BISNIS</text>${['terima semua pembayaran','potongan 0%*','notif suara','daftar gratis','saldo bisa ditarik*','cetak QRIS sendiri'].map((t,i)=>`<text x="196" y="${142+i*20}" class="cap" font-size="11" fill="${INK}">✓ ${t}</text>`).join('')}<text x="196" y="270" class="mono" font-size="7" fill="#6b5a3a">*sesuai aturan BI &amp; S&amp;K DANA</text><text x="196" y="281" class="mono" font-size="7" fill="#6b5a3a">(usaha mikro; bank lain cair H+1)</text></g>`,45.6,'pop',0.3);
 s+=A(`<g transform="rotate(-2 180 395)">${P(`<rect x="30" y="375" width="300" height="40" rx="6" fill="${R}"/>`)}<text x="180" y="401" class="hd" font-size="18" fill="#fff" text-anchor="middle">KOPER BUKTI PAPIYYAR · LINK DI BIO</text></g>`,46.6,'stamp',0.3);
 s+=kupon(70,430,220,47.3);
 return s+D([[T0,'point']],250,510,.5)});
// 12 PENUTUP
S.push(()=>bg('paper')+(TG>49.55?Array.from({length:14},(_,i)=>{const t=TG-49.55;const x=(i*53)%340+10,y=-20+((t*(60+i*9))+i*37)%680;return torn(x,y,14,8,i%3?R:'#999',i)}).join(''):'')+label('// penutup')+caption('Follow,','berkas berikutnya.','',0,49.65)
 +A(`<g transform="rotate(-6 180 230)">${P(`<circle cx="180" cy="230" r="54" fill="#fff"/>`)}<g transform="translate(180,230)"><image href="logo-papiyyar.jpg" x="-50" y="-50" width="100" height="100" clip-path="url(#lc2)"/></g>${tape(155,170,8)}</g>`,49.6,'stamp',0.3)
 +A(P(`<rect x="72" y="320" width="216" height="48" rx="24" fill="${R}"/>`)+`<text x="180" y="352" class="hd" font-size="22" fill="#fff" text-anchor="middle">IKUTI @PAPIYYAR</text>`,49.65,'pop')
 +A(`<g transform="rotate(6 180 410)">${P(`<rect x="95" y="390" width="170" height="36" fill="${INK}"/>`)}<text x="180" y="414" class="hd" font-size="16" fill="#fff" text-anchor="middle">KASUS #10 SEGERA</text></g>`,50.17,'stamp',0.25)
 +D([[T0,'point']],232,470,.78));
