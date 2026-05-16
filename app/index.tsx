import { View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { Header } from '@/components/Header';
import { BalanceCard } from '@/components/BalanceCard';
import { ActionPills } from '@/components/ActionPills';
import { ShortcutsGrid } from '@/components/ShortcutsGrid';
import { Highlights } from '@/components/Highlights';
import { FloatingNav } from '@/components/FloatingNav';
import styles from './styles';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.purpleSection}>
          <Header />
          <BalanceCard />
        </View>
        <View style={styles.sectionBar}>
          <Feather name="chevron-right" size={18} color="#555555" />
        </View>
        <ActionPills />
        <ShortcutsGrid />
        <Highlights />
        <View style={styles.sectionBar}>
          <Feather name="chevron-right" size={18} color="#555555" />
        </View>
      </ScrollView>
      <FloatingNav />
    </SafeAreaView>
  );
}
