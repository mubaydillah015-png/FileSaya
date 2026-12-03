B.length=0;B.push(0,4.2,9.1,12.3,17.8,22.8,28.2,31.2,36.0,40.9,45.75,49.05,52.3,54.67);
const NK=90;
const kupon=(x,y,w,ts)=>A(`<g>${P(`<rect x="${x}" y="${y}" width="${w}" height="56" rx="6" fill="${DARK}"/>`)}<rect x="${x+8}" y="${y+8}" width="${w-16}" height="40" rx="4" fill="none" stroke="${R}" stroke-width="2" stroke-dasharray="6 4"/><text x="${x+w/2}" y="${y+22}" class="mono" font-size="9" fill="#ccc" text-anchor="middle">KODE REFERRAL</text><text x="${x+w/2}" y="${y+42}" class="hd" font-size="22" fill="#fff" text-anchor="middle" letter-spacing="3">M3C5AJ</text></g>`,ts,'stamp',0.3);
const struk=(x,y,lines,ts,step=0.35)=>{let s=P(`<path d="M${x} ${y} h200 v${40+lines.length*26} ${Array.from({length:20},(_,i)=>`l-10 ${i%2?-6:6}`).join(' ')}Z" fill="#fff"/>`)+`<text x="${x+100}" y="${y+24}" class="mono" font-size="11" fill="${INK}" text-anchor="middle">STRUK BELANJA</text>`;
 lines.forEach(([a,b,c],i)=>{s+=A(`<g><text x="${x+14}" y="${y+52+i*26}" class="mono" font-size="12" fill="${c||INK}">${a}</text><text x="${x+186}" y="${y+52+i*26}" class="mono" font-size="12" fill="${c||INK}" text-anchor="end">${b}</text></g>`,ts[i],'left',0.25)});return s};
// 1 HOOK
S.push(()=>bg('cork')+label('// 01 · HOOK',1)+head('BELANJA',0.12,100,48,'#fff')+head('PAKAI QRIS...',0.5,150,42,'#fff')
 +A(struk(80,190,[['Pancake','Rp10.000'],['Admin QRIS','+Rp1.000',R],['TOTAL','Rp11.000']],[0.6,2.13,3.58]),0.5,'up',0.3)
 +(TG>3.6?cap('ADMIN = 10%!',180,470,3.6,-8,26):''));
// 2 TKP kreator
S.push(()=>bg('cork')+label('// 02 · TKP',1)+caption(TG<6.23?'Lu pasti pernah':'Pedagang UMKM',TG<6.23?'ngalamin.':'bongkar.','',1,TG<6.23?4.39:6.23)
 +fotoTKP('THUMB.jpg',30,100,180,320,4.4,{sumber:'@aldisff (TikTok)',rot:-2})
 +A(`<g transform="rotate(8 290 160)">${P(`<rect x="242" y="130" width="100" height="56" fill="${KRAFT}"/>`)}<text x="292" y="154" class="mono" font-size="11" fill="${INK}" text-anchor="middle">KASUS</text><text x="292" y="175" class="hd" font-size="20" fill="${R}" text-anchor="middle">#8</text></g>`,5.0,'stamp',0.3)
 +tag('@ALDISFF',230,230,7.89)+tag('PEDAGANG UMKM',220,258,6.4));
// 3 oknum nambahin admin
S.push(()=>bg('paper')+label('// 02 · TKP')+caption('Oknum nambahin','admin QRIS.','',0,9.23)
 +A(`<g transform="rotate(-3 180 260)">${P(`<rect x="60" y="150" width="240" height="220" rx="8" fill="#fff"/>`)}<rect x="60" y="150" width="240" height="40" rx="8" fill="${R}"/><text x="180" y="177" class="hd" font-size="20" fill="#fff" text-anchor="middle">BAYAR PAKAI QRIS</text>${qr(125,205,110,5)}</g>`,9.3,'up',0.35)
 +A(darkBox(`+ <tspan fill="#ff8a9a">ADMIN Rp1.000</tspan>`,60,390,240,26,'#fff',4),10.6,'stamp',0.3)
 +cap('KE PEMBELI',180,470,11.4,-6,22)+D([[T0,'squint']],232,500,.55));
