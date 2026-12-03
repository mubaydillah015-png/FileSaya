B.length=0;B.push(0,3.3,7.5,10.5,15.85,20.8,24.3,28.0,33.1,38.25,42.25,46.1,50.5,51.88);
const NK=108;
const kupon=(x,y,w,ts)=>A(`<g>${P(`<rect x="${x}" y="${y}" width="${w}" height="56" rx="6" fill="${DARK}"/>`)}<rect x="${x+8}" y="${y+8}" width="${w-16}" height="40" rx="4" fill="none" stroke="${R}" stroke-width="2" stroke-dasharray="6 4"/><text x="${x+w/2}" y="${y+22}" class="mono" font-size="9" fill="#ccc" text-anchor="middle">KODE REFERRAL</text><text x="${x+w/2}" y="${y+42}" class="hd" font-size="22" fill="#fff" text-anchor="middle" letter-spacing="3">M3C5AJ</text></g>`,ts,'stamp',0.3);
const pisang=(x,y,s=1,r=0)=>`<g transform="translate(${x},${y}) scale(${s}) rotate(${r})" filter="url(#sh)"><image href="ICON-PISANG.png" x="-45" y="-45" width="90" height="90"/></g>`;
const warung=(x,y,i,bad)=>`<g transform="translate(${x},${y})"><image href="ICON-WARUNG.png" x="0" y="0" width="56" height="56"/>${bad?`<circle cx="50" cy="8" r="10" fill="${R}" stroke="#fff" stroke-width="2"/><text x="50" y="13" class="hd" font-size="13" fill="#fff" text-anchor="middle">!</text>`:''}</g>`;
// 1 HOOK
S.push(()=>{let s=bg('cork')+label('// 01 · HOOK',1)+head('PEMBELI',0.06,100,48,'#fff')+head('BAYAR TERUS...',0.4,150,42,'#fff');
 s+=A(phone(105,190,150,250,`<text x="180" y="250" class="mono" font-size="10" fill="#777" text-anchor="middle">SALDO WARUNG</text><text x="180" y="305" class="hd" font-size="40" fill="${INK}" text-anchor="middle">Rp0</text><text x="180" y="335" class="cap" font-size="10" fill="#999" text-anchor="middle">tidak ada transaksi hari ini</text>`),1.48,'up',0.3);
 s+=(TG>2.3?cap('NGGAK NAMBAH?',180,480,2.3,-8,24):'');
 return s});
// 2 TKP pujasera Tel-U
S.push(()=>bg('cork')+label('// 02 · TKP',1)+caption(TG<4.92?'Lu masih inget':'Pujasera depan',TG<4.92?'kasus ini?':'Tel-U, Bandung.','',1,TG<4.92?3.45:4.92)
 +fotoTKP('THUMB.jpg',24,110,250,141,3.4,{sumber:'detikcom',rot:-3})
 +A(`<g transform="rotate(8 290 330)">${P(`<rect x="242" y="300" width="100" height="56" fill="${KRAFT}"/>`)}<text x="292" y="324" class="mono" font-size="11" fill="${INK}" text-anchor="middle">KASUS</text><text x="292" y="345" class="hd" font-size="20" fill="${R}" text-anchor="middle">#7</text></g>`,4.0,'stamp',0.3)
 +tag('SUKABIRUS · DAYEUHKOLOT',30,300,5.6)+tag('OKTOBER 2025',30,328,6.3)
 +D([[T0,'mag']],232,480,.65));
// 3 stiker ditempel (klip)
S.push(()=>bg('cork')+label('// 02 · TKP',1)+caption('Stiker palsu','nimpa QRIS asli.','',1,7.61)
 +fotoTKP(klip('KLIP-1',15,NK,7.5),40,96,190,338,7.5,{sumber:'Info Depok (TikTok)',rot:-2,kb:false})
 +(TG>8.8?cap('DITIMPA',290,300,8.8,10,22):'')+D([[T0,'squint']],232,480,.65));
