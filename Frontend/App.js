// App.js
import 'react-native-gesture-handler'; // Must be at the very top for React Navigation
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import DrawerNavigator from './src/navigation/DrawerNavigator'; // Import DrawerNavigator directly

export default function App() {
  return (
    <NavigationContainer>
      <DrawerNavigator />
    </NavigationContainer>
  );
}