import "./style.css";
import { BOOKS, getUnlockedIds, HorrorBook, unlockAllBooks, unlockBooks } from "./data/books";
import { GameMode } from "./game/adaptive";
import { HudSnapshot, LantaiB3Game } from "./game/game";
import { AnomalyKind } from "./game/scene";

const canvas = document.getElementById("gl") as HTMLCanvasElement;
const ui = document.getElementById("ui") as HTMLDivElement;

type OverlayView =
  | { kind: "none" }
  | { kind: "result"; escaped: boolean; rewarded: HorrorBook[] }
  | { kind: "vault" }
  | { kind: "reader"; book: HorrorBook; chapterIdx: number };

let overlay: OverlayView = { kind: "none" };
let lastSnap: HudSnapshot | null = null;

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

let game!: LantaiB3Game;
game = new LantaiB3Game(
  canvas,
  (snap) => {
    lastSnap = snap;
    if (game) render();
  },
  (escaped, snap) => {
    lastSnap = snap;
    // Win unlocks 2 books; Loss unlocks 1 consolation book!
    const rewarded = unlockBooks(escaped ? 2 : 1);
    overlay = { kind: "result", escaped, rewarded };
    render();
  }
);

render();

// Keyboard controls for desktop testing & play
window.addEventListener("keydown", (e) => {
  if (overlay.kind !== "none") return;
  if (e.key === "a" || e.key === "A" || e.key === "ArrowLeft" || e.key === " ") {
    game.actionGrabCard();
  } else if (e.key === "d" || e.key === "D" || e.key === "s" || e.key === "S" || e.key === "ArrowRight") {
    game.actionSlamDoor();
  }
});

