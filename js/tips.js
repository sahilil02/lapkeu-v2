// LAPKEU · Keterangan yang mengikuti elemen fokus, termasuk tombol yang dibuat ulang.
(()=>{
  const d=document, root=d.documentElement;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const motion=()=>typeof Element.prototype.animate==='function'&&!reduced.matches&&!root.classList.contains('reduce-motion');
  const page={
    beranda:'Lihat ringkasan saldo dan arus kas bulan ini.',
    dompet:'Lihat saldo tiap rekening dan kelola dompet.',
    mutasi:'Cari transaksi berdasarkan tanggal, kategori, atau dompet.',
    analisis:'Bandingkan pemasukan dan pengeluaran antarperiode.',
    tabungan:'Pantau target dan catat setoran atau penarikan.',
    tagihan:'Lihat jatuh tempo dan tandai tagihan yang sudah dibayar.',
    laporan:'Tinjau laporan untuk periode yang kamu pilih.',
    kategori:'Atur kelompok pemasukan dan pengeluaran.',
    pengaturan:'Atur profil, anggaran, dan pengingat.',
    admin:'Kelola pengguna, grup berbagi, dan pengaturan aplikasi.'
  };
  const action={
    'dompet-home':'Pilih kartu dan saldo yang muncul di Beranda.',
    'dompet-new':'Tambahkan rekening, uang tunai, atau dompet digital.',
    'dompet-edit':'Ubah nama, warna, atau saldo awal dompet.',
    'dompet-mutasi':'Lihat riwayat transaksi dompet ini.',
    'toggle-dark':'Ganti tampilan terang atau gelap.',
    'toggle-hide':'Sembunyikan atau tampilkan nominal uang.',
    'tab-new':'Tetapkan nama, jumlah target, dan tanggal tujuan.',
    'tab-setor':'Tambahkan dana ke tabungan ini.',
    'tab-tarik':'Tarik sebagian saldo tabungan.',
    'tab-edit':'Ubah nama, target, atau tenggat tabungan.',
    'tagihan-new':'Catat nominal dan jadwal jatuh tempo.',
    'tagihan-edit':'Ubah rincian dan jadwal tagihan.',
    'kat-new':'Buat kategori dengan ikon dan warna pilihanmu.',
    'kat-edit':'Atur nama, ikon, dan warna kategori.',
    'bayar':'Periksa pembayaran sebelum menandai lunas.',
    'scan':'Coba isi formulir dari foto struk.',
    'drill-kat':'Lihat transaksi dalam kategori ini.',
    'reset-filter':'Tampilkan kembali transaksi tanpa filter.',
    'refresh':'Muat ulang data di halaman ini.',
    'trx-reverse':'Tinjau mutasi pembalik sebelum menyimpan.',
    'trx-related':'Buka transaksi yang terhubung.',
    'trx-edit':'Ubah rincian transaksi ini.',
    'trx-del':'Tinjau transaksi sebelum menghapusnya.',
    'struk':'Buka bukti transaksi.',
    'logout':'Kembali ke halaman masuk.',
    'menu':'Lihat semua menu aplikasi.'
  };
  const ids={btnNotif:'Lihat tagihan yang mendekati jatuh tempo.',trxSaveMore:'Simpan lalu buka formulir kosong.',trxSave:'Simpan transaksi pada akun contoh ini.',trxScan:action.scan,contohStruk:'Lihat contoh hasil scan tanpa mengunggah foto.',trxDari:'Dompet yang saldonya akan berkurang.',trxKe:'Dompet yang menerima saldo.',tgSort:'Urutkan tagihan berdasarkan tenggat, nama, atau nominal.',dpJenis:'Pilih rekening bank, uang tunai, atau dompet digital.'};
  const trx={Masuk:'Catat uang yang masuk ke dompet.',Keluar:'Catat pengeluaran dari dompet pilihanmu.',Transfer:'Pokok dicatat per dompet. Hanya biaya admin yang masuk pengeluaran umum.'};
  const types={Masuk:'Saldo dompet bertambah sesuai nominal.',Keluar:'Saldo dompet berkurang sesuai nominal.',Transfer:'Biaya admin dipotong dari dompet asal.'};
  const opts={Bersama:'Bagikan data ini dengan anggota grup yang memiliki akses.',Privat:'Simpan untuk penggunaan pribadi.',Setor:'Tambahkan dana ke tabungan.',Tarik:'Kurangi saldo tabungan sesuai nominal.',bulan:'Tampilkan data bulan ini.',bulanlalu:'Lihat satu bulan kalender sebelumnya.','3bulan':'Lihat data tiga bulan terakhir.','6bulan':'Lihat data enam bulan terakhir.',tahun:'Lihat data tahun ini.',kustom:'Tentukan tanggal awal dan akhir.',belum:'Lihat tagihan yang masih harus dibayar.',lunas:'Tampilkan riwayat pembayaran.'};
  function note(b){
    const a=b.dataset;
    if(b.closest('#petGrid'))return b.dataset.pet==='auto'?'Sesuaikan dengan logo dompet.':b.dataset.pet==='none'?'Tampilkan kartu tanpa maskot.':'Pilih maskot '+b.textContent.trim()+'.';
    if(b.matches('.usage-row'))return 'Lihat nominal dan riwayat transaksi dompet ini.';
    if(b.closest('#brandPicker'))return 'Gunakan tema '+b.getAttribute('aria-label')+'.';
    if(b.closest('.trend-key'))return (b.getAttribute('aria-pressed')==='true'?'Sembunyikan':'Tampilkan')+' garis '+b.textContent.toLowerCase()+'.';
    if(b.matches('.user-chip'))return 'Buka profil, tema, dan pengaturan akun.';
    if(b.matches('.tb-actions [data-action=trx]'))return 'Catat pemasukan, pengeluaran, atau pindah saldo.';
    if(a.action==='trx')return trx[a.jenis]||'Buka formulir transaksi.';
    if(a.action==='dompet-mutasi'){let name=b.querySelector('.wc-name')?.textContent;return name?'Lihat riwayat transaksi '+name+'.':action[a.action]}
    if(a.action&&action[a.action])return action[a.action];
    if(a.go)return page[a.go];
    if(a.trx)return 'Buka rincian transaksi dan lampiran.';
    if(a.add)return +a.add?'Tambahkan Rp '+Number(a.add).toLocaleString('id-ID')+' ke nominal.':'Kosongkan nominal.';
    if(a.v){
      if(b.closest('#tbTabs,#anScope'))return a.v==='Privat'?'Tampilkan data pribadi saja.':a.v==='Bersama'?'Tampilkan data bersama saja.':'Tampilkan semua data.';
      if(b.closest('#ktTabs,#ktJenis'))return a.v==='Masuk'?'Kategori untuk uang masuk.':'Kategori untuk pengeluaran.';
      if(b.closest('#adTabs'))return ({mode:'Pilih mode Privat atau Bersama untuk tiap akun.',pengguna:'Atur akun dan peran pengguna.',berbagi:'Pilih anggota grup dan data yang dibagikan.',ai:'Tinjau penyedia AI untuk scan struk.',log:'Cek riwayat akses data.',tampilan:'Sesuaikan warna dan logo aplikasi.',sistem:'Tinjau pengaturan sistem.'})[a.v];
      if(b.closest('#lkTabs'))return ({bills:'Lihat tagihan dan jatuh tempo.',loans:'Kelola pinjaman dan cicilan.',trust:'Catat titipan per nama.'})[a.v];
      if(b.closest('#trxSeg,#scJenisAwal'))return '';
      if(b.closest('.seg-trx'))return types[a.v];
      return opts[a.v];
    }
    if(b.matches('.pick'))return 'Pilih kategori '+b.innerText.trim().replace(/\s+/g,' ')+'.';
    if(b.matches('.chip-pick button'))return b.dataset.goal?'Gunakan tabungan ini dari dompet yang tertera.':'Gunakan dompet ini untuk transaksi.';
    if(b.matches('.palette-btn'))return 'Coba kombinasi warna ini.';
    return ids[b.id]||'';
  }
  const tip=d.createElement('div');tip.id='lkHint';tip.role='tooltip';
  tip.innerHTML='<i class="bi bi-info-circle" aria-hidden="true"></i><span></span>';
  d.body.append(tip);
  let target=null,timer=0,prior='';
  const closest=t=>t?.closest?.('button,[data-trx],[role=button],select,.notif-item');
  function hide(){
    clearTimeout(timer);tip.classList.remove('visible');
    if(target&&target.getAttribute('aria-describedby')?.split(' ').includes(tip.id)){
      if(prior)target.setAttribute('aria-describedby',prior);else target.removeAttribute('aria-describedby');
    }
    target=null;
  }
  function show(b,keyboard){
    if(b===target)return;
    hide();
    if(!b||b.disabled||b.matches('[aria-expanded=true]'))return;
    const desc=note(b);if(!desc||typeof desc!=='string')return;
    target=b;
    timer=setTimeout(()=>{
      if(!b.isConnected||(!keyboard&&!b.matches(':hover'))||!b.offsetWidth)return hide();
      const rect=b.getBoundingClientRect(),W=root.clientWidth,H=root.clientHeight;
      if(rect.bottom<0||rect.top>H)return hide();
      prior=b.getAttribute('aria-describedby')||'';
      b.setAttribute('aria-describedby',[prior,tip.id].filter(Boolean).join(' '));
      tip.lastChild.textContent=desc;
      const w=tip.offsetWidth,h=tip.offsetHeight,cx=rect.left+rect.width/2;
      const side=b.classList.contains('sb-link')&&rect.right+w+26<W;
      const down=rect.top<h+19||(b.classList.contains('qa')&&rect.bottom+h+19<H);
      let x=side?rect.right+12:Math.max(10,Math.min(W-w-10,cx-w/2));
      let y=side?rect.top+(rect.height-h)/2:down?rect.bottom+11:rect.top-h-11;
      tip.dataset.dir=side?'side':down?'down':'up';
      tip.style.left=Math.round(x)+'px';tip.style.top=Math.round(Math.max(7,Math.min(H-h-7,y)))+'px';
      tip.style.setProperty('--pin',Math.min(w-20,Math.max(12,cx-x-5))+'px');
      tip.classList.add('visible');
    },keyboard?130:350);
  }
  d.addEventListener('pointerover',e=>{if(e.pointerType==='mouse'&&!e.buttons)show(closest(e.target),false)});
  d.addEventListener('pointerout',e=>{if(target&&!target.contains(e.relatedTarget))hide()});
  d.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')&&closest(e.target))show(closest(e.target),true)});
  d.addEventListener('focusout',hide);
  for(const ev of ['scroll','pointerdown','hide.bs.modal','show.bs.modal','click'])d.addEventListener(ev,hide,true);
  d.addEventListener('keydown',e=>{if(e.key==='Escape'&&tip.classList.contains('visible')){hide();e.stopPropagation()}},true);
  window.addEventListener('resize',hide);window.addEventListener('blur',hide);
  // Tampilkan petunjuk singkat juga pada layar sentuh.
  for(const id of ['trxSeg','scJenisAwal']){
    const g=d.getElementById(id);if(!g)continue;
    const line=d.createElement('div');line.className='lk-explain';line.setAttribute('aria-live','polite');
    line.innerHTML='<i class="bi bi-info-circle" aria-hidden="true"></i><span></span>';g.after(line);
    const update=()=>{let v=g.querySelector('.active')?.dataset.v;
      let msg=id==='trxSeg'?types[v]:v==='Masuk'?'Bukti penerimaan akan dicatat sebagai pemasukan.':'Struk belanja akan dicatat sebagai pengeluaran.';
      if(!msg||line.lastChild.textContent===msg)return;
      line.lastChild.textContent=msg;
      if(motion()&&line.offsetWidth)line.animate([{opacity:.35,translate:'0 4px'},{opacity:1,translate:'0 0'}],{duration:230,easing:'ease-out'});
    };new MutationObserver(update).observe(g,{attributes:true,subtree:true,attributeFilter:['aria-checked']});update()
  }
  const priv=d.getElementById('trxPriv'),explain=d.getElementById('trxPrivHint');
  if(priv&&explain){
    const changeHint=()=>{explain.textContent=priv.querySelector('[data-v=Bersama].active')?'Anggota grup yang berbagi transaksi dapat melihat catatan ini.':'Transaksi ini tidak muncul dalam daftar transaksi anggota grup.'};
    new MutationObserver(changeHint).observe(priv,{subtree:true,attributes:true,attributeFilter:['aria-checked']});
    changeHint()
  }
  const bump=(b,scale='.95')=>{if(motion()&&b?.isConnected)b.animate([{scale},{scale:'1.025',offset:.64},{scale:'1'}],{duration:260,easing:'ease-out'})};
  const slides=new WeakMap();
  // Pindahkan latar pilihan tanpa menggeser teks atau bidang klik.
  function slide(group,from,to){
    slides.get(group)?.();
    if(!to||!from||from===to||!motion()||!to.offsetWidth)return;
    const chip=d.createElement('span');chip.className='lk-slide';chip.setAttribute('aria-hidden','true');
    const color=getComputedStyle(to);
    const bg=color.backgroundColor;
    if(bg==='transparent'||bg==='rgba(0, 0, 0, 0)'){bump(to);return}
    Object.assign(chip.style,{left:to.offsetLeft+'px',top:to.offsetTop+'px',width:to.offsetWidth+'px',height:to.offsetHeight+'px',borderRadius:color.borderRadius,background:bg,boxShadow:color.boxShadow});
    group.append(chip);to.classList.add('lk-travel');
    const dx=from.offsetLeft-to.offsetLeft,ratio=from.offsetWidth/to.offsetWidth;
    const anim=chip.animate([{transform:'translateX('+dx+'px) scaleX('+ratio+')'},{transform:'translateX(0) scaleX(1)'}],{duration:240,easing:'cubic-bezier(.22,.8,.26,1)'});
    const finish=()=>{if(slides.get(group)!==finish)return;slides.delete(group);to.classList.remove('lk-travel');chip.remove()};
    slides.set(group,finish);anim.onfinish=finish;anim.oncancel=finish;
  }
  d.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b||b.disabled||!motion())return;
    const seg=b.closest('.seg');
    if(seg){
      const old=seg.querySelector('button.active'),buttons=[...seg.querySelectorAll('button')],i=buttons.indexOf(old),j=buttons.indexOf(b);
      requestAnimationFrame(()=>{
        const g=seg.isConnected?seg:d.getElementById(seg.id);if(!g)return;
        const list=g.querySelectorAll('button'),cur=list[j];
        if(!cur?.classList.contains('active'))return;
        if(i!==j)slide(g,list[i],cur);else bump(cur);
        if(g.id==='trxSeg'){
          const row=d.getElementById(cur.dataset.v==='Transfer'?'trxTransfer':'trxNormal');
          if(row?.offsetWidth)row.animate([{opacity:.55,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:220,easing:'ease-out'});
        }
      });
    }else if(b.matches('.pick,.chip-pick button,.swatch,[data-i],.palette-btn')){
      const box=b.closest('[id]'),i=box?[...box.querySelectorAll('button')].indexOf(b):-1;
      requestAnimationFrame(()=>{const next=b.isConnected?b:d.getElementById(box?.id)?.querySelectorAll('button')[i];bump(next);if(next&&!b.isConnected&&e.detail===0)next.focus({preventScroll:true})});
    }else if(b.matches('[data-add]')){
      bump(b,'.89');bump(d.getElementById('trxNominal'),'.985');
    }else if(b.matches('.sb-link,.bn-item,.btn-x'))bump(b.querySelector('i'),'.8')
  },true);
  d.addEventListener('change',e=>{
    const t=e.target;if(!motion()||!t.matches('select,input[type=checkbox],input[type=radio]'))return;
    requestAnimationFrame(()=>{const field=t.isConnected?t:d.getElementById(t.id);
      if(!field)return;
      if(t.matches('select'))field.animate([{boxShadow:'0 0 0 4px rgba(var(--c-primary-rgb),.26)'},{boxShadow:'0 0 0 0 rgba(var(--c-primary-rgb),0)'}],{duration:460,easing:'ease-out'});
      else bump(field,'.82')
    })
  },true);
  d.addEventListener('pointermove',e=>{
    if(!motion()||e.pointerType!=='mouse')return;
    const hero=e.target.closest('.hero');if(!hero)return;
    const r=hero.getBoundingClientRect();
    hero.style.setProperty('--look-x',((e.clientX-r.left)/r.width-.5)*16+'px');
    hero.style.setProperty('--look-y',((e.clientY-r.top)/r.height-.5)*12+'px');
  },{passive:true});
  d.addEventListener('pointerout',e=>{const hero=e.target.closest('.hero');if(hero&&!hero.contains(e.relatedTarget)){hero.style.removeProperty('--look-x');hero.style.removeProperty('--look-y')}});
})();
