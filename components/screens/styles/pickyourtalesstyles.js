import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: "#17421eff",
  },

  title: {
    fontSize: 32,
    fontFamily: "Inter_900Black",
    color: "#fff",
    textAlign: "center",
    marginTop: 24,
  },
  subTitleCenter: {
    fontSize: 26,
    fontFamily: "Inter_900Black",
    color: "#fff",
    textAlign: "center",
    marginVertical: 18,
  },
  cardShadowSmall: {
    width: "90%",
    alignSelf: "center",
    borderRadius: 30,
    backgroundColor: "transparent",
    marginVertical: 16,
    shadowColor: "#8A2BE2",
    shadowOffset: { width: 0, height: 25 },
    shadowOpacity: 0.45,
    shadowRadius: 18,
    elevation: 15,
  },

  cardShadowLarge: {
    width: "92%",
    alignSelf: "center",
    height: 180,
    borderRadius: 30,
    backgroundColor: "transparent",
    marginVertical: 16,
    marginTop: -10,
    shadowColor: "#8A2BE2",
    shadowOffset: { width: 0, height: 25 },
    shadowOpacity: 0.45,
    shadowRadius: 18,
    elevation: 15,
  },
  card: {
    borderTopWidth: 8,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 18,
    borderColor: "#8A2BE2",
    borderRadius: 30,
    backgroundColor: "#fff",
    overflow: "hidden",
    alignItems: "center",
  },

  cardImage: {
    width: "100%",
    height: 290,
  },

  cardImage2: {
    width: "100%",
    height: 155,
  },

  tutorialBtn: {
    backgroundColor: "#a855f7",
    marginHorizontal: 18,
    borderRadius: 22,
    padding: 36,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },

  tutorialText: {
    color: "#fff",
    fontSize: 18,
    flex: 1,
    marginRight: 10,
    fontFamily: "Mulish_700Bold",
  },
});
