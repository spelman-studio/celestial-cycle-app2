import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
} from 'expo-audio';

const SOUNDSCAPES_BY_MODE = {
  sleep: [
    {
      id: 'rain',
      title: 'Rainy Evening',
      description: 'Soft rainfall and distant thunder',
      icon: 'rainy-outline',
      source: require('../assets/audio/rain.wav'),
    },
    {
      id: 'ocean',
      title: 'Ocean Waves',
      description: 'Gentle waves washing ashore',
      icon: 'water-outline',
      source: require('../assets/audio/ocean.wav'),
    },
    {
      id: 'forest',
      title: 'Forest Ambience',
      description: 'Wind through trees and soft bird calls',
      icon: 'leaf-outline',
      source: require('../assets/audio/forest.wav'),
    },
  ],
  focus: [
    {
      id: 'brown-noise',
      title: 'Deep Focus Brown Noise',
      description: 'Low, steady noise to soften distractions',
      icon: 'volume-medium-outline',
      source: require('../assets/audio/brown-noise.wav'),
    },
    {
      id: 'pink-noise',
      title: 'Balanced Pink Noise',
      description: 'Even, gentle noise for sustained attention',
      icon: 'pulse-outline',
      source: require('../assets/audio/pink-noise.wav'),
    },
    {
      id: 'white-noise',
      title: 'Soft White Noise',
      description: 'A consistent backdrop for focused work',
      icon: 'radio-outline',
      source: require('../assets/audio/white-noise.wav'),
    },
  ],
};

const DEFAULT_SOUND_IDS = {
  sleep: 'rain',
  focus: 'brown-noise',
};

const initialAudioContext = {
  sounds: SOUNDSCAPES_BY_MODE.sleep,
  mode: 'sleep',
  selectedSoundId: DEFAULT_SOUND_IDS.sleep,
  status: {
    isBuffering: false,
    playing: false,
    isLoaded: false,
    error: null,
  },
  ready: false,
  audioError: null,
  setActiveMode: () => {},
  selectSound: () => {},
  togglePlayback: () => {},
};

const SoundscapeAudioContext = createContext(null);

export function SoundscapeAudioProvider({ children }) {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return (
      <SoundscapeAudioContext.Provider value={initialAudioContext}>
        {children}
      </SoundscapeAudioContext.Provider>
    );
  }

  return <ActiveSoundscapeAudioProvider>{children}</ActiveSoundscapeAudioProvider>;
}

function ActiveSoundscapeAudioProvider({ children }) {
  const player = useAudioPlayer(SOUNDSCAPES_BY_MODE.sleep[0].source, {
    updateInterval: 1000,
  });
  const playerStatus = useAudioPlayerStatus(player);
  const [activeMode, setActiveModeState] = useState('sleep');
  const [selectedSoundIds, setSelectedSoundIds] = useState(DEFAULT_SOUND_IDS);
  const [playbackRequested, setPlaybackRequested] = useState(false);
  const [audioError, setAudioError] = useState(null);
  const status = {
    ...playerStatus,
    playing: playbackRequested && player.playing,
  };
  const sounds = SOUNDSCAPES_BY_MODE[activeMode];
  const selectedSoundId = selectedSoundIds[activeMode];

  useEffect(() => {
    let isActive = true;
    player.pause();
    player.loop = true;
    player.volume = 0.45;

    setAudioModeAsync({ playsInSilentMode: true }).catch((error) => {
      console.error('Unable to configure soundscape audio.', error);
      if (isActive) {
        setAudioError('Audio could not be initialized. Try again shortly.');
      }
    });

    return () => {
      isActive = false;
      player.pause();
    };
  }, [player]);

  useEffect(() => {
    if (!playbackRequested && player.playing) {
      player.pause();
    }
  }, [player, playerStatus.playing, playbackRequested]);

  useEffect(() => {
    if (status.error) {
      console.error('Soundscape playback failed.', status.error);
      setAudioError('This sound could not be played. Select another soundscape.');
    } else if (status.isLoaded) {
      setAudioError(null);
    }
  }, [status.error, status.isLoaded]);

  const setActiveMode = useCallback(
    (mode) => {
      if (mode === activeMode || !SOUNDSCAPES_BY_MODE[mode]) {
        return;
      }

      const sound = SOUNDSCAPES_BY_MODE[mode].find(
        (item) => item.id === selectedSoundIds[mode]
      );
      if (!sound) {
        return;
      }

      try {
        setPlaybackRequested(false);
        player.pause();
        player.replace(sound.source);
        player.loop = true;
        player.pause();
        setActiveModeState(mode);
        setAudioError(null);
      } catch (error) {
        console.error(`Unable to switch to ${mode} soundscapes.`, error);
        setActiveModeState(mode);
        setAudioError('This sound could not be loaded. Select another soundscape.');
      }
    },
    [activeMode, player, selectedSoundIds]
  );

  function selectSound(soundId) {
    const sound = sounds.find((item) => item.id === soundId);
    if (!sound || soundId === selectedSoundId) {
      return;
    }

    try {
      setPlaybackRequested(false);
      player.pause();
      player.replace(sound.source);
      player.loop = true;
      player.pause();
      setSelectedSoundIds((current) => ({
        ...current,
        [activeMode]: soundId,
      }));
      setAudioError(null);
    } catch (error) {
      console.error(`Unable to load ${sound.title}.`, error);
      setAudioError('This sound could not be loaded. Select another soundscape.');
    }
  }

  function togglePlayback() {
    try {
      if (playbackRequested && player.playing) {
        setPlaybackRequested(false);
        player.pause();
      } else {
        setPlaybackRequested(true);
        player.loop = true;
        player.play();
      }
    } catch (error) {
      console.error('Unable to change soundscape playback.', error);
      setAudioError('Playback could not start. Select another soundscape.');
    }
  }

  return (
    <SoundscapeAudioContext.Provider
      value={{
        sounds,
        mode: activeMode,
        selectedSoundId,
        status,
        ready: status.isLoaded || Boolean(audioError),
        audioError,
        setActiveMode,
        selectSound,
        togglePlayback,
      }}
    >
      {children}
    </SoundscapeAudioContext.Provider>
  );
}

export function useSoundscapeAudio() {
  const context = useContext(SoundscapeAudioContext);
  if (!context) {
    throw new Error('useSoundscapeAudio must be used inside its provider.');
  }

  return context;
}