// 4 1.000-1.500, mutasi
S.push(()=>bg('cork')+label('// 02 · TKP',1)+caption(TG<15.12?'Rp1.000–1.500':'Bukti dari',TG<15.12?'per transaksi.':'mutasi HP.','',1,TG<15.12?12.44:15.12)
 +(TG<15.12?A(`<text x="180" y="300" class="hd" font-size="56" fill="#fff" text-anchor="middle">Rp1.000</text><text x="180" y="360" class="hd" font-size="40" fill="#ff8a9a" text-anchor="middle">– Rp1.500</text>`,12.5,'stamp',0.3):fotoTKP(klip('KLIP-1',15,NK,15.1),70,100,190,338,15.1,{sumber:'@aldisff (TikTok)',rot:2,kb:false})));
// 5 bukti 1 mutasi transaksi kecil
S.push(()=>{let s=bg('paper')+label('// 03 · BARANG BUKTI')+caption(TG<21.62?'Barang bukti':'Potongannya',TG<21.62?'pertama.':'nol.','',0,TG<21.62?17.94:21.62)+badge(1,18.0);
 s+=A(P(`<rect x="30" y="140" width="300" height="250" fill="#fff"/>`)+`<text x="46" y="164" class="mono" font-size="11" fill="${INK}">MUTASI · 23 JUNI 2026</text><text x="314" y="164" class="mono" font-size="10" fill="#777" text-anchor="end">potongan</text>`,18.1,'fade',0.25);
 [['Rp5.000',19.3],['Rp10.000',19.6],['Rp12.000',19.9],['Rp18.000',20.2],['Rp20.000',20.5],['Rp30.000',20.8]].forEach(([v,t],i)=>{s+=A(`<g><text x="46" y="${196+i*30}" class="mono" font-size="13" fill="${INK}">${v}</text><text x="314" y="${196+i*30}" class="hd" font-size="15" fill="#2e8b57" text-anchor="end">Rp0</text></g>`,t,'left',0.25)});
 s+=(TG>21.62?`<ellipse cx="290" cy="276" rx="42" ry="98" fill="none" stroke="${R}" stroke-width="3" ${draw(520,21.62,0.5)}/>`+cap('NOL',180,430,21.9,-8,30):'');
 return s+D([[T0,'point']],232,500,.55)});
// 6 bukti 2 transaksi besar
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption('Kedua,','jualan besar.','',0,22.92)+badge(2,23.0)
 +hitung(['penjualan: Rp919.399','potongan:  -Rp2.759'],'MASUK Rp916.640',28,150,300,23.6,1.2)
 +A(`<text x="180" y="400" class="hd" font-size="40" fill="${INK}" text-anchor="middle">CUMA 0,3%</text>`,26.2,'stamp',0.3)
 +D([[T0,'squint']],232,500,.55));
// 7 positif: biaya alat?
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption(TG<30.07?'Gua coba':'Buat nutup',TG<30.07?'positif dulu.':'biaya alat?','',0,TG<30.07?28.39:30.07)
 +A(`<g filter="url(#sh)"><image href="ICON-EDC.png" x="55" y="170" width="150" height="200"/></g>`,28.4,'pop',0.35)
 +tag('MESIN EDC: ADA SEWA',40,400,29.0)+tag('QRIS CETAK: TANPA ALAT',40,430,30.2)
 +D([[T0,'shrug']],232,480,.6));
// 8 funfact
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption('Fun fact','nih…','',0,31.31)
 +funfact('QRIS usaha mikro, transaksi sampai Rp500 ribu, potongannya 0% (berlaku sejak 1 Desember 2024).','Bank Indonesia',30,130,300,32.86)
 +A(`<text x="180" y="370" class="hd" font-size="72" fill="#2e8b57" text-anchor="middle">0%</text><text x="180" y="400" class="mono" font-size="11" fill="${INK}" text-anchor="middle">USAHA MIKRO · s.d. Rp500 RIBU</text>`,34.4,'stamp',0.3)
 +D([[T0,'glasses']],232,480,.6));