// 4 10-20 warung, banana food
S.push(()=>{let s=bg('paper')+label('// 02 · TKP')+caption(TG<13.32?'10–20 warung':'Masuk ke akun',TG<13.32?'kena.':'Banana Food.','',0,TG<13.32?10.6:13.32);
 for(let i=0;i<12;i++){const x=30+(i%4)*78,y=110+Math.floor(i/4)*70;s+=A(warung(x,y,i,true),10.7+i*0.12,'pop',0.25)}
 if(TG>13.32){s+=A(`<g>${P(`<rect x="60" y="330" width="240" height="120" rx="8" fill="#fff"/>`)}<text x="180" y="358" class="mono" font-size="10" fill="#777" text-anchor="middle">DUIT MASUK KE:</text>${pisang(98,404,0.62,-10)}<text x="208" y="412" class="hd" font-size="26" fill="${INK}" text-anchor="middle">BANANA FOOD</text></g>`,13.32,'up',0.35)+cap('BUKAN AKUN WARUNG',180,480,14.4,-6,18)}
 return s});
// 5 bukti 1 kerugian
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption('Barang bukti','pertama.','',0,15.98)+badge(1,16.1)
 +hitung(['rugi per warung:','Rp400.000 – Rp1.000.000'],'× 10–20 WARUNG',28,160,300,17.9,0.9)
 +D([[T0,'point']],232,480,.65));
// 6 bukti 2 CCTV bolong
S.push(()=>{const gap=TG>22.3;let s=bg('dark')+label('// 03 · BARANG BUKTI',1)+caption(TG<21.55?'Kedua,':'CCTV bolong',TG<21.55?'CCTV.':'30 detik.','',1,TG<21.55?20.92:21.55)+badge(2,21.0);
 s+=A(`<g>${P(`<rect x="30" y="150" width="300" height="170" fill="#111"/>`)}<text x="44" y="172" class="mono" font-size="10" fill="#7fd6a0">CAM-01 · REKAMAN</text><rect x="44" y="290" width="272" height="10" fill="#333"/><rect x="44" y="290" width="${gap?140:272*cl((TG-21.6)/0.7)}" height="10" fill="#7fd6a0"/>${gap?`<rect x="184" y="290" width="40" height="10" fill="${R}"/><rect x="224" y="290" width="92" height="10" fill="#7fd6a0"/><text x="204" y="282" class="hd" font-size="12" fill="${R}" text-anchor="middle">??</text>`:''}<text x="180" y="240" class="hd" font-size="40" fill="${gap?R:'#555'}" text-anchor="middle">${gap?'NO SIGNAL':'REC ●'}</text></g>`,21.6,'fade',0.3);
 s+=(gap?A(darkBox(`HILANG <tspan fill="#ff8a9a">30 DETIK</tspan>`,60,350,240,26,'#fff',-3),22.6,'stamp',0.3):'')+(TG>23.3?A(`<text x="180" y="430" class="mono" font-size="10" fill="#bbb" text-anchor="middle">di perkiraan jam kejadian</text>`,23.3,'fade',0.3):'');
 return s+D([[T0,'squint']],232,500,.55)});
// 7 positif: pegawai kewalahan
S.push(()=>{const a=TG*5;return bg('paper')+label('// 03 · BARANG BUKTI')+caption(TG<25.84?'Gua coba':'Kewalahan pas',TG<25.84?'positif dulu.':'jam makan siang.','',0,TG<25.84?24.43:25.84)
 +A(`<g transform="rotate(-3 120 290)">${P(`<rect x="30" y="200" width="180" height="180" rx="10" fill="#fff"/>`)}<image href="ICON-ORANG.png" x="40" y="210" width="160" height="160"/></g>`,24.5,'pop',0.35)
 +A(`<g transform="translate(280,200)" filter="url(#sh)"><circle r="40" fill="#fff"/><circle r="35" fill="none" stroke="${INK}" stroke-width="3"/><line x1="0" y1="0" x2="${Math.sin(a)*26}" y2="${-Math.cos(a)*26}" stroke="${R}" stroke-width="4"/><line x1="0" y1="0" x2="0" y2="-18" stroke="${INK}" stroke-width="4"/><text x="0" y="58" class="mono" font-size="10" fill="${INK}" text-anchor="middle">12.00</text></g>`,25.84,'pop')
 +D([[T0,'shrug']],232,480,.6)});
// 8 funfact
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption('Fun fact','nih…','',0,28.1)
 +funfact('QRIS itu singkatan Quick Response Code Indonesian Standard.','Bank Indonesia',30,130,300,29.0)
 +A(`<text x="180" y="340" class="hd" font-size="50" fill="${R}" text-anchor="middle">Q · R · I · S</text>`,29.69,'stamp',0.3)
 +A(`<text x="30" y="410" class="kw" font-size="17" fill="#555">"sistemnya udah terstandar, tapi tetap bisa</text><text x="30" y="432" class="kw" font-size="17" fill="#555">diakali secara fisik kalau nggak diawasi"</text>`,31.6,'fade',0.4)
 +D([[T0,'glasses']],232,480,.6));
