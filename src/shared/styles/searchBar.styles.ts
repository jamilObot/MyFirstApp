import {COLORS} from '@/shared/themes/colors';
import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.warmIvory,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.atelierCream,
    marginVertical: 14,
  },
  input: {
    flex: 1,
    marginHorizontal: 10,
    fontSize: 15,
    color: COLORS.ink,
  },
});