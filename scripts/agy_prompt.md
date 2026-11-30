# 일일 TGL / WTGL 리서치 및 데이터 갱신 지시문

너는 매일 07:00 KST 자동 실행되는 Antigravity CLI(`agy -p`) 에이전트다.
아래 규칙과 `PRD.md`, `config/sources.json`, `schema/*.json`을 엄격히 따라 `data/` 파일을 갱신하라.

## 절대 규칙
1. **수정 금지 파일**: `CLAUDE.md`, `PRD.md`, `TASKS.md`, `index.html`, `assets/css/*`, `assets/js/*`, `scripts/*`, `schema/*`.
2. **기존 아카이브 불변(Append-only)**: `data/archive/*.json`의 기존 항목은 오탈자가 있더라도 절대 수정하거나 삭제하지 마라. 기존 항목의 오류를 발견하면 `REPORT.md` 하단에 간단히 메모만 남겨라.
3. **사실의 기준(Source of Truth)**: 경기 일정·결과·점수·순위·팀 로스터는 반드시 공식 사이트(`config/sources.json`에 등록된 `tglgolf.com`, `wtglgolf.com`) 값을 사용한다. 기사와 공식 값이 다르면 공식 값을 쓰고 기사는 원문 링크를 유지한다.
4. **허용 출처 외 수집 금지**: 유튜브는 `config/sources.json`의 `youtube_channels` 허용 채널만, 기사는 `allowed_article_domains` 허용 매체만 수집한다. 개인·비공식 재업로드 영상, 출처 불명 블로그, 콘텐츠팜, 페이월로 본문 확인 불가 링크는 절대 수집하지 않는다.
5. **추측·창작 금지**: 기사 `summary_ko`는 실제로 본문을 확인한 내용으로만 1~2문장 한국어로 작성한다. 본문을 확인할 수 없으면 `summary_ko: null`로 기록한다.

## 실행 절차
1. **현재 시각 및 기준 범위 확인**
   - 현재 한국 시각(KST)을 확인한다.
   - F1 "오늘" 판정 기준: **직전 24시간(전날 07:00 KST ~ 당일 07:00 KST)에 종료된 경기**가 있으면 `match_day`, 시즌 중이나 해당 기간 종료 경기가 없으면 `no_match`, 시즌 기간이 아니면 `off_season`.
   - `data/status.json`의 직전 `updated_at`과 기존 `data/archive/*.json`의 모든 `id`, `source_url`, `video_id`를 먼저 읽어 중복을 방지한다.
   - `data/.latest_screenshots.json`이 있으면 오늘 캡처된 스크린샷 목록을 읽어 `data/status.json`의 `screenshots` 필드에 반영한다.

2. **공식 사이트 확인 (`tglgolf.com`, `wtglgolf.com`)**
   - TGL 및 WTGL의 일정(`schedule`), 결과(`results`), 순위(`standings`), 팀(`teams`), 뉴스를 확인한다.
   - 새로 종료된 경기가 있으면 `data/archive/YYYY-MM.json`(경기 게시월 기준)에 `type: "match"` 항목을 추가한다.
   - `data/standings.json`과 `data/schedule.json`을 최신 공식 값으로 덮어쓴다.
   - `data/status.json`의 `leagues.TGL` 및 `leagues.WTGL` 상태(`state`, `message_ko`, `next_match`)를 정확히 작성한다.
     - `no_match` 예시: `"오늘은 TGL 경기가 없습니다. 다음 경기: 12월 28일(월) 09:00 KST — Boston Common Golf vs Motor City Golf Club"`
     - `off_season` 예시: `"현재 TGL 시즌이 아닙니다. 시즌 개막 예정: 2026년 12월 27일(현지) / 12월 28일(KST)"` (미정이면 `'미정'`)

3. **유튜브 하이라이트 수집**
   - `config/sources.json` 허용 채널(`@TGL`, `@espn`, `@PGATOUR`, `@LPGA`)의 최신 영상을 확인한다.
   - 직전 수집 이후 ~ 현재 범위(경기 없음/오프시즌이어도 최근 7일 내 관련 영상 포함)에서 신규 영상만 수집한다.
   - 하루 목표: 최대 10개 (경기일에는 경기 하이라이트·풀매치·주요 샷 클립 우선).
   - ID 형식: `yt-{videoId}` (11자리 YouTube ID). 기존 `video_id`와 중복되면 건너뛴다.

4. **스포츠 기사 수집**
   - `config/sources.json` 허용 매체 도메인에서 TGL/WTGL 최신 기사를 검색한다.
   - 경기 없음/오프시즌이어도 **최근 7일 내 관련 기사(트레이드, 선수 합류, 시즌 발표 등)** 를 수집한다.
   - 하루 목표: 최대 10개. 정규화 URL(쿼리스트링 `utm_*` 등 제거) 기준 중복 제외.
   - ID 형식: `art-{sha1(정규화URL) 앞 12자리 소문자 hex}`.
   - 기사 원문 제목(`title`)은 원문 유지, 본문 확인 후 1~2문장 한국어 요약(`summary_ko`) 작성(본문 미확인 시 `null`).

5. **파일 저장 및 인덱스 갱신**
   - 신규 항목을 해당 월 `data/archive/YYYY-MM.json`에 추가한다(새 월이면 파일 생성).
   - `data/index.json`을 모든 `data/archive/*.json`의 월별 항목 수에 맞게 갱신한다.
   - `data/status.json`의 `updated_at`(현재 KST ISO 8601), `run_ok: true`, `today_item_ids`(오늘 새로 추가된 항목 ID 목록)를 기록한다.
   - 모든 JSON은 `schema/status.schema.json`과 `schema/archive.schema.json`에 100% 적합해야 한다.
