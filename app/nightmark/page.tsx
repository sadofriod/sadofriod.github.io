import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import './nightmark.css';

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://blog.ashesborn.cloud';
const PAGE_URL = `${SITE}/nightmark`;
const TITLE = 'Sleep Timer for Spotify & Apple Music — Nightmark';
const DESCRIPTION =
  'Your sleep timer stops at a fixed minute. Nightmark stops when your room goes quiet, then hands off to Shortcuts to pause the audio you already use.';
const TESTFLIGHT_HREF = 'mailto:justlikeashes@gmail.com?subject=Nightmark%20TestFlight';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
    types: { 'text/markdown': `${SITE}/nightmark.md` },
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: 'website',
    siteName: 'Ashes Born',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

const FAQ_ITEMS = [
  {
    question: 'Does Spotify have a built-in sleep timer?',
    answer:
      'Yes, Spotify has a built-in sleep timer for both podcasts and music. On a podcast screen, tap the moon or timer icon to pick a duration or end of episode; for music, tap the three-dot menu on the Now Playing screen. Both options still stop after a fixed countdown rather than when you fall asleep.',
  },
  {
    question: 'Can an iPhone app pause Spotify automatically?',
    answer:
      'No, iOS does not allow one third-party app to pause another app’s playback directly. Apple restricts playback control across apps to the system and Shortcuts. Nightmark detects when your room has gone quiet and sends a local trigger so your Shortcuts automation runs the system Play/Pause action at the right moment.',
  },
  {
    question: 'Does this work with Audible, Overcast or YouTube?',
    answer:
      'Yes, Nightmark works with any app that routes audio through the system Now Playing controls, including Audible, Overcast, Pocket Casts, Apple Podcasts, Spotify, Apple Music, and YouTube. Because the pause is performed by Apple Shortcuts at the iOS media control layer, every audio app responds to the same handoff.',
  },
  {
    question: 'Does it record my room?',
    answer:
      'No, Nightmark never records, saves, or uploads audio from your microphone. It calculates short loudness readings in memory every 200 ms, compares them against your room’s baseline noise floor, and immediately discards each sample. Listening only runs during your scheduled bedtime window before playback stops.',
  },
  {
    question: 'What if the Shortcut does not run?',
    answer:
      'If Nightmark does not receive a completion receipt from Shortcuts within 8 seconds, it switches to a fallback state and shows a manual mute button. Because Shortcuts automations depend on your iOS automation settings, Nightmark does not guarantee every handoff succeeds and surfaces the fallback control immediately.',
  },
];

