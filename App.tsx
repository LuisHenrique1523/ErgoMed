import React from 'react';

import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator }
from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';

import CameraScreen from './src/screens/CameraScreen';

import ExercisesScreen from './src/screens/ExercisesScreen';

import BreathingExercise from './src/components/BreathingExercise';

import AlertasScreen from './src/screens/AlertasScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>

      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />

        <Stack.Screen
          name="Camera"
          component={CameraScreen}
        />

        <Stack.Screen
          name="Exercises"
          component={ExercisesScreen}
        />

        <Stack.Screen
          name="BreathingExercises"
          component={BreathingExercise}
        />

        <Stack.Screen
          name="Alertas"
          component={AlertasScreen}
        />

      </Stack.Navigator>

    </NavigationContainer>
  );
}