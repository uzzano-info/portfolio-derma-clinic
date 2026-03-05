# 디자인 스펙 — 글로우업 피부과의원

## 1. 컬러 시스템

| 용도 | HEX | 사용 위치 |
|:---|:---:|:---|
| **Primary** | `#4A90D9` | CTA 버튼, 링크, 강조 텍스트 |
| **Primary Hover** | `#357ABD` | 버튼 호버 상태 |
| **Background** | `#FFFFFF` | 페이지 전체 배경 |
| **Section Alt** | `#F5F7FA` | 섹션 2 배경 (교차 색상) |
| **Text Primary** | `#1A1A2E` | 본문 텍스트 |
| **Text Secondary** | `#6B7280` | 서브 텍스트, 설명문 |
| **Text Muted** | `#9CA3AF` | 푸터, 보조 정보 |
| **Border** | `#E5E7EB` | 카드 테두리, 구분선 |
| **Accent Green** | `#10B981` | 진료 중 상태, 성공 표시 |

---

## 2. 타이포그래피

| 구분 | 폰트 | 두께 | 크기 | 행간 |
|:---|:---|:---:|:---:|:---:|
| **H1 (히어로)** | Pretendard | 700 | 40px (mo: 28px) | 1.3 |
| **H2 (섹션 제목)** | Pretendard | 700 | 32px (mo: 24px) | 1.3 |
| **H3 (카드 제목)** | Pretendard | 600 | 20px (mo: 18px) | 1.4 |
| **Body** | Pretendard | 400 | 16px (mo: 15px) | 1.7 |
| **Caption** | Pretendard | 400 | 14px (mo: 13px) | 1.5 |
| **Button** | Pretendard | 600 | 16px | 1.0 |
| **Nav** | Pretendard | 500 | 15px | 1.0 |

---

## 3. 간격 시스템 (Spacing)

| 토큰 | 값 | 사용 위치 |
|:---|:---:|:---|
| `--space-xs` | 4px | 아이콘-텍스트 간격 |
| `--space-sm` | 8px | 카드 내부 패딩 |
| `--space-md` | 16px | 요소 간 기본 간격 |
| `--space-lg` | 32px | 섹션 내부 패딩 |
| `--space-xl` | 64px | 섹션 간 간격 |
| `--space-2xl` | 96px | 히어로 상하 패딩 |

---

## 4. 컴포넌트 스펙

### 내비게이션 바 (Sticky)
- 높이: 64px
- 배경: `#FFFFFF` (스크롤 시 `box-shadow: 0 2px 8px rgba(0,0,0,0.08)`)
- 로고: 텍스트형 "글로우업 피부과" (Primary 컬러)
- 메뉴: 3개 (진료 안내 | 오시는 길 | 전화 예약)
- 전화 예약 버튼: Primary 컬러 배경, 흰색 텍스트, border-radius 8px
- 모바일: 햄버거 메뉴 (3줄 아이콘)

### CTA 버튼
- 배경: `#4A90D9`
- 텍스트: `#FFFFFF`, 600 weight
- 패딩: 14px 32px
- border-radius: 12px
- 호버: 배경 `#357ABD` + `transform: translateY(-2px)` + 그림자 강화
- 전환: `transition: all 0.3s ease`

### 진료 카드
- 배경: `#FFFFFF`
- 테두리: `1px solid #E5E7EB`
- border-radius: 16px
- 패딩: 32px
- 호버: `transform: translateY(-4px)` + 그림자 강화
- 아이콘: 48px 크기, Primary 컬러 배경에 흰색 아이콘 (원형)

### 맨 위로 버튼
- 위치: 우하단 고정 (right: 24px, bottom: 24px)
- 크기: 48px × 48px
- 배경: `#4A90D9`
- 아이콘: ↑ 화살표 (흰색)
- border-radius: 50%
- 표시 조건: 스크롤 200px 이상 시 fadeIn

---

## 5. 애니메이션 스펙

| 효과 | 트리거 | CSS 속성 | 지속 시간 |
|:---|:---|:---|:---:|
| **페이드인 업** | Intersection Observer (threshold: 0.1) | `opacity: 0→1`, `translateY(30px→0)` | 0.6s |
| **순차 페이드인** | 진료 카드 3개에 delay 적용 | 카드1: 0s, 카드2: 0.15s, 카드3: 0.3s | 0.6s |
| **블러→선명** | 이미지 로드 완료 시 | `filter: blur(10px)→blur(0)` | 0.5s |
| **버튼 호버** | :hover | `translateY(-2px)`, shadow 강화 | 0.3s |
| **내비 그림자** | 스크롤 > 0 | `box-shadow` 추가 | 0.3s |
| **맨위로 버튼** | 스크롤 > 200px | `opacity: 0→1` | 0.3s |

---

## 6. 반응형 브레이크포인트

| 구분 | 범위 | 비고 |
|:---|:---|:---|
| **Desktop** | 1024px 이상 | 기본 레이아웃 |
| **Tablet** | 768px ~ 1023px | 2열→1열 전환 |
| **Mobile** | 767px 이하 | 단일 컬럼, 폰트 축소 |

※ Standard 패키지는 반응형 옵션 미포함이나, 포트폴리오용이므로 기본 반응형 적용.

---

## 7. 이미지 에셋 목록

| # | 용도 | 사양 | 비고 |
|:---|:---|:---|:---|
| 1 | 히어로 배경 | 1920×800px, JPG | 밝고 깔끔한 클리닉 인테리어 (AI 생성) |
| 2 | 진료 아이콘 ×3 | 48×48px, SVG | 여드름/미백/보톡스 아이콘 |
| 3 | 파비콘 | 32×32px, PNG | 병원 로고 심볼 |
| 4 | OG 이미지 | 1200×630px, JPG | 카톡 공유 썸네일 |
