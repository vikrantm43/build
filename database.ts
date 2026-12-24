export interface Specialty {
  id: string;
  name: string;
  icon_name: string;
  symptom_keywords: string[];
}

export interface Doctor {
  id: string;
  full_name: string;
  specialty_id: string;
  specialty_name: string;
  qualifications: string;
  reg_number: string;
  experience_years: number;
  languages: string[];
  fee_online: number;
  rating_avg: number;
  avatar_url?: string;
}

export interface Appointment {
  id: string;
  doctor_id: string;
  doctor?: Doctor;
  slot_start: string;
  slot_end: string;
  mode: 'online' | 'clinic';
  status: 'held' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
  video_room_id?: string;
}
