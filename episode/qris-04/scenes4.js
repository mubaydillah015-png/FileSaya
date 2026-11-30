B.length=0;B.push(0,3.55,4.6,8.45,11.8,15.4,17.35,23.1,26.7,30.4,34.35,38.3,43.3,46.45,53.24);
const NK=76;
const kotakAmal=(x,y,s,fake=0)=>`<g transform="translate(${x},${y}) scale(${s})">${P(`<rect x="0" y="40" width="160" height="150" rx="6" fill="#2e6b4f"/><rect x="0" y="30" width="160" height="22" rx="4" fill="#245640"/>`)}<rect x="50" y="34" width="60" height="8" rx="3" fill="#111"/><text x="80" y="74" class="hd" font-size="16" fill="#fff" text-anchor="middle">KOTAK AMAL</text><rect x="35" y="86" width="90" height="90" fill="#fff"/>${qr(40,91,80,6)}${fake>0?`<g transform="translate(${(1-fake)*140} ${-(1-fake)*100}) rotate(${(1-fake)*-25} 80 131)"><rect x="33" y="84" width="94" height="94" fill="#fff" stroke="${R}" stroke-width="2" stroke-dasharray="4 3"/>${qr(40,91,80,13)}</g>`:''}</g>`;
const rek=(x,y,ts,i)=>A(`<g transform="translate(${x},${y})" filter="url(#sh)"><rect x="-44" y="-26" width="88" height="52" rx="6" fill="#fff"/><rect x="-44" y="-26" width="88" height="14" rx="6" fill="${INK}"/><text x="0" y="-15" class="mono" font-size="8" fill="#fff" text-anchor="middle">REKENING ${i}</text><text x="0" y="12" class="hd" font-size="16" fill="${R}" text-anchor="middle">••• ${i}${i}${i}</text></g>`,ts,'pop');
// 1 HOOK
S.push(()=>bg('cork')+label('// 01 · HOOK',1)
 +head('NIATNYA',0.15,100,50,'#fff')+head('SEDEKAH...',0.5,152,50,'#fff')
 +fotoTKP('FOTO-2.jpg',30,180,152,270,0.25,{sumber:'Metro TV',rot:-3})
 +A(kotakAmal(205,250,0.8),0.6,'right',0.3)
 +A(darkBox(`KE <tspan fill="${R}">PENIPU?</tspan>`,90,492,240,38,'#fff',-4),2.4,'stamp',0.3));
// 2 kok bisa
S.push(()=>{const sh=TG>3.68?Math.sin(TG*60)*4*Math.max(0,1-(TG-3.68)/0.5):0;return `<rect width="360" height="640" fill="${DARK}"/>`+label('// 01 · HOOK',1)
 +`<g transform="translate(${sh},0)">`+A(`<text x="180" y="330" class="hd" font-size="78" fill="#ff8a9a" text-anchor="middle">KOK BISA?</text>`,3.68,'stamp',0.3)+'</g>'+qm(60,200,50,.6)+qm(290,450,40,.5,1)});
// 3 inget kasus ini, april 2023
S.push(()=>bg('cork')+label('// 02 · TKP',1)+caption(TG<7.04?'Lu inget':'April',TG<7.04?'kasus ini?':'2023.','',1,TG<7.04?4.7:7.04)
 +fotoTKP('FOTO-2.jpg',40,96,180,320,4.7,{sumber:'CCTV via Metro TV',rot:-2})
 +A(`<g transform="rotate(6 295 150)">${P(`<rect x="250" y="100" width="90" height="96" fill="#fff"/>`)}<rect x="250" y="100" width="90" height="24" fill="${R}"/><text x="295" y="117" class="mono" font-size="11" fill="#fff" text-anchor="middle">APRIL</text><text x="295" y="178" class="hd" font-size="34" fill="${INK}" text-anchor="middle">2023</text></g>`,7.04,'down',0.35)
 +A(`<g transform="rotate(8 290 260)">${P(`<rect x="242" y="232" width="100" height="56" fill="${KRAFT}"/>`)}<text x="292" y="256" class="mono" font-size="11" fill="${INK}" text-anchor="middle">KASUS</text><text x="292" y="277" class="hd" font-size="17" fill="${R}" text-anchor="middle">QRIS #4</text></g>`,5.6,'stamp',0.3)
 +D([[T0,'mag']],232,470,.78));
// 4 stiker di kotak amal Blok M
S.push(()=>{const f=cl((TG-9.3)/0.7);return bg('paper')+label('// 02 · TKP')+caption('Stiker QRIS palsu di','kotak amal.','',0,8.56)
 +A(kotakAmal(40,120,1.4,TG>9.1?outCubic(f):0),8.6,'up',0.4)
 +tag('MASJID · BLOK M',40,430,10.6)+(TG>10.0?cap('PALSU',250,250,10.0,-10,26):'')
 +D([[T0,'squint']],232,480,.7)});
