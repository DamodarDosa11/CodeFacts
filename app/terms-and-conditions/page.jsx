import {
  Breadcrumbs,
  LegalHero,
  Section,
  List,
  Callout,
  TableOfContents,
  ContactCallout,
} from "@/components/legal/LegalPrimitives";

export const metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing the use of the CodeFacts website and the services provided by Code Facts IT Solutions Pvt Ltd.",
  alternates: { canonical: "/terms-and-conditions" },
  openGraph: {
    title: "Terms & Conditions | CodeFacts",
    description:
      "Terms and Conditions for use of the CodeFacts website and services.",
    url: "/terms-and-conditions",
    type: "website",
  },
  twitter: {
    title: "Terms & Conditions | CodeFacts",
    description:
      "Terms and Conditions for use of the CodeFacts website and services.",
  },
};

const LAST_UPDATED = "May 7, 2026";

const SECTIONS = [
  { id: "general-terms",       title: "General Terms" },
  { id: "license",             title: "License" },
  { id: "definitions",         title: "Definitions & Key Terms" },
  { id: "restrictions",        title: "Restrictions" },
  { id: "refund-policy",       title: "Return & Refund Policy" },
  { id: "your-suggestions",    title: "Your Suggestions" },
  { id: "your-consent",        title: "Your Consent" },
  { id: "external-links",      title: "Links to Other Websites" },
  { id: "cookies",             title: "Cookies" },
  { id: "changes",             title: "Changes To Our Terms" },
  { id: "modifications",       title: "Modifications to Our Website" },
  { id: "updates",             title: "Updates to Our Website" },
  { id: "third-party",         title: "Third-Party Services" },
  { id: "term-termination",    title: "Term & Termination" },
  { id: "copyright",           title: "Copyright Infringement Notice" },
  { id: "indemnification",     title: "Indemnification" },
  { id: "no-warranties",       title: "No Warranties" },
  { id: "liability",           title: "Limitation of Liability" },
  { id: "severability",        title: "Severability" },
  { id: "waiver",              title: "Waiver" },
  { id: "amendments",          title: "Amendments to this Agreement" },
  { id: "entire-agreement",    title: "Entire Agreement" },
  { id: "ip",                  title: "Intellectual Property" },
  { id: "arbitrate",           title: "Agreement to Arbitrate" },
  { id: "notice-dispute",      title: "Notice of Dispute" },
  { id: "binding-arbitration", title: "Binding Arbitration" },
  { id: "submissions",         title: "Submissions & Privacy" },
  { id: "promotions",          title: "Promotions" },
  { id: "typo-errors",         title: "Typographical Errors" },
  { id: "miscellaneous",       title: "Miscellaneous" },
  { id: "disclaimer",          title: "Disclaimer" },
  { id: "contact",             title: "Contact Us" },
];

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-white">
      <LegalHero
        eyebrow="Legal"
        title="Terms"
        accent="& Conditions"
        subtitle="The terms governing your use of the CodeFacts website and the services we provide."
        lastUpdated={LAST_UPDATED}
      />

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
          <Breadcrumbs
            trail={[
              { label: "Home", href: "/" },
              { label: "Legal", href: "/terms-and-conditions" },
              { label: "Terms & Conditions", href: "/terms-and-conditions" },
            ]}
          />

          <div className="lg:grid lg:grid-cols-12 lg:gap-12">
            <TableOfContents sections={SECTIONS} />

            <article className="lg:col-span-9 max-w-3xl">
              <Section id="general-terms" title="General Terms">
                <p>
                  By accessing and placing an order with Codefacts, you confirm that you are in agreement with and bound
                  by the terms of service contained in the Terms &amp; Conditions outlined below. These terms apply to the
                  entire website and any email or other type of communication between you and Codefacts.
                </p>
                <p>
                  Under no circumstances shall Codefacts team be liable for any direct, indirect, special, incidental or
                  consequential damages, including, but not limited to, loss of data or profit, arising out of the use,
                  or the inability to use, the materials on this site, even if Codefacts team or an authorized
                  representative has been advised of the possibility of such damages. If your use of materials from this
                  site results in the need for servicing, repair or correction of equipment or data, you assume any
                  costs thereof.
                </p>
                <p>
                  Codefacts will not be responsible for any outcome that may occur during the course of usage of our
                  resources. We reserve the rights to change prices and revise the resources usage policy at any moment.
                </p>
              </Section>

              <Section id="license" title="License">
                <p>
                  Codefacts grants you a revocable, non-exclusive, non-transferable, limited license to download, install
                  and use the website strictly in accordance with the terms of this Agreement.
                </p>
                <p>
                  These Terms &amp; Conditions are a contract between you and Codefacts (referred to in these Terms &amp;
                  Conditions as &ldquo;Codefacts&rdquo;, &ldquo;us&rdquo;, &ldquo;we&rdquo; or &ldquo;our&rdquo;), the
                  provider of the Codefacts website and the services accessible from the Codefacts website (which are
                  collectively referred to in these Terms &amp; Conditions as the &ldquo;Codefacts Service&rdquo;).
                </p>
                <p>
                  You are agreeing to be bound by these Terms &amp; Conditions. If you do not agree to these Terms &amp;
                  Conditions, please do not use the Codefacts Service. In these Terms &amp; Conditions, &ldquo;you&rdquo;
                  refers both to you as an individual and to the entity you represent. If you violate any of these Terms
                  &amp; Conditions, we reserve the right to cancel your account or block access to your account without
                  notice.
                </p>
              </Section>

              <Section id="definitions" title="Definitions & Key Terms">
                <p>
                  To help explain things as clearly as possible in this Terms &amp; Conditions, every time any of these
                  terms are referenced, are strictly defined as:
                </p>
                <List>
                  <li><strong className="text-indigo-950">Cookie:</strong> small amount of data generated by a website and saved by your web browser. It is used to identify your browser, provide analytics, remember information about you such as your language preference or login information.</li>
                  <li><strong className="text-indigo-950">Company:</strong> when this policy mentions &ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our,&rdquo; it refers to <em>Code Facts IT Solutions Pvt Ltd, HNO 8-1-284/OU/391, Krishna Complex, OU Colony, Shaikepet, Hyderabad-500033</em> that is responsible for your information under this Terms &amp; Conditions.</li>
                  <li><strong className="text-indigo-950">Country:</strong> where Codefacts or the owners/founders of Codefacts are based.</li>
                  <li><strong className="text-indigo-950">Device:</strong> any internet connected device such as a phone, tablet, computer or any other device that can be used to visit Codefacts and use the services.</li>
                  <li><strong className="text-indigo-950">Service:</strong> refers to the service provided by Codefacts as described in the relative terms (if available) and on this platform.</li>
                  <li><strong className="text-indigo-950">Third-party service:</strong> refers to advertisers, contest sponsors, promotional and marketing partners, and others who provide our content or whose products or services we think may interest you.</li>
                  <li><strong className="text-indigo-950">Website:</strong> Codefacts&rsquo;s site, which can be accessed via this URL: <span className="text-fuchsia-600 font-medium">codefacts-new.salesky.in</span></li>
                  <li><strong className="text-indigo-950">You:</strong> a person or entity that is registered with Codefacts to use the Services.</li>
                </List>
              </Section>

              <Section id="restrictions" title="Restrictions">
                <p>You agree not to, and you will not permit others to:</p>
                <List>
                  <li>License, sell, rent, lease, assign, distribute, transmit, host, outsource, disclose or otherwise commercially exploit the website or make the platform available to any third party.</li>
                  <li>Modify, make derivative works of, disassemble, decrypt, reverse compile or reverse engineer any part of the website.</li>
                  <li>Remove, alter or obscure any proprietary notice (including any notice of copyright or trademark) of Codefacts or its affiliates, partners, suppliers or the licensors of the website.</li>
                </List>
              </Section>

              <Section id="refund-policy" title="Return & Refund Policy">
                <p>Thanks for shopping at Codefacts. We appreciate the fact that you like to buy the stuff we build. We also want to make sure you have a rewarding experience while you&rsquo;re exploring, evaluating, and purchasing our products.</p>
                <p>As with any shopping experience, there are terms and conditions that apply to transactions at Codefacts. We&rsquo;ll be as brief as our attorneys will allow. The main thing to remember is that by placing an order or making a purchase at Codefacts, you agree to the terms along with Codefacts&rsquo;s Privacy Policy.</p>
                <p>If, for any reason, you are not completely satisfied with any good or service that we provide, don&rsquo;t hesitate to contact us and we will discuss any of the issues you are going through with our product.</p>
              </Section>

              <Section id="your-suggestions" title="Your Suggestions">
                <p>Any feedback, comments, ideas, improvements or suggestions (collectively, &ldquo;Suggestions&rdquo;) provided by you to Codefacts with respect to the website shall remain the sole and exclusive property of Codefacts.</p>
                <p>Codefacts shall be free to use, copy, modify, publish, or redistribute the Suggestions for any purpose and in any way without any credit or any compensation to you.</p>
              </Section>

              <Section id="your-consent" title="Your Consent">
                <p>We&rsquo;ve updated our Terms &amp; Conditions to provide you with complete transparency into what is being set when you visit our site and how it&rsquo;s being used. By using our website, registering an account, or making a purchase, you hereby consent to our Terms &amp; Conditions.</p>
              </Section>

              <Section id="external-links" title="Links to Other Websites">
                <p>This Terms &amp; Conditions applies only to the Services. The Services may contain links to other websites not operated or controlled by Codefacts. We are not responsible for the content, accuracy or opinions expressed in such websites, and such websites are not investigated, monitored or checked for accuracy or completeness by us. Please remember that when you use a link to go from the Services to another website, our Terms &amp; Conditions are no longer in effect. Your browsing and interaction on any other website, including those that have a link on our platform, is subject to that website&rsquo;s own rules and policies. Such third parties may use their own cookies or other methods to collect information about you.</p>
              </Section>

              <Section id="cookies" title="Cookies">
                <p>Codefacts uses &ldquo;Cookies&rdquo; to identify the areas of our website that you have visited. A Cookie is a small piece of data stored on your computer or mobile device by your web browser. We use Cookies to enhance the performance and functionality of our website but are non-essential to their use. However, without these cookies, certain functionality like videos may become unavailable or you would be required to enter your login details every time you visit the website as we would not be able to remember that you had logged in previously. Most web browsers can be set to disable the use of Cookies. However, if you disable Cookies, you may not be able to access functionality on our website correctly or at all. We never place Personally Identifiable Information in Cookies.</p>
              </Section>

              <Section id="changes" title="Changes To Our Terms & Conditions">
                <p>You acknowledge and agree that Codefacts may stop (permanently or temporarily) providing the Service (or any features within the Service) to you or to users generally at sole discretion, without prior notice to you. You may stop using the Service at any time. You do not need to specifically inform Codefacts when you stop using the Service. You acknowledge and agree that if Codefacts disables access to your account, you may be prevented from accessing the Service, your account details or any files or other materials which is contained in your account.</p>
                <p>If we decide to change our Terms &amp; Conditions, we will post those changes on this page, and/or update the Terms &amp; Conditions modification date below.</p>
              </Section>

              <Section id="modifications" title="Modifications to Our Website">
                <p>Codefacts reserves the right to modify, suspend or discontinue, temporarily or permanently, the website or any service to which it connects, with or without notice and without liability to you.</p>
              </Section>

              <Section id="updates" title="Updates to Our Website">
                <p>Codefacts may from time to time provide enhancements or improvements to the features/functionality of the website, which may include patches, bug fixes, updates, upgrades and other modifications (&ldquo;Updates&rdquo;).</p>
                <p>Updates may modify or delete certain features and/or functionalities of the website. You agree that Codefacts has no obligation to (i) provide any Updates, or (ii) continue to provide or enable any particular features and/or functionalities of the website to you.</p>
                <p>You further agree that all Updates will be (i) deemed to constitute an integral part of the website, and (ii) subject to the terms and conditions of this Agreement.</p>
              </Section>

              <Section id="third-party" title="Third-Party Services">
                <p>We may display, include or make available third-party content (including data, information, applications and other products services) or provide links to third-party websites or services (&ldquo;Third-Party Services&rdquo;).</p>
                <p>You acknowledge and agree that Codefacts shall not be responsible for any Third-Party Services, including their accuracy, completeness, timeliness, validity, copyright compliance, legality, decency, quality or any other aspect thereof. Codefacts does not assume and shall not have any liability or responsibility to you or any other person or entity for any Third-Party Services.</p>
                <p>Third-Party Services and links thereto are provided solely as a convenience to you and you access and use them entirely at your own risk and subject to such third parties&rsquo; terms and conditions.</p>
              </Section>

              <Section id="term-termination" title="Term & Termination">
                <p>This Agreement shall remain in effect until terminated by you or Codefacts.</p>
                <p>Codefacts may, in its sole discretion, at any time and for any or no reason, suspend or terminate this Agreement with or without prior notice.</p>
                <p>This Agreement will terminate immediately, without prior notice from Codefacts, in the event that you fail to comply with any provision of this Agreement. You may also terminate this Agreement by deleting the website and all copies thereof from your computer.</p>
                <p>Upon termination of this Agreement, you shall cease all use of the website and delete all copies of the website from your computer.</p>
                <p>Termination of this Agreement will not limit any of Codefacts&rsquo;s rights or remedies at law or in equity in case of breach by you (during the term of this Agreement) of any of your obligations under the present Agreement.</p>
              </Section>

              <Section id="copyright" title="Copyright Infringement Notice">
                <p>If you are a copyright owner or such owner&rsquo;s agent and believe any material on our website constitutes an infringement on your copyright, please contact us setting forth the following information:</p>
                <List>
                  <li>A physical or electronic signature of the copyright owner or a person authorized to act on his behalf.</li>
                  <li>Identification of the material that is claimed to be infringing.</li>
                  <li>Your contact information, including your address, telephone number, and an email.</li>
                  <li>A statement by you that you have a good faith belief that use of the material is not authorized by the copyright owners.</li>
                  <li>A statement that the information in the notification is accurate, and, under penalty of perjury, you are authorized to act on behalf of the owner.</li>
                </List>
              </Section>

              <Section id="indemnification" title="Indemnification">
                <p>You agree to indemnify and hold Codefacts and its parents, subsidiaries, affiliates, officers, employees, agents, partners and licensors (if any) harmless from any claim or demand, including reasonable attorneys&rsquo; fees, due to or arising out of your: (a) use of the website; (b) violation of this Agreement or any law or regulation; or (c) violation of any right of a third party.</p>
              </Section>

              <Section id="no-warranties" title="No Warranties">
                <p>The website is provided to you &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; and with all faults and defects without warranty of any kind. To the maximum extent permitted under applicable law, Codefacts, on its own behalf and on behalf of its affiliates and its and their respective licensors and service providers, expressly disclaims all warranties, whether express, implied, statutory or otherwise, with respect to the website, including all implied warranties of merchantability, fitness for a particular purpose, title and non-infringement, and warranties that may arise out of course of dealing, course of performance, usage or trade practice.</p>
                <p>Without limiting the foregoing, neither Codefacts nor any Codefacts&rsquo;s provider makes any representation or warranty of any kind, express or implied: (i) as to the operation or availability of the website, or the information, content, and materials or products included thereon; (ii) that the website will be uninterrupted or error-free; (iii) as to the accuracy, reliability, or currency of any information or content provided through the website; or (iv) that the website, its servers, the content, or e-mails sent from or on behalf of Codefacts are free of viruses, scripts, trojan horses, worms, malware, timebombs or other harmful components.</p>
                <p>Some jurisdictions do not allow the exclusion of or limitations on implied warranties or the limitations on the applicable statutory rights of a consumer, so some or all of the above exclusions and limitations may not apply to you.</p>
              </Section>

              <Section id="liability" title="Limitation of Liability">
                <p>Notwithstanding any damages that you might incur, the entire liability of Codefacts and any of its suppliers under any provision of this Agreement and your exclusive remedy for all of the foregoing shall be limited to the amount actually paid by you for the website.</p>
                <p>To the maximum extent permitted by applicable law, in no event shall Codefacts or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not limited to, damages for loss of profits, for loss of data or other information, for business interruption, for personal injury, for loss of privacy arising out of or in any way related to the use of or inability to use the website, third-party software and/or third-party hardware used with the website, or otherwise in connection with any provision of this Agreement), even if Codefacts or any supplier has been advised of the possibility of such damages and even if the remedy fails of its essential purpose.</p>
              </Section>

              <Section id="severability" title="Severability">
                <p>If any provision of this Agreement is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law and the remaining provisions will continue in full force and effect.</p>
                <Callout>
                  YOU AND CODEFACTS AGREE THAT ANY CAUSE OF ACTION ARISING OUT OF OR RELATED TO THE SERVICES MUST COMMENCE WITHIN ONE (1) YEAR AFTER THE CAUSE OF ACTION ACCRUES. OTHERWISE, SUCH CAUSE OF ACTION IS PERMANENTLY BARRED.
                </Callout>
              </Section>

              <Section id="waiver" title="Waiver">
                <p>Except as provided herein, the failure to exercise a right or to require performance of an obligation under this Agreement shall not effect a party&rsquo;s ability to exercise such right or require such performance at any time thereafter nor shall be the waiver of a breach constitute waiver of any subsequent breach.</p>
                <p>No failure to exercise, and no delay in exercising, on the part of either party, any right or any power under this Agreement shall operate as a waiver of that right or power. Nor shall any single or partial exercise of any right or power under this Agreement preclude further exercise of that or any other right granted herein.</p>
              </Section>

              <Section id="amendments" title="Amendments to this Agreement">
                <p>Codefacts reserves the right, at its sole discretion, to modify or replace this Agreement at any time. If a revision is material we will provide at least 30 days&rsquo; notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.</p>
                <p>By continuing to access or use our website after any revisions become effective, you agree to be bound by the revised terms. If you do not agree to the new terms, you are no longer authorized to use Codefacts.</p>
              </Section>

              <Section id="entire-agreement" title="Entire Agreement">
                <p>The Agreement constitutes the entire agreement between you and Codefacts regarding your use of the website and supersedes all prior and contemporaneous written or oral agreements between you and Codefacts.</p>
                <p>You may be subject to additional terms and conditions that apply when you use or purchase other Codefacts&rsquo;s services, which Codefacts will provide to you at the time of such use or purchase.</p>
              </Section>

              <Section id="ip" title="Intellectual Property">
                <p>The website and its entire contents, features and functionality (including but not limited to all information, software, text, displays, images, video and audio, and the design, selection and arrangement thereof), are owned by Codefacts, its licensors or other providers of such material and are protected by international copyright, trademark, patent, trade secret and other intellectual property or proprietary rights laws. The material may not be copied, modified, reproduced, downloaded or distributed in any way, in whole or in part, without the express prior written permission of Codefacts, unless and except as is expressly provided in these Terms &amp; Conditions. Any unauthorized use of the material is prohibited.</p>
              </Section>

              <Section id="arbitrate" title="Agreement to Arbitrate">
                <p>This section applies to any dispute EXCEPT IT DOESN&rsquo;T INCLUDE A DISPUTE RELATING TO CLAIMS FOR INJUNCTIVE OR EQUITABLE RELIEF REGARDING THE ENFORCEMENT OR VALIDITY OF YOUR OR CODEFACTS&rsquo;S INTELLECTUAL PROPERTY RIGHTS. The term &ldquo;dispute&rdquo; means any dispute, action, or other controversy between you and Codefacts concerning the Services or this agreement, whether in contract, warranty, tort, statute, regulation, ordinance, or any other legal or equitable basis. &ldquo;Dispute&rdquo; will be given the broadest possible meaning allowable under law.</p>
              </Section>

              <Section id="notice-dispute" title="Notice of Dispute">
                <p>In the event of a dispute, you or Codefacts must give the other a Notice of Dispute, which is a written statement that sets forth the name, address, and contact information of the party giving it, the facts giving rise to the dispute, and the relief requested. You must send any Notice of Dispute via email to our contact address. Codefacts will send any Notice of Dispute to you by mail to your address if we have it, or otherwise to your email address. You and Codefacts will attempt to resolve any dispute through informal negotiation within sixty (60) days from the date the Notice of Dispute is sent. After sixty (60) days, you or Codefacts may commence arbitration.</p>
              </Section>

              <Section id="binding-arbitration" title="Binding Arbitration">
                <p>If you and Codefacts don&rsquo;t resolve any dispute by informal negotiation, any other effort to resolve the dispute will be conducted exclusively by binding arbitration as described in this section. You are giving up the right to litigate (or participate in as a party or class member) all disputes in court before a judge or jury. The dispute shall be settled by binding arbitration in Hyderabad, India, conducted in English by a sole arbitrator appointed by mutual agreement of the parties (or, failing such agreement, in accordance with the Arbitration and Conciliation Act, 1996 of India, as amended). The arbitral award shall be final and binding on both parties.</p>
              </Section>

              <Section id="submissions" title="Submissions & Privacy">
                <p>In the event that you submit or post any ideas, creative suggestions, designs, photographs, information, advertisements, data or proposals, including ideas for new or improved products, services, features, technologies or promotions, you expressly agree that such submissions will automatically be treated as non-confidential and non-proprietary and will become the sole property of Codefacts without any compensation or credit to you whatsoever.</p>
              </Section>

              <Section id="promotions" title="Promotions">
                <p>Codefacts may, from time to time, include contests, promotions, sweepstakes, or other activities (&ldquo;Promotions&rdquo;) that require you to submit material or information concerning yourself. Please note that all Promotions may be governed by separate rules that may contain certain eligibility requirements, such as restrictions as to age and geographic location. You are responsible to read all Promotions rules to determine whether or not you are eligible to participate.</p>
              </Section>

              <Section id="typo-errors" title="Typographical Errors">
                <p>In the event a product and/or service is listed at an incorrect price or with incorrect information due to typographical error, we shall have the right to refuse or cancel any orders placed for the product and/or service listed at the incorrect price. We shall have the right to refuse or cancel any such order whether or not the order has been confirmed and your credit card charged. If your credit card has already been charged for the purchase and your order is canceled, we shall immediately issue a credit to your credit card account or other payment account in the amount of the charge.</p>
              </Section>

              <Section id="miscellaneous" title="Miscellaneous">
                <p>If for any reason a court of competent jurisdiction finds any provision or portion of these Terms &amp; Conditions to be unenforceable, the remainder of these Terms &amp; Conditions will continue in full force and effect. Any waiver of any provision of these Terms &amp; Conditions will be effective only if in writing and signed by an authorized representative of Codefacts. Codefacts will be entitled to injunctive or other equitable relief (without the obligations of posting any bond or surety) in the event of any breach or anticipatory breach by you. Codefacts operates and controls the Codefacts Service from its offices in India.</p>
              </Section>

              <Section id="disclaimer" title="Disclaimer">
                <p>Codefacts is not responsible for any content, code or any other imprecision.</p>
                <p>Codefacts does not provide warranties or guarantees.</p>
                <p>In no event shall Codefacts be liable for any special, direct, indirect, consequential, or incidental damages or any damages whatsoever, whether in an action of contract, negligence or other tort, arising out of or in connection with the use of the Service or the contents of the Service. The Company reserves the right to make additions, deletions, or modifications to the contents on the Service at any time without prior notice.</p>
              </Section>

              <ContactCallout
                email="codefactssolutions@gmail.com"
                phone="+91 8121007159"
                address="Code Facts IT Solutions Pvt Ltd"
                addressLines={[
                  "HNO 8-1-284/OU/391, Krishna Complex,",
                  "OU Colony, Shaikepet, Hyderabad-500033",
                ]}
              />
            </article>
          </div>
        </div>
      </section>

    </main>
  );
}