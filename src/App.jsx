import { useEffect, useState } from "react";

// ---- Easy settings -------------------------------------------------------
const PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.workonlineextra.remotejobs";
const REDIRECT_SECONDS = 100; // how long the page shows before redirecting
// --------------------------------------------------------------------------

const steps = [
  { title: "Join", text: "Install the app and create your profile. It takes a few minutes." },
  { title: "Pick work", text: "Tasks and paid surveys are matched to your profile." },
  { title: "Get paid", text: "Every completed task or survey adds cash to your balance. Cash out to M‑Pesa." },
];

const features = [
  { title: "Direct M‑Pesa payouts", text: "Earn from tasks and surveys, then receive your payout straight to M‑Pesa. No delays, no confusion." },
  { title: "Tasks and surveys for everyone", text: "Choose small online jobs, or share your opinion on brands, apps, services, lifestyle and entertainment." },
  { title: "Work when it suits you", text: "Morning, evening or anytime in between. No fixed hours and no pressure." },
  { title: "Better rewards over time", text: "Active users unlock higher‑paying tasks, exclusive surveys, bonuses and special earning opportunities." },
  { title: "Privacy first", text: "Your details are handled securely and never shared without your permission." },
  { title: "Clean and simple design", text: "Easy navigation makes finding tasks and finishing surveys quick and hassle‑free." },
];

const work = ["Data entry", "App testing", "Image labelling", "Brand surveys", "Lifestyle surveys", "Entertainment surveys"];

function RedirectBar({ left, paused, onStay }) {
  return (
    <div className="bar" role="status" aria-live="polite">
      <div className="bar-inner">
        <span className="ring" aria-hidden="true">
          <svg viewBox="0 0 36 36">
            <circle className="ring-track" cx="18" cy="18" r="15" />
            <circle
              className="ring-fill"
              cx="18"
              cy="18"
              r="15"
              style={{
                animationDuration: `${REDIRECT_SECONDS}s`,
                animationPlayState: paused ? "paused" : "running",
              }}
            />
          </svg>
          <b>{paused ? "II" : left}</b>
        </span>
        <p className="bar-text">
          {paused
            ? "Redirect paused. Open Google Play when you're ready."
            : `Taking you to Google Play in ${left}s…`}
        </p>
        <div className="bar-actions">
          <a className="btn btn-sun" href={PLAY_URL}>Go now</a>
          {!paused && (
            <button className="btn btn-ghost" onClick={onStay}>Stay here</button>
          )}
        </div>
      </div>
    </div>
  );
}

function PlayButton({ variant = "sun" }) {
  return (
    <a className={`btn btn-big btn-${variant}`} href={PLAY_URL}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path fill="currentColor" d="M4.5 2.6a1.6 1.6 0 0 0-.5 1.2v16.4c0 .5.2.9.5 1.2l9.2-9.4L4.5 2.6zm10.6 10.5 2.6 2.6-11 6.2 8.4-8.8zm0-2.2L6.7 2.1l11 6.2-2.6 2.6zm4-1.6-3 1.7-2.9-2.9 2.9-2.9 3 1.7c.9.5.9 2.9 0 3.4z" />
      </svg>
      Get it on Google Play
    </a>
  );
}

function Phone() {
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone-notch" />
      <div className="phone-head">
        <span>WorkOnline</span>
        <small>Tasks for you</small>
      </div>
      <ul className="phone-list">
        <li><span>Label 20 images</span><em className="chip chip-done">Done</em></li>
        <li><span>Phone brand survey</span><em className="chip chip-done">Done</em></li>
        <li><span>Test a new app</span><em className="chip chip-open">Open</em></li>
        <li><span>Data entry: 15 rows</span><em className="chip chip-open">Open</em></li>
      </ul>
      <div className="toast">
        <span className="toast-dot" />
        <div>
          <strong>M‑PESA</strong>
          <p>Your payout has been sent</p>
        </div>
      </div>
      <p className="phone-note">Illustration</p>
    </div>
  );
}

export default function App() {
  const [left, setLeft] = useState(REDIRECT_SECONDS);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [paused]);

  useEffect(() => {
    if (left === 0 && !paused) window.location.replace(PLAY_URL);
  }, [left, paused]);

  return (
    <>
      <RedirectBar left={left} paused={paused} onStay={() => setPaused(true)} />

      <header className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="brand">WorkOnline: Earn to M‑Pesa</p>
            <h1>Spare minutes in. M‑Pesa out.</h1>
            <p className="lead">
              Short tasks and paid surveys matched to your profile. Finish one,
              and cash is added to your balance, ready to be paid straight to
              your M‑Pesa.
            </p>
            <PlayButton />
            <p className="hero-sub">Free to install. Works on your smartphone.</p>
          </div>
          <Phone />
        </div>
      </header>

      <main>
        <section className="section wrap">
          <h2>Use the time you already have</h2>
          <p className="section-lead">
            Open the app while travelling, on a break or at home. Everything is
            simple, fast and built to run smoothly on your phone.
          </p>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="step-n">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>Work that fits in your pocket</h2>
            <ul className="tags">
              {work.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section wrap">
          <h2>Why people use WorkOnline</h2>
          <dl className="features">
            {features.map((f) => (
              <div key={f.title} className="feature">
                <dt>{f.title}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="cta">
          <div className="wrap cta-inner">
            <h2>Ready to start earning?</h2>
            <p>Track your earnings, get reliable payments and unlock better opportunities the more you stay active.</p>
            <PlayButton />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p>© {new Date().getFullYear()} WorkOnline. Earnings depend on the tasks and surveys available to you.</p>
        </div>
      </footer>
    </>
  );
}
