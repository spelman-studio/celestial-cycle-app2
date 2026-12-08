
import { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import useOxfordDayNight from '../../hooks/useOxfordDayNight';
import { screenColors, sleepColors } from '../../styles';

const WEATHER_API_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=39.5070&longitude=-84.7452&current=temperature_2m,weather_code&temperature_unit=fahrenheit&timezone=America%2FNew_York';

const WEATHER_DESCRIPTIONS = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Rime fog',
  51: 'Light drizzle',
  53: 'Drizzle',
  55: 'Dense drizzle',
  56: 'Freezing drizzle',
  57: 'Freezing drizzle',
  61: 'Light rain',
  63: 'Rain',
  65: 'Heavy rain',
  66: 'Freezing rain',
  67: 'Freezing rain',
  71: 'Light snow',
  73: 'Snow',
  75: 'Heavy snow',
  77: 'Snow grains',
  80: 'Rain showers',
  81: 'Rain showers',
  82: 'Heavy rain showers',
  85: 'Snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with hail',
  99: 'Thunderstorm with hail',
};

export default function HomeScreen() {
  const isNight = useOxfordDayNight();
  const [weatherRefreshKey, setWeatherRefreshKey] = useState(0);
  const [weatherStatus, setWeatherStatus] = useState('loading');
  const [weather, setWeather] = useState(null);

  // User's sleep schedule
  const [bedtime, setBedtime] = useState(23);
  const [wakeTime, setWakeTime] = useState(7);

  // Track completed daily tips
  const [completedTips, setCompletedTips] = useState([]);

  const palette = isNight ? sleepColors : screenColors;
  const colors = {
    ...palette,
    card: palette.surface,
    secondaryCard: palette.surfaceAlt,
    secondaryText: palette.muted,
    accentDark: palette.primary,
  };

  useEffect(() => {
    let isActive = true;

    async function loadWeather() {
      setWeatherStatus('loading');

      try {
        const response = await fetch(WEATHER_API_URL);
        if (!response.ok) {
          throw new Error(`Open-Meteo request failed (${response.status}).`);
        }

        const data = await response.json();
        const current = data?.current;
        const description = WEATHER_DESCRIPTIONS[current?.weather_code];

        if (
          !Number.isFinite(current?.temperature_2m) ||
          !description
        ) {
          throw new Error('Open-Meteo returned invalid current conditions.');
        }

        if (isActive) {
          setWeather({
            temperature: current.temperature_2m,
            description,
          });
          setWeatherStatus('success');
        }
      } catch (error) {
        console.error('Unable to load current conditions from Open-Meteo.', error);
        if (isActive) {
          setWeatherStatus('error');
        }
      }
    }

    loadWeather();

    return () => {
      isActive = false;
    };
  }, [weatherRefreshKey]);

  // Daily tips change depending on the selected mode
  const tips = isNight
    ? [
        {
          id: 1,
          title: 'Put away your screens',
          description:
            'Give your mind a break from bright screens before bedtime.',
          icon: 'phone-portrait-outline',
        },
        {
          id: 2,
          title: 'Create a calming environment',
          description:
            'Dim the lights and reduce noise to help your body relax.',
          icon: 'moon-outline',
        },
        {
          id: 3,
          title: 'Try mindful breathing',
          description:
            'Slow your breathing and let go of the stress from today.',
          icon: 'leaf-outline',
        },
        {
          id: 4,
          title: 'Keep a consistent bedtime',
          description:
            'Try going to bed around the same time each night.',
          icon: 'time-outline',
        },
      ]
    : [
        {
          id: 1,
          title: 'Get some morning sunlight',
          description:
            'Natural light helps regulate your internal body clock.',
          icon: 'sunny-outline',
        },
        {
          id: 2,
          title: 'Stay hydrated',
          description:
            'Start your morning with a glass of water.',
          icon: 'water-outline',
        },
        {
          id: 3,
          title: 'Get moving',
          description:
            'A little movement can help you feel more awake.',
          icon: 'walk-outline',
        },
        {
          id: 4,
          title: 'Keep a regular wake time',
          description:
            'Waking up consistently helps support your circadian rhythm.',
          icon: 'alarm-outline',
        },
      ];

  // Adjust bedtime and wake time
  const adjustTime = (currentTime, amount, setter) => {
    setter((currentTime + amount + 24) % 24);
  };

  // Format time for display
  const formatTime = (hour) => {
    const period = hour >= 12 ? 'PM' : 'AM';
    const formattedHour = hour % 12 || 12;

    return `${formattedHour}:00 ${period}`;
  };

  // Mark a tip as completed
  const toggleTip = (id) => {
    setCompletedTips((previous) =>
      previous.includes(id)
        ? previous.filter((tipId) => tipId !== id)
        : [...previous, id]
    );
  };

  const progress = Math.round(
    (completedTips.length / tips.length) * 100
  );

  return (
    <LinearGradient
      colors={colors.backgroundGradient}
      style={styles.safeArea}
    >
      <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* HEADER */}
        <View style={styles.header}>
          <Image
            source={require('../../assets/images/celestial-cycle-logo.png')}
            contentFit="contain"
            accessibilityLabel="Celestial Cycle logo"
            style={styles.logoImage}
          />
          <View style={styles.headerCopy}>
            <Text
              style={[
                styles.greeting,
                { color: colors.text },
              ]}
            >
              {isNight ? 'Good evening' : 'Good morning'}
            </Text>

            <Text
              style={[
                styles.headerSubtitle,
                { color: colors.secondaryText },
              ]}
            >
              {isNight
                ? 'Time to slow down and unwind.'
                : 'A fresh day starts with healthy habits.'}
            </Text>
          </View>
        </View>

        {/* MAIN HERO CARD */}
        <LinearGradient
          colors={colors.heroGradient}
          style={styles.heroCard}
        >
          <View style={styles.heroTop}>
            <View style={styles.heroTextContainer}>
              <Text
                style={[
                  styles.eyebrow,
                  { color: colors.accentDark },
                ]}
              >
                YOUR DAILY RHYTHM
              </Text>

              <Text
                style={[
                  styles.heroTitle,
                  { color: colors.text },
                ]}
              >
                {isNight
                  ? 'Find your calm.'
                  : 'Find your balance.'}
              </Text>

              <Text
                style={[
                  styles.heroDescription,
                  { color: colors.secondaryText },
                ]}
              >
                Small daily habits can make a
                difference in how you sleep,
                wake, and feel.
              </Text>
            </View>

            <View
              style={[
                styles.heroIcon,
                { backgroundColor: colors.secondaryCard },
              ]}
            >
              <Ionicons
                name={isNight ? 'moon' : 'sunny'}
                size={43}
                color={colors.accent}
              />
            </View>
          </View>

          <Pressable
            style={[
              styles.heroButton,
              { backgroundColor: colors.accent },
            ]}
            onPress={() => router.push('/sleep')}
          >
            <Text style={styles.heroButtonText}>
              Explore sleep tools
            </Text>

            <Ionicons
              name="arrow-forward"
              size={18}
              color="#FFFFFF"
            />
          </Pressable>
        </LinearGradient>

        {/* NIGHT SKY IMAGE */}
        <View
          style={[
            styles.skyCard,
            { backgroundColor: colors.card },
          ]}
        >
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80',
            }}
            contentFit="cover"
            transition={250}
            accessibilityLabel="A colorful nebula glowing in deep space"
            style={styles.skyImage}
          />
          <View style={styles.skyCaption}>
            <Text style={[styles.skyCaptionLabel, { color: colors.accent }]}>
              A PAUSE UNDER THE STARS
            </Text>
            <Text style={[styles.skyCaptionTitle, { color: colors.text }]}>
              Make room for wonder.
            </Text>
          </View>
        </View>

        {/* LIVE CONDITIONS */}
        <View
          style={[
            styles.weatherCard,
            { backgroundColor: colors.card },
          ]}
        >
          <View style={styles.weatherHeader}>
            <View
              style={[
                styles.weatherIcon,
                { backgroundColor: colors.secondaryCard },
              ]}
            >
              <Ionicons
                name="cloudy-night-outline"
                size={23}
                color={colors.accent}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.weatherLabel, { color: colors.secondaryText }]}>
                CURRENT CONDITIONS
              </Text>
              <Text style={[styles.weatherLocation, { color: colors.text }]}>
                Oxford, OH
              </Text>
            </View>
            {weatherStatus === 'loading' && (
              <ActivityIndicator color={colors.accent} size="small" />
            )}
          </View>

          {weatherStatus === 'success' && weather && (
            <View style={styles.weatherReading}>
              <Text style={[styles.weatherTemperature, { color: colors.text }]}>
                {weather.temperature.toFixed(1)}°F
              </Text>
              <Text style={[styles.weatherDescription, { color: colors.secondaryText }]}>
                {weather.description}
              </Text>
            </View>
          )}

          {weatherStatus === 'loading' && (
            <Text style={[styles.weatherMessage, { color: colors.secondaryText }]}>
              Checking the latest conditions...
            </Text>
          )}

          {weatherStatus === 'error' && (
            <View>
              <Text style={[styles.weatherMessage, { color: colors.secondaryText }]}>
                Current conditions couldn&apos;t be loaded. Check your connection and try again.
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Retry loading current conditions"
                onPress={() => setWeatherRefreshKey((key) => key + 1)}
                style={styles.weatherRetry}
              >
                <Text style={[styles.weatherRetryText, { color: colors.accent }]}>
                  Try again
                </Text>
                <Ionicons name="refresh" size={15} color={colors.accent} />
              </Pressable>
            </View>
          )}
          <Text style={[styles.weatherAttribution, { color: colors.secondaryText }]}>
            Weather data by Open-Meteo
          </Text>
        </View>

        {/* SLEEP SCHEDULE */}
        <View style={styles.sectionHeader}>
          <View>
            <Text
              style={[
                styles.sectionTitle,
                { color: colors.text },
              ]}
            >
              Your sleep schedule
            </Text>

            <Text
              style={[
                styles.sectionSubtitle,
                { color: colors.secondaryText },
              ]}
            >
              Build a consistent routine.
            </Text>
          </View>

          <Ionicons
            name="calendar-outline"
            size={23}
            color={colors.accent}
          />
        </View>

        <View
          style={[
            styles.scheduleCard,
            { backgroundColor: colors.card },
          ]}
        >
          {/* BEDTIME */}
          <View style={styles.scheduleRow}>
            <View style={styles.scheduleInfo}>
              <View
                style={[
                  styles.scheduleIcon,
                  { backgroundColor: colors.secondaryCard },
                ]}
              >
                <Ionicons
                  name="moon-outline"
                  size={23}
                  color={colors.accent}
                />
              </View>

              <View>
                <Text
                  style={[
                    styles.scheduleLabel,
                    { color: colors.secondaryText },
                  ]}
                >
                  BEDTIME
                </Text>

                <Text
                  style={[
                    styles.scheduleTime,
                    { color: colors.text },
                  ]}
                >
                  {formatTime(bedtime)}
                </Text>
              </View>
            </View>

            <View style={styles.timeControls}>
              <Pressable
                onPress={() =>
                  adjustTime(bedtime, -1, setBedtime)
                }
                style={[
                  styles.timeButton,
                  { backgroundColor: colors.secondaryCard },
                ]}
                accessibilityLabel="Move bedtime one hour earlier"
              >
                <Ionicons
                  name="remove"
                  size={20}
                  color={colors.text}
                />
              </Pressable>

              <Pressable
                onPress={() =>
                  adjustTime(bedtime, 1, setBedtime)
                }
                style={[
                  styles.timeButton,
                  { backgroundColor: colors.secondaryCard },
                ]}
                accessibilityLabel="Move bedtime one hour later"
              >
                <Ionicons
                  name="add"
                  size={20}
                  color={colors.text}
                />
              </Pressable>
            </View>
          </View>

          <View
            style={[
              styles.scheduleDivider,
              { backgroundColor: colors.border },
            ]}
          />

          {/* WAKE TIME */}
          <View style={styles.scheduleRow}>
            <View style={styles.scheduleInfo}>
              <View
                style={[
                  styles.scheduleIcon,
                  { backgroundColor: colors.secondaryCard },
                ]}
              >
                <Ionicons
                  name="sunny-outline"
                  size={23}
                  color={colors.accent}
                />
              </View>

              <View>
                <Text
                  style={[
                    styles.scheduleLabel,
                    { color: colors.secondaryText },
                  ]}
                >
                  WAKE UP
                </Text>

                <Text
                  style={[
                    styles.scheduleTime,
                    { color: colors.text },
                  ]}
                >
                  {formatTime(wakeTime)}
                </Text>
              </View>
            </View>

            <View style={styles.timeControls}>
              <Pressable
                onPress={() =>
                  adjustTime(wakeTime, -1, setWakeTime)
                }
                style={[
                  styles.timeButton,
                  { backgroundColor: colors.secondaryCard },
                ]}
                accessibilityLabel="Move wake time one hour earlier"
              >
                <Ionicons
                  name="remove"
                  size={20}
                  color={colors.text}
                />
              </Pressable>

              <Pressable
                onPress={() =>
                  adjustTime(wakeTime, 1, setWakeTime)
                }
                style={[
                  styles.timeButton,
                  { backgroundColor: colors.secondaryCard },
                ]}
                accessibilityLabel="Move wake time one hour later"
              >
                <Ionicons
                  name="add"
                  size={20}
                  color={colors.text}
                />
              </Pressable>
            </View>
          </View>

          <Text
            style={[
              styles.scheduleNote,
              { color: colors.secondaryText },
            ]}
          >
            Your schedule is saved for this session.
          </Text>
        </View>

        {/* DAILY WELLNESS TIPS */}
        <View style={styles.sectionHeader}>
          <View>
            <Text
              style={[
                styles.sectionTitle,
                { color: colors.text },
              ]}
            >
              Daily wellness
            </Text>

            <Text
              style={[
                styles.sectionSubtitle,
                { color: colors.secondaryText },
              ]}
            >
              A few small steps go a long way.
            </Text>
          </View>

          <Ionicons
            name="leaf-outline"
            size={23}
            color={colors.accent}
          />
        </View>

        {/* PROGRESS */}
        <View style={styles.progressContainer}>
          <View style={styles.progressHeader}>
            <Text
              style={[
                styles.progressLabel,
                { color: colors.text },
              ]}
            >
              Daily progress
            </Text>

            <Text
              style={[
                styles.progressPercentage,
                { color: colors.accent },
              ]}
            >
              {progress}%
            </Text>
          </View>

          <View
            style={[
              styles.progressTrack,
              { backgroundColor: colors.secondaryCard },
            ]}
          >
            <View
              style={[
                styles.progressFill,
                {
                  backgroundColor: colors.accent,
                  width: `${progress}%`,
                },
              ]}
            />
          </View>
        </View>

        {/* TIP LIST */}
        {tips.map((tip) => {
          const isCompleted = completedTips.includes(tip.id);

          return (
            <Pressable
              key={tip.id}
              onPress={() => toggleTip(tip.id)}
              style={[
                styles.tipCard,
                { backgroundColor: colors.card },
              ]}
            >
              <View
                style={[
                  styles.tipIcon,
                  { backgroundColor: colors.secondaryCard },
                ]}
              >
                <Ionicons
                  name={tip.icon}
                  size={23}
                  color={colors.accent}
                />
              </View>

              <View style={styles.tipContent}>
                <Text
                  style={[
                    styles.tipTitle,
                    { color: colors.text },
                    isCompleted && styles.completedText,
                  ]}
                >
                  {tip.title}
                </Text>

                <Text
                  style={[
                    styles.tipDescription,
                    { color: colors.secondaryText },
                  ]}
                >
                  {tip.description}
                </Text>
              </View>

              <Ionicons
                name={
                  isCompleted
                    ? 'checkmark-circle'
                    : 'ellipse-outline'
                }
                size={23}
                color={colors.accent}
              />
            </Pressable>
          );
        })}

        {/* QUICK NAVIGATION */}
        <Text
          style={[
            styles.sectionTitle,
            styles.exploreHeading,
            { color: colors.text },
          ]}
        >
          Explore Celestial Cycle
        </Text>

        <View style={styles.exploreGrid}>
          {/* SLEEP */}
          <Pressable
            onPress={() => router.push('/sleep')}
            style={[
              styles.exploreCard,
              { backgroundColor: colors.card },
            ]}
          >
            <Ionicons
              name="moon-outline"
              size={28}
              color={colors.accent}
            />

            <Text
              style={[
                styles.exploreTitle,
                { color: colors.text },
              ]}
            >
              Sleep
            </Text>

            <Text
              style={[
                styles.exploreDescription,
                { color: colors.secondaryText },
              ]}
            >
              Relax and unwind
            </Text>

            <Ionicons
              name="arrow-forward-circle-outline"
              size={22}
              color={colors.accent}
            />
          </Pressable>

          {/* FOCUS */}
          <Pressable
            onPress={() => router.push('/focus')}
            style={[
              styles.exploreCard,
              { backgroundColor: colors.card },
            ]}
          >
            <Ionicons
              name="sparkles-outline"
              size={28}
              color={colors.accent}
            />

            <Text
              style={[
                styles.exploreTitle,
                { color: colors.text },
              ]}
            >
              Focus
            </Text>

            <Text
              style={[
                styles.exploreDescription,
                { color: colors.secondaryText },
              ]}
            >
              Refresh your mind
            </Text>

            <Ionicons
              name="arrow-forward-circle-outline"
              size={22}
              color={colors.accent}
            />
          </Pressable>

          {/* LEARN */}
          <Pressable
            onPress={() => router.push('/learn')}
            style={[
              styles.exploreCard,
              { backgroundColor: colors.card },
            ]}
          >
            <Ionicons
              name="book-outline"
              size={28}
              color={colors.accent}
            />

            <Text
              style={[
                styles.exploreTitle,
                { color: colors.text },
              ]}
            >
              Learn
            </Text>

            <Text
              style={[
                styles.exploreDescription,
                { color: colors.secondaryText },
              ]}
            >
              Understand your rhythm
            </Text>

            <Ionicons
              name="arrow-forward-circle-outline"
              size={22}
              color={colors.accent}
            />
          </Pressable>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text
            style={[
              styles.footerText,
              { color: colors.secondaryText },
            ]}
          >
            CELESTIAL CYCLE
          </Text>

          <Text
            style={[
              styles.footerSubtitle,
              { color: colors.secondaryText },
            ]}
          >
            Find your natural rhythm.
          </Text>
        </View>

      </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

