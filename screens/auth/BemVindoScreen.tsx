// screens/auth/BemVindoScreen.tsx
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
    AccessibilityInfo,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import logoASAC from '../assets/logoASAC.png';

export function BemVindoScreen() {
  const navigation = useNavigation();

  React.useEffect(() => {
    AccessibilityInfo.announceForAccessibility(
      "Tela de boas-vindas. Aplicativo ASAC para aprendizado de Braille. Toque em 'Comece já' para iniciar."
    );
  }, []);

  return (
    <View style={[styles.container, styles.amareloAzul]}>
      <Image source={logoASAC} style={styles.logo} accessibilityIgnoresInvertColors />
      <Text style={styles.title} accessibilityRole="header">
        Aplicativo educacional voltado aos assistidos da ASAC
      </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Home')}
        accessibilityLabel="Comece já"
        accessibilityHint="Toque duas vezes para avançar"
      >
        <Text style={styles.buttonText}>Comece já</Text>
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
    fontSize: 18,
    color: '#000080',
    textAlign: 'center',
    fontWeight: 'bold',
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