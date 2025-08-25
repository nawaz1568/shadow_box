import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
} from "react-native";
import { Video } from "expo-av";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from "expo-linear-gradient";
import styles from "./styles/storystyles";
export default function StorytellingScreen({ navigation }) {
  const iconData = [
    { name: "woman", label: "Beauty" },
    { name: "book", label: "Book" },
    { name: "man", label: "Father" },
    { name: "rose", label: "Rose" },
    { name: "home", label: "House" },
    { name: "paw", label: "Beast" },
    { name: "flame", label: "Candle" },
    { name: "cafe", label: "Cup" },
    { name: "time", label: "Clock" },
    { name: "water", label: "Kettle" },
    { name: "ribbon", label: "Prince" },
  ];

  return (
    <ImageBackground
      source={require("../../assets/bg.png")}
      style={styles.background} 
    >
      <ScrollView
        contentContainerStyle={{ paddingBottom: 190 }}
        showsVerticalScrollIndicator={false}
      >
      
        <View style={{...styles.glowingContainer, zIndex:-1}}>
          <View style={styles.videoWrapper}>
            <Video
              source={require("../../assets/cover_scary_story.mp4")}
              rate={1.0}
              volume={1.0}
              isMuted={false}
              resizeMode="cover"
              shouldPlay
              isLooping
              style={styles.video}
            />

      <LinearGradient
         colors={[
          'rgba(128, 0, 128, 0)',  
          'rgba(128, 0, 128, 0.2)',
          'rgba(128, 0, 128, 0.4)',
          'rgba(128, 0, 128, 0.6)',
          'rgba(0, 23, 128, 0.8)',
          'rgba(9, 0, 128, 1)' ,  

        ]}
        style={{  position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    opacity:0.7,
    height: '100%',}}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />
            <View style={styles.overlayHeader}>
              <TouchableOpacity
                style={styles.backBtn}
                onPress={() => navigation.goBack()}
              >
                <Icon name="arrow-back" size={28} color="#fff" />
                <Text style={styles.headerTitle}>Back</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.titleBlock}>
              <Text style={styles.storyTitle}>Beauty and the Beast</Text>
              <View style={styles.timeRow}>
                <Icon name="time-outline" size={18} color="#fff" />
                <Text style={styles.timeText}>6.30</Text>
              </View>
              <Text style={styles.subtitle}>Inside the fairy tale</Text>
            </View>
            <View style={styles.modeRow}>
              <TouchableOpacity style={styles.modeButton}>
                <Icon name="document-text-outline" size={20} color="#fff" />
                <Text style={styles.modeText}>Text</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modeButton}>
                <Icon name="mic-outline" size={20} color="#fff" />
                <Text style={styles.modeText}>Narration</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modeButton}>
                <Icon name="musical-notes-outline" size={20} color="#fff" />
                <Text style={styles.modeText}>SFX</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View style={styles.textBlock}>
          <Text style={styles.sectionLine1}>
            Get your characters ready for the
          </Text>
          <Text style={styles.sectionLine2}>
            performance of Beauty and the Beast
          </Text>
          <Text style={styles.sectionSubLine}>11 characters and props</Text>
        </View>

        <View style={styles.iconGrid}>
          {iconData.map((item, idx) => (
            <View key={idx} style={styles.iconItem}>
              <View style={styles.iconCircle}>
                <Icon name={item.name} size={42} color="#fff" />
              </View>
              <Text style={styles.iconLabel}>{item.label}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.sectionTitle}>Choose Language</Text>
        <TouchableOpacity style={styles.optionBox}>
          <View style={styles.optionRow}>
            <Text style={styles.flag}>🇬🇧</Text>
            <View>
              <Text style={styles.optionTitle}>English (UK)</Text>
              <Text style={styles.optionSub}>English (UK)</Text>
            </View>
          </View>
          <Icon name="checkmark-circle" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.sectionTitle}>Narrate your fairy tale</Text>
        <TouchableOpacity style={styles.optionBox}>
          <View style={styles.optionRow}>
            <View style={styles.circleIcon}>
              <Text style={styles.circleText}>D</Text>
            </View>
            <Text style={styles.optionTitle}>Default</Text>
          </View>
        </TouchableOpacity>
        <View style={{height: 120}}></View>
      </ScrollView>
      <View style={styles.floatingButtonWrapper}>
        <TouchableOpacity 
          style={styles.beginButton}
          onPress={() => navigation.navigate('CountdownScreen')}
        > 
          <Text style={styles.beginText}>
            Begin{"\n"}Performance
          </Text>
          <Icon 
            name="checkmark-circle-outline" 
            size={34} 
            color="#00CC00" 
            style={styles.beginIcon} 
          />
        </TouchableOpacity> 
      </View>
    </ImageBackground>
  );
}

