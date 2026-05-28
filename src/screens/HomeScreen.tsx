import React from 'react';

import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

export default function HomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#0F172A"
      />

      <View style={styles.header}>
        <Text style={styles.logo}>ErgoMed</Text>

        <Text style={styles.subtitle}>
          Cuide da sua postura e da sua saúde diariamente.
        </Text>
      </View>

      <View style={styles.cardContainer}>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('Camera')}
        >
          <Text style={styles.cardTitle}>
            Monitoramento
          </Text>

          <Text style={styles.cardText}>
            Acompanhe sua postura e hábitos durante o dia.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('Exercises')}
        >
          <Text style={styles.cardTitle}>
            Exercícios
          </Text>

          <Text style={styles.cardText}>
            Receba alongamentos e exercícios ergonômicos.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('Alertas')}
        >
          <Text style={styles.cardTitle}>
            Alertas
          </Text>

          <Text style={styles.cardText}>
            Lembretes inteligentes para pausas e correções.
          </Text>
        </TouchableOpacity>

      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>
          Começar
        </Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    paddingVertical: 40,
  },

  header: {
    marginTop: 40,
  },

  logo: {
    color: '#38BDF8',
    fontSize: 42,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  subtitle: {
    color: '#CBD5E1',
    fontSize: 18,
    lineHeight: 28,
  },

  cardContainer: {
    gap: 20,
  },

  card: {
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 20,
  },

  cardTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  cardText: {
    color: '#CBD5E1',
    fontSize: 15,
    lineHeight: 22,
  },

  button: {
    backgroundColor: '#38BDF8',
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 20,
  },

  buttonText: {
    color: '#0F172A',
    fontSize: 18,
    fontWeight: 'bold',
  },
});