const cover=document.getElementById('cover'),left=document.getElementById('leftPage'),right=document.getElementById('rightPage'),prev=document.getElementById('prev'),next=document.getElementById('next'),counter=document.getElementById('counter');
let opened=false,spread=0;
const pages=[
[
{title:'Little letters',html:'<p>Surat-surat kecilmu akan tinggal di sini.</p><div id="letters"></div>'},
{title:'A tiny photo album',html:'<p>Potongan momen yang ingin kamu simpan.</p><div class="photo-grid" id="photos"><div class="photo-placeholder">Your lovely<br>moments ♡</div><div class="photo-placeholder">Add photos<br>to begin ✿</div></div>'}
],
[
{title:'Things I love',html:'<p>Hal-hal kecil yang membuat hari terasa lebih manis:</p><p>✿ aroma bunga setelah hujan<br>✿ cahaya matahari di jendela<br>✿ lagu yang mengingatkan pada kenangan<br>✿ pesan baik dari seseorang</p>'},
{title:'A blank page',html:'<p>Halaman ini milikmu. Isi dengan cerita, mimpi, atau kenangan yang ingin kamu simpan.</p><div class="ornament">♡ ✧ ♡</div>'}
]
];
function showSpread(){let p=pages[spread];left.innerHTML=`<div class="ornament">❀ ✧ ❀</div><h3>${p[0].title}</h3>${p[0].html}<div class="page-num">${String(spread*2+1).padStart(2,'0')}</div>`;right.innerHTML=`<div class="ornament">✿</div><h3>${p[1].title}</h3>${p[1].html}<div class="page-num">${String(spread*2+2).padStart(2,'0')}</div>`;counter.textContent=`Page ${spread*2+1}–${spread*2+2}`;prev.disabled=spread===0;next.disabled=spread===pages.length-1;renderLetters();renderPhotos()}
function openBook(){opened=true;cover.classList.add('open');showSpread()}
document.getElementById('openBook').addEventListener('click',openBook);
next.addEventListener('click',()=>{if(spread<pages.length-1){spread++;showSpread()}});
prev.addEventListener('click',()=>{if(spread>0){spread--;showSpread()}});
const letterModal=document.getElementById('letterModal'),composeModal=document.getElementById('composeModal');
function showModal(title,body){document.getElementById('modalTitle').textContent=title;document.getElementById('modalBody').textContent=body;letterModal.classList.add('show')}
document.querySelectorAll('.close').forEach(b=>b.addEventListener('click',()=>b.closest('.modal-backdrop').classList.remove('show')));
[letterModal,composeModal].forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('show')}));
document.addEventListener('click',e=>{let l=e.target.closest('[data-letter]');if(l)showModal(l.querySelector('b')?.textContent||'A little letter',l.dataset.letter)});
let letters=[{title:'♡ A gentle reminder',body:'Untuk hari-hari yang terasa berat, semoga kamu ingat bahwa hal-hal kecil yang indah selalu bisa ditemukan lagi. Kamu pantas mendapatkan hari yang lembut. ♡'},{title:'✉ A note of gratitude',body:'Terima kasih untuk semua momen sederhana: tawa kecil, langit sore, lagu kesukaan, dan hal-hal yang mungkin terlihat biasa tetapi ternyata berarti.'}];
function renderLetters(){let box=document.getElementById('letters');if(!box)return;box.innerHTML='';letters.forEach(x=>{let b=document.createElement('button');b.className='letter';b.dataset.letter=x.body;let strong=document.createElement('b');strong.textContent=x.title;let small=document.createElement('small');small.textContent='tap to open your little letter';b.append(strong,small);box.append(b)})}
document.getElementById('addLetterBtn').addEventListener('click',()=>composeModal.classList.add('show'));
document.getElementById('letterForm').addEventListener('submit',e=>{e.preventDefault();letters.push({title:document.getElementById('letterTitle').value,body:document.getElementById('letterText').value});e.target.reset();composeModal.classList.remove('show');if(!opened)openBook();spread=0;showSpread()});
let photoUrls=[];
document.getElementById('addPhotoBtn').addEventListener('click',()=>document.getElementById('photoInput').click());
document.getElementById('photoInput').addEventListener('change',e=>{[...e.target.files].forEach(f=>{if(f.type.startsWith('image/'))photoUrls.push(URL.createObjectURL(f))});if(!opened)openBook();spread=0;showSpread();e.target.value=''});
function renderPhotos(){let box=document.getElementById('photos');if(!box)return;box.innerHTML='';if(!photoUrls.length){box.innerHTML='<div class="photo-placeholder">Your lovely<br>moments ♡</div><div class="photo-placeholder">Add photos<br>to begin ✿</div>';return}photoUrls.forEach(src=>{let img=document.createElement('img');img.src=src;img.alt='Photo memory';box.append(img)})}
