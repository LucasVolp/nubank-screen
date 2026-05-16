import { View, ScrollView } from 'react-native';
import styles from './styles';

const SHORTCUTS = Array.from({ length: 6 });

export function ShortcutsGrid() {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {SHORTCUTS.map((_, index) => (
          <View key={index} style={styles.item}>
            <View style={styles.circle} />
            <View style={styles.labelLong} />
            <View style={styles.labelShort} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
