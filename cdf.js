/* ========== 사주(오행·띠) 분석 ========== */
const GAN = '甲乙丙丁戊己庚辛壬癸', ZHI = '子丑寅卯辰巳午未申酉戌亥';
const GAN_EL = ['목','목','화','화','토','토','금','금','수','수'];
const ZHI_EL = ['수','토','목','목','토','화','화','토','금','금','토','수'];
const ZODIAC = ['쥐','소','호랑이','토끼','용','뱀','말','양','원숭이','닭','개','돼지'];
const SHENG = { 목:'화', 화:'토', 토:'금', 금:'수', 수:'목' };   // 상생
const KE    = { 목:'토', 토:'수', 수:'화', 화:'금', 금:'목' };   // 상극

// 연주·월주·일주 6글자(입춘/절기 기준 만세력)로 오행 개수를 세고, 최다 오행을 대표 오행으로 선정
function analyze(y, m, d) {
  const ec = Solar.fromYmd(y, m, d).getLunar().getEightChar();
  const pillars = [ec.getYear(), ec.getMonth(), ec.getDay()];
  const cnt = { 목:0, 화:0, 토:0, 금:0, 수:0 };
  pillars.forEach(p => { cnt[GAN_EL[GAN.indexOf(p[0])]]++; cnt[ZHI_EL[ZHI.indexOf(p[1])]]++; });
  const max = Math.max(...Object.values(cnt));
  const tied = Object.keys(cnt).filter(k => cnt[k] === max);
  // 동점이면 일간 → 월간 → 연간 순으로 우선
  const prio = [2, 1, 0].map(i => GAN_EL[GAN.indexOf(pillars[i][0])]);
  const element = prio.find(e => tied.includes(e)) || tied[0];
  const zi = ZHI.indexOf(pillars[0][1]);
  return { element, zi, zodiac: ZODIAC[zi], counts: cnt };
}

/* ========== 궁합 점수 ========== */
const LIUHE = [[0,1],[2,11],[3,10],[4,9],[5,8],[6,7]];             // 육합
const SANHE = [[8,0,4],[2,6,10],[5,9,1],[11,3,7]];                // 삼합
const YUANJIN = [[0,7],[1,6],[2,9],[3,8],[4,11],[5,10]];          // 원진
function zodiacScore(a, b) {
  const has = (arr, n) => arr.some(g => g.includes(a) && g.includes(b) && (n || a !== b));
  if (a === b) return 1;
  if (has(LIUHE)) return 4;
  if (has(SANHE)) return 3;
  if ((a - b + 12) % 12 === 6) return -3;                          // 충
  if (has(YUANJIN)) return -2;
  return 0;
}
function elementScore(a, b) {
  if (a === b) return 1;
  if (SHENG[a] === b || SHENG[b] === a) return 3;
  if (KE[a] === b || KE[b] === a) return -2;
  return 0;
}
function findMatch(user) {
  const scored = BANDS.map(b => {
    const [y, m, d] = b.debut.split('-').map(Number);
    const a = analyze(y, m, d);
    return { band: b, score: zodiacScore(user.zi, a.zi) + elementScore(user.element, a.element) };
  });
  const top = Math.max(...scored.map(s => s.score));
  const pool = scored.filter(s => s.score === top);               // 동점이면 랜덤
  return pool[Math.floor(Math.random() * pool.length)].band;
}

/* ========== 화면 ========== */
const $ = s => document.querySelector(s);
let state = { name: '', user: null };
function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $('#screen-' + id).classList.add('active');
  window.scrollTo(0, 0);
}
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 1800); }

$('#btn-start').onclick = () => show('input');
['yy', 'mm', 'dd'].forEach(id => $('#' + id).addEventListener('input', e => e.target.value = e.target.value.replace(/\D/g, '')));

$('#btn-go').onclick = () => {
  const y = +$('#yy').value, m = +$('#mm').value, d = +$('#dd').value;
  const dt = new Date(y, m - 1, d);
  const ok = y >= 1900 && y <= new Date().getFullYear() && dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
  if (!ok) { $('#error').textContent = '생년월일을 정확히 입력해주세요.'; return; }
  $('#error').textContent = '';
  state.name = $('#name').value.trim() || '당신';
  state.user = analyze(y, m, d);
  show('loading');
  setTimeout(() => { renderResult(); show('result'); }, 2500);
};

const ZODIAC_EN = ['rat','ox','tiger','rabbit','dragon','snake','horse','sheep','monkey','rooster','dog','pig'];
const icon = (file, cls = 'icon') => `<img class="${cls}" src="cdf_picture/${file}" alt="" onerror="this.remove()">`;

function renderResult() {
    const { zodiac, element, zi } = state.user;
    const z = ZODIAC_DATA[zodiac], e = ELEMENT_DATA[element];
    const wait = '<p style="text-align:center;color:#888;padding:20px 0">운세 데이터 준비 중이에요.</p>';
    let h = `<h2 class="sec-title">${icon('icon-summary.png')}총평</h2>`;
    h += z ? `<div class="dash">${z.summary}</div>` : wait;
    if (e) h += `<div class="two">
      <div><h4>신년 키워드</h4><div>${e.keywords}</div></div>
      <div><h4>기대하는 일자리</h4><div>${e.jobs}</div></div></div>
      <div class="oneline-wrap">${icon('icon-hat.png', 'icon-hat')}<div class="oneline">${e.oneLine}</div></div>`;
      h += `<h2 class="sec-title">${icon('icon-zodic.png')}띠별운세 <span class="zodiac">· ${zodiac}띠</span></h2>`;
    if (z) {
        if (z.tagline) h += `<p class="tagline">${z.tagline}</p>`;
     h += z.fortunes.map(f => `<div class="card"><h3>${f.title}</h3><div class="tag">${f.tag}</div>${f.body.map(p => `<p>${p}</p>`).join('')}</div>`).join('');
     h += `<div class="song"><div class="song-l">${icon('icon-music.png')}추천곡</div><span>${z.song.title}</span></div><div class="song-text">${z.song.text}</div>`;
  }
  h += `<button class="btn" id="btn-match">찰떡궁합 아티스트 보기</button>`;
  $('#screen-result').innerHTML = h;
  $('#btn-match').onclick = renderMatch;
}


function renderMatch() {
  const band = findMatch(state.user);
  $('#screen-match').innerHTML = `
    <div class="m-top">당신의 찰떡궁합은</div>
    <div class="m-name">${band.name}</div>
    <div class="photo" style="background-image:url('${encodeURI(band.image || `${BAND_IMAGE_DIR}/${band.name}.${BAND_IMAGE_EXT}`)}'), url('${DEFAULT_BAND_IMAGE}')"></div>
    <p class="m-desc">2027년 당신의 사주궁합과 가장 잘 맞는<br><mark>찰떡궁합 밴드</mark>를 찾았어요</p>
    <button class="btn" id="btn-time">찰떡궁합과 만날 수 있는 시간</button>
    <button class="btn sub" id="btn-copy">결과 복사하기</button>`;
  $('#btn-time').onclick = () => (band.scheduleUrl || TIMETABLE_URL) ? window.open(band.scheduleUrl || TIMETABLE_URL, '_blank') : toast('타임테이블 준비 중이에요!');
  $('#btn-copy').onclick = () => {
    const text = `${state.name}님의 2027 찰떡궁합 밴드는 ${band.name}! (${state.user.zodiac}띠 · ${state.user.element} 기운)\n${location.href}`;
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => toast('복사했어요!')).catch(() => toast('복사에 실패했어요'));
  };
  show('match');
}