B.length=0;B.push(0,4.3,11.4,15.2,21.8,26.8,30.2,34.9,38.2,43.3,50.5,53.95,56.174286);
const N2=85,N3=105;
const kupon=(x,y,w,ts,big)=>A(`<g>${P(`<rect x="${x}" y="${y}" width="${w}" height="${big?80:56}" rx="6" fill="${DARK}"/>`)}<rect x="${x+8}" y="${y+8}" width="${w-16}" height="${big?64:40}" rx="4" fill="none" stroke="${R}" stroke-width="2" stroke-dasharray="6 4"/><text x="${x+w/2}" y="${y+(big?26:22)}" class="mono" font-size="9" fill="#ccc" text-anchor="middle">KODE REFERRAL</text><text x="${x+w/2}" y="${y+(big?62:42)}" class="hd" font-size="${big?36:22}" fill="#fff" text-anchor="middle" letter-spacing="4">M3C5AJ</text></g>`,ts,'stamp',0.3);
// 1 HOOK
S.push(()=>bg('cork')+label('// 01 · HOOK',1)
 +A(`<g transform="rotate(-3 180 200)">${P(`<rect x="30" y="120" width="300" height="130" rx="10" fill="#fff"/>`)}<circle cx="58" cy="152" r="14" fill="${KRAFT}"/><text x="80" y="148" class="mono" font-size="10" fill="#777">Reply to comment</text><text x="50" y="195" class="hd" font-size="26" fill="${INK}">"NANTI UANG MASUK,</text><text x="50" y="228" class="hd" font-size="26" fill="${R}">ADA SUARANYA NGGAK?"</text></g>`,0.15,'pop',0.35)
 +A(`<text x="180" y="300" class="mono" font-size="11" fill="#e8dcc8" text-anchor="middle">komentar netizen · via @umkm_go_digital</text>`,1.0,'fade',0.3)
 +(TG>2.82?A(darkBox(`KITA <tspan fill="${R}">BUKTIIN.</tspan>`,60,360,240,40,'#fff',-4),2.82,'stamp',0.3):'')
 +D([[T0,'mag']],232,480,.65));
// 2 TKP sumber
S.push(()=>bg('cork')+label('// 02 · TKP',1)+caption(TG<7.07?'Paling sering':'Barang bukti dari',TG<7.07?'ditanya.':'pedagang asli.','',1,TG<7.07?4.43:7.07)
 +A(`<g transform="rotate(8 290 150)">${P(`<rect x="242" y="110" width="100" height="56" fill="${KRAFT}"/>`)}<text x="292" y="134" class="mono" font-size="11" fill="${INK}" text-anchor="middle">KASUS</text><text x="292" y="155" class="hd" font-size="20" fill="${R}" text-anchor="middle">#10</text></g>`,4.7,'stamp',0.3)
 +A(`<g transform="rotate(6 299.0 227.0)" filter="url(#sh)"><rect x="256" y="184" width="86" height="86" rx="8" fill="#fff"/><image href="ICON-QR.png" x="262" y="190" width="74" height="74"/></g>`,6.4,'pop',0.3)+tag('SUMBER 1 · AGUNG DARMAWAN',30,200,7.5)+tag('SUMBER 2 · @LALACOUNTER',30,232,8.3)+tag('SUMBER 3 · @UMKM_GO_DIGITAL',30,264,9.1)
 +A(darkBox(`PEDAGANG YANG <tspan fill="#7fd6a0">UDAH PAKAI</tspan>`,30,320,300,22,'#fff',-2),9.8,'stamp',0.3)
 +D([[T0,'point']],232,480,.65));
// 3 QRIS dicetak -> uang masuk
S.push(()=>bg('paper')+label('// 02 · TKP')+caption(TG<12.91?'Mulai dari QRIS':'Sampai uang',TG<12.91?'dicetak,':'beneran masuk.','',0,TG<12.91?11.49:12.91)
 +fotoTKP('V1-QRIS.jpg',20,100,150,217,11.5,{sumber:'Agung Darmawan (TikTok)',rot:-3,kb:false})+A(`<g transform="rotate(-5 85.0 415.0)" filter="url(#sh)"><rect x="34" y="364" width="102" height="102" rx="8" fill="#fff"/><image href="ICON-QR.png" x="40" y="370" width="90" height="90"/></g>`,11.7,'pop',0.3)
 +(TG>12.91?fotoTKP(klip('KLIP-3',15,N3,12.9),190,140,150,267,12.9,{sumber:'@umkm_go_digital',rot:3,kb:false}):'')
 +(TG>12.91?thread('175,220 195,260',13.1):''));
