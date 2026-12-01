import Link from "next/link";

const linkClass = "font-medium text-[#9C3B22] hover:underline";

function ResourceCard({ title, children, footer }) {
  return (
    <div className="card card-hover p-6 sm:p-8">
      <h3 className="h-card">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-[#1C1A16]/85">{children}</ul>
      {footer && (
        <p className="mt-5 border-t border-[#E3DACB] pt-4 text-sm">{footer}</p>
      )}
    </div>
  );
}

export default function ResourcesPage() {
  return (
    <main className="wrap py-12 sm:py-16">
      <p className="eyebrow">Resources</p>
      <h1 className="h-display mt-4">Resources</h1>
      <p className="lead mt-4 max-w-3xl text-[#5B5344]">
        Everything you need in one place: tools, templates and guidelines
        to help authors, reviewers and editors through every step of
        publishing with Journivo. Every item below opens its own page.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ResourceCard
          title="For Authors"
          footer={
            <Link href="/guidelines/author" className={linkClass}>
              Full Author Publishing Guidelines
            </Link>
          }
        >
          <li>
            <Link href="/resources/manuscript-template" className={linkClass}>
              Manuscript Template
            </Link>
          </li>
          <li>
            <Link href="/resources/submission-guidelines" className={linkClass}>
              Submission Guidelines
            </Link>
          </li>
          <li>
            <Link href="/resources/formatting-instructions" className={linkClass}>
              Formatting Instructions
            </Link>
          </li>
          <li>
            <Link href="/resources/plagiarism-policy" className={linkClass}>
              Plagiarism Policy
            </Link>
          </li>
        </ResourceCard>

        <ResourceCard
          title="For Reviewers"
          footer={
            <Link href="/guidelines/reviewers" className={linkClass}>
              Full Reviewer Guidelines
            </Link>
          }
        >
          <li>
            <Link href="/resources/reviewer-guidelines" className={linkClass}>
              Reviewer Guidelines
            </Link>
          </li>
          <li>
            <Link href="/resources/review-checklist" className={linkClass}>
              Review Checklist
            </Link>
          </li>
          <li>
            <Link href="/resources/ethics-in-peer-review" className={linkClass}>
              Ethics in Peer Review
            </Link>
          </li>
          <li>
            <Link href="/resources/evaluation-form" className={linkClass}>
              Evaluation Form
            </Link>
          </li>
        </ResourceCard>

        <ResourceCard
          title="For Editors"
          footer={
            <Link href="/guidelines/editors" className={linkClass}>
              Full Editorial Guidelines
            </Link>
          }
        >
          <li>
            <Link href="/resources/editorial-policies" className={linkClass}>
              Editorial Policies
            </Link>
          </li>
          <li>
            <Link href="/resources/editorial-best-practices" className={linkClass}>
              Best Practices
            </Link>
          </li>
          <li>
            <Link href="/resources/editorial-ethical-standards" className={linkClass}>
              Ethical Standards
            </Link>
          </li>
          <li>
            <Link href="/resources/decision-letter-templates" className={linkClass}>
              Decision Letter Templates
            </Link>
          </li>
        </ResourceCard>

        <ResourceCard title="Open Access and Policies">
          <li>
            <Link href="/resources/open-access" className={linkClass}>
              Open Access Policy
            </Link>
          </li>
          <li>
            <Link href="/resources/copyright-and-licensing" className={linkClass}>
              Copyright and Licensing
            </Link>
          </li>
          <li>
            <Link href="/resources/plagiarism-and-ethics" className={linkClass}>
              Plagiarism and Ethics
            </Link>
          </li>
          <li>
            <Link href="/resources/retraction-policy" className={linkClass}>
              Retraction Policy
            </Link>
          </li>
        </ResourceCard>

        <ResourceCard title="Tools and Templates">
          <li>
            <Link href="/resources/cover-letter" className={linkClass}>
              Cover Letter Template
            </Link>
          </li>
          <li>
            <Link href="/resources/data-sharing-policy" className={linkClass}>
              Data Sharing Policy
            </Link>
          </li>
          <li>
            <Link href="/resources/conflict-of-interest-form" className={linkClass}>
              Conflict of Interest Form
            </Link>
          </li>
          <li>
            <Link href="/resources/acknowledgement-guidelines" className={linkClass}>
              Acknowledgement Guidelines
            </Link>
          </li>
        </ResourceCard>

        <ResourceCard title="FAQs">
          <li>
            <Link href="/resources/faq#submit" className={linkClass}>
              How do I submit a paper?
            </Link>
          </li>
          <li>
            <Link href="/resources/faq#review" className={linkClass}>
              What is the review process?
            </Link>
          </li>
          <li>
            <Link href="/resources/faq#cost" className={linkClass}>
              How much does it cost?
            </Link>
          </li>
          <li>
            <Link href="/resources/faq#time" className={linkClass}>
              How long does publishing take?
            </Link>
          </li>
        </ResourceCard>
      </div>

      <p className="mt-10 text-sm leading-relaxed text-[#5B5344]">
        Questions about any resource? Contact the Journivo editorial office at{" "}
        <a
          href="mailto:wisdomchukwuemeka97@gmail.com"
          className="font-medium text-[#9C3B22] underline"
        >
          wisdomchukwuemeka97@gmail.com
        </a>
        . Journivo Publishing, Port Harcourt, Nigeria.
      </p>
    </main>
  );
}
