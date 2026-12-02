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