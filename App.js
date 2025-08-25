import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import BottomTabs from './components/screens/BottomTabs';
import CountdownScreen from './components/screens/CountdownScreen';
import { Inter_900Black, useFonts } from '@expo-google-fonts/inter'; 
import { Mulish_200ExtraLight } from '@expo-google-fonts/mulish';

const RootStack = createStackNavigator();

export default function App() {
  const [loaded, error] = useFonts({
    Inter_900Black,
    Mulish_200ExtraLight
  });

  useEffect(() => {
    if (loaded || error) {
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }
  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        <RootStack.Screen name="MainTabs" component={BottomTabs} />
        
        <RootStack.Screen name="CountdownScreen" component={CountdownScreen} />

      </RootStack.Navigator>
    </NavigationContainer>
  );
}
