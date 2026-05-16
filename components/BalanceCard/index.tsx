import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './styles';

export function BalanceCard() {
  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Ionicons name="flag" size={22} color="#8A05BE" />
        <View style={styles.rows}>
          <View style={styles.rowLong} />
          <View style={styles.rowShort} />
        </View>
      </View>
    </View>
  );
}