// 4 bukti 1: 5 menit, maks sehari, cetak/bagikan
S.push(()=>{let s=bg('paper')+label('// 03 · BARANG BUKTI')+caption(TG<16.53?'Barang bukti':TG<18.13?'Daftarnya cuma':TG<20.04?'QRIS disiapin':'Tinggal cetak',TG<16.53?'pertama.':TG<18.13?'5 menit,':TG<20.04?'maks sehari.':'atau bagikan.','',0,TG<16.53?15.29:TG<18.13?16.53:TG<20.04?18.13:20.04)+badge(1,15.4);
 s+=A(darkBox(`DAFTAR: <tspan fill="#7fd6a0">±5 MENIT</tspan>`,24,110,200,22,'#fff',-3),16.53,'stamp',0.3);
 s+=fotoTKP('V1-SIAP.jpg',24,160,170,170,18.1,{sumber:'Agung Darmawan (TikTok)',rot:-2,kb:false});
 s+=(TG>18.8?cap('MAKS 1x24 JAM',110,370,18.8,-6,18):'');
 s+=(TG>20.04?fotoTKP('V1-QRIS.jpg',205,150,130,188,20.0,{rot:4,kb:false})+tag('ATUR HARGA · BAGIKAN',200,370,20.6):'');
 return s+D([[T0,'point']],232,500,.5)});
// 5 bukti 2: uang masuk + notif (klip @lalacounter)
S.push(()=>{let s=bg('cork')+label('// 03 · BARANG BUKTI',1)+caption(TG<22.52?'Kedua,':TG<24.4?'Pembeli bayar':'Langsung',TG<22.52?'uang masuk.':TG<24.4?'Rp205.000.':'diterima.','',1,TG<22.52?21.88:TG<24.4?22.52:24.4)+badge(2,21.95);
 s+=fotoTKP(klip('KLIP-2',15,N2,21.8),40,100,190,338,21.8,{sumber:'@lalacounter (TikTok)',rot:-2,kb:false});
 if(TG>24.4){for(let k=0;k<3;k++){const p=((TG-24.4)*1.6+k/3)%1;s+=`<path d="M${262+p*30} ${250-p*30} q${14+p*10} ${30+p*10} 0 ${60+p*40}" stroke="#ff8a9a" stroke-width="4" fill="none" opacity="${1-p}"/>`}
  s+=A(`<text x="290" y="230" class="hd" font-size="38" fill="#fff" text-anchor="middle" transform="rotate(8 290 220)">TING!</text>`,24.45,'stamp',0.25)+A(darkBox(`<tspan fill="#7fd6a0">NOTIF MUNCUL ✓</tspan>`,150,470,190,22,'#fff',3),25.49,'stamp',0.3)}
 return s});
// 6 positif: ribet? nggak
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption(TG<28.5?'Gua coba':'Ribet?',TG<29.04?(TG<28.5?'positif dulu.':''):'Nggak.','',0,TG<28.5?26.9:28.5)
 +A(`<text x="180" y="290" class="hd" font-size="70" fill="${INK}" text-anchor="middle">RIBET?</text>`,28.5,'stamp',0.25)
 +(TG>28.85?`<path d="M60 270 L300 240" stroke="${R}" stroke-width="8" stroke-linecap="round" ${draw(250,28.85,0.2)}/>`+A(`<text x="180" y="370" class="hd" font-size="64" fill="#2e8b57" text-anchor="middle">NGGAK.</text>`,29.04,'stamp',0.25):'')
 +D([[T0,'shrug'],[29.04,'point']],232,480,.6));
