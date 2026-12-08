import { useCallback } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';

import { styles } from '../styles';
import { useSoundscapeAudio } from './SoundscapeAudioProvider';

export default function SoundscapeControls({
  colors,
  mode,
  title,
  description,
}) {
  const {
    sounds,
    selectedSoundId,
    status,
    ready,
    audioError,
    setActiveMode,
    selectSound,
    togglePlayback,
  } = useSoundscapeAudio();

  useFocusEffect(
    useCallback(() => {
      setActiveMode(mode);
    }, [mode, setActiveMode])
  );
  const selectedSound =
    sounds.find((sound) => sound.id === selectedSoundId) ?? sounds[0];
  const playbackMessage =
    audioError ||
    (status.isBuffering
      ? 'Loading soundscape...'
      : status.playing
        ? status.loop
          ? 'Playing continuously'
          : 'Playing once'
        : status.isLoaded
          ? 'Ready to play'
          : 'Preparing sound...');

  return (
    <>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        {title}
      </Text>
      <Text style={[styles.sectionSubtitle, { color: colors.muted }]}>
        {description}
      </Text>

      {sounds.map((sound) => {
        const selected = selectedSoundId === sound.id;

        return (
          <Pressable
            key={sound.id}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            onPress={() => selectSound(sound.id)}
            style={[
              styles.soundRow,
              {
                backgroundColor: selected
                  ? colors.primaryLight
                  : colors.surface,
                borderColor: selected ? colors.primary : colors.border,
                borderWidth: 1,
              },
            ]}
          >
            <Ionicons name={sound.icon} size={25} color={colors.accent} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.soundTitle, { color: colors.text }]}>
                {sound.title}
              </Text>
              <Text style={[styles.soundDescription, { color: colors.muted }]}>
                {sound.description}
              </Text>
              <Text style={[styles.soundDuration, { color: colors.muted }]}>
                Loops continuously
              </Text>
            </View>
            <Ionicons
              name={
                selected && status.playing
                  ? 'volume-high'
                  : selected
                    ? 'radio-button-on'
                    : 'radio-button-off'
              }
              size={22}
              color={colors.accent}
            />
          </Pressable>
        );
      })}

      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.playerLabel, { color: colors.muted }]}>
          SELECTED SOUNDSCAPE
        </Text>
        <View style={[styles.soundPlayer, controlStyles.playerRow]}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.playerTitle, { color: colors.text }]}>
              {selectedSound.title}
            </Text>
            <Text style={[styles.playerNote, { color: colors.muted }]}>
              {playbackMessage}
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              status.playing
                ? `Pause ${selectedSound.title}`
                : `Play ${selectedSound.title}`
            }
            accessibilityState={{ disabled: !ready }}
            onPress={togglePlayback}
            disabled={!ready}
            style={[
              styles.playButton,
              controlStyles.playButton,
              { backgroundColor: colors.primary },
            ]}
          >
            <Ionicons
              name={status.playing ? 'pause' : 'play'}
              size={22}
              color="#FFFFFF"
            />
          </Pressable>
        </View>
        <Text style={[styles.smallNote, { color: colors.muted }]}>
          Sound plays on a loop until you pause it.
        </Text>
      </View>
    </>
  );
}

const controlStyles = {
  playerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 0,
  },
  playButton: {
    marginTop: 0,
    marginLeft: 12,
  },
};
