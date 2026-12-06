export const LANDING_STYLES = `
.gp-landing {
  width: min(100%, 1240px);
  margin: 0 auto;
  min-height: 100svh;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: clamp(3rem, 8vw, 7rem);
  padding-top: clamp(1.25rem, 3vw, 2.5rem);
  /* Room for the iPhone home bar and Safari's bottom address bar. */
  padding-bottom: calc(clamp(1.5rem, 4vw, 3rem) + env(safe-area-inset-bottom, 0px));
  padding-left: max(16px, env(safe-area-inset-left, 0px));
  padding-right: max(16px, env(safe-area-inset-right, 0px));
}
.gp-landing-bar, .gp-landing-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}
.gp-landing-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--accent);
}
.gp-landing-dash { width: 34px; height: 1px; background: var(--muted); }
.gp-landing-tag { color: var(--muted); font-weight: 600; }
.gp-landing-signin {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 1.1rem;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  color: var(--ink);
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none;
}
.gp-landing-signin:hover { border-color: var(--accent-line); color: var(--accent-strong); }

/* Hero */
.gp-landing-hero {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: clamp(2.5rem, 5vw, 4.5rem);
}
.gp-landing-copy {
  flex: 1 1 380px;
  min-width: 0;
  display: grid;
  gap: 1.3rem;
  align-content: center;
}
.gp-landing-title {
  margin: 0;
  font-family: var(--font-serif);
  font-weight: 500;
  font-size: clamp(2.8rem, 6.4vw, 5.2rem);
  line-height: 1.02;
  letter-spacing: -0.02em;
  max-width: 11ch;
}
.gp-landing-title em, .gp-feature h2 em, .gp-landing-close h2 em { color: var(--accent); font-style: italic; }
.gp-landing-lede {
  margin: 0;
  max-width: 32rem;
  font-family: var(--font-serif);
  font-size: clamp(1.15rem, 1.6vw, 1.32rem);
  line-height: 1.55;
  color: var(--muted-strong);
}
.gp-landing-small {
  margin: -0.4rem 0 0;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--muted);
}
.gp-landing-visual { flex: 1.25 1 440px; min-width: 0; }

/* Feature index under the hero */
.gp-landing-index {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  border-top: 1px solid var(--ink);
  margin-top: calc(-1 * clamp(1rem, 4vw, 3rem));
}
.gp-landing-index a {
  display: flex;
  align-items: baseline;
  gap: 0.7rem;
  padding: 1rem 0.2rem;
  border-bottom: 1px solid var(--line);
  color: var(--ink);
  font-weight: 600;
  text-decoration: none;
}
.gp-landing-index a span {
  font-family: var(--font-serif);
  font-size: 0.95rem;
  color: var(--vermilion);
}
.gp-landing-index a:hover { color: var(--accent-strong); }

/* Feature sections */
.gp-feature {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: clamp(2rem, 5vw, 5rem);
  scroll-margin-top: 2rem;
}
.gp-feature.is-flipped { flex-direction: row-reverse; }
.gp-feature-copy { flex: 1 1 320px; min-width: 0; display: grid; gap: 1rem; }
.gp-feature-visual { flex: 1.3 1 440px; min-width: 0; }
.gp-feature-eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
}
.gp-feature-eyebrow > span:first-child { font-family: var(--font-serif); letter-spacing: 0; color: var(--vermilion); font-size: 1rem; }
.gp-feature-tag {
  padding: 0.25rem 0.7rem;
  border: 1px solid var(--accent-line);
  border-radius: 999px;
  font-size: 0.68rem;
  letter-spacing: 0.14em;
}
.gp-feature h2, .gp-landing-close h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-weight: 500;
  font-size: clamp(2rem, 4vw, 3.1rem);
  line-height: 1.05;
  letter-spacing: -0.015em;
}
.gp-feature p { margin: 0; max-width: 30rem; font-size: 1.05rem; line-height: 1.65; color: var(--muted-strong); }

/* Closing band */
.gp-landing-close {
  display: grid;
  justify-items: center;
  gap: 1.3rem;
  padding: clamp(2.5rem, 6vw, 4.5rem) 1rem;
  border-top: 1px solid var(--ink);
  text-align: center;
}
.gp-landing-close blockquote { margin: 0 0 0.6rem; display: grid; gap: 0.5rem; }
.gp-landing-close blockquote span { font-family: var(--font-serif); font-style: italic; font-size: 1.15rem; color: var(--muted-strong); }
.gp-landing-close cite { font-style: normal; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: var(--vermilion); }
.gp-landing-close .cta-row { justify-content: center; }

.gp-landing-foot {
  padding-top: 1.4rem;
  border-top: 1px solid var(--line);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
}
.gp-landing-foot a { display: inline-block; padding: 0.6rem 0.2rem; color: var(--muted); }
.gp-landing-foot a:hover { color: var(--accent); }

/* ── Product scenes ─────────────────────────────────────────── */
.lp-window {
  margin: 0;
  position: relative;
  border: 1px solid var(--line);
  border-radius: 24px;
  background: var(--panel-raised);
  box-shadow: 0 28px 60px -28px rgba(43, 40, 35, 0.28), 0 2px 6px rgba(43, 40, 35, 0.04);
  overflow: hidden;
  font-family: var(--font-sans);
  color: var(--ink);
  font-size: 14px;
}
.lp-window-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 12px 18px;
  border-bottom: 1px solid var(--line);
  background: var(--panel);
}
.lp-dots { display: inline-flex; gap: 6px; }
.lp-dots i { width: 9px; height: 9px; border-radius: 50%; background: var(--line-strong); }
.lp-rec { display: inline-flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--vermilion); }
.lp-rec span { width: 8px; height: 8px; border-radius: 50%; background: var(--vermilion); animation: lp-blink 1.4s ease-in-out infinite; }
.lp-eyebrow { font-size: 10.5px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); }
.lp-eyebrow.is-red { color: var(--vermilion); }
.lp-eyebrow.is-blue { color: var(--accent); }
.lp-note { display: grid; gap: 14px; padding: 22px 26px 26px; }
.lp-note-title { font-family: var(--font-serif); font-weight: 500; font-size: 30px; line-height: 1.1; }
.lp-note-title.is-small { font-size: 24px; }
.lp-strip { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-height: 34px; }
.lp-strip-count { font-size: 10.5px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--accent); margin-right: 4px; }
.lp-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 4px 4px 12px;
  border-radius: 999px;
  background: var(--panel-strong);
  color: var(--accent-strong);
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
}
.lp-chip em { font-family: var(--font-serif); color: var(--accent); }
.lp-chip.is-done { background: var(--accent-soft); box-shadow: inset 0 0 0 1px var(--accent-line); }
.lp-chip.is-new { animation: lp-pop 0.45s ease-out; }
.lp-chip-action {
  width: 22px; height: 22px; display: inline-grid; place-items: center;
  border-radius: 50%; background: var(--accent); color: var(--on-accent); font-size: 13px; font-weight: 700;
}
.lp-chip.is-done .lp-chip-action { background: transparent; color: var(--accent); }
.lp-lines { display: grid; gap: 10px; }
.lp-line { margin: 0; font-family: var(--font-serif); font-size: 17px; line-height: 1.6; color: var(--ink); }
.lp-line.is-new { animation: lp-rise 0.5s ease-out; }
.lp-line.is-waiting { visibility: hidden; }
.lp-own { transition: opacity 0.5s ease 0.6s; }
.lp-own.is-waiting { opacity: 0; }
.lp-verse.is-reserved { max-height: none; margin: 4px 0; transition: opacity 0.5s ease, transform 0.5s ease; transform: translateY(6px); }
.lp-verse.is-reserved.is-in { transform: none; }
.lp-line.is-old { color: color-mix(in srgb, var(--muted) 60%, transparent); }
.lp-line.is-mid { color: color-mix(in srgb, var(--ink) 62%, var(--panel-raised)); }
.lp-line u, .lp-body u { text-decoration-color: var(--accent-line); text-underline-offset: 3px; color: var(--accent-strong); }
.lp-time { font-family: var(--font-sans); font-size: 11px; font-weight: 600; color: var(--muted); margin-right: 10px; font-variant-numeric: tabular-nums; vertical-align: 2px; }
.lp-time.is-red { color: var(--vermilion); }
.lp-caret { display: inline-block; width: 2px; height: 1em; margin-left: 3px; vertical-align: -0.12em; background: var(--vermilion); animation: lp-blink 1s steps(1) infinite; }
.lp-verse {
  display: grid;
  gap: 6px;
  padding-left: 18px;
  border-left: 2px solid var(--accent);
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  transition: max-height 0.6s ease, opacity 0.5s ease 0.1s, margin 0.4s ease;
}
.lp-verse.is-in { max-height: 260px; opacity: 1; margin: 4px 0; }
.lp-verse-head { font-size: 10.5px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--accent); }
.lp-verse-text { font-family: var(--font-serif); font-style: italic; font-size: 17px; line-height: 1.65; color: var(--ink-soft); }
.lp-verse-text sup { font-style: normal; font-size: 0.62em; color: var(--accent); margin-right: 3px; font-family: var(--font-sans); font-weight: 700; }
.lp-verse-ref { font-size: 10.5px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--accent); }
.lp-body { margin: 0; font-family: var(--font-serif); font-size: 17px; line-height: 1.6; }

.lp-wave { flex: 1; min-width: 60px; height: 26px; display: inline-flex; align-items: center; gap: 3px; overflow: hidden; }
.lp-wave span { flex: 0 0 3px; border-radius: 2px; background: color-mix(in srgb, var(--vermilion) 55%, var(--line-strong)); }
.lp-wave.is-live span { animation: lp-wave 0.9s ease-in-out infinite alternate; }

/* Record */
.lp-record { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); }
.lp-record-main { display: grid; gap: 12px; align-content: start; padding: 24px 22px 18px 26px; border-top: 1px solid var(--ink); margin: 18px 0 0 18px; }
.lp-record-side { display: grid; gap: 10px; align-content: start; padding: 22px 20px 18px; }
.lp-detected { display: flex; align-items: center; gap: 10px; padding: 8px 4px; font-size: 12.5px; }
.lp-detected em { font-family: var(--font-serif); font-size: 18px; color: var(--accent); }
.lp-detected > span:nth-child(2) { flex: 1; display: grid; min-width: 0; }
.lp-detected small { color: var(--muted); font-size: 11px; }
.lp-detected.is-featured { padding: 12px; border-radius: 16px; border: 1.5px solid var(--accent-line); background: var(--accent-soft); }
.lp-pill { padding: 6px 12px; border-radius: 999px; background: var(--accent); color: var(--on-accent); font-size: 12px; font-weight: 600; }
.lp-inserted { font-size: 11.5px; font-weight: 700; color: var(--accent); }
.lp-record-bar {
  grid-column: 1 / -1;
  display: flex; align-items: center; gap: 14px;
  margin: 6px 16px 16px;
  padding: 12px 14px 12px 20px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--panel-raised);
  box-shadow: 0 12px 30px rgba(43, 40, 35, 0.1);
}
.lp-clock { font-size: 18px; font-weight: 600; font-variant-numeric: tabular-nums; }
.lp-pause { padding: 7px 14px; border: 1px solid var(--line-strong); border-radius: 999px; font-size: 12px; font-weight: 600; }
.lp-stop { position: relative; width: 44px; height: 44px; flex: none; border-radius: 50%; background: var(--vermilion); display: grid; place-items: center; }
.lp-stop::before { content: ''; position: absolute; inset: 0; border-radius: 50%; background: var(--vermilion); animation: lp-pulse 1.8s ease-out infinite; }
.lp-stop span { position: relative; width: 14px; height: 14px; border-radius: 3px; background: #fff; }

/* Scripture */
.lp-versebar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; padding: 16px 22px; border-bottom: 1px solid var(--line); background: var(--panel); }
.lp-toggle { display: inline-flex; padding: 3px; border: 1px solid var(--line-strong); border-radius: 999px; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; }
.lp-toggle b, .lp-toggle span { padding: 5px 10px; border-radius: 999px; }
.lp-toggle b { background: var(--accent); color: var(--on-accent); }
.lp-toggle span { color: var(--muted); }
.lp-search { padding: 7px 14px; border: 1px solid var(--line-strong); border-radius: 999px; font-size: 12px; font-weight: 600; }
.lp-versebar .lp-strip { flex-basis: 100%; }

/* Berea */
.lp-berea { display: grid; gap: 14px; padding: 24px 26px 26px; }
.lp-berea-head { display: grid; gap: 4px; }
.lp-steps { display: flex; gap: 8px; flex-wrap: wrap; }
.lp-steps span { display: inline-flex; align-items: center; gap: 8px; padding: 7px 14px 7px 8px; border-radius: 999px; background: var(--panel-strong); font-size: 12.5px; font-weight: 600; color: var(--muted-strong); }
.lp-steps b { width: 22px; height: 22px; display: inline-grid; place-items: center; border-radius: 50%; background: var(--panel-raised); font-family: var(--font-serif); font-weight: 500; color: var(--accent); }
.lp-steps .is-on { background: var(--accent); color: var(--on-accent); }
.lp-steps .is-on b { color: var(--accent); }
.lp-berea-card { display: grid; gap: 8px; padding: 16px 18px; border: 1px solid var(--line); border-radius: 18px; background: var(--panel); }
.lp-berea-card.is-quiet { background: transparent; }
.lp-q { font-size: 12.5px; font-weight: 700; color: var(--muted-strong); }
.lp-a { font-family: var(--font-serif); font-size: 16.5px; line-height: 1.6; }
.lp-tags { display: flex; gap: 6px; flex-wrap: wrap; }
.lp-tags span { padding: 4px 10px; border-radius: 999px; background: var(--accent-soft); color: var(--accent-strong); font-size: 12px; font-weight: 600; }

/* Groups */
.lp-groups { padding-bottom: 110px; }
.lp-group-head { display: flex; align-items: center; gap: 12px; padding: 18px 22px; border-bottom: 1px solid var(--line); }
.lp-group-head > span:last-child { display: grid; }
.lp-group-head small { color: var(--muted); font-size: 11.5px; }
.lp-avatar { width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center; background: var(--accent-soft); color: var(--accent-strong); font-family: var(--font-serif); font-size: 18px; }
.lp-feed { display: grid; gap: 12px; padding: 18px 22px; }
.lp-post { display: grid; gap: 6px; padding: 14px 16px; border: 1px solid var(--line); border-radius: 16px; background: var(--panel); }
.lp-post strong { font-family: var(--font-serif); font-weight: 500; font-size: 19px; }
.lp-post-text { font-family: var(--font-serif); font-size: 16px; line-height: 1.5; }
.lp-chips-inline { display: flex; gap: 6px; flex-wrap: wrap; }
.lp-chips-inline span { padding: 3px 10px; border-radius: 999px; background: var(--accent-soft); color: var(--accent-strong); font-size: 11.5px; font-weight: 700; }
.lp-bubble {
  position: absolute; right: 18px; bottom: 18px; width: min(300px, 72%);
  display: grid; gap: 8px; padding: 8px 8px 12px;
  border-radius: 18px 18px 4px 18px;
  background: #dcf5c9; color: #1f2b1a;
  box-shadow: 0 18px 40px rgba(43, 40, 35, 0.2);
  font-size: 13px;
}
.lp-bubble > span { padding: 0 6px; }
.lp-card { display: grid; gap: 3px; padding: 12px 14px; border-radius: 12px; background: #f7f5ef; color: #2b2823; }
.lp-card .lp-eyebrow { color: #b8432c; }
.lp-card strong { font-family: var(--font-serif); font-weight: 500; font-size: 20px; }
.lp-card small { color: #6c655b; }

/* Phone chrome: hidden on computers, shown inside a phone frame on phones. */
.lp-phone-top, .lp-phone-nav { display: none; }

@keyframes lp-rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@keyframes lp-pop { 0% { transform: scale(0.8); opacity: 0; } 70% { transform: scale(1.05); opacity: 1; } 100% { transform: scale(1); } }
@keyframes lp-blink { 50% { opacity: 0.25; } }
@keyframes lp-wave { from { transform: scaleY(0.35); } to { transform: scaleY(1); } }
@keyframes lp-pulse { 0% { transform: scale(1); opacity: 0.45; } 100% { transform: scale(1.6); opacity: 0; } }

@media (max-width: 640px) {
  /* Phones: get the product scene on screen sooner. */
  .gp-landing { gap: 3.5rem; padding-top: 1rem; }
  .gp-landing-hero { gap: 1.75rem; }
  .gp-landing-copy { gap: 0.95rem; }
  .gp-landing-title { font-size: 2.45rem; line-height: 1.04; }
  .gp-landing-lede { font-size: 1.05rem; line-height: 1.5; }
  .gp-landing-index { display: none; }
  /* One strong button; "See how it works" becomes a quiet link beneath it. */
  .gp-landing .cta-row { flex-direction: column; align-items: stretch; gap: 0.2rem; }
  .gp-landing .cta-row .button-secondary {
    min-height: 44px;
    border: 0;
    background: transparent;
    box-shadow: none;
    color: var(--accent);
    text-decoration: underline;
    text-decoration-color: var(--accent-line);
    text-underline-offset: 4px;
  }
  .gp-landing-small { margin-top: 0; text-align: center; }
  .gp-landing-hero .gp-landing-small { text-align: left; }
  .gp-landing-tag, .gp-landing-dash { display: none; }
  .gp-landing-bar { flex-wrap: nowrap; }
  .lp-record { grid-template-columns: minmax(0, 1fr); }
  .lp-record-main { margin: 14px 14px 0; padding: 18px 4px 4px; }
  .lp-record-side { padding: 14px 18px 6px; }
  .lp-note, .lp-berea { padding: 18px; }
  .lp-note-title { font-size: 25px; }
  .lp-line, .lp-body, .lp-verse-text { font-size: 15.5px; }
  .lp-groups { padding-bottom: 0; }
  .lp-bubble { position: relative; right: auto; bottom: auto; width: auto; margin: 0 14px 16px auto; max-width: 85%; }
  .gp-landing-index { margin-top: 0; }
}

@media (max-width: 640px) {
  /* A real phone shape: iPhone proportions, tabs at the bottom of the screen. */
  .lp-window {
    width: min(100%, 320px);
    margin: 0 auto;
    aspect-ratio: 9 / 19.5;
    display: flex;
    flex-direction: column;
    overflow: visible; /* lets the phone grow rather than cut content off */
    border: 9px solid #2b2823;
    border-radius: 46px;
    box-shadow: 0 30px 60px -30px rgba(43, 40, 35, 0.45);
    font-size: 13px;
  }
  .lp-window > div {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .lp-window .lp-phone-top { border-radius: 37px 37px 0 0; }
  .lp-window .lp-phone-nav { margin-top: auto; border-radius: 0 0 37px 37px; }
  .lp-record, .lp-berea { display: flex; flex-direction: column; }
  .lp-berea { gap: 14px; }
  .lp-record-side { gap: 8px; }
  .lp-record .lp-record-bar { margin-top: auto; }
  .lp-record .lp-phone-nav { margin-top: 0; }
  .lp-window-bar { display: none; }
  .lp-phone-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 20px 16px 10px;
    border-bottom: 1px solid var(--line);
    background: var(--panel);
  }
  .lp-phone-brand { font-size: 11px; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase; color: var(--accent); }
  .lp-phone-new { padding: 6px 12px; border-radius: 999px; background: var(--ink); color: var(--on-ink); font-size: 11px; font-weight: 600; }
  .lp-phone-top .lp-rec { font-size: 10px; }
  .lp-phone-nav {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    padding: 6px 6px 14px;
    border-top: 1px solid var(--line);
    background: var(--panel);
  }
  .lp-phone-nav span { display: grid; justify-items: center; gap: 2px; padding: 5px 0; border-radius: 10px; color: var(--muted); font-size: 9.5px; font-weight: 600; }
  .lp-phone-nav span.is-on { background: var(--accent-soft); color: var(--accent-strong); }
  /* Scenes with their own padding: let the phone bars run edge to edge. */
  .lp-berea > .lp-phone-top { margin: -18px -18px 0; }
  .lp-berea > .lp-phone-nav { margin: auto -18px -18px; }
  .lp-note { padding: 16px; gap: 12px; }
  .lp-note-title { font-size: 23px; }
  .lp-line, .lp-body, .lp-verse-text, .lp-a { font-size: 14.5px; }
  .lp-versebar { padding: 12px 14px; }
  .lp-record-main { margin: 12px 14px 0; }
  .lp-record-bar { margin: 6px 10px 12px; padding: 10px 10px 10px 14px; gap: 10px; }
  .lp-clock { font-size: 15px; }
  .lp-stop { width: 38px; height: 38px; }
  .lp-feed { padding: 14px; }
  .lp-group-head { padding: 14px 16px; }
  .lp-bubble { margin: 0 12px 14px auto; }
  .lp-record-main { border-top: 0; padding-top: 8px; }
  .lp-steps { gap: 5px; flex-wrap: nowrap; }
  .lp-steps span { padding: 5px 9px 5px 5px; gap: 5px; font-size: 11.5px; }
  .lp-steps b { width: 18px; height: 18px; font-size: 11px; }
}

@media (prefers-reduced-motion: reduce) {
  .lp-rec span, .lp-caret, .lp-wave.is-live span, .lp-stop::before, .lp-chip.is-new, .lp-line.is-new { animation: none; }
  .lp-verse { transition: none; }
}
`;