// 7 funfact
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption('Fun fact','nih…','',0,30.36)
 +funfact('DANA Bisnis udah dipakai lebih dari 1 juta pelaku usaha.','DANA via RM.ID (2025)',30,130,300,31.23)
 +A(`<text x="180" y="360" class="hd" font-size="64" fill="${R}" text-anchor="middle">1 JUTA+</text><text x="180" y="390" class="mono" font-size="11" fill="${INK}" text-anchor="middle">PELAKU USAHA</text>`,33.0,'stamp',0.3)
 +D([[T0,'glasses']],232,480,.6));
// 8 twist: bukan HP-nya, tapi pemiliknya
S.push(()=>bg('paper')+label('// 04 · TWIST')+caption(TG<37.49?'Yang ragu bukan':'Tapi',TG<37.49?'HP-nya.':'pemiliknya.','',0,TG<37.49?35.01:37.49)
 +fotoTKP(klip('KLIP-3',15,N3,35.0),24,110,170,302,35.0,{sumber:'@umkm_go_digital',rot:-2,kb:false})
 +A(`<g>${check(260,200)}<text x="260" y="240" class="hd" font-size="22" fill="#2e8b57" text-anchor="middle">HP SIAP</text></g>`,35.6,'pop')
 +(TG>37.49?A(`<g><rect x="218" y="290" width="120" height="120" rx="10" fill="#fff" filter="url(#sh)"/><image href="ICON-RAGU.png" x="226" y="298" width="104" height="104"/><text x="278" y="440" class="hd" font-size="22" fill="${R}" text-anchor="middle">RAGU?</text></g>`,37.49,'pop'):''));
// 9 PAPIYYAR
S.push(()=>{const lt=TG-T0;const slash=cl(lt/0.15);const punch=lt<0.5?1+0.35*(1-outCubic(cl(lt/0.5))):1;
 const stut=(lt>0.15&&lt<0.45)?[[0,0],[8,-6],[-7,5],[5,4]][Math.floor(lt*30)%4]:[0,0];const shake=lt<0.6?Math.sin(lt*80)*4*(1-lt/0.6):0;
 let body=`<rect width="360" height="640" fill="${R}"/><path d="M-20 520 L380 120" stroke="#fff" stroke-width="16"/><path d="M-20 545 L380 145" stroke="${DARK}" stroke-width="6"/>`
 +A(torn(-10,-10,90,90,PAPER,1),T0+0.1,'left',0.2)+A(torn(280,-10,90,90,PAPER,2),T0+0.13,'right',0.2)+A(torn(-10,560,90,90,PAPER,3),T0+0.16,'left',0.2)+A(torn(280,560,90,90,PAPER,4),T0+0.19,'right',0.2)
 +A(`<g transform="rotate(-8 180 150)"><text x="180" y="165" class="hd" font-size="76" fill="#fff" text-anchor="middle" stroke="${DARK}" stroke-width="3" paint-order="stroke">PAPI<tspan fill="${DARK}" stroke="#fff">YY</tspan>AR!</text></g>`,T0+0.12,'stamp',0.22);
 body+=A(darkBox(`HP-NYA: <tspan fill="#fff">UDAH BISA NGOMONG</tspan>`,16,230,328,22,'#ff8a9a',-3),39.95,'left',0.3);
 body+=A(darkBox(`LU: <tspan fill="#fff">BELUM DAFTAR</tspan>`,16,300,328,22,'#ff8a9a',3),41.4,'right',0.3);
 body+=A(`<text x="290" y="420" class="kw" font-size="40" fill="#fff" text-anchor="middle">Cong.</text>`,42.8,'pop')+D([[T0,'glasses'],[42.8,'squint']],40,430,1.05);
 const wipe=slash<1?`<rect width="360" height="640" fill="#fff" opacity="${1-slash}"/>`:'';
 return `<g transform="translate(${stut[0]+shake} ${stut[1]}) translate(180 320) scale(${punch}) translate(-180 -320)">${body}</g>${wipe}`});
