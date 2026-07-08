import PageBanner from '@/components/common/PageBanner/PageBanner';
import ContactSection from '@/components/sections/Contact/Contact';

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with MediCare Clinic. Find our address, phone numbers, email, and clinic hours, or send us a message using our contact form.',
};

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" subtitle="Get In Touch" crumbs={[{ label: 'Contact' }]} />
      <ContactSection showMap />
    </>
  );
}
