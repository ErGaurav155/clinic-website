import {
  Baby,
  Bone,
  Eye,
  HeartPulse,
  Microscope,
  Smile,
  Sparkles,
  Stethoscope
} from "lucide-react";

export const clinicConfig = {
  clinicName: "Aarogya Prime Clinic",
  ownerEmail: "owner@aarogyaprimeclinic.com",
  phoneNumber: process.env.NEXT_PUBLIC_PHONE_NUMBER || "+91 98765 43210",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210",
  address: "2nd Floor, Wellness Avenue, Baner, Pune, Maharashtra 411045",
  city: "Pune",
  logoText: "Aarogya Prime",
  theme: {
    primary: "#087c8f",
    teal: "#25b7b4",
    navy: "#102033",
    soft: "#e6f7f7"
  },
  businessHours: [
    "Mon - Sat: 9:00 AM - 8:00 PM",
    "Sunday: 10:00 AM - 2:00 PM",
    "Emergency calls: 24/7"
  ],
  socialLinks: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com"
  },
  stats: [
    { label: "Patients Treated", value: "28k+" },
    { label: "Specialists", value: "18+" },
    { label: "Years Combined Experience", value: "95+" },
    { label: "Patient Rating", value: "4.9/5" }
  ],
  doctors: [
    {
      name: "Dr. Riya Mehta",
      qualification: "MBBS, MD Medicine",
      experience: "12 Years",
      specialization: "General Physician",
      availableDays: "Mon, Wed, Fri",
      consultationFee: "₹800",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80"
    },
    {
      name: "Dr. Aarav Kulkarni",
      qualification: "MDS Orthodontics",
      experience: "10 Years",
      specialization: "Dental Care",
      availableDays: "Tue, Thu, Sat",
      consultationFee: "₹700",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=80"
    },
    {
      name: "Dr. Nisha Rao",
      qualification: "MD Dermatology",
      experience: "9 Years",
      specialization: "Skin & Aesthetics",
      availableDays: "Mon - Sat",
      consultationFee: "₹1,000",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=80"
    },
    {
      name: "Dr. Karan Shah",
      qualification: "MS Orthopedics",
      experience: "14 Years",
      specialization: "Joint & Spine Care",
      availableDays: "Mon, Tue, Fri",
      consultationFee: "₹1,200",
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=900&q=80"
    },
    {
      name: "Dr. Saumya Iyer",
      qualification: "MS Ophthalmology",
      experience: "11 Years",
      specialization: "Eye Care",
      availableDays: "Wed - Sat",
      consultationFee: "₹900",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=900&q=80"
    },
    {
      name: "Dr. Meera Joshi",
      qualification: "DGO, IVF Fellowship",
      experience: "15 Years",
      specialization: "Women’s Health",
      availableDays: "Mon - Fri",
      consultationFee: "₹1,300",
      image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=900&q=80"
    }
  ],
  services: [
    {
      title: "General Consultation",
      icon: Stethoscope,
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
      description: "Personalized diagnosis, prescriptions, and preventive care for everyday health needs.",
      benefits: ["Same-day slots", "Digital prescriptions", "Follow-up guidance"]
    },
    {
      title: "Dental Care",
      icon: Smile,
      image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=80",
      description: "Complete dental checkups, cleaning, orthodontics, whitening, and smile correction.",
      benefits: ["Painless procedures", "Modern dental chair", "Sterile protocols"]
    },
    {
      title: "Skin Treatment",
      icon: Sparkles,
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
      description: "Evidence-based care for acne, pigmentation, hair fall, allergies, and aesthetics.",
      benefits: ["Dermatologist-led", "Procedure rooms", "Treatment plans"]
    },
    {
      title: "Orthopedic Care",
      icon: Bone,
      image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=900&q=80",
      description: "Joint, spine, sports injury, posture, and mobility care from experienced specialists.",
      benefits: ["Pain assessment", "Rehab planning", "X-ray referrals"]
    },
    {
      title: "Eye Checkup",
      icon: Eye,
      image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=900&q=80",
      description: "Vision testing, dry eye evaluation, retina screening, and cataract guidance.",
      benefits: ["Advanced screening", "Optical support", "Senior care"]
    },
    {
      title: "Women’s Health",
      icon: HeartPulse,
      image: "https://images.unsplash.com/photo-1576765607924-77a5a6a1f5f3?auto=format&fit=crop&w=900&q=80",
      description: "Confidential gynecology, fertility, pregnancy, and wellness consultations.",
      benefits: ["Private care", "IVF guidance", "Hormonal health"]
    },
    {
      title: "Child Care",
      icon: Baby,
      image: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=900&q=80",
      description: "Pediatric consultations, vaccination guidance, nutrition, and growth tracking.",
      benefits: ["Friendly doctors", "Vaccination chart", "Parent guidance"]
    },
    {
      title: "Diagnostics",
      icon: Microscope,
      image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80",
      description: "Health screenings, lab sample collection, and accurate diagnostic coordination.",
      benefits: ["Fast reports", "Home collection", "Doctor review"]
    }
  ],
  testimonials: [
    { name: "Anjali Patil", text: "The appointment was quick and the doctor explained everything clearly. The clinic feels calm and premium.", service: "General Consultation" },
    { name: "Rohit Sharma", text: "Best dental experience I have had. Transparent pricing, modern setup, and very gentle treatment.", service: "Dental Care" },
    { name: "Neha Deshmukh", text: "My skin treatment plan was practical and the follow-ups were excellent. Highly recommend.", service: "Skin Treatment" },
    { name: "Suresh Jain", text: "Orthopedic consultation was thorough. I got a clear recovery plan and pain relief within days.", service: "Orthopedic Care" },
    { name: "Priya Nair", text: "Very clean facility and supportive staff. WhatsApp confirmation made booking effortless.", service: "Women’s Health" },
    { name: "Amit Bhosale", text: "Eye checkup was smooth with almost no waiting. Great experience for my parents.", service: "Eye Checkup" }
  ],
  FAQs: [
    { question: "Can I book an appointment on WhatsApp?", answer: "Yes. Every form redirects to WhatsApp with your appointment details so our team can confirm quickly." },
    { question: "Do you accept walk-ins?", answer: "Walk-ins are welcome, but appointment slots are prioritized to reduce waiting time." },
    { question: "Can I choose a preferred doctor?", answer: "Yes. You can select a doctor while booking, subject to availability." },
    { question: "Do you provide digital prescriptions?", answer: "Yes. Digital prescriptions and follow-up instructions are shared after consultation." },
    { question: "Are emergency calls available?", answer: "The clinic phone is available for emergency coordination 24/7." },
    { question: "Can this website be reused for another clinic?", answer: "Yes. Clinic data, doctors, services, contact details, and theme colors live in clinicConfig.ts." }
  ],
  healthPackages: [
    { title: "Basic Health Checkup", price: "₹1,499", features: ["CBC", "Sugar profile", "BP check", "Doctor review"] },
    { title: "Dental Checkup", price: "₹999", features: ["Oral exam", "Cleaning", "Cavity screening", "Care plan"] },
    { title: "Skin Consultation", price: "₹1,299", features: ["Dermatologist consult", "Skin analysis", "Routine plan", "Follow-up support"] },
    { title: "Family Health Package", price: "₹4,999", features: ["4 consultations", "Basic screening", "Priority slots", "WhatsApp support"] }
  ],
  facilities: [
    "Digital reception and appointment desk",
    "Sterile procedure rooms",
    "Modern dental and diagnostic equipment",
    "Comfortable waiting lounge",
    "Pharmacy and lab coordination",
    "Wheelchair-friendly access"
  ],
  trustBadges: ["NABH-ready protocols", "Certified specialists", "Transparent fees", "WhatsApp confirmation"]
};

export type ClinicConfig = typeof clinicConfig;
