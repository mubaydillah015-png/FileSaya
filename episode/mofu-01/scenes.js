B.length=0;B.push(0,4.1,6.2,12.7,18.1,21.5,25.9,31.0,35.5,40.15,44.85,48.45,53.2,55.33);
const kupon=(x,y,w,ts)=>A(`<g>${P(`<rect x="${x}" y="${y}" width="${w}" height="56" rx="6" fill="${DARK}"/>`)}<rect x="${x+8}" y="${y+8}" width="${w-16}" height="40" rx="4" fill="none" stroke="${R}" stroke-width="2" stroke-dasharray="6 4"/><text x="${x+w/2}" y="${y+22}" class="mono" font-size="9" fill="#ccc" text-anchor="middle">KODE REFERRAL</text><text x="${x+w/2}" y="${y+42}" class="hd" font-size="22" fill="#fff" text-anchor="middle" letter-spacing="3">M3C5AJ</text></g>`,ts,'stamp',0.3);
// 1 HOOK
S.push(()=>{let s=bg('cork')+label('// 01 · HOOK',1);
 s+=A(darkBox('BARANG LUDES',20,90,200,26,'#fff',-3),0.06,'stamp',0.25);
 s+=A(darkBox(`BUKTI <tspan fill="#7fd6a0">ADA ✓</tspan>`,120,150,220,26,'#fff',3),1.35,'stamp',0.25);
 s+=A(phone(105,215,150,250,`<text x="180" y="275" class="mono" font-size="10" fill="#777" text-anchor="middle">SALDO TOKO</text><text x="180" y="335" class="hd" font-size="48" fill="${R}" text-anchor="middle">Rp0</text>`),2.83,'up',0.3);
 s+=(TG>3.4?cap('KOSONG?',180,500,3.4,-8,28):'');
 return s});
// 2 kok bisa
S.push(()=>{const sh=TG>4.22?Math.sin(TG*60)*4*Math.max(0,1-(TG-4.22)/0.5):0;return `<rect width="360" height="640" fill="${DARK}"/>`+label('// 01 · HOOK',1)
 +`<g transform="translate(${sh},0)">`+A(`<text x="180" y="330" class="hd" font-size="78" fill="#ff8a9a" text-anchor="middle">KOK BISA?</text>`,4.22,'stamp',0.3)+'</g>'+qm(60,200,50,.6)+qm(290,450,40,.5,1)});
// 3 TKP
S.push(()=>{let s=bg('cork')+label('// 02 · TKP',1)+caption(TG<7.79?'Lu pasti inget':TG<10.63?'Borong rokok di':'Nunjukin bukti',TG<7.79?'modus ini.':TG<10.63?'Bontang.':'QRIS editan.','',1,TG<7.79?6.36:TG<10.63?7.79:10.63);
 s+=A(`<g transform="rotate(8 290 150)">${P(`<rect x="242" y="110" width="100" height="56" fill="${KRAFT}"/>`)}<text x="292" y="134" class="mono" font-size="11" fill="${INK}" text-anchor="middle">KASUS</text><text x="292" y="155" class="hd" font-size="20" fill="${R}" text-anchor="middle">#6</text></g>`,6.5,'stamp',0.3);
 s+=fotoTKP('SS-1.jpg',30,100,190,239,6.4,{sumber:'Klik Kaltim',rot:-3,kb:false});
 s+=tag('3 PEMUDA',230,200,7.9)+tag('ROKOK',230,228,8.6)+tag('BONTANG',230,256,9.3);
 if(TG>10.63)s+=A(phone(200,300,130,210,`<circle cx="265" cy="370" r="20" fill="#2e8b57"/><path d="M256 370 l6 7 l11 -13" stroke="#fff" stroke-width="4" fill="none"/><text x="265" y="412" class="cap" font-size="10" fill="${INK}" text-anchor="middle">Pembayaran Berhasil</text><text x="265" y="438" class="hd" font-size="15" fill="${INK}" text-anchor="middle">Rp850.000</text>`,4),10.63,'right',0.3)+cap('EDITAN',265,470,11.9,-10,24);
 return s});
