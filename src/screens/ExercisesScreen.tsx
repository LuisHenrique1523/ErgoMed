import React, { useState } from 'react';
import { styles } from '../styles/ExercisesStyles';
import BreathingExercise from '../components/BreathingExercise';

import {
  SafeAreaView,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Modal,
  Image,
} from 'react-native';


export default function ExercisesScreen() {
  const [selectedExercise, setSelectedExercise] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [breathingModalVisible, setBreathingModalVisible] = useState(false);

  const exercises = [
    {
      title: 'Alongamento de Pescoço',
      duration: '10 segundos',
      description:
        'Incline lentamente a cabeça para os lados para aliviar a tensão cervical.',
      image: require('../assets/exercises/pescoço.png'),
      type: 'static',
    },
    {
      title: 'Rotação de Ombros',
      duration: '15 segundos',
      description:
        'Faça movimentos circulares com os ombros para reduzir a rigidez muscular.',
      image: require('../assets/exercises/ombros.jpg'),
      type: 'static',
    },
    {
      title: 'Alongamento de Punhos',
      duration: '10 segundos',
      description:
        'Estenda os braços e alongue os punhos para prevenir desconfortos.',
      image: require('../assets/exercises/punhos.jpg'),
      type: 'static',
    },
    {
      title: 'Alongamento Lombar',
      duration: '15 segundos',
      description:
        'Alongue suavemente a região lombar para melhorar a postura.',
      image: require('../assets/exercises/lombar.jpg'),
      type: 'static',
    },
    {
      title: 'Pausa para Respiração',
      description:
        'Respire profundamente para reduzir o estresse e melhorar o foco.',
      type: 'breathing',
    },
  ];

  const handleStartExercise = (exercise: any) => {
    setSelectedExercise(exercise);

    if (exercise.type === 'breathing') {
      setBreathingModalVisible(true);
    } else {
      setModalVisible(true);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>

            <Text style={styles.modalTitle}>
              {selectedExercise?.title}
            </Text>

            <Image
              source={selectedExercise?.image}
              style={styles.modalImage}
              resizeMode="contain"
            />

            <Text style={styles.modalText}>
              {selectedExercise?.description}
            </Text>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>
                Fechar
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

      <Modal
        visible={breathingModalVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setBreathingModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>

            <Text style={styles.modalTitle}>
              {selectedExercise?.title}
            </Text>

            <BreathingExercise />

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setBreathingModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>
                Fechar
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.logo}>Exercícios</Text>

          <Text style={styles.subtitle}>
            Exercícios rápidos para melhorar sua postura e bem-estar durante o trabalho.
          </Text>
        </View>

        {exercises.map((exercise, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{exercise.title}</Text>

              {exercise.type !== 'breathing' && (
                <View style={styles.durationBadge}>
                  <Text style={styles.durationText}>
                    {exercise.duration}
                  </Text>
                </View>
              )}
            </View>

            <Text style={styles.cardText}>
              {exercise.description}
            </Text>

            <TouchableOpacity
              style={styles.exerciseButton}
              onPress={() => handleStartExercise(exercise)}
            >
              <Text style={styles.exerciseButtonText}>
                Iniciar Exercício
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}