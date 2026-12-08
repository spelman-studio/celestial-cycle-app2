import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';

export default function ThemedImageCard({
  source,
  accessibilityLabel,
  caption,
  colors,
}) {
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      <Image
        source={source}
        contentFit="cover"
        transition={250}
        accessibilityLabel={accessibilityLabel}
        style={styles.image}
      />
      <Text style={[styles.caption, { color: colors.text }]}>{caption}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 20,
    overflow: 'hidden',
    marginVertical: 20,
  },
  image: {
    width: '100%',
    height: 175,
  },
  caption: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
});
