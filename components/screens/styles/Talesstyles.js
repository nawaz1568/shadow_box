import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#5C0FC0",
    paddingTop: 50,
    paddingHorizontal: 12,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    paddingHorizontal: 6,
  },

  backButton: {
    marginRight: 4,
    padding: 4,
    width: 90,
    flexDirection: "row",
    gap: 10,
  },

  backText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "500",
    fontFamily: "Inter_900Black",
  },

  shadowboxTitle: {
    fontSize: 28,
    color: "#fff",
    marginBottom: 20,
    marginLeft: 20,
    fontFamily: "Inter_900Black",
  },

  shadowBox: {                 
    width: "89%",
    alignSelf: "center",
    borderRadius: 28,
    marginTop: 0,
    backgroundColor: "transparent",
    marginVertical: 14,

    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 12,
  },

  card: {
    borderTopWidth: 6,
    borderLeftWidth: 10,
    height: 280,
    borderRightWidth: 10,
    borderBottomWidth: 15,
    borderColor: "#8A2BE2",
    borderRadius: 28,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },

  cardImage: {
    width: "100%",
    height: 260,
  },

  titleOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
  },

  cardTitle: {
    fontSize: 24,
    fontFamily: "Inter_900Black",
    marginTop: 210,
    color: "#fff",
    textAlign: "center",
  },
});