// 9 twist: layar pembeli
S.push(()=>{let s=bg('paper')+label('// 04 · TWIST')+caption(TG<36.13?'Yang muncul di':TG<37.4?'Tapi':'Nggak',TG<36.13?'layar pembeli…':TG<37.4?'Banana Food.':'dicek.','',0,TG<36.13?33.2:TG<37.4?36.13:37.4);
 s+=A(phone(100,140,160,280,`<text x="180" y="200" class="mono" font-size="9" fill="#777" text-anchor="middle">BAYAR KE:</text><text x="180" y="230" class="hd" font-size="20" fill="${TG>36.13?R:INK}" text-anchor="middle">${TG>36.13?'BANANA FOOD':'WARUNG …?'}</text>${TG>36.13?pisang(180,290,0.8,-8):''}<rect x="120" y="370" width="120" height="28" rx="14" fill="#2e8b57"/><text x="180" y="389" class="cap" font-size="11" fill="#fff" text-anchor="middle">Bayar</text>`),33.2,'up',0.35);
 s+=(TG>36.13?`<ellipse cx="180" cy="224" rx="74" ry="20" fill="none" stroke="${R}" stroke-width="3" ${draw(480,36.3,0.4)}/>`:'');
 s+=(TG>37.4?cap('NGGAK DICEK',180,470,37.4,-6,24):'');
 return s+D([[T0,'squint']],-10,500,.55)});
// 10 PAPIYYAR
S.push(()=>{const lt=TG-T0;const slash=cl(lt/0.15);const punch=lt<0.5?1+0.35*(1-outCubic(cl(lt/0.5))):1;
 const stut=(lt>0.15&&lt<0.45)?[[0,0],[8,-6],[-7,5],[5,4]][Math.floor(lt*30)%4]:[0,0];const shake=lt<0.6?Math.sin(lt*80)*4*(1-lt/0.6):0;
 let body=`<rect width="360" height="640" fill="${R}"/><path d="M-20 520 L380 120" stroke="#fff" stroke-width="16"/><path d="M-20 545 L380 145" stroke="${DARK}" stroke-width="6"/>`
 +A(torn(-10,-10,90,90,PAPER,1),T0+0.1,'left',0.2)+A(torn(280,-10,90,90,PAPER,2),T0+0.13,'right',0.2)+A(torn(-10,560,90,90,PAPER,3),T0+0.16,'left',0.2)+A(torn(280,560,90,90,PAPER,4),T0+0.19,'right',0.2)
 +A(`<g transform="rotate(-8 180 150)"><text x="180" y="165" class="hd" font-size="76" fill="#fff" text-anchor="middle" stroke="${DARK}" stroke-width="3" paint-order="stroke">PAPI<tspan fill="${DARK}" stroke="#fff">YY</tspan>AR!</text></g>`,T0+0.12,'stamp',0.22);
 body+=A(darkBox(`PISANGNYA: <tspan fill="#fff">NGGAK DIJUAL</tspan>`,24,230,312,24,'#ff8a9a',-3),39.37,'left',0.3);
 body+=A(darkBox(`DUITNYA: <tspan fill="#fff">DIKUPAS</tspan>`,24,300,312,24,'#ff8a9a',3),40.6,'right',0.3);
 body+=A(pisang(290,390,1.1,-15),40.6,'pop')+A(`<text x="290" y="460" class="kw" font-size="40" fill="#fff" text-anchor="middle">Cong.</text>`,41.7,'pop')+D([[T0,'glasses'],[41.7,'squint']],40,430,1.05);
 const wipe=slash<1?`<rect width="360" height="640" fill="#fff" opacity="${1-slash}"/>`:'';
 return `<g transform="translate(${stut[0]+shake} ${stut[1]}) translate(180 320) scale(${punch}) translate(-180 -320)">${body}</g>${wipe}`});
