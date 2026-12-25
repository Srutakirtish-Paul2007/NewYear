import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SITE_CONFIG } from "../INFO CHANGE/customize";
import { EnvelopeGate } from "./components/EnvelopeGate";
import { HeroSection } from "./components/HeroSection";
import { SkyCanvas, type SkyCanvasHandle } from "./components/SkyCanvas";
import {
  GallerySection,
  LightboxModal,
  LoveLetterSection,
  ReasonsSection,
  WishLanternSection
} from "./components/StorySections";
import type {
  BollywoodSongId,
  DotPalette,
  FrameStyle,
  GiftConfig,
  MemoryPhotoItem,
  PortraitMode
} from "./types/gift";
import { hexToRgbString } from "./utils/imageUtils";
import { BOLLYWOOD_SONGS, soundEngine } from "./utils/musicBox";

interface HerPortraitOverrides {
  extraPhotos: string[];
  activePhotoIndex: number;
  frameStyle?: FrameStyle;
  mode?: PortraitMode;
  palette?: DotPalette;
  dotLevel?: number;
}

export default function App() {
  const [herOverrides, setHerOverrides] = useState<HerPortraitOverrides>({
    extraPhotos: [],
    activePhotoIndex: 0
  });

  const allHeroPhotos = useMemo(() => {
    const baseList = [SITE_CONFIG.heroPhoto, ...(SITE_CONFIG.alternatePhotos || [])].filter(Boolean);
    return [...baseList, ...herOverrides.extraPhotos];
  }, [herOverrides.extraPhotos]);

  const safePhotoIndex =
    allHeroPhotos.length > 0 ? herOverrides.activePhotoIndex % allHeroPhotos.length : 0;

  // Merge live VS Code INFO CHANGE/customize.ts config with her on-page portrait tweaks
  const config: GiftConfig = useMemo(
    () => ({
      ...SITE_CONFIG,
      heroPhoto: allHeroPhotos[safePhotoIndex] ?? SITE_CONFIG.heroPhoto,
      frameStyle: herOverrides.frameStyle ?? SITE_CONFIG.frameStyle,
      dotted: {
        ...SITE_CONFIG.dotted,
        mode: herOverrides.mode ?? SITE_CONFIG.dotted.mode,
        palette: herOverrides.palette ?? SITE_CONFIG.dotted.palette,
        dotLevel: herOverrides.dotLevel ?? SITE_CONFIG.dotted.dotLevel
      }
    }),
    [allHeroPhotos, safePhotoIndex, herOverrides]
  );

  const [gateOpened, setGateOpened] = useState<boolean>(!config.design.showEnvelope);
  const [musicPlaying, setMusicPlaying] = useState<boolean>(false);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);
  const [currentSong, setCurrentSong] = useState(() => soundEngine.getCurrentSong());
  const [autoCycle, setAutoCycle] = useState<boolean>(() => soundEngine.isAutoCycleEnabled());
  const [songMenuOpen, setSongMenuOpen] = useState<boolean>(false);
  const [lightboxMemory, setLightboxMemory] = useState<MemoryPhotoItem | null>(null);

  const skyRef = useRef<SkyCanvasHandle | null>(null);
  const songPickerRef = useRef<HTMLDivElement | null>(null);
  const userPausedRef = useRef(false);

  // Sync song state from soundEngine
  useEffect(() => {
    return soundEngine.subscribe(() => {
      setCurrentSong(soundEngine.getCurrentSong());
      setAutoCycle(soundEngine.isAutoCycleEnabled());
      setMusicPlaying(soundEngine.isMusicPlaying);
    });
  }, []);

  // Close Bollywood song menu on outside click or Escape
  useEffect(() => {
    if (!songMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (songPickerRef.current && !songPickerRef.current.contains(e.target as Node)) {
        setSongMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSongMenuOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [songMenuOpen]);

  // Configure Hindi Bollywood romantic playlist & start music on load
  useEffect(() => {
    soundEngine.configure({
      songId: SITE_CONFIG.music?.defaultSong ?? "midnight-medley",
      autoCycle: SITE_CONFIG.music?.autoCycle ?? true,
      customAudioUrl: SITE_CONFIG.music?.customAudioUrl,
      customAudioTitle: SITE_CONFIG.music?.customAudioTitle
    });
    if (soundEngine.startMusic()) {
      setMusicPlaying(true);
    }

    const handleFirstInteraction = () => {
      if (userPausedRef.current) return;
      void soundEngine.unlockAndResumeMusic();
      if (!soundEngine.isMusicPlaying && soundEngine.startMusic()) {
        setMusicPlaying(true);
      }
    };

    window.addEventListener("pointerdown", handleFirstInteraction, { passive: true });
    window.addEventListener("touchstart", handleFirstInteraction, { passive: true });
    window.addEventListener("keydown", handleFirstInteraction, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      soundEngine.stopMusic();
    };
  }, []);

  // Apply design tokens & attributes onto document body
  useEffect(() => {
    const b = document.body;
    b.setAttribute("data-theme", config.design.theme);
    b.setAttribute("data-font", config.design.fontStyle);
    b.setAttribute("data-layout", config.design.heroLayout);
    b.setAttribute("data-surface", config.design.surfaceStyle);

    const a1 = config.design.customAccent;
    const a2 = config.design.customAccent2;
    const rgb1 = a1 ? hexToRgbString(a1) : null;
    const rgb2 = a2 ? hexToRgbString(a2) : null;

    if (rgb1) {
      b.style.setProperty("--accent", a1);
      b.style.setProperty("--accent-rgb", rgb1);
      b.style.setProperty("--border-soft", `rgba(${rgb1}, 0.24)`);
      b.style.setProperty("--border-strong", `rgba(${rgb1}, 0.5)`);
      b.style.setProperty("--bg-glow", `rgba(${rgb1}, 0.16)`);
    } else {
      b.style.removeProperty("--accent");
      b.style.removeProperty("--accent-rgb");
      b.style.removeProperty("--border-soft");
      b.style.removeProperty("--border-strong");
      b.style.removeProperty("--bg-glow");
    }

    if (rgb2) {
      b.style.setProperty("--accent-2", a2);
      b.style.setProperty("--accent2-rgb", rgb2);
    } else {
      b.style.removeProperty("--accent-2");
      b.style.removeProperty("--accent2-rgb");
    }

    const her = config.herName.trim() || "My Love";
    document.title = `Happy New Year 2027 — For ${her}`;
  }, [config.design, config.herName]);

  // Scroll reveal observer
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [config.design.sections]);

  const handleOpenGift = () => {
    setGateOpened(true);
    if (!soundMuted) {
      soundEngine.unlock();
      soundEngine.playGrandCelebration();
      if (soundEngine.startMusic()) setMusicPlaying(true);
    }
    skyRef.current?.launchGrandShow();
  };

  const handleToggleMusic = () => {
    const playing = soundEngine.toggleMusic();
    userPausedRef.current = !playing;
    setMusicPlaying(playing);
    if (playing) setSoundMuted(soundEngine.isMuted);
  };

  const handleToggleMute = () => {
    soundEngine.unlock();
    const muted = soundEngine.toggleMute();
    setSoundMuted(muted);
  };

  const handleSelectSong = (songId: BollywoodSongId) => {
    soundEngine.unlock();
    userPausedRef.current = false;
    if (soundMuted) setSoundMuted(soundEngine.setMuted(false));
    soundEngine.setSong(songId, true);
    setMusicPlaying(soundEngine.isMusicPlaying);
    setSongMenuOpen(false);
  };

  const handleMidnightReached = useCallback(() => {
    if (gateOpened) {
      if (!soundMuted) soundEngine.playGrandCelebration();
      skyRef.current?.launchGrandShow();
    }
  }, [gateOpened, soundMuted]);

  const her = config.herName.trim() || "My Love";
  const yours = config.yourName.trim() || "Yours Forever";

  return (
    <>
      <SkyCanvas
        ref={skyRef}
        theme={config.design.theme}
        fireworkMode={config.design.fireworkMode}
        floatingPetals={config.design.floatingPetals}
        customAccent={config.design.customAccent}
        customAccent2={config.design.customAccent2}
      />
      <div className="ambient-orb orb-1" />
      <div className="ambient-orb orb-2" />

      <header className="top-bar">
        <div className="brand-pill">
          ✨ 2027 <span className="hide-xs">• For {her}</span>
        </div>
        <div className="top-actions">
          <button
            type="button"
            className="icon-pill-btn"
            onClick={() => {
              soundEngine.unlock();
              skyRef.current?.launchFireworks(5);
            }}
            title="Launch New Year Fireworks"
          >
            🎆 <span className="hide-xs">Fireworks</span>
          </button>
          <div className="song-picker-wrap" ref={songPickerRef}>
            <button
              type="button"
              className={`icon-pill-btn song-picker-trigger ${songMenuOpen ? "active" : ""}`}
              onClick={() => setSongMenuOpen((o) => !o)}
              aria-expanded={songMenuOpen}
              title="Choose Hindi Bollywood Romantic Song"
            >
              🎶 <span className="song-pill-name">{currentSong.title}</span>
              <span className="song-caret">▾</span>
            </button>

            {songMenuOpen && (
              <div className="song-menu" role="menu" aria-label="Bollywood Romantic Songs">
                <div className="song-menu-header">
                  <span>Hindi Romantic Playlist</span>
                  <button
                    type="button"
                    className="song-mini-btn"
                    onClick={() => {
                      soundEngine.unlock();
                      userPausedRef.current = false;
                      if (soundMuted) setSoundMuted(soundEngine.setMuted(false));
                      soundEngine.nextSong();
                    }}
                    title="Play next Bollywood song"
                  >
                    Next ⏭
                  </button>
                </div>
                <div className="song-menu-list">
                  {BOLLYWOOD_SONGS.map((song) => {
                    const isActive = currentSong.id === song.id;
                    return (
                      <button
                        key={song.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={isActive}
                        className={`song-menu-item ${isActive ? "active" : ""}`}
                        onClick={() => handleSelectSong(song.id)}
                      >
                        <div className="song-item-main">
                          <span className="song-item-title">
                            {isActive ? "♥ " : ""}
                            {song.title}
                          </span>
                          <span className="song-item-sub">{song.subtitle}</span>
                        </div>
                        <span className="song-item-mood">{song.mood}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="song-menu-footer">
                  <button
                    type="button"
                    className={`song-cycle-toggle ${autoCycle ? "active" : ""}`}
                    onClick={() => soundEngine.setAutoCycle(!autoCycle)}
                  >
                    {autoCycle ? "🔁 Auto-cycle songs: On" : "🔂 Loop current song"}
                  </button>
                </div>
              </div>
            )}
          </div>
          <button type="button" className="icon-pill-btn" onClick={handleToggleMusic}>
            🎵 <span>{musicPlaying ? "Pause" : "Play"}</span>
            <span className="hide-xs">Music</span>
          </button>
          <button
            type="button"
            className="icon-pill-btn"
            onClick={handleToggleMute}
            aria-pressed={soundMuted}
            title={soundMuted ? "Unmute All Sound" : "Mute All Sound"}
          >
            {soundMuted ? "🔇" : "🔊"}
            <span className="hide-xs">{soundMuted ? "Muted" : "Sound"}</span>
          </button>
        </div>
      </header>

      {config.design.showEnvelope && (
        <EnvelopeGate
          herName={her}
          isOpen={gateOpened}
          soundMuted={soundMuted}
          teaseGate={config.teaseGate}
          onOpenGift={handleOpenGift}
          onToggleMute={handleToggleMute}
          onCaughtYou={() => {
            if (!soundMuted) {
              soundEngine.unlock();
              soundEngine.playGrandCelebration();
            }
            skyRef.current?.launchFireworks(4);
          }}
          onTeaseTap={(x, y, stepIdx) => {
            soundEngine.playBlushTap(stepIdx);
            if (!musicPlaying && !soundMuted && soundEngine.startMusic()) {
              setMusicPlaying(true);
            }
            skyRef.current?.spawnMiniBurst(x, y);
          }}
        />
      )}

      <main>
        <HeroSection
          config={config}
          gateOpened={gateOpened}
          photoCount={allHeroPhotos.length}
          activePhotoIndex={safePhotoIndex}
          hasCustomPortraitReset={
            herOverrides.extraPhotos.length > 0 || safePhotoIndex !== 0 || herOverrides.dotLevel !== undefined
          }
          onCelebrateFireworks={() => {
            soundEngine.unlock();
            skyRef.current?.launchGrandShow();
          }}
          onPortraitModeChange={(mode) =>
            setHerOverrides((prev) => ({ ...prev, mode }))
          }
          onPortraitPaletteChange={(palette) =>
            setHerOverrides((prev) => ({ ...prev, palette }))
          }
          onDotLevelChange={(dotLevel) =>
            setHerOverrides((prev) => ({ ...prev, dotLevel }))
          }
          onFrameStyleCycle={(frameStyle) =>
            setHerOverrides((prev) => ({ ...prev, frameStyle }))
          }
          onNextPhoto={() =>
            setHerOverrides((prev) => ({
              ...prev,
              activePhotoIndex:
                allHeroPhotos.length > 0 ? (safePhotoIndex + 1) % allHeroPhotos.length : 0
            }))
          }
          onAddAlternatePhotos={(newUrls) =>
            setHerOverrides((prev) => {
              const baseCount = [SITE_CONFIG.heroPhoto, ...(SITE_CONFIG.alternatePhotos || [])].filter(Boolean).length;
              const nextExtras = [...prev.extraPhotos, ...newUrls];
              return {
                ...prev,
                extraPhotos: nextExtras,
                activePhotoIndex: baseCount + prev.extraPhotos.length
              };
            })
          }
          onHerPhotoReset={() =>
            setHerOverrides((prev) => ({
              ...prev,
              extraPhotos: [],
              activePhotoIndex: 0,
              dotLevel: undefined
            }))
          }
          onMidnightReached={handleMidnightReached}
        />

        {config.design.sections.letter && (
          <LoveLetterSection
            herName={her}
            yourName={yours}
            heading={config.letterHeading}
            body={config.letterBody}
            closing={config.letterClosing}
          />
        )}

        {config.design.sections.reasons && (
          <ReasonsSection
            reasons={config.reasons}
            onCardReveal={(x, y) => {
              soundEngine.playKeepsakeChime();
              skyRef.current?.spawnMiniBurst(x, y);
            }}
          />
        )}

        {config.design.sections.memories && (
          <GallerySection
            memories={config.memories}
            onSelectPhoto={(mem) => setLightboxMemory(mem)}
          />
        )}

        {config.design.sections.wish && (
          <WishLanternSection
            onSendLantern={(wish) => {
              soundEngine.playLanternRelease();
              skyRef.current?.releaseLantern(wish);
              skyRef.current?.launchFireworks(4);
            }}
          />
        )}
      </main>

      <footer>
        Made with love for <span>{her}</span> •{" "}
        <span className="footer-heart">♥</span> 2027
      </footer>

      <LightboxModal memory={lightboxMemory} onClose={() => setLightboxMemory(null)} />
    </>
  );
}