// 9 twist hitungan + saksi
S.push(()=>bg('paper')+label('// 04 · TWIST')+caption(TG<39.32?'Seribu × seratus':'Sebulan udah',TG<39.32?'pembeli sehari.':'tiga juta.','',0,TG<39.32?37.22:39.32)
 +hitung(['Rp1.000 × 100 pembeli','× 30 hari'],'Rp3.000.000',28,130,300,37.3,0.9)
 +saksi('@bima***','ky misal diminta tambahin seribu per konsumen dikali misal sehari ada 100 konsumen... sebulan dapet tuh 3jt','7.695',24,330,300,38.0,'3jt'));
// 10 PAPIYYAR
S.push(()=>{const lt=TG-T0;const slash=cl(lt/0.15);const punch=lt<0.5?1+0.35*(1-outCubic(cl(lt/0.5))):1;
 const stut=(lt>0.15&&lt<0.45)?[[0,0],[8,-6],[-7,5],[5,4]][Math.floor(lt*30)%4]:[0,0];const shake=lt<0.6?Math.sin(lt*80)*4*(1-lt/0.6):0;
 let body=`<rect width="360" height="640" fill="${R}"/><path d="M-20 520 L380 120" stroke="#fff" stroke-width="16"/><path d="M-20 545 L380 145" stroke="${DARK}" stroke-width="6"/>`
 +A(torn(-10,-10,90,90,PAPER,1),T0+0.1,'left',0.2)+A(torn(280,-10,90,90,PAPER,2),T0+0.13,'right',0.2)+A(torn(-10,560,90,90,PAPER,3),T0+0.16,'left',0.2)+A(torn(280,560,90,90,PAPER,4),T0+0.19,'right',0.2)
 +A(`<g transform="rotate(-8 180 150)"><text x="180" y="165" class="hd" font-size="76" fill="#fff" text-anchor="middle" stroke="${DARK}" stroke-width="3" paint-order="stroke">PAPI<tspan fill="${DARK}" stroke="#fff">YY</tspan>AR!</text></g>`,T0+0.12,'stamp',0.22);
 body+=A(darkBox(`YANG DIPOTONG: <tspan fill="#fff">BUKAN QRIS</tspan>`,20,230,320,24,'#ff8a9a',-3),42.5,'left',0.3);
 body+=A(darkBox(`TAPI: <tspan fill="#fff">DOMPET PEMBELI</tspan>`,20,300,320,24,'#ff8a9a',3),44.12,'right',0.3);
 body+=A(`<text x="290" y="420" class="kw" font-size="40" fill="#fff" text-anchor="middle">Cong.</text>`,45.3,'pop')+D([[T0,'glasses'],[45.3,'squint']],40,430,1.05);
 const wipe=slash<1?`<rect width="360" height="640" fill="#fff" opacity="${1-slash}"/>`:'';
 return `<g transform="translate(${stut[0]+shake} ${stut[1]}) translate(180 320) scale(${punch}) translate(-180 -320)">${body}</g>${wipe}`});
// 11 vonis
S.push(()=>`<rect width="360" height="640" fill="${DARK}"/>`+label('// 05 · VONIS',1)+caption('Pakai QRIS','resmi.','',1,45.85)
 +A(`<text x="180" y="190" class="hd" font-size="38" fill="#fff" text-anchor="middle">TANPA ALAT SEWA.</text>`,46.4,'stamp',0.3)
 +A(`<text x="180" y="250" class="hd" font-size="28" fill="#ff8a9a" text-anchor="middle">JANGAN BEBANIN PEMBELI.</text>`,47.76,'stamp',0.3)
 +A(`<g>${P(`<rect x="40" y="290" width="280" height="90" rx="6" fill="#2a2d33"/>`)}<text x="56" y="316" class="mono" font-size="10" fill="#ff8a9a">ATURAN BI · PBI 23/6/2021</text><text x="56" y="340" class="cap" font-size="12" fill="#fff">Merchant dilarang menambah biaya</text><text x="56" y="358" class="cap" font-size="12" fill="#fff">QRIS (surcharge) ke pembeli.</text></g>`,48.2,'fade',0.3)
 +D([[T0,'glasses']],250,500,.5));
