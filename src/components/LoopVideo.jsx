import { useEffect, useRef, useState } from "react";
import { LuPause, LuPlay, LuVolume2, LuVolumeX } from "react-icons/lu";
import { useLanguage } from "../context/LanguageContext.jsx";

// A silent, looping background film. The page is rendered with the poster
// only: the poster is a <picture>, so each screen fetches its own frame and
// the video file is never part of the first paint. The film is attached
// after the page has loaded (eager) or when it comes near the viewport, it
// pauses off screen, and visitors who prefer reduced motion or save data see
// the poster with a play button instead of autoplay. A pause control is
// always offered (WCAG 2.2.2).
//
// sources: [{ src, poster, media? }] — the first whose media matches wins;
// the entry without media is the default.
export function LoopVideo({ sources, className = "", eager = false, controlLabel, soundControl = false }) {
  const { t } = useLanguage();
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const progressRef = useRef(null);
  const userPausedRef = useRef(false);
  const fallback = sources.find((source) => !source.media) || sources[0];

  useEffect(() => {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!video || !frame || typeof window === "undefined") return undefined;
    const media = (query) => (window.matchMedia ? window.matchMedia(query).matches : false);
    const reduced = media("(prefers-reduced-motion: reduce)");
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);
    const pick = sources.find((source) => source.media && media(source.media)) || fallback;
    let attached = false;
    let visible = false;
    let cancelled = false;

    const attach = () => {
      if (attached || cancelled) return;
      attached = true;
      video.src = pick.src;
      video.load();
    };
    const tryPlay = () => {
      if (!attached || userPausedRef.current || !visible) return;
      const result = video.play();
      if (result && result.catch) result.catch(() => {});
    };
    const onPlaying = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", onPause);

    if (reduced || saveData) {
      userPausedRef.current = true;
      setUserPaused(true);
    }

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          if (visible) {
            if (!eager && !userPausedRef.current) attach();
            tryPlay();
          } else if (attached) {
            video.pause();
          }
        }, { rootMargin: "200px 0px" })
      : null;
    if (observer) observer.observe(frame);
    else visible = true;

    let idle;
    const start = () => {
      idle = window.setTimeout(() => {
        if (!userPausedRef.current) { attach(); tryPlay(); }
      }, eager ? 600 : 0);
    };
    if (eager) {
      if (document.readyState === "complete") start();
      else window.addEventListener("load", start, { once: true });
    } else if (!observer && !userPausedRef.current) {
      attach();
      tryPlay();
    }

    frame.toggle = () => {
      if (video.paused) {
        userPausedRef.current = false;
        setUserPaused(false);
        visible = true;
        attach();
        tryPlay();
      } else {
        userPausedRef.current = true;
        setUserPaused(true);
        video.pause();
      }
    };

    return () => {
      cancelled = true;
      window.clearTimeout(idle);
      window.removeEventListener("load", start);
      if (observer) observer.disconnect();
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", onPause);
      video.pause();
    };
  }, [eager, fallback, sources]);

  const paused = userPaused || !playing;
  return (
    <div ref={frameRef} className={`loop-video ${className}`} data-playing={playing ? "true" : "false"}>
      <picture className="loop-video-poster" aria-hidden="true">
        {sources.filter((source) => source.media).map((source) => (
          <source key={source.poster} media={source.media} srcSet={source.poster} type="image/webp" />
        ))}
        <img src={fallback.poster} alt="" decoding="async" loading={eager ? "eager" : "lazy"} />
      </picture>
      <video
        ref={videoRef}
        className="loop-video-film"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden={soundControl ? undefined : "true"}
        aria-label={soundControl ? t("AALKC official film") : undefined}
        tabIndex={-1}
        disablePictureInPicture
        onVolumeChange={soundControl ? (event) => setMuted(event.currentTarget.muted) : undefined}
        onTimeUpdate={soundControl ? (event) => {
          const { currentTime, duration } = event.currentTarget;
          if (progressRef.current && duration) progressRef.current.style.transform = `scaleX(${currentTime / duration})`;
        } : undefined}
      />
      {soundControl && <span className="loop-video-progress" aria-hidden="true"><span ref={progressRef} /></span>}
      <button
        type="button"
        className="loop-video-toggle"
        aria-label={t(paused ? "Play background video" : "Pause background video")}
        onClick={() => frameRef.current && frameRef.current.toggle && frameRef.current.toggle()}
        title={controlLabel ? t(controlLabel) : undefined}
      >
        {paused ? <LuPlay aria-hidden="true" /> : <LuPause aria-hidden="true" />}
      </button>
      {soundControl && (
        <button
          type="button"
          className="loop-video-sound"
          aria-label={t("Sound")}
          aria-pressed={!muted}
          onClick={() => {
            const video = videoRef.current;
            if (!video) return;
            const next = !video.muted;
            video.muted = next;
            setMuted(next);
            if (!next && video.paused && frameRef.current && frameRef.current.toggle) frameRef.current.toggle();
          }}
        >
          {muted ? <LuVolumeX aria-hidden="true" /> : <LuVolume2 aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
