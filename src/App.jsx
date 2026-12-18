import { useCallback, useEffect, useRef, useState } from 'react';
import EnvelopeIntro from './components/EnvelopeIntro';
import Snowfall from './components/Snowfall';
import HeroSection from './components/HeroSection';
import WaveDivider from './components/WaveDivider';
import DinnerTickets from './components/DinnerTickets';
import LyricsPlayer from './components/LyricsPlayer';
import MiniPlayer from './components/MiniPlayer';
import LetterRoulette from './components/LetterRoulette';
import LetterModal from './components/LetterModal';
import FooterSection from './components/FooterSection';

export default function App() {
  const audioRef = useRef(null);
  const lyricsSectionRef = useRef(null);

  const [introVisible, setIntroVisible] = useState(true);
  const [introOpening, setIntroOpening] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showMiniPlayer, setShowMiniPlayer] = useState(false);
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [activeLetter, setActiveLetter] = useState(null);
  const [spinSignal, setSpinSignal] = useState(0);

  // Sync audio element events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration || 0);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  // Show floating mini player when LyricsPlayer is scrolled out of view
  useEffect(() => {
    const target = lyricsSectionRef.current;
    if (!target || introVisible) {
      setShowMiniPlayer(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowMiniPlayer(!entry.isIntersecting);
      },
      { threshold: 0.12 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [introVisible]);

  const handleOpenIntro = useCallback((withMusic) => {
    const audio = audioRef.current;
    if (withMusic && audio) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    }
    setIntroOpening(true);
    setTimeout(() => {
      setIntroVisible(false);
    }, 580);
  }, []);

  const handleTogglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  }, []);

  const handleSeek = useCallback((seconds) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = seconds;
    setCurrentTime(seconds);
    if (audio.paused) {
      audio.play().catch(() => {});
    }
  }, []);

  const handleSpinAgainFromModal = useCallback(() => {
    setActiveLetter(null);
    setSpinSignal((prev) => prev + 1);
  }, []);

  return (
    <>
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/all-i-want-for-christmas.mp3`}
        preload="auto"
      />

      <Snowfall enabled={snowEnabled} />

      {introVisible && (
        <EnvelopeIntro isOpening={introOpening} onOpen={handleOpenIntro} />
      )}

      <div className="app-stage">
        <main className="festive-sheet">
          <HeroSection />
          <WaveDivider fill="#F6EFE4" />

          <DinnerTickets />

          <WaveDivider fill="#114434" />
          <LyricsPlayer
            sectionRef={lyricsSectionRef}
            isPlaying={isPlaying}
            isMuted={isMuted}
            currentTime={currentTime}
            duration={duration}
            onTogglePlay={handleTogglePlay}
            onToggleMute={handleToggleMute}
            onSeek={handleSeek}
          />
          <WaveDivider fill="#F6EFE4" />

          <LetterRoulette onOpenLetter={setActiveLetter} externalSpinSignal={spinSignal} />

          <WaveDivider fill="#7D161B" />
          <FooterSection
            snowEnabled={snowEnabled}
            onToggleSnow={() => setSnowEnabled((prev) => !prev)}
          />
        </main>
      </div>

      <MiniPlayer
        visible={!introVisible && showMiniPlayer && !activeLetter}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        onTogglePlay={handleTogglePlay}
      />

      <LetterModal
        letter={activeLetter}
        onClose={() => setActiveLetter(null)}
        onSpinAgain={handleSpinAgainFromModal}
      />
    </>
  );
}