export default function NightmarkPage() {
  const softwareJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Nightmark',
    description: DESCRIPTION,
    url: PAGE_URL,
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'iOS 18+, watchOS 11+',
    offers: {
      '@type': 'Offer',
      price: 19.99,
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Organization',
      name: 'Ashes Born',
      url: 'https://ashesborn.cloud',
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Nightmark',
        item: PAGE_URL,
      },
    ],
  };

  return (
    <main className="nightmark-shell">
      <JsonLd data={softwareJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <nav className="nightmark-breadcrumb" aria-label="Breadcrumb">
        <Link className="brutal-link" href="/">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span>Nightmark</span>
      </nav>

      <header className="nightmark-hero">
        <p className="nightmark-kicker">Nightmark · iOS &amp; Apple Watch</p>
        <h1 className="nightmark-h1">Sleep timer for Spotify and Apple Music</h1>
        <p className="nightmark-lead">
          A sleep timer normally stops playback after a fixed number of minutes. Nightmark stops it
          when the room goes quiet instead: it listens for stillness on your iPhone, then runs a
          Shortcut that pauses whatever is playing and turns on Sleep Focus. Spotify, Apple Music
          and podcasts all behave the same way, because the pause comes from iOS, not from inside
          each app.
        </p>
        <div className="nightmark-actions">
          <a className="brutal-btn brutal-btn--ink" href={TESTFLIGHT_HREF}>
            Join the TestFlight list
          </a>
          <span className="nightmark-meta-note">iPhone · iOS 27 for automatic pause, iOS 18+ for the app</span>
        </div>
      </header>

      <section className="nightmark-shots" aria-label="Nightmark screens">
        <div className="nightmark-shots__grid">
          <img
            className="nightmark-shot"
            src="/nightmark/phone-tonight.png"
            alt="Nightmark Tonight screen on an iPhone, showing the bedtime listening window before it is armed."
            width={1206}
            height={2622}
            loading="lazy"
          />
          <img
            className="nightmark-shot"
            src="/nightmark/phone-active.png"
            alt="Nightmark Active screen on an iPhone, showing the app listening for the room to go quiet."
            width={1206}
            height={2622}
            loading="lazy"
          />
          <img
            className="nightmark-shot"
            src="/nightmark/phone-stopped.png"
            alt="Nightmark Stopped screen on an iPhone, showing playback paused after the room went quiet."
            width={1206}
            height={2622}
            loading="lazy"
          />
        </div>
        <p className="nightmark-shots__caption">
          Prototype screens, captured from the iOS simulator build. The App Store version ships after
          the TestFlight round.
        </p>
      </section>

      <div className="nightmark-grid nightmark-grid--two">
        <section className="nightmark-section">
          <h2 className="nightmark-h2">Set a sleep timer in Spotify</h2>
          <ol className="nightmark-steps">
            <li>
              <strong>For podcasts:</strong> open the podcast player screen, tap the timer icon,
              and pick 5, 10, 15, 30, 45 minutes, or End of episode.
            </li>
            <li>
              <strong>For music:</strong> open the Now Playing screen, tap the three-dot menu in the
              top corner, and choose Sleep timer.
            </li>
            <li>
              <strong>Connected devices:</strong> since 2025, Spotify also lets you stop playback on
              a connected speaker or device from your phone using the same timer menu.
            </li>
          </ol>
          <p className="nightmark-callout">
            Spotify&apos;s timer stops at a fixed time — it does not know whether you are asleep.
          </p>
        </section>

        <section className="nightmark-section">
          <h2 className="nightmark-h2">Apple Music has no sleep timer on iPhone</h2>
          <p className="nightmark-p">
            Apple Music on iOS has no built-in sleep timer inside the app. To stop Apple Music after
            a countdown on iPhone, you have to use Apple&apos;s built-in Clock app instead:
          </p>
          <ol className="nightmark-steps">
            <li>
              Open <strong>Clock</strong> and switch to the <strong>Timers</strong> tab.
            </li>
            <li>
              Tap <strong>When Timer Ends</strong>, scroll to the bottom, and choose{' '}
              <strong>Stop Playing</strong>.
            </li>
            <li>Set your duration and tap Start.</li>
          </ol>
          <p className="nightmark-callout">
            The Clock app&apos;s Stop Playing is a fixed timer too: it stops the device&apos;s audio
            at the minute you chose, asleep or not.
          </p>
        </section>
      </div>

      <section className="nightmark-section nightmark-section--pink">
        <h2 className="nightmark-h2">Why fixed timers fail</h2>
        <p className="nightmark-p">
          You do not fall asleep at the same minute every night. Some evenings you drift off in ten
          minutes; other nights take forty minutes of tossing before the room settles.
        </p>
        <p className="nightmark-p">
          Pick a short countdown and the audio cuts out while you are still awake, forcing you to
          pick up a bright screen and restart the queue. Pick a safe long countdown and your queue
          plays into an empty room for hours.
        </p>
        <p className="nightmark-p">
          A hard timer cutoff also erases your place. In the morning you are left scrubbing backward
          through a podcast or audiobook trying to guess the last sentence you remember hearing.
        </p>
      </section>

      <section className="nightmark-section">
        <h2 className="nightmark-h2">Pause media when you fall asleep</h2>
        <p className="nightmark-p">
          That phrase is what people type when a timer has already failed them. Nightmark pauses
          media when you fall asleep rather than when a clock runs out: the trigger is the room
          going quiet, and the pause is performed by iOS, so it works for podcasts, audiobooks,
          music and video alike.
        </p>
      </section>

      <section className="nightmark-section nightmark-section--blue">
        <h2 className="nightmark-h2">How Nightmark decides</h2>
        <ul className="nightmark-list">
          <li>
            <strong>Local loudness window:</strong> Nightmark only listens inside your 60-minute
            bedtime window. It measures room loudness every 200 ms, spends the first 3 minutes
            learning your room&apos;s baseline noise floor, and waits for 6 consecutive minutes below
            that floor before treating the room as quiet.
          </li>
          <li>
            <strong>Shortcuts handoff:</strong> once the room stays quiet, Nightmark fires a local
            notification. An iOS 27 &ldquo;When Notification Received&rdquo; automation runs your
            Shortcut:{' '}
            <span className="nightmark-code">
              Play/Pause → Set Volume 0% → Set Focus Sleep → On
            </span>
            .
          </li>
          <li>
            <strong>Morning bookmark:</strong> Nightmark saves the timestamp when playback stopped
            and gives you one-tap 30-second, 1-minute, or 3-minute rewind options in the morning.
          </li>
        </ul>

        <div className="nightmark-negations">
          <p className="nightmark-negations__title">What Nightmark does not do</p>
          <ul>
            <li>Nightmark does not record audio. Loudness is computed in memory and discarded.</li>
            <li>
              Apple does not let any app pause another app. The pause is performed by Shortcuts,
              which you install once.
            </li>
            <li>Nightmark is not a medical device and does not measure sleep stages.</li>
          </ul>
        </div>
      </section>

      <section className="nightmark-section">
        <h2 className="nightmark-h2">Resume a paused podcast in the morning</h2>
        <p className="nightmark-p">
          When playback stops, Nightmark records the position instead of clearing it. In the morning
          you get three choices — back 30 seconds, one minute, or three minutes — because the last
          thing you remember hearing is rarely the last thing that played.
        </p>
      </section>

      <div className="nightmark-grid nightmark-grid--two">
        <section className="nightmark-section">
          <h2 className="nightmark-h2">What you install</h2>
          <ol className="nightmark-steps">
            <li>Install Nightmark from TestFlight on your iPhone.</li>
            <li>Install the 6-action Nightmark Shortcut provided inside the app.</li>
            <li>
              Open Shortcuts, find the automation you just created, turn on Allow Running When
              Locked and turn off Confirm Before Run, so that the automation can run while your
              phone is locked.
            </li>
            <li>Tap the Nightmark watch complication before bed to arm your bedtime window.</li>
          </ol>
        </section>

        <section className="nightmark-section nightmark-section--mint">
          <h2 className="nightmark-h2">On Apple Watch</h2>
          <ul className="nightmark-list">
            <li>
              <strong>One-tap start:</strong> launch a bedtime listening session straight from your
              watch face complication without picking up your phone.
            </li>
            <li>
              <strong>Double Tap mute:</strong> pinch twice with your fingers while audio is playing
              to mute playback immediately.
            </li>
            <li>
              <strong>Silent wrist wake:</strong> wake up to gentle wrist haptics in the morning
              with no speaker alarm.
            </li>
          </ul>
          <img
            className="nightmark-watch"
            src="/nightmark/watch-bot.jpg"
            alt="Nightmark Apple Watch design mock-up showing the bedtime watch face."
            width={1600}
            height={1130}
            loading="lazy"
          />
        </section>
      </div>

      <section className="nightmark-section">
        <h2 className="nightmark-h2">Pricing</h2>
        <p className="nightmark-p">
          <strong>
            $19.99 a year, 7-day trial. One subscription covers the iPhone app and the Watch app.
          </strong>
        </p>
        <p className="nightmark-p">
          Nightmark is free while in TestFlight beta while we finalize the Shortcuts handoff and
          Watch companion behavior.
        </p>
      </section>

      <section className="nightmark-section">
        <h2 className="nightmark-h2">Frequently asked</h2>
        <div className="nightmark-faq">
          {FAQ_ITEMS.map((item) => (
            <details className="nightmark-faq__item" key={item.question}>
              <summary className="nightmark-faq__q">{item.question}</summary>
              <p className="nightmark-faq__a">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="nightmark-cta-card">
        <p className="nightmark-kicker">TestFlight access</p>
        <p className="nightmark-p">
          Want to test stillness-based sleep stopping with Spotify, Apple Music, or your podcast
          app on iOS?
        </p>
        <a className="brutal-btn brutal-btn--ink" href={TESTFLIGHT_HREF}>
          Join the TestFlight list
        </a>
      </section>

      <footer className="nightmark-footer">
        <nav className="nightmark-footer__links" aria-label="Footer">
          <a className="brutal-link" href="/privacy">
            Privacy
          </a>
          <a className="brutal-link" href="mailto:justlikeashes@gmail.com">
            Contact
          </a>
          <a
            className="brutal-link"
            href="https://github.com/sadofriod"
            target="_blank"
            rel="noopener noreferrer"
          >
            Source
          </a>
        </nav>
        <p className="nightmark-footer__note">
          Nightmark is built by Ashes Born Trade and Services Limited.
        </p>
      </footer>
    </main>
  );
}
