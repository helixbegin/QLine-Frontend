import { Booking, Service, Customer } from '@/types';

export const initialBookings: Booking[] = [
  { id: 101, trackingCode: "ABC123", patientName: "Rahul", phone: "9876543210", doctor: "Dr. Roy", bookedToken: 1, actualToken: null, attendance: "absent", status: "waiting", approxWait: 0, time: "10:00 AM" },
  { id: 102, trackingCode: "XYZ987", patientName: "Arpan", phone: "9876543211", doctor: "Dr. Roy", bookedToken: 2, actualToken: 1, attendance: "present", status: "inside", approxWait: 0, time: "10:15 AM" },
  { id: 103, trackingCode: "QWE456", patientName: "Riya", phone: "9876543212", doctor: "Dr. Roy", bookedToken: 3, actualToken: 2, attendance: "present", status: "waiting", approxWait: 15, time: "10:30 AM" },
  { id: 104, trackingCode: "RTY789", patientName: "Amit", phone: "9876543213", doctor: "Dr. Sen", bookedToken: 4, actualToken: null, attendance: "pending", status: "waiting", approxWait: 30, time: "10:45 AM" },
  { id: 105, trackingCode: "UIO123", patientName: "Priya", phone: "9876543214", doctor: "Dr. Roy", bookedToken: 5, actualToken: 3, attendance: "present", status: "waiting", approxWait: 45, time: "11:00 AM" },
  { id: 106, trackingCode: "PAS456", patientName: "Vikram", phone: "9876543215", doctor: "Dr. Sen", bookedToken: 6, actualToken: null, attendance: "absent", status: "delayed", approxWait: 0, time: "11:15 AM" },
];

export const initialServices: Service[] = [
  { id: 1, name: "Dr. Roy", specialization: "Cardiology", availableDays: ["Mon", "Wed", "Fri"], startTime: "10:00", endTime: "14:00", slotDuration: 15, maxBooking: 16, active: true },
  { id: 2, name: "Dr. Sen", specialization: "Dermatology", availableDays: ["Tue", "Thu", "Sat"], startTime: "11:00", endTime: "15:00", slotDuration: 20, maxBooking: 12, active: true },
  { id: 3, name: "General Checkup", specialization: "General", availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri"], startTime: "09:00", endTime: "17:00", slotDuration: 10, maxBooking: 40, active: true },
];