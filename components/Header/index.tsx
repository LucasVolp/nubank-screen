import { View, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import styles from './styles';

export function Header() {
  return (
    <View style={styles.container}>
      <View style={styles.avatar} />
      <View style={styles.actions}>
        <TouchableOpacity style={styles.iconBtn}>
          <Feather name="message-square" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn}>
          <Feather name="square" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
