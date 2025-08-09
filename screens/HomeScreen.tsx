// app/screens/HomeScreen.tsx
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import logoASAC from '../../assets/logoASAC.png'; // Importando do assets na raiz

export function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={[styles.container, styles.amareloAzul]}>
      <Image source={logoASAC} style={styles.logo} accessibilityIgnoresInvertColors />
      <Text style={styles.title} accessibilityRole="header">
        Acesse os módulos
      </Text>
      <Text style={styles.subtitle}>
        Faça os questionários e garanta pontos
      </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('ExercicioScreen')}
        accessibilityLabel="Avançar para exercícios"
      >
        <Text style={styles.buttonText}>Avançar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  amareloAzul: {
    backgroundColor: '#FFD700',
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 30,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 24,
    color: '#000080',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#000080',
    textAlign: 'center',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#000080',
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
  },
});