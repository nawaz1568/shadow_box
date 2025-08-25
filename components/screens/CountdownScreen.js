import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  SafeAreaView,
  Animated,
  ImageBackground, 
  ScrollView,
  Button, 
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Speech from "expo-speech";
import { Audio } from "expo-av";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Slider from '@react-native-community/slider';
import Icon from 'react-native-vector-icons/MaterialIcons';
import styles from './styles/countdownstyles';

const story = {
  title: "The Midnight Visitor",
  content: `The House on Elm Street
1) The Bargain

The old Victorian house at 1347 Elm Street had been empty for years. Its windows were like hollow eyes staring into the darkness. Sarah bought it for a price too good to refuse. The realtor seemed nervous, avoiding eye contact during the sale.

2) First Night

She moved in on a cold October night. The wind howled through the bare branches outside. The first few hours were peaceful, almost serene. She unpacked her belongings in the candlelit rooms.

3) The Turning

But as midnight approached, something changed. The very atmosphere of the house shifted. The temperature began to drop inexplicably. Sarah wrapped herself in blankets, but the cold persisted. The cold seemed to seep into her bones.

4) Tap... Tap... Tap...

Then she heard it—a soft tapping from upstairs. Tap... tap... tap... rhythmic and deliberate. Like someone knocking on wood. She convinced herself it was just the house settling. But the tapping grew louder, more insistent.

5) The Hallway

Sarah climbed the creaking stairs to investigate. Each step echoed through the silence. The hallway stretched before her, darker than it should be. Shadows seemed to move independently of any light source. Every door was closed except one at the very end.

6) The Child's Room

Inside was a child's room, painted in faded pink and white. Toys were scattered across the floor. As if a child had just been playing. An antique rocking horse moved back and forth. No wind, no disturbance, just gentle, endless rocking. It made no sound yet filled the air with eerie presence.

7) The Watching

On the walls hung dozens of old photographs. Children from different eras, all smiling, all watching. Their eyes seemed to follow Sarah as she moved. Tracking her every step with unnatural intelligence.

8) The Lullaby

In the corner sat a music box. It played a haunting lullaby, beautiful but sad. The melody seemed to tell a story of loss. Of children who would never grow up.

9) Frost and Breath

Sarah reached out to close the music box. As her fingers touched the cold metal, the room became ice cold. Her breath formed clouds in the suddenly frigid air. Frost began to appear on the windows.

10) The Chorus

The photographs began to whisper her name. Voices like autumn leaves rustling. "Sarah... Sarah... come play with us, Sarah..." The voices multiplied, becoming a chorus. Ethereal children calling to her from beyond.

11) Shut In

She backed toward the door, but it slammed shut. The handle wouldn't turn, no matter how hard she pulled. As if invisible hands held it closed from the other side.

12) The Awakening

The children in the photos began to move.`
};

const WORDS_PER_MINUTE_BASE = 140;
const MIN_DURATION_MS = 5000;

const sectionIcons = [
  { name: "home", color: "#FFD700" },
  { name: "nights-stay", color: "#4169E1" },
  { name: "warning", color: "#FF4500" },
  { name: "music-note", color: "#FF69B4" },
  { name: "stairs", color: "#8A2BE2" },
  { name: "child-care", color: "#FF1493" },
  { name: "visibility", color: "#DC143C" },
  { name: "music-note", color: "#9370DB" },
  { name: "ac-unit", color: "#00CED1" },
  { name: "record-voice-over", color: "#FF6347" },
  { name: "lock", color: "#B22222" },
  { name: "photo", color: "#8B0000" }
];

