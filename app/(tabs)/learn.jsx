import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
} from "react-native";

import {
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { screenColors, sleepColors, styles } from "../../styles";
import useOxfordDayNight from "../../hooks/useOxfordDayNight";
import ThemedImageCard from "../../components/ThemedImageCard";

const LESSONS = [
  {
    id: "1",
    title: "What is your circadian rhythm?",
    icon: "sync-outline",
    body:
      "Your circadian rhythm is your body's natural 24-hour internal clock. It helps coordinate when you feel awake and when you feel sleepy. Light, daily routines, meals, and activity can all influence this rhythm.",
  },
  {
    id: "2",
    title: "Why does light matter?",
    icon: "sunny-outline",
    body:
      "Light is one of the strongest signals for your internal clock. Natural light in the morning helps signal that it is time to be awake. In the evening, dimmer lighting can help your body prepare for rest.",
  },
  {
    id: "3",
    title: "Why is consistency important?",
    icon: "calendar-outline",
    body:
      "Going to sleep and waking up around the same time each day can help your body anticipate its daily routine. A regular schedule supports a more predictable sleep-wake cycle.",
  },
  {
    id: "4",
    title: "How can you build a wind-down routine?",
    icon: "moon-outline",
    body:
      "Try creating a relaxing routine before bed. You might read, journal, listen to calming sounds, stretch gently, or practice slow breathing. Choose activities that help you transition away from the day's demands.",
  },
  {
    id: "5",
    title: "What can disrupt your sleep?",
    icon: "alert-circle-outline",
    body:
      "Irregular schedules, bright light late at night, caffeine, stress, and an uncomfortable sleep environment can make it harder to wind down. Small, consistent adjustments may help improve your routine.",
  },
];

export default function LearnScreen() {
  const isNight = useOxfordDayNight();
  const [expanded, setExpanded] = useState("1");
  const colors = isNight ? sleepColors : screenColors;

  return (
    <LinearGradient colors={colors.backgroundGradient} style={{ flex: 1 }}>
      <ScrollView
        style={{ backgroundColor: "transparent" }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
      {/* HEADER */}

      <Text style={[styles.pageEyebrow, { color: colors.accent }]}>
        LEARN YOUR RHYTHM
      </Text>

      <Text style={[styles.pageTitle, { color: colors.text }]}>
        Understand your sleep.
      </Text>

      <Text style={[styles.pageDescription, { color: colors.muted }]}>
        Learn how your daily habits, environment, and light exposure can
        influence your sleep-wake cycle.
      </Text>

      <ThemedImageCard
        source={
          isNight
            ? require("../../assets/images/learn-purple-nebula.jpg")
            : require("../../assets/images/learn-pink-flowers.jpg")
        }
        accessibilityLabel={
          isNight ? "A purple galaxy filled with stars" : "Pink flowers in bloom"
        }
        caption={
          isNight
            ? "Explore the quiet of the night sky."
            : "Notice the beauty in small things."
        }
        colors={colors}
      />

      {/* FEATURE CARD */}

      <LinearGradient
        colors={colors.heroGradient}
        style={styles.learnHero}
      >
        <View style={styles.learnHeroIcon}>
          <MaterialCommunityIcons
            name="clock-time-eight-outline"
            size={38}
            color={colors.accent}
          />
        </View>

        <Text style={[styles.learnHeroTitle, { color: colors.text }]}>
          Your body has its own clock.
        </Text>

        <Text style={[styles.learnHeroText, { color: colors.muted }]}>
          Your circadian rhythm helps guide your sleep, energy, and daily
          patterns over a roughly 24-hour cycle.
        </Text>
      </LinearGradient>

      {/* LESSONS */}

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Explore the basics
      </Text>

      <Text style={[styles.sectionSubtitle, { color: colors.muted }]}>
        Select a topic to learn more.
      </Text>

      {LESSONS.map((lesson) => {
        const isExpanded = expanded === lesson.id;

        return (
          <Pressable
            key={lesson.id}
            onPress={() =>
              setExpanded(isExpanded ? null : lesson.id)
            }
            style={[
              styles.lessonCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <View style={styles.lessonHeader}>
              <View style={styles.lessonIcon}>
                <Ionicons
                  name={lesson.icon}
                  size={21}
                  color={colors.accent}
                />
              </View>

              <Text style={[styles.lessonTitle, { color: colors.text }]}>
                {lesson.title}
              </Text>

              <Ionicons
                name={isExpanded ? "chevron-up" : "chevron-down"}
                size={19}
                color={colors.muted}
              />
            </View>

            {isExpanded && (
              <Text style={[styles.lessonBody, { color: colors.muted }]}>
                {lesson.body}
              </Text>
            )}
          </Pressable>
        );
      })}

      {/* DAILY CYCLE */}

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        A simple daily cycle
      </Text>

      <Text style={[styles.sectionSubtitle, { color: colors.muted }]}>
        Think of your day as a series of gentle transitions.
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
        <View style={styles.cycleRow}>
          <View style={styles.cycleIcon}>
            <Ionicons
              name="sunny-outline"
              size={23}
              color={colors.accent}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={[styles.cycleTitle, { color: colors.text }]}>
              Morning
            </Text>

            <Text
              style={[styles.cycleDescription, { color: colors.muted }]}
            >
              Seek natural light and establish your wake-up routine.
            </Text>
          </View>
        </View>

        <View
          style={[styles.cycleLine, { backgroundColor: colors.border }]}
        />

        <View style={styles.cycleRow}>
          <View style={styles.cycleIcon}>
            <Ionicons
              name="partly-sunny-outline"
              size={23}
              color={colors.accent}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={[styles.cycleTitle, { color: colors.text }]}>
              Daytime
            </Text>

            <Text
              style={[styles.cycleDescription, { color: colors.muted }]}
            >
              Stay active and maintain a consistent daily routine.
            </Text>
          </View>
        </View>

        <View
          style={[styles.cycleLine, { backgroundColor: colors.border }]}
        />

        <View style={styles.cycleRow}>
          <View style={styles.cycleIcon}>
            <Ionicons
              name="cloudy-night-outline"
              size={23}
              color={colors.accent}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={[styles.cycleTitle, { color: colors.text }]}>
              Evening
            </Text>

            <Text
              style={[styles.cycleDescription, { color: colors.muted }]}
            >
              Begin lowering stimulation and preparing for rest.
            </Text>
          </View>
        </View>

        <View
          style={[styles.cycleLine, { backgroundColor: colors.border }]}
        />

        <View style={styles.cycleRow}>
          <View style={styles.cycleIcon}>
            <Ionicons
              name="moon-outline"
              size={23}
              color={colors.accent}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={[styles.cycleTitle, { color: colors.text }]}>
              Night
            </Text>

            <Text
              style={[styles.cycleDescription, { color: colors.muted }]}
            >
              Give yourself a comfortable, quiet environment for sleep.
            </Text>
          </View>
        </View>
      </View>

      {/* DISCLAIMER */}

      <Text style={[styles.disclaimer, { color: colors.muted }]}>
        Celestial Cycle is an educational wellness tool, not a medical
        service. If you have ongoing sleep difficulties, consider speaking
        with a qualified healthcare professional.
      </Text>
      </ScrollView>
    </LinearGradient>
  );
}