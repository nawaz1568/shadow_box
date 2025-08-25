import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "./styles/scarytalesstyles"

const tales = [
  { title: "Beauty and the Beast", image: require("../../assets/scary_story.jpeg"), time: "6.30" },
  { title: "3 Little Pigs", image: require("../../assets/home_child.jpeg"), time: "5.00" },
  { title: "Sleeping Beauty", image: require("../../assets/scary_story.jpeg"), time: "7.10" },
  { title: "Hansel and Gretel", image: require("../../assets/home_child.jpeg"), time: "4.50" },
];

export default function ScaryTalesScreen({ navigation }) {
  return (
    <ImageBackground
      source={require("../../assets/bg.png")}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>FairyTales</Text>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {tales.map((item, index) => (
          <TouchableOpacity
            key={index}
            activeOpacity={0.9}
            style={styles.cardShadow}
            onPress={() => {
              if (index === 0) {
                navigation.navigate("StorytellingScreen");
              } else {
                navigation.navigate("Details", { tale: item });
              }
            }}
          >
            <View style={styles.card}>
              <Image
                source={item.image}
                style={styles.cardImage}
                resizeMode="cover"
              />
              <View style={styles.cardOverlay}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <View style={styles.cardFooter}>
                  <View style={styles.iconRow}>
                    <Ionicons name="volume-high" size={20} color="#fff" style={{ marginRight: 8 }} />
                    <Ionicons name="document-text" size={20} color="#fff" style={{ marginRight: 8 }} />
                    <Ionicons name="color-wand" size={20} color="#fff" />
                  </View>
                  <Text style={styles.timeText}>{item.time}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </ImageBackground>
  );
}
