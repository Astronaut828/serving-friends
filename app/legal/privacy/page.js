import Link from "next/link";

const lastUpdated = "May 16, 2026";

export default function PrivacyPolicyPage() {
  return (
    <div className="site-shell">
      <header className="hero info-hero">
        <nav className="top-nav" aria-label="Primary navigation">
          <ul>
            <li>
              <Link href="/">Landing</Link>
            </li>
            <li>
              <Link href="/info">Info</Link>
            </li>
          </ul>
        </nav>
        <p className="eyebrow">Legal</p>
        <h1>Privacy Policy</h1>
        <p className="hero-copy">
          How Serving Friends collects, uses, and protects information shared
          through our website and volunteer, donor, assistance, partner, and
          newsletter forms.
        </p>
      </header>

      <main>
        <section className="legal-section">
          <p className="section-copy">Last updated: {lastUpdated}</p>

          <h2>Information We Collect</h2>
          <p className="section-copy">
            Serving Friends collects information that visitors choose to share
            through our embedded forms, including contact details, volunteer
            interest, donation or partnership interest, newsletter preferences,
            and food-assistance request details. Assistance requests may include
            household or delivery information needed to coordinate support.
          </p>

          <h2>How We Use Information</h2>
          <p className="section-copy">
            We use submitted information to respond to messages, coordinate
            food assistance, organize volunteers, communicate with donors and
            partners, send requested updates, improve our services, and keep
            basic records for operational, safety, and accountability purposes.
          </p>

          <h2>Third-Party Services</h2>
          <p className="section-copy">
            Our forms are provided through Tally, which processes form
            submissions on our behalf. We also use Vercel Web Analytics to
            understand site traffic in an aggregated, privacy-focused way. These
            providers may process technical information according to their own
            privacy and security practices.
          </p>

          <h2>Sharing</h2>
          <p className="section-copy">
            We do not sell personal information. We share information only when
            needed to operate Serving Friends, coordinate requested assistance,
            work with service providers, comply with law, protect safety, or
            support responsible nonprofit administration.
          </p>

          <h2>Retention And Security</h2>
          <p className="section-copy">
            We keep information only as long as reasonably needed for the
            purposes described above, unless a longer period is required for
            legal, accounting, safety, or operational reasons. We use reasonable
            administrative and technical safeguards, but no internet-based
            service can be guaranteed completely secure.
          </p>

          <h2>Your Choices</h2>
          <p className="section-copy">
            You may ask to update, correct, or delete information you submitted,
            or unsubscribe from updates. Some records may need to be retained
            when required for safety, legal, donation, or operational reasons.
          </p>

          <h2>Children</h2>
          <p className="section-copy">
            This website is not intended to collect information directly from
            children under 13. If a child or family needs assistance, a parent,
            guardian, or authorized adult should contact us.
          </p>

          <h2>Contact</h2>
          <p className="section-copy">
            Questions about this policy or privacy requests can be sent through
            the contact form on the Serving Friends website.
          </p>
        </section>
      </main>

      <footer className="footer">
        <nav aria-label="Legal links">
          <ul>
            <li>
              <Link href="/legal/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/legal/terms">Terms of Service</Link>
            </li>
          </ul>
        </nav>
      </footer>
    </div>
  );
}
