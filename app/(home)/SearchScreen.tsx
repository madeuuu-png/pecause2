import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import CustomText from '../../components/CustomText';
import { LinearGradient } from 'expo-linear-gradient';

export default function SearchScreen() {
  return (
    <LinearGradient
      colors={['#1a1a1a', '#0f0f0f', '#000000']}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <CustomText style={styles.headerTitle}>Buscar</CustomText>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <CustomText style={styles.searchIcon}>🔍</CustomText>
            <TextInput
              placeholder="Artistas, canciones o álbumes"
              placeholderTextColor="#6a6a6a"
              style={styles.searchInput}
            />
          </View>
        </View>

        {/* Browse All Section */}
        <View style={styles.section}>
          <CustomText style={styles.sectionTitle}>Explorar todo</CustomText>
        </View>

        {/* Category Grid */}
        <View style={styles.categoryGrid}>
          <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#1a1a1a' }]}>
            <CustomText style={styles.categoryText}>Pop</CustomText>
            <CustomText style={styles.categoryEmoji}>🎤</CustomText>
            <View style={[styles.categoryAccent, { backgroundColor: '#e10600' }]} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#1a1a1a' }]}>
            <CustomText style={styles.categoryText}>Rock</CustomText>
            <CustomText style={styles.categoryEmoji}>🎸</CustomText>
            <View style={[styles.categoryAccent, { backgroundColor: '#d10000' }]} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#1a1a1a' }]}>
            <CustomText style={styles.categoryText}>Hip-Hop</CustomText>
            <CustomText style={styles.categoryEmoji}>🎧</CustomText>
            <View style={[styles.categoryAccent, { backgroundColor: '#c00000' }]} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#1a1a1a' }]}>
            <CustomText style={styles.categoryText}>Electrónica</CustomText>
            <CustomText style={styles.categoryEmoji}>🎹</CustomText>
            <View style={[styles.categoryAccent, { backgroundColor: '#b00000' }]} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#1a1a1a' }]}>
            <CustomText style={styles.categoryText}>Jazz</CustomText>
            <CustomText style={styles.categoryEmoji}>🎺</CustomText>
            <View style={[styles.categoryAccent, { backgroundColor: '#a00000' }]} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#1a1a1a' }]}>
            <CustomText style={styles.categoryText}>Clásica</CustomText>
            <CustomText style={styles.categoryEmoji}>🎻</CustomText>
            <View style={[styles.categoryAccent, { backgroundColor: '#900000' }]} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#1a1a1a' }]}>
            <CustomText style={styles.categoryText}>Reggaeton</CustomText>
            <CustomText style={styles.categoryEmoji}>🔥</CustomText>
            <View style={[styles.categoryAccent, { backgroundColor: '#e10600' }]} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#1a1a1a' }]}>
            <CustomText style={styles.categoryText}>Indie</CustomText>
            <CustomText style={styles.categoryEmoji}>🌟</CustomText>
            <View style={[styles.categoryAccent, { backgroundColor: '#d10000' }]} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#1a1a1a' }]}>
            <CustomText style={styles.categoryText}>R&B</CustomText>
            <CustomText style={styles.categoryEmoji}>💜</CustomText>
            <View style={[styles.categoryAccent, { backgroundColor: '#c00000' }]} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#1a1a1a' }]}>
            <CustomText style={styles.categoryText}>Latina</CustomText>
            <CustomText style={styles.categoryEmoji}>🌴</CustomText>
            <View style={[styles.categoryAccent, { backgroundColor: '#b00000' }]} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#1a1a1a' }]}>
            <CustomText style={styles.categoryText}>Country</CustomText>
            <CustomText style={styles.categoryEmoji}>🤠</CustomText>
            <View style={[styles.categoryAccent, { backgroundColor: '#a00000' }]} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.categoryCard, { backgroundColor: '#1a1a1a' }]}>
            <CustomText style={styles.categoryText}>Folk</CustomText>
            <CustomText style={styles.categoryEmoji}>🍂</CustomText>
            <View style={[styles.categoryAccent, { backgroundColor: '#900000' }]} />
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
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  searchIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#ffffff',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  },
  categoryCard: {
    width: '47%',
    height: 100,
    borderRadius: 12,
    margin: '1.5%',
    padding: 15,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#2a2a2a',
    overflow: 'hidden',
    position: 'relative',
  },
  categoryText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    zIndex: 2,
  },
  categoryEmoji: {
    fontSize: 32,
    alignSelf: 'flex-end',
    zIndex: 2,
  },
  categoryAccent: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 60,
    height: 60,
    borderTopLeftRadius: 60,
    opacity: 0.3,
  },
  bottomSpacing: {
    height: 40,
  },
});