// STYLES
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 15,
    paddingBottom: 35,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 25,
  },

  logoImage: {
    width: 54,
    height: 54,
    borderRadius: 14,
  },

  headerCopy: {
    flex: 1,
  },

  greeting: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 29,
  },

  headerSubtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 13,
    marginTop: 4,
  },

  heroCard: {
    borderRadius: 24,
    padding: 21,
    marginBottom: 30,
  },

  skyCard: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
  },

  skyImage: {
    width: '100%',
    height: 175,
    backgroundColor: '#302B43',
  },

  skyCaption: {
    paddingHorizontal: 17,
    paddingVertical: 15,
  },

  skyCaptionLabel: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    letterSpacing: 1.2,
    marginBottom: 6,
  },

  skyCaptionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 18,
  },

  weatherCard: {
    borderRadius: 20,
    padding: 18,
    marginBottom: 30,
  },

  weatherHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  weatherIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  weatherLabel: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    letterSpacing: 1,
  },

  weatherLocation: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 14,
    marginTop: 4,
  },

  weatherReading: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 10,
    marginTop: 15,
  },

  weatherTemperature: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 26,
  },

  weatherDescription: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
  },

  weatherMessage: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 12,
  },

  weatherAttribution: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 10,
    marginTop: 12,
  },

  weatherRetry: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
  },

  weatherRetryText: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 12,
  },

  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },

  heroTextContainer: {
    flex: 1,
    paddingRight: 8,
  },

  eyebrow: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    letterSpacing: 1.5,
    marginBottom: 9,
  },

  heroTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 25,
    marginBottom: 8,
  },

  heroDescription: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 13,
    lineHeight: 20,
  },

  heroIcon: {
    width: 75,
    height: 75,
    borderRadius: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },

  heroButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    gap: 9,
  },

  heroButtonText: {
    color: '#FFFFFF',
    fontFamily: 'Quicksand_700Bold',
    fontSize: 14,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 20,
  },

  sectionSubtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    marginTop: 3,
  },

  scheduleCard: {
    padding: 18,
    borderRadius: 20,
    marginBottom: 30,
  },

  scheduleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },

  scheduleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  scheduleIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  scheduleLabel: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    letterSpacing: 1,
  },

  scheduleTime: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 19,
    marginTop: 3,
  },

  timeControls: {
    flexDirection: 'row',
    gap: 8,
  },

  timeButton: {
    width: 34,
    height: 34,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },

  scheduleDivider: {
    height: 1,
    marginVertical: 12,
  },

  scheduleNote: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 11,
    marginTop: 14,
  },

  progressContainer: {
    marginBottom: 15,
  },

  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 9,
  },

  progressLabel: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 13,
  },

  progressPercentage: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 13,
  },

  progressTrack: {
    height: 8,
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    borderRadius: 10,
  },

  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 17,
    marginBottom: 11,
    gap: 12,
  },

  tipIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },

  tipContent: {
    flex: 1,
  },

  tipTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 13,
    marginBottom: 4,
  },

  tipDescription: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 11,
    lineHeight: 16,
  },

  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },

  exploreHeading: {
    marginTop: 22,
    marginBottom: 15,
  },

  exploreGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 11,
  },

  exploreCard: {
    width: '48%',
    flexGrow: 1,
    minHeight: 145,
    borderRadius: 18,
    padding: 15,
    justifyContent: 'space-between',
  },

  exploreTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 16,
    marginTop: 12,
  },

  exploreDescription: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 11,
    marginTop: 3,
    marginBottom: 10,
  },

  footer: {
    alignItems: 'center',
    marginTop: 35,
    marginBottom: 10,
  },

  footerText: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    letterSpacing: 2,
  },

  footerSubtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 11,
    marginTop: 5,
  },
});
