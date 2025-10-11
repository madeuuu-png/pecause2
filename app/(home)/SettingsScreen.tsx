import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import CustomText from '../../components/CustomText';
import { LinearGradient } from 'expo-linear-gradient';

export default function SearchScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [autoPlayEnabled, setAutoPlayEnabled] = React.useState(false);
  const [offlineModeEnabled, setOfflineModeEnabled] = React.useState(true);

  return (
    <LinearGradient
      colors={['#1a1a1a', '#0f0f0f', '#000000']}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <CustomText style={styles.headerTitle}>Configuración</CustomText>
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <CustomText style={styles.sectionTitle}>Cuenta</CustomText>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingIconContainer}>
              <View style={[styles.settingIcon, { backgroundColor: '#e10600' }]}>
                <CustomText style={styles.iconEmoji}>👤</CustomText>
              </View>
            </View>
            <View style={styles.settingTextContainer}>
              <CustomText style={styles.settingTitle}>Editar perfil</CustomText>
              <CustomText style={styles.settingSubtitle}>Nombre, foto y más</CustomText>
            </View>
            <CustomText style={styles.arrow}>›</CustomText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingIconContainer}>
              <View style={[styles.settingIcon, { backgroundColor: '#d10000' }]}>
                <CustomText style={styles.iconEmoji}>🔐</CustomText>
              </View>
            </View>
            <View style={styles.settingTextContainer}>
              <CustomText style={styles.settingTitle}>Privacidad</CustomText>
              <CustomText style={styles.settingSubtitle}>Controla tu privacidad</CustomText>
            </View>
            <CustomText style={styles.arrow}>›</CustomText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingIconContainer}>
              <View style={[styles.settingIcon, { backgroundColor: '#c00000' }]}>
                <CustomText style={styles.iconEmoji}>💳</CustomText>
              </View>
            </View>
            <View style={styles.settingTextContainer}>
              <CustomText style={styles.settingTitle}>Suscripción</CustomText>
              <CustomText style={styles.settingSubtitle}>Plan Premium</CustomText>
            </View>
            <CustomText style={styles.arrow}>›</CustomText>
          </TouchableOpacity>
        </View>

        {/* Preferences Section */}
        <View style={styles.section}>
          <CustomText style={styles.sectionTitle}>Preferencias</CustomText>
          
          <View style={styles.settingItem}>
            <View style={styles.settingIconContainer}>
              <View style={[styles.settingIcon, { backgroundColor: '#b00000' }]}>
                <CustomText style={styles.iconEmoji}>🔔</CustomText>
              </View>
            </View>
            <View style={styles.settingTextContainer}>
              <CustomText style={styles.settingTitle}>Notificaciones</CustomText>
              <CustomText style={styles.settingSubtitle}>Recibir alertas</CustomText>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#3a3a3a', true: '#e10600' }}
              thumbColor={notificationsEnabled ? '#ffffff' : '#6a6a6a'}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingIconContainer}>
              <View style={[styles.settingIcon, { backgroundColor: '#a00000' }]}>
                <CustomText style={styles.iconEmoji}>▶️</CustomText>
              </View>
            </View>
            <View style={styles.settingTextContainer}>
              <CustomText style={styles.settingTitle}>Reproducción automática</CustomText>
              <CustomText style={styles.settingSubtitle}>Música similar al finalizar</CustomText>
            </View>
            <Switch
              value={autoPlayEnabled}
              onValueChange={setAutoPlayEnabled}
              trackColor={{ false: '#3a3a3a', true: '#e10600' }}
              thumbColor={autoPlayEnabled ? '#ffffff' : '#6a6a6a'}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingIconContainer}>
              <View style={[styles.settingIcon, { backgroundColor: '#900000' }]}>
                <CustomText style={styles.iconEmoji}>📱</CustomText>
              </View>
            </View>
            <View style={styles.settingTextContainer}>
              <CustomText style={styles.settingTitle}>Modo sin conexión</CustomText>
              <CustomText style={styles.settingSubtitle}>Descargas disponibles</CustomText>
            </View>
            <Switch
              value={offlineModeEnabled}
              onValueChange={setOfflineModeEnabled}
              trackColor={{ false: '#3a3a3a', true: '#e10600' }}
              thumbColor={offlineModeEnabled ? '#ffffff' : '#6a6a6a'}
            />
          </View>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingIconContainer}>
              <View style={[styles.settingIcon, { backgroundColor: '#e10600' }]}>
                <CustomText style={styles.iconEmoji}>🎵</CustomText>
              </View>
            </View>
            <View style={styles.settingTextContainer}>
              <CustomText style={styles.settingTitle}>Calidad de audio</CustomText>
              <CustomText style={styles.settingSubtitle}>Muy alta</CustomText>
            </View>
            <CustomText style={styles.arrow}>›</CustomText>
          </TouchableOpacity>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <CustomText style={styles.sectionTitle}>Acerca de</CustomText>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingIconContainer}>
              <View style={[styles.settingIcon, { backgroundColor: '#d10000' }]}>
                <CustomText style={styles.iconEmoji}>ℹ️</CustomText>
              </View>
            </View>
            <View style={styles.settingTextContainer}>
              <CustomText style={styles.settingTitle}>Ayuda y soporte</CustomText>
              <CustomText style={styles.settingSubtitle}>Centro de ayuda</CustomText>
            </View>
            <CustomText style={styles.arrow}>›</CustomText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingIconContainer}>
              <View style={[styles.settingIcon, { backgroundColor: '#c00000' }]}>
                <CustomText style={styles.iconEmoji}>📄</CustomText>
              </View>
            </View>
            <View style={styles.settingTextContainer}>
              <CustomText style={styles.settingTitle}>Términos y condiciones</CustomText>
              <CustomText style={styles.settingSubtitle}>Políticas de uso</CustomText>
            </View>
            <CustomText style={styles.arrow}>›</CustomText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingIconContainer}>
              <View style={[styles.settingIcon, { backgroundColor: '#b00000' }]}>
                <CustomText style={styles.iconEmoji}>📱</CustomText>
              </View>
            </View>
            <View style={styles.settingTextContainer}>
              <CustomText style={styles.settingTitle}>Versión</CustomText>
              <CustomText style={styles.settingSubtitle}>1.0.0</CustomText>
            </View>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <View style={styles.logoutContainer}>
          <TouchableOpacity style={styles.logoutButton}>
            <CustomText style={styles.logoutText}>Cerrar sesión</CustomText>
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
    marginBottom: 25,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  section: {
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
    marginLeft: 5,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  settingIconContainer: {
    marginRight: 15,
  },
  settingIcon: {
    width: 45,
    height: 45,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconEmoji: {
    fontSize: 22,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 3,
  },
  settingSubtitle: {
    fontSize: 13,
    color: '#b3b3b3',
  },
  arrow: {
    fontSize: 28,
    color: '#6a6a6a',
    fontWeight: '300',
  },
  logoutContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  logoutButton: {
    backgroundColor: '#e10600',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    shadowColor: '#e10600',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 5,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  bottomSpacing: {
    height: 40,
  },
});