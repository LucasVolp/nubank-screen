import { View, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import styles from './styles';

export function Highlights() {
  return (
    <View style={styles.container}>
      <View style={styles.cards}>
        <TouchableOpacity style={styles.card}>
          <Feather name="chevron-right" size={22} color="#8A05BE" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.card}>
          <Feather name="refresh-cw" size={22} color="#8A05BE" />
        </TouchableOpacity>
      </View>
      <View style={styles.pagination}>
        <View style={styles.dotInactive} />
        <View style={styles.dotActive} />
        <View style={styles.dotInactive} />
      </View>
    </View>
  );
}
