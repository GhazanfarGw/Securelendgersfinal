import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { Container, SectionHeader, ButtonLink } from "../../ui";
import { pushEvent } from "../../lib/analytics";

const STEPS = [
  { title: "Tell us what happened", text: "A short, confidential form. No passwords, keys or seed phrases." },
  { title: "We review your case", text: "Your evidence, the platform involved and the on-chain trail." },
  { title: "You get an honest plan", text: "What is realistic, the steps and any costs, before paid work starts." },
  { title: "We act and follow through", text: "Tracing, documents, escalation and reports, then we help you lock things down." },
];

export default function HowItWorks() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const v = videoRef.current;
    if (!v) return;
    v.play();
    setPlaying(true);
    pushEvent("video_start", { video_title: "How a case review works", page_path: window.location.pathname });
  };

  return (
    <section className="py-16 md:py-24">
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="How it works"
            title="From “what do I do now?” to a clear plan"
            intro="Whether your crypto is stuck, frozen, stolen or locked away, every case starts the same way."
            align="left"
          />
          <ol className="mt-8 space-y-5">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
                <div>
                  <p className="font-semibold text-ink-900">{s.title}</p>
                  <p className="mt-1 text-ink-600 leading-relaxed">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <ButtonLink to="/case-review" size="lg" className="mt-9" arrow>
            Start case review
          </ButtonLink>
        </div>

        <div className="lg:col-span-7">
          <figure>
            <div className="relative overflow-hidden rounded-[1.75rem] bg-ink-950 ring-1 ring-ink-200 shadow-[0_40px_80px_-30px_rgba(6,13,34,0.55)]">
              <video
                ref={videoRef}
                className="block aspect-video w-full"
                poster="/media/how-it-works-poster.jpg"
                preload="none"
                playsInline
                controls={playing}
                onEnded={() => {
                  setPlaying(false);
                  pushEvent("video_complete", { video_title: "How a case review works", page_path: window.location.pathname });
                }}
              >
                <source src="/media/how-it-works.mp4" type="video/mp4" />
                <track kind="captions" src="/media/how-it-works.vtt" srcLang="en" label="English" default />
              </video>
              {!playing && (
                <button
                  type="button"
                  onClick={play}
                  className="group absolute inset-0 flex items-center justify-center bg-ink-950/10"
                  aria-label="Play video: how a case review works"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-brand-600 shadow-2xl transition group-hover:scale-105">
                    <Play size={32} className="ml-1" fill="currentColor" aria-hidden="true" />
                  </span>
                </button>
              )}
            </div>
            <figcaption className="mt-3 text-sm text-ink-500">Watch: how a case review works (under a minute, no sound needed)</figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
