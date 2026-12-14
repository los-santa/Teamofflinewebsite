# Team Offline 브랜드 키트 (Shopify용)

teamoffline.site 코드(`src/`)에서 뽑은 로고, 폰트, 색, 문구, 스타일 규칙입니다.

## 1. 파일

| 파일 | 용도 |
|---|---|
| `logo/fulllogo.png` | 가운데 로고 원본(필름 + 펜촉 + "Team Offline"), 1280×1024. 출처는 `los-santa/teamoffline_homepage_assets` 저장소 |
| `logo/logo-badge-transparent.png` | 원형 밀크캡 배지, 배경 투명, 1280×1280. Shopify **헤더 로고**용 |
| `logo/logo-badge-on-black.png` | 검정 배경 + 은은한 글로우, 1600×1600. SNS 프로필, 배너용 |
| `logo/favicon-512.png` | Shopify **파비콘**용, 512×512 |
| `logo/logo-badge.html` | 배지 원본 HTML/CSS(사이트 `Hero.tsx`와 같은 구조). 문구를 바꾸고 다시 렌더링할 때 사용 |
| `fonts/*.woff2` | IBM Plex Mono 400/500/600, League Spartan 700/800/900 (둘 다 SIL OFL 라이선스로 상업적 사용 가능) |

> 배지는 이미지 1장이 아니에요. 원형 테두리와 둥근 문구는 HTML/CSS + SVG `textPath`이고, 가운데만 PNG예요. 그래서 위 PNG들은 그 HTML을 브라우저로 렌더링해 만든 것입니다.

## 2. 디자인 토큰

### 색
| 이름 | 값 | 쓰임 |
|---|---|---|
| Ink (배경) | `#000000` | 페이지 전체 배경 |
| Paper (글자) | `#FFFFFF` | 본문, 제목, 테두리 |
| Graphite | `#2A2A2A` | 카드 테두리, 구분선 |
| Line | `rgba(255,255,255,0.3)` | 얇은 디바이더 |
| Muted text | 흰색 + `opacity 0.6–0.7` | 보조 문구 |
| Kraft (포인트, 드물게) | `#F5E6D3` / `#2C231F` | 종이·크래프트 톤 포인트 |
| Alert | `#FF0000` | CLEARANCE 같은 경고 표시 |

색상은 흑백 단색 위주예요. 포인트 색은 거의 쓰지 않아요.

### 타이포그래피
| 역할 | 폰트 | 설정 |
|---|---|---|
| 큰 제목 (H1) | League Spartan 900 | 대문자, `letter-spacing: -0.04em`, 행간 1 |
| 섹션 제목 (H2) | League Spartan 700 | 대문자, 2.5rem, `letter-spacing: 0.15em` |
| 본문, 내비게이션, 라벨 | IBM Plex Mono 400–500 | 대문자, 0.8125–0.875rem, `letter-spacing: 0.08–0.15em` |
| 배지 둥근 문구 | Monospace | 10px, 대문자, `letter-spacing: 0.4em` |

### 형태와 모션
- 둥근 모서리를 거의 쓰지 않아요(각진 카드). 원형은 로고 배지에만 써요.
- 테두리는 1px 흰색이나 `#2A2A2A`로 얇게 둬요.
- 호버하면 1px 밑줄이 왼쪽에서 오른쪽으로 그려지고(0.3s), 로고는 `scale(1.05)`(0.7s).
- 여백을 넓게 둬요(섹션 아래 여백 128px, 좌우 64px).

### 문구 (Voice)
- 배지: `• EST 2023 • PERSONAL DATABASE • WRITING SUPPLIES • SECOND BRAIN`
- 슬로건: `PRESERVING DATA INTEGRITY THROUGH RIGOROUS ARCHIVAL STANDARDS.`
- 톤: 아카이브, 기록 보관소, 1930년대 밀크캡, 아날로그 문구류. 짧고 단정한 대문자 문장을 써요.
- 제품군: ForNeed (Task optimization by relation), Every Enter, Money Monitor, Personal People Database, Demand Check, Motivator, Wish to Real, Lyricist 등

## 3. Shopify에 적용하기

