B.length=0;B.push(0,3.7,7.1,11.4,15.9,20.85,25.9,29.4,34.5,39.85,43.85,47.9,52.19);
const NK=122;
const tagihan=(x,y,ts,no,jml)=>A(`<g transform="translate(${x},${y}) rotate(${no%2?-3:3})" filter="url(#sh)"><rect x="-70" y="-34" width="140" height="68" fill="#fff"/><rect x="-70" y="-34" width="140" height="18" fill="${R}"/><text x="0" y="-21" class="mono" font-size="9" fill="#fff" text-anchor="middle">TAGIHAN #${no}</text><text x="0" y="18" class="hd" font-size="24" fill="${INK}" text-anchor="middle">${jml}</text></g>`,ts,'down',0.35);
// 1 HOOK
S.push(()=>bg('cork')+label('// 01 · HOOK',1)
 +head('DUIT NYASAR...',0.08,100,46,'#fff')
 +A(phone(100,140,160,250,`<text x="180" y="210" class="mono" font-size="10" fill="#777" text-anchor="middle">DANA MASUK</text><text x="180" y="255" class="hd" font-size="26" fill="#2e8b57" text-anchor="middle">+Rp1.200.000</text><text x="180" y="290" class="cap" font-size="10" fill="#999" text-anchor="middle">dari: tidak dikenal</text>`),0.3,'up',0.35)
 +A(darkBox(`JADI <tspan fill="${R}">UTANG?</tspan>`,40,408,240,40,'#fff',-4),2.0,'stamp',0.3)
 +D([[T0,'squint']],232,480,.65));
// 2 transfer masuk
S.push(()=>bg('paper')+label('// 02 · TKP')+caption(TG<5.32?'Begini':'Tiba-tiba ada',TG<5.32?'jebakannya.':'transfer masuk.','',0,TG<5.32?3.89:5.32)
 +A(`<g transform="rotate(8 290 150)">${P(`<rect x="242" y="120" width="100" height="56" fill="${KRAFT}"/>`)}<text x="292" y="144" class="mono" font-size="11" fill="${INK}" text-anchor="middle">KASUS</text><text x="292" y="165" class="hd" font-size="20" fill="${R}" text-anchor="middle">#5</text></g>`,4.2,'stamp',0.3)
 +A(phone(70,150,150,270,`<rect x="86" y="200" width="118" height="54" rx="8" fill="#e8f5ee"/><text x="96" y="222" class="cap" font-size="10" fill="#2e8b57">Transfer masuk</text><text x="96" y="243" class="hd" font-size="16" fill="${INK}">Rp1.200.000</text>`),5.32,'up',0.35)
 +D([[T0,'mag']],232,480,.7));
// 3 nelpon ngaku salah transfer
S.push(()=>{let s=bg('paper')+label('// 02 · TKP')+caption(TG<8.04?'Gak':'Ngaku salah',TG<8.04?'lama,':'transfer.','',0,TG<8.04?7.27:8.04);
 s+=A(phone(30,140,140,260,`<text x="100" y="200" class="mono" font-size="9" fill="#777" text-anchor="middle">PANGGILAN MASUK</text><circle cx="100" cy="245" r="24" fill="#ccc"/><text x="100" y="252" class="hd" font-size="22" fill="#fff" text-anchor="middle">?</text><text x="100" y="292" class="cap" font-size="11" fill="${INK}" text-anchor="middle">Nomor tak dikenal</text><circle cx="72" cy="350" r="13" fill="#2e8b57"/><circle cx="128" cy="350" r="13" fill="${R}"/>`,-4),7.3,'left',0.3);
 s+=A(P(`<path d="M180 170 h160 v60 h-140 l-14 12 v-12 h-6z" fill="#fff"/>`)+`<text x="192" y="195" class="cap" font-size="11" fill="${INK}">Maaf kak, saya</text><text x="192" y="214" class="cap" font-size="11" fill="${INK}">salah transfer 🙏</text>`,8.5,'pop');
 s+=A(P(`<path d="M180 260 h160 v60 h-140 l-14 12 v-12 h-6z" fill="#fff"/>`)+`<text x="192" y="285" class="cap" font-size="11" fill="${INK}">Tolong balikin ke</text><text x="192" y="304" class="cap" font-size="11" fill="${R}">rek. 0812xxxx ya</text>`,9.85,'pop');
 return s+cap('REKENING LAIN?',260,380,10.6,-8,18)+D([[T0,'squint']],232,480,.65)});
