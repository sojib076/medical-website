import {
  Activity,
  Baby,
  Bone,
  Brain,
  Eye,
  HeartPulse,
  Microscope,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

export const site = {
  name: "Everwell",
  phone: "+1 (555) 010-2024",
  emergency: "+1 (555) 010-9111",
  email: "hello@everwell.health",
  address: "120 Wellness Avenue, Suite 300",
  hours: "Mon – Sat, 8:00am – 9:00pm",
};

export const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

export type Service = { icon: LucideIcon; title: string; text: string };

export const services: Service[] = [
  { icon: Stethoscope, title: "General Check-ups", text: "Preventive exams and screenings that catch problems early and keep you on track." },
  { icon: HeartPulse, title: "Cardiology", text: "Heart health assessments, ECGs and long-term care plans from experienced cardiologists." },
  { icon: Baby, title: "Pediatrics", text: "Gentle, family-friendly care for newborns, children and teens at every stage." },
  { icon: Brain, title: "Neurology", text: "Diagnosis and treatment for headaches, sleep, memory and nervous-system conditions." },
  { icon: Bone, title: "Orthopedics", text: "Joint, bone and sports-injury care with a focus on getting you moving again." },
  { icon: Microscope, title: "Lab & Diagnostics", text: "On-site lab tests and imaging with fast, clearly explained results." },
  { icon: Eye, title: "Eye Care", text: "Vision tests, eye-disease screening and treatment for the whole family." },
  { icon: Activity, title: "Physiotherapy", text: "Personalised rehab programmes to rebuild strength, mobility and confidence." },
];

export const stats = [
  { value: "25+", label: "Years of care" },
  { value: "120+", label: "Specialist doctors" },
  { value: "50k", label: "Patients each year" },
  { value: "4.9/5", label: "Patient rating" },
];

export const doctors = [
  { name: "Dr. Amelia Hart", role: "Cardiologist", initials: "AH", tone: "from-brand-400 to-brand-700" },
  { name: "Dr. Rahul Mehta", role: "Neurologist", initials: "RM", tone: "from-sky-400 to-indigo-600" },
  { name: "Dr. Sofia Alvarez", role: "Pediatrician", initials: "SA", tone: "from-amber-300 to-coral" },
  { name: "Dr. James Okafor", role: "Orthopedic Surgeon", initials: "JO", tone: "from-violet-400 to-fuchsia-600" },
];

export const testimonials = [
  {
    quote: "From booking to follow-up, everything was effortless. The doctors took time to actually listen.",
    name: "Priya S.",
    detail: "Cardiology patient",
  },
  {
    quote: "Our kids love coming here — which says a lot. Friendly staff and no long waits.",
    name: "Daniel K.",
    detail: "Parent of two",
  },
  {
    quote: "Clear explanations, fast lab results and a treatment plan that worked. Highly recommend.",
    name: "Maria L.",
    detail: "Physiotherapy patient",
  },
];

export const faqs = [
  {
    q: "Do I need a referral to book an appointment?",
    a: "No. You can book most appointments directly. Some insurance plans need a referral for specialists — our front desk can check this for you.",
  },
  {
    q: "Which insurance plans do you accept?",
    a: "We work with most major insurers. Bring your card to your first visit, or contact us beforehand and we'll confirm your coverage.",
  },
  {
    q: "Can I get same-day appointments?",
    a: "Yes. We keep slots free every day for urgent visits. Call us in the morning for the best availability.",
  },
  {
    q: "How do I get my test results?",
    a: "Most results are ready within 24–48 hours. Your doctor will contact you and walk you through what they mean.",
  },
];

export const steps = [
  { title: "Book online or call", text: "Pick a time that suits you — same-day slots are available." },
  { title: "Meet your doctor", text: "Get an unhurried consultation and a clear diagnosis." },
  { title: "Follow your care plan", text: "We stay with you through treatment, results and follow-ups." },
];
