import React from 'react';
import { View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import CustomText from '../../components/CustomText';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={['#1a1a1a', '#0a0a0a', '#000000']}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <CustomText style={styles.greeting}>Buenos días</CustomText>
        </View>

        <View style={styles.quickAccessGrid}>
          <TouchableOpacity 
            style={styles.quickCard} 
            onPress={() => router.push('/SearchScreen')}
          >
            <View style={[styles.quickIcon, { backgroundColor: '#e10600' }]}>
              <CustomText style={styles.iconText}>🔍</CustomText>
            </View>
            <CustomText style={styles.quickCardText}>Buscar</CustomText>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickCard}
            onPress={() => router.push('/ProfileScreen')}
          >
            <View style={[styles.quickIcon, { backgroundColor: '#dc0000' }]}>
              <CustomText style={styles.iconText}>👤</CustomText>
            </View>
            <CustomText style={styles.quickCardText}>Perfil</CustomText>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickCard}
            onPress={() => router.push('/SettingsScreen')}
          >
            <View style={[styles.quickIcon, { backgroundColor: '#b30000' }]}>
              <CustomText style={styles.iconText}>⚙️</CustomText>
            </View>
            <CustomText style={styles.quickCardText}>Configuración</CustomText>
          </TouchableOpacity>

        
        </View>

        <View style={styles.section}>
          <CustomText style={styles.sectionTitle}>Accesos rápidos</CustomText>
          
          <TouchableOpacity 
            style={styles.mainButton}
            onPress={() => router.push('/SearchScreen')}
          >
            <View style={styles.buttonContent}>
              <View style={[styles.buttonIcon, { backgroundColor: '#e10600' }]}>
                <CustomText style={styles.buttonIconText}>🔍</CustomText>
              </View>
              <View style={styles.buttonTextContainer}>
                <CustomText style={styles.buttonTitle}>Buscar</CustomText>
                <CustomText style={styles.buttonSubtitle}>Encuentra lo que buscas</CustomText>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.mainButton}
            onPress={() => router.push('/ProfileScreen')}
          >
            <View style={styles.buttonContent}>
              <View style={[styles.buttonIcon, { backgroundColor: '#dc0000' }]}>
                <CustomText style={styles.buttonIconText}>👤</CustomText>
              </View>
              <View style={styles.buttonTextContainer}>
                <CustomText style={styles.buttonTitle}>Perfil</CustomText>
                <CustomText style={styles.buttonSubtitle}>Administra tu cuenta</CustomText>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.mainButton}
            onPress={() => router.push('/SettingsScreen')}
          >
            <View style={styles.buttonContent}>
              <View style={[styles.buttonIcon, { backgroundColor: '#b30000' }]}>
                <CustomText style={styles.buttonIconText}>⚙️</CustomText>
              </View>
              <View style={styles.buttonTextContainer}>
                <CustomText style={styles.buttonTitle}>Configuración</CustomText>
                <CustomText style={styles.buttonSubtitle}>Personaliza tu experiencia</CustomText>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    marginBottom: 30,
  },
  quickCard: {
    width: '31%',
    aspectRatio: 1,
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    margin: '1%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  quickIcon: {
    width: 50,
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconText: {
    fontSize: 24,
  },
  quickCardText: {
    color: '#fff',
    fontSize: 11,
    textAlign: 'center',
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  mainButton: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  buttonIcon: {
    width: 60,
    height: 60,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonIconText: {
    fontSize: 28,
  },
  buttonTextContainer: {
    flex: 1,
    marginLeft: 15,
  },
  buttonTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  buttonSubtitle: {
    fontSize: 13,
    color: '#b3b3b3',
  },
  bottomSpacing: {
    height: 40,
  },
});