// 11 vonis notif suara
S.push(()=>{const ring=TG>44.4;let s=`<rect width="360" height="640" fill="${DARK}"/>`+label('// 05 · VONIS',1)+caption(TG<43.18?'Punya':TG<44.99?'Pakai QRIS yang ada':'Biar langsung',TG<43.18?'usaha?':TG<44.99?'notif suara,':'ketahuan.','',1,TG<43.18?42.34:TG<44.99?43.18:44.99);
 s+=A(phone(110,140,140,250,`<text x="180" y="210" class="mono" font-size="9" fill="#777" text-anchor="middle">NOTIFIKASI SUARA</text><text x="180" y="265" class="hd" font-size="18" fill="#2e8b57" text-anchor="middle">"Diterima</text><text x="180" y="290" class="hd" font-size="18" fill="#2e8b57" text-anchor="middle">Rp25.000"</text>`),42.4,'up',0.35);
 if(ring){for(let k=0;k<3;k++){const p=((TG-44.4)*1.6+k/3)%1;s+=`<path d="M${262+p*30} ${240-p*30} q${14+p*10} ${30+p*10} 0 ${60+p*40}" stroke="#ff8a9a" stroke-width="4" fill="none" opacity="${1-p}"/><path d="M${98-p*30} ${240-p*30} q${-14-p*10} ${30+p*10} 0 ${60+p*40}" stroke="#ff8a9a" stroke-width="4" fill="none" opacity="${1-p}"/>`}
  s+=A(`<text x="180" y="450" class="hd" font-size="58" fill="#fff" text-anchor="middle" transform="rotate(-6 180 430)">TING!</text>`,44.4,'stamp',0.25)}
 s+=(TG>45.2?A(`<text x="180" y="500" class="mono" font-size="10" fill="#bbb" text-anchor="middle">nggak bunyi = curiga, cek stiker QRIS lu</text>`,45.2,'fade',0.3):'');
 return s+D([[T0,'glasses']],250,500,.5)});
// 12 Koper Bukti + kode
S.push(()=>{let s=bg('paper')+label('// 05 · KOPER BUKTI')+caption(TG<49.36?'Panduan DANA Bisnis,':'Nemu nama',TG<49.36?'link di bio.':'QRIS aneh?','',0,TG<49.36?46.19:49.36);
 s+=fotoTKP('PRODUK.jpg',24,96,150,173,46.15,{rot:-3,kb:false});
 s+=A(`<g>${P(`<rect x="186" y="100" width="150" height="176" fill="${KRAFT}"/>`)}<text x="261" y="124" class="hd" font-size="15" fill="${INK}" text-anchor="middle">DANA BISNIS</text>${['notif suara','cetak QRIS sendiri','daftar gratis','0% potongan*'].map((t,i)=>`<text x="198" y="${152+i*24}" class="cap" font-size="12" fill="${INK}">✓ ${t}</text>`).join('')}<text x="198" y="266" class="mono" font-size="8" fill="#6b5a3a">*usaha kecil, sesuai S&amp;K DANA</text></g>`,46.6,'pop',0.3);
 s+=A(`<g transform="rotate(-2 180 330)">${P(`<rect x="40" y="300" width="280" height="40" rx="6" fill="${R}"/>`)}<text x="180" y="326" class="hd" font-size="18" fill="#fff" text-anchor="middle">KOPER BUKTI PAPIYYAR · LINK DI BIO</text></g>`,47.4,'stamp',0.3);
 s+=kupon(70,360,220,48.0);
 return s+D([[T0,'point']],232,480,.6)});
// 13 PENUTUP
S.push(()=>bg('paper')+(TG>50.5?Array.from({length:14},(_,i)=>{const t=TG-50.5;const x=(i*53)%340+10,y=-20+((t*(60+i*9))+i*37)%680;return torn(x,y,14,8,i%3?R:'#999',i)}).join(''):'')+label('// penutup')+caption('Komen.','Follow!','',0,50.58)
 +A(`<g transform="rotate(-6 180 230)">${P(`<circle cx="180" cy="230" r="54" fill="#fff"/>`)}<g transform="translate(180,230)"><image href="logo-papiyyar.jpg" x="-50" y="-50" width="100" height="100" clip-path="url(#lc2)"/></g>${tape(155,170,8)}</g>`,50.6,'stamp',0.3)
 +A(P(`<rect x="72" y="320" width="216" height="48" rx="24" fill="${R}"/>`)+`<text x="180" y="352" class="hd" font-size="22" fill="#fff" text-anchor="middle">IKUTI @PAPIYYAR</text>`,51.23,'pop')
 +A(`<g transform="rotate(6 180 410)">${P(`<rect x="95" y="390" width="170" height="36" fill="${INK}"/>`)}<text x="180" y="414" class="hd" font-size="17" fill="#fff" text-anchor="middle">KASUS #8 SEGERA</text></g>`,51.35,'stamp',0.2)
 +D([[T0,'point']],232,470,.78));
