import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Disc3, VolumeX } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TouchGate } from './components/TouchGate';
import { Preloader } from './components/Preloader';
import { PasscodeGate } from './components/PasscodeGate';
import { HeroSection } from './components/HeroSection';
import { CoupleProfile } from './components/CoupleProfile';
import { LoveStory } from './components/LoveStory';
import { CinematicFilm } from './components/CinematicFilm';
import { EventDetails } from './components/EventDetails';
import { PhotoGallery } from './components/PhotoGallery';
import { RsvpAndPass } from './components/RsvpAndPass';
import { WeddingGift } from './components/WeddingGift';
import { WishesSection } from './components/WishesSection';
import { Footer } from './components/Footer';

const SONG_TITLE = "It's Been a Long, Long Time - Harry James (From Avengers: Endgame)";

export function App() {
  const [stage, setStage] = useState('touch-gate'); // 'touch-gate' | 'preloading' | 'passcode'
  const [guest, setGuest] = useState(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [showMarquee, setShowMarquee] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);

  const audioRef = useRef(null);
  const videoRef = useRef(null);
  const wasPlayingBeforeVideoRef = useRef(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const ensureVideoPlays = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.defaultMuted = true;
    vid.setAttribute('playsinline', '');
    vid.setAttribute('webkit-playsinline', 'true');
    if (vid.paused) {
      vid.play().catch(() => {});
    }
  };

  useEffect(() => {
    let active = true;
    fetch('/videos/gate-bg.mp4', { method: 'HEAD' })
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        if (!res.ok || ct.includes('text/html')) {
          console.warn(
            '[Background Video] public/videos/gate-bg.mp4 is missing. Place your MP4 file in public/videos/gate-bg.mp4.'
          );
          if (active) setVideoMissing(true);
        } else {
          ensureVideoPlays();
        }
      })
      .catch(() => {
        if (active) setVideoMissing(true);
      });
    return () => {
      active = false;
    };
  }, []);

  // Periodic 20s cycle: hide initial pill after 15s, then re-expand for 15s every 20s
  useEffect(() => {
    if (!musicPlaying) return;

    let hideTimer = setTimeout(() => setShowMarquee(false), 15000);
    const interval = setInterval(() => {
      setShowMarquee(true);
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => setShowMarquee(false), 15000);
    }, 20000);

    return () => {
      clearInterval(interval);
      clearTimeout(hideTimer);
    };
  }, [musicPlaying]);

  const startMusicWithMarquee = () => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    audio.volume = 0.45;
    audio
      .play()
      .then(() => {
        setMusicPlaying(true);
        setShowMarquee(true);
      })
      .catch(() => setMusicPlaying(false));
  };

  const handleTriggerMedia = () => {
    ensureVideoPlays();
    startMusicWithMarquee();
  };

  const handleUnlockAudio = () => {
    ensureVideoPlays();
    startMusicWithMarquee();
  };

  const handleUnlockGuest = (unlockedGuest) => {
    window.scrollTo(0, 0);
    setGuest(unlockedGuest);
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
      setShowMarquee(false);
    } else {
      audio
        .play()
        .then(() => {
          setMusicPlaying(true);
          setShowMarquee(true);
        })
        .catch(() => setMusicPlaying(false));
    }
  };

  const handleCinematicPlay = () => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      wasPlayingBeforeVideoRef.current = true;
      audio.pause();
      setMusicPlaying(false);
      setShowMarquee(false);
    } else {
      wasPlayingBeforeVideoRef.current = false;
    }
  };

  const handleCinematicPauseOrEnd = () => {
    const audio = audioRef.current;
    if (audio && wasPlayingBeforeVideoRef.current) {
      wasPlayingBeforeVideoRef.current = false;
      audio
        .play()
        .then(() => {
          setMusicPlaying(true);
          setShowMarquee(true);
        })
        .catch(() => setMusicPlaying(false));
    }
  };

  const isUnlocked = Boolean(guest);

  return (
    <>
      {/* Persistent Global Looping Background Video at -z-10 (never covered by #root) */}
      {!videoMissing && (
        <video
          ref={videoRef}
          src="/videos/gate-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={ensureVideoPlays}
          onCanPlay={ensureVideoPlays}
          onError={() => {
            console.warn(
              '[Background Video] Failed to load public/videos/gate-bg.mp4. Falling back to Burgundy backdrop.'
            );
            setVideoMissing(true);
          }}
          className="fixed inset-0 -z-10 w-full h-full object-cover pointer-events-none transform-gpu will-change-transform backface-hidden"
        />
      )}

      {/* Dark Scrim Layer at z-0 */}
      <div
        className="fixed inset-0 z-0 pointer-events-none bg-[#541621]/45 transform-gpu will-change-transform backface-hidden"
        aria-hidden="true"
      />

      {/* Single Persistent Audio Element */}
      <audio ref={audioRef} src="/audio/wedding-bgm.mp3" loop preload="auto" />

      {/* Top Scroll-Progress Bar (visible once unlocked) */}
      {isUnlocked && (
        <motion.div
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="fixed top-0 left-0 right-0 h-1 z-50 bg-gradient-to-r from-[#541621] via-[#DFCFC2] to-[#CE9997]"
        />
      )}

      {/* Main UI Wrapper at relative z-10 */}
      <div
        className={
          isUnlocked
            ? 'relative z-10 w-full bg-transparent flex justify-center'
            : 'fixed inset-0 z-10 h-screen w-full bg-transparent flex justify-center overflow-hidden'
        }
      >
        <div className="relative z-10 w-full max-w-[430px] mx-auto bg-transparent shadow-[0_0_80px_rgba(20,4,7,0.55)] sm:border-x sm:border-[#DFCFC2]/35">
          <div className="pointer-events-none fixed inset-0 z-30 paper-grain" aria-hidden="true" />

          {/* Preloader mounts ONLY after TouchGate completes (stage === 'preloading') */}
          {!isUnlocked && stage === 'preloading' && (
            <Preloader videoRef={videoRef} onComplete={() => setStage('passcode')} />
          )}

          {!isUnlocked && stage === 'touch-gate' && (
            <TouchGate
              onTriggerMedia={handleTriggerMedia}
              onComplete={() => setStage('preloading')}
            />
          )}

          <AnimatePresence>
            {!isUnlocked && stage === 'passcode' && (
              <PasscodeGate
                key="passcode-gate"
                onUnlock={handleUnlockGuest}
                onUnlockAudio={handleUnlockAudio}
              />
            )}
          </AnimatePresence>

          {isUnlocked && (
            <ErrorBoundary>
              <motion.main
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="relative z-10 bg-transparent overflow-x-hidden"
              >
                <HeroSection guest={guest} />
                <CoupleProfile />
                <LoveStory />
                <CinematicFilm
                  onVideoPlay={handleCinematicPlay}
                  onVideoPauseOrEnd={handleCinematicPauseOrEnd}
                />
                <EventDetails />
                <PhotoGallery />
                <RsvpAndPass guest={guest} onRsvpComplete={setGuest} />
                <WeddingGift />
                <WishesSection guest={guest} />
                <Footer />
              </motion.main>
            </ErrorBoundary>
          )}
        </div>
      </div>

      {/* Bottom-Left Floating Music Disc + Compact Marquee Pill */}
      <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2">
        <button
          type="button"
          onClick={handleToggleMusic}
          aria-label={musicPlaying ? 'Pause background music' : 'Play background music'}
          title={musicPlaying ? 'Music: Playing' : 'Music: Paused'}
          className="relative shrink-0 flex items-center justify-center w-11 h-11 rounded-full wax-seal-3d border border-[#F7EFE8]/75 text-[#541621] shadow-xl cursor-pointer transition-transform hover:scale-105"
        >
          {musicPlaying && (
            <span className="absolute -inset-1.5 rounded-full border border-[#DFCFC2]/60 animate-ping opacity-50" />
          )}
          {musicPlaying ? (
            <Disc3 className="w-5 h-5 animate-spin-slow" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
        </button>

        <AnimatePresence>
          {showMarquee && musicPlaying && (
            <motion.div
              initial={{ maxWidth: 0, opacity: 0 }}
              animate={{ maxWidth: 210, opacity: 1 }}
              exit={{ maxWidth: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-8 px-3.5 flex items-center rounded-full bg-[#541621]/92 border border-[#DFCFC2]/40 overflow-hidden shadow-lg"
            >
              <div className="w-full overflow-hidden [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                <div className="animate-jn-marquee text-[10px] tracking-wider text-[#F5E8DC]">
                  <span className="pr-10">{SONG_TITLE}</span>
                  <span className="pr-10">{SONG_TITLE}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export default App;
