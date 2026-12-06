'use client';

import type React from 'react';
import { useEffect, useState } from 'react';

/**
 * Small, faithful pieces of the real app for the landing page ("show, don't tell").
 * They are illustrations: each is one labelled image to assistive tech, with its insides hidden.
 */

function Waveform({ bars = 34, live = true }: { bars?: number; live?: boolean }) {
  return (
    <span className={`lp-wave${live ? ' is-live' : ''}`} aria-hidden="true">
      {Array.from({ length: bars }, (_, index) => (
        <span key={index} style={{ animationDelay: `${(index % 9) * 0.09}s`, height: `${30 + ((index * 37) % 70)}%` }} />
      ))}
    </span>
  );
}


type Tab = 'notes' | 'record' | 'berea' | 'groups' | 'account';

const TAB_ICONS: Record<Tab, React.ReactNode> = {
  notes: <path d="M7 4h10a1 1 0 0 1 1 1v14l-6-3-6 3V5a1 1 0 0 1 1-1z" />,
  record: (
    <>
      <rect height="11" rx="3" width="6" x="9" y="3" />
      <path d="M6 11a6 6 0 0 0 12 0M12 17v4" />
    </>
  ),
  berea: <path d="M4 5.5C6.5 4 9.5 4 12 6c2.5-2 5.5-2 8-.5V19c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5z" />,
  groups: (
    <>
      <circle cx="9" cy="9" r="3" />
      <circle cx="17" cy="10" r="2.4" />
      <path d="M3.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5M15 15c2.4 0 4.5 1.2 5.5 4" />
    </>
  ),
  account: (
    <>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 20c1.2-3.5 3.8-5 7-5s5.8 1.5 7 5" />
    </>
  ),
};

const TAB_LABELS: Record<Tab, string> = { notes: 'Notes', record: 'Record', berea: 'Berea', groups: 'Groups', account: 'Account' };

/** The app's own top bar, as it looks on a phone (shown only on small screens). */
function PhoneTop({ right }: { right?: React.ReactNode }) {
  return (
    <div className="lp-phone-top">
      <span className="lp-phone-brand">GospelPad</span>
      {right ?? <span className="lp-phone-new">New note</span>}
    </div>
  );
}

/** The app's bottom tabs on a phone, with the scene's tab lit (shown only on small screens). */
function PhoneNav({ active }: { active: Tab }) {
  return (
    <div className="lp-phone-nav">
      {(Object.keys(TAB_LABELS) as Tab[]).map((tab) => (
        <span className={tab === active ? 'is-on' : undefined} key={tab}>
          <svg fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24" width="18">
            {TAB_ICONS[tab]}
          </svg>
          {TAB_LABELS[tab]}
        </span>
      ))}
    </div>
  );
}

const HERO_LINES = [
  { at: '24:02', text: 'Paul is writing from a prison cell, and still the word he keeps coming back to is joy.' },
  { at: '24:19', text: 'In nothing be anxious, but in everything, by prayer, let your requests be made known to God.' },
  { at: '24:31', text: 'And the peace of God will guard your hearts. That’s Philippians 4:7.' },
];

