import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    paddingVertical: 12,
  },
  scroll: {
    paddingHorizontal: 16,
    gap: 10,
    alignItems: 'center',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#1C1C1C',
    borderRadius: 30,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
  togglePill: {
    width: 64,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#333333',
  },
});