// 4 padahal pinjol ilegal
S.push(()=>{let s=bg('dark')+label('// 02 · TKP',1)+caption(TG<12.29?'Padahal,':'Itu pencairan',TG<12.29?'…':'pinjol ilegal!','',1,TG<12.29?11.5:12.29);
 s+=A(`<g transform="rotate(-5 110 250)">${P(`<rect x="30" y="190" width="170" height="108" rx="8" fill="#e6eef7"/>`)}<rect x="40" y="200" width="44" height="54" fill="#c9d3df"/><text x="120" y="218" class="mono" font-size="10" fill="${INK}">DATA PRIBADI</text><rect x="95" y="228" width="90" height="6" fill="#aab"/><rect x="95" y="242" width="70" height="6" fill="#aab"/><text x="115" y="285" class="mono" font-size="7" fill="${R}">NIK · NO. HP · REKENING</text></g>`,12.3,'left',0.35);
 s+=(TG>13.4?thread('200,250 245,250',13.4):'')+A(phone(240,170,100,170,`<text x="290" y="215" class="mono" font-size="8" fill="#777" text-anchor="middle">APLIKASI PINJOL</text><text x="290" y="255" class="hd" font-size="14" fill="#2e8b57" text-anchor="middle">PENCAIRAN</text><text x="290" y="273" class="hd" font-size="14" fill="#2e8b57" text-anchor="middle">BERHASIL</text>`),13.4,'right',0.3);
 s+=cap('PINJOL ILEGAL',180,400,13.0,-6,24)+(TG>14.6?cap('PAKAI DATA LU',190,450,14.6,4,20,'#ff8a9a'):'');
 return s});
// 5 bukti 1: pengakuan korban
S.push(()=>bg('cork')+label('// 03 · BARANG BUKTI',1)+caption(TG<19.19?'Barang bukti':'Cuma masuk',TG<19.19?'pertama.':'1,2 juta.','',1,TG<19.19?16.06:19.19)+badge(1,16.1)
 +fotoTKP(klip('KLIP-1',15,NK,16.0),30,110,180,320,16.0,{sumber:'@realmrbert (TikTok)',rot:-2,kb:false})
 +cap('PENGAKUAN KORBAN',255,200,18.08,8,14)
 +A(darkBox(`MASUK: <tspan fill="#2e8b57">Rp1,2 JT</tspan>`,150,450,200,24,'#fff',3),19.83,'stamp',0.3));
// 6 bukti 2: tiga tagihan
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption(TG<21.99?'Kedua,':TG<24.01?'Datang':'Katanya hampir',TG<21.99?'tagihan.':TG<24.01?'tiga tagihan…':'50 juta!','',0,TG<21.99?21.36:TG<24.01?21.99:24.01)+badge(2,21.4)
 +tagihan(110,180,22.2,1,'Rp7 JT')+tagihan(230,260,22.7,2,'Rp28 JT')+tagihan(120,340,23.2,3,'Rp14 JT')
 +A(darkBox(`TOTAL ± <tspan fill="#ff8a9a">Rp49 JT</tspan>`,40,420,280,28,'#fff',-3),24.6,'stamp',0.3)
 +cap('PENGAKUAN KORBAN',110,480,25.0,-6,14)+D([[T0,'palm']],232,480,.6));