// 10 CTA: kode harus sama persis
S.push(()=>`<rect width="360" height="640" fill="${DARK}"/>`+label('// 05 · AJAKAN',1)+caption(TG<44.79?'Yuk daftar':'Jangan lupa',TG<44.79?'DANA Bisnis.':'kode referral.','',1,TG<44.79?43.36:44.79)
 +A(`<text x="180" y="150" class="hd" font-size="40" fill="#fff" text-anchor="middle">YUK DAFTAR</text><text x="180" y="195" class="hd" font-size="40" fill="#7fd6a0" text-anchor="middle">DANA BISNIS</text>`,43.4,'stamp',0.3)
 +kupon(50,250,260,46.7,true)
 +(TG>49.37?cap('HARUS SAMA PERSIS',180,380,49.37,-5,22,'#ff8a9a'):'')
 +D([[T0,'point']],250,500,.5));
// 11 Koper Bukti: tinggal salin
S.push(()=>{let s=bg('paper')+label('// 05 · KOPER BUKTI')+caption(TG<51.41?'Biar':'Tinggal salin di',TG<51.41?'gampang,':'Koper Bukti.','',0,TG<51.41?50.6:51.41);
 s+=fotoTKP('KOPER.jpg',20,96,180,183,50.6,{sumber:'Koper Bukti Papiyyar',rot:-2,kb:false});
 s+=A(`<g>${P(`<rect x="208" y="100" width="134" height="190" fill="${KRAFT}"/>`)}<text x="275" y="120" class="hd" font-size="12" fill="${INK}" text-anchor="middle">KEUNTUNGAN DANA BISNIS</text><text x="275" y="134" class="mono" font-size="7" fill="#6b5a3a" text-anchor="middle">sesuai ketentuan DANA</text>${['potongan 0%*','notif suara','daftar gratis','terima semua','e-wallet & bank','cetak QRIS'].map((t,i)=>`<text x="216" y="${156+i*20}" class="cap" font-size="11" fill="${INK}">✓ ${t}</text>`).join('')}<text x="216" y="282" class="mono" font-size="6.5" fill="#6b5a3a">*usaha mikro, aturan BI</text></g>`,51.0,'pop',0.3);
 s+=A(`<g transform="rotate(-2 180 330)">${P(`<rect x="30" y="310" width="300" height="40" rx="6" fill="${R}"/>`)}<text x="180" y="336" class="hd" font-size="18" fill="#fff" text-anchor="middle">SALIN KODE · LINK DI BIO</text></g>`,53.22,'stamp',0.3);
 s+=kupon(70,365,220,51.8,false);
 s+=A(`<text x="180" y="445" class="mono" font-size="8" fill="#6b5a3a" text-anchor="middle">Kode ini memberi Papiyyar komisi, tanpa biaya tambahan untukmu.</text>`,52.2,'fade',0.3);
 return s+D([[T0,'point']],250,500,.5)});
// 12 PENUTUP
S.push(()=>bg('paper')+(TG>53.95?Array.from({length:14},(_,i)=>{const t=TG-53.95;const x=(i*53)%340+10,y=-20+((t*(60+i*9))+i*37)%680;return torn(x,y,14,8,i%3?R:'#999',i)}).join(''):'')+label('// penutup')+caption('Follow!','','',0,54.04)
 +A(`<g transform="rotate(-6 180 230)">${P(`<circle cx="180" cy="230" r="54" fill="#fff"/>`)}<g transform="translate(180,230)"><image href="logo-papiyyar.jpg" x="-50" y="-50" width="100" height="100" clip-path="url(#lc2)"/></g>${tape(155,170,8)}</g>`,53.95,'stamp',0.2)
 +A(P(`<rect x="72" y="320" width="216" height="48" rx="24" fill="${R}"/>`)+`<text x="180" y="352" class="hd" font-size="22" fill="#fff" text-anchor="middle">IKUTI @PAPIYYAR</text>`,54.04,'pop',0.25)
 +A(`<g transform="rotate(6 180 410)">${P(`<rect x="95" y="390" width="170" height="36" fill="${INK}"/>`)}<text x="180" y="414" class="hd" font-size="16" fill="#fff" text-anchor="middle">KASUS #11 SEGERA</text></g>`,54.2,'stamp',0.2)
 +D([[T0,'point']],232,470,.78));
