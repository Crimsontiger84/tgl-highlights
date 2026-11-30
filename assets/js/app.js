(() => {
  "use strict";

  const STATE_LABELS = {
    match_day: "경기일",
    no_match: "경기 없음",
    off_season: "오프시즌",
  };

  const MATCH_STATUS_LABELS = {
    final: "종료",
    final_ot: "연장 종료",
    live: "진행 중",
    scheduled: "예정",
    postponed: "연기",
    cancelled: "취소",
  };

  const PAGE_LABELS = {
    home: "홈",
    schedule: "일정",
    results: "결과",
    standings: "순위",
    teams: "팀",
    news: "뉴스",
  };

  const state = {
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
    previewMode: null,
  };

  const $ = (sel) => document.querySelector(sel);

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
      console.warn("월별 아카이브 로드 실패:", month, err);
    }
  }

  function getNextUnloadedMonth() {
    return state.allMonthsOrder.find((m) => !state.loadedMonths.has(m)) || null;
  }

  function applyPreviewOverrides() {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get("preview");
    if (!mode) return;
    state.previewMode = mode;

    const bar = $("#preview-bar");
    bar.hidden = false;
    bar.innerHTML = `
      <span>미리보기 모드: <strong>${escapeHtml(mode)}</strong></span>
      <a href="?preview=match_day">경기일</a>
      <a href="?preview=no_match">경기 없음</a>
      <a href="?preview=off_season">오프시즌</a>
      <a href="?preview=empty">빈 목록</a>
      <a href="?preview=fail">갱신 실패</a>
      <a href="./">실제 데이터</a>
    `;

    if (!state.status) return;
    if (mode === "match_day") {
      state.status.run_ok = true;
      state.status.leagues.TGL = {
        state: "match_day",
        message_ko: "오늘 TGL 경기가 열렸습니다. 최근 경기 결과와 하이라이트를 확인하세요.",
        next_match: state.status.leagues.TGL?.next_match || null,
      };
      state.status.leagues.WTGL = {
        state: "match_day",
        message_ko: "오늘 WTGL 경기가 열렸습니다. 최근 경기 결과와 하이라이트를 확인하세요.",
        next_match: state.status.leagues.WTGL?.next_match || null,
      };
    } else if (mode === "no_match") {
      state.status.run_ok = true;
      state.status.leagues.TGL = {
        state: "no_match",
        message_ko: "오늘은 TGL 경기가 없습니다. 다음 경기: 12월 28일(월) 09:00 KST — Boston Common Golf vs Motor City Golf Club",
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
        next_match: state.status.leagues.WTGL?.next_match || null,
      };
    } else if (mode === "off_season") {
      state.status.run_ok = true;
      state.status.leagues.TGL = {
        state: "off_season",
        message_ko: "현재 TGL 시즌이 아닙니다. 시즌 개막 예정: 2026년 12월 27일(현지) / 12월 28일(KST)",
        next_match: state.status.leagues.TGL?.next_match || null,
      };
      state.status.leagues.WTGL = {
        state: "off_season",
        message_ko: "현재 WTGL 시즌이 아닙니다. 시즌 개막 예정: 미정",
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

  function renderRunState() {
    const alertEl = $("#run-alert");
    const footerEl = $("#footer-updated");
    if (!state.status) {
      footerEl.textContent = "데이터를 불러오지 못했습니다.";
      footerEl.classList.add("is-error");
      return;
    }

    const updatedText = formatKstDateTime(state.status.updated_at);
    if (state.status.run_ok) {
      alertEl.hidden = true;
      footerEl.classList.remove("is-error");
      footerEl.textContent = `마지막 갱신: ${updatedText}`;
    } else {
      alertEl.hidden = false;
      alertEl.textContent = "오늘 갱신 실패 — 어제 데이터 표시 중입니다. 로그 및 검증 상태를 확인하세요.";
      footerEl.classList.add("is-error");
      footerEl.textContent = `오늘 갱신 실패 — 어제 데이터 표시 중 (시도 시각: ${updatedText})`;
    }
  }

  function renderStatusBanner() {
    const grid = $("#status-grid");
    const dateEl = $("#status-date");
    if (!state.status) {
      grid.innerHTML = `<div class="empty-state"><strong>상태 정보를 불러올 수 없습니다.</strong>잠시 후 다시 시도하세요.</div>`;
      return;
    }

    dateEl.textContent = formatKstDate(state.status.updated_at);

    const leaguesToShow = state.league === "ALL" ? ["TGL", "WTGL"] : [state.league];
    grid.innerHTML = leaguesToShow
      .map((lg) => {
        const info = state.status.leagues[lg];
        if (!info) return "";
        const lgClass = lg.toLowerCase();
        const next = info.next_match;
        const nextHtml = next
          ? `<div class="status-next">
              <span>다음 경기: <strong>${escapeHtml(next.home)} vs ${escapeHtml(next.away)}</strong> (${escapeHtml(next.date_kst)})</span>
              <a class="inline-link" href="${safeUrl(next.official_url)}" target="_blank" rel="noopener noreferrer">공식 일정 &rarr;</a>
            </div>`
          : "";
        return `
          <article class="status-card status-card-${lgClass}">
            <div class="status-top">
              <span class="badge badge-${lgClass}">${lg}</span>
              <span class="badge badge-${escapeHtml(info.state)}">${escapeHtml(STATE_LABELS[info.state] || info.state)}</span>
            </div>
            <p class="status-message">${escapeHtml(info.message_ko)}</p>
            ${nextHtml}
          </article>
        `;
      })
      .join("");
  }

  function renderMatchCard(item, allItems) {
    const m = item.match || {};
    const lgClass = item.league.toLowerCase();
    const relatedVideos = allItems.filter((x) => x.type === "video" && x.match_ref === item.id);
    const relatedArticles = allItems.filter((x) => x.type === "article" && x.match_ref === item.id);

    const homeWin = m.winner && m.winner === m.home;
    const awayWin = m.winner && m.winner === m.away;
    const scoreHome = m.score_home === null || m.score_home === undefined ? "-" : m.score_home;
    const scoreAway = m.score_away === null || m.score_away === undefined ? "-" : m.score_away;

    const videoLink = relatedVideos[0]
      ? `<a class="inline-link" href="${safeUrl(relatedVideos[0].source_url)}" target="_blank" rel="noopener noreferrer">하이라이트 보기</a>`
      : "";

    return `
      <article class="card match-card">
        <div class="card-meta">
          <div class="card-actions">
            <span class="badge badge-${lgClass}">${escapeHtml(item.league)}</span>
            ${m.stage ? `<span class="badge badge-scheduled">${escapeHtml(m.stage)}</span>` : ""}
          </div>
          <span class="badge badge-${escapeHtml(m.status || "final")}">${escapeHtml(MATCH_STATUS_LABELS[m.status] || m.status || "종료")}</span>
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
          ${m.date_local ? `<span>현지: ${escapeHtml(m.date_local)}</span>` : ""}
          ${m.match_points ? `<span>매치 포인트: ${escapeHtml(m.match_points)}</span>` : ""}
        </div>

        ${item.summary_ko ? `<p class="match-summary">${escapeHtml(item.summary_ko)}</p>` : ""}

        <div class="card-footer">
          <span>관련 기사 ${relatedArticles.length}건 · 영상 ${relatedVideos.length}건</span>
          <div class="card-actions">
            ${videoLink}
            <a class="inline-link" href="${safeUrl(m.official_url || item.source_url)}" target="_blank" rel="noopener noreferrer">공식 결과 &rarr;</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderVideoCard(item) {
    const lgClass = item.league.toLowerCase();
    const vid = escapeHtml(item.video_id || "");
    const thumb = `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`;

    return `
      <article class="card video-card">
        <button type="button" class="lite-yt" data-yt-id="${vid}" data-yt-title="${escapeHtml(item.title)}" aria-label="${escapeHtml(item.title)} 재생">
          <img src="${thumb}" alt="${escapeHtml(item.title)} 유튜브 썸네일" loading="lazy" width="480" height="360">
          <span class="lite-yt-play" aria-hidden="true"></span>
        </button>
        <div class="video-body">
          <div class="card-meta">
            <span class="badge badge-${lgClass}">${escapeHtml(item.league)}</span>
            <span>${escapeHtml(formatKstDate(item.published_at))}</span>
          </div>
          <h3 class="card-title">${escapeHtml(item.title)}</h3>
          ${
            item.summary_ko
              ? `<p class="card-summary">${escapeHtml(item.summary_ko)}</p>`
              : `<p class="card-summary is-empty">공식 유튜브 하이라이트 영상입니다.</p>`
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
    const lgClass = item.league.toLowerCase();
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
          item.summary_ko
            ? `<p class="card-summary">${escapeHtml(item.summary_ko)}</p>`
            : `<p class="card-summary is-empty">본문 요약이 제공되지 않은 기사입니다. 원문 링크에서 확인하세요.</p>`
        }

        <div class="card-footer">
          <span>${escapeHtml(formatKstDate(item.published_at))}</span>
          <a class="inline-link" href="${safeUrl(item.source_url)}" target="_blank" rel="noopener noreferrer">원문 보기 &rarr;</a>
        </div>
      </article>
    `;
  }

  function renderHomeContent() {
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
      : `<div class="empty-state"><strong>최근 경기 결과가 없습니다.</strong>새로운 경기가 종료되면 공식 기록이 자동으로 반영됩니다.</div>`;

    $("#videos-grid").innerHTML = videos.length
      ? videos.map((v) => renderVideoCard(v)).join("")
      : `<div class="empty-state"><strong>등록된 하이라이트 영상이 없습니다.</strong>공식 채널에 새 영상이 올라오면 매일 07:00 KST에 업데이트됩니다.</div>`;

    $("#articles-grid").innerHTML = articles.length
      ? articles.map((a) => renderArticleCard(a)).join("")
      : `<div class="empty-state"><strong>수집된 주요 기사가 없습니다.</strong>주요 골프·스포츠 매체의 신규 기사가 올라오면 이곳에 요약됩니다.</div>`;

    renderScreenshots();
    renderSeasonInfo();
  }

  function renderScreenshots() {
    const track = $("#screenshots-track");
    const shots = filterByLeague(state.status?.screenshots || []);
    if (!shots.length) {
      track.innerHTML = `<div class="empty-state"><strong>표시할 공식 사이트 스냅샷이 없습니다.</strong>매일 07:00 KST 자동 캡처 시 최신 화면이 등록됩니다.</div>`;
      return;
    }

    track.innerHTML = shots
      .map((s) => {
        const lgClass = s.league.toLowerCase();
        const pageLabel = PAGE_LABELS[s.page] || s.page;
        const caption = `출처: ${s.league} 공식 사이트, 캡처 시각 ${formatKstTime(s.captured_at)}`;
        const mediaHtml = s.archived
          ? `<div class="shot-archived">보관 기간(30일)이 지나 이미지가 아카이브 처리되었습니다.</div>`
          : `<button type="button" class="shot-thumb-btn" data-shot-src="${escapeHtml(s.path)}" data-shot-alt="${escapeHtml(`${s.league} 공식 사이트 ${pageLabel} 화면`)}" data-shot-caption="${escapeHtml(caption)}" data-shot-url="${safeUrl(s.source_url)}">
              <img src="${escapeHtml(s.path)}" alt="${escapeHtml(`${s.league} 공식 사이트 ${pageLabel} 화면`)}" loading="lazy">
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
              ${s.notes ? `<span>참고: ${escapeHtml(s.notes)}</span>` : ""}
              <a class="inline-link" href="${safeUrl(s.source_url)}" target="_blank" rel="noopener noreferrer">공식 페이지 열기 &rarr;</a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderSeasonInfo() {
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
        return `
          <div class="standings-group">
            <div class="standings-head">
              <span class="badge badge-${lgClass}">${lg} · ${escapeHtml(data.season || "")}</span>
              ${data.note ? `<span class="meta-chip">${escapeHtml(data.note)}</span>` : ""}
            </div>
            <div class="table-scroll">
              <table class="standings-table">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">팀</th>
                    <th scope="col">경기</th>
                    <th scope="col">승</th>
                    <th scope="col">패</th>
                    <th scope="col">연장패</th>
                    <th scope="col">승점</th>
                    <th scope="col">홀승</th>
                  </tr>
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
      : `<div class="empty-state"><strong>순위 정보가 없습니다.</strong>시즌 시작 후 공식 순위표가 표시됩니다.</div>`;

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
            return `
              <div class="upcoming-item">
                <div class="card-meta">
                  <span class="badge badge-${lgClass}">${escapeHtml(m.league)}</span>
                  ${m.broadcast ? `<span>${escapeHtml(m.broadcast)}</span>` : ""}
                </div>
                <div class="upcoming-teams">${escapeHtml(m.home)} vs ${escapeHtml(m.away)}</div>
                <div class="upcoming-time">KST: ${escapeHtml(m.date_kst || formatKstDateTime(m.start_iso))}</div>
                ${m.date_local ? `<div class="upcoming-time">현지: ${escapeHtml(m.date_local)}</div>` : ""}
                ${
                  m.official_url
                    ? `<a class="inline-link" href="${safeUrl(m.official_url)}" target="_blank" rel="noopener noreferrer">경기 정보 &rarr;</a>`
                    : ""
                }
              </div>
            `;
          })
          .join("")}</div>`
      : `<div class="empty-state"><strong>예정된 다음 경기가 없습니다.</strong>공식 일정이 발표되면 자동으로 표시됩니다.</div>`;

    // Teams
    const teams = (state.schedule?.teams || []).filter((t) => state.league === "ALL" || t.league === state.league);
    teamsEl.innerHTML = teams.length
      ? teams
          .map(
            (t) => `
            <div class="team-card">
              <div class="team-card-head">
                <span class="team-card-name">${escapeHtml(t.name)}</span>
                <span class="badge badge-${t.league.toLowerCase()}">${escapeHtml(t.league)}</span>
              </div>
              <p class="roster-list">${escapeHtml((t.players || []).join(" · "))}</p>
            </div>`
          )
          .join("")
      : `<div class="empty-state"><strong>팀 목록 정보가 없습니다.</strong></div>`;
  }

  function updateSeasonSelectOptions() {
    const select = $("#archive-season");
    const current = state.archiveSeason;
    const seasons = new Set();
    for (const item of getAllLoadedItems()) {
      if (item.season) seasons.add(item.season);
    }
    const sorted = Array.from(seasons).sort().reverse();
    select.innerHTML =
      `<option value="ALL">모든 시즌</option>` +
      sorted.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)} 시즌</option>`).join("");
    if (sorted.includes(current)) {
      select.value = current;
    } else {
      state.archiveSeason = "ALL";
      select.value = "ALL";
    }
  }

  function renderArchiveMonthsNav() {
    const nav = $("#archive-months-nav");
    const monthsMeta = state.index?.months || [];
    nav.innerHTML = monthsMeta
      .map((m) => {
        const loaded = state.loadedMonths.has(m.month);
        return `<button type="button" class="chip-btn ${loaded ? "is-active" : ""}" data-load-month="${escapeHtml(m.month)}">${escapeHtml(m.month)} (${m.count})</button>`;
      })
      .join("");
  }

  function renderArchiveView() {
    updateSeasonSelectOptions();
    renderArchiveMonthsNav();

    const allItems = getAllLoadedItems();
    const q = state.archiveQuery.trim().toLowerCase();

    const filtered = allItems.filter((item) => {
      if (state.league !== "ALL" && item.league !== state.league) return false;
      if (state.archiveType !== "ALL" && item.type !== state.archiveType) return false;
      if (state.archiveSeason !== "ALL" && item.season !== state.archiveSeason) return false;
      if (q) {
        const hay = [
          item.title,
          item.summary_ko,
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

    $("#archive-total").textContent = `${filtered.length}건`;

    const listEl = $("#archive-list");
    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state"><strong>조건에 맞는 아카이브 항목이 없습니다.</strong>필터를 변경하거나 이전 달 데이터를 더 불러와 보세요.</div>`;
    } else {
      // Group by YYYY-MM
      const grouped = new Map();
      for (const item of filtered) {
        const ym = (item.published_at || "").slice(0, 7) || "기타";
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
              <h2 class="month-heading"><span>${escapeHtml(ym)}</span><span class="count-pill">${items.length}건</span></h2>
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
      $("#archive-load-more").textContent = `${nextMonth} 아카이브 더 불러오기`;
    } else {
      wrap.hidden = true;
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
    const resolved = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = resolved;
    const btn = $("#theme-toggle");
    if (btn) {
      const isLight = resolved === "light";
      btn.textContent = isLight ? "☾" : "☀";
      btn.setAttribute("aria-pressed", String(isLight));
      btn.setAttribute("aria-label", isLight ? "다크 모드로 전환" : "라이트 모드로 전환");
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

  function openLightbox(src, alt, caption, url) {
    const lb = $("#lightbox");
    const img = $("#lightbox-img");
    img.setAttribute("src", src);
    img.setAttribute("alt", alt);
    $("#lightbox-caption").innerHTML = `
      <span>${escapeHtml(caption)}</span>
      <a class="inline-link" href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer">공식 페이지 열기 &rarr;</a>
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
        await ensureMonthLoaded(month);
        renderArchiveView();
      }
    });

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
      await ensureMonthLoaded(next);
      renderArchiveView();
    });
  }

  async function init() {
    initTheme();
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
        await ensureMonthLoaded(state.allMonthsOrder[0]);
      }

      applyPreviewOverrides();
      syncRoute();
      renderAll();
    } catch (err) {
      console.error("초기화 실패:", err);
      $("#status-grid").innerHTML = `<div class="empty-state"><strong>데이터를 불러오는 중 오류가 발생했습니다.</strong>네트워크 상태를 확인한 뒤 새로고침하세요.</div>`;
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
