import { useEffect, useRef, useState } from "react";
import "./App.css";

import ProductionConsole from "./ProductionConsole";
import ActiFlow from "./ActiFlow";
import Venzz from "./Venzz";
import dashboard from "./assets/2.png";

import productionImage from "./assets/Manage Assets.png";
import actiflowImage from "./assets/Execution Workspace Ideas 4.png";

function useDemoVisibility() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.25 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { stageRef, isVisible };
}

function App() {
  const [showProduction, setShowProduction] = useState(false);
  const [showActiFlow, setShowActiFlow] = useState(false);
  const [showVenzz, setShowVenzz] = useState(false);

  const productionDemo = useDemoVisibility();
  const actiflowDemo = useDemoVisibility();

  if (showProduction) {
    return <ProductionConsole onBack={() => setShowProduction(false)} />;
  }

  if (showActiFlow) {
    return <ActiFlow onBack={() => setShowActiFlow(false)} />;
  }

  if (showVenzz) {
    return <Venzz onBack={() => setShowVenzz(false)} />;
  }

  return (
    <main className="portfolio" id="top">
      <nav className="navbar" aria-label="Main navigation">
        <a href="#top" className="logo">
          PAULA COSTA<span>®</span>
        </a>

        <div className="nav-links">
          <a href="#work">01 Work</a>
          <a href="#about">02 About</a>
          <a href="mailto:hello@paulacosta.co">03 Contact ↗</a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <p className="eyebrow">INDEPENDENT PRODUCT DESIGNER · COLOMBIA</p>

          <h1>
            Designing digital
            <br />
            products with
            <br />
            <span>purpose & clarity.</span>
          </h1>

          <div className="hero-description">
            <p>
              I'm Paula, a Product Designer focused on turning complex problems
              into thoughtful digital experiences.
            </p>

            <a href="#work" className="work-link">
              Explore selected work ↓
            </a>
          </div>
        </div>

        <div className="hero-index">
          <span>PORTFOLIO</span>
          <span>2022 — 2026</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </header>

      <section id="work" className="work-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A SELECTION OF MY WORK</p>
            <h2>
              Selected work <span>(02)</span>
            </h2>
          </div>

          <p className="section-note">
            Product design · UI · Digital experiences
          </p>
        </div>

        <article
          className="project project-production"
          onClick={() => setShowProduction(true)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setShowProduction(true);
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="Explore Production Console"
        >
          <div className="project-visual production-visual">
            <div className="visual-topline">
              <span>01 / ENTERPRISE · AI</span>
              <span>OMNICOM</span>
            </div>

            <div
              className={`laptop-stage assets-demo-stage ${
                productionDemo.isVisible ? "demo-is-visible" : ""
              }`}
              ref={productionDemo.stageRef}
            >
              <div className="laptop assets-demo-laptop">
                <div className="laptop-screen assets-demo-screen">
                  <div className="laptop-camera"></div>

                  <div className="assets-demo-image">
                    <img
                      src={productionImage}
                      alt="Production Console asset management interface"
                    />
                  </div>

                  <div
                    className="assets-demo-expanded"
                    style={{
                      backgroundImage: `url("${productionImage}")`,
                    }}
                    aria-hidden="true"
                  />
                </div>

                <div className="laptop-base">
                  <div className="laptop-notch"></div>
                </div>
              </div>
            </div>

            <div className="visual-bottomline">
              <span>CREATIVE PRODUCTION PLATFORM</span>
              <span>EXPLORE PROJECT ↗</span>
            </div>
          </div>

          <div className="project-info">
            <div>
              <p className="project-category">
                B2B SAAS · AI · WORKFLOW DESIGN
              </p>
              <h3>Production Console</h3>
              <p className="project-description">
                Connecting creative production, assets and collaboration in one
                workspace.
              </p>
            </div>

            <span className="project-arrow">↗</span>
          </div>
        </article>

        <article
          className="project project-actiflow"
          onClick={() => setShowActiFlow(true)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setShowActiFlow(true);
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="Explore ActiFlow"
        >
          <div className="project-visual actiflow-visual">
            <div className="visual-topline">
              <span>02 / AI · WORKFLOW AUTOMATION</span>
              <span>ACTIFLOW</span>
            </div>

            <div
              className={`laptop-stage ${
                actiflowDemo.isVisible ? "demo-is-visible" : ""
              }`}
              ref={actiflowDemo.stageRef}
            >
              <div className="laptop">
                <div className="laptop-screen">
                  <div className="laptop-camera"></div>
                  <img
                    src={actiflowImage}
                    alt="ActiFlow workflow execution interface"
                  />
                </div>

                <div className="laptop-base">
                  <div className="laptop-notch"></div>
                </div>
              </div>
            </div>

            <div className="visual-bottomline">
              <span>WORKFLOW ORCHESTRATION</span>
              <span>AI-POWERED WORKFLOWS</span>
            </div>
          </div>

          <div className="project-info">
            <div>
              <p className="project-category">
                AI · WORKFLOW DESIGN · AUTOMATION
              </p>
              <h3>ActiFlow</h3>
              <p className="project-description">
                Designing an environment to build, manage and execute
                intelligent workflows.
              </p>
            </div>

            <span className="project-arrow">↗</span>
          </div>
        </article>

        <article
          className="project project-venzz"
          onClick={() => setShowVenzz(true)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setShowVenzz(true);
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="Explore Venzz"
        >
          <div className="project-visual">
            <div className="visual-topline">
              <span>03 / FINTECH · MOBILE PRODUCT</span>
              <span>VENZZ</span>
            </div>
            <div className="venzz-home-stage">
              <div className="venzz-iphone">
                <div className="venzz-iphone-screen">
                  <img src={dashboard} alt="Venzz contractor dashboard" />
                </div>
              </div>
            </div>
          </div>

          <div className="project-info">
            <div>
              <p className="project-category">FINTECH · PROJECT MANAGEMENT</p>
              <h3>Venzz</h3>
              <p className="project-description">
                Designing a mobile experience to simplify job management and
                milestone-based payments.
              </p>
            </div>
            <span className="project-arrow">↗</span>
          </div>
        </article>
      </section>

      <section id="about" className="about-section">
        <div className="about-label">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <span>BASED IN COLOMBIA</span>
        </div>

        <div className="about-content">
          <h2>
            I turn complex challenges into
            <span> clear, useful experiences.</span>
          </h2>

          <div className="about-bottom">
            <p>
              I'm Paula, a Product Designer working across B2B and B2C digital
              products. I enjoy shaping complex workflows into interfaces that
              feel intuitive, useful and considered.
            </p>

            <a href="mailto:hello@paulacosta.co" className="about-contact">
              Get in touch ↗
            </a>
          </div>
        </div>
      </section>

      <footer className="contact-footer" id="contact">
        <div className="footer-wave">
          <svg
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="waveGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#777777" />
                <stop offset="48%" stopColor="#e0e0e0" />
                <stop offset="100%" stopColor="#777777" />
              </linearGradient>
            </defs>

            <path
              d="M0 90 H300 C420 90 470 5 600 90 S780 175 900 90 H1200"
              stroke="url(#waveGradient)"
              strokeWidth="1.5"
              fill="none"
            />

            <path
              d="M0 90 H300 C430 90 470 45 600 90 S770 135 900 90 H1200"
              stroke="#8d8d8d"
              strokeWidth="1"
              fill="none"
            />

            <path
              d="M0 90 H300 C430 90 470 135 600 90 S770 45 900 90 H1200"
              stroke="#bfc0c2"
              strokeWidth="1"
              fill="none"
              opacity="0.7"
            />

            <path
              d="M0 90 H300 C420 90 470 -5 600 90 S780 185 900 90 H1200"
              stroke="#777777"
              strokeWidth="0.8"
              fill="none"
              opacity="0.6"
            />
          </svg>
        </div>

        <div className="footer-content">
          <div className="footer-note">
            <span>PRODUCT DESIGN · AI · SAAS</span>
            <p>
              Designing thoughtful digital experiences for complex problems.
            </p>
          </div>

          <div className="footer-message">
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
            <h2>
              Let's create
              <br />
              something meaningful.
            </h2>
          </div>

          <div className="footer-contact">
            <span>CONTACT</span>

            <a href="mailto:hello@paulacosta.co">hello@paulacosta.co ↗</a>

            <div className="footer-socials">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a href="https://paulacosta.co" target="_blank" rel="noreferrer">
                Portfolio ↗
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <a href="#top">PAULA COSTA®</a>
          <span>BASED IN COLOMBIA</span>
          <span>© 2026</span>
        </div>
      </footer>
    </main>
  );
}

export default App;
