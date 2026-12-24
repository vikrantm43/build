import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const SPECIALTIES = [
  { id: '1', name: 'General Physician', icon: 'medkit-outline' as const },
  { id: '2', name: 'Dermatologist', icon: 'sparkles-outline' as const },
  { id: '3', name: 'Pediatrician', icon: 'happy-outline' as const },
  { id: '4', name: 'Gynecologist', icon: 'heart-outline' as const },
  { id: '5', name: 'Cardiologist', icon: 'pulse-outline' as const },
  { id: '6', name: 'Dentist', icon: 'medical-outline' as const },
];

export default function HomeScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    if (!query.trim()) return;
    router.push({ pathname: '/(tabs)/search', params: { q: query.trim() } });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.greeting}>Find a Doctor</Text>
      <Text style={styles.subtitle}>Consult verified specialists online via video or audio</Text>

      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={20} color="#64748B" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search symptoms, specialty, or doctor..."
          placeholderTextColor="#94A3B8"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Browse by Specialty</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/search')}>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={SPECIALTIES}
        numColumns={3}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={styles.gridRow}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.specialtyCard}
            onPress={() => router.push({ pathname: '/(tabs)/search', params: { specialty: item.name } })}
          >
            <View style={styles.iconCircle}>
              <Ionicons name={item.icon} size={24} color="#0F766E" />
            </View>
            <Text style={styles.specialtyName} numberOfLines={2}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  content: { padding: 16 },
  greeting: { fontSize: 24, fontWeight: '700', color: '#0F172A' },
  subtitle: { fontSize: 14, color: '#64748B', marginTop: 4, marginBottom: 16 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF',
    borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12,
    borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 24,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15, color: '#0F172A' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#0F172A' },
  seeAll: { fontSize: 14, color: '#0F766E', fontWeight: '500' },
  gridRow: { justifyContent: 'space-between', marginBottom: 12 },
  specialtyCard: {
    width: '31%', backgroundColor: '#FFFFFF', borderRadius: 12,
    paddingVertical: 16, paddingHorizontal: 8, alignItems: 'center',
    borderWidth: 1, borderColor: '#E2E8F0',
  },
  iconCircle: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: '#CCFBF1',
    alignItems: 'center', justifyContent: 'center', marginBottom: 8,
  },
  specialtyName: { fontSize: 12, fontWeight: '500', color: '#1E293B', textAlign: 'center' },
});
