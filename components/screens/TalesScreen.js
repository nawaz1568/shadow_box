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
import styles from './styles/Talesstyles';

const tales = [
  { title: "FairyTales", image: require("../../assets/home_child.jpeg") },
  { title: "Mahabharta", image: require("../../assets/scary_story.jpeg") },
  { title: "Your Tales", image: require("../../assets/home_child.jpeg") },
  { title: "Classic Tales", image: require("../../assets/scary_story.jpeg") },
];

export default function TaleScreen({ navigation }) {
  return (
    <ImageBackground
      source={require("../../assets/bg.png")}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.shadowboxTitle}>Shadowbox</Text>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {tales.map((item, index) => (
          <TouchableOpacity
            key={index}
            activeOpacity={0.9}
            style={styles.shadowBox}     
            onPress={() => {
              if (index === 0) {
                navigation.navigate("ScaryTalesScreen");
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
              <View style={styles.titleOverlay}>
                <Text style={styles.cardTitle}>{item.title}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </ImageBackground>
  );
}
