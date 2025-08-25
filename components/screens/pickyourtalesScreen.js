import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  ImageBackground,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import styles from './styles/pickyourtalesstyles'; 

export default function PickYourTaleScreen() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require("../../assets/bg.png")}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <Text style={styles.title}>Pick Your Tale</Text>

        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.cardShadowSmall}
          onPress={() => navigation.navigate("TaleScreen")} 
        >
          <View style={styles.card}>
            <Image
              source={require("../../assets/scary_story.jpeg")}
              style={styles.cardImage}
              resizeMode="cover"
            />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tutorialBtn}>
          <Text style={styles.tutorialText}>
            Watch the tutorial{"\n"}before starting the game
          </Text>
          <Ionicons name="play-circle" size={48} color="#00ff66" />
        </TouchableOpacity>

        <Text style={styles.subTitleCenter}>New Tales</Text>

        <View style={styles.cardShadowLarge}>
          <View style={styles.card}>
            <Image
              source={require("../../assets/home_child.jpeg")}
              style={styles.cardImage2}
              resizeMode="cover"
            />
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}