export default function IslamicStoryPlayer({navigation}) {
  const [permission, requestPermission] = useCameraPermissions();
  
  const [playbackState, setPlaybackState] = useState("stopped");
  const [backgroundMusicEnabled, setBackgroundMusicEnabled] = useState(false);
  const [nightModeEnabled, setNightModeEnabled] = useState(true);
  
  const [showCountdown, setShowCountdown] = useState(true);
  const [isMainButton, setIsMainButton] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [showSpeedControls, setShowSpeedControls] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState(15000);
  const [currentSpeed, setCurrentSpeed] = useState(1);

  const scrollViewRef = useRef(null);
  const nightGlowAnimation = useRef(new Animated.Value(0)).current;
  const insets = useSafeAreaInsets();
  
  const scrollProgress = useRef(new Animated.Value(0)).current;
  const progressValue = useRef(0);
  const totalDuration = useRef(0);
  const currentAnimation = useRef(null);
  const contentHeight = useRef(0);
  const containerHeight = useRef(0);

  const [sound, setSound] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const soundRef = useRef(null);

  const parseStoryContent = useCallback((content) => {
    const sections = [];
    const lines = content.split('\n').filter(line => line.trim());
    
    let currentSection = { title: '', content: '', number: 0 };
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      const sectionMatch = line.match(/^(\d+)\)\s*(.+)$/);
      
      if (sectionMatch) {
        if (currentSection.content.trim()) {
          sections.push(currentSection);
        }
      
        currentSection = {
          title: sectionMatch[2],
          content: '',
          number: parseInt(sectionMatch[1])
        };
      } else if (line && !line.includes('The House on Elm Street')) {
        currentSection.content += (currentSection.content ? '\n\n' : '') + line;
      } else if (line.includes('The House on Elm Street')) {
        sections.push({
          title: line,
          content: '',
          number: 0,
          isMainTitle: true
        });
      }
    }
  
    if (currentSection.content.trim()) {
      sections.push(currentSection);
    }
    
    return sections;
  }, []);

  const renderStoryContent = useCallback(() => {
    const sections = parseStoryContent(story.content);
    
    return sections.map((section, index) => (
      <View key={index} style={styles.sectionContainer}>
        {section.isMainTitle ? (
          <Text style={styles.mainTitleText}>{section.title}</Text>
        ) : (
          <>
            {section.number > 0 && (
              <View style={styles.iconContainer}>
                <Icon 
                  name={sectionIcons[section.number - 1]?.name || "bookmark"} 
                  size={42} 
                  color={sectionIcons[section.number - 1]?.color || "#fff"} 
                />
                
                {section.number == 1 &&  <Icon 
                  name={sectionIcons[section.number - 1]?.name || "bookmark"} 
                  size={42} 
                  color={sectionIcons[section.number - 1]?.color || "#fff"} 
                />}
              </View>
            )}
            
            <Text style={styles.sectionTitle}>
              {section.number}) {section.title}
            </Text>
            
            <Text style={styles.storyText}>{section.content}</Text>
            {index < sections.length - 1 && section.number > 0 && (
              <View style={styles.sectionSeparator} />
            )}
          </>
        )}
      </View>
    ));
  }, [parseStoryContent]);

  useEffect(() => {
    async function loadSound() {
      try {
        if (soundRef.current) {
          await soundRef.current.stopAsync();
          await soundRef.current.unloadAsync();
          soundRef.current = null;
        }

        const soundObject = new Audio.Sound();
        await soundObject.loadAsync({
          uri: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        });
        
        soundRef.current = soundObject;
        setSound(soundObject);
        setIsLoaded(true);
      } catch (error) {
        console.log("Error loading sound:", error);
        setIsLoaded(false);
      }
    }

    loadSound();

    return () => {
      if (soundRef.current) {
        Speech.stop();
        soundRef.current.stopAsync()
          .then(() => soundRef.current.unloadAsync())
          .catch((error) => console.log("Cleanup error:", error))
          .finally(() => {
            soundRef.current = null;
          });
      }
    };
  }, []);

  const handlePlay = async () => {
    console.log("handlePlay", soundRef.current);
    if (soundRef.current) {
      const status = await soundRef.current.getStatusAsync();
      if (!status.isPlaying) {
        await soundRef.current.playAsync();
      }
    }
  };

  const handlePause = async () => {
    if (soundRef.current) {
      const status = await soundRef.current.getStatusAsync();
      if (status.isPlaying) {
        await soundRef.current.pauseAsync();
      }
    }
  };

  useEffect(() => {
    const listener = scrollProgress.addListener(({ value }) => {
      progressValue.current = value;
      const maxScrollDistance = Math.max(scrollSpeed, contentHeight.current - containerHeight.current);
      
      if (scrollViewRef.current && maxScrollDistance > 0) {
        scrollViewRef.current.scrollTo({
          y: value * maxScrollDistance,
          animated: false
        });
      }
    });
    
    return () => scrollProgress.removeListener(listener);
  }, [scrollProgress, scrollSpeed]);

  useEffect(() => {
    if (!showCountdown || countdown <= 0) {
      if (countdown === 0) {
        setShowCountdown(false);
        setTimeout(startStoryPlayback, 500);
      }
      return;
    }

    const timer = setTimeout(() => {
      setCountdown(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [showCountdown, countdown]);

  const calculateStoryDuration = useCallback((text, speed) => {
    const wordCount = text.trim().split(/\s+/).length;
    const adjustedWPM = WORDS_PER_MINUTE_BASE * speed;
    const calculatedDuration = (wordCount / adjustedWPM) * 60 * 1000;
    return Math.max(MIN_DURATION_MS, calculatedDuration);
  }, []);

  const startScrollAnimation = useCallback((targetProgress, duration) => {
    currentAnimation.current?.stop();
    currentAnimation.current = Animated.timing(scrollProgress, {
      toValue: targetProgress,
      duration,
      useNativeDriver: false
    });
    
    currentAnimation.current.start(({ finished }) => {
      if (finished) {
        setPlaybackState("stopped");
      }
    });
  }, [scrollProgress]);

  const startStoryPlayback = useCallback(() => {
    scrollProgress.setValue(0);
    progressValue.current = 0;
    scrollViewRef.current?.scrollTo({ y: 0, animated: false });

    const duration = calculateStoryDuration(story.content, 1);
    totalDuration.current = duration;

    setPlaybackState("playing");
    handlePlay();
    Speech.stop();
    Speech.speak(story.content, {
      language: "en-US",
      pitch: 0.8,
      rate: 0.7 * currentSpeed
    });
    startScrollAnimation(1, duration);
  }, [calculateStoryDuration, startScrollAnimation, currentSpeed]);

  const pauseStory = useCallback(() => {
    if (playbackState !== "playing") return;
    handlePause();
    Speech.stop();
    if (isMainButton) {
      currentAnimation.current?.stop();
    }
    setPlaybackState("paused");
  }, [playbackState, isMainButton]);

  const resumeStory = useCallback(() => {
    if (playbackState !== "paused") return;
    
    console.log("Resuming");
    const currentProgress = progressValue.current;
    const startPosition = Math.floor(currentProgress * story.content.length);
    const remainingText = story.content.slice(startPosition);
    const remainingDuration = Math.max(1000, (1 - currentProgress) * totalDuration.current);
    handlePlay();
    setPlaybackState("playing");
    Speech.stop();
    Speech.speak(remainingText, {
      language: "en-US",
      pitch: 0.8,
      rate: 0.7 * currentSpeed
    });

    startScrollAnimation(1, remainingDuration);
  }, [playbackState, startScrollAnimation, currentSpeed]);

  const stopStory = useCallback(() => {
    Speech.stop();
    currentAnimation.current?.stop();
    setPlaybackState("stopped");
    scrollProgress.setValue(0);
    progressValue.current = 0;
    scrollViewRef.current?.scrollTo({ y: 0, animated: true });
  }, [scrollProgress]);

  const resetStory = useCallback(() => {
    setShowCountdown(true);
    setCountdown(3);
    setPlaybackState("stopped");
    setShowSpeedControls(false);
    stopStory();
    setNightModeEnabled(false);
  }, [stopStory]);

  const toggleSpeedControls = useCallback(() => {
    setShowSpeedControls(prev => !prev);
  }, []);

  const toggleNightMode = useCallback(() => {
    setNightModeEnabled(prev => !prev);
  }, []);

  const toggleBackgroundMusic = useCallback(async () => {
    try {
      setBackgroundMusicEnabled(prev => !prev);
    } catch (error) {
      console.log("Music toggle error:", error);
    }
  }, []);

  const progressPercentage = Math.round(progressValue.current * 100);

  const handleMainPlayButton = useCallback(() => {
    switch (playbackState) {
      case "playing":
        pauseStory();
        break;
      case "paused":
        resumeStory();
        break;
      default:
        startStoryPlayback();
        break;
    }
  }, [playbackState, pauseStory, resumeStory, startStoryPlayback]);

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>
          We need camera access for night reading mode.
        </Text>
        <Button title="Grant Permission" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <CameraView
        style={styles.hiddenCamera}
        facing="back"
        enableTorch={nightModeEnabled}
      />

      <StatusBar barStyle="light-content" />
      <ImageBackground source={require("../../assets/bg.png")} style={styles.container}>
        {nightModeEnabled && (
          <Animated.View 
            style={[styles.nightGlow, { opacity: nightGlowAnimation }]} 
          />
        )}
        <View style={styles.header}>
         <View style={styles.overlayHeader}>
                       <TouchableOpacity
                         style={styles.backBtn}
                         onPress={() => navigation.goBack()}
                       >
                         <Icon name="arrow-back" size={28} color="#fff" />
                         <Text style={styles.headerTitle}>Back</Text>
                       </TouchableOpacity>
                     </View>

          <TouchableOpacity 
            onPress={toggleNightMode} 
            style={[styles.headerButton, nightModeEnabled && styles.activeHeaderButton]}
          >
            <Text style={styles.headerButtonText}>
              {nightModeEnabled ? "🌙" : "💡"}
            </Text>
          </TouchableOpacity>
        </View>
        <View
          style={styles.contentContainer}
          onLayout={(event) => {
            containerHeight.current = event.nativeEvent.layout.height;
          }}
        >
          <ScrollView
            ref={scrollViewRef}
            style={styles.storyScrollView}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              styles.storyContent,
              { paddingTop: containerHeight.current * 0.3 + insets.bottom }
            ]}
            onContentSizeChange={(width, height) => {
              contentHeight.current = height;
            }}
          >
           <View style={{...styles.countdownContainer,}}>
                
                <Text style={{...styles.countdownNumber, opacity:countdown/2}}>{countdown}</Text>
              </View>
            {renderStoryContent()}
          </ScrollView>
        </View>
        {!showCountdown && (
          <View style={styles.progressContainer}>
            <Text style={styles.progressText}>
              {progressPercentage}% complete
            </Text>
            <View style={styles.progressBar}>
              <View 
                style={[styles.progressFill, { width: `${progressPercentage}%` }]} 
              />
            </View>
          </View>
        )}
        {showSpeedControls && !showCountdown && (
          <View style={styles.speedPanel}>
            <View style={styles.scrollSpeedContainer}>
              <Text style={styles.speedPanelTitle}>
                Speed:
              </Text>
              <Slider
                style={styles.scrollSpeedSlider}
                minimumValue={0}
                maximumValue={1}
                value={0.5}
                minimumTrackTintColor="#4CAF50"
                maximumTrackTintColor="rgba(255, 255, 255, 0.3)"
                thumbStyle={styles.sliderThumb}
                onSlidingComplete={(value) => {
                  console.log("Slider value:", value);

                  let newSpeedValue = 1;
                  if (value >= 0 && value < 0.25) {
                    newSpeedValue = 0.25;
                  } else if (value >= 0.25 && value < 0.4) {
                    newSpeedValue = 0.5;
                  } else if (value >= 0.6 && value < 0.75) {
                    newSpeedValue = 1.5;
                  } else if (value >= 0.75 && value <= 1) {
                    newSpeedValue = 2;
                  }

                  setCurrentSpeed(newSpeedValue);
                  setPlaybackState("paused");

                  setTimeout(() => {
                    console.log("Applied speed:", newSpeedValue);
                    resumeStory();
                  }, 100);
                  const newScrollSpeed = 10000 + value * 30000;
                  setScrollSpeed(Math.round(newScrollSpeed));
                }}
              />
              <View style={styles.scrollSpeedTextContainer}>
                <Text style={styles.scrollSpeedText}>-2</Text>
                <Text style={styles.scrollSpeedText}>-1</Text>
                <Text style={styles.scrollSpeedText}>0</Text>
                <Text style={styles.scrollSpeedText}>1</Text>
                <Text style={styles.scrollSpeedText}>2</Text>
              </View>
            </View>
          </View>
        )}
        <View style={styles.controlsContainer}>
          <TouchableOpacity
            style={styles.mainPlayButton}
            onPress={() => {
              setIsMainButton(true);
              setTimeout(() => {
                handleMainPlayButton();
              }, 100);  
            }}
          >
            <Text style={styles.playButtonText}>
              {playbackState === "playing" ? "⏸️" : "▶️"}
            </Text>
          </TouchableOpacity>

          <View style={styles.subControls}>
            <TouchableOpacity
            style={[styles.controlButton, backgroundMusicEnabled && styles.activeControlButton]}
            onPress={() => {
              setIsMainButton(false);
              setTimeout(() => {
                handleMainPlayButton();
              }, 100);
            }}
          >
            <Text style={styles.controlButtonText}>
              {backgroundMusicEnabled ? "🔈" : "🔊"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.controlButton, showSpeedControls && styles.activeControlButton]}
            onPress={toggleSpeedControls}
          >
            <Text style={styles.speedControlText}>⏩</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlButton}
            onPress={resetStory}
          >
            <Text style={styles.controlButtonText}>↩️</Text>
          </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
} 