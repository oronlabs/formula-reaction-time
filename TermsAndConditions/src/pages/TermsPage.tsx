import { useEffect } from 'react'

const SECTIONS = [
  { id: 'acceptance', title: '1. Acceptance of Terms' },
  { id: 'eligibility', title: '2. Eligibility & Age Requirements' },
  { id: 'account', title: '3. Account Registration' },
  { id: 'user-content', title: '4. User-Generated Content' },
  { id: 'subscriptions', title: '5. Subscription Services' },
  { id: 'advertising', title: '6. Free Tier & Advertising' },
  { id: 'data', title: '7. Data Collection & Privacy' },
  { id: 'security', title: '8. Data Security & Breach Disclaimer' },
  { id: 'ip', title: '9. Intellectual Property' },
  { id: 'warranties', title: '10. Disclaimer of Warranties' },
  { id: 'liability', title: '11. Limitation of Liability' },
  { id: 'indemnification', title: '12. Indemnification' },
  { id: 'termination', title: '13. Termination' },
  { id: 'third-party', title: '14. Third-Party Services' },
  { id: 'modifications', title: '15. Modifications' },
  { id: 'governing-law', title: '16. Governing Law' },
  { id: 'arbitration', title: '17. Binding Arbitration & Class Action Waiver' },
  { id: 'stores', title: '18. Apple & Google App Store Terms' },
  { id: 'contact', title: '19. Contact Information' },
]

