import RazorpayCheckout from 'react-native-razorpay';
import { supabase } from './supabase';

export async function startAppointmentPayment(
  appointmentId: string,
  user: { name: string; email?: string; phone: string }
) {
  const { data, error } = await supabase.functions.invoke('create-razorpay-order', {
    body: { appointment_id: appointmentId },
  });

  if (error || !data?.order_id) {
    throw new Error(error?.message || 'Could not initialize payment');
  }

  return await RazorpayCheckout.open({
    description: 'Online Doctor Consultation',
    currency: data.currency,
    key: data.key_id,
    amount: data.amount,
    order_id: data.order_id,
    name: 'DocConnect',
    prefill: {
      name: user.name,
      email: user.email ?? '',
      contact: user.phone,
    },
    theme: { color: '#0F766E' },
  });
}