// 5 tersangka MIML 38 titik
S.push(()=>{let s=bg('cork')+label('// 02 · TKP',1)+caption(TG<12.77?'Tersangkanya,':'Nempel di','MIML.'.replace('MIML.',TG<12.77?'MIML.':'38 titik.'),'',1,TG<12.77?11.88:12.77);
 s+=A(P(`<rect x="24" y="110" width="312" height="300" fill="${KRAFT}"/>`)+`<text x="40" y="134" class="mono" font-size="11" fill="#6b5a3a">// PETA TITIK (ILUSTRASI)</text>`,11.9,'fade',0.3);
 const n=Math.max(0,Math.min(38,Math.floor((TG-13.3)*30)));for(let i=0;i<n;i++){const x=50+((i*67)%270),y=150+((i*41)%240);s+=pin(x,y)}
 s+=(TG>13.3?`<text x="180" y="300" class="hd" font-size="90" fill="${INK}" text-anchor="middle" opacity=".9">${n}</text>`:'')+tag('TITIK',152,320,14.5);
 return s+D([[T0,'point']],232,480,.7)});
// 6 Polda Metro Jaya nangkep + saksi
S.push(()=>bg('cork')+label('// 02 · TKP',1)+caption('Polda Metro Jaya','nangkep.','',1,15.49)
 +fotoTKP(klip('KLIP-1',15,NK,15.45),24,96,170,302,15.45,{sumber:'Metro TV',rot:-2,kb:false})
 +fotoTKP('FOTO-1.jpg',205,110,125,153,15.9,{rot:4,kb:false})+tag('KOMBES AULIANSYAH',198,285,16.2)
 +saksi('@aira***','the power of fyp langsung ditindak','113',60,440,270,16.5,'langsung'));
// 7 bukti 1: duit
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption(TG<19.42?'Barang bukti':'Kata polisi,',TG<19.42?'pertama.':'terkumpul…','',0,TG<19.42?17.45:19.42)+badge(1,17.6)
 +hitung(['dana yang terkumpul','dari 38 titik:'],'Rp13.060.000',28,160,300,20.3,0.7)
 +D([[T0,'point']],232,470,.78));
// 8 bukti 2: 3 rekening
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption(TG<25.69?'Kedua,':'Bukan','tiga rekening.'.replace('tiga rekening.',TG<25.69?'tiga rekening.':'satu.'),'',0,TG<25.69?23.23:25.69)+badge(2,23.3)
 +rek(90,190,24.0,1)+rek(200,250,24.4,2)+rek(110,320,24.8,3)
 +thread('90,190 200,250 110,320',25.0)+(TG>25.69?cap('BUKAN SATU',200,400,25.69,-8,22):'')
 +D([[T0,'squint']],232,480,.7));
// 9 positif: salah tempel?
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption('Gua coba','positif dulu.','',0,26.84)
 +fotoTKP('FOTO-3.jpg',30,110,170,302,26.8,{sumber:'CCTV via Metro TV',rot:-3})
 +A(darkBox(`SALAH <tspan fill="#ff8a9a">TEMPEL?</tspan>`,150,440,190,26,'#fff',4),27.89,'stamp',0.3)
 +cap('38 KALI?',275,200,28.6,10,20)+D([[T0,'shrug']],232,480,.65));
// 10 funfact
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption('Funfact','nih.','',0,30.51)
 +funfact('Katanya infak masjid lewat QRIS bisa naik sampai 10 kali lipat.','Dewan Masjid Indonesia (via Republika)',30,140,300,31.3)
 +A(`<text x="180" y="400" class="hd" font-size="72" fill="${R}" text-anchor="middle">×10</text>`,33.06,'stamp',0.3)
 +D([[T0,'glasses']],232,480,.7));
// 11 twist
S.push(()=>{const st=TG<35.45?0:TG<36.66?1:2;let s=bg('paper')+label('// 04 · TWIST')+caption(['Jamaahnya','Tapi kotak amalnya','Yang penuh:'][st],['ikhlas.','kosong.','rekening tersangka.'][st],'',0,[34.46,35.45,36.66][st]);
 s+=A(kotakAmal(20,130,0.95),34.4,'left',0.3);
 if(st>=1)s+=A(`<text x="96" y="330" class="hd" font-size="34" fill="${R}" text-anchor="middle" transform="rotate(-8 96 330)">KOSONG</text>`,35.45,'stamp',0.25);
 if(st>=2){s+=rek(260,170,36.7,1)+rek(260,240,36.9,2)+rek(260,310,37.1,3);for(let k=0;k<3;k++){const p=((TG-36.7)*1.2+k/3)%1;s+=`<circle cx="${120+p*120}" cy="${230-Math.sin(p*Math.PI)*50}" r="8" fill="#e0b84a" stroke="#fff" stroke-width="2"/>`}s+=cap('PENUH',260,380,37.5,-8,22)}
 return s+D([[T0,'squint']],232,480,.65)});
