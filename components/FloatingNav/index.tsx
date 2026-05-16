import { View, TouchableOpacity } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from './styles';

export function FloatingNav() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[styles.wrapper, { bottom: Math.max(insets.bottom, 16) }]}
      pointerEvents="box-none"
    >
      <View style={styles.pill}>
        <TouchableOpacity style={styles.activeBtn}>
          <Ionicons name="swap-vertical" size={20} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn}>
          <Feather name="dollar-sign" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn}>
          <Feather name="shopping-bag" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn}>
          <Feather name="smartphone" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
      <Ionicons name="sparkles" size={22} color="#FFFFFF" style={styles.sparkle} />
    </View>
  );
}
