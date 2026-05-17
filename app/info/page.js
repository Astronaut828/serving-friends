 "use client";

import Image from "next/image";
import Link from "next/link";
import PhotoSlideshow from "./PhotoSlideshow";
import { useEffect, useMemo, useState } from "react";

export default function InfoPage() {
  const [activeFormKey, setActiveFormKey] = useState(null);
  const links = {
    donate: "#",
    volunteer: "#",
    getHelp: "#",
    partner: "#",
    newsletter: "/",
    contact: "/#contact",
  };
  const formModals = useMemo(
    () => ({
      partner: {
        title: "Partner With Serving Friends",
        description:
          "Share a few details and our team will follow up with next steps.",
        url: "https://tally.so/embed/ODzON7?alignLeft=1&hideTitle=1&transparentBackground=1",
      },
      donate: {
        title: "Donate to Serving Friends",
        description: "",
        url: "https://tally.so/embed/ODAQxa?alignLeft=1&hideTitle=1&transparentBackground=1",
      },
      getHelp: {
        title: "Request Food Assistance",
        description: "",
        url: "https://tally.so/embed/KYMAX8?alignLeft=1&hideTitle=1&transparentBackground=1",
      },
      volunteer: {
        title: "Volunteer With Serving Friends",
        description: "",
        url: "https://tally.so/embed/rjlA5R?alignLeft=1&hideTitle=1&transparentBackground=1",
      },
      newsletter: {
        title: "Newsletter Signup",
        description: "",
        url: "https://tally.so/embed/XxepgL?alignLeft=1&hideTitle=1&transparentBackground=1",
        iframeHeight: 220,
        compact: true,
      },
    }),
    [],
  );
  const activeForm = activeFormKey ? formModals[activeFormKey] : null;
  const openFormModal = (formKey) => {
    setActiveFormKey(formKey);
  };
  const closeFormModal = () => {
    setActiveFormKey(null);
  };

  useEffect(() => {
    if (!activeForm) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeFormModal();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [activeForm]);

  const photos = [
    {
      src: "/drop-2025-1.png",
      alt: "Cart with Thanksgiving turkeys for community distribution",
    },
    {
      src: "/drop-2025-2.png",
      alt: "Prepared holiday baskets with food and turkeys",
    },
    {
      src: "/drop-2025-3.png",
      alt: "Baskets lined up outside for delivery drop-off",
    },
    {
      src: "/drop-2025-4.png",
      alt: "Indoor staging area with basket supplies and trays",
    },
  ];

  return (
    <div className="sf-wrap">
      <div className="sf-topbar">
        <div className="sf-container">
          <div>
            2026 Basket Drive: help us deliver <strong>150</strong>{" "}
            Thanksgiving baskets this November
          </div>
          <a
            className="sf-btn sf-btn-ghost sf-topbar-btn"
            href={links.donate}
            onClick={(event) => {
              event.preventDefault();
              openFormModal("donate");
            }}
          >
            Donate
          </a>
        </div>
      </div>

      <div className="sf-nav">
        <div className="sf-container">
          <div className="sf-logo">
            <Image
              src="/serving-friends-logo.png"
              alt="Serving Friends logo"
              width={100}
              height={100}
              className="sf-logo-image"
            />
            <span>Serving Friends</span>
          </div>
          <div className="sf-nav-actions">
            <Link className="sf-btn sf-btn-ghost" href="/">
              Home
            </Link>
            <a
              className="sf-btn sf-btn-ghost"
              href={links.getHelp}
              onClick={(event) => {
                event.preventDefault();
                openFormModal("getHelp");
              }}
            >
              Get Help
            </a>
            <a
              className="sf-btn sf-btn-secondary"
              href={links.volunteer}
              onClick={(event) => {
                event.preventDefault();
                openFormModal("volunteer");
              }}
            >
              Volunteer
            </a>
          </div>
        </div>
      </div>

      <main>
        <section className="sf-hero">
          <div className="sf-container">
            <p className="sf-kicker">Our first year</p>
            <h1 className="sf-h1 sf-info-h1 sf-info-title-shift">
              2025: 15 families, two states, zero infrastructure
            </h1>
            <div className="sf-now-grid">
              <div className="sf-card sf-now-facts">
                <p className="sf-card-title">
                  How 15 baskets became a mission
                </p>
                <p className="sf-p sf-p-fluid">
                  In November 2025, with no nonprofit status, no funding, and no
                  infrastructure, our founders hand-assembled complete
                  Thanksgiving baskets and delivered them directly to families in
                  need. 10 in Denver, Colorado and 5 in Palmer, Alaska. Running
                  across two states was intentional: a pressure test for
                  logistics, coordination, and execution before scaling.
                </p>
                <p className="sf-p sf-p-fluid sf-mt-14">
                  It started with a story about a stranger who delivered a
                  Thanksgiving meal to a family in need, and how that one act
                  changed the trajectory of an entire life. That night, one
                  commitment:
                  &ldquo;This year we feed 50 people.&rdquo; Over 30 churches
                  and food banks contacted. Four replied. One promised 20
                  addresses and delivered two. The gap between good intentions
                  and follow-through was the first hard lesson, and the one that
                  sharpened everything after.
                </p>
                <p className="sf-p sf-p-fluid sf-mt-14">
                  The day before Thanksgiving, still short on addresses, they
                  drove to subsidized housing complexes in person and connected
                  with a longtime community volunteer who provided verified
                  families in genuine need. On delivery day, at one government
                  housing complex, a woman opened her door and whispered,
                  &ldquo;Are you serious?&rdquo; As the door closed behind them,
                  they heard: &ldquo;OH MY GOD, YAY!&rdquo;
                </p>
                <p className="sf-p sf-p-fluid sf-mt-14">
                  <strong>
                    Fifteen families fed from zero. Two states. One clear signal:
                    this works, and it needs to scale. In 2026, we&rsquo;re
                    targeting 150 baskets in Austin and surrounding areas with the systems,
                    partnerships and heart to do it right.
                  </strong>
                </p>
              </div>
              <PhotoSlideshow photos={photos} />
            </div>
          </div>
        </section>

        <section className="sf-section sf-section-alt">
          <div className="sf-container">
            <h2 className="sf-h2" style={{ textAlign: "center" }}>
              Our big vision
            </h2>
            <p className="sf-p" style={{ textAlign: "center", margin: "0 auto 16px" }}>
              From seasonal baskets to year-round community food access.
            </p>
            <figure className="sf-qsr-vision-media">
              <Image
                src="/qsr-vision.png"
                alt="Illustration of a vacant fast-food restaurant converting into a Serving Friends community food bank"
                width={1024}
                height={470}
                className="sf-qsr-vision-image"
              />
            </figure>
            <h2 className="sf-h2" style={{ textAlign: "center" }}>The vision: fast food to food bank</h2>
            <p className="sf-p" style={{ textAlign: "center", margin: "0 auto" }}>
              Every year, hundreds of quick-service restaurants (former
              McDonald&rsquo;s, Burger King, and Arby&rsquo;s locations) close
              and sit vacant. Their specialized footprints are difficult to
              re-lease for most other uses. But these buildings already have
              everything a food bank needs: walk-in freezers, drive-thru lanes,
              commercial kitchens, receiving docks, and high-traffic locations
              built to serve hundreds of people daily. Serving Friends is
              building a model to convert these stranded assets into fully
              operational community food distribution sites capable of serving
              400+ families per week from day one.
            </p>
            <div className="sf-grid-3">
              <div className="sf-card">
                <p className="sf-kicker">Step 1</p>
                <p className="sf-card-title">Secure a vacant location</p>
                <p className="sf-p sf-p-fluid">
                  Vacant fast-food buildings sit empty because their branded
                  layouts don&rsquo;t fit most tenants. That creates an opening:
                  favorable lease terms to repurpose stranded commercial space
                  for immediate community impact.
                </p>
              </div>
              <div className="sf-card">
                <p className="sf-kicker">Step 2</p>
                <p className="sf-card-title">
                  Activate built-in infrastructure
                </p>
                <p className="sf-p sf-p-fluid">
                  Walk-in freezers, drive-thru lanes, receiving areas, and
                  durable commercial surfaces, all already built. Minimal
                  conversion to launch cold-chain-compliant pantry distribution
                  with frozen, refrigerated, and dry goods.
                </p>
              </div>
              <div className="sf-card">
                <p className="sf-kicker">Step 3</p>
                <p className="sf-card-title">Scale through partnerships</p>
                <p className="sf-p sf-p-fluid">
                  Supply anchored through regional food banks and grocery rescue
                  programs. Lean staffing plus trained volunteers. Target: 70+
                  households per day, 6 days a week, with room to double as
                  operations mature.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="sf-footer">
        <div className="sf-container">
          <div className="sf-footer-line">
            Building dependable food access, one family at a time.
          </div>
          <div className="sf-footer-links">
            <a
              href={links.getHelp}
              onClick={(event) => {
                event.preventDefault();
                openFormModal("getHelp");
              }}
            >
              Get Help
            </a>
            <a
              href={links.volunteer}
              onClick={(event) => {
                event.preventDefault();
                openFormModal("volunteer");
              }}
            >
              Volunteer
            </a>
            <a
              href={links.donate}
              onClick={(event) => {
                event.preventDefault();
                openFormModal("donate");
              }}
            >
              Donate
            </a>
            <a href={links.contact}>Contact</a>
          </div>
          <div className="sf-legal-links">
            <span>
              <Link href="/legal/privacy">Privacy Policy</Link>
            </span>
            <span>
              <Link href="/legal/terms">Terms of Service</Link>
            </span>
          </div>
        </div>
      </footer>

      {activeForm && (
        <div
          className="sf-modal-backdrop"
          role="presentation"
          onClick={closeFormModal}
        >
          <div
            className={`sf-modal-card${
              activeForm.compact ? " sf-modal-card-compact" : ""
            }`}
            role="dialog"
            aria-modal="true"
            aria-label={activeForm.title}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sf-modal-header">
              <div>
                <h2 className="sf-h2 sf-modal-title">{activeForm.title}</h2>
                {activeForm.description && (
                  <p className="sf-p">{activeForm.description}</p>
                )}
              </div>
              <button
                type="button"
                className="sf-btn sf-btn-ghost sf-modal-close"
                onClick={closeFormModal}
              >
                Close
              </button>
            </div>

            {activeForm.url ? (
              <iframe
                src={activeForm.url}
                width="100%"
                height={activeForm.iframeHeight ?? 620}
                frameBorder="0"
                marginHeight="0"
                marginWidth="0"
                title={activeForm.title}
                style={{ border: 0, borderRadius: "12px" }}
              />
            ) : (
              <div className="sf-modal-placeholder">
                <p className="sf-p">
                  This form will launch here once the Tally URL is ready.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
