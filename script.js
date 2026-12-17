
const music=document.querySelector('#music');
const play=document.querySelector('#play');
const status=document.querySelector('#status');
const playlist = [
  { title: 'Chia tay trong mưa – GTA Version', src: 'assets/music.mp3' },
  { title: 'Bạn Không Cô Đơn – Remind', src: 'assets/music2.mp3' },
  { title: 'Villain – Remind (Vietnamese cover)', src: 'assets/music3.mp3' },
  { title: 'Khúc Hát Nhỏ Của Bầu Trời – Remind x Mã Tiểu Dã', src: 'assets/music4.mp3' },
  { title: 'Night Dancer – Remind Cover', src: 'assets/music5.mp3' },
  { title: 'Táo Bón – Remind', src: 'assets/music6.mp3' },
  { title: "Tìm Em – Hngle, Bảo Anh x CaoTri (Lofi)", src: "assets/music7.mp3" },
  { title: "Đến Khi Nào – Khắc Việt, CSGM x CaoTri (Lofi)", src: "assets/music8.mp3" },
  { title: "Là Anh – Phạm Lịch", src: "assets/music9.mp3" },
  { title: "Phép Màu – Trạm Cover", src: "assets/music10.mp3" },
  { title: "Thu Cuối – Trạm Cover x Jiki", src: "assets/music11.mp3" },
  { title: "Giữa Đại Lộ Đông Tây – Trạm Cover (Acoustic)", src: "assets/music12.mp3" },
  { title: "Mặt Mộc – Trạm Cover (Acoustic)", src: "assets/music13.mp3" },
  { title: "Giấc Mơ Trưa – Trạm Cover (Acoustic)", src: "assets/music14.mp3" },
  { title: "Mơ – Trạm Cover (Acoustic)", src: "assets/music15.mp3" },
  { title: "Lỡ Thương Nhau – Mounter x Nguyễn Hùng", src: "assets/music16.mp3" },
  { title: "Không Môn Đăng Hộ Đối – Nguyễn Vĩ (Lofi Trap)", src: "assets/music17.mp3" },
  { title: "Anh Yêu Vội Thế (Orinn Remix) – LaLa Trần", src: "assets/music18.mp3" },
  { title: "Vì Anh Quá Đẹp Trai – Trúc Nhân ft. Wren Evans", src: "assets/music19.mp3" },
  { title: "Đám Cưới Chuột – Lê Tiến Đạt", src: "assets/music20.mp3" },
];
let currentTrack = 0;
async function changeTrack(step) {
  currentTrack = (currentTrack + step + playlist.length) % playlist.length;
  const track = playlist[currentTrack];
  document.querySelector('#trackTitle').textContent = track.title;
  music.src = track.src;
  try { await music.play(); } catch { status.textContent = 'Không thể phát nhạc. Kiểm tra file nhạc.'; }
}
document.querySelector('#next').addEventListener('click', () => changeTrack(1));
document.querySelector('#prev').addEventListener('click', () => changeTrack(-1));
music.addEventListener('ended', () => changeTrack(1));
music.volume=0.35;
play.addEventListener('click',async()=>{if(music.paused){try{await music.play()}catch{status.textContent='Không thể phát nhạc. Kiểm tra file nhạc.'}}else music.pause()});
function updatePlayer(){play.textContent=music.paused?'▶':'❚❚';play.setAttribute('aria-pressed',String(!music.paused));play.setAttribute('aria-label',music.paused?'Phát nhạc':'Tạm dừng');status.textContent=music.paused?'Nhấn để phát nhạc':'Đang phát nhạc ♫'}
music.addEventListener('play',updatePlayer);music.addEventListener('pause',updatePlayer);
document.querySelector('#volume').addEventListener('input',e=>music.volume=Number(e.target.value));
const particles=document.querySelector('#particles');
for(let i=0;i<28;i++){const p=document.createElement('span');p.className='particle';p.textContent=i%3===0?'♡':'✦';p.style.left=Math.random()*100+'%';p.style.fontSize=10+Math.random()*24+'px';p.style.animationDuration=8+Math.random()*15+'s';p.style.animationDelay=-Math.random()*20+'s';particles.append(p)}
document.querySelector('#share').addEventListener('click',async()=>{const msg=document.querySelector('#message');if(location.protocol==='file:'){msg.textContent='Hãy đưa website lên hosting để chia sẻ đường dẫn công khai.';return}try{if(navigator.share){await navigator.share({title:document.title,url:location.href})}else{await navigator.clipboard.writeText(location.href);msg.textContent='Đã sao chép đường dẫn!'}}catch(e){if(e.name!=='AbortError')msg.textContent='Bạn có thể sao chép URL trên thanh địa chỉ.'}});