/** The hero: a sermon being written down, a verse spotted, and dropped into the note. */
export function HeroScene() {
  // 0–2: transcript lines arrive · 3: verse spotted · 4: inserted · 5: hold
  const [step, setStep] = useState(5);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    setStep(0);
    const timer = window.setInterval(() => setStep((value) => (value >= 7 ? 0 : value + 1)), 1500);
    return () => window.clearInterval(timer);
  }, []);

  const shown = Math.min(step + 1, 3);
  const spotted = step >= 3;
  const inserted = step >= 4;

  return (
    <figure className="lp-window lp-hero-scene" role="img" aria-label="GospelPad writing down a sermon as it is preached, spotting Philippians 4:7 and inserting the verse into the note">
      <div aria-hidden="true">
        <div className="lp-window-bar">
          <span className="lp-dots"><i /><i /><i /></span>
          <span className="lp-rec"><span /> Recording · Sunday sermon</span>
        </div>
        <PhoneTop right={<span className="lp-rec"><span /> Recording</span>} />

        <div className="lp-note">
          <span className="lp-eyebrow is-red">Sunday · Grace Fellowship</span>
          <span className="lp-note-title">Peace That Guards</span>

          <div className="lp-strip">
            <span className="lp-strip-count">{spotted ? '1 verse' : 'Listening'}</span>
            {spotted ? (
              <span className={`lp-chip${inserted ? ' is-done' : ' is-new'}`}>
                <em>¶</em> Philippians 4:7
                <span className="lp-chip-action">{inserted ? '✓' : '+'}</span>
              </span>
            ) : (
              <Waveform bars={18} />
            )}
          </div>

          <div className="lp-lines">
            {HERO_LINES.map((line, index) => (
              <p
                className={`lp-line${index >= shown ? ' is-waiting' : ''}${index === shown - 1 && !inserted ? ' is-new' : ''}`}
                key={line.at}
              >
                <span className="lp-time">{line.at}</span>
                {index === 2 && spotted ? (
                  <>
                    And the peace of God will guard your hearts. That’s <u>Philippians 4:7</u>.
                  </>
                ) : (
                  line.text
                )}
              </p>
            ))}
          </div>

          <div className={`lp-verse is-reserved${inserted ? ' is-in' : ''}`}>
            <span className="lp-verse-text">
              And the peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ
              Jesus.
            </span>
            <span className="lp-verse-ref">Philippians 4:7 · WEB</span>
          </div>
          <p className={`lp-body lp-own${inserted ? '' : ' is-waiting'}`}>
            My takeaway: pray first. The peace follows.<span className="lp-caret" />
          </p>
        </div>
        <PhoneNav active="record" />
      </div>
    </figure>
  );
}

/** Record: live transcript, verses detected, the record bar. */
export function RecordScene() {
  return (
    <figure className="lp-window" role="img" aria-label="The Record screen: a timestamped live transcript, a list of verses detected with an Insert button, and the recording controls">
      <div aria-hidden="true" className="lp-record">
        <PhoneTop right={<span className="lp-rec"><span /> Recording</span>} />
        <div className="lp-record-main">
          <p className="lp-line is-old"><span className="lp-time">18:02</span>Do not be anxious about anything…</p>
          <p className="lp-line is-mid"><span className="lp-time">21:47</span>He says, present your requests to God, with thanksgiving.</p>
          <p className="lp-line"><span className="lp-time is-red">24:31</span>And the peace of God will guard your hearts. Philippians 4:7<span className="lp-caret" /></p>
        </div>
        <div className="lp-record-side">
          <span className="lp-eyebrow is-blue">Verses detected</span>
          <div className="lp-detected is-featured">
            <em>¶</em>
            <span><strong>Philippians 4:7</strong><small>Heard at 24:31 · just now</small></span>
            <span className="lp-pill">Insert</span>
          </div>
          <div className="lp-detected">
            <em>¶</em>
            <span><strong>Philippians 4:6</strong><small>Heard at 18:02</small></span>
            <span className="lp-inserted">Inserted</span>
          </div>
        </div>
        <div className="lp-record-bar">
          <span className="lp-clock">24:31</span>
          <Waveform />
          <span className="lp-pause">Pause</span>
          <span className="lp-stop"><span /></span>
        </div>
        <PhoneNav active="record" />
      </div>
    </figure>
  );
}

