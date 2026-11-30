# PRD — TGL / WTGL Highlights Hub

> 대상 독자: **Antigravity (앱 + CLI `agy`)**. 이 문서가 구현의 단일 기준이다.
> 작성·관리: Claude. 요구사항을 바꾸려면 Claude가 이 문서를 수정한다. Antigravity는 이 문서와 다르게 구현하지 않는다. 애매하면 "결정 필요" 항목으로 `REPORT.md`에 적고 가장 보수적인 방법으로 진행한다.

---

## 1. 개요

| 항목 | 내용 |
|---|---|
| 제품명 | TGL/WTGL Highlights Hub (사이트 제목: `TGL · WTGL Daily`) |
| 목적 | TGL(남자)·WTGL(여자) 실내 테크 골프 리그의 경기 결과, 유튜브 하이라이트, 주요 스포츠 기사를 한곳에 모아 매일 아침 확인 |
| 사용자 | 1인(소유자). 한국 거주, 주로 **모바일**로 아침에 확인 |
| 갱신 | 매일 **07:00 KST** 자동 갱신 |
| 배포 | GitHub Pages (`main` 브랜치 루트) |
| 언어 | UI 한국어. 기사 제목은 원문 유지 + **한국어 요약 1~2문장** 추가 |

### 1.1 성공 기준
1. 매일 07:10 KST까지 사이트에 그날 날짜의 갱신 기록이 보인다(경기가 없어도 "경기 없음" 표시와 함께 갱신).
2. 과거 콘텐츠가 사라지지 않고 누적된다.
3. 모든 링크가 실제로 열린다(404 없음).
4. 375px 폭 모바일에서 가로 스크롤 없이 읽힌다.

---

## 2. 정보 출처 (우선순위 순)

### 2.1 공식 사이트 — **사실의 기준(Source of Truth)**
- TGL 공식: `https://tglgolf.com` (일정 Schedule, 결과 Results, 순위 Standings, 팀 Teams, 뉴스 News)
- WTGL 공식: TGL 공식 사이트 내 WTGL 섹션 또는 별도 공식 도메인. **첫 빌드 시 Antigravity가 실제 공식 URL을 확인해 `config/sources.json`에 기록**한다. 추측한 URL을 쓰지 않는다.
- 경기 일정·결과·점수·순위는 **반드시 공식 사이트 값**을 쓴다. 기사와 공식 값이 다르면 공식 값을 쓰고 기사에는 손대지 않는다.

### 2.2 유튜브 (하이라이트 중점)
- 1순위: TGL 공식 유튜브 채널, WTGL 공식 채널(있으면)
- 2순위: 중계사 공식 채널(ESPN 등), PGA TOUR / LPGA 공식 채널
- 개인·비공식 재업로드 채널은 **수집 금지**.
- 수집 항목: 경기 하이라이트, 풀매치 다시보기, 주요 샷 클립, 인터뷰.

### 2.3 스포츠 기사 (중점)
- 허용 매체 예: ESPN, Golf Channel/GolfChannel.com, Golf Digest, Golf.com, Golfweek, PGATOUR.com, LPGA.com, AP, Reuters, The Athletic, Sports Illustrated, 국내 스포츠 매체(골프 전문지·스포츠지).
- 금지: 출처 불명 블로그, 콘텐츠팜, AI 생성 집계 사이트, 페이월로 본문이 전혀 확인 안 되는 링크(제목만 보고 요약 금지).
- 기사 요약은 **본문을 확인한 내용으로만** 쓴다. 확인 못 하면 요약 대신 `summary_ko: null`.

---

## 3. 기능 요구사항

### F1. 오늘의 상태 (최상단 배너)
- 날짜(KST) + 리그별 상태를 표시.
- 상태값: `match_day`(오늘/어젯밤 경기 있음), `no_match`(경기 없음), `off_season`(시즌 아님).
- **경기가 없으면 반드시 문구로 표시**: 
  - `no_match`: "오늘은 TGL 경기가 없습니다. 다음 경기: 1월 6일(화) 09:00 KST — Team A vs Team B"
  - `off_season`: "현재 WTGL 시즌이 아닙니다. 시즌 개막 예정: (공식 발표 기준, 미정이면 '미정')"
