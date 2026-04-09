window.addEventListener("load", () => {
  const loading = document.querySelector(".loading");
  const main = document.querySelector(".main");

  setTimeout(() => {
    loading.style.opacity = "0";

    setTimeout(() => {
      loading.style.display = "none";
      main.style.opacity = "1";
    }, 500);

  }, 1000); // 로딩 1초 유지
});

//메뉴 호버
const menus = [
  { prefix: ' ', normal: '0. 홈',       jamo: ['ㅎ','ㅗ','ㅁ'] },
  { prefix: '', normal: '1. 기록',     jamo: ['ㄱ','ㅣ','ㄹ','ㅗ','ㄱ'] },
  { prefix: '', normal: '2. 기술',     jamo: ['ㄱ','ㅣ','ㅅ','ㅜ','ㄹ'] },
  { prefix: '', normal: '3. 프로젝트', jamo: ['ㅍ','ㅡ','ㄹ','ㅗ','ㅈ','ㅔ','ㄱ','ㅌ','ㅡ'] },
  { prefix: '', normal: '4. 활동',     jamo: ['ㅎ','ㅗ','ㅏ','ㄹ','ㄷ','ㅗ','ㅇ'] },
  { prefix: '', normal: '5. 연락',     jamo: ['ㅇ','ㅕ','ㄴ','ㄹ','ㅏ','ㄱ'] },
];
 
const nav = document.getElementById('nav');
 
menus.forEach(({ prefix, normal, jamo }) => {
  const item = document.createElement('div');
  item.className = 'menu-item';
 
  const wrap = document.createElement('div');
  wrap.className = 'layer-wrap';
 
  // 기본 레이어
  const layerNormal = document.createElement('div');
  layerNormal.className = 'layer-normal';
  layerNormal.textContent = prefix + normal;
 
  // 호버 레이어
  const layerHover = document.createElement('div');
  layerHover.className = 'layer-hover';
 
  // prefix (0. 부분)
  const prefixSpan = document.createElement('span');
  prefixSpan.className = 'jamo-char';
  prefixSpan.textContent = prefix;
  prefixSpan.style.transition = `opacity 0.18s ease 0s, transform 0.18s ease 0s`;
  layerHover.appendChild(prefixSpan);
 
  // 자모 낱글자
  jamo.forEach((ch, i) => {
    const span = document.createElement('span');
    span.className = 'jamo-char';
    span.textContent = ch;
    const delay = ((i + 1) * 0.07).toFixed(2);
    span.style.transition = `opacity 0.18s ease ${delay}s, transform 0.18s ease ${delay}s`;
    layerHover.appendChild(span);
  });
 
  wrap.appendChild(layerNormal);
  wrap.appendChild(layerHover);
  item.appendChild(wrap);
  nav.appendChild(item);
});
 

// ===== 기록 섹션 =====
const recordData = {
  디자인: [
    { date: '2026.03.10 (화)', text: '웹사이트 디자인 피드백' },
    { date: '2026.03.11 (수)', text: '일러스트 짱구 프로모션 헤더 진행' },
    { date: '2026.03.12 (목)', text: '포트폴리오 홈페이지 디자인 샘플 제작' },
  ],
  개발: [
    { date: '2026.03.13 (금)', text: 'nav 메뉴 호버 애니메이션 구현' },
    { date: '2026.03.14 (토)', text: 'script.js 로딩 효과 추가' },  
    { date: '2026.03.14 (토)', text: 'script.js 로딩 효과 추가' }
  ],
  일상: [
    { date: '2026.03.15 (일)', text: '카페에서 포트폴리오 구조 정리' },
    { date: '2026.03.16 (월)', text: '친구랑 전시회 다녀옴' },
     { date: '2026.03.16 (월)', text: '친구랑 전시회 다녀옴' }
  ],
};

let currentTab = '디자인';

function renderRecord(tab) {
  const items = recordData[tab] || [];
  const container = document.querySelector('.record-items');
  container.innerHTML = '';

  // 점선은 4개 고정
  const lines = document.querySelector('.record-lines');
  lines.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    const line = document.createElement('div');
    line.className = 'record-line';
    lines.appendChild(line);
  }

  items.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'record-item';
    el.innerHTML = `
      <span class="record-date">${item.date}</span>
      <span class="record-text">${item.text}</span>
    `;
    container.appendChild(el);
    // 순서대로 나타나는 애니메이션
    setTimeout(() => el.classList.add('visible'), i * 100);
  });
}