// 4 hampir sebulan, 6 oktober, ditangkap
S.push(()=>{let s=bg('paper')+label('// 02 · TKP')+caption(TG<15.17?'Hampir sebulan,':'Enam Oktober,',TG<15.17?'nggak masuk.':'ketangkap.','',0,TG<15.17?12.85:15.17);
 if(TG<15.17){const n=Math.max(0,Math.min(30,Math.floor((TG-12.9)*16)));for(let i=0;i<30;i++){const x=40+(i%6)*48,y=130+Math.floor(i/6)*48;s+=`<rect x="${x}" y="${y}" width="40" height="40" fill="#fff" stroke="#ddd"/><text x="${x+20}" y="${y+26}" class="mono" font-size="12" fill="#999" text-anchor="middle">${i+1}</text>`+(i<n?`<path d="M${x+6} ${y+6} L${x+34} ${y+34} M${x+34} ${y+6} L${x+6} ${y+34}" stroke="${R}" stroke-width="3"/>`:'')}
  s+=(TG>14.26?cap('DUIT NGGAK MASUK',180,420,14.26,-6,20):'')}
 else{s+=A(`<g transform="rotate(-6 80 160)">${P(`<rect x="30" y="110" width="96" height="96" fill="#fff"/>`)}<rect x="30" y="110" width="96" height="24" fill="${R}"/><text x="78" y="127" class="mono" font-size="11" fill="#fff" text-anchor="middle">OKTOBER</text><text x="78" y="188" class="hd" font-size="44" fill="${INK}" text-anchor="middle">6</text></g>`,15.17,'down',0.35)
  +fotoTKP('FOTO-1.jpg',110,220,230,173,16.31,{sumber:'Polres Bontang',rot:3})+tag('DIAMANKAN',140,440,16.9)}
 return s+D([[T0,'squint']],-10,480,.6)});
// 5 bukti 1 kerugian
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption('Barang bukti','pertama.','',0,18.23)+badge(1,18.3)
 +A(P(`<rect x="30" y="150" width="300" height="160" fill="${KRAFT}"/>`)+`<text x="46" y="176" class="mono" font-size="11" fill="#6b5a3a">// KERUGIAN PEDAGANG</text>`,18.4,'fade',0.25)
 +A(`<text x="180" y="245" class="hd" font-size="44" fill="${R}" text-anchor="middle">PULUHAN JUTA</text>`,19.52,'stamp',0.3)
 +A(`<text x="180" y="285" class="mono" font-size="10" fill="#6b5a3a" text-anchor="middle">ditaksir · angka pasti masih dihitung polisi</text>`,20.3,'fade',0.3)
 +D([[T0,'point']],232,480,.7));
// 6 bukti 2 rekap vs transaksi
S.push(()=>{let s=bg('paper')+label('// 03 · BARANG BUKTI')+caption(TG<22.3?'Kedua,':'Baru sadar pas',TG<22.3?'telat sadar.':'rekap pembukuan.','',0,TG<22.3?21.64:22.3)+badge(2,21.7);
 s+=A(`<g transform="rotate(-3 180 260)">${P(`<rect x="40" y="150" width="280" height="200" fill="#fff"/>`)}<text x="56" y="176" class="mono" font-size="11" fill="${INK}">BUKU REKAP · OKTOBER</text>${[0,1,2,3].map(i=>`<text x="56" y="${206+i*28}" class="mono" font-size="11" fill="#555">Hari ${i+1}: jual Rp${[850,920,780,1010][i]}rb</text><text x="300" y="${206+i*28}" class="hd" font-size="13" fill="${R}" text-anchor="end">masuk Rp0</text>`).join('')}</g>`,22.3,'up',0.35);
 s+=(TG>23.6?cap('MINUS TERUS',180,390,23.6,-6,22):'');
 s+=(TG>24.65?A(darkBox(`BUKAN PAS <tspan fill="#ff8a9a">TRANSAKSI</tspan>`,40,420,280,24,'#fff',3),24.65,'stamp',0.3):'');
 return s+D([[T0,'glasses']],232,500,.55)});
// 7 positif kasir sibuk -> wajib bunyi + saksi
S.push(()=>{const st=TG>=28.64;let s=(st?bg('dark'):bg('paper'))+label('// 03 · BARANG BUKTI',st?1:0)+caption(st?'Bukti bayar wajib':'Gua coba',st?'bunyi.':'positif dulu.','',st?1:0,st?28.64:26.05);
 if(!st){s+=A(`<g transform="rotate(-3 120 290)">${P(`<rect x="30" y="200" width="180" height="180" rx="10" fill="#fff"/>`)}<image href="ICON-ANTREAN.png" x="40" y="210" width="160" height="160"/></g>`,26.1,'pop',0.35)+tag('ANTREAN PEMBELI',50,395,26.6)+head('KASIR KAN SIBUK',27.62,150,30,INK)+D([[T0,'shrug']],232,480,.65)}
 else{s+=head('DI HP SENDIRI.',28.9,140,34,'#ff8a9a')+A(`<text x="24" y="170" class="mono" font-size="10" fill="#bbb">bukan cuma dilihat di layar pembeli</text>`,29.6,'fade',0.3)
  +saksi('@naru***','padahal sekarang canggih.. kalo ada yg tf langsung ada notif dan bunyi tranksaksi beserta nominalnya','9',24,200,300,29.3,'bunyi')}
 return s});