- 기준 시간대: 미국 동부 저녁 경기 = 한국 다음 날 오전. **"오늘" 판정은 직전 24시간(전날 07:00 ~ 당일 07:00 KST)에 종료된 경기**를 기준으로 한다.

### F2. 경기 결과 카드
- 리그, 날짜(KST·현지 둘 다), 대진, 최종 스코어, 승자, 매치 포인트, 공식 결과 링크, 관련 하이라이트 영상(있으면), 관련 기사 수.
- 경기 진행 중/연기/취소 상태도 표시.

### F3. 하이라이트 영상
- 썸네일 그리드. 클릭 시 **유튜브 lite-embed**(썸네일 먼저, 클릭 후 iframe 로드)로 재생 → 모바일 데이터·속도 절약.
- 썸네일은 `https://i.ytimg.com/vi/{id}/hqdefault.jpg` 사용(직접 다운로드 저장 금지).

### F4. 주요 기사
- 카드: 매체명, 원문 제목, 한국어 요약, 게시일, 리그 태그, 원문 링크(새 탭).
- 이미지: 기사 이미지는 **핫링크·저장 금지**. 매체 파비콘 또는 리그 로고 대신 아이콘 사용.

### F5. 공식 사이트 스크린샷
- 매일 공식 사이트 주요 페이지를 Playwright(헤드리스 Chromium)로 캡처해 사이트에 표시.
- 대상(존재하는 페이지만): TGL 홈, TGL 일정/결과, TGL 순위, WTGL 홈, WTGL 일정/결과.
- 규격: 데스크톱 뷰포트 1280×800, **상단 1화면만(full-page 아님)**, WebP 품질 70, 장당 300KB 이하.
- 쿠키 배너·팝업은 닫기 시도 후 캡처. 실패해도 캡처는 저장하고 `notes`에 기록.
- 저장 경로: `assets/screenshots/YYYY-MM-DD/{league}-{page}.webp`
- 각 스크린샷 아래에 "출처: TGL 공식 사이트, 캡처 시각 HH:MM KST" + 원본 링크 표기.
- 용량 관리: 스크린샷은 **최근 30일만 보관**, 그 이전은 매주 월요일에 삭제(데이터 기록에서도 `screenshot: null` 처리하지 말고 `archived: true` 표시).

### F6. 누적 아카이브 (하루 만에 사라지지 않음)
- 모든 기사·영상·경기 결과는 **추가만(append-only)**. 기존 항목 삭제 금지.
- 중복 제거: 기사·영상은 정규화 URL(쿼리스트링 `utm_*` 등 제거) 기준, 영상은 YouTube video ID 기준.
- 아카이브 화면: 날짜 역순, 월별 그룹, 필터(리그: 전체/TGL/WTGL, 유형: 경기/영상/기사, 시즌), 키워드 검색(클라이언트 측).
- 페이지 성능: 데이터는 **월별 파일로 분할**(§4) 후 필요한 달만 로드.

### F7. 시즌 정보
- 순위표(공식 값), 팀 목록, 다음 경기 3개.

### F9. 한/영 언어 토글 (영어 학습용)
- 헤더 최상단에 `한국어 | English` 토글. 기본값 한국어, 선택은 localStorage에 저장(실패해도 한국어로 정상 표시).
- 전환 범위: UI 라벨·버튼·빈 상태 문구·상태 배너 문구·요약 전체. 기사/영상 **원문 제목은 그대로**(이미 영어).
- 페이지 새로고침 없이 즉시 전환, `<html lang>`도 함께 변경.
- **영어 문체 규칙 (사용자가 영어 학습 중)**:
  - 쉬운 일상 영어, 중학교~고등학교 수준(CEFR B1). 한 문장 15단어 이내, 문장당 내용 1개.
  - 관용구·속어·은어·어려운 단어 금지(예: `clinched` → `won`, `edged out` → `beat by a small margin`, `walk-off` → `won on the last hole`).
  - 능동태·현재/과거 단순 시제 위주. 골프 용어(birdie, par, match play 등)는 써도 되지만 리그 고유 규칙 용어는 짧게 풀어 쓴다.
  - 한국어 요약을 직역하지 말고, 같은 내용을 자연스러운 쉬운 영어로 쓴다.
