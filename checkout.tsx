import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function CheckoutScreen() {
  const { doctorId, slot, fee } = useLocalSearchParams<{ doctorId: string; slot: string; fee: string }>();

  const handlePay = () => {
    Alert.alert('Razorpay Checkout', `Ready to lock slot ${slot} for doctor ${doctorId} (₹${fee}). Connect Supabase Edge Function to complete.`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Confirm Appointment</Text>
      <Text style={styles.detail}>Slot: {slot}</Text>
      <Text style={styles.detail}>Consultation Fee: ₹{fee}</Text>
      <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
        <Text style={styles.payBtnText}>Pay ₹{fee} with Razorpay</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F8FAFC' },
  title: { fontSize: 22, fontWeight: '700', color: '#0F172A', marginBottom: 16 },
  detail: { fontSize: 15, color: '#334155', marginBottom: 8 },
  payBtn: { marginTop: 24, backgroundColor: '#0F766E', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  payBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
