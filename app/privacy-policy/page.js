import { Box, Container, Typography, Paper } from '@mui/material';
import PageBanner from '@/components/common/PageBanner/PageBanner';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Read MediCare Clinic\'s Privacy Policy to understand how we collect, use, protect, and disclose your personal health information.',
};

const SECTIONS = [
  {
    title: '1. Information We Collect',
    content: `We collect several types of information in connection with the services we provide:

Personal Identification Information: Name, date of birth, gender, address, phone number, and email address.

Medical and Health Information: Medical history, diagnoses, treatment records, prescriptions, lab results, and other health-related data necessary for your care.

Insurance and Billing Information: Insurance policy details, billing addresses, and payment information.

Website Usage Data: IP address, browser type, pages visited, and time spent on our website (collected via cookies and similar technologies).

We collect this information directly from you when you register as a patient, book an appointment, fill out forms, communicate with us, or use our patient portal.`,
  },
  {
    title: '2. How We Use Your Information',
    content: `MediCare Clinic uses your information for the following purposes:

• Providing, coordinating, and managing your medical care and treatment.
• Processing appointments, medical billing, and insurance claims.
• Communicating with you about your health, appointments, and test results.
• Sending health reminders, appointment confirmations, and important clinic updates.
• Complying with legal and regulatory requirements, including HIPAA.
• Improving our services, patient experience, and website functionality.
• Conducting internal research and quality improvement initiatives.

We do not sell, rent, or trade your personal or health information to third parties for marketing purposes.`,
  },
  {
    title: '3. HIPAA Compliance',
    content: `As a healthcare provider, MediCare Clinic is subject to the Health Insurance Portability and Accountability Act (HIPAA). We are committed to protecting the privacy and security of your Protected Health Information (PHI) in full compliance with HIPAA regulations.

Your PHI will only be used or disclosed for treatment, payment, or healthcare operations purposes, or as otherwise permitted or required by law. You have the right to access, amend, and request an accounting of disclosures of your PHI.

If you believe your privacy rights have been violated, you may file a complaint with our Privacy Officer at privacy@medicareclinic.com or with the U.S. Department of Health and Human Services Office for Civil Rights.`,
  },
  {
    title: '4. Information Sharing',
    content: `We may share your information with:

Healthcare Providers: Physicians, specialists, laboratories, pharmacies, and other providers involved in your care.

Insurance Companies: For billing, claims processing, and coverage verification.

Legal and Regulatory Authorities: When required by law, court order, or to protect patient safety.

Service Providers: Third-party vendors who assist with clinic operations (e.g., IT services, billing services) under confidentiality agreements.

We do not share your information with non-healthcare third parties without your explicit consent, except as required by law.`,
  },
  {
    title: '5. Data Security',
    content: `MediCare Clinic implements comprehensive administrative, technical, and physical safeguards to protect your information from unauthorized access, disclosure, alteration, or destruction. These measures include:

• Encrypted data transmission (TLS/SSL) for all online communications.
• Secure servers and databases with access controls and authentication.
• Regular security audits and staff privacy training.
• Physical security measures at all clinic locations.

While we implement robust security measures, no system is 100% secure. We encourage you to use strong passwords and protect your patient portal credentials.`,
  },
  {
    title: '6. Your Rights',
    content: `You have the following rights regarding your personal and health information:

Right to Access: Request a copy of your medical records and personal information.

Right to Correct: Request correction of inaccurate or incomplete information.

Right to Restrict: Request restrictions on certain uses or disclosures of your PHI.

Right to Be Forgotten: Request deletion of certain personal data (subject to legal retention requirements).

Right to Data Portability: Receive your data in a structured, commonly used format.

Right to Object: Object to certain processing of your personal information.

To exercise these rights, contact our Privacy Officer at privacy@medicareclinic.com or +1 (800) 555-0199.`,
  },
  {
    title: '7. Cookies and Website Tracking',
    content: `Our website uses cookies and similar tracking technologies to enhance your online experience, analyze website traffic, and understand how visitors interact with our site. We use:

Essential Cookies: Required for website functionality (e.g., patient portal login sessions).

Analytics Cookies: Help us understand visitor patterns and improve our website (e.g., Google Analytics).

Preference Cookies: Remember your settings and preferences.

You can control cookie settings through your browser preferences. Note that disabling certain cookies may affect website functionality. For more information, please review our Cookie Policy.`,
  },
  {
    title: '8. Changes to This Policy',
    content: `MediCare Clinic reserves the right to update this Privacy Policy periodically to reflect changes in our practices, legal requirements, or industry standards. We will notify you of significant changes by posting a notice on our website or contacting you directly. We encourage you to review this policy regularly.

This Privacy Policy was last updated on January 1, 2024.`,
  },
  {
    title: '9. Contact Us',
    content: `If you have questions, concerns, or requests regarding this Privacy Policy or your personal information, please contact us:

Privacy Officer
MediCare Clinic
123 Healthcare Avenue, Medical District
New York, NY 10001

Email: privacy@medicareclinic.com
Phone: +1 (800) 555-0199
Hours: Monday – Friday, 9:00 AM – 5:00 PM`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner title="Privacy Policy" subtitle="Legal Information" crumbs={[{ label: 'Privacy Policy' }]} />
      <Box sx={{ py: 10, background: '#f8fafc' }}>
        <Container maxWidth="md">
          <Paper elevation={0} sx={{ p: { xs: 4, md: 6 }, borderRadius: 4, border: '1px solid #e2e8f0' }}>
            <Typography variant="body2" color="text.secondary" mb={4} sx={{ fontStyle: 'italic' }}>
              Effective Date: January 1, 2024 | Last Updated: January 1, 2024
            </Typography>
            <Typography variant="body1" color="text.secondary" lineHeight={1.85} mb={5}>
              MediCare Clinic (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy and the security of your personal and medical information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our clinic, use our website, or access our patient services. Please read this policy carefully to understand your rights and our obligations.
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