// 12 PAPIYYAR
S.push(()=>{const lt=TG-T0;const slash=cl(lt/0.15);const punch=lt<0.5?1+0.35*(1-outCubic(cl(lt/0.5))):1;
 const stut=(lt>0.15&&lt<0.45)?[[0,0],[8,-6],[-7,5],[5,4]][Math.floor(lt*30)%4]:[0,0];const shake=lt<0.6?Math.sin(lt*80)*4*(1-lt/0.6):0;
 let body=`<rect width="360" height="640" fill="${R}"/><path d="M-20 520 L380 120" stroke="#fff" stroke-width="16"/><path d="M-20 545 L380 145" stroke="${DARK}" stroke-width="6"/>`
 +A(torn(-10,-10,90,90,PAPER,1),T0+0.1,'left',0.2)+A(torn(280,-10,90,90,PAPER,2),T0+0.13,'right',0.2)+A(torn(-10,560,90,90,PAPER,3),T0+0.16,'left',0.2)+A(torn(280,560,90,90,PAPER,4),T0+0.19,'right',0.2)
 +A(`<g transform="rotate(-8 180 150)"><text x="180" y="165" class="hd" font-size="76" fill="#fff" text-anchor="middle" stroke="${DARK}" stroke-width="3" paint-order="stroke">PAPI<tspan fill="${DARK}" stroke="#fff">YY</tspan>AR!</text></g>`,T0+0.12,'stamp',0.22);
 body+=A(darkBox(`PAHALANYA: <tspan fill="#fff">BUAT LU</tspan>`,30,230,300,28,'#ff8a9a',-3),39.59,'left',0.3);
 body+=A(darkBox(`DUITNYA: <tspan fill="#fff">BUAT DIA</tspan>`,30,300,300,28,'#ff8a9a',3),41.08,'right',0.3);
 body+=A(`<text x="290" y="420" class="kw" font-size="40" fill="#fff" text-anchor="middle">Cong.</text>`,42.26,'pop')+D([[T0,'glasses'],[42.26,'squint']],40,430,1.05);
 const wipe=slash<1?`<rect width="360" height="640" fill="#fff" opacity="${1-slash}"/>`:'';
 return `<g transform="translate(${stut[0]+shake} ${stut[1]}) translate(180 320) scale(${punch}) translate(-180 -320)">${body}</g>${wipe}`});
// 13 VONIS
S.push(()=>`<rect width="360" height="640" fill="${DARK}"/>`+label('// 05 · VONIS',1)+caption('Sebelum scan','kotak amal,','',1,43.42)
 +A(phone(125,110,110,150,`<text x="180" y="160" class="mono" font-size="8" fill="#777" text-anchor="middle">BAYAR KE:</text><text x="180" y="190" class="hd" font-size="13" fill="#2e8b57" text-anchor="middle">NAMA MASJID ✓</text>`),45.0,'pop',0.3)
 +A(`<text x="180" y="350" class="hd" font-size="38" fill="#fff" text-anchor="middle">CEK NAMA PENERIMA</text>`,45.04,'stamp',0.3)
 +A(`<text x="180" y="400" class="hd" font-size="40" fill="#ff8a9a" text-anchor="middle">DI LAYAR.</text>`,45.7,'pop',0.3)
 +D([[T0,'glasses']],232,480,.7));
// 14 PENUTUP
S.push(()=>{const typed='menurut gua...';const n=Math.max(0,Math.min(typed.length,Math.floor((TG-47.4)*9)));const cur=(TG*2|0)%2?'|':'';
 return bg('paper')+(TG>46.6?Array.from({length:14},(_,i)=>{const t=TG-46.6;const x=(i*53)%340+10,y=-20+((t*(60+i*9))+i*37)%680;return torn(x,y,14,8,i%3?R:'#999',i)}).join(''):'')+label('// penutup')+caption('Menurut lu,','hukumannya apa?','',0,46.54)+head('TULIS DI KOMEN',48.21,125,34)
 +A(P(`<rect x="20" y="145" width="280" height="110" rx="10" fill="#fff"/>`)+`<text x="34" y="173" class="cap" font-size="13" fill="${INK}">Hukuman yang pas buat dia?</text><rect x="34" y="190" width="252" height="40" rx="20" fill="#f1f1f1"/><text x="50" y="215" class="cap" font-size="14" fill="#777">${typed.slice(0,n)}${cur}</text>`,46.9,'pop')
 +A(`<g transform="rotate(-6 180 345)">${P(`<circle cx="180" cy="345" r="54" fill="#fff"/>`)}<g transform="translate(180,345)"><image href="logo-papiyyar.jpg" x="-50" y="-50" width="100" height="100" clip-path="url(#lc2)"/></g>${tape(155,283,8)}</g>`,49.0,'stamp',0.3)
 +A(P(`<rect x="24" y="428" width="196" height="44" rx="22" fill="${R}"/>`)+`<text x="122" y="457" class="hd" font-size="20" fill="#fff" text-anchor="middle">IKUTI @PAPIYYAR</text>`,49.94,'pop')
 +A(`<g transform="rotate(8 90 525)">${P(`<rect x="12" y="505" width="170" height="34" fill="${INK}"/>`)}<text x="97" y="528" class="hd" font-size="16" fill="#fff" text-anchor="middle">KASUS QRIS #5 SEGERA</text></g>`,51.01,'stamp',0.25)
 +D([[T0,'point']],232,470,.78)});
