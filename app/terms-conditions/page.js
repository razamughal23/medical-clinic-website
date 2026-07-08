import { Box, Container, Typography, Paper } from '@mui/material';
import PageBanner from '@/components/common/PageBanner/PageBanner';

export const metadata = {
  title: 'Terms & Conditions',
  description: "Read MediCare Clinic's Terms and Conditions for using our website, booking appointments, and accessing our healthcare services.",
};

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    content: `By accessing and using the MediCare Clinic website, booking appointments, using our patient portal, or receiving our services, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our website or services.

These terms apply to all visitors, patients, and users who access or use our services. We reserve the right to update these terms at any time, and continued use of our services constitutes acceptance of the revised terms.`,
  },
  {
    title: '2. Medical Services Disclaimer',
    content: `The information provided on this website is for general educational and informational purposes only and does not constitute medical advice. It is not a substitute for professional medical consultation, diagnosis, or treatment.

Always seek the guidance of your physician or other qualified healthcare provider with questions you may have regarding your health condition. Never disregard professional medical advice or delay seeking it because of information you have read on this website.

In case of a medical emergency, call 911 immediately or visit the nearest emergency room.`,
  },
  {
    title: '3. Appointment and Cancellation Policy',
    content: `Appointments: By booking an appointment, you confirm that the information provided is accurate and complete. We reserve the right to reschedule appointments based on physician availability or clinical necessity.

Cancellations: We request at least 24 hours' notice for cancellation or rescheduling of appointments. Late cancellations (less than 24 hours' notice) or no-shows may result in a cancellation fee of $50, which will not be covered by insurance.

Emergency Cancellations: We understand that emergencies occur. Emergency cancellations will be handled on a case-by-case basis.

Wait Times: While we strive to see all patients at their scheduled time, urgent medical cases may cause delays. We appreciate your patience and understanding.`,
  },
  {
    title: '4. Patient Responsibilities',
    content: `As a patient of MediCare Clinic, you agree to:

• Provide accurate, complete, and up-to-date information about your health, medications, and medical history.
• Inform us of any changes to your health status, insurance, or contact information.
• Follow the treatment plan agreed upon with your healthcare provider.
• Pay all applicable fees, co-payments, and deductibles at the time of service.
• Treat all clinic staff and other patients with respect and dignity.
• Adhere to clinic policies, including visitor policies and infection control measures.

Failure to comply with these responsibilities may result in the limitation or termination of services.`,
  },
  {
    title: '5. Billing and Payment',
    content: `Payment is due at the time of service for all applicable co-payments, deductibles, and non-covered services. We accept most major insurance plans, credit cards, debit cards, and cash.

For patients with insurance, we will bill your insurance provider directly. You are responsible for any amounts not covered by your insurance, including deductibles, co-insurance, and services not covered under your plan.

We offer flexible payment plans for eligible patients. Please speak with our billing department for details.

Outstanding balances that are not paid within 90 days may be referred to a collection agency. Medical liens may be filed when applicable.`,
  },
  {
    title: '6. Intellectual Property',
    content: `All content on the MediCare Clinic website, including text, images, graphics, logos, icons, audio clips, and software, is the property of MediCare Clinic or its content suppliers and is protected by applicable copyright, trademark, and intellectual property laws.

You may not reproduce, duplicate, copy, sell, or otherwise exploit any content from our website without our express written permission. Limited, personal, non-commercial use is permitted for informational purposes only.`,
  },
  {
    title: '7. Website Use',
    content: `You agree not to use our website for any unlawful purpose or in a way that could damage, disable, or impair the site. Prohibited activities include:

• Attempting to gain unauthorized access to our systems or patient data.
• Transmitting viruses, malware, or other harmful code.
• Scraping, crawling, or data mining our website without permission.
• Posting false, misleading, or defamatory content.
• Impersonating any person or entity.

We reserve the right to terminate access to any user who violates these terms.`,
  },
  {
    title: '8. Limitation of Liability',
    content: `To the maximum extent permitted by applicable law, MediCare Clinic shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our website or services.

This includes, but is not limited to, loss of data, loss of profits, personal injury, or property damage. MediCare Clinic's total liability for any claim arising out of or related to these terms shall not exceed the amount paid by you for the specific service giving rise to the claim.`,
  },
  {
    title: '9. Governing Law',
    content: `These Terms and Conditions shall be governed by and construed in accordance with the laws of the State of New York, without regard to its conflict of law provisions. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts of New York County, New York.`,
  },
  {
    title: '10. Contact Information',
    content: `For questions about these Terms and Conditions, please contact us:

MediCare Clinic — Legal Department
123 Healthcare Avenue, Medical District
New York, NY 10001

Email: legal@medicareclinic.com
Phone: +1 (800) 555-0199
Hours: Monday – Friday, 9:00 AM – 5:00 PM`,
  },
];

export default function TermsConditionsPage() {
  return (
    <>
      <PageBanner title="Terms & Conditions" subtitle="Legal Information" crumbs={[{ label: 'Terms & Conditions' }]} />
      <Box sx={{ py: 10, background: '#f8fafc' }}>
        <Container maxWidth="md">
          <Paper elevation={0} sx={{ p: { xs: 4, md: 6 }, borderRadius: 4, border: '1px solid #e2e8f0' }}>
            <Typography variant="body2" color="text.secondary" mb={4} sx={{ fontStyle: 'italic' }}>
              Effective Date: January 1, 2024 | Last Updated: January 1, 2024
            </Typography>
            <Typography variant="body1" color="text.secondary" lineHeight={1.85} mb={5}>
              Welcome to MediCare Clinic. These Terms and Conditions govern your use of our website located at www.medicareclinic.com, our patient portal, and all services provided by MediCare Clinic. By using our services, you accept these terms in full. Please read them carefully before proceeding.
            </Typography>
            {SECTIONS.map((section) => (
              <Box key={section.title} mb={5}>
                <Typography variant="h5" fontWeight={700} color="#0d1b2e" gutterBottom sx={{ borderLeft: '4px solid #0077b6', pl: 2 }}>
                  {section.title}
                </Typography>
                <Typography variant="body1" color="text.secondary" lineHeight={1.85} sx={{ whiteSpace: 'pre-line' }}>
                  {section.content}
                </Typography>
              </Box>
            ))}
          </Paper>
        </Container>
      </Box>
    </>
  );
}
