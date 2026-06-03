import React, { useEffect, useRef, useState } from 'react';

import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  ScrollView,
  Alert,
} from 'react-native';

import {
  CameraView,
  useCameraPermissions,
} from 'expo-camera';

import * as ImagePicker from 'expo-image-picker';

type Photo = { uri: string };

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<'back' | 'front'>('back');

  const cameraRef = useRef<any>(null);

  const [photo, setPhoto] = useState<Photo | null>(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, []);

  const takePicture = async () => {
    try {
      if (!cameraRef.current) return;
      setLoading(true);
      const result = await cameraRef.current.takePictureAsync({
        quality: 0.7,
        base64: false,
      });
      setPhoto({ uri: result.uri });
      setAnalysis(null);
    } catch (error) {
      console.log('Erro ao tirar foto:', error);
    } finally {
      setLoading(false);
    }
  };

  const pickFromGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permissão necessária',
        'Permita o acesso à galeria para selecionar uma imagem.',
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: false,
      quality: 0.7,
    });

    if (!result.canceled && result.assets.length > 0) {
      setPhoto({ uri: result.assets[0].uri });
      setAnalysis(null);
    }
  };

  const retakePicture = () => {
    setPhoto(null);
    setAnalysis(null);
  };

  const toggleFacing = () => {
    setFacing(prev => (prev === 'back' ? 'front' : 'back'));
  };

  const uploadPicture = async () => {
    try {
      if (!photo) return;
      setLoading(true);

      const formData = new FormData();
      formData.append('image', {
        uri: photo.uri,
        name: 'photo.jpg',
        type: 'image/jpeg',
      } as any);

      const response = await fetch(
        'http://192.168.1.10:8000/api/analyze-image',
        {
          method: 'POST',
          body: formData,
          headers: { 'Content-Type': 'multipart/form-data' },
        },
      );

      const data = await response.json();
      setAnalysis(
        data.success ? data.analysis : 'Erro ao obter análise. Tente novamente.',
      );
    } catch (error) {
      console.log('Erro no upload:', error);
      setAnalysis('Erro de conexão. Verifique o servidor.');
    } finally {
      setLoading(false);
    }
  };

  if (!permission) return null;

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Sem acesso à câmera</Text>
      </View>
    );
  }

  if (analysis) {
    return (
      <View style={styles.resultContainer}>
        <ScrollView contentContainerStyle={styles.resultScroll}>
          <Text style={styles.resultTitle}>📋 Análise Ergonômica</Text>
          <Text style={styles.resultText}>{analysis}</Text>
        </ScrollView>
        <TouchableOpacity style={styles.button} onPress={retakePicture}>
          <Text style={styles.buttonText}>Nova análise</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (photo) {
    return (
      <View style={styles.previewContainer}>
        <Image source={{ uri: photo.uri }} style={styles.preview} />
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.button, styles.secondaryButton]}
            onPress={retakePicture}
          >
            <Text style={styles.buttonText}>Tirar novamente</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={uploadPicture}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Analisar imagem</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing={facing}
      />

      <View style={styles.overlay}>
        {/* Gallery picker button */}
        <TouchableOpacity style={styles.galleryButton} onPress={pickFromGallery}>
          <Text style={styles.galleryText}>🖼</Text>
        </TouchableOpacity>

        {/* Capture button */}
        <TouchableOpacity
          style={styles.captureButton}
          onPress={takePicture}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#000" />
          ) : (
            <View style={styles.captureInner} />
          )}
        </TouchableOpacity>

        {/* Flip camera button */}
        <TouchableOpacity style={styles.flipButton} onPress={toggleFacing}>
          <Text style={styles.flipText}>⟳</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F172A',
  },

  text: { color: '#fff', fontSize: 18 },

  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40,
  },

  galleryButton: {
    position: 'absolute',
    bottom: 52,
    left: 40,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  galleryText: {
    fontSize: 26,
  },

  flipButton: {
    position: 'absolute',
    bottom: 52,
    right: 40,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  flipText: {
    color: '#fff',
    fontSize: 26,
  },

  captureButton: {
    width: 85,
    height: 85,
    borderRadius: 50,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  captureInner: {
    width: 65,
    height: 65,
    borderRadius: 50,
    backgroundColor: '#000',
  },

  previewContainer: { flex: 1, backgroundColor: '#000' },

  preview: { flex: 1, resizeMode: 'cover' },

  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    gap: 12,
    backgroundColor: '#111827',
  },

  button: {
    flex: 1,
    height: 55,
    borderRadius: 12,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
  },

  secondaryButton: { backgroundColor: '#374151' },

  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },

  resultContainer: { flex: 1, backgroundColor: '#0F172A', padding: 20 },

  resultScroll: { paddingBottom: 20 },

  resultTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    marginTop: 40,
  },

  resultText: { color: '#CBD5E1', fontSize: 16, lineHeight: 26 },
});
