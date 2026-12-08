import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import {
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import { focusColors, styles } from "../../styles";
import SoundscapeControls from "../../components/SoundscapeControls";
import ThemedImageCard from "../../components/ThemedImageCard";

const GAMES = [
  {
    id: "1",
    title: "Word Search",
    description: "Find words and give your mind a gentle workout.",
    icon: "text",
  },
  {
    id: "2",
    title: "Color Puzzle",
    description: "Relax with simple patterns and color combinations.",
    icon: "palette",
  },
  {
    id: "3",
    title: "Sudoku",
    description: "Practice focus with a number puzzle.",
    icon: "grid",
  },
  {
    id: "4",
    title: "Chess",
    description: "Explore strategy one move at a time.",
    icon: "chess-knight",
  },
];

const LETTERS = [
  ["S", "L", "E", "E", "P"],
  ["A", "R", "T", "M", "O"],
  ["C", "A", "L", "M", "N"],
  ["D", "R", "E", "A", "M"],
  ["F", "O", "C", "U", "S"],
];

export default function FocusScreen() {
  const colors = focusColors;
  const [selectedGame, setSelectedGame] = useState("Word Search");
  const [selectedLetters, setSelectedLetters] = useState([]);

  function toggleLetter(row, col) {
    const key = `${row}-${col}`;

    if (selectedLetters.includes(key)) {
      setSelectedLetters(
        selectedLetters.filter((item) => item !== key)
      );
    } else {
      setSelectedLetters([...selectedLetters, key]);
    }
  }

  return (
    <LinearGradient colors={colors.backgroundGradient} style={{ flex: 1 }}>
      <ScrollView
        style={{ backgroundColor: "transparent" }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
      <LinearGradient colors={colors.heroGradient} style={styles.modeHero}>

      <Text style={[styles.pageEyebrow, { color: colors.accent }]}>
        MINDFUL MOMENTS
      </Text>

      <Text style={[styles.pageTitle, { color: colors.text }]}>
        Focus & unwind.
      </Text>

      <Text style={[styles.pageDescription, { color: colors.muted }]}>
        Take a break with gentle activities that encourage focus without
        overstimulation.
      </Text>
      </LinearGradient>

      <ThemedImageCard
        source={require("../../assets/images/focus-sunrise.jpg")}
        accessibilityLabel="Sunrise over a peaceful landscape"
        caption="A brighter start, one moment at a time."
        colors={colors}
      />

      <SoundscapeControls
        colors={colors}
        mode="focus"
        title="Focus soundscapes"
        description="Choose a quiet audio backdrop for your next activity."
      />

      {/* GAME SELECTION */}

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Choose an activity
      </Text>

      <Text style={[styles.sectionSubtitle, { color: colors.muted }]}>
        Pick something that feels right for you.
      </Text>

      <View style={styles.gameGrid}>
        {GAMES.map((game) => {
          const selected = selectedGame === game.title;

          return (
            <Pressable
              key={game.id}
              onPress={() => {
                setSelectedGame(game.title);
                setSelectedLetters([]);
              }}
              style={[
                styles.gameCard,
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
              <View style={styles.gameIcon}>
                <MaterialCommunityIcons
                  name={game.icon}
                  size={25}
                  color={colors.accent}
                />
              </View>

              <Text style={[styles.gameTitle, { color: colors.text }]}>
                {game.title}
              </Text>

              <Text
                style={[styles.gameDescription, { color: colors.muted }]}
              >
                {game.description}
              </Text>

              {selected && (
                <Ionicons
                  name="checkmark-circle"
                  size={18}
                  color={colors.accent}
                  style={{ marginTop: 9 }}
                />
              )}
            </Pressable>
          );
        })}
      </View>

      {/* WORD SEARCH */}

      {selectedGame === "Word Search" ? (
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
          <Text style={[styles.gameSectionTitle, { color: colors.text }]}>
            A little word search
          </Text>

          <Text
            style={[styles.gameSectionSubtitle, { color: colors.muted }]}
          >
            Tap letters to highlight them. Look for words like SLEEP, CALM,
            DREAM, and FOCUS.
          </Text>

          <View style={styles.wordGrid}>
            {LETTERS.map((row, rowIndex) =>
              row.map((letter, colIndex) => {
                const key = `${rowIndex}-${colIndex}`;
                const selected = selectedLetters.includes(key);

                return (
                  <Pressable
                    key={key}
                    onPress={() => toggleLetter(rowIndex, colIndex)}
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
                        {
                          color: selected ? "#FFFFFF" : colors.text,
                        },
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
            onPress={() => setSelectedLetters([])}
            style={styles.resetButton}
          >
            <Ionicons
              name="refresh"
              size={16}
              color={colors.accent}
            />

            <Text style={[styles.resetText, { color: colors.accent }]}>
              Reset highlights
            </Text>
          </Pressable>

          <Text style={[styles.smallNote, { color: colors.muted }]}>
            This is a simple interactive letter grid, not a complete word
            validation puzzle.
          </Text>
        </View>
      ) : (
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
          <View style={styles.comingSoonContainer}>
            <MaterialCommunityIcons
              name="puzzle-outline"
              size={36}
              color={colors.accent}
            />

            <Text style={[styles.comingSoonTitle, { color: colors.text }]}>
              {selectedGame}
            </Text>

            <Text
              style={[
                styles.comingSoonDescription,
                { color: colors.muted },
              ]}
            >
              This activity is part of the Celestial Cycle experience and is
              coming soon.
            </Text>
          </View>
        </View>
      )}
      </ScrollView>
    </LinearGradient>
  );
}