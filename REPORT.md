STATUS: DONE
site_url: https://crimsontiger84.github.io/tgl-highlights/
official_urls: TGL=https://tglgolf.com (/schedule,/results,/standings,/teams,/news/latest), WTGL=https://wtglgolf.com (/schedule,/results,/standings,/teams,/news), YouTube=@TGL (UCgk93lGsVvGQrcQ-GHvh9uw, 공용)
validate: PASS (total 95: match 25, video 40, article 30 | errors 0, warnings 0)
scheduler: registered (TGL-WTGL-Daily-Update), next run 2026-12-01 07:00:00 KST (Interactive mode, StartWhenAvailable)
decisions_needed:
- 작업 스케줄러 S4U(로그온 여부 무관) 등록 시 Access Denied로 Interactive 모드로 폴백됨. 로그아웃 상태에서도 07:00 실행이 필요하면 관리자 권한 PowerShell에서 `scripts/register_task.ps1` 재실행 여부 결정 필요
- 초기 백필 기사 30건은 본문 확인이 확실한 공식 사이트(TGL.com/WTGL.com) 기사 중심으로 구성함. 일일 수집 시 외부 스포츠 매체(ESPN/LPGA.com/Golf Digest 등) 목표 비율 지정 여부 확인 필요
- `scripts/run_daily.ps1`의 무인 실행을 위해 `agy -p --dangerously-skip-permissions --disable-slash-commands` 옵션을 사용함. 권한 정책 유지 여부 확인 필요
issues:
- DoD 마지막 항목("2일 연속 자동 실행 후 아카이브 누적")은 2026-12-01~12-02 07:00 KST 스케줄 실행 이후 검증 예정
- `tglgolf.com/news`는 404이며 실제 공식 뉴스 경로는 `https://tglgolf.com/news/latest`로 확인해 `config/sources.json`에 반영함
- YouTube `@WTGL` 핸들은 무관한 채널(West Texas Golf Lounge)로 확인되어 제외하고, `wtglgolf.com` 공식 링크 기준 `@TGL`(UCgk93lGsVvGQrcQ-GHvh9uw)을 공용 공식 채널로 등록함
- UI 상태별 미리보기 검증 지원: `?preview=match_day|no_match|off_season|empty|fail` 쿼리 파라미터로 5개 상태 즉시 확인 가능
