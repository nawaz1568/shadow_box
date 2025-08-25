import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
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
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    width: 90,
    gap: 5,
  },
  backText: {
    fontSize: 18,
    color: "#fff",
    fontFamily: 'Inter_900Black',
    marginLeft: 6,
  },
  title: {
    fontSize: 32,
    fontFamily: 'Inter_900Black',
    color: "#fff",
    marginBottom: 20,
    marginLeft: 8,
  },
  cardShadow: {
    width: "89%",
    alignSelf: "center",
    borderRadius: 28,
    marginVertical: 14,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 12,
  },
  card: {
    borderRadius: 28,
    overflow: "hidden",
    borderTopWidth: 8,
    borderLeftWidth: 10,
    height: 280,
    borderRightWidth: 10,
    borderBottomWidth: 15,
    borderWidth: 4,
    borderColor: "#8A2BE2",
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  cardOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: 'Inter_900Black',
    color: "#fff",
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  iconRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  timeText: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "600",
  },
});

export default styles;