function buildRecordSection() {
  const section = document.getElementById('record');
  section.innerHTML = `

      <div class="record-container">
      <img src="img/rlfhr.png" alt="기록" class="section-title-img"> 
    <div class="record-wrapper">
      <!-- 별 장식 -->
<div class="record-stars">
  <svg viewBox="0 0 100 120" width="100" height="120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 큰 별 -->
    <g style="transform-origin: 30px 35px; animation: rotateStar 4s linear infinite;">
      <path d="M30 15 L33 27 L45 27 L36 34 L39 46 L30 39 L21 46 L24 34 L15 27 L27 27 Z" stroke="#FFD700" stroke-width="2" fill="none"/>
    </g>
    <!-- 중간 별 -->
    <g style="transform-origin: 70px 50px; animation: rotateStar 6s linear infinite reverse;">
      <path d="M70 36 L72 44 L80 44 L74 49 L76 57 L70 52 L64 57 L66 49 L60 44 L68 44 Z" stroke="#FFD700" stroke-width="2" fill="none"/>
    </g>
    <!-- 작은 별 -->
    <g style="transform-origin: 20px 90px; animation: rotateStar 3s linear infinite;">
      <path d="M20 82 L21.5 87 L27 87 L22.5 90 L24 95 L20 92 L16 95 L17.5 90 L13 87 L18.5 87 Z" stroke="#FFD700" stroke-width="1" fill="none"/>
    </g>
  </svg>
</div>

      <!-- log 타이틀 -->
      <div class="record-title">log</div>

      <!-- 카드 스택 효과 -->
      <div class="card-stack-2"></div>
      <div class="card-stack"></div>

      <!-- 메인 카드 -->
      <div class="record-card">
        <div class="record-lines"></div>
        <div class="record-items"></div>

        <!-- 탭 -->
        <div class="record-tabs">
          ${Object.keys(recordData).map(tab => `
            <div class="record-tab ${tab === currentTab ? 'active' : ''}" data-tab="${tab}">${tab}</div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  // 탭 클릭
  document.querySelectorAll('.record-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      currentTab = btn.dataset.tab;
      document.querySelectorAll('.record-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderRecord(currentTab);
    });
  });

  renderRecord(currentTab);
}

buildRecordSection();


// ===== 프로젝트 슬라이더 =====
const projects = [
  {
    desc: '프로젝트 1 설명을 여기에 적어주세요.신기방기',
    img: 'img/dr.png',
  },
  {
    desc: '프로젝트 2 설명을 여기에 적어주세요.',
    img: 'img/dr.png',
  },
  {
    desc: '프로젝트 3 설명을 여기에 적어주세요.',
    img: 'img/dr.png',
  },
  {
    desc: '프로젝트 4 설명을 여기에 적어주세요.',
    img: 'img/dr.png',
  },
];

let currentIndex = 0;

function setActive(index) {
  const thumbs = document.querySelectorAll('.thumb');
  const mainPhoto = document.getElementById('project-main-photo');
  const desc = document.querySelector('.project-desc');
  if (!thumbs.length || !mainPhoto || !desc) return;

  currentIndex = (index + projects.length) % projects.length;
  const current = projects[currentIndex];

  // 썸네일 active
  thumbs.forEach(t => t.classList.remove('active'));
  thumbs[currentIndex].classList.add('active');

  // 설명 텍스트 전환
  desc.style.opacity = '0';
  setTimeout(() => {
    desc.textContent = current.desc;
    desc.style.opacity = '1';
    desc.style.transition = 'opacity 0.3s ease';
  }, 150);

  // 큰 사진 전환
  mainPhoto.style.opacity = '0';
  setTimeout(() => {
    mainPhoto.src = current.img;
    mainPhoto.style.opacity = '1';
    mainPhoto.style.transition = 'opacity 0.3s ease';
  }, 150);
}

// 썸네일 초기 이미지 세팅
document.querySelectorAll('.thumb').forEach((thumb, i) => {
  if (projects[i]) {
    thumb.querySelector('img').src = projects[i].img;
  }
  thumb.addEventListener('click', () => setActive(i));
});

document.querySelector('.slider-btn.prev')?.addEventListener('click', () => setActive(currentIndex - 1));
document.querySelector('.slider-btn.next')?.addEventListener('click', () => setActive(currentIndex + 1));

// 초기 세팅
setActive(0);

// ===== 활동 글자 낙하 스크롤 감지 =====
const activitySection = document.getElementById('activity');

const actObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const letters = entry.target.querySelectorAll('.drop-letter');
      const finalTitle = entry.target.querySelector('.activity-title-final');

      [...letters, finalTitle].forEach(el => {
        el.style.animation = 'none';
        el.offsetHeight; // reflow
        el.style.animation = '';
      });
    }
  });
}, { threshold: 0.3 });

if (activitySection) actObserver.observe(activitySection);