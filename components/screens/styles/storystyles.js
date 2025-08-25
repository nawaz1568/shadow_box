import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "flex-start",
  },
  glowingContainer: {
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 20,
    backgroundColor: "rgba(139, 92, 246, 0.3)",
  },
  
  videoWrapper: {
    width: "100%",
    height: 380,
    overflow: "hidden",
    backgroundColor: "rgba(0,0,0,0.8)",
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 15,
    elevation: 15,
  },
  
  video: {
    width: "100%",
    height: "100%",
  },
  
  overlayHeader: {
    position: "absolute",
    top: 40,
    left: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  
  textBlock: {
    marginBottom: 8,
    paddingHorizontal: 25,
    alignItems: "center",
  },

  sectionLine1: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },

  sectionLine2: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 2,
  },

  sectionSubLine: {
    fontSize: 13,
    color: "#bbb",
    marginTop: 6,
    textAlign: "center",
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 8,
    color: "#fff",
  },
  
  sectionTitle: {
    fontSize: 25,
    color: "#fff",
    paddingHorizontal: 16,
    marginTop: 8,
    fontWeight: "bold",
  },
  
  sectionSubTitle: {
    fontSize: 14,
    color: "#ddd",
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  floatingButtonWrapper: {
    position: "absolute",
    bottom: 90,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 10,
  },

  beginButton: {
    backgroundColor: "#C4FBC4",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 25,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },

  beginText: {
    color: "#00AA00",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 20,
  },
 
  beginIcon: {
    marginLeft: 10,
  },

  iconGrid: { 
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    paddingHorizontal: 16,
  },
  
  iconItem: {
    alignItems: "center",
    margin: 12,
    width: 60,
  },
  
  iconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(0,0,0,0.85)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 4,
  },
  
  iconLabel: {
    color: "#fff",
    fontSize: 10,
    textAlign: "center",
  },
  
  optionBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#8B5CF6",
    marginHorizontal: 16, 
    marginTop: 10,
    padding: 22,
    borderRadius: 12,
  },
  
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  
  optionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  
  optionSub: {
    fontSize: 14,
    color: "#ddd",
  },
  
  flag: {
    fontSize: 28,
    marginRight: 8,
  },
  
  circleIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  
  circleText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },

  titleBlock: {
    position: "absolute",
    top: 80,
    alignSelf: "center",
    alignItems: "center",
  },

  storyTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },

  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },

  timeText: {
    fontSize: 16,
    color: "#fff",
    marginLeft: 6,
  },

  subtitle: {
    fontSize: 20,
    color: "#ddd",
    marginTop: 60,
    fontWeight: "bold"
  },

  modeRow: {
    position: "absolute",
    bottom: 90,
    flexDirection: "row",
    alignSelf: "center",
    justifyContent: "space-between",
    width: "80%",
  },

  modeButton: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(247, 242, 242, 0.4)",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    width: 90,
  },

  modeText: {
    marginTop: 4,
    color: "#fff",
    fontSize: 14,
  },
});
export default styles;