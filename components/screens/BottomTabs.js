import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import colors from './styles/colors';
import ProfileScreen from './profileScreen';
import PickYourTaleScreen from './pickyourtalesScreen';
import YourTalesScreen from './yourtalesScreen';  
import TaleScreen from './TalesScreen';
import ScaryTalesScreen from './ScaryTalesScreen';
import StorytellingScreen from './storytellingScreen';
import CountdownScreen from './CountdownScreen';

const Tab = createBottomTabNavigator();
const MyTalesStack = createStackNavigator();
function MyTalesStackScreen() {
  return (
    <MyTalesStack.Navigator screenOptions={{ headerShown: false }}>
      <MyTalesStack.Screen name="MyTalesHome" component={PickYourTaleScreen} />
      <MyTalesStack.Screen name="TaleScreen" component={TaleScreen} />
      <MyTalesStack.Screen name="ScaryTalesScreen" component={ScaryTalesScreen} />
      <MyTalesStack.Screen name="StorytellingScreen" component={StorytellingScreen} />
    </MyTalesStack.Navigator>
  );
}
export default function BottomTabs() {
  return (
    <Tab.Navigator
      initialRouteName="MyTales"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.primary,
          height: 70,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          position: 'absolute',
          overflow: 'hidden',
        },
        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarIcon: ({ color }) => {
          let iconName;
          if (route.name === 'Profile') iconName = 'person';
          if (route.name === 'MyTales') iconName = 'book';
          if (route.name === 'YourTales') iconName = 'library';
          return <Ionicons name={iconName} size={30} color={color} />;
        },
        tabBarLabelStyle: {
          fontSize: 14,
      fontFamily: 'mulish-bold',
          paddingBottom: 4,
        },
      })}
    >
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="MyTales" component={MyTalesStackScreen} />
      <Tab.Screen name="YourTales" component={YourTalesScreen} />
    </Tab.Navigator>
  );
}
