import { z } from "zod";

export const appointmentSchema = z.object({
  fullName: z.string().min(2, "Enter full name"),
  phone: z.string().min(10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  age: z.string().optional(),
  gender: z.string().optional(),
  service: z.string().min(1, "Select a service"),
  doctor: z.string().optional(),
  date: z.string().min(1, "Select preferred date"),
  time: z.string().min(1, "Select preferred time"),
  message: z.string().optional()
});

export const contactSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  phone: z.string().min(10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  requirement: z.string().min(2, "Enter your requirement"),
  message: z.string().min(5, "Enter a short message")
});

export const leadSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  phone: z.string().min(10, "Enter a valid phone number"),
  service: z.string().min(1, "Select a service"),
  date: z.string().min(1, "Select preferred date"),
  time: z.string().min(1, "Select preferred time"),
  symptoms: z.string().optional()
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type LeadInput = z.infer<typeof leadSchema>;
