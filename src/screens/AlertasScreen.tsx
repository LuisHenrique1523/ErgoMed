import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Switch,
  TouchableOpacity,
  Modal,
  TextInput,
  Platform,
} from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';

type AlertType = 'agua' | 'postura' | 'pausa' | 'alongar' | 'cafe';

type SmartAlert = {
  id: string;
  title: string;
  type: AlertType;
  intervalMinutes: number;
  isActive: boolean;
  startTime: string;
  endTime: string;
};

function formatTime(date: Date) {
  return date.toTimeString().slice(0, 5);
}

function formatInterval(minutes: number) {
  if (!minutes || minutes <= 0) return '0 min';

  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours > 0 && mins > 0) return `${hours}h ${mins}min`;
  if (hours > 0) return `${hours}h`;
  return `${mins} min`;
}

function normalizeType(type: any): AlertType {
  const map: Record<string, AlertType> = {
    agua: 'agua',
    água: 'agua',
    Agua: 'agua',
    Água: 'agua',

    postura: 'postura',
    Postura: 'postura',

    pausa: 'pausa',
    Pausa: 'pausa',

    alongar: 'alongar',
    Alongar: 'alongar',

    cafe: 'cafe',
    Cafe: 'cafe',
    café: 'cafe',
    Café: 'cafe',
  };

  return map[String(type).trim()] ?? 'pausa';
}

