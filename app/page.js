import Hero from '@/components/sections/Hero/Hero';
import About from '@/components/sections/About/About';
import Stats from '@/components/sections/Stats/Stats';
import ServicesSection from '@/components/sections/Services/Services';
import DepartmentsSection from '@/components/sections/Departments/Departments';
import DoctorsSection from '@/components/sections/Doctors/Doctors';
import Testimonials from '@/components/sections/Testimonials/Testimonials';
import FAQSection from '@/components/sections/FAQ/FAQ';
import BlogSection from '@/components/sections/Blog/Blog';
import CTA from '@/components/sections/CTA/CTA';

export const metadata = {
  title: 'MediCare Clinic — World-Class Healthcare',
  description:
    'MediCare Clinic offers comprehensive medical care across cardiology, neurology, orthopedics, pediatrics, dermatology, and 15+ specialties. Book your appointment today.',
  openGraph: {
    title: 'MediCare Clinic — Your Health, Our Priority',
    description: 'World-class healthcare services for you and your family.',
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <About compact />
      <Stats />
      <ServicesSection limit={6} />
      <DepartmentsSection limit={8} />
      <DoctorsSection limit={4} />
      <Testimonials limit={3} />
      <FAQSection limit={6} />
      <BlogSection limit={3} />
      <CTA />
    </>
  );
}
