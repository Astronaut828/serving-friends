import Link from "next/link";

const lastUpdated = "May 16, 2026";

export default function TermsOfServicePage() {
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
        <h1>Terms of Service</h1>
        <p className="hero-copy">
          Basic terms for using the Serving Friends website, submitting forms,
          and participating in our charitable project in formation.
        </p>
      </header>

      <main>
        <section className="legal-section">
          <p className="section-copy">Last updated: {lastUpdated}</p>

          <h2>Use Of This Website</h2>
          <p className="section-copy">
            The Serving Friends website shares information about our mission,
            volunteer opportunities, donation interest, partnerships, and food
            assistance requests. By using the site, you agree to use it
            lawfully and respectfully.
          </p>

          <h2>Charitable Project In Formation</h2>
          <p className="section-copy">
            Serving Friends is a charitable project in formation. Details about
            formal nonprofit registration, tax status, and EIN information will
            be published when finalized. Until then, communications on this site
            should not be interpreted as tax, legal, accounting, or financial
            advice.
          </p>

          <h2>Forms And Submissions</h2>
          <p className="section-copy">
            When you submit a form, you agree that the information provided is
            accurate to the best of your knowledge and may be used to respond to
            your request, coordinate support, organize volunteers, or follow up
            about donations, partnerships, or updates.
          </p>

          <h2>Donations And Assistance</h2>
          <p className="section-copy">
            Submitting a donation, volunteer, partnership, or assistance request
            does not guarantee a specific response, placement, delivery, benefit,
            or service. Assistance depends on available resources, timing,
            location, eligibility, safety, and operational capacity.
          </p>

          <h2>Website Content</h2>
          <p className="section-copy">
            The content, images, and branding on this website are provided for
            informational and outreach purposes. Please do not copy, misuse, or
            represent Serving Friends materials as your own without permission.
          </p>

          <h2>Limitation Of Liability</h2>
          <p className="section-copy">
            The website is provided as-is. To the fullest extent permitted by
            law, Serving Friends is not responsible for indirect, incidental, or
            consequential losses related to use of this site or reliance on its
            content.
          </p>

          <h2>Contact</h2>
          <p className="section-copy">
            Questions about these terms can be sent through the contact form on
            the Serving Friends website.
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
