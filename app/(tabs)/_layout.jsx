import { Tabs, usePathname } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'react-native';
import { SoundscapeAudioProvider } from '../../components/SoundscapeAudioProvider';
import useOxfordDayNight from '../../hooks/useOxfordDayNight';
import { focusColors, screenColors, sleepColors } from '../../styles';

export default function TabLayout() {
  const pathname = usePathname();
  const isSleepMode = pathname === '/sleep';
  const isFocusMode = pathname === '/focus';
  const isDayNightTab = pathname === '/' || pathname === '/learn';
  const isNight = useOxfordDayNight();
  const modeColors = isSleepMode
    ? sleepColors
    : isFocusMode
      ? focusColors
      : isNight
        ? sleepColors
        : screenColors;
  const useLightStatusBar = isSleepMode || (isDayNightTab && isNight);

  return (
    <SoundscapeAudioProvider>
      <StatusBar
        barStyle={useLightStatusBar ? 'light-content' : 'dark-content'}
        backgroundColor={modeColors.background}
      />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: modeColors.primary,
          tabBarInactiveTintColor: modeColors.muted,
          tabBarStyle: {
            backgroundColor: modeColors.surface,
            borderTopColor: modeColors.border,
            height: 75,
            paddingTop: 10,
            paddingBottom: 12,
          },
          tabBarLabelStyle: {
            fontFamily: 'Quicksand_600SemiBold',
            fontSize: 11,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size }) => (
              <Ionicons
                name={isNight ? 'moon-outline' : 'sunny-outline'}
                size={size}
                color={color}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="sleep"
          options={{
            title: 'Sleep',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="cloud-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="focus"
          options={{
            title: 'Focus',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="sparkles-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="learn"
          options={{
            title: 'Learn',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="book-outline" size={size} color={color} />
            ),
          }}
        />
      </Tabs>
    </SoundscapeAudioProvider>
  );
}