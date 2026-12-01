import "./Venzz.css";

import paymentMethods from "./assets/1.png";
import dashboard from "./assets/2.png";
import jobDetails from "./assets/3.png";
import addJob from "./assets/4.png";

interface VenzzProps {
  onBack: () => void;
}

export default function Venzz({ onBack }: VenzzProps) {
  return (
    <main className="venzz-page">
      <nav className="venzz-nav">
        <button className="venzz-back" onClick={onBack}>
          ← Back to selected work
        </button>
        <span>PRODUCT DESIGN / CASE STUDY</span>
      </nav>

      <section className="venzz-hero">
        <div className="venzz-hero-copy">
          <span className="venzz-eyebrow">01 — PROJECT OVERVIEW</span>
          <h1>
            Venzz<span>.</span>
          </h1>
          <h2>A simpler way to manage jobs and payments.</h2>
          <p>
            Designing a mobile experience from the ground up to help independent
            contractors manage projects, clients and milestone-based payments.
          </p>
        </div>

        <div className="venzz-hero-image">
          <img src={dashboard} alt="Venzz mobile dashboard" />
        </div>
      </section>

      <section className="venzz-meta">
        <div>
          <span>ROLE</span>
          <strong>Product Designer</strong>
        </div>
        <div>
          <span>OWNERSHIP</span>
          <strong>End-to-end UX/UI</strong>
        </div>
        <div>
          <span>PLATFORM</span>
          <strong>Mobile app</strong>
        </div>
        <div>
          <span>STATUS</span>
          <strong>Not implemented</strong>
        </div>
      </section>

      <section className="venzz-section">
        <span className="venzz-eyebrow">02 — THE OPPORTUNITY</span>
        <h2>Making project payments easier to manage.</h2>
        <p>
          Independent contractors and their clients need a clearer way to
          organize jobs, follow progress and understand when payments are due.
          Venzz explores a more structured experience for managing these
          interactions.
        </p>
      </section>

      <section className="venzz-section">
        <span className="venzz-eyebrow">03 — THE EXPERIENCE</span>
        <h2>One connected workflow.</h2>
        <p>
          The experience brings job creation, payment planning and project
          tracking into one mobile platform.
        </p>

        <div className="venzz-screen-grid">
          <article>
            <div className="venzz-screen">
              <img src={addJob} alt="Create a new job in Venzz" />
            </div>
            <span>01 / CREATE A JOB</span>
            <h3>Start with the essentials.</h3>
            <p>
              Set up a project with client details, job information and total
              amount.
            </p>
          </article>

          <article>
            <div className="venzz-screen">
              <img
                src={jobDetails}
                alt="Venzz job details and payment schedule"
              />
            </div>
            <span>02 / TRACK PROGRESS</span>
            <h3>Make every milestone visible.</h3>
            <p>
              Follow project progress and see which scheduled payments are
              completed or pending.
            </p>
          </article>

          <article>
            <div className="venzz-screen">
              <img src={dashboard} alt="Venzz contractor dashboard" />
            </div>
            <span>03 / STAY ORGANIZED</span>
            <h3>A clear view of every job.</h3>
            <p>
              Review active projects and get an overview of payment progress.
            </p>
          </article>

          <article>
            <div className="venzz-screen">
              <img src={paymentMethods} alt="Venzz payment methods" />
            </div>
            <span>04 / RECEIVE PAYMENTS</span>
            <h3>Connect payment options.</h3>
            <p>
              Explore ways to receive payments through supported payment
              services.
            </p>
          </article>
        </div>
      </section>

      <section className="venzz-outro">
        <span className="venzz-eyebrow">04 — PROJECT STATUS</span>
        <h2>Designed from the ground up.</h2>
        <p>
          Venzz was a concept designed from zero. The product was not
          implemented or launched, so this case study focuses on the proposed
          experience and design decisions.
        </p>
        <button onClick={onBack}>← Back to selected work</button>
      </section>
    </main>
  );
}
