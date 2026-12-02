import { COLORS } from "@/shared/themes/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  listContainer: {
    gap: 12,
  },
  emptyBox: {
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.warmTaupe,
    fontSize: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.warmIvory,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.atelierCream,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.ink,
  },
  infoBox: {
    flex: 1,
    marginLeft: 14,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.ink,
  },
  starIcon: {
    marginLeft: 6,
  },
  subText: {
    fontSize: 13,
    color: COLORS.warmTaupe,
    marginTop: 3,
  },
  rightBox: {
    alignItems: 'flex-end',
  },
  fittingDay: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.deeoBurgundy,
  },
  updatedLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.warmTaupe,
    letterSpacing: 0.5,
  },
  updatedDate: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.deeoBurgundy,
    marginTop: 2,
  },
});