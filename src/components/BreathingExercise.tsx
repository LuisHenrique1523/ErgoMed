import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Animated, TouchableOpacity } from 'react-native';

export default function BreathingExercise() {
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState<'in' | 'hold' | 'out'>('in');

  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!isRunning) return;

    let interval: any;

    const runCycle = () => {
      setPhase('in');
      Animated.timing(scale, {
        toValue: 1.6,
        duration: 4000,
        useNativeDriver: true,
      }).start();

      setTimeout(() => {
        setPhase('hold');
      }, 4000);

      setTimeout(() => {
        setPhase('out');

        Animated.timing(scale, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        }).start();
      }, 8000);
    };

    runCycle();
    interval = setInterval(runCycle, 12000);

    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <View style={{ alignItems: 'center', paddingVertical: 20 }}>

      {/* CÍRCULO ANIMADO */}
      <Animated.View
        style={{
          width: 130,
          height: 130,
          borderRadius: 65,
          backgroundColor: '#38BDF8',
          opacity: 0.6,
          transform: [{ scale }],
          marginBottom: 20,
        }}
      />

      {/* TEXTO DA FASE */}
      <Text style={{ color: '#FFFFFF', fontSize: 20, marginBottom: 20 }}>
        {!isRunning && 'Pronto para começar'}
        {isRunning && phase === 'in' && 'Inspire'}
        {isRunning && phase === 'hold' && 'Segure'}
        {isRunning && phase === 'out' && 'Expire'}
      </Text>

      {/* BOTÃO */}
      <TouchableOpacity
        onPress={() => setIsRunning(!isRunning)}
        style={{
          paddingVertical: 12,
          paddingHorizontal: 22,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: '#38BDF8',
        }}
      >
        <Text style={{ color: '#38BDF8', fontWeight: 'bold' }}>
          {isRunning ? 'Parar' : 'Iniciar'}
        </Text>
      </TouchableOpacity>

    </View>
  );
}