/** Scripture: the sticky verse bar and a passage styled inside the note. */
export function ScriptureScene() {
  return (
    <figure className="lp-window" role="img" aria-label="A note with a verse bar listing Psalm 23:1-2, John 10:11 and Ezekiel 34:12, a WEB or KJV switch, and Psalm 23 inserted into the note with its line breaks">
      <div aria-hidden="true">
        <PhoneTop />
        <div className="lp-versebar">
          <span className="lp-toggle"><b>WEB</b><span>KJV</span></span>
          <span className="lp-search">Search scripture</span>
          <span className="lp-strip">
            <span className="lp-strip-count">3 verses</span>
            <span className="lp-chip is-done"><em>¶</em> Psalm 23:1-2<span className="lp-chip-action">✓</span></span>
            <span className="lp-chip"><em>¶</em> John 10:11<span className="lp-chip-action">+</span></span>
            <span className="lp-chip"><em>¶</em> Ezekiel 34:12<span className="lp-chip-action">+</span></span>
          </span>
        </div>
        <div className="lp-note">
          <p className="lp-body">The shepherd psalm starts with who God is before it says anything about us.</p>
          <div className="lp-verse is-in">
            <span className="lp-verse-head">Psalm 23:1-2 (WEB)</span>
            <span className="lp-verse-text">
              <sup>1</sup>Yahweh is my shepherd;<br />
              I shall lack nothing.<br />
              <sup>2</sup>He makes me lie down in green pastures.<br />
              He leads me beside still waters.
            </span>
          </div>
          <p className="lp-body">Jesus picks this up in <u>John 10:11</u>: the good shepherd lays down his life.</p>
        </div>
        <PhoneNav active="notes" />
      </div>
    </figure>
  );
}

/** Guided study (Berea): observe, interpret, apply on a passage. */
export function BereaScene() {
  return (
    <figure className="lp-window" role="img" aria-label="Berea guided study on Philippians 4:6-7, open on the Observe step with a question and a written answer, and Interpret and Apply steps to follow">
      <div aria-hidden="true" className="lp-berea">
        <PhoneTop />
        <div className="lp-berea-head">
          <span className="lp-eyebrow is-blue">Berea study</span>
          <span className="lp-note-title is-small">Philippians 4:6-7</span>
        </div>
        <div className="lp-steps">
          <span className="is-on"><b>1</b> Observe</span>
          <span><b>2</b> Interpret</span>
          <span><b>3</b> Apply</span>
        </div>
        <div className="lp-berea-card">
          <span className="lp-q">What does the passage say will guard our hearts?</span>
          <span className="lp-a">The peace of God, which is beyond understanding. It comes after prayer with thanksgiving, not after the worry goes away.<span className="lp-caret" /></span>
        </div>
        <div className="lp-berea-card is-quiet lp-desktop-only">
          <span className="lp-q">Repeated words</span>
          <span className="lp-tags"><span>peace</span><span>prayer</span><span>hearts</span></span>
        </div>
        <PhoneNav active="berea" />
      </div>
    </figure>
  );
}

/** Groups: a group feed and a shared link as it appears in a chat. */
export function GroupsScene() {
  return (
    <figure className="lp-window lp-groups" role="img" aria-label="A small group's feed with a shared sermon note and a prayer request, and the same note shared in a chat as a preview card">
      <div aria-hidden="true">
        <PhoneTop />
        <div className="lp-group-head">
          <span className="lp-avatar">W</span>
          <span><strong>Wednesday Night Study</strong><small>Group feed</small></span>
        </div>
        <div className="lp-feed">
          <div className="lp-post">
            <span className="lp-eyebrow">Shared note</span>
            <strong>Peace That Guards</strong>
            <span className="lp-chips-inline"><span>¶ Philippians 4:6</span><span>¶ Philippians 4:7</span></span>
          </div>
          <div className="lp-post">
            <span className="lp-eyebrow is-red">Prayer request</span>
            <span className="lp-post-text">Please pray for my mum’s operation on Friday.</span>
          </div>
        </div>
        <div className="lp-bubble">
          <div className="lp-card">
            <span className="lp-eyebrow is-red">Sermon notes · Sunday</span>
            <strong>Peace That Guards</strong>
            <small>gospelpad.com</small>
          </div>
          <span>Here are my notes from this morning.</span>
        </div>
        <PhoneNav active="groups" />
      </div>
    </figure>
  );
}
