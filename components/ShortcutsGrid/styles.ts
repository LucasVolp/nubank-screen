import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    paddingVertical: 12,
  },
  scroll: {
    paddingHorizontal: 16,
    gap: 16,
  },
  item: {
    alignItems: 'center',
    gap: 8,
    width: 64,
  },
  circle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#252525',
  },
  labelLong: {
    height: 8,
    width: 48,
    backgroundColor: '#333333',
    borderRadius: 4,
  },
  labelShort: {
    height: 8,
    width: 36,
    backgroundColor: '#2A2A2A',
    borderRadius: 4,
  },
});