- **오늘의 단어**: 영어 모드에서 각 기사 카드 아래에 `vocab` 1~3개를 작은 글씨로 표시(`word — 한국어 뜻`). 기사 요약에 실제로 쓰인 단어만.

### F8. 갱신 정보
- 푸터에 "마지막 갱신: YYYY-MM-DD HH:MM KST", 실패 시 "오늘 갱신 실패 — 어제 데이터 표시 중".

---

## 4. 데이터 구조

모든 데이터는 `data/` 아래 JSON. 시간은 ISO 8601, 타임존 포함(`+09:00` 또는 `Z`).

```
data/
  status.json            # 오늘 상태(매일 덮어씀)
  standings.json         # 최신 순위(매일 덮어씀)
  schedule.json          # 시즌 일정 전체(매일 덮어씀)
  index.json             # 월별 파일 목록 + 항목 수
  archive/
    2026-11.json         # 해당 월 누적 항목(append-only)
    2026-12.json
config/
  sources.json           # 공식 URL, 허용 유튜브 채널 ID, 허용 매체 도메인
```

### 4.1 `status.json`
```json
{
  "updated_at": "2026-12-01T07:03:00+09:00",
  "run_ok": true,
  "leagues": {
    "TGL":  { "state": "match_day", "message_ko": "...", "message_en": "...", "next_match": { "date_kst": "...", "home": "...", "away": "...", "official_url": "..." } },
    "WTGL": { "state": "off_season", "message_ko": "...", "message_en": "...", "next_match": null }
  },
  "today_item_ids": ["..."],
  "screenshots": [ { "league": "TGL", "page": "home", "path": "assets/screenshots/2026-12-01/tgl-home.webp", "source_url": "...", "captured_at": "...", "notes": null } ]
}
```

### 4.2 아카이브 항목 (`archive/YYYY-MM.json` = `{ "month": "2026-12", "items": [ ... ] }`)
| 필드 | 타입 | 필수 | 설명 |
|---|---|---|---|
| `id` | string | ✔ | `match-{league}-{date}-{slug}` / `yt-{videoId}` / `art-{sha1(url) 앞 12자}` |
| `type` | `match` \| `video` \| `article` | ✔ | |
| `league` | `TGL` \| `WTGL` | ✔ | |
| `season` | string | ✔ | 예: `2026-27` |
| `title` | string | ✔ | 원문 제목 |
| `summary_ko` | string \| null | ✔ | 1~2문장, 본문 확인한 경우만 |
| `summary_en` | string \| null | ✔ | F9 문체 규칙을 따르는 쉬운 영어 요약. `summary_ko`가 null이면 null |
| `vocab` | array \| null | article만 | `[{ "word": "...", "meaning_ko": "..." }]` 최대 3개, `summary_en`에 쓰인 단어만 |
| `source_name` | string | ✔ | 매체/채널명 |
| `source_url` | string(URL) | ✔ | 정규화된 최종 URL |
| `published_at` | datetime | ✔ | 원 게시 시각 |
| `collected_at` | datetime | ✔ | 수집 시각 |
| `match_ref` | string \| null | ✔ | 관련 경기 `id` |
| `video_id` | string | video만 | YouTube ID |
| `match` | object | match만 | `{ home, away, score_home, score_away, winner, status, official_url, venue }` |

- **JSON Schema 파일**은 Antigravity가 위 표대로 `schema/status.schema.json`, `schema/archive.schema.json`으로 작성한다(Claude 검토 대상).