// 7 positif: salah ketik? + saksi
S.push(()=>bg('dark')+label('// 03 · BARANG BUKTI',1)+caption('Gua coba','positif dulu.','',1,26.93)
 +head('SALAH KETIK?',28.39,140,40,'#ff8a9a')
 +saksi('@sa***','100% ga bakal gua balikin.. mau pinj ilegal mau legal.. gua tampung','3.076',24,190,300,27.2,'tampung')
 +D([[T0,'shrug']],232,480,.65));
// 8 funfact
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption('Fun fact','nih…','',0,29.57)
 +funfact('OJK pernah nemu satu orang ngutang ke 40 pinjol ilegal dalam sehari.','OJK (via Bisnis.com)',30,130,300,30.5)
 +A(`<text x="180" y="360" class="hd" font-size="64" fill="${R}" text-anchor="middle">40×</text><text x="180" y="390" class="mono" font-size="12" fill="${INK}" text-anchor="middle">DALAM 1 HARI</text>`,32.68,'stamp',0.3)
 +A(`<text x="30" y="440" class="kw" font-size="17" fill="#555">"sekali data lu bocor, tagihannya</text><text x="30" y="462" class="kw" font-size="17" fill="#555">bisa beranak-pinak"</text>`,33.3,'fade',0.4)
 +D([[T0,'glasses']],232,480,.6));
// 9 twist: yang salah itu lu
S.push(()=>{const st=TG<36.98?0:1;let s=bg('paper')+label('// 04 · TWIST')+caption(st?'Yang salah itu':'Yang salah transfer',st?'lu.':'bukan mereka.','',0,st?36.98:35.22);
 s+=A(`<g transform="rotate(-4 120 240)">${P(`<rect x="40" y="170" width="170" height="120" fill="#fff"/>`)}<text x="125" y="205" class="mono" font-size="11" fill="${INK}" text-anchor="middle">"SALAH TRANSFER"</text><text x="125" y="255" class="hd" font-size="30" fill="${INK}" text-anchor="middle">MEREKA?</text></g>`,35.22,'left',0.3)+(TG>36.2?xmark(125,240,40,36.2):'');
 if(st){s+=A(`<g transform="translate(260,300)">${P(`<rect x="-62" y="-50" width="124" height="124" rx="10" fill="#fff"/>`)}<image href="ICON-LU.png" x="-56" y="-44" width="112" height="112"/><text x="0" y="-62" class="hd" font-size="30" fill="${R}" text-anchor="middle">LU!</text></g>`,37.2,'pop');
  s+=(TG>38.22?cap('PANIK → BALIKIN',190,460,38.22,-6,20):'')}
 return s+D([[T0,'point']],10,480,.6)});
// 10 PAPIYYAR
S.push(()=>{const lt=TG-T0;const slash=cl(lt/0.15);const punch=lt<0.5?1+0.35*(1-outCubic(cl(lt/0.5))):1;
 const stut=(lt>0.15&&lt<0.45)?[[0,0],[8,-6],[-7,5],[5,4]][Math.floor(lt*30)%4]:[0,0];const shake=lt<0.6?Math.sin(lt*80)*4*(1-lt/0.6):0;
 let body=`<rect width="360" height="640" fill="${R}"/><path d="M-20 520 L380 120" stroke="#fff" stroke-width="16"/><path d="M-20 545 L380 145" stroke="${DARK}" stroke-width="6"/>`
 +A(torn(-10,-10,90,90,PAPER,1),T0+0.1,'left',0.2)+A(torn(280,-10,90,90,PAPER,2),T0+0.13,'right',0.2)+A(torn(-10,560,90,90,PAPER,3),T0+0.16,'left',0.2)+A(torn(280,560,90,90,PAPER,4),T0+0.19,'right',0.2)
 +A(`<g transform="rotate(-8 180 150)"><text x="180" y="165" class="hd" font-size="76" fill="#fff" text-anchor="middle" stroke="${DARK}" stroke-width="3" paint-order="stroke">PAPI<tspan fill="${DARK}" stroke="#fff">YY</tspan>AR!</text></g>`,T0+0.12,'stamp',0.22);
 body+=A(darkBox(`DUITNYA: <tspan fill="#fff">MAMPIR</tspan>`,30,230,300,28,'#ff8a9a',-3),40.89,'left',0.3);
 body+=A(darkBox(`UTANGNYA: <tspan fill="#fff">NGINEP</tspan>`,30,300,300,28,'#ff8a9a',3),42.29,'right',0.3);
 body+=A(`<text x="290" y="420" class="kw" font-size="40" fill="#fff" text-anchor="middle">Cong.</text>`,43.3,'pop')+D([[T0,'glasses'],[43.3,'squint']],40,430,1.05);
 const wipe=slash<1?`<rect width="360" height="640" fill="#fff" opacity="${1-slash}"/>`:'';
 return `<g transform="translate(${stut[0]+shake} ${stut[1]}) translate(180 320) scale(${punch}) translate(-180 -320)">${body}</g>${wipe}`});
