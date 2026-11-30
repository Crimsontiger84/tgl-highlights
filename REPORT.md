STATUS: DONE
task: #2
validate: PASS (total 95: match 25, video 40, article 30 | external_ratio: 0/0 | errors: 0, warnings: 0)
daily_runs: 12-01 pending (scheduled 2026-12-01 07:00 KST), 12-02 pending (scheduled 2026-12-02 07:00 KST)
external_ratio: 12-01 pending, 12-02 pending
guard: PASS (isolated clone test: clean tree exit 0; unauthorized [M index.html, ?? _guard_test_untracked.tmp] detected, reverted, exit 2)
i18n: 토글 동작 OK (무새로고침 전환·html lang·localStorage 저장/실패 폴백·오늘의 단어 표시·375px 오버플로 0), summary_en 백필 95/95 (article vocab 30/30, status message_en 2/2, 최대 문장 길이 15단어)
sample_en:
- [art-0638fcdcd269] "Motor City beat Atlanta 7-6 to become the first team in the WTGL playoffs. Three playoff spots are still open for the other teams." (vocab: become — ~가 되다, still — 여전히/아직, open — 열려 있는/남아 있는)
- [art-41fd53674412] "Golf legend Annika Sorenstam designed a new par-3 hole called SOS. The design takes inspiration from a famous Swedish ship." (vocab: legend — 전설적인 인물, designed — 설계했다, inspiration — 영감)
issues:
- 현재 시각(2026-11-30 21:42 KST) 기준 12-01, 12-02 07:00 KST 자동 실행은 도래 전으로 pending
- 작업 스케줄러 확인 완료: Interactive, WakeToRun=True, RunOnlyIfNetworkAvailable=True, StartWhenAvailable=True, DisallowStartIfOnBatteries=False, StopIfGoingOnBatteries=False, NextRunTime=2026-12-01 07:00:00
- 규칙에 따라 CLAUDE.md/PRD.md/TASKS.md 미수정 및 git commit/push 미수행 (Claude 검토 후 배포 대기)
task#3: DONE, version=c894b6bc
task#4: DONE, version=00c4afac