---

## 5. UI / 디자인 요구사항

### 5.1 정보 구조 (단일 페이지 + 해시 라우팅)
1. 헤더: 사이트명, 리그 토글(전체/TGL/WTGL)
2. 오늘의 상태 배너 (F1)
3. 최근 경기 결과 (F2)
4. 하이라이트 영상 (F3)
5. 주요 기사 (F4)
6. 공식 사이트 스크린샷 (F5) — 가로 스와이프 캐러셀
7. 순위·다음 경기 (F7)
8. `#archive` 아카이브 (F6)
9. 푸터 (F8)

### 5.2 반응형
- 모바일 우선. 브레이크포인트: `<600px` 1열, `600–1024px` 2열, `>1024px` 3열.
- 최소 터치 영역 44×44px, 본문 16px 이상, 좌우 여백 16px, 가로 스크롤 금지.
- 다크 모드: `prefers-color-scheme` 자동 대응.

### 5.3 디자인 방향 (Antigravity 재량, 아래 원칙만 준수)
- 테크·스포츠 느낌의 깔끔한 다크 기본 톤, 리그별 포인트 컬러 1개씩(TGL / WTGL 구분).
- 공식 로고는 **사용하지 않는다**(상표). 텍스트 라벨/자체 아이콘으로 리그 구분.
- 빈 상태(경기 없음, 영상 0개, 기사 0개)마다 전용 안내 문구 디자인.

### 5.4 기술 제약
- 정적 사이트: 순수 HTML/CSS/Vanilla JS. 빌드 도구·프레임워크 없음.
- 외부 런타임 의존성 최소화(폰트는 시스템 폰트 우선).
- 초기 로드: `status.json` + 최근 1개월 아카이브만. 첫 화면 2초 이내(모바일 4G 기준).
- 접근성: 이미지 `alt`, 색 대비 WCAG AA.

---

## 6. 일일 파이프라인 (자동, 07:00 KST)

### 6.1 구성 파일 (Antigravity가 구현)
| 파일 | 역할 |
|---|---|
| `scripts/run_daily.ps1` | 전체 오케스트레이션 + 로그(`logs/YYYY-MM-DD.log`, git 제외) |
| `scripts/agy_prompt.md` | `agy -p`에 넘기는 일일 리서치 지시문 |
| `scripts/screenshot.py` | Playwright 캡처(F5 규격) |
| `scripts/validate.py` | 스키마 검증 + 링크 검사 + 누적 규칙 검사. `--check`는 요약만 출력 |
| `scripts/register_task.ps1` | Windows 작업 스케줄러 등록(매일 07:00, 로그온 여부 무관, 놓친 실행 즉시 실행) |

### 6.2 실행 순서
1. `git pull --rebase origin main`
2. `python scripts/screenshot.py` → 오늘 스크린샷 저장
3. `agy -p (scripts/agy_prompt.md 내용)` → 공식 사이트 확인 → 유튜브·기사 검색 → `status.json`, `standings.json`, `schedule.json` 갱신, 해당 월 `archive` 파일에 **신규 항목만 추가**, `index.json` 갱신
4. `python scripts/validate.py`
5. 실패 시: 오류 목록을 `agy -p`에 전달해 수정 → 재검증 (최대 2회)
6. 통과 시: `git add data assets/screenshots` → `git commit -m "chore: daily TGL/WTGL update YYYY-MM-DD"` → `git push origin main`
7. 최종 실패 시: 데이터 변경 되돌리고(`git checkout -- data`) `status.json`에 `run_ok:false`만 기록해 push, 로그 남김