// 12 Koper Bukti
S.push(()=>{let s=bg('paper')+label('// 05 · KOPER BUKTI')+caption('Panduan DANA Bisnis,','link di bio.','',0,49.16);
 s+=fotoTKP('PRODUK.jpg',24,96,150,173,49.1,{rot:-3,kb:false});
 s+=A(`<g>${P(`<rect x="186" y="100" width="150" height="176" fill="${KRAFT}"/>`)}<text x="261" y="124" class="hd" font-size="15" fill="${INK}" text-anchor="middle">DANA BISNIS</text>${['tanpa alat sewa','0% potongan*','notif suara','daftar gratis'].map((t,i)=>`<text x="198" y="${152+i*24}" class="cap" font-size="12" fill="${INK}">✓ ${t}</text>`).join('')}<text x="198" y="260" class="mono" font-size="7" fill="#6b5a3a">*usaha mikro s.d. Rp500rb,</text><text x="198" y="270" class="mono" font-size="7" fill="#6b5a3a">sesuai aturan BI &amp; S&amp;K DANA</text></g>`,49.5,'pop',0.3);
 s+=A(`<g transform="rotate(-2 180 330)">${P(`<rect x="40" y="300" width="280" height="40" rx="6" fill="${R}"/>`)}<text x="180" y="326" class="hd" font-size="18" fill="#fff" text-anchor="middle">KOPER BUKTI PAPIYYAR · LINK DI BIO</text></g>`,50.2,'stamp',0.3);
 s+=kupon(70,360,220,50.8);
 return s+D([[T0,'point']],232,480,.6)});
// 13 PENUTUP
S.push(()=>bg('paper')+(TG>52.3?Array.from({length:14},(_,i)=>{const t=TG-52.3;const x=(i*53)%340+10,y=-20+((t*(60+i*9))+i*37)%680;return torn(x,y,14,8,i%3?R:'#999',i)}).join(''):'')+label('// penutup')+caption(TG<54.04?'Pernah kena':'Follow!',TG<54.04?'admin? Komen.':'','',0,TG<54.04?52.44:54.04)
 +A(P(`<rect x="20" y="110" width="280" height="80" rx="10" fill="#fff"/>`)+`<text x="34" y="136" class="cap" font-size="13" fill="${INK}">Pernah kena admin QRIS?</text><rect x="34" y="148" width="252" height="30" rx="15" fill="#f1f1f1"/><text x="48" y="168" class="cap" font-size="13" fill="#777">${'pernah, seribu...'.slice(0,Math.max(0,Math.min(17,Math.floor((TG-52.6)*12))))}${(TG*2|0)%2?'|':''}</text>`,52.5,'pop')
 +A(`<g transform="rotate(-6 180 280)">${P(`<circle cx="180" cy="280" r="54" fill="#fff"/>`)}<g transform="translate(180,280)"><image href="logo-papiyyar.jpg" x="-50" y="-50" width="100" height="100" clip-path="url(#lc2)"/></g>${tape(155,220,8)}</g>`,52.8,'stamp',0.3)
 +A(P(`<rect x="72" y="360" width="216" height="48" rx="24" fill="${R}"/>`)+`<text x="180" y="392" class="hd" font-size="22" fill="#fff" text-anchor="middle">IKUTI @PAPIYYAR</text>`,54.04,'pop')
 +A(`<g transform="rotate(6 180 450)">${P(`<rect x="95" y="430" width="170" height="36" fill="${INK}"/>`)}<text x="180" y="454" class="hd" font-size="17" fill="#fff" text-anchor="middle">KASUS #9 SEGERA</text></g>`,54.15,'stamp',0.2)
 +D([[T0,'point']],232,480,.7));
