(() => {
  "use strict";

  const I18N = {
    ko: {
      skipLink: "본문으로 바로가기",
      headerTopNote: "매일 07:00 KST 자동 갱신",
      brandHomeAria: "TGL · WTGL Daily 홈",
      navAria: "화면 전환",
      navToday: "오늘",
      navArchive: "아카이브",
      leagueFilterAria: "리그 필터",
      leagueAll: "전체",
      themeToLight: "라이트 모드로 전환",
      themeToDark: "다크 모드로 전환",
      themeTitle: "라이트/다크 테마 전환",
      headingStatus: "오늘의 상태",
      loading: "불러오는 중...",
      headingMatches: "최근 경기 결과",
      headingVideos: "하이라이트 영상",
      headingArticles: "주요 기사",
      headingScreenshots: "공식 사이트 스냅샷",
      shotPrevAria: "이전 스크린샷",
      shotNextAria: "다음 스크린샷",
      shotTrackAria: "공식 사이트 스크린샷 캐러셀",
      headingSeason: "시즌 정보",
      panelStandings: "순위표",
      panelUpcoming: "다음 경기",
      panelTeams: "참가 팀 & 로스터",
      headingArchive: "누적 아카이브",
      archiveFiltersAria: "아카이브 필터",
      searchLabel: "키워드 검색",
      searchPlaceholder: "팀, 선수, 제목, 매체 검색...",
      typeGroupAria: "콘텐츠 유형",
      typeAll: "전체",
      typeMatch: "경기",
      typeVideo: "영상",
      typeArticle: "기사",
      seasonSelectLabel: "시즌 선택",
      allSeasons: "모든 시즌",
      seasonOption: (s) => `${s} 시즌`,
      monthsNavAria: "월별 데이터 선택",
      loadMoreFallback: "이전 달 더 불러오기",
      loadMoreMonth: (m) => `${m} 아카이브 더 불러오기`,
      lightboxAria: "스크린샷 확대 보기",
      closeAria: "닫기",
      checkingUpdated: "갱신 시각 확인 중...",
      footerNote:
        "경기 일정·결과·순위는 TGL 및 WTGL 공식 사이트 기준입니다. 본 사이트는 개인 열람용 비공식 허브이며 공식 로고를 사용하지 않습니다.",
      loadFailFooter: "데이터를 불러오지 못했습니다.",
      lastUpdated: (t) => `마지막 갱신: ${t}`,
      runFailAlert: "오늘 갱신 실패 — 어제 데이터 표시 중입니다. 로그 및 검증 상태를 확인하세요.",
      runFailFooter: (t) => `오늘 갱신 실패 — 어제 데이터 표시 중 (시도 시각: ${t})`,
      statusLoadErrTitle: "상태 정보를 불러올 수 없습니다.",
      statusLoadErrBody: "잠시 후 다시 시도하세요.",
      initErrTitle: "데이터를 불러오는 중 오류가 발생했습니다.",
      initErrBody: "네트워크 상태를 확인한 뒤 새로고침하세요.",
      nextMatchLabel: "다음 경기",
      officialSchedule: "공식 일정",
      localTimeLabel: "현지",
      matchPointsLabel: "매치 포인트",
      relatedCounts: (a, v) => `관련 기사 ${a}건 · 영상 ${v}건`,
      watchHighlights: "하이라이트 보기",
      officialResult: "공식 결과",
      videoPlayAria: (t) => `${t} 재생`,
      videoThumbAlt: (t) => `${t} 유튜브 썸네일`,
      videoEmptySummary: "공식 유튜브 하이라이트 영상입니다.",
      articleEmptySummary: "본문 요약이 제공되지 않은 기사입니다. 원문 링크에서 확인하세요.",
      readOriginal: "원문 보기",
      emptyMatchesTitle: "최근 경기 결과가 없습니다.",
      emptyMatchesBody: "새로운 경기가 종료되면 공식 기록이 자동으로 반영됩니다.",
      emptyVideosTitle: "등록된 하이라이트 영상이 없습니다.",
      emptyVideosBody: "공식 채널에 새 영상이 올라오면 매일 07:00 KST에 업데이트됩니다.",
      emptyArticlesTitle: "수집된 주요 기사가 없습니다.",
      emptyArticlesBody: "주요 골프·스포츠 매체의 신규 기사가 올라오면 이곳에 요약됩니다.",
      emptyShotsTitle: "표시할 공식 사이트 스냅샷이 없습니다.",
      emptyShotsBody: "매일 07:00 KST 자동 캡처 시 최신 화면이 등록됩니다.",
      shotCaption: (lg, time) => `출처: ${lg} 공식 사이트, 캡처 시각 ${time}`,
      shotAlt: (lg, page) => `${lg} 공식 사이트 ${page} 화면`,
      shotArchived: "보관 기간(30일)이 지나 이미지가 아카이브 처리되었습니다.",
      shotNotePrefix: "참고",
      openOfficialPage: "공식 페이지 열기",
      standingsCols: ["#", "팀", "경기", "승", "패", "연장패", "승점", "홀승"],
      emptyStandingsTitle: "순위 정보가 없습니다.",
      emptyStandingsBody: "시즌 시작 후 공식 순위표가 표시됩니다.",
      matchInfo: "경기 정보",
      emptyUpcomingTitle: "예정된 다음 경기가 없습니다.",
      emptyUpcomingBody: "공식 일정이 발표되면 자동으로 표시됩니다.",
      emptyTeamsTitle: "팀 목록 정보가 없습니다.",
      itemCount: (n) => `${n}건`,
      emptyArchiveTitle: "조건에 맞는 아카이브 항목이 없습니다.",
      emptyArchiveBody: "필터를 변경하거나 이전 달 데이터를 더 불러와 보세요.",
      otherGroup: "기타",
      previewLabel: "미리보기 모드",
      previewMatchDay: "경기일",
      previewNoMatch: "경기 없음",
      previewOffSeason: "오프시즌",
      previewEmpty: "빈 목록",
      previewFail: "갱신 실패",
      previewLive: "실제 데이터",
      stateLabels: {
        match_day: "경기일",
        no_match: "경기 없음",
        off_season: "오프시즌",
      },
      matchStatusLabels: {
        final: "종료",
        final_ot: "연장 종료",
        live: "진행 중",
        scheduled: "예정",
        postponed: "연기",
        cancelled: "취소",
      },
      pageLabels: {
        home: "홈",
        schedule: "일정",
        results: "결과",
        standings: "순위",
        teams: "팀",
        news: "뉴스",
      },
    },
    en: {
      skipLink: "Skip to main content",
      headerTopNote: "Daily 07:00 KST",
      brandHomeAria: "TGL · WTGL Daily Home",
      navAria: "View navigation",
      navToday: "Today",
      navArchive: "Archive",
      leagueFilterAria: "League filter",
      leagueAll: "All",
      themeToLight: "Switch to light mode",
      themeToDark: "Switch to dark mode",
      themeTitle: "Toggle light/dark theme",
      headingStatus: "Today's Status",
      loading: "Loading...",
      headingMatches: "Recent Results",
      headingVideos: "Highlight Videos",
      headingArticles: "Top Articles",
      headingScreenshots: "Official Site Snapshots",
      shotPrevAria: "Previous snapshot",
      shotNextAria: "Next snapshot",
      shotTrackAria: "Official site snapshots carousel",
      headingSeason: "Season Info",
      panelStandings: "Standings",
      panelUpcoming: "Upcoming Matches",
      panelTeams: "Teams & Rosters",
      headingArchive: "Archive",
      archiveFiltersAria: "Archive filters",
      searchLabel: "Keyword search",
      searchPlaceholder: "Search teams, players, titles, sources...",
      typeGroupAria: "Content type",
      typeAll: "All",
      typeMatch: "Matches",
      typeVideo: "Videos",
      typeArticle: "Articles",
      seasonSelectLabel: "Select season",
      allSeasons: "All Seasons",
      seasonOption: (s) => `${s} Season`,
      monthsNavAria: "Select month",
      loadMoreFallback: "Load earlier month",
      loadMoreMonth: (m) => `Load ${m} Archive`,
      lightboxAria: "Enlarged snapshot view",
      closeAria: "Close",
      checkingUpdated: "Checking last update...",
      footerNote:
        "Schedules, results, and standings follow official TGL and WTGL sites. This is an unofficial personal hub and does not use official logos.",
      loadFailFooter: "Failed to load data.",
      lastUpdated: (t) => `Last updated: ${t}`,
      runFailAlert: "Today's update failed — showing yesterday's data. Please check the logs.",
      runFailFooter: (t) => `Today's update failed — showing yesterday's data (Attempt: ${t})`,
      statusLoadErrTitle: "Could not load status data.",
      statusLoadErrBody: "Please try again later.",
      initErrTitle: "An error occurred while loading data.",
      initErrBody: "Check your network connection and refresh.",
      nextMatchLabel: "Next match",
      officialSchedule: "Official Schedule",
      localTimeLabel: "Local",
      matchPointsLabel: "Match points",
      relatedCounts: (a, v) =>
        `${a} ${a === 1 ? "article" : "articles"} · ${v} ${v === 1 ? "video" : "videos"}`,
      watchHighlights: "Watch Highlights",
      officialResult: "Official Result",
      videoPlayAria: (t) => `Play ${t}`,
      videoThumbAlt: (t) => `${t} YouTube thumbnail`,
      videoEmptySummary: "Official YouTube highlight video.",
      articleEmptySummary: "No summary available. Read the full article at the source link.",
      readOriginal: "Read Article",
      emptyMatchesTitle: "No recent match results.",
      emptyMatchesBody: "Official results will appear automatically after matches finish.",
      emptyVideosTitle: "No highlight videos yet.",
      emptyVideosBody: "New official videos are added daily at 07:00 KST.",
      emptyArticlesTitle: "No articles collected yet.",
      emptyArticlesBody: "Summaries from major golf and sports outlets will appear here.",
      emptyShotsTitle: "No official site snapshots available.",
      emptyShotsBody: "Fresh snapshots are captured daily at 07:00 KST.",
      shotCaption: (lg, time) => `Source: ${lg} Official Site, captured ${time}`,
      shotAlt: (lg, page) => `${lg} Official Site ${page} page`,
      shotArchived: "Archived after the 30-day storage period.",
      shotNotePrefix: "Note",
      openOfficialPage: "Open Official Page",
      standingsCols: ["#", "Team", "MP", "W", "L", "OTL", "PTS", "HW"],
      emptyStandingsTitle: "No standings available.",
      emptyStandingsBody: "Official standings will appear once the season begins.",
      matchInfo: "Match Info",
      emptyUpcomingTitle: "No upcoming matches scheduled.",
      emptyUpcomingBody: "Upcoming matches will appear once the official schedule is announced.",
      emptyTeamsTitle: "No team roster information available.",
      itemCount: (n) => `${n} ${n === 1 ? "item" : "items"}`,
      emptyArchiveTitle: "No archive items match your filters.",
      emptyArchiveBody: "Try changing your filters or loading an earlier month.",
      otherGroup: "Other",
      previewLabel: "Preview mode",
      previewMatchDay: "Match Day",
      previewNoMatch: "No Match",
      previewOffSeason: "Off-Season",
      previewEmpty: "Empty",
      previewFail: "Update Failed",
      previewLive: "Live Data",
      stateLabels: {
        match_day: "Match Day",
        no_match: "No Match",
        off_season: "Off-Season",
      },
      matchStatusLabels: {
        final: "Final",
        final_ot: "Final (OT)",
        live: "Live",
        scheduled: "Scheduled",
        postponed: "Postponed",
        cancelled: "Cancelled",
      },
      pageLabels: {
        home: "Home",
        schedule: "Schedule",
        results: "Results",
        standings: "Standings",
        teams: "Teams",
        news: "News",
      },
    },
  };

  const KO_MONTHS_EN = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MONTHS_EN_LONG = [
    "",
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const KO_WEEKDAYS_EN = { 월: "Mon", 화: "Tue", 수: "Wed", 목: "Thu", 금: "Fri", 토: "Sat", 일: "Sun" };

  const state = {
    lang: "ko",
    league: "ALL",
    view: "home",
    archiveType: "ALL",
    archiveSeason: "ALL",
    archiveQuery: "",
    status: null,
    standings: null,
    schedule: null,
    index: null,
    loadedMonths: new Map(),
    allMonthsOrder: [],
    lastSelectedMonth: null,
    archiveNavScrolledOnce: false,
    previewMode: null,
  };

  const $ = (sel) => document.querySelector(sel);

  function t() {
    return I18N[state.lang] || I18N.ko;
  }

  function escapeHtml(val) {
    if (val === null || val === undefined) return "";
    return String(val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    if (!url || typeof url !== "string") return "#";
    try {
      const parsed = new URL(url, window.location.href);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        return parsed.href;
      }
    } catch {
      return "#";
    }
    return "#";
  }

  function formatKstDateTime(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    const fmt = new Intl.DateTimeFormat("ko-KR", {
      timeZone: "Asia/Seoul",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const parts = Object.fromEntries(fmt.formatToParts(d).map((p) => [p.type, p.value]));
    return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute} KST`;
  }

  function formatKstDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    if (state.lang === "en") {
      const fmt = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Seoul",
        year: "numeric",
        month: "short",
        day: "numeric",
        weekday: "short",
      });
      return fmt.format(d);
    }
    const fmt = new Intl.DateTimeFormat("ko-KR", {
      timeZone: "Asia/Seoul",
      year: "numeric",
      month: "long",
      day: "numeric",
      weekday: "short",
    });
    return fmt.format(d);
  }

  function formatKstTime(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    const fmt = new Intl.DateTimeFormat("ko-KR", {
      timeZone: "Asia/Seoul",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    return `${fmt.format(d)} KST`;
  }

  function localizeKstString(dateKst, startIso) {
    if (state.lang !== "en") return dateKst || formatKstDateTime(startIso);
    if (!dateKst) return formatKstDateTime(startIso);
    const m = dateKst.match(/^(\d{1,2})월\s*(\d{1,2})일\(([월화수목금토일])\)\s*(.+)$/);
    if (m) {
      const mon = KO_MONTHS_EN[Number(m[1])] || m[1];
      const day = m[2];
      const wd = KO_WEEKDAYS_EN[m[3]] || "";
      return `${mon} ${day} (${wd}) ${m[4]}`;
    }
    if (dateKst.includes("시간 미정")) {
      return dateKst.replace("(시간 미정)", "(Time TBD)");
    }
    return dateKst;
  }

  function localizeStage(stage) {
    if (!stage || state.lang !== "en") return stage;
    let s = stage;
    s = s.replace(/^정규 시즌 (\d+)차전$/, "Regular Season Match $1");
    s = s.replace(/^WTGL 개막전 \(매치 (\d+)\)$/, "WTGL Opener (Match $1)");
    s = s.replace(/^WTGL 매치 (\d+)$/, "WTGL Match $1");
    s = s.replace(/^플레이오프 준결승 (\d+)$/, "Playoff Semifinal $1");
    s = s.replace(/^SoFi Cup 결승 (\d+)차전$/, "SoFi Cup Finals Match $1");
    return s;
  }

  function localizeMatchPoints(mp) {
    if (!mp || state.lang !== "en") return mp;
    let s = mp;
    s = s.replace(/패자 1점\(연장\)/g, "Loser 1 pt (OT)");
    s = s.replace(/(\d+)점/g, "$1 pts");
    s = s.replace(/SoFi Cup 결승 (\d+)차전 승리/g, "SoFi Cup Finals Match $1 Win");
    s = s.replace(/플레이오프 준결승 (\d+) 승리/g, "Playoff Semifinal $1 Win");
    return s;
  }

  function localizeStandingsNote(data) {
    if (state.lang !== "en") return data.note || "";
    if (data.note_en) return data.note_en;
    const note = data.note || "";
    if (!note) return "";
    let s = note;
    s = s.replace("진행 중", "In Progress");
    s = s.replace("플레이오프 확정", "Playoffs");
    s = s.replace("최종 정규 순위", "Final Regular Standings");
    s = s.replace("우승:", "Champion:");
    return s;
  }

  function getItemSummary(item) {
    if (state.lang === "en") {
      return item.summary_en || item.summary_ko || null;
    }
    return item.summary_ko || null;
  }

  function getMonogram(sourceName) {
    if (!sourceName) return "N";
    const clean = sourceName.replace(/[^A-Za-z0-9가-힣]/g, "");
    return (clean.slice(0, 2) || "N").toUpperCase();
  }

  async function fetchJson(path) {
    const res = await fetch(path, { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${path}`);
    return res.json();
  }

  function getAllLoadedItems() {
    const items = [];
    for (const month of state.allMonthsOrder) {
      const data = state.loadedMonths.get(month);
      if (data && Array.isArray(data.items)) {
        items.push(...data.items);
      }
    }
    return items.sort((a, b) => new Date(b.published_at) - new Date(a.published_at));
  }

  async function ensureMonthLoaded(month) {
    if (state.loadedMonths.has(month)) return;
    try {
      const data = await fetchJson(`data/archive/${month}.json`);
      state.loadedMonths.set(month, data);
    } catch (err) {
      console.warn("Failed to load monthly archive:", month, err);
    }
  }

  function getNextUnloadedMonth() {
    return state.allMonthsOrder.find((m) => !state.loadedMonths.has(m)) || null;
  }

  function renderPreviewBar() {
    const bar = $("#preview-bar");
    if (!state.previewMode) {
      bar.hidden = true;
      return;
    }
    const dict = t();
    bar.hidden = false;
    bar.innerHTML = `
      <span>${escapeHtml(dict.previewLabel)}: <strong>${escapeHtml(state.previewMode)}</strong></span>
      <a href="?preview=match_day">${escapeHtml(dict.previewMatchDay)}</a>
      <a href="?preview=no_match">${escapeHtml(dict.previewNoMatch)}</a>
      <a href="?preview=off_season">${escapeHtml(dict.previewOffSeason)}</a>
      <a href="?preview=empty">${escapeHtml(dict.previewEmpty)}</a>
      <a href="?preview=fail">${escapeHtml(dict.previewFail)}</a>
      <a href="./">${escapeHtml(dict.previewLive)}</a>
    `;
  }

  function applyPreviewOverrides() {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get("preview");
    if (!mode) return;
    state.previewMode = mode;
    renderPreviewBar();

    if (!state.status) return;
    if (mode === "match_day") {
      state.status.run_ok = true;
      state.status.leagues.TGL = {
        state: "match_day",
        message_ko: "오늘 TGL 경기가 열렸습니다. 최근 경기 결과와 하이라이트를 확인하세요.",
        message_en: "A TGL match finished today. Check the latest results and highlights below.",
        next_match: state.status.leagues.TGL?.next_match || null,
      };
      state.status.leagues.WTGL = {
        state: "match_day",
        message_ko: "오늘 WTGL 경기가 열렸습니다. 최근 경기 결과와 하이라이트를 확인하세요.",
        message_en: "A WTGL match finished today. Check the latest results and highlights below.",
        next_match: state.status.leagues.WTGL?.next_match || null,
      };
    } else if (mode === "no_match") {
      state.status.run_ok = true;
      state.status.leagues.TGL = {
        state: "no_match",
        message_ko: "오늘은 TGL 경기가 없습니다. 다음 경기: 12월 28일(월) 09:00 KST — Boston Common Golf vs Motor City Golf Club",
        message_en: "There is no TGL match today. Next match: Dec 28 at 09:00 KST — Boston Common vs Motor City.",
        next_match: {
          date_kst: "2026-12-28 09:00 KST",
          home: "Boston Common Golf",
          away: "Motor City Golf Club",
          official_url: "https://tglgolf.com/schedule",
        },
      };
      state.status.leagues.WTGL = {
        state: "no_match",
        message_ko: "오늘은 WTGL 경기가 없습니다. 다음 경기 일정을 확인하세요.",
        message_en: "There is no WTGL match today. Check the upcoming schedule below.",
        next_match: state.status.leagues.WTGL?.next_match || null,
      };
    } else if (mode === "off_season") {
      state.status.run_ok = true;
      state.status.leagues.TGL = {
        state: "off_season",
        message_ko: "현재 TGL 시즌이 아닙니다. 시즌 개막 예정: 2026년 12월 27일(현지) / 12월 28일(KST)",
        message_en: "TGL is in the off-season now. The new season starts on Dec 28, 2026 (KST).",
        next_match: state.status.leagues.TGL?.next_match || null,
      };
      state.status.leagues.WTGL = {
        state: "off_season",
        message_ko: "현재 WTGL 시즌이 아닙니다. 시즌 개막 예정: 미정",
        message_en: "WTGL is in the off-season now. The next season start date is TBD.",
        next_match: null,
      };
    } else if (mode === "empty") {
      state.status.run_ok = true;
      state.status.today_item_ids = [];
      state.status.screenshots = [];
      state.loadedMonths.clear();
    } else if (mode === "fail") {
      state.status.run_ok = false;
    }
  }

  function filterByLeague(list) {
    if (state.league === "ALL") return list;
    return list.filter((item) => item.league === state.league);
  }

  function applyStaticTranslations() {
    const dict = t();
    document.documentElement.lang = state.lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (typeof dict[key] === "string") {
        el.textContent = dict[key];
      }
    });

    const brand = $(".brand");
    if (brand) brand.setAttribute("aria-label", dict.brandHomeAria);
    const viewNav = $(".view-nav");
    if (viewNav) viewNav.setAttribute("aria-label", dict.navAria);
    const leagueToggle = $(".league-toggle");
    if (leagueToggle) leagueToggle.setAttribute("aria-label", dict.leagueFilterAria);
    const shotPrev = $("#shot-prev");
    if (shotPrev) shotPrev.setAttribute("aria-label", dict.shotPrevAria);
    const shotNext = $("#shot-next");
    if (shotNext) shotNext.setAttribute("aria-label", dict.shotNextAria);
    const shotTrack = $("#screenshots-track");
    if (shotTrack) shotTrack.setAttribute("aria-label", dict.shotTrackAria);
    const archiveFilters = $(".archive-filters");
    if (archiveFilters) archiveFilters.setAttribute("aria-label", dict.archiveFiltersAria);
    const searchInput = $("#archive-search");
    if (searchInput) searchInput.setAttribute("placeholder", dict.searchPlaceholder);
    const filterGroup = $(".filter-group");
    if (filterGroup) filterGroup.setAttribute("aria-label", dict.typeGroupAria);
    const monthsNav = $("#archive-months-nav");
    if (monthsNav) monthsNav.setAttribute("aria-label", dict.monthsNavAria);
    const lightbox = $("#lightbox");
    if (lightbox) lightbox.setAttribute("aria-label", dict.lightboxAria);
    const lbClose = $("#lightbox-close-btn");
    if (lbClose) lbClose.setAttribute("aria-label", dict.closeAria);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Update theme toggle aria-label/title for current language
    applyTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    renderPreviewBar();
  }

  function renderRunState() {
    const dict = t();
    const alertEl = $("#run-alert");
    const footerEl = $("#footer-updated");
    if (!state.status) {
      footerEl.textContent = dict.loadFailFooter;
      footerEl.classList.add("is-error");
      return;
    }

    const updatedText = formatKstDateTime(state.status.updated_at);
    if (state.status.run_ok) {
      alertEl.hidden = true;
      footerEl.classList.remove("is-error");
      footerEl.textContent = dict.lastUpdated(updatedText);
    } else {
      alertEl.hidden = false;
      alertEl.textContent = dict.runFailAlert;
      footerEl.classList.add("is-error");
      footerEl.textContent = dict.runFailFooter(updatedText);
    }
  }

  function renderStatusBanner() {
    const dict = t();
    const grid = $("#status-grid");
    const dateEl = $("#status-date");
    if (!state.status) {
      grid.innerHTML = `<div class="empty-state"><strong>${escapeHtml(dict.statusLoadErrTitle)}</strong>${escapeHtml(dict.statusLoadErrBody)}</div>`;
      return;
    }

    dateEl.textContent = formatKstDate(state.status.updated_at);

    const leaguesToShow = state.league === "ALL" ? ["TGL", "WTGL"] : [state.league];
    grid.innerHTML = leaguesToShow
      .map((lg) => {
        const info = state.status.leagues[lg];
        if (!info) return "";
        const lgClass = lg.toLowerCase();
        const message = state.lang === "en" ? info.message_en || info.message_ko : info.message_ko;
        const next = info.next_match;
        const nextDateText = next ? localizeKstString(next.date_kst, null) : "";
        const nextHtml = next
          ? `<div class="status-next">
              <span>${escapeHtml(dict.nextMatchLabel)}: <strong>${escapeHtml(next.home)} vs ${escapeHtml(next.away)}</strong> (${escapeHtml(nextDateText)})</span>
              <a class="inline-link" href="${safeUrl(next.official_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.officialSchedule)} &rarr;</a>
            </div>`
          : "";
        return `
          <article class="status-card status-card-${lgClass}">
            <div class="status-top">
              <span class="badge badge-${lgClass}">${lg}</span>
              <span class="badge badge-${escapeHtml(info.state)}">${escapeHtml(dict.stateLabels[info.state] || info.state)}</span>
            </div>
            <p class="status-message">${escapeHtml(message)}</p>
            ${nextHtml}
          </article>
        `;
      })
      .join("");
  }

  function renderMatchCard(item, allItems) {
    const dict = t();
    const m = item.match || {};
    const lgClass = item.league.toLowerCase();
    const relatedVideos = allItems.filter((x) => x.type === "video" && x.match_ref === item.id);
    const relatedArticles = allItems.filter((x) => x.type === "article" && x.match_ref === item.id);

    const homeWin = m.winner && m.winner === m.home;
    const awayWin = m.winner && m.winner === m.away;
    const scoreHome = m.score_home === null || m.score_home === undefined ? "-" : m.score_home;
    const scoreAway = m.score_away === null || m.score_away === undefined ? "-" : m.score_away;

    const videoLink = relatedVideos[0]
      ? `<a class="inline-link" href="${safeUrl(relatedVideos[0].source_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.watchHighlights)}</a>`
      : "";

    const summary = getItemSummary(item);
    const stageText = localizeStage(m.stage);
    const matchPointsText = localizeMatchPoints(m.match_points);

    return `
      <article class="card match-card">
        <div class="card-meta">
          <div class="card-actions">
            <span class="badge badge-${lgClass}">${escapeHtml(item.league)}</span>
            ${stageText ? `<span class="badge badge-scheduled">${escapeHtml(stageText)}</span>` : ""}
          </div>
          <span class="badge badge-${escapeHtml(m.status || "final")}">${escapeHtml(dict.matchStatusLabels[m.status] || m.status || dict.matchStatusLabels.final)}</span>
        </div>

        <div class="scoreboard">
          <div class="team-row ${homeWin ? "is-winner" : ""}">
            <span class="team-name">${escapeHtml(m.home)}${homeWin ? '<span class="winner-tag">WIN</span>' : ""}</span>
            <span class="team-score">${escapeHtml(scoreHome)}</span>
          </div>
          <div class="team-row ${awayWin ? "is-winner" : ""}">
            <span class="team-name">${escapeHtml(m.away)}${awayWin ? '<span class="winner-tag">WIN</span>' : ""}</span>
            <span class="team-score">${escapeHtml(scoreAway)}</span>
          </div>
        </div>

        <div class="match-dates">
          <span>KST: ${escapeHtml(formatKstDateTime(item.published_at))}</span>
          ${m.date_local ? `<span>${escapeHtml(dict.localTimeLabel)}: ${escapeHtml(m.date_local)}</span>` : ""}
          ${matchPointsText ? `<span>${escapeHtml(dict.matchPointsLabel)}: ${escapeHtml(matchPointsText)}</span>` : ""}
        </div>

        ${summary ? `<p class="match-summary">${escapeHtml(summary)}</p>` : ""}

        <div class="card-footer">
          <span>${escapeHtml(dict.relatedCounts(relatedArticles.length, relatedVideos.length))}</span>
          <div class="card-actions">
            ${videoLink}
            <a class="inline-link" href="${safeUrl(m.official_url || item.source_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.officialResult)} &rarr;</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderVideoCard(item) {
    const dict = t();
    const lgClass = item.league.toLowerCase();
    const vid = escapeHtml(item.video_id || "");
    const thumb = `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`;
    const summary = getItemSummary(item);

    return `
      <article class="card video-card">
        <button type="button" class="lite-yt" data-yt-id="${vid}" data-yt-title="${escapeHtml(item.title)}" aria-label="${escapeHtml(dict.videoPlayAria(item.title))}">
          <img src="${thumb}" alt="${escapeHtml(dict.videoThumbAlt(item.title))}" loading="lazy" width="480" height="360">
          <span class="lite-yt-play" aria-hidden="true"></span>
        </button>
        <div class="video-body">
          <div class="card-meta">
            <span class="badge badge-${lgClass}">${escapeHtml(item.league)}</span>
            <span>${escapeHtml(formatKstDate(item.published_at))}</span>
          </div>
          <h3 class="card-title">${escapeHtml(item.title)}</h3>
          ${
            summary
              ? `<p class="card-summary">${escapeHtml(summary)}</p>`
              : `<p class="card-summary is-empty">${escapeHtml(dict.videoEmptySummary)}</p>`
          }
          <div class="card-footer">
            <span>${escapeHtml(item.source_name)}</span>
            <a class="inline-link" href="${safeUrl(item.source_url)}" target="_blank" rel="noopener noreferrer">YouTube &rarr;</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderArticleCard(item) {
    const dict = t();
    const lgClass = item.league.toLowerCase();
    const summary = getItemSummary(item);

    let vocabHtml = "";
    if (state.lang === "en" && Array.isArray(item.vocab) && item.vocab.length > 0) {
      const itemsHtml = item.vocab
        .slice(0, 3)
        .map(
          (v) =>
            `<li><strong class="vocab-word">${escapeHtml(v.word)}</strong> — <span class="vocab-meaning">${escapeHtml(v.meaning_ko)}</span></li>`
        )
        .join("");
      vocabHtml = `
        <div class="vocab-box" aria-label="Today's vocabulary">
          <span class="vocab-label">Today's Vocab</span>
          <ul class="vocab-list">${itemsHtml}</ul>
        </div>
      `;
    }

    return `
      <article class="card article-card">
        <div class="card-meta">
          <span class="source-chip">
            <span class="source-icon" aria-hidden="true">${escapeHtml(getMonogram(item.source_name))}</span>
            <span class="source-name">${escapeHtml(item.source_name)}</span>
          </span>
          <span class="badge badge-${lgClass}">${escapeHtml(item.league)}</span>
        </div>

        <a class="article-link" href="${safeUrl(item.source_url)}" target="_blank" rel="noopener noreferrer">
          <h3 class="card-title">${escapeHtml(item.title)}</h3>
        </a>

        ${
          summary
            ? `<p class="card-summary">${escapeHtml(summary)}</p>`
            : `<p class="card-summary is-empty">${escapeHtml(dict.articleEmptySummary)}</p>`
        }

        ${vocabHtml}

        <div class="card-footer">
          <span>${escapeHtml(formatKstDate(item.published_at))}</span>
          <a class="inline-link" href="${safeUrl(item.source_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.readOriginal)} &rarr;</a>
        </div>
      </article>
    `;
  }

  function renderHomeContent() {
    const dict = t();
    const allItems = getAllLoadedItems();
    const filtered = filterByLeague(allItems);

    const matches = filtered.filter((i) => i.type === "match").slice(0, 6);
    const videos = filtered.filter((i) => i.type === "video").slice(0, 6);
    const articles = filtered.filter((i) => i.type === "article").slice(0, 6);

    $("#matches-count").textContent = `${matches.length}`;
    $("#videos-count").textContent = `${videos.length}`;
    $("#articles-count").textContent = `${articles.length}`;

    $("#matches-grid").innerHTML = matches.length
      ? matches.map((m) => renderMatchCard(m, allItems)).join("")
      : `<div class="empty-state"><strong>${escapeHtml(dict.emptyMatchesTitle)}</strong>${escapeHtml(dict.emptyMatchesBody)}</div>`;

    $("#videos-grid").innerHTML = videos.length
      ? videos.map((v) => renderVideoCard(v)).join("")
      : `<div class="empty-state"><strong>${escapeHtml(dict.emptyVideosTitle)}</strong>${escapeHtml(dict.emptyVideosBody)}</div>`;

    $("#articles-grid").innerHTML = articles.length
      ? articles.map((a) => renderArticleCard(a)).join("")
      : `<div class="empty-state"><strong>${escapeHtml(dict.emptyArticlesTitle)}</strong>${escapeHtml(dict.emptyArticlesBody)}</div>`;

    renderScreenshots();
    renderSeasonInfo();
  }

  function renderScreenshots() {
    const dict = t();
    const track = $("#screenshots-track");
    const shots = filterByLeague(state.status?.screenshots || []);
    if (!shots.length) {
      track.innerHTML = `<div class="empty-state"><strong>${escapeHtml(dict.emptyShotsTitle)}</strong>${escapeHtml(dict.emptyShotsBody)}</div>`;
      return;
    }

    track.innerHTML = shots
      .map((s) => {
        const lgClass = s.league.toLowerCase();
        const pageLabel = dict.pageLabels[s.page] || s.page;
        const caption = dict.shotCaption(s.league, formatKstTime(s.captured_at));
        const alt = dict.shotAlt(s.league, pageLabel);
        const mediaHtml = s.archived
          ? `<div class="shot-archived">${escapeHtml(dict.shotArchived)}</div>`
          : `<button type="button" class="shot-thumb-btn" data-shot-src="${escapeHtml(s.path)}" data-shot-alt="${escapeHtml(alt)}" data-shot-caption="${escapeHtml(caption)}" data-shot-url="${safeUrl(s.source_url)}">
              <img src="${escapeHtml(s.path)}" alt="${escapeHtml(alt)}" loading="lazy">
            </button>`;
        return `
          <article class="shot-card">
            ${mediaHtml}
            <div class="shot-meta">
              <div class="shot-title">
                <span>${escapeHtml(s.league)} · ${escapeHtml(pageLabel)}</span>
                <span class="badge badge-${lgClass}">${escapeHtml(s.league)}</span>
              </div>
              <span>${escapeHtml(caption)}</span>
              ${s.notes ? `<span>${escapeHtml(dict.shotNotePrefix)}: ${escapeHtml(s.notes)}</span>` : ""}
              <a class="inline-link" href="${safeUrl(s.source_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.openOfficialPage)} &rarr;</a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderSeasonInfo() {
    const dict = t();
    const standingsEl = $("#standings-container");
    const upcomingEl = $("#upcoming-container");
    const teamsEl = $("#teams-container");
    const leagues = state.league === "ALL" ? ["WTGL", "TGL"] : [state.league];

    // Standings
    const standingsBlocks = leagues
      .map((lg) => {
        const data = state.standings?.leagues?.[lg];
        if (!data || !data.rows?.length) return "";
        const lgClass = lg.toLowerCase();
        const cutline = data.playoff_spots || 4;
        const noteText = localizeStandingsNote(data);
        const rowsHtml = data.rows
          .map(
            (r) => `
            <tr class="${r.rank === cutline ? "cutline" : ""}">
              <td>${escapeHtml(r.rank)}</td>
              <td><strong>${escapeHtml(r.team)}</strong></td>
              <td>${escapeHtml(r.mp)}</td>
              <td>${escapeHtml(r.w)}</td>
              <td>${escapeHtml(r.l)}</td>
              <td>${escapeHtml(r.otl)}</td>
              <td><strong>${escapeHtml(r.pts)}</strong></td>
              <td>${escapeHtml(r.hw)}</td>
            </tr>`
          )
          .join("");
        const headersHtml = dict.standingsCols.map((c) => `<th scope="col">${escapeHtml(c)}</th>`).join("");
        return `
          <div class="standings-group">
            <div class="standings-head">
              <span class="badge badge-${lgClass}">${lg} · ${escapeHtml(data.season || "")}</span>
              ${noteText ? `<span class="meta-chip">${escapeHtml(noteText)}</span>` : ""}
            </div>
            <div class="table-scroll">
              <table class="standings-table">
                <thead>
                  <tr>${headersHtml}</tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
              </table>
            </div>
          </div>
        `;
      })
      .filter(Boolean);

    standingsEl.innerHTML = standingsBlocks.length
      ? standingsBlocks.join("")
      : `<div class="empty-state"><strong>${escapeHtml(dict.emptyStandingsTitle)}</strong>${escapeHtml(dict.emptyStandingsBody)}</div>`;

    // Upcoming matches (next 3)
    const now = Date.now();
    const upcomingAll = (state.schedule?.upcoming || [])
      .filter((m) => state.league === "ALL" || m.league === state.league)
      .filter((m) => !m.start_iso || new Date(m.start_iso).getTime() >= now - 3600 * 1000)
      .sort((a, b) => new Date(a.start_iso || 0) - new Date(b.start_iso || 0))
      .slice(0, 3);

    upcomingEl.innerHTML = upcomingAll.length
      ? `<div class="upcoming-list">${upcomingAll
          .map((m) => {
            const lgClass = m.league.toLowerCase();
            const kstText = localizeKstString(m.date_kst, m.start_iso);
            return `
              <div class="upcoming-item">
                <div class="card-meta">
                  <span class="badge badge-${lgClass}">${escapeHtml(m.league)}</span>
                  ${m.broadcast ? `<span>${escapeHtml(m.broadcast)}</span>` : ""}
                </div>
                <div class="upcoming-teams">${escapeHtml(m.home)} vs ${escapeHtml(m.away)}</div>
                <div class="upcoming-time">KST: ${escapeHtml(kstText)}</div>
                ${m.date_local ? `<div class="upcoming-time">${escapeHtml(dict.localTimeLabel)}: ${escapeHtml(m.date_local)}</div>` : ""}
                ${
                  m.official_url
                    ? `<a class="inline-link" href="${safeUrl(m.official_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.matchInfo)} &rarr;</a>`
                    : ""
                }
              </div>
            `;
          })
          .join("")}</div>`
      : `<div class="empty-state"><strong>${escapeHtml(dict.emptyUpcomingTitle)}</strong>${escapeHtml(dict.emptyUpcomingBody)}</div>`;

    // Teams
    const teams = (state.schedule?.teams || []).filter((tItem) => state.league === "ALL" || tItem.league === state.league);
    teamsEl.innerHTML = teams.length
      ? teams
          .map(
            (team) => `
            <div class="team-card">
              <div class="team-card-head">
                <span class="team-card-name">${escapeHtml(team.name)}</span>
                <span class="badge badge-${team.league.toLowerCase()}">${escapeHtml(team.league)}</span>
              </div>
              <p class="roster-list">${escapeHtml((team.players || []).join(" · "))}</p>
            </div>`
          )
          .join("")
      : `<div class="empty-state"><strong>${escapeHtml(dict.emptyTeamsTitle)}</strong></div>`;
  }

  function updateSeasonSelectOptions() {
    const dict = t();
    const select = $("#archive-season");
    const current = state.archiveSeason;
    const seasons = new Set();
    for (const item of getAllLoadedItems()) {
      if (item.season) seasons.add(item.season);
    }
    const sorted = Array.from(seasons).sort().reverse();
    select.innerHTML =
      `<option value="ALL">${escapeHtml(dict.allSeasons)}</option>` +
      sorted.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(dict.seasonOption(s))}</option>`).join("");
    if (sorted.includes(current)) {
      select.value = current;
    } else {
      state.archiveSeason = "ALL";
      select.value = "ALL";
    }
  }

  function parseYearMonth(ym) {
    const m = String(ym || "").match(/^(\d{4})-(\d{2})$/);
    if (!m) return null;
    const year = m[1];
    const monthNum = Number(m[2]);
    if (monthNum < 1 || monthNum > 12) return null;
    return { year, monthNum };
  }

  function formatMonthHeading(ym) {
    const parsed = parseYearMonth(ym);
    if (!parsed) return ym;
    if (state.lang === "en") {
      return `${MONTHS_EN_LONG[parsed.monthNum]} ${parsed.year}`;
    }
    return `${parsed.year}년 ${parsed.monthNum}월`;
  }

  function formatMonthChipLabel(ym, count, showYear) {
    const parsed = parseYearMonth(ym);
    if (!parsed) return `${ym} · ${count}`;
    if (state.lang === "en") {
      const mon = KO_MONTHS_EN[parsed.monthNum];
      return showYear ? `${mon} ${parsed.year} · ${count}` : `${mon} · ${count}`;
    }
    const shortYear = parsed.year.slice(-2);
    return showYear ? `${shortYear}년 ${parsed.monthNum}월 · ${count}` : `${parsed.monthNum}월 · ${count}`;
  }

  function updateMonthsNavFade() {
    const nav = $("#archive-months-nav");
    if (!nav) return;
    const wrap = nav.closest(".months-nav-wrap");
    if (!wrap) return;
    const hasMoreRight = nav.scrollWidth - nav.clientWidth - nav.scrollLeft > 2;
    wrap.classList.toggle("has-overflow-right", hasMoreRight);
  }

  function scrollMonthChipIntoView(targetMonth, smooth = false) {
    const nav = $("#archive-months-nav");
    if (!nav) return;
    const activeChip = targetMonth
      ? Array.from(nav.querySelectorAll("[data-load-month]")).find((el) => el.dataset.loadMonth === targetMonth)
      : nav.querySelector(".chip-btn.is-active");
    if (!activeChip) {
      updateMonthsNavFade();
      return;
    }

    const navRect = nav.getBoundingClientRect();
    const chipRect = activeChip.getBoundingClientRect();
    if (navRect.width > 0) {
      const fadePad = 40;
      let delta = 0;
      if (chipRect.left < navRect.left) {
        delta = chipRect.left - navRect.left - 8;
      } else if (chipRect.right > navRect.right - fadePad) {
        delta = chipRect.right - (navRect.right - fadePad);
      }
      if (Math.abs(delta) > 1) {
        const maxLeft = Math.max(0, nav.scrollWidth - nav.clientWidth);
        const nextLeft = Math.max(0, Math.min(maxLeft, nav.scrollLeft + delta));
        if (smooth && typeof nav.scrollTo === "function") {
          nav.scrollTo({ left: nextLeft, behavior: "smooth" });
        } else {
          nav.scrollLeft = nextLeft;
        }
      }
    }
    updateMonthsNavFade();
  }

  function renderArchiveMonthsNav() {
    const dict = t();
    const nav = $("#archive-months-nav");
    const prevScrollLeft = nav.scrollLeft;
    const monthsMeta = [...(state.index?.months || [])].sort((a, b) => b.month.localeCompare(a.month));

    let prevYear = null;
    nav.innerHTML = monthsMeta
      .map((m) => {
        const parsed = parseYearMonth(m.month);
        const year = parsed ? parsed.year : null;
        const showYear = !year || year !== prevYear;
        if (year) prevYear = year;

        const loaded = state.loadedMonths.has(m.month);
        const label = formatMonthChipLabel(m.month, m.count, showYear);
        const fullAria = `${formatMonthHeading(m.month)}, ${dict.itemCount(m.count)}`;
        return `<button type="button" class="chip-btn ${loaded ? "is-active" : ""}" data-load-month="${escapeHtml(m.month)}" aria-pressed="${loaded}" aria-label="${escapeHtml(fullAria)}">${escapeHtml(label)}</button>`;
      })
      .join("");

    nav.scrollLeft = prevScrollLeft;
    updateMonthsNavFade();
  }

  function renderArchiveView() {
    const dict = t();
    updateSeasonSelectOptions();
    renderArchiveMonthsNav();

    const allItems = getAllLoadedItems();
    const q = state.archiveQuery.trim().toLowerCase();

    const filtered = allItems.filter((item) => {
      if (state.league !== "ALL" && item.league !== state.league) return false;
      if (state.archiveType !== "ALL" && item.type !== state.archiveType) return false;
      if (state.archiveSeason !== "ALL" && item.season !== state.archiveSeason) return false;
      if (q) {
        const vocabWords = Array.isArray(item.vocab) ? item.vocab.map((v) => `${v.word} ${v.meaning_ko}`) : [];
        const hay = [
          item.title,
          item.summary_ko,
          item.summary_en,
          ...vocabWords,
          item.source_name,
          item.league,
          item.season,
          item.match?.home,
          item.match?.away,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    $("#archive-total").textContent = dict.itemCount(filtered.length);

    const listEl = $("#archive-list");
    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state"><strong>${escapeHtml(dict.emptyArchiveTitle)}</strong>${escapeHtml(dict.emptyArchiveBody)}</div>`;
    } else {
      const grouped = new Map();
      for (const item of filtered) {
        const ym = (item.published_at || "").slice(0, 7) || dict.otherGroup;
        if (!grouped.has(ym)) grouped.set(ym, []);
        grouped.get(ym).push(item);
      }

      listEl.innerHTML = Array.from(grouped.entries())
        .sort((a, b) => b[0].localeCompare(a[0]))
        .map(([ym, items]) => {
          const cards = items
            .map((item) => {
              if (item.type === "match") return renderMatchCard(item, allItems);
              if (item.type === "video") return renderVideoCard(item);
              return renderArticleCard(item);
            })
            .join("");
          return `
            <div class="archive-month-group">
              <h2 class="month-heading"><span>${escapeHtml(formatMonthHeading(ym))}</span><span class="count-pill">${escapeHtml(dict.itemCount(items.length))}</span></h2>
              <div class="card-grid">${cards}</div>
            </div>
          `;
        })
        .join("");
    }

    const nextMonth = getNextUnloadedMonth();
    const wrap = $("#archive-load-more-wrap");
    if (nextMonth) {
      wrap.hidden = false;
      $("#archive-load-more").textContent = dict.loadMoreMonth(formatMonthHeading(nextMonth));
    } else {
      wrap.hidden = true;
    }

    if (!state.archiveNavScrolledOnce && state.view === "archive" && (state.index?.months?.length || 0) > 0) {
      state.archiveNavScrolledOnce = true;
      scrollMonthChipIntoView(state.lastSelectedMonth, false);
      requestAnimationFrame(() => scrollMonthChipIntoView(state.lastSelectedMonth, false));
    } else {
      requestAnimationFrame(updateMonthsNavFade);
    }
  }

  function renderAll() {
    renderRunState();
    renderStatusBanner();
    renderHomeContent();
    if (state.view === "archive") {
      renderArchiveView();
    }
  }

  function syncRoute() {
    const hash = window.location.hash.replace(/^#/, "");
    state.view = hash === "archive" ? "archive" : "home";
    $("#view-home").hidden = state.view !== "home";
    $("#view-archive").hidden = state.view !== "archive";

    document.querySelectorAll(".nav-pill").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.view === state.view);
    });

    if (state.view === "archive") {
      renderArchiveView();
    }
  }

  function applyTheme(theme) {
    const dict = t();
    const resolved = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = resolved;
    const btn = $("#theme-toggle");
    if (btn) {
      const isLight = resolved === "light";
      btn.textContent = isLight ? "☾" : "☀";
      btn.setAttribute("aria-pressed", String(isLight));
      btn.setAttribute("aria-label", isLight ? dict.themeToDark : dict.themeToLight);
      btn.setAttribute("title", dict.themeTitle);
    }
  }

  function initTheme() {
    let saved = "dark";
    try {
      if (localStorage.getItem("tgl_theme") === "light") saved = "light";
    } catch {
      saved = "dark";
    }
    applyTheme(saved);
  }

  function initLang() {
    let saved = "ko";
    try {
      if (localStorage.getItem("tgl_lang") === "en") saved = "en";
    } catch {
      saved = "ko";
    }
    state.lang = saved;
    applyStaticTranslations();
  }

  function setLang(nextLang) {
    const resolved = nextLang === "en" ? "en" : "ko";
    if (state.lang === resolved) return;
    state.lang = resolved;
    try {
      localStorage.setItem("tgl_lang", resolved);
    } catch {
      // ignore storage errors per PRD F9
    }
    applyStaticTranslations();
    renderAll();
  }

  function openLightbox(src, alt, caption, url) {
    const dict = t();
    const lb = $("#lightbox");
    const img = $("#lightbox-img");
    img.setAttribute("src", src);
    img.setAttribute("alt", alt);
    $("#lightbox-caption").innerHTML = `
      <span>${escapeHtml(caption)}</span>
      <a class="inline-link" href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.openOfficialPage)} &rarr;</a>
    `;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lb = $("#lightbox");
    lb.hidden = true;
    const img = $("#lightbox-img");
    img.removeAttribute("src");
    img.setAttribute("alt", "");
    document.body.style.overflow = "";
  }

  function bindEvents() {
    window.addEventListener("hashchange", syncRoute);

    // Language toggle (F9)
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLang(btn.dataset.lang);
      });
    });

    const themeBtn = $("#theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
        try {
          localStorage.setItem("tgl_theme", next);
        } catch {
          // ignore storage errors
        }
        applyTheme(next);
      });
    }

    // League toggle
    document.querySelectorAll(".league-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.league = btn.dataset.league;
        document.querySelectorAll(".league-btn").forEach((b) => {
          const active = b.dataset.league === state.league;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderAll();
      });
    });

    // Lite YouTube embed & Lightbox delegation
    document.addEventListener("click", async (e) => {
      const ytBtn = e.target.closest(".lite-yt");
      if (ytBtn) {
        const id = ytBtn.dataset.ytId;
        const title = ytBtn.dataset.ytTitle || "YouTube video";
        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
        iframe.title = title;
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        ytBtn.replaceChildren(iframe);
        return;
      }

      const shotBtn = e.target.closest(".shot-thumb-btn");
      if (shotBtn) {
        openLightbox(
          shotBtn.dataset.shotSrc,
          shotBtn.dataset.shotAlt,
          shotBtn.dataset.shotCaption,
          shotBtn.dataset.shotUrl
        );
        return;
      }

      if (e.target.closest("[data-close-lightbox]")) {
        closeLightbox();
        return;
      }

      const monthBtn = e.target.closest("[data-load-month]");
      if (monthBtn) {
        const month = monthBtn.dataset.loadMonth;
        state.lastSelectedMonth = month;
        await ensureMonthLoaded(month);
        renderArchiveView();
        scrollMonthChipIntoView(month, true);
      }
    });

    const monthsNav = $("#archive-months-nav");
    if (monthsNav) {
      monthsNav.addEventListener("scroll", updateMonthsNavFade, { passive: true });
    }
    window.addEventListener("resize", updateMonthsNavFade, { passive: true });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("#lightbox").hidden) {
        closeLightbox();
      }
    });

    // Carousel arrows
    $("#shot-prev").addEventListener("click", () => {
      const track = $("#screenshots-track");
      track.scrollBy({ left: -Math.max(280, track.clientWidth * 0.8), behavior: "smooth" });
    });
    $("#shot-next").addEventListener("click", () => {
      const track = $("#screenshots-track");
      track.scrollBy({ left: Math.max(280, track.clientWidth * 0.8), behavior: "smooth" });
    });

    // Archive filters
    document.querySelectorAll(".filter-group .chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.archiveType = btn.dataset.type;
        document.querySelectorAll(".filter-group .chip-btn").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.type === state.archiveType);
        });
        renderArchiveView();
      });
    });

    $("#archive-season").addEventListener("change", async (e) => {
      state.archiveSeason = e.target.value;
      renderArchiveView();
    });

    $("#archive-search").addEventListener("input", async (e) => {
      state.archiveQuery = e.target.value;
      if (state.archiveQuery.trim().length >= 2) {
        const unloaded = state.allMonthsOrder.filter((m) => !state.loadedMonths.has(m));
        if (unloaded.length) {
          await Promise.all(unloaded.map((m) => ensureMonthLoaded(m)));
        }
      }
      renderArchiveView();
    });

    $("#archive-load-more").addEventListener("click", async () => {
      const next = getNextUnloadedMonth();
      if (!next) return;
      state.lastSelectedMonth = next;
      await ensureMonthLoaded(next);
      renderArchiveView();
      scrollMonthChipIntoView(next, true);
    });
  }

  async function init() {
    initTheme();
    initLang();
    bindEvents();
    try {
      const [status, standings, schedule, index] = await Promise.all([
        fetchJson("data/status.json"),
        fetchJson("data/standings.json").catch(() => null),
        fetchJson("data/schedule.json").catch(() => null),
        fetchJson("data/index.json").catch(() => ({ months: [] })),
      ]);

      state.status = status;
      state.standings = standings;
      state.schedule = schedule;
      state.index = index;
      state.allMonthsOrder = (index?.months || []).map((m) => m.month).sort((a, b) => b.localeCompare(a));

      // Initial load: only the most recent 1 month archive for fast mobile load
      if (state.allMonthsOrder.length > 0) {
        state.lastSelectedMonth = state.allMonthsOrder[0];
        await ensureMonthLoaded(state.allMonthsOrder[0]);
      }

      applyPreviewOverrides();
      syncRoute();
      renderAll();
    } catch (err) {
      console.error("Initialization failed:", err);
      const dict = t();
      $("#status-grid").innerHTML = `<div class="empty-state"><strong>${escapeHtml(dict.initErrTitle)}</strong>${escapeHtml(dict.initErrBody)}</div>`;
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
