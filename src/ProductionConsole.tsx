import { useState, useEffect } from "react";
import "./ProductionConsole.css";

import campaignImage from "./assets/Projects__2png.png";
import overviewImage from "./assets/Overview Page.png";
import projectsImage from "./assets/Projects.png";
import projectsDetailImage from "./assets/Projects_1.png";
import assetsImage from "./assets/Manage Assets.png";
import contentImage from "./assets/Content Center.png";
import reviewImage from "./assets/3 Placing a pin.png";
import ideationImage from "./assets/Ideation.png";
import interviewsImage from "./assets/Interviews.png";
import designSystem1 from "./assets/design system_1.png";
import designSystem2 from "./assets/design system_2.png";

type Props = {
  onBack: () => void;
};

const productAreas = [
  {
    id: "projects",
    number: "01",
    title: "Projects",
    intro: "A clearer view of work in progress.",
    description:
      "A central place to navigate campaigns, understand project status and access the creative work connected to each initiative.",
    image: projectsImage,
    extra: projectsDetailImage,
    features: [
      "Project-level organization",
      "Campaign and asset visibility",
      "A shared starting point for teams",
    ],
  },
  {
    id: "assets",
    number: "02",
    title: "Manage Assets",
    intro: "Make creative assets easier to find.",
    description:
      "A structured asset experience bringing content, metadata and connected libraries into one shared workspace.",
    image: assetsImage,
    features: [
      "Centralized asset access",
      "Metadata and content context",
      "A foundation for discovery and reuse",
    ],
  },
  {
    id: "content",
    number: "03",
    title: "Content Center",
    intro: "Bring creative work into one place.",
    description:
      "A workspace concept for accessing and organizing creative content as part of a connected production experience.",
    image: contentImage,
    features: [
      "Connected content experiences",
      "A consistent working environment",
      "Visibility across creative activity",
    ],
  },
  {
    id: "review",
    number: "04",
    title: "Creative Review",
    intro: "Keep feedback close to the creative.",
    description:
      "Feedback is anchored to the work itself, helping reviewers communicate with more context across static and video assets.",
    image: reviewImage,
    features: [
      "Comments on assets and packages",
      "Pins on static images and timestamps on video",
      "Threaded replies and resolution",
    ],
  },
];

const findings = [
  {
    number: "01",
    title: "Information was spread across different tools.",
    body: "Teams needed to navigate multiple tools and disconnected information sources to complete their daily activities.",
    opportunity:
      "Create a centralized workspace that brings essential information and workflows together.",
    tag: "CENTRALIZATION",
  },
  {
    number: "02",
    title: "Teams needed better project visibility.",
    body: "Understanding project status, progress and ongoing activities needed to be easier across teams and stakeholders.",
    opportunity:
      "Make project information, status and activities easier to discover and understand.",
    tag: "VISIBILITY",
  },
  {
    number: "03",
    title: "Asset management and creative review needed better integration.",
    body: "Managing creative assets and reviewing content were connected activities that needed a more cohesive experience.",
    opportunity:
      "Connect asset management and creative review within the production workflow.",
    tag: "CONNECTED WORKFLOWS",
  },
];

function ImageButton({
  src,
  alt,
  onClick,
  className = "",
  label = "EXPLORE IMAGE",
}: {
  src: string;
  alt: string;
  onClick: () => void;
  className?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      className={`pc-image-button ${className}`}
      onClick={onClick}
      aria-label={`Enlarge ${alt}`}
    >
      <span className="pc-image-frame">
        <img src={src} alt={alt} loading="lazy" />
        <span className="pc-image-zoom" aria-hidden="true">
          ↗
        </span>
      </span>
      <span className="pc-image-action">{label} ↗</span>
    </button>
  );
}

function SectionIndex({ number, label }: { number: string; label: string }) {
  return (
    <div className="pc-section-index">
      <span>{number}</span>
      <small>{label}</small>
    </div>
  );
}

