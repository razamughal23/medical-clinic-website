import PageBanner from '@/components/common/PageBanner/PageBanner';
import GallerySection from '@/components/sections/Gallery/Gallery';
import CTA from '@/components/sections/CTA/CTA';

export const metadata = {
  title: 'Photo Gallery',
  description: 'Explore photos of MediCare Clinic — our state-of-the-art facilities, medical departments, patient care areas, and dedicated healthcare team.',
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner title="Photo Gallery" subtitle="Our Facilities" crumbs={[{ label: 'Gallery' }]} />
      <GallerySection />
      <CTA />
    </>
  );
}