export default function TermsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <div className="frt-terms-page py-5">
      <div className="container">
        {/* Header */}
        <div className="frt-terms-header text-center mb-5">
          <div className="frt-hero-badge mb-3 d-inline-flex">
            <i className="bi bi-shield-check-fill me-2" />
            Legal Document
          </div>
          <h1 className="frt-terms-title">Terms &amp; Conditions</h1>
          <p className="frt-terms-meta mt-3">
            <strong>Effective Date:</strong> March 29, 2026 &nbsp;|&nbsp;
            <strong>Last Updated:</strong> March 29, 2026
          </p>
          <p className="frt-terms-intro mt-3">
            Please read these Terms and Conditions carefully before downloading or using{' '}
            <strong>Formula Reaction Time</strong>. These Terms constitute a legally binding
            agreement between you and the developer.
          </p>
        </div>

        <div className="row g-5">
          {/* Table of Contents (sticky sidebar) */}
          <div className="col-12 col-lg-3 d-none d-lg-block">
            <div className="frt-toc sticky-top">
              <h6 className="frt-toc-title mb-3">Table of Contents</h6>
              <nav>
                <ul className="list-unstyled frt-toc-list">
                  {SECTIONS.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="frt-toc-link">
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="col-12 col-lg-9">
            <div className="frt-terms-body">

              {/* 1. Acceptance */}
              <section id="acceptance" className="frt-terms-section">
                <h2 className="frt-terms-section-title">1. Acceptance of Terms</h2>
                <p>
                  By downloading, installing, accessing, or using <strong>Formula Reaction Time</strong>{' '}
                  (the "App"), you agree to be bound by these Terms and Conditions ("Terms"). If you
                  do not agree with any part of these Terms, do not download or use the App.
                </p>
                <p>
                  These Terms constitute a legally binding agreement between you ("User," "you," or
                  "your") and the individual developer operating under the name{' '}
                  <strong>Oron Labs</strong> ("Developer," "we," "us," or "our").
                </p>
                <p>
                  Your continued use of the App after any modifications to these Terms constitutes
                  your acceptance of the updated Terms.
                </p>
              </section>

              {/* 2. Eligibility */}
              <section id="eligibility" className="frt-terms-section">
                <h2 className="frt-terms-section-title">2. Eligibility &amp; Age Requirements</h2>
                <p>
                  The App is intended for users who are at least <strong>13 years of age</strong>.
                  By using the App, you represent and warrant that:
                </p>
                <ul>
                  <li>You are at least 13 years of age; and</li>
                  <li>
                    If you are between 13 and 18 years of age, you have obtained verifiable parental
                    or legal guardian consent to use the App and to agree to these Terms on your
                    behalf.
                  </li>
                </ul>
                <p>
                  We do not knowingly collect personal information from children under the age of
                  13. If we become aware that a child under 13 has provided personal information
                  without parental consent, we will take steps to promptly delete such information.
                  If you are a parent or legal guardian and believe your child under 13 has created
                  an account or used the App, please contact us immediately at{' '}
                  <a href="mailto:oronlabs@gmail.com" className="frt-link">oronlabs@gmail.com</a>.
                </p>
                <div className="frt-callout frt-callout--info">
                  <i className="bi bi-info-circle-fill me-2" />
                  Users between 13 and 18 must obtain parental or guardian consent before creating
                  an account or making any in-app purchases.
                </div>
              </section>

              {/* 3. Account */}
              <section id="account" className="frt-terms-section">
                <h2 className="frt-terms-section-title">3. Account Registration</h2>
                <p>
                  To access certain features of the App, you may be required to create an account.
                  By creating an account, you agree to:
                </p>
                <ul>
                  <li>Provide accurate, current, and complete registration information;</li>
                  <li>Maintain and promptly update your account information to keep it accurate;</li>
                  <li>Maintain the security and confidentiality of your account credentials;</li>
                  <li>
                    Notify us immediately of any unauthorized access to or use of your account at{' '}
                    <a href="mailto:oronlabs@gmail.com" className="frt-link">oronlabs@gmail.com</a>;
                  </li>
                  <li>
                    Accept sole and full responsibility for all activities that occur under your
                    account, whether or not authorized by you.
                  </li>
                </ul>
                <p>
                  The Developer reserves the right to refuse registration, suspend, or terminate any
                  account at its sole discretion, including accounts that violate these Terms.
                </p>
              </section>

              {/* 4. User Content */}
              <section id="user-content" className="frt-terms-section">
                <h2 className="frt-terms-section-title">4. User-Generated Content</h2>

                <h5 className="frt-terms-subsection-title">4.1 Content You Submit</h5>
                <p>
                  The App allows you to create and submit certain content, including but not limited
                  to usernames, profile pictures, and other user-submitted materials
                  (collectively, "User Content"). You are solely and exclusively responsible for
                  all User Content you submit, post, transmit, or otherwise make available through
                  the App.
                </p>
                <p>By submitting User Content, you represent and warrant that:</p>
                <ul>
                  <li>You own or have sufficient rights to submit such User Content;</li>
                  <li>
                    Your User Content does not violate any applicable local, national, or
                    international law or regulation;
                  </li>
                  <li>
                    Your User Content does not infringe any intellectual property rights, privacy
                    rights, or other rights of any third party;
                  </li>
                  <li>
                    Your User Content does not contain material that is offensive, hateful,
                    defamatory, obscene, sexually explicit, racially or ethnically discriminatory,
                    threatening, harassing, or otherwise objectionable.
                  </li>
                </ul>

                <h5 className="frt-terms-subsection-title">4.2 Developer Disclaimer for User Content</h5>
                <div className="frt-callout frt-callout--warning">
                  <strong>IMPORTANT DISCLAIMER:</strong> THE DEVELOPER EXPRESSLY DISCLAIMS ALL
                  LIABILITY FOR ANY USER CONTENT SUBMITTED BY USERS, INCLUDING BUT NOT LIMITED TO
                  OFFENSIVE, INAPPROPRIATE, HATEFUL, DEFAMATORY, OBSCENE, OR ILLEGAL USERNAMES,
                  PROFILE PICTURES, OR ANY OTHER USER-GENERATED MATERIAL. THE DEVELOPER DOES NOT
                  PRE-SCREEN, MONITOR, OR ENDORSE USER CONTENT AND IS NOT RESPONSIBLE FOR ITS
                  ACCURACY, COMPLETENESS, LEGALITY, OR APPROPRIATENESS.
                </div>
                <p>
                  Users acknowledge that the Developer cannot review all User Content and that any
                  reliance on or use of User Content by other users is at their own risk.
                </p>

                <h5 className="frt-terms-subsection-title">4.3 Content Removal</h5>
                <p>
                  We reserve the right, but not the obligation, to review, refuse, remove, or
                  disable access to any User Content at any time, for any reason, and without prior
                  notice, including User Content that we determine, in our sole discretion,
                  violates these Terms or applicable law, or that is otherwise objectionable.
                </p>

                <h5 className="frt-terms-subsection-title">4.4 License Grant</h5>
                <p>
                  By submitting User Content, you grant the Developer a non-exclusive, worldwide,
                  royalty-free, sublicensable, and transferable license to use, reproduce, store,
                  display, transmit, and process such User Content solely for the purpose of
                  operating, providing, maintaining, and improving the App and its related services.
                  This license terminates when you delete your account, subject to the retention
                  of backups and legal obligations.
                </p>
              </section>

              {/* 5. Subscriptions */}
              <section id="subscriptions" className="frt-terms-section">
                <h2 className="frt-terms-section-title">5. Subscription Services</h2>

                <h5 className="frt-terms-subsection-title">5.1 Premium Subscription</h5>
                <p>
                  The App offers an optional premium subscription ("Premium") that unlocks additional
                  features, including:
                </p>
                <ul>
                  <li>An increased number of available daily races;</li>
                  <li>An ad-free experience;</li>
                  <li>Access to extended race history and performance charts.</li>
                </ul>

                <h5 className="frt-terms-subsection-title">5.2 Free Trial</h5>
                <p>
                  We may offer a free trial period for new Premium subscribers. The duration of the
                  free trial may change at the Developer's sole discretion and without notice. If you
                  do not cancel your subscription before the free trial period ends, you will be
                  automatically charged the applicable subscription fee at the start of the next
                  billing cycle. Only one free trial per user account is permitted.
                </p>

                <h5 className="frt-terms-subsection-title">5.3 Billing & Payment</h5>
                <p>
                  Subscription fees are billed through the Apple App Store, Google Play Store,
                  RevenueCat, or Stripe (as applicable to your device and region). By subscribing,
                  you authorize the Developer and its payment processors to charge your designated
                  payment method on a recurring basis at the applicable subscription rate
                  (approximately <strong>$1.99 USD per month</strong>, subject to change with
                  notice) until your subscription is cancelled.
                </p>
                <p>
                  All payments are processed in accordance with the payment processor's terms and
                  conditions. The Developer is not responsible for billing errors or disputes handled
                  by third-party payment processors.
                </p>

                <h5 className="frt-terms-subsection-title">5.4 Cancellation & Refunds</h5>
                <p>
                  You may cancel your subscription at any time through the platform through which
                  you subscribed (e.g., your Apple ID or Google account settings). Cancellation
                  takes effect at the end of the current billing period; you will not be charged
                  for subsequent billing cycles, but no refund will be provided for any unused
                  portion of the current billing period.
                </p>
                <p>
                  Refunds, if applicable, are determined at the sole discretion of Apple Inc. or
                  Google LLC in accordance with their respective refund policies. The Developer
                  has no control over and assumes no liability for refunds processed or denied by
                  Apple or Google.
                </p>

                <h5 className="frt-terms-subsection-title">5.5 Price Changes</h5>
                <p>
                  The Developer reserves the right to modify subscription pricing at any time. You
                  will be notified of any material price changes at least 30 days in advance via the
                  App or the email address associated with your account. Continued use of the Premium
                  subscription after the effective date of a price change constitutes your acceptance
                  of the new price.
                </p>

                <h5 className="frt-terms-subsection-title">5.6 Apple & Google Billing Policies</h5>
                <p>
                  For subscriptions purchased through the Apple App Store or Google Play Store, the
                  respective platform's subscription and billing terms apply and, with respect to
                  payment and billing matters, take precedence over these Terms.
                </p>
              </section>

              {/* 6. Advertising */}
              <section id="advertising" className="frt-terms-section">
                <h2 className="frt-terms-section-title">6. Free Tier &amp; Advertising</h2>
                <p>
                  Users of the free tier acknowledge and agree that the App will display
                  third-party advertisements served by <strong>Google AdMob</strong> and potentially
                  other advertising networks. Advertisements are removed for Premium subscribers.
                </p>
                <p>
                  The Developer is not responsible for the content, accuracy, or practices of any
                  third-party advertisements. Clicking on advertisements may redirect you to
                  third-party websites or services, which are subject to their own terms and privacy
                  policies. Interaction with advertisements is entirely at your own risk.
                </p>
              </section>

              {/* 7. Data */}
              <section id="data" className="frt-terms-section">
                <h2 className="frt-terms-section-title">7. Data Collection &amp; Privacy</h2>

                <h5 className="frt-terms-subsection-title">7.1 Data We Collect</h5>
                <p>By using the App, you acknowledge that we collect the following information:</p>
                <ul>
                  <li>Email address (used for authentication and communications);</li>
                  <li>Username (chosen by you);</li>
                  <li>Profile picture (uploaded by you);</li>
                  <li>Reaction time measurements and game statistics;</li>
                  <li>
                    Device information, including device type, model, operating system version,
                    and unique device identifiers.
                  </li>
                </ul>

                <h5 className="frt-terms-subsection-title">7.2 How We Use Your Data</h5>
                <p>Your data is used solely to:</p>
                <ul>
                  <li>Provide, operate, and improve the App's features and services;</li>
                  <li>Maintain your account, game progress, and performance history;</li>
                  <li>Serve contextually relevant advertisements (free tier users only);</li>
                  <li>Process and manage subscription payments;</li>
                  <li>
                    Communicate with you regarding app updates, support, or legal matters.
                  </li>
                </ul>

                <h5 className="frt-terms-subsection-title">7.3 Data Retention</h5>
                <p>
                  Your personal data is stored and retained for as long as your account remains
                  active. You may request deletion of your account and all associated personal
                  data by sending a written request to{' '}
                  <a href="mailto:oronlabs@gmail.com" className="frt-link">oronlabs@gmail.com</a>.
                  We will process deletion requests within a reasonable time frame, subject to
                  legal obligations to retain certain data.
                </p>

                <h5 className="frt-terms-subsection-title">7.4 Third-Party Service Providers</h5>
                <p>
                  We share your data with the following third-party service providers, solely to
                  the extent necessary to deliver the App's services:
                </p>
                <ul>
                  <li>
                    <strong>Google Firebase</strong> — Authentication, cloud database, and file
                    storage. Governed by Google's Privacy Policy.
                  </li>
                  <li>
                    <strong>Google AdMob</strong> — Advertising platform (free tier users).
                    Governed by Google's Privacy Policy.
                  </li>
                  <li>
                    <strong>RevenueCat</strong> — Subscription and in-app purchase management
                    (planned). Governed by RevenueCat's Privacy Policy.
                  </li>
                  <li>
                    <strong>Stripe</strong> — Payment processing (planned). Governed by Stripe's
                    Privacy Policy.
                  </li>
                </ul>
                <p>
                  We are not responsible for the data collection, storage, or processing practices
                  of any third-party service providers. We encourage you to review their respective
                  privacy policies.
                </p>

                <h5 className="frt-terms-subsection-title">7.5 No Sale of Personal Data</h5>
                <p>
                  We do not sell, rent, lease, or trade your personal information to any third
                  party for their independent marketing or commercial purposes.
                </p>

                <h5 className="frt-terms-subsection-title">7.6 International Data Transfers</h5>
                <p>
                  Your personal data may be transferred to, stored, and processed in countries
                  other than your country of residence, including the United States, where data
                  protection and privacy laws may differ from those in your jurisdiction. By using
                  the App, you consent to such transfers.
                </p>

                <h5 className="frt-terms-subsection-title">7.7 Your Rights</h5>
                <p>
                  Depending on your jurisdiction, you may have rights regarding your personal data,
                  including the right to access, correct, delete, or restrict processing of your
                  data. To exercise any of these rights, contact us at{' '}
                  <a href="mailto:oronlabs@gmail.com" className="frt-link">oronlabs@gmail.com</a>.
                </p>
              </section>

              {/* 8. Security */}
              <section id="security" className="frt-terms-section">
                <h2 className="frt-terms-section-title">8. Data Security &amp; Breach Disclaimer</h2>
                <p>
                  We implement commercially reasonable administrative, technical, and physical
                  security measures designed to protect your personal information from unauthorized
                  access, disclosure, alteration, or destruction. Data is stored using
                  Google Firebase's security infrastructure.
                </p>
                <div className="frt-callout frt-callout--warning">
                  <strong>IMPORTANT:</strong> HOWEVER, NO METHOD OF TRANSMISSION OVER THE INTERNET,
                  NO CLOUD STORAGE SYSTEM, AND NO ELECTRONIC DATA STORAGE METHOD IS 100% SECURE
                  OR ERROR-FREE. TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, THE DEVELOPER
                  EXPRESSLY DISCLAIMS ANY AND ALL LIABILITY FOR ANY DATA BREACH, UNAUTHORIZED
                  ACCESS TO YOUR DATA, THEFT, LOSS, CORRUPTION, OR MISUSE OF YOUR PERSONAL
                  INFORMATION, WHETHER CAUSED BY THIRD-PARTY CYBERATTACKS, HACKING, SYSTEM
                  FAILURES, EMPLOYEE ERROR, OR ANY OTHER CAUSE BEYOND THE DEVELOPER'S REASONABLE
                  CONTROL. YOUR USE OF THE APP AND YOUR DECISION TO SUBMIT PERSONAL INFORMATION
                  IS ENTIRELY AT YOUR OWN RISK.
                </div>
                <p>
                  You are solely responsible for maintaining the confidentiality of your account
                  credentials (password, login information) and for all activities that occur under
                  your account. You must notify us immediately at{' '}
                  <a href="mailto:oronlabs@gmail.com" className="frt-link">oronlabs@gmail.com</a>{' '}
                  if you suspect any unauthorized access to your account.
                </p>
              </section>

              {/* 9. IP */}
              <section id="ip" className="frt-terms-section">
                <h2 className="frt-terms-section-title">9. Intellectual Property</h2>
                <p>
                  All content in the App, including but not limited to text, graphics, logos,
                  icons, images, audio clips, digital downloads, software code, interface design,
                  and compilation thereof (collectively, the "Developer Content"), is the exclusive
                  property of the Developer or its licensors and is protected by applicable
                  intellectual property laws.
                </p>
                <p>
                  Subject to your compliance with these Terms, the Developer grants you a limited,
                  non-exclusive, non-transferable, revocable license to access and use the App for
                  your personal, non-commercial purposes.
                </p>
                <p>You may not, without prior written permission from the Developer:</p>
                <ul>
                  <li>Copy, reproduce, distribute, or publicly display Developer Content;</li>
                  <li>Modify, adapt, translate, or create derivative works from Developer Content;</li>
                  <li>
                    Reverse engineer, decompile, disassemble, or otherwise attempt to extract the
                    source code of the App;
                  </li>
                  <li>Use the App for any commercial purpose;</li>
                  <li>
                    Remove, alter, or obscure any proprietary notices, labels, or marks on the App.
                  </li>
                </ul>
              </section>

              {/* 10. Warranties */}
              <section id="warranties" className="frt-terms-section">
                <h2 className="frt-terms-section-title">10. Disclaimer of Warranties</h2>
                <div className="frt-callout frt-callout--warning">
                  THE APP IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS, WITHOUT ANY
                  WARRANTIES OF ANY KIND, EITHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING BUT
                  NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE,
                  TITLE, ACCURACY, AVAILABILITY, RELIABILITY, SECURITY, OR NON-INFRINGEMENT.
                </div>
                <p>The Developer does not warrant or represent that:</p>
                <ul>
                  <li>The App will be available, uninterrupted, timely, error-free, or secure at all times;</li>
                  <li>Any defects or errors in the App will be corrected;</li>
                  <li>
                    The App, its servers, or any communications sent from the Developer are free
                    of viruses, malware, or other harmful components;
                  </li>
                  <li>
                    The results obtained from using the App will be accurate, reliable, or meet
                    your expectations.
                  </li>
                </ul>
                <p>
                  Some jurisdictions do not allow the exclusion of implied warranties, so some of
                  the above exclusions may not apply to you.
                </p>
              </section>

              {/* 11. Liability */}
              <section id="liability" className="frt-terms-section">
                <h2 className="frt-terms-section-title">11. Limitation of Liability</h2>
                <div className="frt-callout frt-callout--warning">
                  TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL THE
                  DEVELOPER, ITS AFFILIATES, OFFICERS, EMPLOYEES, AGENTS, LICENSORS, OR SERVICE
                  PROVIDERS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL,
                  PUNITIVE, OR EXEMPLARY DAMAGES OF ANY KIND, INCLUDING BUT NOT LIMITED TO:
                </div>
                <ul>
                  <li>Loss of profits, revenue, data, goodwill, or other intangible losses;</li>
                  <li>Damage to your device, software, or data;</li>
                  <li>
                    Unauthorized access to or use of our servers or any personal information
                    stored therein;
                  </li>
                  <li>Interruption or cessation of transmission to or from the App;</li>
                  <li>
                    Any bugs, viruses, or other harmful code transmitted to or through the App
                    by any third party;
                  </li>
                  <li>
                    Any content or conduct of any third party, including other users of the App;
                  </li>
                  <li>
                    User Content submitted by you or any third party, regardless of its nature.
                  </li>
                </ul>
                <p>
                  IN NO EVENT SHALL THE DEVELOPER'S TOTAL CUMULATIVE LIABILITY TO YOU FOR ALL
                  CLAIMS ARISING FROM OR RELATING TO THESE TERMS OR THE APP EXCEED THE GREATER
                  OF: (A) THE TOTAL AMOUNT YOU PAID TO THE DEVELOPER IN THE TWELVE (12) MONTHS
                  IMMEDIATELY PRECEDING THE CLAIM; OR (B) UNITED STATES DOLLARS TEN ($10.00 USD).
                </p>
                <p>
                  The limitations and exclusions above apply even if the Developer has been advised
                  of the possibility of such damages and regardless of whether such damages arise
                  in contract, tort (including negligence), strict liability, or otherwise.
                </p>
              </section>

              {/* 12. Indemnification */}
              <section id="indemnification" className="frt-terms-section">
                <h2 className="frt-terms-section-title">12. Indemnification</h2>
                <p>
                  To the fullest extent permitted by applicable law, you agree to indemnify,
                  defend, and hold harmless the Developer and any of its affiliates, officers,
                  employees, agents, and licensors from and against any and all claims, demands,
                  actions, liabilities, damages, losses, judgments, settlements, penalties, fines,
                  costs, and expenses (including reasonable attorneys' fees) arising from or
                  relating to:
                </p>
                <ul>
                  <li>Your access to or use of the App;</li>
                  <li>Any User Content you submit, post, or transmit through the App;</li>
                  <li>Your violation of any provision of these Terms;</li>
                  <li>Your violation of any applicable laws, regulations, or third-party rights;</li>
                  <li>
                    Any claim that your User Content caused damage to a third party or violated
                    any third-party right.
                  </li>
                </ul>
                <p>
                  The Developer reserves the right, at your expense, to assume the exclusive
                  defense and control of any matter subject to indemnification by you. You agree
                  to cooperate with the Developer's defense of such claims.
                </p>
              </section>

              {/* 13. Termination */}
              <section id="termination" className="frt-terms-section">
                <h2 className="frt-terms-section-title">13. Termination</h2>
                <p>
                  The Developer reserves the right, in its sole discretion, to suspend or terminate
                  your account, your access to the App, or any subscription, at any time and for
                  any reason, with or without prior notice, including but not limited to:
                </p>
                <ul>
                  <li>Violation of any provision of these Terms;</li>
                  <li>Conduct that the Developer considers harmful to other users or third parties;</li>
                  <li>Legal requirements or government requests;</li>
                  <li>Cessation of the App's services.</li>
                </ul>
                <p>
                  Upon termination, your license to use the App ceases immediately, and you must
                  cease all use of the App. Termination does not entitle you to a refund of any
                  subscription fees paid, except as required by applicable law.
                </p>
                <p>
                  All provisions of these Terms that by their nature should survive termination
                  shall survive, including but not limited to: User Content provisions, intellectual
                  property provisions, disclaimers, limitation of liability, indemnification, and
                  arbitration provisions.
                </p>
              </section>

              {/* 14. Third Party */}
              <section id="third-party" className="frt-terms-section">
                <h2 className="frt-terms-section-title">14. Third-Party Services</h2>
                <p>
                  The App integrates with and may contain links to third-party services, websites,
                  or applications. These include but are not limited to: Google Firebase, Google
                  AdMob, RevenueCat, and Stripe. We are not responsible for the availability,
                  content, privacy practices, security, or terms of service of any third-party
                  services.
                </p>
                <p>
                  Your use of any third-party service is at your own risk and subject entirely to
                  the terms and conditions and privacy policies of those third parties. We strongly
                  encourage you to review the applicable terms and privacy policies before using
                  any third-party services.
                </p>
                <p>
                  The inclusion of any third-party service or link does not imply our endorsement
                  of, or any affiliation with, such third party.
                </p>
              </section>

              {/* 15. Modifications */}
              <section id="modifications" className="frt-terms-section">
                <h2 className="frt-terms-section-title">15. Modifications to the App &amp; Terms</h2>
                <p>
                  The Developer reserves the right to modify, suspend, or permanently discontinue
                  the App, or any portion thereof, at any time and without notice or liability to
                  you.
                </p>
                <p>
                  We may update these Terms at any time. Material changes will be communicated to
                  you by posting a notice within the App, updating the "Last Updated" date at the
                  top of this document, or by sending an email to the address associated with your
                  account. Your continued use of the App after the effective date of the updated
                  Terms constitutes your binding acceptance of those changes.
                </p>
                <p>
                  If you do not agree to the updated Terms, you must stop using the App and, if
                  applicable, cancel your subscription before the effective date of the changes.
                </p>
              </section>

              {/* 16. Governing Law */}
              <section id="governing-law" className="frt-terms-section">
                <h2 className="frt-terms-section-title">16. Governing Law</h2>
                <p>
                  These Terms shall be governed by, construed, and enforced in accordance with
                  the laws of the <strong>Bolivarian Republic of Venezuela</strong>, without regard
                  to its conflict of law principles or provisions.
                </p>
                <p>
                  To the extent that any dispute is not subject to binding arbitration as set forth
                  in Section 17 below, you agree to submit to the exclusive personal jurisdiction
                  of the competent courts located in Venezuela for the resolution of such disputes.
                </p>
                <p>
                  Notwithstanding the foregoing, the Developer reserves the right to seek
                  injunctive or other equitable relief in any court of competent jurisdiction
                  worldwide to prevent irreparable harm.
                </p>
              </section>

              {/* 17. Arbitration */}
              <section id="arbitration" className="frt-terms-section">
                <h2 className="frt-terms-section-title">17. Binding Arbitration &amp; Class Action Waiver</h2>

                <h5 className="frt-terms-subsection-title">17.1 Agreement to Arbitrate</h5>
                <div className="frt-callout frt-callout--warning">
                  PLEASE READ THIS SECTION CAREFULLY. IT AFFECTS YOUR LEGAL RIGHTS. EXCEPT WHERE
                  PROHIBITED BY APPLICABLE LAW, YOU AND THE DEVELOPER AGREE THAT ANY DISPUTE,
                  CLAIM, CONTROVERSY, OR CAUSE OF ACTION ARISING OUT OF OR RELATING TO THESE TERMS
                  OR THE APP (COLLECTIVELY, "DISPUTE") SHALL BE RESOLVED EXCLUSIVELY THROUGH
                  FINAL AND BINDING ARBITRATION, RATHER THAN IN COURT.
                </div>

                <h5 className="frt-terms-subsection-title">17.2 Class Action Waiver</h5>
                <div className="frt-callout frt-callout--warning">
                  YOU AND THE DEVELOPER EACH AGREE THAT ANY PROCEEDINGS TO RESOLVE A DISPUTE
                  WILL BE CONDUCTED ONLY ON AN INDIVIDUAL BASIS AND NOT IN A CLASS, COLLECTIVE,
                  CONSOLIDATED, OR REPRESENTATIVE ACTION. YOU EXPRESSLY WAIVE YOUR RIGHT TO
                  PARTICIPATE IN ANY CLASS ACTION LAWSUIT OR CLASS-WIDE ARBITRATION AGAINST THE
                  DEVELOPER. YOU ALSO WAIVE YOUR RIGHT TO A JURY TRIAL.
                </div>

                <h5 className="frt-terms-subsection-title">17.3 Exceptions</h5>
                <p>
                  Notwithstanding the above, either party may seek emergency injunctive or other
                  equitable relief from a court of competent jurisdiction to prevent immediate and
                  irreparable harm, pending final resolution through arbitration. Claims that qualify
                  for small claims court jurisdiction may be brought individually in small claims
                  court without arbitration.
                </p>

                <h5 className="frt-terms-subsection-title">17.4 Pre-Arbitration Notice</h5>
                <p>
                  Before initiating any arbitration proceeding, the party seeking to arbitrate must
                  provide the other party with written notice describing: (a) the nature and basis
                  of the Dispute; and (b) the specific relief sought. Such notice must be sent to{' '}
                  <a href="mailto:oronlabs@gmail.com" className="frt-link">oronlabs@gmail.com</a>
                  {' '}at least <strong>30 days</strong> before initiating arbitration, to allow the
                  parties an opportunity to resolve the Dispute informally.
                </p>

                <h5 className="frt-terms-subsection-title">17.5 Severability</h5>
                <p>
                  If any part of this arbitration agreement is found to be unenforceable, the
                  remaining parts will remain in full force and effect. If the class action waiver
                  is found unenforceable, the entire arbitration agreement shall be null and void,
                  and the Dispute shall be resolved in court.
                </p>
              </section>

              {/* 18. Stores */}
              <section id="stores" className="frt-terms-section">
                <h2 className="frt-terms-section-title">18. Apple &amp; Google App Store Terms</h2>
                <p>
                  These Terms are entered into between you and the Developer only — not with Apple
                  Inc. ("Apple") or Google LLC ("Google") (collectively, "Platform Providers"). The
                  Platform Providers are not parties to these Terms and have no obligations or
                  responsibilities with respect to the App or its content.
                </p>
                <p>
                  In the event of any conflict or inconsistency between these Terms and the
                  Platform Provider's terms of service (including the Apple Media Services Terms
                  and Conditions and Google Play Terms of Service), the Platform Provider's terms
                  shall take precedence solely with respect to your use of their respective
                  platforms and stores.
                </p>
                <p>
                  You acknowledge and agree that:
                </p>
                <ul>
                  <li>
                    The Platform Providers have no obligation to furnish any maintenance or support
                    services with respect to the App;
                  </li>
                  <li>
                    In the event of any product liability, consumer protection, privacy, or
                    intellectual property claims arising from the App, the Developer — not the
                    Platform Provider — is solely responsible;
                  </li>
                  <li>
                    The Platform Providers are third-party beneficiaries of these Terms and may
                    enforce these Terms against you.
                  </li>
                </ul>
              </section>

              {/* 19. Contact */}
              <section id="contact" className="frt-terms-section">
                <h2 className="frt-terms-section-title">19. Contact Information</h2>
                <p>
                  If you have any questions, concerns, or legal notices regarding these Terms,
                  your data, or the App, please contact us:
                </p>
                <div className="frt-contact-card">
                  <div className="frt-contact-row">
                    <i className="bi bi-building me-2" />
                    <strong>Developer / Publisher:</strong>&nbsp;Oron Labs
                  </div>
                  <div className="frt-contact-row">
                    <i className="bi bi-envelope-fill me-2" />
                    <strong>Email:</strong>&nbsp;
                    <a href="mailto:oronlabs@gmail.com" className="frt-link">
                      oronlabs@gmail.com
                    </a>
                  </div>
                  <div className="frt-contact-row">
                    <i className="bi bi-clock me-2" />
                    <strong>Response Time:</strong>&nbsp;We aim to respond within 5 business days.
                  </div>
                </div>
                <p className="mt-3">
                  For data deletion requests, account issues, or privacy concerns, please email us
                  with the subject line <em>"Privacy Request"</em> or <em>"Account Deletion"</em>.
                </p>
              </section>

              {/* Footer note */}
              <div className="frt-terms-footer-note mt-5">
                <i className="bi bi-shield-fill-check me-2" />
                These Terms &amp; Conditions were last updated on <strong>March 29, 2026</strong>.
                By using Formula Reaction Time, you acknowledge that you have read, understood,
                and agree to be bound by these Terms.
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