// 8 funfact
S.push(()=>bg('paper')+label('// 03 · BARANG BUKTI')+caption('Fun fact','nih…','',0,31.1)
 +funfact('QRIS udah dipakai lebih dari 40 juta merchant, sekitar 90% UMKM.','Bank Indonesia',30,130,300,32.0)
 +A(`<text x="180" y="360" class="hd" font-size="60" fill="${R}" text-anchor="middle">40 JUTA+</text>`,33.6,'stamp',0.3)
 +A(`<text x="30" y="420" class="kw" font-size="17" fill="#555">"tapi celah klasik kayak gini</text><text x="30" y="442" class="kw" font-size="17" fill="#555">masih aja makan korban"</text>`,34.4,'fade',0.4)
 +D([[T0,'glasses']],232,480,.6));
// 9 twist
S.push(()=>{let s=bg('paper')+label('// 04 · TWIST')+caption(TG<37.56?'Pelaku modal':TG<39.48?'Pedagang modal':'Hasilnya',TG<37.56?'edit gambar.':TG<39.48?'percaya.':'?','',0,TG<37.56?35.65:TG<39.48?37.56:39.48);
 s+=A(`<g transform="rotate(-4 100 230)">${P(`<rect x="24" y="150" width="150" height="150" fill="#fff"/>`)}<text x="99" y="180" class="mono" font-size="10" fill="#777" text-anchor="middle">MODAL PELAKU</text><text x="99" y="240" class="hd" font-size="26" fill="${INK}" text-anchor="middle">EDIT</text><text x="99" y="270" class="hd" font-size="26" fill="${INK}" text-anchor="middle">GAMBAR</text></g>`,35.7,'left',0.3);
 s+=A(`<g transform="rotate(4 260 300)">${P(`<rect x="186" y="220" width="150" height="150" fill="#fff"/>`)}<text x="261" y="250" class="mono" font-size="10" fill="#777" text-anchor="middle">MODAL PEDAGANG</text><text x="261" y="320" class="hd" font-size="30" fill="${R}" text-anchor="middle">PERCAYA</text></g>`,37.6,'right',0.3);
 s+=A(`<text x="180" y="450" class="hd" font-size="54" fill="${INK}" text-anchor="middle">HASILNYA?</text>`,39.48,'stamp',0.25);
 return s+D([[T0,'squint']],-10,500,.55)});
// 10 PAPIYYAR
S.push(()=>{const lt=TG-T0;const slash=cl(lt/0.15);const punch=lt<0.5?1+0.35*(1-outCubic(cl(lt/0.5))):1;
 const stut=(lt>0.15&&lt<0.45)?[[0,0],[8,-6],[-7,5],[5,4]][Math.floor(lt*30)%4]:[0,0];const shake=lt<0.6?Math.sin(lt*80)*4*(1-lt/0.6):0;
 let body=`<rect width="360" height="640" fill="${R}"/><path d="M-20 520 L380 120" stroke="#fff" stroke-width="16"/><path d="M-20 545 L380 145" stroke="${DARK}" stroke-width="6"/>`
 +A(torn(-10,-10,90,90,PAPER,1),T0+0.1,'left',0.2)+A(torn(280,-10,90,90,PAPER,2),T0+0.13,'right',0.2)+A(torn(-10,560,90,90,PAPER,3),T0+0.16,'left',0.2)+A(torn(280,560,90,90,PAPER,4),T0+0.19,'right',0.2)
 +A(`<g transform="rotate(-8 180 150)"><text x="180" y="165" class="hd" font-size="76" fill="#fff" text-anchor="middle" stroke="${DARK}" stroke-width="3" paint-order="stroke">PAPI<tspan fill="${DARK}" stroke="#fff">YY</tspan>AR!</text></g>`,T0+0.12,'stamp',0.22);
 body+=A(darkBox(`YANG DICEK: <tspan fill="#fff">HP PENIPU</tspan>`,30,230,300,26,'#ff8a9a',-3),41.45,'left',0.3);
 body+=A(darkBox(`BUKAN: <tspan fill="#fff">HP SENDIRI</tspan>`,30,300,300,26,'#ff8a9a',3),42.9,'right',0.3);
 body+=A(`<text x="290" y="420" class="kw" font-size="40" fill="#fff" text-anchor="middle">Cong.</text>`,44.2,'pop')+D([[T0,'glasses'],[44.2,'squint']],40,430,1.05);
 const wipe=slash<1?`<rect width="360" height="640" fill="#fff" opacity="${1-slash}"/>`:'';
 return `<g transform="translate(${stut[0]+shake} ${stut[1]}) translate(180 320) scale(${punch}) translate(-180 -320)">${body}</g>${wipe}`});