// Pointer-responsive glass reflection (no tilt, no layout shift).
const glassPanel = document.querySelector('.glass');
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  glassPanel.addEventListener('pointermove', e => {
    const r = glassPanel.getBoundingClientRect();
    glassPanel.style.setProperty('--mx', `${(e.clientX-r.left)/r.width*100}%`);
    glassPanel.style.setProperty('--my', `${(e.clientY-r.top)/r.height*100}%`);
  });
  glassPanel.addEventListener('pointerleave', () => {
    glassPanel.style.setProperty('--mx','50%');
    glassPanel.style.setProperty('--my','0%');
  });
}

const backgroundVideo = document.querySelector('#video-background');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function backgroundForHour(hour) {
  return hour >= 5 && hour < 19 ? 'assets/day.mp4' : 'assets/night.mp4';
}
let activeBackground = '';
let manualBackground = null;
const themeToggle = document.querySelector('#day-night-toggle');
themeToggle.addEventListener('click', () => {
  manualBackground = activeBackground === 'assets/day.mp4' ? 'assets/night.mp4' : 'assets/day.mp4';
  syncBackground();
});
function syncBackground(){
  const next = manualBackground || backgroundForHour(new Date().getHours());
  const night = next === 'assets/night.mp4';
  themeToggle.textContent = night ? '🌙 Ban đêm' : '☀️ Ban ngày';
  themeToggle.setAttribute('aria-pressed', String(night));
  themeToggle.setAttribute('aria-label', night ? 'Chuyển sang ban ngày' : 'Chuyển sang ban đêm');
  if (next !== activeBackground) {
    activeBackground = next;
    const poster = night ? 'assets/night.jpg' : 'assets/day.jpg';
    backgroundVideo.poster = poster;
    document.body.style.backgroundImage = `url('${poster}')`;
    backgroundVideo.src = next;
    backgroundVideo.load();
  }
  backgroundVideo.muted = true;
  if (backgroundVideo.paused) backgroundVideo.play().catch(()=>{});
}
syncBackground();
setInterval(syncBackground, 1000);
reducedMotion.addEventListener('change', syncBackground);
document.addEventListener('visibilitychange', syncBackground);
window.addEventListener('focus', syncBackground);
document.addEventListener('pointerdown', syncBackground);

// Playback timeline
const seek = document.querySelector('#seek');
const elapsed = document.querySelector('#elapsed');
const duration = document.querySelector('#duration');
const remaining = document.querySelector('#remaining');
function formatTime(seconds) {
  const n = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  return Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');
}
function syncTimeline() {
  const ready = Number.isFinite(music.duration) && music.duration > 0;
  seek.disabled = !ready;
  seek.max = ready ? music.duration : 1;
  seek.value = ready ? music.currentTime : 0;
  elapsed.textContent = formatTime(ready ? music.currentTime : 0);
  duration.textContent = formatTime(ready ? music.duration : 0);
  remaining.textContent = '−' + formatTime(ready ? music.duration - music.currentTime : 0);
  seek.setAttribute('aria-valuetext', elapsed.textContent + ' / ' + duration.textContent);
}
seek.addEventListener('input', () => {
  if (Number.isFinite(music.duration) && music.duration > 0) {
    music.currentTime = Math.min(music.duration, Math.max(0, Number(seek.value)));
    syncTimeline();
  }
});
for (const event of ['loadedmetadata','durationchange','timeupdate','seeked','emptied','loadstart','ended']) music.addEventListener(event, syncTimeline);
syncTimeline();


backgroundVideo.addEventListener('error', () => { backgroundVideo.style.visibility='hidden'; themeToggle.title='Video chưa tải được; đang dùng ảnh nền dự phòng. Kiểm tra thư mục assets.'; });
backgroundVideo.addEventListener('playing', () => { backgroundVideo.style.visibility='visible'; themeToggle.title='Chuyển nền ngày / đêm'; });