1. **로고**: 온라인 스토어 → 테마 → 사용자 지정 → 헤더 → 로고에 `logo-badge-transparent.png`를 올리고, 로고 너비는 90–120px으로 둬요.
2. **파비콘**: 테마 설정 → 로고 및 파비콘에 `favicon-512.png`를 올려요.
3. **색**: 테마 설정 → 색상에서 배경 `#000000`, 텍스트 `#FFFFFF`, 버튼 `#FFFFFF`(버튼 글자 `#000000`), 테두리 `#2A2A2A`로 맞춰요.
4. **폰트**: Shopify 기본 폰트 목록에 두 폰트가 없을 수 있어요. 그럴 때는 콘텐츠 → 파일에 `.woff2`를 올리고, 테마 코드 편집에서 `assets/base.css`(Dawn 계열 기준) 맨 아래에 아래 코드를 붙여요. URL은 업로드 후 복사한 주소로 바꿔요.

```css
@font-face { font-family: "League Spartan"; font-weight: 700 900; font-display: swap;
  src: url("{{업로드한 league-spartan-latin-900-normal.woff2 URL}}") format("woff2"); }
@font-face { font-family: "IBM Plex Mono"; font-weight: 400; font-display: swap;
  src: url("{{업로드한 ibm-plex-mono-latin-400-normal.woff2 URL}}") format("woff2"); }

:root { --font-heading-family: "League Spartan", sans-serif; --font-body-family: "IBM Plex Mono", monospace; }
h1, h2, h3, .h1, .h2 { text-transform: uppercase; letter-spacing: 0.15em; }
h1, .h1 { letter-spacing: -0.04em; font-weight: 900; }
body, .button, .header__menu-item { text-transform: uppercase; letter-spacing: 0.08em; }
.card, .button, .field__input { border-radius: 0 !important; }
```

## 4. AI 프롬프트

### 4-1. 스토어 디자인 생성용 (Shopify Sidekick, Claude 등)
```
Design a Shopify storefront for "Team Offline", a brand selling productivity apps and analog writing supplies
("personal database / second brain").
Style: strict black-and-white archival aesthetic inspired by 1930s milk-cap badges and library catalog cards.
- Background #000000, text #FFFFFF, hairline borders #2A2A2A or rgba(255,255,255,0.3). No other colors.
- Headings: League Spartan, uppercase, very bold (900 for hero with -0.04em tracking; 700 with 0.15em tracking for section titles).
- Body, navigation and labels: IBM Plex Mono, uppercase, small (13–14px), wide tracking (0.08–0.15em), 60–70% opacity for secondary text.
- Square corners everywhere; only the logo badge is circular. Thin 1px outlines instead of shadows.
- Generous whitespace: 64px side padding, 128px between sections, centered compositions.
- Hover: 1px underline drawing left to right (0.3s); cards brighten their border.
- Hero: circular milk-cap logo badge centered, "TEAM OFFLINE" below it, tagline
  "PRESERVING DATA INTEGRITY THROUGH RIGOROUS ARCHIVAL STANDARDS." in small mono text, short 128px divider line.
- Product cards: black card, 1px white/graphite border, product name in League Spartan uppercase,
  one-line description in IBM Plex Mono.
Tone of copy: terse, uppercase, archival ("CATALOG", "ENTRY No.", "ARCHIVED", "EST 2023").
```

### 4-2. 이미지·제품 사진 생성용 (Midjourney, 이미지 생성 AI)
```
Monochrome product photo, black background, hard single light, high-contrast black and white film grain,
analog stationery (notebook, fountain pen, index cards) arranged like an archive specimen,
minimal, centered, generous negative space, 1930s archival label aesthetic, no color --style raw
```

### 4-3. 로고 변형 생성용
```
Circular vintage milk-cap badge logo, black and white only. Outer thick white ring, black band carrying
uppercase monospace text set around the circle with wide letter spacing:
"• EST 2023 • PERSONAL DATABASE • WRITING SUPPLIES • SECOND BRAIN", thin inner white ring, white center disc
containing a black film-strip frame icon above a fountain-pen-nib line ornament and the serif wordmark "Team Offline".
Flat vector, no gradients, crisp edges.
```
