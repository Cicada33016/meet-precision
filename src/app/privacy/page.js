import Link from 'next/link';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { company } from '@/lib/content';
import { ArrowLeft } from '@/components/ui/Icons';
import styles from './Privacy.module.css';

export const metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy policy and data protection disclosures under the Digital Personal Data Protection Act, 2023 for Meet Precision Engineering Works (I) Pvt. Ltd.',
  alternates: {
    canonical: 'https://meetprecision.com/privacy',
  },
};

export default function PrivacyPolicyPage() {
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
            <span className={styles.eyebrow}>Legal & Compliance Disclosures</span>
            <h1 className={styles.title}>Privacy Policy</h1>
            <div className={styles.meta}>
              <span><strong>Data Fiduciary:</strong> {company.name}</span>
              <span className={styles.metaDivider} aria-hidden="true">&middot;</span>
              <span><strong>Last Updated:</strong> March 2025</span>
              <span className={styles.metaDivider} aria-hidden="true">&middot;</span>
              <span><strong>Jurisdiction:</strong> Republic of India</span>
            </div>
          </header>

          {/* Executive Summary Card */}
          <div className={styles.summaryCard} role="region" aria-label="Privacy Summary">
            <h2 className={styles.summaryTitle}>Core Privacy Principles</h2>
            <p className={styles.summaryText}>
              Meet Precision Engineering Works (I) Pvt. Ltd. operates this website strictly as an informational B2B engineering catalog. We do <strong>not</strong> collect personal data via automated website forms, do <strong>not</strong> maintain user accounts, deploy <strong>zero</strong> advertising or tracking cookies, and do <strong>not</strong> sell or monetize user information.
            </p>
          </div>

          {/* Main Policy Content */}
          <article className={styles.content}>
            <h2>1. Introduction & Statutory Scope</h2>
            <p>
              This Privacy Policy applies to the official website of <strong>{company.name}</strong> (CIN/GSTIN: <code>{company.gst}</code>), having its manufacturing facility at {company.factory.name}, {company.factory.address}, {company.factory.city} - {company.factory.pin}, {company.factory.state}, India.
            </p>
            <p>
              We are committed to processing information responsibly and in strict compliance with applicable Indian data protection legislation, notably the <strong>Digital Personal Data Protection Act, 2023 (DPDPA 2023)</strong> and the notified <strong>Digital Personal Data Protection Rules, 2025</strong>. Under this legal framework, {company.name} acts as the <strong>Data Fiduciary</strong> in respect of any personal data voluntarily provided to us.
            </p>

            <h2>2. Information Collection & Data Minimization</h2>
            <p>
              We practice strict data minimization. Our website architecture is intentionally engineered without automated lead capture forms, newsletter signups, user account databases, or browser profiling:
            </p>
            <ul>
              <li>
                <strong>No Web Forms or Registrations:</strong> The website does not require or offer user account registration, login portals, comment forms, or automated web-form submissions.
              </li>
              <li>
                <strong>Direct Voluntary Inquiries:</strong> When you voluntarily reach out to us via electronic mail (<a href={`mailto:${company.email}`}>{company.email}</a>), telephone (<a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>), or WhatsApp, you may provide your name, business email address, company affiliation, contact telephone number, and technical specifications or engineering CAD drawings.
              </li>
              <li>
                <strong>Technical Network Logs:</strong> When you visit our website, our hosting web servers temporarily record standard technical request metadata (such as IP address, browser type, and HTTP response code) strictly to deliver web content securely and maintain system defense against cybersecurity incidents or denial-of-service attempts. These technical server logs are not joined with personal identities.
              </li>
            </ul>

            <h2>3. Purpose of Processing & Legal Basis</h2>
            <p>
              Any information voluntarily transmitted to {company.name} is processed strictly for legitimate B2B business purposes:
            </p>
            <ul>
              <li>Evaluating engineering specifications and calculating component manufacturing feasibility.</li>
              <li>Issuing commercial machining quotations, cycle time estimations, and delivery schedules.</li>
              <li>Communicating regarding ongoing purchase orders, quality assurance plans (QAP), and component dispatch.</li>
              <li>Compliance with statutory accounting, Goods and Services Tax (GST) mandates, and corporate recordkeeping under the Companies Act, 2013.</li>
            </ul>
            <p>
              We do <strong>not</strong> engage in consumer profiling, behavioral tracking, automated decision-making, or commercial resale of client contact records.
            </p>

            <h2>4. Cookies & Tracking Technologies</h2>
            <p>
              <strong>We deploy zero tracking cookies on this website.</strong>
            </p>
            <ul>
              <li>We do <strong>not</strong> load Google Analytics, Google Tag Manager, Meta Pixel, Hotjar, Microsoft Clarity, LinkedIn Insight, or any cross-site telemetry scripts.</li>
              <li>We do <strong>not</strong> use tracking beacons, fingerprinters, or persistent third-party advertising cookies.</li>
              <li>Because we do not deploy non-essential tracking cookies, no intrusive consent pop-up is required or loaded.</li>
            </ul>

            <h2>5. Third-Party Communications & External Platforms</h2>
            <p>
              Our website provides direct interactive links to third-party communication channels for user convenience:
            </p>
            <ul>
              <li>
                <strong>WhatsApp:</strong> When clicking the WhatsApp link, you are directed to Meta Platforms / WhatsApp services. Any message sent via WhatsApp is subject to the end-to-end encryption standards and privacy terms of WhatsApp.
              </li>
              <li>
                <strong>Electronic Mail:</strong> Direct emails initiated via <code>mailto:</code> links are processed by your respective mail client and our corporate mail server.
              </li>
            </ul>

            <h2>6. Data Security & Retention</h2>
            <p>
              We enforce appropriate technical, organizational, and physical safeguards at our manufacturing works and digital workstations to protect proprietary customer drawings and commercial correspondence against unauthorized access, loss, or alteration.
            </p>
            <p>
              Customer engineering drawings and commercial quotations are retained only for the duration required to service quotation requests, execute active manufacturing purchase orders, or satisfy mandatory Indian statutory tax and auditing periods.
            </p>

            <h2>7. Rights of Data Principals (Under DPDPA 2023)</h2>
            <p>
              As a Data Principal under the Digital Personal Data Protection Act, 2023, you are entitled to:
            </p>
            <ul>
              <li><strong>Right to Access:</strong> Request a summary of personal data held by us and the processing activities undertaken.</li>
              <li><strong>Right to Correction & Erasure:</strong> Request the correction, completion, or updating of inaccurate data, or the deletion of data no longer necessary for the purpose it was collected (subject to statutory retention duties).</li>
              <li><strong>Right to Grievance Redressal:</strong> Access an effective mechanism to address questions or grievances regarding personal data processing.</li>
              <li><strong>Right to Nominate:</strong> Nominate an individual to exercise data rights in the event of death or incapacity.</li>
            </ul>

            <h2>8. Grievance Redressal Officer</h2>
            <p>
              In compliance with Section 6(1) and related rules of the Digital Personal Data Protection Act, 2023, {company.name} has designated an authorized Grievance Contact for all privacy inquiries and data principal requests:
            </p>

            <div className={styles.contactBox}>
              <p><strong>Grievance Officer:</strong> {company.director} (Director)</p>
              <p><strong>Entity:</strong> {company.name}</p>
              <p><strong>Email:</strong> <a href={`mailto:${company.email}`}>{company.email}</a></p>
              <p><strong>Direct Phone:</strong> <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a></p>
              <p><strong>Facility Address:</strong> {company.factory.name}, {company.factory.address}, {company.factory.city} - {company.factory.pin}, {company.factory.state}, India.</p>
            </div>

            <h2>9. Policy Updates</h2>
            <p>
              We reserve the right to update this Privacy Policy to reflect changes in our operational procedures or evolving Indian statutory requirements. Any revisions will be published on this page with an updated revision date.
            </p>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