export default function SmartAlertsScreen() {
  const [alerts, setAlerts] = useState<SmartAlert[]>([]);

  const [modalVisible, setModalVisible] = useState(false);

  const [title, setTitle] = useState('');
  const [type, setType] = useState<AlertType>('agua');
  const [interval, setInterval] = useState('30');

  const [startTime, setStartTime] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date());

  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  const [editingAlert, setEditingAlert] = useState<SmartAlert | null>(null);

  function toggleAlert(id: string) {
    setAlerts(prev =>
      prev.map(a =>
        a.id === id ? { ...a, isActive: !a.isActive } : a
      )
    );
  }

  function resetForm() {
    setTitle('');
    setInterval('30');
    setType('agua');
    setStartTime(new Date());
    setEndTime(new Date());
    setEditingAlert(null);
  }

  function openCreate() {
    resetForm();
    setModalVisible(true);
  }

  function openEdit(alert: SmartAlert) {
    setEditingAlert(alert);
    setTitle(alert.title);
    setInterval(String(alert.intervalMinutes));

    setType(normalizeType(alert.type));

    setStartTime(new Date());
    setEndTime(new Date());

    setModalVisible(true);
  }

  function saveAlert() {
    if (!title.trim()) return;

    const minutes = Number(interval);

    if (editingAlert) {
      setAlerts(prev =>
        prev.map(a =>
          a.id === editingAlert.id
            ? {
                ...a,
                title,
                type: normalizeType(type),
                intervalMinutes: minutes,
                startTime: formatTime(startTime),
                endTime: formatTime(endTime),
              }
            : a
        )
      );
    } else {
      const newAlert: SmartAlert = {
        id: String(Date.now()),
        title,
        type: normalizeType(type),
        intervalMinutes: minutes,
        isActive: true,
        startTime: formatTime(startTime),
        endTime: formatTime(endTime),
      };

      setAlerts(prev => [...prev, newAlert]);
    }

    setModalVisible(false);
    resetForm();
  }

  function deleteAlert(id: string) {
    setAlerts(prev => prev.filter(a => a.id !== id));
  }

  function icon(rawType: any) {
    const t = normalizeType(rawType);

    switch (t) {
      case 'agua':
        return '💧';
      case 'postura':
        return '🧍';
      case 'pausa':
        return '⏸️';
      case 'alongar':
        return '🤸';
      case 'cafe':
        return '☕';
      default:
        return '🔔';
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#0f172a', padding: 16 }}>

      <Text style={{ fontSize: 22, color: '#fff', fontWeight: 'bold' }}>
        Alertas Inteligentes
      </Text>

      <Text style={{ color: '#94a3b8', marginBottom: 16 }}>
        Lembretes automáticos de saúde e bem-estar
      </Text>

      <FlatList
        data={alerts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => openEdit(item)}
            style={{
              backgroundColor: '#1e293b',
              padding: 14,
              borderRadius: 12,
              marginBottom: 10,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <View style={{ flex: 1 }}>
              <Text style={{ color: '#fff', fontSize: 16 }}>
                {icon(item.type)} {item.title}
              </Text>

              <Text style={{ color: '#94a3b8', marginTop: 4 }}>
                {item.startTime} - {item.endTime} • a cada{' '}
                {formatInterval(item.intervalMinutes)}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <TouchableOpacity onPress={() => deleteAlert(item.id)}>
                <Text style={{ color: '#ef4444', fontSize: 18 }}>🗑️</Text>
              </TouchableOpacity>

              <Switch
                value={item.isActive}
                onValueChange={() => toggleAlert(item.id)}
              />
            </View>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        onPress={openCreate}
        style={{
          backgroundColor: '#22c55e',
          padding: 14,
          borderRadius: 12,
          alignItems: 'center',
        }}
      >
        <Text style={{ fontWeight: 'bold' }}>+ Criar alerta</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide">
        <View style={{ flex: 1, backgroundColor: '#0f172a', padding: 16 }}>

          <Text style={{ color: '#fff', fontSize: 18, marginBottom: 12 }}>
            {editingAlert ? 'Editar Alerta' : 'Novo Alerta'}
          </Text>

          <TextInput
            placeholder="Título"
            placeholderTextColor="#64748b"
            value={title}
            onChangeText={setTitle}
            style={{
              backgroundColor: '#1e293b',
              padding: 12,
              borderRadius: 10,
              color: '#fff',
              marginBottom: 10,
            }}
          />

          <Text style={{ color: '#94a3b8', marginBottom: 6 }}>Tipo de alerta</Text>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            {([
              { value: 'agua', label: '💧 Água', defaultTitle: 'Beber água' },
              { value: 'postura', label: '🧍 Postura', defaultTitle: 'Corrigir postura' },
              { value: 'pausa', label: '⏸️ Pausa', defaultTitle: 'Fazer uma pausa' },
              { value: 'alongar', label: '🤸 Alongar', defaultTitle: 'Alongar o corpo' },
              { value: 'cafe', label: '☕ Café', defaultTitle: 'Tomar um café' },
            ] as { value: AlertType; label: string; defaultTitle: string }[]).map(opt => (
              <TouchableOpacity
                key={opt.value}
                onPress={() => {
                  setType(opt.value);
                  if (!title.trim()) setTitle(opt.defaultTitle);
                }}
                style={{
                  backgroundColor: type === opt.value ? '#22c55e' : '#1e293b',
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  borderRadius: 8,
                }}
              >
                <Text style={{ color: type === opt.value ? '#000' : '#fff', fontSize: 13 }}>
                  {opt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            placeholder="Intervalo (minutos)"
            placeholderTextColor="#64748b"
            value={interval}
            onChangeText={text => setInterval(text.replace(/[^0-9]/g, ''))}
            keyboardType="numeric"
            style={{
              backgroundColor: '#1e293b',
              padding: 12,
              borderRadius: 10,
              color: '#fff',
              marginBottom: 6,
            }}
          />

          <Text style={{ color: '#94a3b8', marginBottom: 10 }}>
            Duração: {formatInterval(Number(interval || 0))}
          </Text>

          <TouchableOpacity
            onPress={() => setShowStartPicker(true)}
            style={{
              backgroundColor: '#1e293b',
              padding: 12,
              borderRadius: 10,
              marginBottom: 10,
            }}
          >
            <Text style={{ color: '#fff' }}>
              Início: {formatTime(startTime)}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setShowEndPicker(true)}
            style={{
              backgroundColor: '#1e293b',
              padding: 12,
              borderRadius: 10,
              marginBottom: 10,
            }}
          >
            <Text style={{ color: '#fff' }}>
              Fim: {formatTime(endTime)}
            </Text>
          </TouchableOpacity>

          {showStartPicker && (
            <DateTimePicker
              value={startTime}
              mode="time"
              is24Hour
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(_, date) => {
                setShowStartPicker(false);
                if (date) setStartTime(date);
              }}
            />
          )}

          {showEndPicker && (
            <DateTimePicker
              value={endTime}
              mode="time"
              is24Hour
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(_, date) => {
                setShowEndPicker(false);
                if (date) setEndTime(date);
              }}
            />
          )}

          <TouchableOpacity
            onPress={saveAlert}
            style={{
              backgroundColor: '#22c55e',
              padding: 14,
              borderRadius: 10,
              alignItems: 'center',
              marginTop: 10,
            }}
          >
            <Text style={{ fontWeight: 'bold' }}>
              {editingAlert ? 'Atualizar alerta' : 'Salvar alerta'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setModalVisible(false);
              resetForm();
            }}
            style={{
              padding: 14,
              alignItems: 'center',
              marginTop: 10,
            }}
          >
            <Text style={{ color: '#94a3b8' }}>Cancelar</Text>
          </TouchableOpacity>

        </View>
      </Modal>
    </View>
  );
}