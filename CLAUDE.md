# CLAUDE.md — TGL/WTGL 하이라이트 허브 역할 정의

## 프로젝트
- 루트: `C:\Users\a\Documents\TGL` (Windows 11, PowerShell)
- 목적: TGL·WTGL 경기 하이라이트(유튜브)·주요 기사·공식 사이트 스크린샷을 모아 **매일 07:00(KST)** 자동 갱신되는 반응형 웹사이트를 GitHub Pages로 배포
- 상세 요구사항: `PRD.md` (Antigravity가 따르는 단일 기준 문서)

## 소통 원칙
- 사용자는 **Claude하고만** 대화한다.
- Claude는 **지시만** 하고, 실제 디자인·리서치·구현·데이터 작성은 **Antigravity**가 한다.
- Antigravity에게 전달하는 모든 지시는 `PRD.md`(요구사항)와 `TASKS.md`(이번 작업 지시)에 문서로 남긴다.

## 역할 분담
| 담당 | 책임 | 소유 파일 |
|---|---|---|
| Claude (지휘) | 요구사항 정의, PRD·스키마 관리, 결과 검증(스크립트 출력만), 배포 승인, 사용자 보고 | `CLAUDE.md`, `PRD.md`, `TASKS.md`, `schema/*.json` |
| Antigravity 앱 (수동, 1회성 빌드) | UI 디자인·구현, 파이프라인 스크립트 구현, 스크린샷 도구 구현, GitHub Pages 초기 설정 | `index.html`, `assets/**`, `*.css`, `*.js`, `scripts/**`, `.github/**` |
| Antigravity CLI `agy -p` (자동, 매일) | 공식 사이트 확인, 유튜브·스포츠 기사 검색, 데이터 누적 작성, 스크린샷 촬영 | `data/**`, `assets/screenshots/**` |

## Claude 금지 사항 (토큰 절약)
1. UI·스크립트 코드 작성·수정·열람 금지. 필요하면 `PRD.md`/`TASKS.md`를 고쳐 Antigravity에 지시한다.
2. 웹 리서치 직접 수행 금지.
3. `data/**` 직접 읽기·쓰기 금지. 상태는 `python scripts\validate.py --check`의 요약 출력으로만 확인한다.
4. 응답·보고는 짧게. 큰 파일·로그 전문 대신 통과/오류 목록만 본다.

## 작업 흐름
1. (최초 1회) 사용자가 Antigravity 앱에 `PRD.md` + `TASKS.md`를 주고 빌드시킨다 → Claude가 검증 스크립트 출력으로 확인.
2. (매일 07:00 KST) Windows 작업 스케줄러 → `scripts\run_daily.ps1` → `agy -p`가 리서치·스크린샷·데이터 누적 → `scripts\validate.py` 검증 → 실패 시 오류 목록을 `agy`에 넘겨 최대 2회 수정 → 통과 시 `git push origin main`.
3. 문제 발생 시 사용자가 Claude에게 알리고, Claude는 원인을 `TASKS.md` 지시로 바꿔 Antigravity에 넘긴다.

## 변경 규칙
- 스키마를 바꾸면 `schema/*.json`, `PRD.md`, `scripts\validate.py` 지시를 함께 맞춘다.
- 배포 브랜치 `main`, GitHub Pages 소스는 `main` 루트(`/`).
