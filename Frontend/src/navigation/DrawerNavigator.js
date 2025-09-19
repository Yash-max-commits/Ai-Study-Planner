// src/navigation/DrawerNavigator.js
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import CustomDrawerContent from '../components/CustomDrawerContent';
import HomeScreen from '../screens/HomeScreen';
import ChatScreen from '../screens/ChatScreen';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false, // We'll handle headers ourselves
        drawerStyle: {
          width: 280,
        },
        swipeEnabled: true,
        drawerPosition: 'left',
      }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Home',
        }}
      />

      {/* Placeholder screens for drawer navigation - will be implemented in next phases */}
      <Drawer.Screen
        name="ChatScreen"
        component={ChatScreen}
        options={{
          title: 'AI Chat',
        }}
      />

      <Drawer.Screen
        name="StudyPlans"
        component={HomeScreen} // Temporary placeholder
        options={{
          title: 'Study Plans',
        }}
      />

      <Drawer.Screen
        name="Subjects"
        component={HomeScreen} // Temporary placeholder
        options={{
          title: 'Subjects',
        }}
      />

      <Drawer.Screen
        name="ProgressTracker"
        component={HomeScreen} // Temporary placeholder
        options={{
          title: 'Progress Tracker',
        }}
      />

      <Drawer.Screen
        name="Reminders"
        component={HomeScreen} // Temporary placeholder
        options={{
          title: 'Reminders',
        }}
      />

      <Drawer.Screen
        name="Resources"
        component={HomeScreen} // Temporary placeholder
        options={{
          title: 'Resources',
        }}
      />

      <Drawer.Screen
        name="Settings"
        component={HomeScreen} // Temporary placeholder
        options={{
          title: 'Settings',
        }}
      />

      {/* Added missing screens to match CustomDrawerContent routes - all temporarily use HomeScreen */}
      <Drawer.Screen
        name="Progress"
        component={HomeScreen} // Temporary placeholder
        options={{
          title: 'Progress',
        }}
      />

      <Drawer.Screen
        name="Materials"
        component={HomeScreen} // Temporary placeholder
        options={{
          title: 'Materials',
        }}
      />

      <Drawer.Screen
        name="AIInsights"
        component={HomeScreen} // Temporary placeholder
        options={{
          title: 'AI Insights',
        }}
      />

      <Drawer.Screen
        name="Goals"
        component={HomeScreen} // Temporary placeholder
        options={{
          title: 'Goals',
        }}
      />

      <Drawer.Screen
        name="Help"
        component={HomeScreen} // Temporary placeholder
        options={{
          title: 'Help & Support',
        }}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;