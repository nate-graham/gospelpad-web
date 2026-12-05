import { ReactNode } from 'react';
import Link from 'next/link';
import { BereaScene, GroupsScene, HeroScene, RecordScene, ScriptureScene } from '@/components/marketing/landing-scenes';
import { LANDING_STYLES } from '@/components/marketing/landing-styles';

const FEATURES: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  body: string;
  tag?: string;
  scene: ReactNode;
}[] = [
  {
    id: 'record',
    eyebrow: 'Record',
    title: (
      <>
        Hear the sermon. <em>Keep every verse.</em>
      </>
    ),
    body: 'Record or speak as the pastor preaches. Your words appear as they’re said, and every verse mentioned is spotted, ready to drop into your notes with one tap.',
    scene: <RecordScene />,
  },
  {
    id: 'scripture',
    eyebrow: 'Scripture',
    title: (
      <>
        The verse, right where <em>you mention it.</em>
      </>
    ),
    body: 'Type “Psalm 23” and it’s found. Insert it in WEB or KJV and it sits in your note, line for line, styled so you can find it again. Every verse in the note stays one tap away.',
    scene: <ScriptureScene />,
  },
  {
    id: 'berea',
    eyebrow: 'Guided study',
    tag: 'Berea · Premium',
    title: (
      <>
        Study a passage the way <em>the Bereans did.</em>
      </>
    ),
    body: 'Berea walks you through any passage in three steps: observe what it says, interpret what it means, and apply it to your life. Named after the believers in Acts 17:11 who searched the Scriptures daily.',
    scene: <BereaScene />,
  },
  {
    id: 'groups',
    eyebrow: 'Groups',
    title: (
      <>
        Bring your <em>small group</em> along.
      </>
    ),
    body: 'Share notes and prayer requests with your group, post announcements, or send a link that opens as a preview card in WhatsApp.',
    scene: <GroupsScene />,
  },
];

export function MarketingHero({ actions }: { actions: ReactNode }) {
  return (
    <div className="gp-landing">
      <header className="gp-landing-bar">
        <span className="gp-landing-brand">
          <span>GospelPad</span>
          <span aria-hidden="true" className="gp-landing-dash" />
          <span className="gp-landing-tag">The Digital Sanctuary</span>
        </span>
        <Link className="gp-landing-signin" href="/auth/sign-in">
          Sign in
        </Link>
      </header>

      <section className="gp-landing-hero" aria-labelledby="landing-title">
        <div className="gp-landing-copy">
          <h1 className="gp-landing-title" id="landing-title">
            Where your notes meet the <em>Word.</em>
          </h1>
          <p className="gp-landing-lede">
            Take notes on sermons, Bible study and prayer. GospelPad finds every verse you mention and keeps it right
            beside your words.
          </p>
          <div className="cta-row">{actions}</div>
          <p className="gp-landing-small">Free to start · Works in your browser</p>
        </div>
        <div className="gp-landing-visual">
          <HeroScene />
        </div>
      </section>

      <nav aria-label="What GospelPad does" className="gp-landing-index">
        {FEATURES.map((feature, index) => (
          <a href={`#${feature.id}`} key={feature.id}>
            <span>0{index + 1}</span>
            {feature.eyebrow}
          </a>
        ))}
      </nav>

      {FEATURES.map((feature, index) => (
        <section aria-labelledby={`${feature.id}-title`} className={`gp-feature${index % 2 ? ' is-flipped' : ''}`} id={feature.id} key={feature.id}>
          <div className="gp-feature-copy">
            <span className="gp-feature-eyebrow">
              <span>0{index + 1}</span>
              {feature.eyebrow}
              {feature.tag ? <span className="gp-feature-tag">{feature.tag}</span> : null}
            </span>
            <h2 id={`${feature.id}-title`}>{feature.title}</h2>
            <p>{feature.body}</p>
          </div>
          <div className="gp-feature-visual">{feature.scene}</div>
        </section>
      ))}

      <section className="gp-landing-close" aria-labelledby="close-title">
        <blockquote>
          <span>“Your word is a lamp to my feet, and a light for my path.”</span>
          <cite>Psalm 119:105 · WEB</cite>
        </blockquote>
        <h2 id="close-title">Bring your notes to the Word.</h2>
        <div className="cta-row">{actions}</div>
        <p className="gp-landing-small">Free to start · Works in your browser</p>
      </section>

      <footer className="gp-landing-foot">
        <span>© GospelPad</span>
        <span>
          <a href="/pricing">Plans</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a>
        </span>
      </footer>

      <style>{LANDING_STYLES}</style>
    </div>
  );
}
