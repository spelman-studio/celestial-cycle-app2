import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
} from "react-native";

import {
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import { screenColors, styles } from "../../styles";

const SOUNDSCAPES = [
  {
    id: "1",
    title: "Rainy Evening",
    description: "Soft rainfall and distant thunder",
    icon: "rainy-outline",
    duration: "30 min",
  },
  {
    id: "2",
    title: "Ocean Waves",
    description: "Gentle waves washing ashore",
    icon: "water-outline",
    duration: "45 min",
  },
  {
    id: "3",
    title: "Forest Ambience",
    description: "Wind through trees and nighttime nature",
    icon: "leaf-outline",
    duration: "30 min",
  },
  {
    id: "4",
    title: "Soft White Noise",
    description: "A steady, calming background sound",
    icon: "volume-medium-outline",
    duration: "60 min",
  },
];

const BREATHING_STEPS = [
  {
    title: "Breathe in",
    duration: "4 seconds",
    instruction: "Slowly inhale through your nose.",
  },
  {
    title: "Hold",
    duration: "4 seconds",
    instruction: "Gently hold your breath.",
  },
  {
    title: "Breathe out",
    duration: "6 seconds",
    instruction: "Slowly release your breath.",
  },
  {
    title: "Rest",
    duration: "2 seconds",
    instruction: "Relax your shoulders and jaw.",
  },
];

function displayTime(time) {
  const [hour, minute] = time.split(":").map(Number);
  const date = new Date();

  date.setHours(hour, minute, 0, 0);

  return date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function SleepScreen({
  colors = screenColors,
  bedtime = "23:00",
} = {}) {
  const [selectedSound, setSelectedSound] = useState("1");
  const [playing, setPlaying] = useState(false);
  const [breathingStep, setBreathingStep] = useState(0);
  const [journal, setJournal] = useState("");

  const currentStep = BREATHING_STEPS[breathingStep];

  function nextBreathingStep() {
    setBreathingStep(
      (previous) => (previous + 1) % BREATHING_STEPS.length
    );
  }

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {/* HEADER */}

      <Text style={[styles.pageEyebrow, { color: colors.accent }]}>
        REST & RESET
      </Text>

      <Text style={[styles.pageTitle, { color: colors.text }]}>
        Prepare for sleep.
      </Text>

      <Text style={[styles.pageDescription, { color: colors.muted }]}>
        Create a peaceful transition from a busy day to a restful night.
      </Text>

      {/* BEDTIME */}

      <View
        style={[
          styles.sleepHero,
          { backgroundColor: colors.primaryLight },
        ]}
      >
        <Ionicons name="moon" size={32} color={colors.accent} />

        <Text style={[styles.scheduleLabel, { color: colors.muted }]}>
          YOUR TARGET BEDTIME
        </Text>

        <Text style={[styles.sleepHeroTime, { color: colors.text }]}>
          {displayTime(bedtime)}
        </Text>

        <Text style={[styles.pageDescription, { color: colors.muted }]}>
          Give yourself time to wind down before bed.
        </Text>
      </View>

      {/* SOUNDSCAPES */}

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Calming soundscapes
      </Text>

      <Text style={[styles.sectionSubtitle, { color: colors.muted }]}>
        Choose a background atmosphere.
      </Text>

      {SOUNDSCAPES.map((sound) => {
        const selected = selectedSound === sound.id;

        return (
          <Pressable
            key={sound.id}
            onPress={() => {
              setSelectedSound(sound.id);
              setPlaying(false);
            }}
            style={[
              styles.soundRow,
              {
                backgroundColor: selected
                  ? colors.primaryLight
                  : colors.surface,
                borderColor: selected
                  ? colors.primary
                  : colors.border,
              },
            ]}
          >
            <Ionicons
              name={sound.icon}
              size={25}
              color={colors.accent}
            />

            <View style={{ flex: 1 }}>
              <Text style={[styles.soundTitle, { color: colors.text }]}>
                {sound.title}
              </Text>

              <Text
                style={[styles.soundDescription, { color: colors.muted }]}
              >
                {sound.description}
              </Text>

              <Text style={[styles.soundDuration, { color: colors.muted }]}>
                {sound.duration}
              </Text>
            </View>

            <Ionicons
              name={selected ? "radio-button-on" : "radio-button-off"}
              size={22}
              color={colors.accent}
            />
          </Pressable>
        );
      })}

      {/* PLAYER */}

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

        <View style={styles.soundPlayer}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.playerTitle, { color: colors.text }]}>
              {SOUNDSCAPES.find(
                (sound) => sound.id === selectedSound
              ).title}
            </Text>

            <Text style={[styles.playerNote, { color: colors.muted }]}>
              Sound preview interface
            </Text>
          </View>

          <Pressable
            onPress={() => setPlaying(!playing)}
            style={[
              styles.playButton,
              { backgroundColor: colors.primary },
            ]}
          >
            <Ionicons
              name={playing ? "pause" : "play"}
              size={22}
              color="#FFFFFF"
            />
          </Pressable>
        </View>

        <Text style={[styles.smallNote, { color: colors.muted }]}>
          This is a visual playback control. Connect an audio source to enable
          actual sound playback.
        </Text>
      </View>

      {/* BREATHING */}

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Breathing space
      </Text>

      <Text style={[styles.sectionSubtitle, { color: colors.muted }]}>
        A simple exercise to help you slow down.
      </Text>

      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <View style={styles.breathingContainer}>
          <View
            style={[
              styles.breathingCircle,
              {
                backgroundColor: colors.primaryLight,
                borderColor: colors.primary,
              },
            ]}
          >
            <MaterialCommunityIcons
              name="weather-windy"
              size={34}
              color={colors.accent}
            />

            <Text style={[styles.breathingNumber, { color: colors.text }]}>
              {currentStep.duration}
            </Text>
          </View>

          <Text style={[styles.breathingTitle, { color: colors.text }]}>
            {currentStep.title}
          </Text>

          <Text
            style={[styles.breathingDescription, { color: colors.muted }]}
          >
            {currentStep.instruction}
          </Text>

          <View style={styles.breathingDots}>
            {BREATHING_STEPS.map((step, index) => (
              <View
                key={step.title}
                style={[
                  styles.breathingDot,
                  {
                    backgroundColor:
                      index === breathingStep
                        ? colors.accent
                        : colors.border,
                  },
                ]}
              />
            ))}
          </View>

          <Pressable
            onPress={nextBreathingStep}
            style={[
              styles.primaryButton,
              { backgroundColor: colors.primary },
            ]}
          >
            <Text style={styles.primaryButtonText}>
              Next breathing step
            </Text>

            <Ionicons
              name="arrow-forward"
              size={17}
              color="#FFFFFF"
            />
          </Pressable>
        </View>
      </View>

      {/* JOURNAL */}

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        A moment to reflect
      </Text>

      <Text style={[styles.sectionSubtitle, { color: colors.muted }]}>
        Write down anything you want to leave behind today.
      </Text>

      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.journalLabel, { color: colors.text }]}>
          What&apos;s on your mind?
        </Text>

        <TextInput
          value={journal}
          onChangeText={setJournal}
          multiline
          placeholder="Today, I'm grateful for..."
          placeholderTextColor={colors.muted}
          textAlignVertical="top"
          style={[
            styles.journalInput,
            {
              backgroundColor: colors.surfaceAlt,
              color: colors.text,
              borderColor: colors.border,
            },
          ]}
        />

        <Text style={[styles.smallNote, { color: colors.muted }]}>
          Your reflection stays in this session.
        </Text>
      </View>

      {/* BEDTIME STORIES */}

      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <View style={styles.storyRow}>
          <Ionicons
            name="book-outline"
            size={28}
            color={colors.accent}
          />

          <View style={{ flex: 1 }}>
            <Text style={[styles.storyTitle, { color: colors.text }]}>
              Bedtime stories
            </Text>

            <Text
              style={[styles.storyDescription, { color: colors.muted }]}
            >
              Gentle stories designed to help you unwind.
            </Text>

            <Text style={[styles.comingSoon, { color: colors.accent }]}>
              COMING SOON
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}