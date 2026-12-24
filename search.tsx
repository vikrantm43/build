import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { supabase } from '../../src/lib/supabase';
import { Doctor } from '../../src/types/database';

export default function SearchScreen() {
  const { q, specialty } = useLocalSearchParams<{ q?: string; specialty?: string }>();
  const router = useRouter();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const { data } = await supabase.rpc('search_doctors', {
        search_query: q || specialty || '',
      });
      setDoctors((data as Doctor[]) || []);
      setLoading(false);
    }
    load();
  }, [q, specialty]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0F766E" />
      </View>
    );
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={doctors}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={<Text style={styles.empty}>No doctors found. Try another search.</Text>}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push({ pathname: '/doctor/[id]', params: { id: item.id } })}
        >
          <Text style={styles.name}>{item.full_name}</Text>
          <Text style={styles.specialty}>{item.specialty_name} • {item.qualifications}</Text>
          <Text style={styles.meta}>{item.experience_years} yrs exp • ₹{item.fee_online}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  content: { padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  empty: { textAlign: 'center', color: '#64748B', marginTop: 40 },
  card: {
    backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16,
    borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 12,
  },
  name: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  specialty: { fontSize: 13, color: '#0F766E', marginTop: 4 },
  meta: { fontSize: 13, color: '#475569', marginTop: 4 },
});
