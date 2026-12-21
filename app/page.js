import Image from "next/image";
import Header from "../components/Header";
import Icon from "../components/Icons";
import { siteConfig } from "../components/site-config";

const steps = [
  ["shop", "You list Outpickz products on your website or social media"],
  ["cart", "Your customer places an order with you"],
  ["send", "You forward the order details to Outpickz"],
  ["truck", "Outpickz packs and ships the product to the customer"],
  ["coins", "You earn the profit on every successful order"],
];
const benefits = [
  ["wallet", "No inventory or upfront investment required"],
  ["quality", "Quality-checked and trending products"],
  ["truck", "Fast and reliable shipping across India"],
  ["card", "Cash on Delivery (COD) and online payment support"],
  ["box", "Order processing, packaging, and logistics handled by us"],
  ["headset", "Beginner-friendly with dedicated support"],
];
const services = [
  ["quality", "Product sourcing and quality checks"],
  ["package", "Packaging and shipping"],
  ["logistics", "Delivery and logistics management"],
  ["return", "Returns and RTO handling"],
];
// Draft FAQ answers: have the Outpickz business team confirm its policies before launch.
const faqs = [
  [
    "Do I need a GST number to start dropshipping with Outpickz?",
    "GST requirements depend on your business model and applicable rules. Contact Outpickz to confirm the onboarding requirements for your business.",
  ],
  [
    "How are returns and failed deliveries handled?",
    "Outpickz handles returns and RTO processing as outlined in the program. Please confirm the applicable return window, eligibility and charges with the support team.",
  ],
  [
    "Can I sell products through Instagram or WhatsApp?",
    "You can use social media to market and sell products. Contact Outpickz for guidance on submitting orders and the current program requirements.",
  ],
  [
    "Is there a minimum number of orders required every month?",
    "Contact Outpickz to confirm the current minimum-order and account requirements.",
  ],
  [
    "Will customers see Outpickz branding on the package?",
    "Packaging and branding options may vary. Confirm the current packaging arrangements with Outpickz before placing orders.",
  ],
  [
    "Can I run dropshipping as a part-time business?",
    "Yes, the model can be managed alongside other commitments, subject to the time needed to market products, communicate with customers and manage orders.",
  ],
];

