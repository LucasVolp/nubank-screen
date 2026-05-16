import { View, ScrollView, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import styles from './styles';

const PILLS = [
  { color: '#F5C542' },
  { color: '#4FBBEA' },
];

export function ActionPills() {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {PILLS.map((pill, index) => (
          <TouchableOpacity key={index} style={styles.pill}>
            <View style={[styles.dot, { backgroundColor: pill.color }]} />
            <Feather name="plus" size={14} color="#888888" />
          </TouchableOpacity>
        ))}
        <View style={styles.togglePill} />
      </ScrollView>
    </View>
  );
}
