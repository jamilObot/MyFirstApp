import { COLORS } from "@/shared/themes/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    safeArea: {
    flex: 1,
    backgroundColor: COLORS.atelierCream,
  },
  screenWrapper: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.atelierCream,
  },
  fixedHeader: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 16,
  },
  actionCard: {
    flex: 1,
    backgroundColor: COLORS.warmIvory,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.atelierCream,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.ink,
    lineHeight: 21,
  },
  actionSub: {
    fontSize: 12,
    color: COLORS.warmTaupe,
    marginTop: 6,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.ink,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.deeoBurgundy,
  },
  placeholderScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.ink,
  },
})