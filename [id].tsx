import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

const MOCK_SLOTS = ['10:00 AM', '10:30 AM', '11:00 AM', '05:00 PM', '05:30 PM', '06:00 PM'];

export default function DoctorProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const handleContinue = () => {
    if (!selectedSlot) return;
    router.push({
      pathname: '/booking/checkout',
      params: { doctorId: id, slot: selectedSlot, fee: '500' },
    });
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.name}>Dr. Ananya Sharma</Text>
          <Text style={styles.specialty}>Dermatologist • MBBS, MD</Text>
          <Text style={styles.meta}>12 yrs exp • Reg: NMC-458291</Text>
          <Text style={styles.languages}>Languages: English, Hindi, Marathi</Text>
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Online Consultation Fee</Text>
            <Text style={styles.feeValue}>₹500</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Available Slots (Today)</Text>
        <View style={styles.slotGrid}>
          {MOCK_SLOTS.map((slot) => {
            const isSelected = selectedSlot === slot;
            return (
              <TouchableOpacity
                key={slot}
                style={[styles.slotChip, isSelected && styles.slotChipSelected]}
                onPress={() => setSelectedSlot(slot)}
              >
                <Text style={[styles.slotText, isSelected && styles.slotTextSelected]}>{slot}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.bookBtn, !selectedSlot && styles.bookBtnDisabled]}
          disabled={!selectedSlot}
          onPress={handleContinue}
        >
          <Text style={styles.bookBtnText}>
            {selectedSlot ? `Book for ${selectedSlot} • ₹500` : 'Select a Time Slot'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: '#F8FAFC' },
  content: { padding: 16, paddingBottom: 100 },
  card: {
    backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16,
    borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 20,
  },
  name: { fontSize: 20, fontWeight: '700', color: '#0F172A' },
  specialty: { fontSize: 14, color: '#0F766E', fontWeight: '600', marginTop: 4 },
  meta: { fontSize: 13, color: '#64748B', marginTop: 4 },
  languages: { fontSize: 13, color: '#475569', marginTop: 6 },
  feeRow: {
    flexDirection: 'row', justifyContent: 'space-between', marginTop: 14,
    paddingTop: 12, borderTopWidth: 1, borderTopColor: '#F1F5F9',
  },
  feeLabel: { fontSize: 14, color: '#64748B' },
  feeValue: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#0F172A', marginBottom: 12 },
  slotGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  slotChip: {
    width: '31%', paddingVertical: 12, borderRadius: 10, borderWidth: 1,
    borderColor: '#CBD5E1', backgroundColor: '#FFFFFF', alignItems: 'center',
  },
  slotChipSelected: { backgroundColor: '#0F766E', borderColor: '#0F766E' },
  slotText: { fontSize: 13, fontWeight: '600', color: '#1E293B' },
  slotTextSelected: { color: '#FFFFFF' },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16,
    backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E2E8F0',
  },
  bookBtn: { backgroundColor: '#0F766E', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  bookBtnDisabled: { backgroundColor: '#94A3B8' },
  bookBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});
