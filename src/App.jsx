import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Disc3, VolumeX } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TouchGate } from './components/TouchGate';
import { Preloader } from './components/Preloader';
import { PasscodeGate } from './components/PasscodeGate';
import { HeroSection } from './components/HeroSection';
import { CoupleProfile } from './components/CoupleProfile';
import { LoveStory } from './components/LoveStory';
import { StoryPage } from './components/StoryPage';
import { EventDetails } from './components/EventDetails';
import { PhotoGallery } from './components/PhotoGallery';
import { RsvpAndPass } from './components/RsvpAndPass';
import { WeddingGift } from './components/WeddingGift';
import { WishesSection } from './components/WishesSection';
import { Footer } from './components/Footer';

const SONG_TITLE = "It's Been a Long, Long Time - Harry James (From Avengers: Endgame)";
const STORY_ROUTE = '/the-story-of-jacobbills';

function readStoredGuest() {
  try {
    const raw = sessionStorage.getItem('jn_guest');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [stage, setStage] = useState('touch-gate'); // 'touch-gate' | 'preloading' | 'passcode'
  const [guest, setGuest] = useState(readStoredGuest);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [showMarquee, setShowMarquee] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);

  const isStoryRoute = pathname.startsWith(STORY_ROUTE);
  const isUnlocked = Boolean(guest);

  const audioRef = useRef(null);
  const videoRef = useRef(null);
  const userPausedMusicRef = useRef(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const ensureVideoPlays = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.setAttribute('muted', '');
    vid.muted = true;
    vid.defaultMuted = true;
    vid.setAttribute('playsinline', '');
    vid.setAttribute('webkit-playsinline', 'true');
    if (vid.paused) {
      vid.play().catch(() => {});
    }
  };

  useEffect(() => {
    ensureVideoPlays();
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    try {
      if (guest) {
        sessionStorage.setItem('jn_guest', JSON.stringify(guest));
      } else {
        sessionStorage.removeItem('jn_guest');
      }
    } catch {
      // Ignore storage errors
    }
  }, [guest]);

  // Periodic 20s cycle: hide initial pill after 15s, then re-expand for 15s every 20s
  useEffect(() => {
    if (!musicPlaying || (stage !== 'passcode' && !isUnlocked)) return;

    let hideTimer;
    let loopTimer;

    const scheduleCycle = (showNow) => {
      if (showNow) setShowMarquee(true);
      hideTimer = setTimeout(() => {
        setShowMarquee(false);
        loopTimer = setTimeout(() => scheduleCycle(true), 5000);
      }, 15000);
    };

    scheduleCycle(false);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(loopTimer);
    };
  }, [musicPlaying, stage, isUnlocked]);

  const startMusicWithMarquee = (respectUserPause = false) => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    if (respectUserPause && userPausedMusicRef.current) return;
    audio.volume = 0.45;
    audio
      .play()
      .then(() => {
        userPausedMusicRef.current = false;
        setMusicPlaying(true);
        setShowMarquee(true);
      })
      .catch(() => setMusicPlaying(false));
  };

  const handleTriggerMedia = () => {
    ensureVideoPlays();
    userPausedMusicRef.current = false;
    startMusicWithMarquee(false);
  };

  const handleUnlockAudio = () => {
    ensureVideoPlays();
    startMusicWithMarquee(true);
  };

  const handleUnlockGuest = (unlockedGuest) => {
    ensureVideoPlays();
    window.scrollTo(0, 0);
    setGuest(unlockedGuest);
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicPlaying) {
      userPausedMusicRef.current = true;
      audio.pause();
      setMusicPlaying(false);
      setShowMarquee(false);
    } else {
      userPausedMusicRef.current = false;
      audio.volume = 0.45;
      audio
        .play()
        .then(() => {
          setMusicPlaying(true);
          setShowMarquee(true);
        })
        .catch(() => setMusicPlaying(false));
    }
  };

  const handleTouchGateComplete = useCallback(() => {
    setStage('preloading');
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setStage('passcode');
  }, []);

  const handleReadMore = useCallback((chapterNum) => {
    window.history.pushState({}, '', `${STORY_ROUTE}#chapter-${chapterNum}`);
    setPathname(STORY_ROUTE);
    window.scrollTo(0, 0);
  }, []);

  const handleBackFromStory = useCallback(() => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    if (guest) {
      setTimeout(() => {
        document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    } else {
      setStage('passcode');
    }
  }, [guest]);

  return (
    <AnimatePresence mode="wait">
      {isStoryRoute ? (
        <motion.div
          key="story-page-route"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <StoryPage onBack={handleBackFromStory} />
        </motion.div>
      ) : (
        <motion.div
          key="invitation-route"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Persistent Global Looping Background Video at z-0 */}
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
              className="fixed inset-0 z-0 w-full h-full object-cover pointer-events-none"
            />
          )}

          {/* Readability Scrim Layer at z-[1] */}
          <div
            className={`fixed inset-0 z-[1] pointer-events-none transition-colors duration-700 ${
              videoMissing || (!isUnlocked && stage !== 'passcode')
                ? 'bg-[#541621]'
                : 'bg-[#2B070E]/28'
            }`}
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
                : 'fixed inset-0 z-10 h-[100dvh] w-full bg-transparent flex justify-center overflow-hidden'
            }
          >
            <div className="relative z-10 w-full max-w-[430px] mx-auto bg-transparent shadow-[0_0_80px_rgba(20,4,7,0.55)] sm:border-x sm:border-[#DFCFC2]/35">
              <div className="pointer-events-none fixed inset-0 z-30 paper-grain" aria-hidden="true" />

              <AnimatePresence mode="wait">
                {!isUnlocked && stage === 'touch-gate' && (
                  <TouchGate
                    key="touch-gate"
                    onTriggerMedia={handleTriggerMedia}
                    onComplete={handleTouchGateComplete}
                  />
                )}

                {!isUnlocked && stage === 'preloading' && (
                  <Preloader
                    key="preloader"
                    videoRef={videoRef}
                    onComplete={handlePreloaderComplete}
                  />
                )}
              </AnimatePresence>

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
                    className="relative z-10 bg-transparent overflow-x-clip"
                  >
                    <HeroSection guest={guest} />
                    <CoupleProfile />
                    <LoveStory onReadMore={handleReadMore} />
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
          {(stage !== 'touch-gate' || isUnlocked) && (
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
                {(stage === 'passcode' || isUnlocked) && showMarquee && musicPlaying && (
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
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;
