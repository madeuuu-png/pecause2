import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import CustomText from '../../components/CustomText';
import { LinearGradient } from 'expo-linear-gradient';

export default function SearchScreen() {
  return (
    <LinearGradient
      colors={['#1a1a1a', '#0f0f0f', '#000000']}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Profile */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <CustomText style={styles.avatarText}>👤</CustomText>
            </View>
          </View>
          <CustomText style={styles.userName}>Mi Perfil</CustomText>
          <CustomText style={styles.userStats}>12 playlists • 248 seguidores</CustomText>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton}>
            <View style={[styles.actionIcon, { backgroundColor: '#e10600' }]}>
              <CustomText style={styles.actionEmoji}>✏️</CustomText>
            </View>
            <CustomText style={styles.actionText}>Editar perfil</CustomText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={[styles.actionIcon, { backgroundColor: '#c00000' }]}>
              <CustomText style={styles.actionEmoji}>📊</CustomText>
            </View>
            <CustomText style={styles.actionText}>Estadísticas</CustomText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={[styles.actionIcon, { backgroundColor: '#a00000' }]}>
              <CustomText style={styles.actionEmoji}>🔗</CustomText>
            </View>
            <CustomText style={styles.actionText}>Compartir</CustomText>
          </TouchableOpacity>
        </View>

        {/* Playlists Section */}
        <View style={styles.section}>
          <CustomText style={styles.sectionTitle}>Mis Playlists</CustomText>
          
          <TouchableOpacity style={styles.playlistCard}>
            <View style={[styles.playlistCover, { backgroundColor: '#e10600' }]}>
              <CustomText style={styles.playlistIcon}>🎵</CustomText>
            </View>
            <View style={styles.playlistInfo}>
              <CustomText style={styles.playlistName}>Favoritos</CustomText>
              <CustomText style={styles.playlistDetails}>45 canciones • 3h 20min</CustomText>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.playlistCard}>
            <View style={[styles.playlistCover, { backgroundColor: '#d10000' }]}>
              <CustomText style={styles.playlistIcon}>🎸</CustomText>
            </View>
            <View style={styles.playlistInfo}>
              <CustomText style={styles.playlistName}>Rock Clásico</CustomText>
              <CustomText style={styles.playlistDetails}>32 canciones • 2h 45min</CustomText>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.playlistCard}>
            <View style={[styles.playlistCover, { backgroundColor: '#c00000' }]}>
              <CustomText style={styles.playlistIcon}>☀️</CustomText>
            </View>
            <View style={styles.playlistInfo}>
              <CustomText style={styles.playlistName}>Música para el día</CustomText>
              <CustomText style={styles.playlistDetails}>28 canciones • 2h 10min</CustomText>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.playlistCard}>
            <View style={[styles.playlistCover, { backgroundColor: '#b00000' }]}>
              <CustomText style={styles.playlistIcon}>🌙</CustomText>
            </View>
            <View style={styles.playlistInfo}>
              <CustomText style={styles.playlistName}>Relajación</CustomText>
              <CustomText style={styles.playlistDetails}>20 canciones • 1h 30min</CustomText>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.playlistCard}>
            <View style={[styles.playlistCover, { backgroundColor: '#a00000' }]}>
              <CustomText style={styles.playlistIcon}>💪</CustomText>
            </View>
            <View style={styles.playlistInfo}>
              <CustomText style={styles.playlistName}>Gym Motivation</CustomText>
              <CustomText style={styles.playlistDetails}>38 canciones • 2h 55min</CustomText>
            </View>
          </TouchableOpacity>
        </View>

        {/* Artistas Recientes */}
        <View style={styles.section}>
          <CustomText style={styles.sectionTitle}>Artistas recientes</CustomText>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.artistScroll}>
            <View style={styles.artistCard}>
              <View style={[styles.artistAvatar, { backgroundColor: '#e10600' }]}>
                <CustomText style={styles.artistEmoji}>🎤</CustomText>
              </View>
              <CustomText style={styles.artistName}>Artista 1</CustomText>
            </View>

            <View style={styles.artistCard}>
              <View style={[styles.artistAvatar, { backgroundColor: '#d10000' }]}>
                <CustomText style={styles.artistEmoji}>🎹</CustomText>
              </View>
              <CustomText style={styles.artistName}>Artista 2</CustomText>
            </View>

            <View style={styles.artistCard}>
              <View style={[styles.artistAvatar, { backgroundColor: '#c00000' }]}>
                <CustomText style={styles.artistEmoji}>🎸</CustomText>
              </View>
              <CustomText style={styles.artistName}>Artista 3</CustomText>
            </View>

            <View style={styles.artistCard}>
              <View style={[styles.artistAvatar, { backgroundColor: '#b00000' }]}>
                <CustomText style={styles.artistEmoji}>🎧</CustomText>
              </View>
              <CustomText style={styles.artistName}>Artista 4</CustomText>
            </View>
          </ScrollView>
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
  profileHeader: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 30,
  },
  avatarContainer: {
    marginBottom: 15,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#e10600',
    shadowColor: '#e10600',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  avatarText: {
    fontSize: 50,
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  userStats: {
    fontSize: 14,
    color: '#b3b3b3',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  actionButton: {
    alignItems: 'center',
  },
  actionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#e10600',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 3,
  },
  actionEmoji: {
    fontSize: 28,
  },
  actionText: {
    fontSize: 12,
    color: '#e5e5e5',
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  playlistCard: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2a2a2a',
    shadowColor: '#e10600',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 2,
  },
  playlistCover: {
    width: 60,
    height: 60,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playlistIcon: {
    fontSize: 28,
  },
  playlistInfo: {
    flex: 1,
    marginLeft: 15,
  },
  playlistName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  playlistDetails: {
    fontSize: 13,
    color: '#b3b3b3',
  },
  artistScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  artistCard: {
    alignItems: 'center',
    marginRight: 20,
  },
  artistAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 2,
    borderColor: '#2a2a2a',
  },
  artistEmoji: {
    fontSize: 32,
  },
  artistName: {
    fontSize: 12,
    color: '#e5e5e5',
    fontWeight: '600',
  },
  bottomSpacing: {
    height: 40,
  },
});