// 11 vonis: QRIS yang ada notif suara
S.push(()=>{const ring=TG>47.2;let s=`<rect width="360" height="640" fill="${DARK}"/>`+label('// 05 · VONIS',1)+caption(TG<46.57?'Punya':'Pakai QRIS yang ada',TG<46.57?'usaha?':'notif suara.','',1,TG<46.57?44.99:46.57);
 s+=A(phone(110,140,140,250,`<text x="180" y="210" class="mono" font-size="9" fill="#777" text-anchor="middle">NOTIFIKASI SUARA</text><text x="180" y="265" class="hd" font-size="18" fill="#2e8b57" text-anchor="middle">"Diterima</text><text x="180" y="290" class="hd" font-size="18" fill="#2e8b57" text-anchor="middle">Rp850.000"</text>`),45.7,'up',0.35);
 if(ring){for(let k=0;k<3;k++){const p=((TG-47.2)*1.6+k/3)%1;s+=`<path d="M${262+p*30} ${240-p*30} q${14+p*10} ${30+p*10} 0 ${60+p*40}" stroke="#ff8a9a" stroke-width="4" fill="none" opacity="${1-p}"/><path d="M${98-p*30} ${240-p*30} q${-14-p*10} ${30+p*10} 0 ${60+p*40}" stroke="#ff8a9a" stroke-width="4" fill="none" opacity="${1-p}"/>`}
  s+=A(`<text x="180" y="460" class="hd" font-size="64" fill="#fff" text-anchor="middle" transform="rotate(-6 180 440)">TING!</text>`,47.2,'stamp',0.25)}
 return s+D([[T0,'glasses']],250,500,.5)});
// 12 CTA afiliasi: produk + koper bukti + kode
S.push(()=>{let s=bg('paper')+label('// 05 · KOPER BUKTI')+caption(TG<51.78?'Panduan DANA Bisnis,':'Pernah',TG<51.78?'link di bio.':'ngalamin? Komen.','',0,TG<51.78?48.53:51.78);
 s+=fotoTKP('PRODUK.jpg',24,96,150,173,48.5,{rot:-3,kb:false});
 s+=A(`<g>${P(`<rect x="186" y="100" width="150" height="176" fill="${KRAFT}"/>`)}<text x="261" y="124" class="hd" font-size="15" fill="${INK}" text-anchor="middle">DANA BISNIS</text>${['daftar gratis','notif suara','0% potongan*','cetak QRIS sendiri'].map((t,i)=>`<text x="198" y="${152+i*24}" class="cap" font-size="12" fill="${INK}">✓ ${t}</text>`).join('')}<text x="198" y="266" class="mono" font-size="8" fill="#6b5a3a">*usaha kecil, sesuai S&amp;K DANA</text></g>`,49.0,'pop',0.3);
 s+=A(`<g transform="rotate(-2 180 330)">${P(`<rect x="40" y="300" width="280" height="40" rx="6" fill="${R}"/>`)}<text x="180" y="326" class="hd" font-size="18" fill="#fff" text-anchor="middle">KOPER BUKTI PAPIYYAR · LINK DI BIO</text></g>`,49.9,'stamp',0.3);
 s+=kupon(70,360,220,50.4);
 return s+D([[T0,'point']],232,480,.6)});
// 13 PENUTUP
S.push(()=>bg('paper')+(TG>53.2?Array.from({length:14},(_,i)=>{const t=TG-53.2;const x=(i*53)%340+10,y=-20+((t*(60+i*9))+i*37)%680;return torn(x,y,14,8,i%3?R:'#999',i)}).join(''):'')+label('// penutup')+caption('Follow,','kasus berikutnya.','',0,53.26)
 +A(`<g transform="rotate(-6 180 230)">${P(`<circle cx="180" cy="230" r="64" fill="#fff"/>`)}<g transform="translate(180,230)"><image href="logo-papiyyar.jpg" x="-50" y="-50" width="100" height="100" clip-path="url(#lc2)"/></g>${tape(155,160,8)}</g>`,53.3,'stamp',0.3)
 +A(P(`<rect x="72" y="330" width="216" height="48" rx="24" fill="${R}"/>`)+`<text x="180" y="362" class="hd" font-size="22" fill="#fff" text-anchor="middle">IKUTI @PAPIYYAR</text>`,53.3,'pop')
 +A(`<g transform="rotate(6 180 420)">${P(`<rect x="95" y="400" width="170" height="36" fill="${INK}"/>`)}<text x="180" y="424" class="hd" font-size="17" fill="#fff" text-anchor="middle">KASUS #7 SEGERA</text></g>`,53.86,'stamp',0.25)
 +D([[T0,'point']],232,470,.78));