// 11 VONIS
S.push(()=>`<rect width="360" height="640" fill="${DARK}"/>`+label('// 05 · VONIS',1)+caption('Kena duit','nyasar?','',1,43.96)
 +A(`<text x="180" y="140" class="hd" font-size="40" fill="#fff" text-anchor="middle">JANGAN BALIKIN.</text>`,45.03,'stamp',0.3)
 +A(`<text x="180" y="185" class="hd" font-size="34" fill="#ff8a9a" text-anchor="middle">LAPOR BANK &amp; OJK.</text>`,46.25,'pop',0.3)
 +fotoTKP('FOTO-2.jpg',70,215,190,254,46.3,{sumber:'Siber Polda Metro Jaya',rot:-2,kb:false})
 +D([[T0,'glasses']],250,500,.55));
// 12 PENUTUP
S.push(()=>{const typed='pernah, kemarin...';const n=Math.max(0,Math.min(typed.length,Math.floor((TG-48.3)*10)));const cur=(TG*2|0)%2?'|':'';
 return bg('paper')+(TG>48.0?Array.from({length:14},(_,i)=>{const t=TG-48.0;const x=(i*53)%340+10,y=-20+((t*(60+i*9))+i*37)%680;return torn(x,y,14,8,i%3?R:'#999',i)}).join(''):'')+label('// penutup')+caption('Pernah','ngalamin?','',0,47.98)+head('TULIS DI KOMEN',48.85,125,34)
 +A(P(`<rect x="20" y="145" width="280" height="110" rx="10" fill="#fff"/>`)+`<text x="34" y="173" class="cap" font-size="13" fill="${INK}">Pernah kena modus ini?</text><rect x="34" y="190" width="252" height="40" rx="20" fill="#f1f1f1"/><text x="50" y="215" class="cap" font-size="14" fill="#777">${typed.slice(0,n)}${cur}</text>`,48.1,'pop')
 +A(`<g transform="rotate(-6 180 345)">${P(`<circle cx="180" cy="345" r="54" fill="#fff"/>`)}<g transform="translate(180,345)"><image href="logo-papiyyar.jpg" x="-50" y="-50" width="100" height="100" clip-path="url(#lc2)"/></g>${tape(155,283,8)}</g>`,49.3,'stamp',0.3)
 +A(P(`<rect x="24" y="428" width="196" height="44" rx="22" fill="${R}"/>`)+`<text x="122" y="457" class="hd" font-size="20" fill="#fff" text-anchor="middle">IKUTI @PAPIYYAR</text>`,49.88,'pop')
 +A(`<g transform="rotate(8 90 525)">${P(`<rect x="12" y="505" width="150" height="34" fill="${INK}"/>`)}<text x="87" y="528" class="hd" font-size="16" fill="#fff" text-anchor="middle">KASUS #6 SEGERA</text></g>`,50.4,'stamp',0.25)
 +D([[T0,'point']],232,470,.78)});
