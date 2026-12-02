import { Colors } from "@/constants/theme";
import { COLORS } from "@/shared/themes/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.atelierCresent,
  },

  scrollView: {
    flex: 1,
  },

  logoSession: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },

  logoArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  logo: {
    height: 35,
    width: 35,
    borderRadius: 17.5,
    backgroundColor: COLORS.oxblood,
    alignItems: "center",
    justifyContent: "center",
  },

  logoText: {
    fontSize: 25,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  opaText: {
    color: COLORS.sage,
  },



  onboardingImage: {
    height: 300,
    width: 300,
  },

  bigCircleArea: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },

  getStartedArea: {
    height: 400,
    width: "100%",
    backgroundColor: COLORS.warmIvory,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingTop: 25,
    paddingHorizontal: 15,
    gap: 15,
  },
  getControl: {
    width: "100%",
  },

  customButtonContainer: {
    width: "100%",
    paddingHorizontal: 15,
    marginTop: 12,
  },

  getstartedTitle: {
    color: COLORS.deeoBurgundy,
    letterSpacing: 2,
  },

  getStartedContentText: {
    fontWeight: "bold",
    fontSize: 25,
    letterSpacing: 3,
  },
  getStartedContext: {},
});