function StartButton() {
  return (
    <a className="button button-primary" href={siteConfig.startUrl}>
      Start Dropshipping <Icon name="arrow" />
    </a>
  );
}
function IconTile({ name }) {
  return (
    <span className="icon-tile">
      <Icon name={name} />
    </span>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="container main-content">
        <section
          id="overview"
          className="hero hero--split"
          aria-labelledby="hero-title"
        >
          <div className="hero-copy">
            <h1 id="hero-title">
              Start <span>Dropshipping</span> with Outpickz
            </h1>

            <p>
              Sell products online without holding inventory. We handle
              fulfillment while you focus on growing your business.
            </p>

            <StartButton />
          </div>

          <div className="hero-media">
            <Image
              className="hero-image"
              src="/images/hero-split.webp"
              alt="Laptop displaying an online store, shipping boxes and a fulfillment team"
              fill
              priority
              sizes="(max-width: 800px) 92vw, (max-width: 1600px) 48vw, 750px"
            />
          </div>
        </section>

        <div className="intro-grid">
          <section id="what-is-dropshipping" aria-labelledby="what-title">
            <h2 id="what-title">What is Dropshipping?</h2>
            <div className="intro-card definition-card">
              <IconTile name="box" />
              <p>
                Dropshipping is an e-commerce business model where you sell
                products online without keeping stock. When a customer places an
                order, the product is shipped directly from Outpickz to the
                customer. You earn the profit margin without worrying about
                storage, packing, or delivery.
              </p>
            </div>
          </section>
          <section id="who-can-start" aria-labelledby="who-title">
            <h2 id="who-title">Who Can Start Dropshipping?</h2>
            <div className="intro-card who-card">
              <p>
                Anyone can start dropshipping with Outpickz — students, working
                professionals, homemakers, freelancers, influencers, and
                aspiring entrepreneurs. If you can market a product, you can
                earn.
              </p>
              <Image
                className="who-image"
                src="/images/entrepreneur.webp"
                alt="Entrepreneur working on a laptop"
                width={119}
                height={97}
                sizes="(max-width: 480px) 38vw, 15vw"
              />
            </div>
          </section>
        </div>

        <section
          id="how-it-works"
          className="works panel"
          aria-labelledby="works-title"
        >
          <h2 id="works-title">How Dropshipping with Outpickz Works</h2>
          <ol className="step-grid">
            {steps.map(([icon, description], i) => (
              <li className="step" key={icon}>
                <span className="step-number">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon name={icon} />
                <p>{description}</p>
                {i < steps.length - 1 && (
                  <span className="step-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section
          id="why-outpickz"
          className="why-showcase"
          aria-labelledby="why-title"
        >
          <div className="why-showcase-heading">
            <h2 id="why-title">Why Choose Outpickz for Dropshipping?</h2>
            <span className="why-showcase-rule" aria-hidden="true" />
          </div>

          <div className="why-showcase-layout">
            <ul
              className="why-showcase-list why-showcase-list-left"
              aria-label="Product, investment and shipping benefits"
            >
              {benefits.slice(0, 3).map(([icon, description]) => (
                <li className="why-showcase-item" key={description}>
                  <span className="why-showcase-icon">
                    <Icon name={icon} />
                  </span>
                  <span>{description}</span>
                </li>
              ))}
            </ul>

            <div className="why-showcase-photo">
              <Image
                src="/images/warehouse.webp"
                alt="Outpickz fulfillment team preparing ecommerce orders"
                fill
                className="why-showcase-image"
                sizes="(max-width: 600px) 92vw, (max-width: 1050px) 90vw, 35vw"
              />
            </div>

            <ul
              className="why-showcase-list why-showcase-list-right"
              aria-label="Payment, fulfillment and support benefits"
            >
              {benefits.slice(3).map(([icon, description]) => (
                <li className="why-showcase-item" key={description}>
                  <span className="why-showcase-icon">
                    <Icon name={icon} />
                  </span>
                  <span>{description}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="how-you-earn"
          className="earn panel"
          aria-labelledby="earn-title"
        >
          <div className="earn-copy">
            <h2 id="earn-title">How Do You Earn?</h2>
            <p>
              You decide your selling price. The difference between your selling
              price and the Outpickz product price is your profit. The more you
              sell, the more you earn — with no upper limit.
            </p>
          </div>
          <div
            className="formula"
            aria-label="Selling price minus Outpickz product price equals your profit"
          >
            <div>
              <IconTile name="coins" />
              <span>Selling price</span>
            </div>
            <div>
              <span className="formula-symbol">−</span>
              <span>Outpickz product price</span>
            </div>
            <div className="profit">
              <span className="formula-symbol">=</span>
              <span>Your profit</span>
            </div>
          </div>
        </section>

        {/* WHAT OUTPICKZ HANDLES FOR YOU — ASYMMETRIC SERVICE GRID */}
        <section className="service-bento" aria-labelledby="services-title">
          <h2 id="services-title">What Outpickz Handles for You</h2>

          <ul className="service-bento-grid">
            {services.map(([icon, description], index) => (
              <li
                key={description}
                className={`service-bento-item service-bento-item-${index + 1}`}
              >
                <span className="service-bento-icon" aria-hidden="true">
                  <Icon name={icon} />
                </span>
                <h3>{description}</h3>
              </li>
            ))}
          </ul>
        </section>

        <section id="faqs" className="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            {faqs.map(([question, answer]) => (
              <details className="faq-item" key={question}>
                <summary>
                  <span>{question}</span>
                  <span className="faq-toggle" aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="final-cta panel" aria-labelledby="cta-title">
          <h2 id="cta-title">
            Start dropshipping with Outpickz today and build your online
            <br className="desktop-break" /> business with confidence.
          </h2>
          <StartButton />
        </section>
      </main>

      {/* Simplified footer — Creator Club reference layout */}
      <footer className="site-footer footer-simple">
        <div className="container footer-simple-inner">
          <div className="footer-simple-brand">
            <a href="#overview" aria-label="Outpickz home">
              <Image
                src="/images/logo.webp"
                alt="Outpickz"
                width={2048}
                height={754}
                unoptimized
              />
            </a>
            <p>Empowering entrepreneurs. Simplifying dropshipping.</p>

            <div className="footer-simple-socials">
              {siteConfig.socials.map(({ label, icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <Icon name={icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-simple-group">
            <h3>Important Links</h3>
            <ul>
              {siteConfig.importantLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}>
                    <span aria-hidden="true">›</span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-simple-group footer-simple-contact">
            <h3>Contact Us</h3>
            <a href={`mailto:${siteConfig.email}`}>
              <Icon name="mail" />
              {siteConfig.email}
            </a>
          </div>
        </div>

        <div className="copyright footer-simple-copyright">
          Copyright © {new Date().getFullYear()} OUTPICKZ PRIVATE LIMITED. All
          Rights Reserved.
        </div>
      </footer>
    </>
  );
}