export default function ProductionConsole({ onBack }: Props) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [zoom, setZoom] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  const openImage = (src: string, alt: string) => setZoom({ src, alt });

  const closeImage = () => setZoom(null);

  return (
    <main className="pc">
      <nav className="pc-nav" aria-label="Project navigation">
        <button type="button" onClick={onBack} className="pc-back">
          <span>←</span>
          <span>Back to portfolio</span>
        </button>

        <span className="pc-nav-center">
          SELECTED WORK <i>/</i> 01
        </span>

        <a href="mailto:hello@paulacosta.co">LET&apos;S TALK ↗</a>
      </nav>

      {/* 01 — HERO */}
      <header className="pc-hero">
        <div className="pc-hero-top">
          <span>OMNICOM</span>
          <span>PRODUCT DESIGN · B2B SAAS</span>
          <span>01 / 02</span>
        </div>

        <div className="pc-hero-content">
          <div className="pc-hero-heading">
            <p className="pc-kicker">CREATIVE OPERATIONS PLATFORM</p>
            <h1>
              Production
              <br />
              <em>Console.</em>
            </h1>
          </div>

          <div className="pc-hero-description">
            <p>
              Bringing creative production, asset management and collaboration
              into one connected experience.
            </p>
            <a href="#overview">DISCOVER THE PROJECT ↓</a>
          </div>
        </div>

        <div className="pc-hero-device">
          <div className="pc-device-screen">
            <ImageButton
              src={campaignImage}
              alt="Production Console campaign interface"
              onClick={() =>
                openImage(
                  campaignImage,
                  "Production Console campaign interface",
                )
              }
              className="pc-hero-image"
              label="EXPLORE INTERFACE"
            />
          </div>
          <div className="pc-device-base">
            <span />
          </div>
        </div>

        <div className="pc-meta-grid">
          <div>
            <small>MY ROLE</small>
            <strong>Product Designer · UI</strong>
          </div>
          <div>
            <small>TEAM</small>
            <strong>3 Product Designers</strong>
          </div>
          <div>
            <small>PRODUCT</small>
            <strong>Enterprise web platform</strong>
          </div>
          <div>
            <small>CONTRIBUTION</small>
            <strong>End-to-end design process</strong>
          </div>
        </div>
      </header>

      {/* 02 — OVERVIEW */}
      <section className="pc-section" id="overview">
        <SectionIndex number="01" label="THE OVERVIEW" />

        <div className="pc-section-content">
          <p className="pc-kicker">ABOUT THE PRODUCT</p>

          <div className="pc-intro-grid">
            <h2>
              One place to bring
              <br />
              <em>creative work together.</em>
            </h2>

            <div className="pc-copy">
              <p>
                Production Console is a platform experience for teams managing
                campaigns and creative production across multiple clients.
              </p>
              <p>
                The ambition was to create a more connected environment for
                organizing projects, managing assets and reviewing creative
                work.
              </p>
            </div>
          </div>

          <div className="pc-statement">
            <small>THE BIG IDEA</small>
            <p>
              Move from scattered tools and disconnected steps to a shared
              creative operations experience.
            </p>
          </div>

          <ImageButton
            src={overviewImage}
            alt="Production Console overview dashboard"
            onClick={() =>
              openImage(overviewImage, "Production Console overview dashboard")
            }
            className="pc-wide-image"
            label="EXPLORE OVERVIEW"
          />
        </div>
      </section>

      {/* 03 — CHALLENGE */}
      <section className="pc-section pc-section-soft" id="challenge">
        <SectionIndex number="02" label="THE CHALLENGE" />

        <div className="pc-section-content">
          <p className="pc-kicker">THE CONTEXT</p>

          <h2>
            Creative production was spread across
            <em> too many places.</em>
          </h2>

          <p className="pc-lead">
            Teams worked across different platforms to store assets, coordinate
            production and review deliverables. That fragmentation made it
            harder to find content, follow progress and understand what had been
            approved.
          </p>

          <div className="pc-challenge-grid">
            <article>
              <small>01 / DISCOVERY</small>
              <h3>Scattered assets</h3>
              <p>
                Content lived across multiple systems, making it harder to
                locate the right material.
              </p>
            </article>

            <article>
              <small>02 / COLLABORATION</small>
              <h3>Limited visibility</h3>
              <p>
                Project status, feedback and approvals were not always easy to
                follow in one place.
              </p>
            </article>

            <article>
              <small>03 / EFFICIENCY</small>
              <h3>Disconnected work</h3>
              <p>
                Moving between tools created friction and made reuse more
                difficult.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 04 — DISCOVERY */}
      <section className="pc-section" id="discovery">
        <SectionIndex number="03" label="DISCOVERY & RESEARCH" />

        <div className="pc-section-content">
          <p className="pc-kicker">INTERVIEWS, IDEATION & BENCHMARK</p>

          <h2>
            Start with the people and
            <em> the existing landscape.</em>
          </h2>

          <p className="pc-lead">
            The discovery phase combined stakeholder and practitioner
            conversations, collaborative ideation and competitive benchmarking.
            These activities helped explore the operational context, understand
            different perspectives and identify opportunities for the platform.
          </p>

          <div className="pc-discovery-grid">
            <article className="pc-research-card">
              <ImageButton
                src={interviewsImage}
                alt="Production Console interviews"
                onClick={() =>
                  openImage(interviewsImage, "Production Console interviews")
                }
                label="VIEW RESEARCH"
              />

              <div className="pc-card-copy">
                <small>01 / INTERVIEWS</small>
                <h3>Understand the people behind the workflow.</h3>
                <p>
                  Conversations with stakeholders and practitioners to gather
                  perspectives, expectations and operational needs.
                </p>
              </div>
            </article>

            <article className="pc-research-card">
              <ImageButton
                src={ideationImage}
                alt="Production Console ideation board"
                onClick={() =>
                  openImage(ideationImage, "Production Console ideation board")
                }
                label="VIEW IDEATION"
              />

              <div className="pc-card-copy">
                <small>02 / IDEATION</small>
                <h3>Explore possible experience directions.</h3>
                <p>
                  Collaborative exploration to frame opportunities and consider
                  how different activities could connect.
                </p>
              </div>
            </article>
          </div>

          <div className="pc-benchmark-panel">
            <div>
              <small>03 / COMPETITIVE BENCHMARK</small>
              <h3>Learn from the product landscape.</h3>
            </div>

            <p>
              Reviewing comparable products and interaction patterns helped
              inform the exploration of navigation, content organization and
              collaboration experiences.
            </p>

            <span className="pc-note">
              Add your original benchmark references or comparison board here if
              you want to show the specific products reviewed.
            </span>
          </div>
        </div>
      </section>

      {/* 05 — RESEARCH FINDINGS */}
      <section className="pc-section pc-section-soft" id="findings">
        <SectionIndex number="04" label="RESEARCH FINDINGS" />

        <div className="pc-section-content">
          <p className="pc-kicker">KEY INSIGHTS</p>

          <h2>
            Three challenges. One opportunity to
            <em> rethink the experience.</em>
          </h2>

          <p className="pc-lead">
            Research pointed to recurring challenges across creative operations,
            highlighting opportunities to improve visibility, accessibility and
            collaboration.
          </p>

          <div className="pc-findings">
            {findings.map((finding) => (
              <article className="pc-finding" key={finding.number}>
                <div className="pc-finding-top">
                  <span>{finding.number} / INSIGHT</span>
                  <small>{finding.tag}</small>
                </div>

                <h3>{finding.title}</h3>
                <p>{finding.body}</p>

                <div className="pc-opportunity">
                  <small>DESIGN OPPORTUNITY</small>
                  <p>{finding.opportunity}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="pc-statement">
            <small>KEY TAKEAWAY</small>
            <p>
              From disconnected activities to a connected creative operations
              experience.
            </p>
          </div>
        </div>
      </section>

      {/* 06 — PRODUCT STRATEGY */}
      <section className="pc-section" id="strategy">
        <SectionIndex number="05" label="PRODUCT STRATEGY" />

        <div className="pc-section-content">
          <p className="pc-kicker">EXPERIENCE DIRECTION</p>

          <h2>
            Turning complex workflows into a
            <em> connected product experience.</em>
          </h2>

          <p className="pc-lead">
            I contributed to defining the product structure and UX solutions,
            translating research findings and stakeholder needs into a more
            cohesive creative operations platform.
          </p>

          <div className="pc-strategy-list">
            <article>
              <span>01</span>
              <div>
                <h3>Centralize the experience</h3>
                <p>
                  Bring essential information and workflows into a more unified
                  workspace.
                </p>
              </div>
            </article>

            <article>
              <span>02</span>
              <div>
                <h3>Improve project visibility</h3>
                <p>
                  Create clearer ways to navigate projects, understand their
                  status and access relevant information.
                </p>
              </div>
            </article>

            <article>
              <span>03</span>
              <div>
                <h3>Connect creative workflows</h3>
                <p>
                  Create stronger connections between asset management, content
                  production and creative review.
                </p>
              </div>
            </article>
          </div>

          <div className="pc-architecture">
            <p className="pc-kicker">PRODUCT STRUCTURE · CONCEPTUAL VIEW</p>

            <div className="pc-architecture-root">
              <strong>PRODUCTION CONSOLE</strong>
              <span>Connected creative operations platform</span>
            </div>

            <div className="pc-architecture-branches">
              <article>
                <span>01</span>
                <h3>Projects</h3>
                <p>Project visibility</p>
              </article>

              <article>
                <span>02</span>
                <h3>Assets</h3>
                <p>Asset management</p>
              </article>

              <article>
                <span>03</span>
                <h3>Content</h3>
                <p>Content access</p>
              </article>

              <article>
                <span>04</span>
                <h3>Creative Review</h3>
                <p>Creative collaboration</p>
              </article>
            </div>

            <small className="pc-note">
              Conceptual representation of the experience areas shown in this
              case study, not a technical system architecture.
            </small>
          </div>
        </div>
      </section>

      {/* 07 — UX EXPLORATION */}
      <section className="pc-section pc-section-navy" id="ux-exploration">
        <SectionIndex number="06" label="UX EXPLORATION" />

        <div className="pc-section-content">
          <p className="pc-kicker">DESIGN PROCESS</p>

          <h2>
            From complexity
            <em> to clarity.</em>
          </h2>

          <p className="pc-lead">
            I translated product requirements and research insights into
            information structures, wireframes and interface explorations.
            Through iterative design, I explored ways to simplify complex
            workflows and create a consistent experience across the platform.
          </p>

          <div className="pc-process-grid">
            <article>
              <span>01</span>
              <h3>Structure</h3>
              <p>Information architecture and workflow organization.</p>
            </article>

            <article>
              <span>02</span>
              <h3>Explore</h3>
              <p>Wireframes, interface directions and design alternatives.</p>
            </article>

            <article>
              <span>03</span>
              <h3>Refine</h3>
              <p>High-fidelity UI and interaction patterns.</p>
            </article>
          </div>

          <div className="pc-exploration-feature">
            <div className="pc-exploration-copy">
              <small>01 / EARLY EXPLORATION</small>
              <h3>Exploring the product structure.</h3>
              <p>
                Early explorations helped translate complex requirements into
                clearer navigation patterns, functional structures and potential
                workflow directions.
              </p>
            </div>

            <ImageButton
              src={ideationImage}
              alt="Early Production Console design exploration"
              onClick={() =>
                openImage(
                  ideationImage,
                  "Early Production Console design exploration",
                )
              }
              label="ENLARGE EXPLORATION"
            />
          </div>

          <div className="pc-exploration-feature pc-exploration-reverse">
            <div className="pc-exploration-copy">
              <small>02 / HIGH-FIDELITY DESIGN</small>
              <h3>Refining the interface experience.</h3>
              <p>
                I refined layouts, information hierarchy and interface patterns
                to balance information density, usability and visual consistency
                across the product.
              </p>
            </div>

            <ImageButton
              src={overviewImage}
              alt="Production Console high fidelity overview"
              onClick={() =>
                openImage(
                  overviewImage,
                  "Production Console high fidelity overview",
                )
              }
              label="ENLARGE INTERFACE"
            />
          </div>

          <p className="pc-note">
            Replace or supplement these images with your original wireframe and
            high-fidelity exploration frames from Figma where available.
          </p>
        </div>
      </section>

      {/* 08 — FINAL PRODUCT EXPERIENCE */}
      <section className="pc-section pc-section-navy" id="solution">
        <SectionIndex number="07" label="FINAL PRODUCT EXPERIENCE" />

        <div className="pc-section-content">
          <p className="pc-kicker">THE PRODUCT EXPERIENCE</p>

          <h2>
            Four connected areas.
            <br />
            <em>One product direction.</em>
          </h2>

          <p className="pc-lead">
            Explore the product areas and the role each one plays in a more
            connected creative operations experience.
          </p>

          <div className="pc-areas">
            {productAreas.map((area) => (
              <article className="pc-area" key={area.id}>
                <div className="pc-area-heading">
                  <span>{area.number}</span>

                  <div>
                    <h3>{area.title}</h3>
                    <p>{area.intro}</p>
                  </div>
                </div>

                <p className="pc-area-description">{area.description}</p>

                <ul>
                  {area.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <div className="pc-area-device">
                  <div className="pc-area-screen">
                    <ImageButton
                      src={area.image}
                      alt={`${area.title} interface`}
                      onClick={() =>
                        openImage(area.image, `${area.title} interface`)
                      }
                      label="EXPLORE INTERFACE"
                    />
                  </div>
                  <div className="pc-area-base">
                    <span />
                  </div>
                </div>

                {area.extra && (
                  <div className="pc-area-extra">
                    <p className="pc-kicker">ANOTHER PRODUCT VIEW</p>

                    <ImageButton
                      src={area.extra}
                      alt="Additional Projects interface"
                      onClick={() =>
                        openImage(area.extra!, "Additional Projects interface")
                      }
                      label="EXPLORE PROJECT DETAILS"
                    />
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 09 — DESIGN APPROACH */}
      <section className="pc-section" id="design-approach">
        <SectionIndex number="08" label="DESIGN APPROACH" />

        <div className="pc-section-content">
          <p className="pc-kicker">UI & SYSTEM THINKING</p>

          <h2>
            Consistency across a<em> complex platform.</em>
          </h2>

          <p className="pc-lead">
            The work involved shaping interface patterns across different
            product areas, with reusable foundations for common interactions and
            a consistent visual language.
          </p>

          <div className="pc-design-principles">
            <article>
              <small>01</small>
              <h3>Clarity</h3>
              <p>Make complex information easier to scan and understand.</p>
            </article>

            <article>
              <small>02</small>
              <h3>Consistency</h3>
              <p>Build familiar patterns across different product areas.</p>
            </article>

            <article>
              <small>03</small>
              <h3>Context</h3>
              <p>Keep project, asset and review information connected.</p>
            </article>
          </div>
        </div>
      </section>

      {/* 10 — DESIGN SYSTEM */}
      <section className="pc-section" id="design-system">
        <SectionIndex number="09" label="DESIGN SYSTEM" />

        <div className="pc-section-content">
          <p className="pc-kicker">SPLASH DESIGN SYSTEM</p>

          <h2>
            Building consistency through a<em> shared design language.</em>
          </h2>

          <p className="pc-lead">
            Splash was the design system used across Production Console. The
            design team worked with its existing foundations and component
            library, extending and adapting components to support the evolving
            needs of the product.
          </p>

          <ImageButton
            src={designSystem1}
            alt="Splash Design System component library"
            onClick={() =>
              openImage(designSystem1, "Splash Design System component library")
            }
            className="pc-wide-image"
            label="EXPLORE DESIGN SYSTEM"
          />

          <div className="pc-component-copy">
            <p className="pc-kicker">COMPONENT DESIGN & SYSTEM EVOLUTION</p>

            <p className="pc-lead">
              As part of the Production Console design team, I collaborated on
              the design and evolution of key UI components, including Asset
              Cards, Project Cards, Side Navigation and Side Panels. Together,
              we explored component variations, interaction states, behaviors
              and documentation to support consistency across the product.
            </p>
          </div>

          <ImageButton
            src={designSystem2}
            alt="Production Console component documentation"
            onClick={() =>
              openImage(
                designSystem2,
                "Production Console component documentation",
              )
            }
            className="pc-wide-image"
            label="EXPLORE COMPONENT LIBRARY"
          />
        </div>
      </section>

      {/* 11 — OUTCOME & LEARNINGS */}
      <section className="pc-section pc-section-soft" id="outcome">
        <SectionIndex number="10" label="OUTCOME & LEARNINGS" />

        <div className="pc-section-content">
          <p className="pc-kicker">LOOKING BACK</p>

          <h2>
            A foundation for more connected
            <em> creative operations.</em>
          </h2>

          <p className="pc-lead">
            The proposed experience brought key creative activities into one
            product direction: project organization, asset management, content
            access and creative review.
          </p>

          <div className="pc-outcome-grid">
            <article>
              <small>01</small>
              <h3>Connected experience</h3>
              <p>
                A shared product direction across previously separate
                activities.
              </p>
            </article>

            <article>
              <small>02</small>
              <h3>More context</h3>
              <p>
                Project, asset and feedback information considered as part of
                the same experience.
              </p>
            </article>

            <article>
              <small>03</small>
              <h3>Consistent patterns</h3>
              <p>
                A foundation for a more coherent experience across the platform.
              </p>
            </article>
          </div>

          <div className="pc-measure">
            <small>WHAT I WOULD MEASURE NEXT</small>
            <p>
              Time to find and reuse an asset, review-cycle duration and task
              completion across project workflows. These are proposed measures,
              not reported project results.
            </p>
          </div>

          <div className="pc-learnings">
            <small>KEY LEARNING</small>
            <p>
              Designing for complex operations requires more than organizing
              screens. It means understanding how people, information and
              workflows connect across the entire experience.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pc-footer">
        <p>OMNICOM · PRODUCTION CONSOLE</p>

        <h2>
          Thank you<span>.</span>
        </h2>

        <div className="pc-footer-bottom">
          <span>Paula Acosta · Product Designer</span>

          <button type="button" onClick={onBack}>
            BACK TO PORTFOLIO ↑
          </button>

          <a href="mailto:hello@paulacosta.co">GET IN TOUCH ↗</a>
        </div>
      </footer>

      {/* IMAGE LIGHTBOX */}
      {zoom && (
        <div
          className="pc-lightbox"
          onClick={closeImage}
          onKeyDown={(event) => {
            if (event.key === "Escape") closeImage();
          }}
          role="presentation"
        >
          <button
            type="button"
            onClick={closeImage}
            aria-label="Close enlarged image"
            className="pc-lightbox-close"
          >
            ×
          </button>

          <img
            src={zoom.src}
            alt={zoom.alt}
            onClick={(event) => event.stopPropagation()}
          />

          <span>CLICK OUTSIDE OR PRESS ESC TO CLOSE</span>
        </div>
      )}
    </main>
  );
}
