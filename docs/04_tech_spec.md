# 기술 스펙 — 글로우업 피부과의원

## 기술 스택

| 항목 | 선택 | 이유 |
|:---|:---|:---|
| **HTML** | HTML5 Semantic | 접근성 + SEO |
| **CSS** | Vanilla CSS (CSS Custom Properties) | 의존성 없음, 경량 |
| **JavaScript** | Vanilla JS (ES6+) | 프레임워크 불필요, 번들 최소화 |
| **폰트** | Pretendard (CDN) | 한글 최적화 |
| **배포** | Cloudflare Pages | 무료, 글로벌 CDN, HTTPS 자동 |
| **도메인** | `*.pages.dev` (기본 제공) | Standard 패키지 기본 |

---

## 파일 구조

```
portfolio-derma-clinic/
├── index.html          # 메인 페이지
├── css/
│   └── style.css       # 전체 스타일
├── js/
│   └── main.js         # 인터랙션 (스크롤 애니메이션 등)
├── images/
│   ├── hero-bg.jpg     # 히어로 배경
│   ├── favicon.png     # 파비콘
│   └── og-image.jpg    # OG 이미지
├── docs/               # 기획 문서 (배포 제외)
│   ├── 01_project_brief.md
│   ├── 02_content_outline.md
│   ├── 03_design_spec.md
│   └── 04_tech_spec.md
└── README.md
```

---

## HTML 구조 (시맨틱)

```html
<body>
  <!-- Sticky Navigation -->
  <header id="header">
    <nav>로고 | 메뉴 | CTA</nav>
  </header>

  <main>
    <!-- 섹션 1: 히어로 -->
    <section id="hero">
      <h1>메인 헤드라인</h1>
      <p>서브 카피</p>
      <a href="tel:..." class="cta-btn">전화 예약</a>
    </section>

    <!-- 섹션 2: 진료 안내 -->
    <section id="services">
      <h2>섹션 제목</h2>
      <div class="card-grid">
        <article class="card">카드1</article>
        <article class="card">카드2</article>
        <article class="card">카드3</article>
      </div>
    </section>

    <!-- 섹션 3: 병원 정보 -->
    <section id="contact">
      <h2>오시는 길</h2>
      <div class="info-grid">
        <div>병원 정보</div>
        <div>진료 시간</div>
      </div>
      <a href="tel:..." class="cta-btn">전화 예약</a>
    </section>
  </main>

  <!-- Footer -->
  <footer>
    <p>© 2026 글로우업 피부과의원</p>
  </footer>

  <!-- 맨 위로 버튼 -->
  <button id="scroll-top">↑</button>
</body>
```

---

## JavaScript 기능 명세

### 1. 스크롤 페이드인 애니메이션
```
- Intersection Observer API 사용
- threshold: 0.1
- 대상: .fade-in 클래스가 붙은 모든 요소
- 동작: viewport 진입 시 .visible 클래스 추가
- CSS: opacity 0→1, translateY 30px→0, transition 0.6s
```

### 2. 고정 내비게이션 (Sticky + Shadow)
```
- window scroll 이벤트 (throttle 적용)
- scrollY > 0 → header에 .scrolled 클래스 추가
- .scrolled: box-shadow 활성화
```

### 3. 맨 위로 스크롤 버튼
```
- scrollY > 200 → #scroll-top 표시
- 클릭 시 window.scrollTo({ top: 0, behavior: 'smooth' })
```

### 4. 이미지 Lazy Loading + 블러
```
- <img loading="lazy"> 네이티브 활용
- CSS: 초기 filter: blur(10px), 로드 완료 시 blur(0)
- JS: img.onload → .loaded 클래스 추가
```

### 5. 부드러운 스크롤 (내비 메뉴 클릭)
```
- 내비 링크 클릭 시 해당 섹션으로 smooth scroll
- e.preventDefault() + scrollIntoView({ behavior: 'smooth' })
```

---

## 성능 목표

| 지표 | 목표 | 측정 도구 |
|:---|:---:|:---|
| Lighthouse Performance | 95+ | Chrome DevTools |
| First Contentful Paint | < 1.0s | Lighthouse |
| Largest Contentful Paint | < 2.0s | Lighthouse |
| Total Bundle Size | < 100KB | Network 탭 |
| 이미지 최적화 | WebP 변환, 압축 | squoosh.app |

---

## SEO 체크리스트 (Standard는 SEO 옵션 미포함이나, 포트폴리오용 기본 적용)

- [ ] `<title>` 태그: "글로우업 피부과 | 강남 피부과 전문의"
- [ ] `<meta name="description">`: 핵심 키워드 포함 150자
- [ ] `<meta property="og:title/description/image">`: OG 메타 태그
- [ ] `<link rel="icon">`: 파비콘
- [ ] Heading 구조: H1 1개 → H2 → H3 순서
- [ ] 시맨틱 HTML: header, nav, main, section, article, footer
- [ ] 이미지 alt 텍스트 작성
- [ ] lang="ko" 설정

---

## 배포 절차

1. GitHub 저장소 생성: `portfolio-derma-clinic`
2. Cloudflare Pages 연결: GitHub 저장소 선택
3. 빌드 설정: 프레임워크 없음 (Static HTML)
4. 배포 완료 → `portfolio-derma-clinic.pages.dev` 주소 자동 생성
5. 포트폴리오 썸네일 스크린샷 촬영 (맥북 + 아이폰 목업 합성)
