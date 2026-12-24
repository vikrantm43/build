import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AppointmentsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Bookings</Text>
      <Text style={styles.subtitle}>Upcoming and past video consultations will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16, backgroundColor: '#F8FAFC' },
  title: { fontSize: 18, fontWeight: '600', color: '#0F172A' },
  subtitle: { fontSize: 14, color: '#64748B', marginTop: 6, textAlign: 'center' },
});