### 6.3 `validate.py` 검사 항목
- 스키마 적합성(status, archive 전체)
- **누적 규칙**: 직전 커밋 대비 archive 항목 수가 줄어들거나 기존 `id`가 사라지면 FAIL
- 중복 `id`/`source_url` FAIL
- 모든 `source_url` HTTP 검사: 리다이렉트는 최종 URL로 교체, 404/410 FAIL, 403/429(봇 차단)는 WARN
- 유튜브: oEmbed(`https://www.youtube.com/oembed?url=...`)로 존재 확인, 채널이 `config/sources.json` 허용 목록에 있는지 확인
- 기사 도메인이 허용 목록에 있는지(없으면 WARN)
- 스크린샷 파일 존재·용량(≤300KB)
- `--check` 출력 형식(Claude가 읽음, **20줄 이내**):
  ```
  RESULT: PASS|FAIL
  updated_at: ...
  TGL: match_day | WTGL: off_season
  new_items: video 3, article 5, match 1 | total: 214
  errors: (최대 10줄)
  warnings: (개수만)
  ```

### 6.4 `agy_prompt.md` 필수 지시 내용
- 공식 사이트를 먼저 확인해 오늘 상태(F1 규칙) 판정.
- 경기 없음/오프시즌이어도 **최근 7일 내 관련 기사·영상(트레이드, 선수 합류, 시즌 발표 등)** 은 수집.
- 검색 범위: 직전 수집 이후 ~ 현재. 이미 있는 URL/영상 ID는 건너뜀.
- 하루 목표: 영상 최대 10, 기사 최대 10 (경기일은 영상 우선).
- 허용 출처 외 수집 금지, 추측·창작 금지, 확인 불가 시 `null`.
- 기존 아카이브 항목 수정·삭제 금지(오탈자 포함). 오류 발견 시 `REPORT.md`에 기록만.
- 신규 항목마다 `summary_ko`와 `summary_en`(F9 문체 규칙)을 함께 작성하고, 기사는 `vocab`도 작성.

---

## 7. 저장소 / 배포

- GitHub 저장소: 신규 생성(이름 제안: `tgl-highlights`), 공개(Pages 무료). 사용자 GitHub 계정 `Crimsontiger84`.
- Pages 소스: `main` / 루트. `.nojekyll` 포함.
- `.gitignore`: `logs/`, `__pycache__/`, `.venv/`, `node_modules/`
- 인증: 로컬 git 자격 증명(Git Credential Manager) 사용. 토큰을 파일에 저장하지 않는다.

---

## 8. 법적·윤리 원칙
- 영상은 유튜브 임베드만(다운로드·재호스팅 금지).
- 기사는 제목 + 자체 요약 + 링크만. 본문 복사 금지.
- 스크린샷은 출처·캡처 시각 명시, 상단 1화면만, 30일 보관.
- 공식 로고·선수 사진 파일 저장 금지.
- `robots.txt`가 금지하는 경로는 스크린샷·스크래핑하지 않는다.

---

## 9. 첫 빌드 범위 (Antigravity 앱)
1. `config/sources.json` 작성 — TGL/WTGL 공식 URL·유튜브 채널 ID 실제 확인
2. `schema/*.json` 작성
3. UI(`index.html`, `assets/css`, `assets/js`) — 샘플 데이터로 모든 상태(경기일/경기 없음/오프시즌/빈 목록/갱신 실패) 확인 가능하게
4. `scripts/*` 구현 및 1회 수동 실행 성공
5. 지난 시즌 주요 경기 하이라이트·기사 **백필**(TGL 최근 시즌 전체 경기 결과 + 경기당 영상 1~2, 기사 1~2)
6. GitHub 저장소 생성·Pages 활성화·작업 스케줄러 등록
7. `REPORT.md`에 결과 요약(공식 URL 확인 결과, 미해결 이슈, "결정 필요" 항목) 작성

### 완료 정의 (DoD)
- [ ] `python scripts/validate.py --check` → `RESULT: PASS`
- [ ] 공개 URL에서 모바일(375px)·데스크톱 정상 표시
- [ ] 경기 없음/오프시즌 문구가 실제 상태에 맞게 표시
- [ ] 작업 스케줄러에 07:00 작업 등록, 다음 실행 시각 확인
- [ ] 2일 연속 자동 실행 후 아카이브 항목이 누적됨(감소 없음)
