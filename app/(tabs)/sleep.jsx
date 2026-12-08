import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

import { sleepColors, styles } from "../../styles";
import SoundscapeControls from "../../components/SoundscapeControls";
import ThemedImageCard from "../../components/ThemedImageCard";

const RELAXING_GAMES = [
  {
    id: "star-garden",
    title: "Star Garden",
    description: "Light up a quiet constellation at your own pace.",
    icon: "star-outline",
  },
  {
    id: "dream-word-search",
    title: "Dream Word Search",
    description: "Gently find words for a peaceful night.",
    icon: "search-outline",
  },
];

const DREAM_LETTERS = [
  ["D", "R", "E", "A", "M"],
  ["M", "O", "O", "N", "S"],
  ["R", "E", "S", "T", "A"],
  ["C", "A", "L", "M", "Y"],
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

export default function SleepScreen() {
  const colors = sleepColors;
  const bedtime = "23:00";
  const [journal, setJournal] = useState("");
  const [selectedGame, setSelectedGame] = useState("star-garden");
  const [litStars, setLitStars] = useState([]);
  const [selectedDreamLetters, setSelectedDreamLetters] = useState([]);

  function toggleStar(index) {
    setLitStars((current) =>
      current.includes(index)
        ? current.filter((star) => star !== index)
        : [...current, index]
    );
  }

  function toggleDreamLetter(row, col) {
    const key = `${row}-${col}`;
    setSelectedDreamLetters((current) =>
      current.includes(key)
        ? current.filter((letter) => letter !== key)
        : [...current, key]
    );
  }

  return (
    <LinearGradient colors={colors.backgroundGradient} style={{ flex: 1 }}>
      <ScrollView
        style={{ backgroundColor: "transparent" }}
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

      <ThemedImageCard
        source={require("../../assets/images/sleep-starry-sky.jpg")}
        accessibilityLabel="A starry sky above a mountain"
        caption="Find a little quiet under the stars."
        colors={colors}
      />

      {/* BEDTIME */}

      <LinearGradient
        colors={colors.heroGradient}
        style={styles.sleepHero}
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
      </LinearGradient>

      <SoundscapeControls
        colors={colors}
        mode="sleep"
        title="Calming soundscapes"
        description="Choose a background atmosphere."
      />

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Relaxing games
      </Text>

      <Text style={[styles.sectionSubtitle, { color: colors.muted }]}>
        Settle in with a gentle game. There is no timer or score to chase.
      </Text>

      <View style={styles.gameGrid}>
        {RELAXING_GAMES.map((game) => {
          const selected = selectedGame === game.id;

          return (
            <Pressable
              key={game.id}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => setSelectedGame(game.id)}
              style={[
                styles.gameCard,
                {
                  backgroundColor: selected
                    ? colors.primaryLight
                    : colors.surface,
                  borderColor: selected ? colors.primary : colors.border,
                  borderWidth: 1,
                },
              ]}
            >
              <View style={styles.gameIcon}>
                <Ionicons name={game.icon} size={25} color={colors.accent} />
              </View>
              <Text style={[styles.gameTitle, { color: colors.text }]}>
                {game.title}
              </Text>
              <Text style={[styles.gameDescription, { color: colors.muted }]}>
                {game.description}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            marginTop: 20,
          },
        ]}
      >
        {selectedGame === "star-garden" ? (
          <>
            <Text style={[styles.gameSectionTitle, { color: colors.text }]}>
              Make a star garden
            </Text>
            <Text style={[styles.gameSectionSubtitle, { color: colors.muted }]}>
              Tap any stars you would like to light up.
            </Text>
            <View style={styles.wordGrid}>
              {Array.from({ length: 12 }, (_, index) => {
                const lit = litStars.includes(index);
                return (
                  <Pressable
                    key={index}
                    accessibilityRole="checkbox"
                    accessibilityLabel={`Star ${index + 1}`}
                    accessibilityState={{ checked: lit }}
                    onPress={() => toggleStar(index)}
                    style={[
                      styles.letterCell,
                      {
                        backgroundColor: lit
                          ? colors.primary
                          : colors.surfaceAlt,
                      },
                    ]}
                  >
                    <Ionicons
                      name={lit ? "star" : "star-outline"}
                      size={20}
                      color={lit ? "#FFFFFF" : colors.accent}
                    />
                  </Pressable>
                );
              })}
            </View>
            <Text style={[styles.smallNote, { color: colors.muted }]}>
              {litStars.length} {litStars.length === 1 ? "star" : "stars"} lit
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => setLitStars([])}
              style={styles.resetButton}
            >
              <Text style={[styles.resetText, { color: colors.accent }]}>
                Clear the sky
              </Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={[styles.gameSectionTitle, { color: colors.text }]}>
              A dreamy word search
            </Text>
            <Text style={[styles.gameSectionSubtitle, { color: colors.muted }]}>
              Tap letters to highlight words like DREAM, MOON, REST, and CALM.
            </Text>
            <View style={styles.wordGrid}>
              {DREAM_LETTERS.map((row, rowIndex) =>
                row.map((letter, colIndex) => {
                  const key = `${rowIndex}-${colIndex}`;
                  const selected = selectedDreamLetters.includes(key);
                  return (
                    <Pressable
                      key={key}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: selected }}
                      onPress={() => toggleDreamLetter(rowIndex, colIndex)}
                      style={[
                        styles.letterCell,
                        {
                          backgroundColor: selected
                            ? colors.primary
                            : colors.surfaceAlt,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.letterText,
                          { color: selected ? "#FFFFFF" : colors.text },
                        ]}
                      >
                        {letter}
                      </Text>
                    </Pressable>
                  );
                })
              )}
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() => setSelectedDreamLetters([])}
              style={styles.resetButton}
            >
              <Text style={[styles.resetText, { color: colors.accent }]}>
                Clear highlights
              </Text>
            </Pressable>
          </>
        )}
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
    </LinearGradient>
  );
}