import Link from 'next/link';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { company } from '@/lib/content';
import { ArrowLeft } from '@/components/ui/Icons';
import styles from './Terms.module.css';

export const metadata = {
  title: 'Terms of Service',
  description:
    'Terms of service and manufacturing quotation conditions governing the Meet Precision Engineering Works (I) Pvt. Ltd. website.',
  alternates: {
    canonical: 'https://meetprecision.com/terms',
  },
};

export default function TermsOfServicePage() {
  return (
    <div className={styles.page}>
      <Header />
      <main id="main-content" className={styles.main}>
        <div className={styles.container}>
          {/* Breadcrumb / Return */}
          <div className={styles.breadcrumb}>
            <Link href="/" className={styles.backLink} aria-label="Return to homepage">
              <ArrowLeft size={16} /> Return to Home
            </Link>
          </div>

          {/* Header */}
          <header className={styles.header}>
            <span className={styles.eyebrow}>Commercial & Website Terms</span>
            <h1 className={styles.title}>Terms of Service</h1>
            <div className={styles.meta}>
              <span><strong>Entity:</strong> {company.name}</span>
              <span className={styles.metaDivider} aria-hidden="true">&middot;</span>
              <span><strong>Last Updated:</strong> March 2025</span>
              <span className={styles.metaDivider} aria-hidden="true">&middot;</span>
              <span><strong>Jurisdiction:</strong> Thane / Mumbai, India</span>
            </div>
          </header>

          {/* Summary Card */}
          <div className={styles.summaryCard} role="region" aria-label="Terms Summary">
            <h2 className={styles.summaryTitle}>B2B Informational Scope</h2>
            <p className={styles.summaryText}>
              This website serves strictly as an informational B2B presentation of our precision CNC &amp; VMC manufacturing capabilities. It is not an e-commerce platform and does not execute online consumer sales. Preliminary website estimates do not constitute binding supply contracts until formal engineering drawings and purchase orders are executed.
            </p>
          </div>

          {/* Main Terms Content */}
          <article className={styles.content}>
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing, browsing, or referencing this website, you acknowledge that you have read, understood, and agreed to be bound by these Terms of Service. If you do not agree with these terms, please discontinue use of this website.
            </p>

            <h2>2. Nature of Website &amp; Absence of E-Commerce</h2>
            <p>
              This website is operated by <strong>{company.name}</strong> (CIN/GSTIN: <code>{company.gst}</code>) as an informational corporate catalog highlighting our precision turning, milling, and component fabrication services.
            </p>
            <ul>
              <li><strong>No Online Payments:</strong> The website does not offer shopping cart checkout, credit card processing, payment gateway integration, digital wallets, or subscription services.</li>
              <li><strong>No Direct Sales:</strong> No binding commercial transaction is consummated directly through interaction with this website.</li>
            </ul>

            <h2>3. Engineering Estimates, Quotations &amp; Contracts</h2>
            <p>
              Any technical descriptions, dimensional parameters (such as nominal tolerances of &plusmn;0.003 mm to &plusmn;0.005 mm), material grades, or lead-time figures referenced on this website or discussed via preliminary email/WhatsApp communications are indicative engineering guidelines.
            </p>
            <ul>
              <li><strong>Informational Estimates:</strong> Preliminary budgetary estimates and cycle time projections do not constitute binding commercial offers or firm supply commitments.</li>
              <li><strong>Binding Manufacturing Contracts:</strong> A legally enforceable manufacturing agreement is established solely upon:
                <ol>
                  <li>Mutual review and sign-off of final engineering CAD/CAM drawings, tolerance callouts, and raw material specifications (MTCs).</li>
                  <li>Agreement on Quality Assurance Plans (QAP) and inspection sampling standards.</li>
                  <li>Formal issuance by the buyer and written acceptance/acknowledgment by {company.name} of an official Purchase Order (PO).</li>
                </ol>
              </li>
            </ul>

            <h2>4. Intellectual Property Rights</h2>
            <p>
              All proprietary assets displayed on this website—including company trademarks, logos, texts, photographs of facility equipment, synthetic component renderings, animations, and graphic designs—are the intellectual property of {company.name} or used under license, protected under the Indian Copyright Act, 1957 and applicable trademark laws.
            </p>
            <ul>
              <li><strong>Client Drawing Confidentiality:</strong> CAD models, proprietary drawings, and technical specifications submitted to us by prospective or active clients for quotation or manufacturing purposes remain the exclusive intellectual property of the respective client. We treat all client technical documentation with strict commercial non-disclosure.</li>
              <li><strong>Prohibited Reproduction:</strong> You may not copy, reproduce, scrape, mirror, or redistribute any media or editorial content from this website without our prior written authorization.</li>
            </ul>

            <h2>5. Technical Information &amp; Facility Accuracy</h2>
            <p>
              While {company.name} makes reasonable commercial efforts to ensure the accuracy of equipment listings, machine specifications (such as ACE Jobber and LMW CNC turning centers, ACE VMC milling centers, and Mitutoyo metrology instruments), manufacturing capacity and operational schedules remain subject to ongoing shop-floor improvements, machine availability, and raw material supply conditions.
            </p>

            <h2>6. Permitted Use &amp; Prohibited Conduct</h2>
            <p>
              You agree to utilize this website exclusively for lawful commercial evaluation. You shall not:
            </p>
            <ul>
              <li>Engage in automated scraping, data mining, or harvesting of corporate email addresses or phone numbers.</li>
              <li>Attempt to compromise the security, integrity, or availability of our web server infrastructure through denial-of-service attacks or malicious code transmission.</li>
              <li>Misrepresent your identity or commercial affiliation when initiating technical inquiries.</li>
            </ul>

            <h2>7. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted under applicable Indian law, {company.name}, its directors, officers, and employees shall not be liable for any indirect, incidental, or consequential damages arising from the use of, or inability to access, this informational website. All technical content is provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis for informational reference only.
            </p>

            <h2>8. Governing Law &amp; Jurisdiction</h2>
            <p>
              These Terms of Service and any non-contractual obligations arising out of or in connection with website access shall be governed by, and construed in accordance with, the laws of the Republic of India.
            </p>
            <p>
              In the event of any legal dispute or claim arising from or relating to the use of this website, the parties irrevocably agree that the courts of competent jurisdiction in <strong>Thane / Mumbai, Maharashtra, India</strong> shall possess exclusive jurisdiction.
            </p>

            <h2>9. Contact &amp; Commercial Inquiries</h2>
            <p>
              For formal commercial discussions, contract clarifications, or technical inquiries regarding these terms, please contact:
            </p>

            <div className={styles.contactBox}>
              <p><strong>Entity:</strong> {company.name}</p>
              <p><strong>Director:</strong> {company.director}</p>
              <p><strong>GSTIN:</strong> {company.gst}</p>
              <p><strong>Email:</strong> <a href={`mailto:${company.email}`}>{company.email}</a></p>
              <p><strong>Telephone:</strong> <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a></p>
              <p><strong>Registered Works:</strong> {company.factory.name}, {company.factory.address}, {company.factory.city} - {company.factory.pin}, {company.factory.state}, India.</p>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
