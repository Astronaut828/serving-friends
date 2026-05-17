 "use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export default function LandingPage() {
    const [activeFormKey, setActiveFormKey] = useState(null);
    const links = {
        donate: "#",
        volunteer: "#",
        getHelp: "#",
        partner: "#",
        newsletter: "#",
        contact: "#",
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
    const tallyContactEmbedUrl =
        "https://tally.so/embed/lbyEE5?alignLeft=1&hideTitle=1&transparentBackground=1";
    const openFormModal = (formKey) => {
        setActiveFormKey(formKey);
    };
    const closeFormModal = () => {
        setActiveFormKey(null);
    };

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const formFromQuery = params.get("form");
        if (formFromQuery && formModals[formFromQuery]) {
            const timer = window.setTimeout(() => {
                openFormModal(formFromQuery);
                window.history.replaceState({}, "", window.location.pathname);
            }, 0);

            return () => window.clearTimeout(timer);
        }

        return undefined;
    }, [formModals]);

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
                        <Link className="sf-btn sf-btn-ghost" href="/info">
                            Info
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
                        <div className="sf-hero-grid">
                            <div>
                                <p className="sf-kicker">
                                    Neighbors feeding neighbors
                                </p>
                                <h1 className="sf-h1">
                                    15 families fed in 2025. 150 this
                                    Thanksgiving.
                                </h1>
                                <p className="sf-lede">
                                    Last year we hand-delivered complete holiday
                                    meals to 15 families across Denver, Colorado
                                    and Alaska, built from scratch with no
                                    nonprofit status and no funding. In 2026, we
                                    are scaling to <strong>150 baskets</strong>{" "}
                                    across Austin and surrounding areas with the
                                    systems, partnerships and heart to do it
                                    right.
                                </p>
                                <div className="sf-cta-row">
                                    <a
                                        className="sf-btn sf-btn-primary"
                                        href={links.donate}
                                        onClick={(event) => {
                                            event.preventDefault();
                                            openFormModal("donate");
                                        }}
                                    >
                                        Donate to the 2026 Basket Drive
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
                                    <button
                                        className="sf-inline-link sf-link-button"
                                        type="button"
                                        onClick={() => openFormModal("getHelp")}
                                    >
                                        Need food? Get help -&gt;
                                    </button>
                                </div>
                            </div>

                            <div className="sf-card">
                                <p className="sf-kicker">This season</p>
                                <p className="sf-card-title">
                                    Donations support
                                </p>
                                <ul className="sf-list">
                                    <li>
                                        Complete holiday meal baskets for each
                                        family
                                    </li>
                                    <li>
                                        Turkey + cold-chain handling for safe
                                        delivery
                                    </li>
                                    <li>
                                        Packing supplies + last-mile delivery
                                        logistics
                                    </li>
                                    <li>
                                        Referral coordination with local
                                        partners
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="sf-section" style={{ textAlign: "center" }}>
                    <div className="sf-container">
                        <h2 className="sf-h2">Our mission</h2>
                        <p className="sf-p" style={{ margin: "0 auto" }}>
                            Serving Friends helps families and seniors when the
                            food budget runs short. We pair disciplined
                            logistics with dignity-first service so support is
                            dependable, respectful, and immediate.
                        </p>
                    </div>
                </section>

                <section className="sf-section sf-section-alt">
                    <div className="sf-container">
                        <h2 className="sf-h2">How it works</h2>

                        <div className="sf-grid-3">
                            <div className="sf-card">
                                <p className="sf-kicker">Proven</p>
                                <p className="sf-card-title">
                                    2025 pilot delivered
                                </p>
                                <p className="sf-p sf-p-fluid">
                                    15 complete holiday baskets sourced,
                                    assembled, and hand-delivered to families
                                    across Denver, Colorado and Palmer, Alaska —
                                    across two states to pressure-test execution
                                    before scaling.
                                </p>
                            </div>

                            <div className="sf-card">
                                <p className="sf-kicker">Building</p>
                                <p className="sf-card-title">
                                    2026 partnerships and systems
                                </p>
                                <p className="sf-p sf-p-fluid">
                                    Formalizing grocery, church, and pantry
                                    partnerships in Austin and Buda to stabilize
                                    supply, expand referrals, and support 10x
                                    volume growth.
                                </p>
                            </div>

                            <div className="sf-card">
                                <p className="sf-kicker">Long-term</p>
                                <p className="sf-card-title">
                                    Fast food to food bank
                                </p>
                                <p className="sf-p sf-p-fluid">
                                    A blueprint to convert vacant fast-food
                                    restaurants into community food distribution
                                    sites using existing freezers, drive-thrus,
                                    and commercial kitchens.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="sf-section sf-section-alt">
                    <div className="sf-container">
                        <h2 className="sf-h2">2026 goals</h2>
                        <div className="sf-grid-3">
                            <div className="sf-stat">
                                <p className="sf-stat-num">150</p>
                                <p className="sf-stat-label">
                                    Thanksgiving baskets this November
                                </p>
                            </div>
                            <div className="sf-stat">
                                <p className="sf-stat-num">10x</p>
                                <p className="sf-stat-label">
                                    Growth from our 2025 pilot
                                </p>
                            </div>
                            <div className="sf-stat">
                                <p className="sf-stat-num">Austin & area</p>
                                <p className="sf-stat-label">
                                    Launch service area
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="sf-section" id="contact">
                    <div className="sf-container">
                        <h2 className="sf-h2">Ways to help</h2>
                        <div className="sf-grid-3">
                            <div className="sf-card">
                                <p className="sf-card-title sf-card-title-lg">
                                    Give
                                </p>
                                <p className="sf-p sf-p-fluid">
                                    Donations go directly to groceries, turkeys,
                                    packing supplies, and delivery logistics for
                                    families in need.
                                </p>
                                <div className="sf-mt-14">
                                    <a
                                        className="sf-btn sf-btn-primary"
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
                            <div className="sf-card">
                                <p className="sf-card-title sf-card-title-lg">
                                    Volunteer
                                </p>
                                <p className="sf-p sf-p-fluid">
                                    Pack baskets, deliver to families, or help
                                    coordinate referrals. One shift makes a real
                                    difference.
                                </p>
                                <div className="sf-mt-14">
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
                            <div className="sf-card">
                                <p className="sf-card-title sf-card-title-lg">
                                    Partner
                                </p>
                                <p className="sf-p sf-p-fluid">
                                    Churches, grocers, and property owners: help
                                    us build reliable food access in your
                                    community.
                                </p>
                                <div className="sf-mt-14">
                                    <a
                                        className="sf-btn sf-btn-ghost"
                                        href={links.partner}
                                        onClick={(event) => {
                                            event.preventDefault();
                                            openFormModal("partner");
                                        }}
                                    >
                                        Partner with us
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="sf-section sf-section-alt">
                    <div className="sf-container">
                        <div className="sf-card">
                            <p className="sf-kicker">Stay connected</p>
                            <h2 className="sf-h2 sf-h2-tight">
                                Get updates and volunteer opportunities
                            </h2>
                            <p className="sf-p">
                                Monthly notes on impact, upcoming packing days,
                                and partner needs.
                            </p>
                            <div className="sf-mt-16">
                                <a
                                    className="sf-btn sf-btn-ghost"
                                    href={links.newsletter}
                                    onClick={(event) => {
                                        event.preventDefault();
                                        openFormModal("newsletter");
                                    }}
                                >
                                    Subscribe
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="sf-section">
                    <div className="sf-container">
                        <h2 className="sf-h2">Get in touch</h2>
                        <p className="sf-p">
                            Send us a quick note and our team will follow up.
                        </p>
                        <div className="sf-mt-16" style={{ position: "relative" }}>
                            <iframe
                                src={tallyContactEmbedUrl}
                                width="100%"
                                height="500"
                                frameBorder="0"
                                marginHeight="0"
                                marginWidth="0"
                                title="Serving Friends contact form"
                                style={{ border: 0, borderRadius: "12px" }}
                            />
                            <div
                                className="sf-form-overlay"
                            />
                        </div>
                    </div>
                </section>
            </main>

            <footer className="sf-footer">
                <div className="sf-container">
                    <div className="sf-footer-line">
                        When need rises in our neighborhood,
                        <br />
                        we rise with it.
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
                    <div className="sf-footer-note">
                        Serving Friends is a charitable project in formation.
                        501(c)(3) registration and EIN details will be published
                        once finalized. © 2026
                    </div>
                    <div className="sf-legal-links">
                        <Link href="/legal/privacy">Privacy Policy</Link>
                        <Link href="/legal/terms">Terms of Service</Link>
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
                                <h2 className="sf-h2 sf-modal-title">
                                    {activeForm.title}
                                </h2>
                                {activeForm.description && (
                                    <p className="sf-p">
                                        {activeForm.description}
                                    </p>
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
                                    This form will launch here once the Tally URL
                                    is ready.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
