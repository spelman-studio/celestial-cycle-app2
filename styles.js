
import { StyleSheet } from 'react-native';

export const screenColors = {
  background: '#FFF5FA',
  backgroundGradient: ['#FCE4EF', '#FFF0F6', '#FFF0E8', '#F2E9FF'],
  heroGradient: ['#F4C8DD', '#FBE3EC', '#FFE5D4', '#EEE1FC'],
  accent: '#B9578A',
  border: '#EDD5E2',
  muted: '#7D6878',
  primary: '#B9578A',
  primaryLight: '#F9E2ED',
  surface: '#FFFCFE',
  surfaceAlt: '#FFF1F6',
  text: '#302747',
};

export const sleepColors = {
  background: '#100B22',
  backgroundGradient: ['#0C081A', '#180E2D', '#23133B', '#192443'],
  heroGradient: ['#36204F', '#4A2A68', '#35466F'],
  accent: '#C4A5FF',
  border: '#44345C',
  muted: '#BDB0D2',
  primary: '#A184EF',
  primaryLight: '#2C2042',
  surface: '#1B1430',
  surfaceAlt: '#2B1E44',
  text: '#F2F1FF',
};

export const focusColors = {
  background: '#FFF5FA',
  backgroundGradient: ['#FFE5F1', '#FFF0F7', '#FFF0E7', '#F8E8F7'],
  heroGradient: ['#EFB4D2', '#F5C1D8', '#FFD0B4'],
  accent: '#C54D82',
  border: '#EFD0DE',
  muted: '#826B7A',
  primary: '#D95C91',
  primaryLight: '#FFE1ED',
  surface: '#FFFCFE',
  surfaceAlt: '#FFF0F6',
  text: '#463432',
};

export const styles = StyleSheet.create({
  // General screen layout
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 35,
  },

  // Section headings
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 20,
  },

  sectionSubtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    marginTop: 6,
    marginBottom: 12,
  },

  // General cards
  card: {
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },

  scheduleLabel: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
  },

  // Sleep screen
  pageEyebrow: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    letterSpacing: 1.5,
  },

  pageTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 28,
    marginVertical: 8,
  },

  pageDescription: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 13,
    lineHeight: 20,
  },

  sleepHero: {
    padding: 22,
    borderRadius: 22,
    marginVertical: 20,
  },

  modeHero: {
    padding: 22,
    borderRadius: 22,
    marginBottom: 20,
  },

  sleepHeroTime: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 32,
  },

  soundRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 16,
    marginBottom: 10,
    gap: 12,
  },

  soundTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 14,
  },

  soundDescription: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 11,
    marginTop: 4,
  },

  soundDuration: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
  },

  soundPlayer: {
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
  },

  playerLabel: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    letterSpacing: 1,
  },

  playerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 20,
    marginVertical: 8,
  },

  playerNote: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
  },

  playButton: {
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },

  smallNote: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 11,
    lineHeight: 17,
  },

  // Journal
  journalLabel: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 14,
    marginBottom: 10,
  },

  journalInput: {
    minHeight: 110,
    padding: 15,
    borderRadius: 14,
    textAlignVertical: 'top',
    fontFamily: 'Quicksand_500Medium',
  },

  storyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 15,
  },

  storyTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 14,
  },

  storyDescription: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 11,
    marginTop: 4,
  },

  comingSoon: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 13,
    textAlign: 'center',
    padding: 20,
  },

  // Focus screen
  gameGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },

  gameCard: {
    width: '47%',
    padding: 17,
    borderRadius: 18,
  },

  gameIcon: {
    marginBottom: 12,
  },

  gameTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 15,
  },

  gameDescription: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 11,
    marginTop: 5,
    lineHeight: 16,
  },

  gameSectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 19,
    marginTop: 25,
    marginBottom: 12,
  },

  gameSectionSubtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    marginBottom: 15,
  },

  wordGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 7,
    padding: 10,
  },

  letterCell: {
    width: 39,
    height: 39,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },

  letterText: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 15,
  },

  resetButton: {
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15,
  },

  resetText: {
    fontFamily: 'Quicksand_700Bold',
  },

  comingSoonContainer: {
    padding: 25,
    borderRadius: 18,
    alignItems: 'center',
  },

  comingSoonTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 18,
    marginTop: 12,
  },

  comingSoonDescription: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 8,
  },

  // Learn screen
  learnHero: {
    padding: 22,
    borderRadius: 22,
    alignItems: 'center',
    marginVertical: 20,
  },

  learnHeroIcon: {
    marginBottom: 12,
  },

  learnHeroTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 22,
    textAlign: 'center',
  },

  learnHeroText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 8,
  },

  lessonCard: {
    padding: 18,
    borderRadius: 17,
    marginBottom: 12,
  },

  lessonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  lessonIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },

  lessonTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 15,
  },

  lessonBody: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 12,
  },

  cycleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },

  cycleIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cycleLine: {
    width: 2,
    height: 20,
    marginLeft: 20,
  },

  cycleTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 14,
  },

  cycleDescription: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
  },

  disclaimer: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 10,
    lineHeight: 16,
    marginTop: 20,
    marginBottom: 15,
  },
});