function render(): void {
  const snap = lastSnap;
  if (!snap) return;

  const unlockedIds = getUnlockedIds();
  const muted = game.audio.muted;

  const topBar = `
    <div class="top-bar">
      <div class="brand-badge">SEMUAIDE GITHUB</div>
      <div class="hud-pills">
        ${snap.phase !== "title" ? `
          <span class="pill floor">${esc(snap.floorLabel)}</span>
          <span class="pill cards">🪪 ${snap.cards}/${snap.targetCards}</span>
          <span class="pill fuses">⚡ ${snap.fuses}</span>
        ` : `
          <span class="pill floor">LV.${snap.profile.level}</span>
        `}
        <button class="icon-btn" id="btn-mute" aria-label="Suara">${muted ? "🔇" : "🔊"}</button>
      </div>
    </div>
  `;

  const toastHtml = `
    <div class="toast-slot">
      ${snap.toast ? `<div class="toast ${snap.toast.tone}">${esc(snap.toast.text)}</div>` : ""}
      ${snap.phase !== "title" && snap.profile.perks.length > 0 ? `
        <div class="perk-row">
          ${snap.profile.perks.map((p) => `<span class="perk-chip">✦ ${esc(p)}</span>`).join("")}
        </div>
      ` : ""}
    </div>
  `;

  let bodyHtml = "";

  if (snap.phase === "title") {
    const modeBtn = (m: GameMode, title: string, desc: string) => `
      <button class="mode-btn ${snap.mode === m ? "active" : ""}" data-mode="${m}">
        <strong>${title}</strong>
        <span>${desc}</span>
      </button>
    `;
    bodyHtml = `
      <div class="title-card">
        <div class="title-eyebrow">HOROR LIFT RUMAH SAKIT 3D · ADAPTIF</div>
        <h1 class="title-main">LANTAI B3</h1>
        <p class="title-sub">Lift brankar tua berhenti di bangsal gelap. Baca koridor dalam hitungan detik sebelum sesuatu melangkah masuk.</p>
        <div class="rule-strip">
          <span class="g">Kartu Hijau Aman → Ambil</span> &nbsp;·&nbsp; <span class="r">Sosok / Kartu Merah → Tutup Pintu</span>
        </div>
        <div class="mode-grid">
          ${modeBtn("turun", "Turun ke B3", "5 Kartu · Standar")}
          ${modeBtn("darurat", "Shift Darurat", "7 Kartu · Cepat")}
          ${modeBtn("pengamat", "Mode Pengamat", "Waktu Santai")}
        </div>
        <div class="adaptive-mini">
          <span>Adaptif: <b>Lv.${snap.profile.level}/10</b></span>
          <span>Reaksi: <b>${(snap.profile.reactionWindowSec).toFixed(1)}d</b> · Sekring: <b>${snap.profile.startingFuses}</b></span>
        </div>
        <div class="cta-row">
          <button class="btn btn-primary" id="btn-start">MULAI TURUN</button>
          <button class="btn btn-secondary" id="btn-vault">📚 PUSTAKA (${unlockedIds.length}/18)</button>
        </div>
      </div>
    `;
  } else {
    const isOpen = snap.phase === "open";
    const statusText =
      snap.phase === "descending"
        ? `Menurun menuju ${snap.floorLabel} · ${snap.wingName}...`
        : snap.phase === "opening"
        ? `Pintu terbuka di ${snap.floorLabel}...`
        : snap.phase === "open"
        ? `${snap.wingName} · Putuskan sekarang!`
        : snap.phase === "grabbing"
        ? "Mengambil Kartu Akses!"
        : snap.phase === "closing"
        ? "Pintu terkunci rapat..."
        : "AWAS!";

    bodyHtml = `
      <div class="action-dock">
        <div class="status-strip">
          <span>${esc(statusText)}</span>
          <span>Skor ${snap.score} · Lv.${snap.profile.level}</span>
        </div>
        <div class="timer-track">
          <div class="timer-fill" style="width:${Math.round(snap.timerRatio * 100)}%"></div>
        </div>
        <div class="action-buttons">
          <button class="act-btn act-grab" id="btn-grab" ${isOpen ? "" : "disabled"}>
            <span>AMBIL KARTU</span>
            <small>Aman · kartu hijau</small>
          </button>
          <button class="act-btn act-slam" id="btn-slam" ${isOpen ? "" : "disabled"}>
            <span>TUTUP PINTU</span>
            <small>Bahaya · ada sosok!</small>
          </button>
        </div>
      </div>
    `;
  }

  let modalHtml = "";
  if (overlay.kind === "result") {
    const out = snap.lastOutcome;
    const isWin = overlay.escaped;
    modalHtml = `
      <div class="modal-backdrop" id="result-modal">
        <div class="modal-card">
          <div class="modal-header">
            <h2 style="color:${isWin ? "var(--emerald)" : "#ff5c5c"}">${isWin ? "BERHASIL KELUAR B3!" : "TERTANGKAP DI LIFT"}</h2>
            <span class="pill floor">LV.${snap.profile.level}</span>
          </div>
          <p style="margin:0 0 10px;font-size:12.5px;color:var(--muted);line-height:1.45">${esc(out?.reason || "")}</p>
          <div class="stat-grid">
            <div class="stat-box"><b>${out?.cards ?? 0}/${out?.targetCards ?? 5}</b><span>Kartu Akses</span></div>
            <div class="stat-box"><b>${out?.score ?? 0}</b><span>Skor Shift</span></div>
            <div class="stat-box"><b>${out?.avgReactionMs ?? 0}ms</b><span>Rata Reaksi</span></div>
          </div>
          <div class="reward-section">
            <div class="reward-label">${isWin ? "🎁 Hadiah Lolos · 2 Buku Best-Seller Terbuka" : "📖 Hadiah Penghibur · 1 Buku Best-Seller Terbuka"}</div>
            <div class="reward-books">
              ${overlay.rewarded.map((b) => `
                <div class="reward-book" data-read="${b.id}">
                  <img src="${b.cover}" alt="${esc(b.title)}" />
                  <div>
                    <h4>${esc(b.title)}</h4>
                    <p>${esc(b.author)} · Ketuk baca 6 bab</p>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
          <div class="cta-row">
            <button class="btn btn-primary" id="btn-retry">MAIN LAGI</button>
            <button class="btn btn-secondary" id="btn-open-vault">📚 PUSTAKA (${unlockedIds.length}/18)</button>
          </div>
        </div>
      </div>
    `;
  } else if (overlay.kind === "vault") {
    const unlockedSet = new Set(unlockedIds);
    modalHtml = `
      <div class="modal-backdrop" id="vault-modal">
        <div class="modal-card">
          <div class="modal-header">
            <h2>Pustaka Horor (${unlockedIds.length}/18)</h2>
            <button class="icon-btn" id="btn-close-modal" aria-label="Tutup">✕</button>
          </div>
          <p style="margin:0 0 8px;font-size:11.5px;color:var(--muted)">18 novel thriller medis, psikologis & gotik best-seller dunia dengan ringkasan & 6 bab bahasa Indonesia. Menang buka 2 buku, kalah tetap dapat 1 buku penghibur.</p>
          <div class="vault-grid">
            ${BOOKS.map((b) => {
              const ok = unlockedSet.has(b.id);
              return `
                <button class="book-tile ${ok ? "" : "locked"}" data-book="${b.id}" ${ok ? "" : "disabled"}>
                  <img src="${b.cover}" alt="${esc(b.title)}" loading="eager" />
                  <span class="bt-title">${esc(b.title)}</span>
                  <span class="bt-author">${ok ? esc(b.author) : "🔒 Terkunci"}</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    `;
  } else if (overlay.kind === "reader") {
    const b = overlay.book;
    const activeChap = overlay.chapterIdx;
    const ch = b.chapters[activeChap] || b.chapters[0];
    modalHtml = `
      <div class="modal-backdrop" id="reader-modal">
        <div class="modal-card">
          <div class="modal-header">
            <h2>Pembaca Pustaka</h2>
            <button class="icon-btn" id="btn-back-vault" aria-label="Kembali">←</button>
          </div>
          <div class="reader-top">
            <img src="${b.cover}" alt="${esc(b.title)}" />
            <div class="reader-meta">
              <h3>${esc(b.title)}</h3>
              <div class="rm-sub">${esc(b.author)} · ${b.year} · ${esc(b.subgenre)}</div>
              <p class="reader-summary">${esc(b.summary)}</p>
            </div>
          </div>
          <div class="chap-tabs">
            ${b.chapters.map((_, i) => `
              <button class="chap-tab ${i === activeChap ? "active" : ""}" data-chap="${i}">Bab ${i + 1}</button>
            `).join("")}
          </div>
          <div class="chap-box">
            <h4>${esc(ch.title)}</h4>
            <p>${esc(ch.body)}</p>
          </div>
        </div>
      </div>
    `;
  }

  ui.innerHTML = `
    <div>
      ${topBar}
      ${toastHtml}
    </div>
    ${bodyHtml}
    ${modalHtml}
  `;

  // Bind events
  document.getElementById("btn-mute")?.addEventListener("click", () => {
    game.audio.init();
    game.audio.toggleMute();
    render();
  });

  document.querySelectorAll<HTMLButtonElement>(".mode-btn").forEach((el) => {
    el.addEventListener("click", () => {
      const m = el.dataset.mode as GameMode;
      game.setMode(m);
    });
  });

  document.getElementById("btn-start")?.addEventListener("click", () => {
    overlay = { kind: "none" };
    game.startRun();
  });

  document.getElementById("btn-vault")?.addEventListener("click", () => {
    overlay = { kind: "vault" };
    render();
  });

  document.getElementById("btn-grab")?.addEventListener("click", () => game.actionGrabCard());
  document.getElementById("btn-slam")?.addEventListener("click", () => game.actionSlamDoor());

  document.getElementById("btn-retry")?.addEventListener("click", () => {
    overlay = { kind: "none" };
    game.startRun();
  });

  document.getElementById("btn-open-vault")?.addEventListener("click", () => {
    overlay = { kind: "vault" };
    render();
  });

  document.getElementById("btn-close-modal")?.addEventListener("click", () => {
    overlay = { kind: "none" };
    if (game.phase === "victory" || game.phase === "defeat") {
      game.returnToTitle();
    } else {
      render();
    }
  });

  document.getElementById("btn-back-vault")?.addEventListener("click", () => {
    overlay = { kind: "vault" };
    render();
  });

  document.querySelectorAll<HTMLElement>("[data-book]").forEach((el) => {
    el.addEventListener("click", () => {
      const b = BOOKS.find((x) => x.id === el.dataset.book);
      if (b) {
        overlay = { kind: "reader", book: b, chapterIdx: 0 };
        render();
      }
    });
  });

  document.querySelectorAll<HTMLElement>("[data-read]").forEach((el) => {
    el.addEventListener("click", () => {
      const b = BOOKS.find((x) => x.id === el.dataset.read);
      if (b) {
        overlay = { kind: "reader", book: b, chapterIdx: 0 };
        render();
      }
    });
  });

  document.querySelectorAll<HTMLElement>("[data-chap]").forEach((el) => {
    el.addEventListener("click", () => {
      if (overlay.kind === "reader") {
        overlay = { ...overlay, chapterIdx: Number(el.dataset.chap) || 0 };
        render();
      }
    });
  });
}

// Debug API for automated Playwright testing & verification
declare global {
  interface Window {
    __lb3: {
      game: LantaiB3Game;
      openVault: () => void;
      unlockAll: () => void;
      openReader: (id: string) => void;
      showResult: (escaped: boolean) => void;
      setFloor: (isSafe: boolean, anomaly?: AnomalyKind, progress?: number) => void;
      testAdaptive: () => { startLv: number; afterUpLv: number; afterDownLv: number; upMsg: string | null; downMsg: string | null };
    };
  }
}

window.__lb3 = {
  game,
  openVault: () => {
    overlay = { kind: "vault" };
    render();
  },
  unlockAll: () => {
    unlockAllBooks();
    render();
  },
  openReader: (id: string) => {
    const b = BOOKS.find((x) => x.id === id) || BOOKS[0];
    overlay = { kind: "reader", book: b, chapterIdx: 0 };
    render();
  },
  showResult: (escaped: boolean) => {
    const rewarded = unlockBooks(escaped ? 2 : 1);
    overlay = { kind: "result", escaped, rewarded };
    render();
  },
  setFloor: (isSafe: boolean, anomaly: AnomalyKind = "ward-figure", progress = 0.42) => {
    overlay = { kind: "none" };
    game.debugSetFloor(isSafe, anomaly, progress);
  },
  testAdaptive: () => {
    game.adaptive.reset();
    const startLv = game.adaptive.state.level;
    let upMsg: string | null = null;
    for (let i = 0; i < 3; i++) {
      const d = game.adaptive.recordCorrect(1100, true);
      if (d.message) upMsg = d.message;
    }
    const afterUpLv = game.adaptive.state.level;
    let downMsg: string | null = null;
    for (let i = 0; i < 2; i++) {
      const d = game.adaptive.recordMistake(true);
      if (d.message) downMsg = d.message;
    }
    const afterDownLv = game.adaptive.state.level;
    game.adaptive.reset();
    return { startLv, afterUpLv, afterDownLv, upMsg, downMsg };
  },
};
