export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about',
  },
  {
    label: 'Departments',
    href: '/departments',
  },
  {
    label: 'Doctors',
    href: '/doctors',
  },
  {
    label: 'Services',
    href: '/services',
  },
  {
    label: 'Pages',
    href: '#',
    children: [
      { label: 'Appointment', href: '/appointment' },
      { label: 'Testimonials', href: '/testimonials' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms-conditions' },
    ],
  },
  {
    label: 'Blog',
    href: '/blog',
  },
  { label: 'Contact Us', href: '/contact' },
];

export const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com', icon: 'Facebook' },
  { label: 'Twitter', href: 'https://twitter.com', icon: 'Twitter' },
  { label: 'Instagram', href: 'https://instagram.com', icon: 'Instagram' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'LinkedIn' },
  { label: 'YouTube', href: 'https://youtube.com', icon: 'YouTube' },
];

export const CLINIC_INFO = {
  name: 'MediCare Clinic',
  tagline: 'Your Health, Our Priority',
  address: '123 Healthcare Avenue, Medical District, New York, NY 10001',
  phone: '+1 (800) 555-0199',
  phone2: '+1 (800) 555-0200',
  email: 'info@medicareclinic.com',
  email2: 'appointments@medicareclinic.com',
  hours: {
    weekdays: 'Monday - Friday: 8:00 AM – 8:00 PM',
    saturday: 'Saturday: 9:00 AM – 5:00 PM',
    sunday: 'Sunday: 10:00 AM – 2:00 PM',
    emergency: '24/7 Emergency Care Available',
  },
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215342!2d-73.9871535!3d40.7484405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9aeb1c6b5%3A0x35b1cfbc89a6097f!2sEmpire+State+Building!5e0!3m2!1sen!2sus!4v1234567890',
};
