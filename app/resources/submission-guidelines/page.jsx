import { ResourcePage, Section } from "../_shared";

export default function SubmissionGuidelinesPage() {
  const toc = [
        { id: "scope", label: "What we publish" },
        { id: "before", label: "Before you submit" },
        { id: "how", label: "How to submit" },
        { id: "after", label: "What happens after you submit" },
        { id: "fees", label: "Fees and waivers" },
      ];

  const related = [
        { href: "/guidelines/author", label: "Author Publishing Guidelines — the full guide" },
        { href: "/resources/manuscript-template", label: "Manuscript Template" },
        { href: "/resources/formatting-instructions", label: "Formatting Instructions" },
        { href: "/resources/cover-letter", label: "Cover Letter Template" },
        { href: "/resources/faq", label: "Frequently Asked Questions" },
      ];

  return (
    <ResourcePage eyebrow="For Authors" title="Submission Guidelines" intro="How to submit a manuscript to Journivo, step by step — what to prepare, how to send it, and what happens after you submit. Read this together with the full Author Publishing Guidelines." toc={toc} related={related}>
      <Section id="scope" title="1. What we publish">
        <p>Journivo publishes original research, reviews, case studies and commentaries across disciplines. We welcome interdisciplinary work that brings new insight and opens academic conversation.</p>
        <p>All submissions must be original work that has not been published elsewhere and is not currently under consideration by another journal. Work that has appeared as a preprint may be submitted, provided the preprint is cited and disclosed in the cover letter.</p>
      </Section>

      <Section id="before" title="2. Before you submit">
        <p>Prepare the following before you start the submission:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Manuscript file</strong> — in Word (.docx) or PDF format, prepared using the Manuscript Template, with author details only on the title page.</li>
          <li><strong>Cover letter</strong> — prepared using the Cover Letter Template, stating the title, the authors, a short summary of the contribution, and a declaration that the work is original and not submitted elsewhere.</li>
          <li><strong>Conflict of interest statement</strong> — a declaration from every author (see the Conflict of Interest Form).</li>
          <li><strong>Data availability statement</strong> — saying where the data behind the work can be found, or why it cannot be shared (see the Data Sharing Policy).</li>
          <li><strong>Ethics approvals</strong> — where the research involved people or animals, the approval reference from the relevant ethics committee.</li>
        </ul>
      </Section>

      <Section id="how" title="3. How to submit">
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>Create an author account</strong> on Journivo, or sign in to the account you already have.</li>
          <li><strong>Upload your manuscript</strong> through the submission portal, together with the title page and any figures or supplementary files.</li>
          <li><strong>Attach your cover letter</strong>, stating the title, author details and declaration of originality.</li>
          <li><strong>Confirm your agreement</strong> with Journivo's publishing policies, including the Plagiarism and Ethics Policy and the Open Access Policy.</li>
          <li><strong>Check your email</strong> for the acknowledgement of receipt. If you do not receive one, contact the editorial office — do not submit the same manuscript a second time.</li>
        </ol>
      </Section>

      <Section id="after" title="4. What happens after you submit">
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>Initial screening.</strong> The editorial office checks that the manuscript is complete, in scope and in the required format, and runs a similarity screening for plagiarism.</li>
          <li><strong>Editor assignment.</strong> A handling editor is assigned. Manuscripts that do not meet the basic requirements, or that fall outside the journal's scope, may be returned at this stage.</li>
          <li><strong>Double blind peer review.</strong> The manuscript is sent to reviewers who do not know the authors' identities, and the authors do not know the reviewers. Reviewers normally complete their reports within 2 to 4 weeks.</li>
          <li><strong>Editorial decision.</strong> The editor weighs the reviewers' reports and sends one of four decisions: accept, minor revision, major revision, or reject. The decision letter explains the reasons and lists any required changes.</li>
          <li><strong>Revision.</strong> If revision is requested, return the revised manuscript with a point by point response to every reviewer comment, saying what was changed and where.</li>
          <li><strong>Acceptance and publication.</strong> Accepted manuscripts go through copyediting and proofing, and are then published open access under a Creative Commons licence.</li>
        </ol>
        <p>You can contact the editorial office at any stage to ask about the status of your submission. Please allow time for review before following up.</p>
      </Section>

      <Section id="fees" title="5. Fees and waivers">
        <p>There is no charge to submit a manuscript to Journivo. A modest publication processing fee applies to accepted papers. Fee waivers or reductions may be considered for authors from under resourced institutions, students and early career researchers. For current details, contact the editorial office before you submit.</p>
      </Section>
    </ResourcePage>
  );
}
