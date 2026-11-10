
import { StyleSheet } from 'react-native';

export const screenColors = {
  accent: '#A98BE0',
  border: '#E8DFF5',
  muted: '#777087',
  primary: '#A98BE0',
  primaryLight: '#EEE7FC',
  surface: '#FFFFFF',
  surfaceAlt: '#F7F3FF',
  text: '#302747',
};

export const styles = StyleSheet.create({
  // General screen layout
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 35,
  },

  header: {
    marginBottom: 25,
  },

  greeting: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 28,
  },

  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 25,
  },

  clockText: {
    fontFamily: 'SpaceMono',
    fontSize: 17,
  },

  // Theme toggle
  modeToggle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Hero cards
  heroCard: {
    padding: 22,
    borderRadius: 24,
    marginBottom: 28,
  },

  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  heroEyebrow: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    letterSpacing: 1.5,
    marginBottom: 8,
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

  heroIconCircle: {
    width: 75,
    height: 75,
    borderRadius: 40,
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
    fontFamily: 'Quicksand_700Bold',
    fontSize: 14,
    color: '#FFFFFF',
  },

  // Section headings
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 20,
  },

  sectionSubtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    marginTop: 4,
  },

  // General cards
  card: {
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },

  // Sleep schedule
  scheduleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },

  scheduleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  scheduleDivider: {
    height: 1,
    marginVertical: 10,
  },

  scheduleLabel: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
  },

  scheduleTime: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 19,
    marginTop: 4,
  },

  timeControls: {
    flexDirection: 'row',
    gap: 8,
  },

  timeButton: {
    width: 35,
    height: 35,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },

  scheduleNoteText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 11,
    marginTop: 12,
  },

  // Activities and progress
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
  },

  activityIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },

  activityTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 14,
  },

  activitySubtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 11,
    marginTop: 4,
  },

  progressText: {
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

  // Tips
  tipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 15,
    borderRadius: 17,
    marginBottom: 11,
  },

  tipTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 13,
  },

  tipDescription: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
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

  // Breathing activity
  breathingContainer: {
    alignItems: 'center',
    padding: 20,
  },

  breathingCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    justifyContent: 'center',
    alignItems: 'center',
  },

  breathingNumber: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 35,
  },

  breathingTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 18,
    marginTop: 20,
  },

  breathingDescription: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
  },

  breathingDots: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 18,
  },

  breathingDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },

  primaryButton: {
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
  },

  primaryButtonText: {
    fontFamily: 'Quicksand_700Bold',
    color: '#FFFFFF',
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
