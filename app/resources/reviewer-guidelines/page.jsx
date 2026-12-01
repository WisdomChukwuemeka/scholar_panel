import { ResourcePage, Section } from "../_shared";

export default function ReviewerGuidelinesResourcePage() {
  const toc = [
        { id: "role", label: "The role of a reviewer" },
        { id: "invitation", label: "Accepting an invitation" },
        { id: "workflow", label: "The review workflow" },
        { id: "evaluate", label: "What to evaluate" },
        { id: "report", label: "Writing your report" },
        { id: "timeliness", label: "Timeliness" },
      ];

  const related = [
        { href: "/guidelines/reviewers", label: "Reviewer Guidelines — the full guide" },
        { href: "/resources/review-checklist", label: "Review Checklist" },
        { href: "/resources/evaluation-form", label: "Evaluation Form" },
        { href: "/resources/ethics-in-peer-review", label: "Ethics in Peer Review" },
      ];

  return (
    <ResourcePage eyebrow="For Reviewers" title="Reviewer Guidelines" intro="An overview of what Journivo asks of its reviewers, and how a review moves from invitation to recommendation. The full, detailed guide is the Reviewer Guidelines page." toc={toc} related={related}>
      <Section id="role" title="1. The role of a reviewer">
        <p>Reviewers are the guardians of quality at Journivo. Your evaluation decides whether a manuscript is ready to publish, needs work, or should not be published. A good review is honest, specific and fair — it helps the editor decide, and it helps the author improve the work even when the recommendation is to reject.</p>
        <p>Journivo uses double blind peer review: you will not know who the authors are, and they will not know who you are. Do not try to identify the authors, and do not include your name or any identifying detail in your report.</p>
      </Section>

      <Section id="invitation" title="2. Accepting an invitation">
        <p>When you are invited to review, check three things before you accept:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Expertise</strong> — is the topic within your field, and can you judge the methods used?</li>
          <li><strong>Conflict of interest</strong> — do you have a personal, professional or financial connection with the authors or the topic? If so, decline the review or tell the editor at once.</li>
          <li><strong>Time</strong> — can you complete the review within 2 to 4 weeks? If you need longer, tell the editor before you accept, not after the deadline has passed.</li>
        </ul>
        <p>If you cannot review, decline promptly so the editor can invite someone else. A quick decline is far more helpful than a late one.</p>
      </Section>

      <Section id="workflow" title="3. The review workflow">
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>Accept the invitation</strong> and download the manuscript and any supplementary files.</li>
          <li><strong>Read the whole manuscript</strong> once for an overall impression, then read it again in detail, checking the methods, the results and the argument.</li>
          <li><strong>Work through the Review Checklist</strong> so that no part of the manuscript escapes attention.</li>
          <li><strong>Write your report</strong> — a summary, major comments, minor comments and a recommendation — using the Evaluation Form criteria.</li>
          <li><strong>Submit your report</strong> through the review system, with separate comments for the authors and, where needed, confidential comments for the editor.</li>
        </ol>
      </Section>

      <Section id="evaluate" title="4. What to evaluate">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Originality</strong> — does the work add something new to the field?</li>
          <li><strong>Significance</strong> — does the question matter, and are the findings important?</li>
          <li><strong>Methodology</strong> — is the design sound, and is the analysis appropriate?</li>
          <li><strong>Clarity</strong> — is the writing clear, well organised and easy to follow?</li>
          <li><strong>Evidence</strong> — do the results support the conclusions? Are figures and tables clear and correct?</li>
          <li><strong>References</strong> — are sources properly cited, current where they need to be, and honestly used?</li>
          <li><strong>Relevance</strong> — does the work fit Journivo's scope and mission?</li>
        </ul>
      </Section>

      <Section id="report" title="5. Writing your report">
        <p>Structure your report so the editor and the authors can follow it:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Summary</strong> — two or three sentences on the aim of the paper and its main contribution.</li>
          <li><strong>Major comments</strong> — the important issues: problems with the question, the method, the analysis or the interpretation. Number them, and say where in the manuscript each problem appears.</li>
          <li><strong>Minor comments</strong> — smaller points: typos, unclear sentences, formatting, missing references.</li>
          <li><strong>Recommendation</strong> — accept, minor revision, major revision, or reject, with a short reason.</li>
        </ul>
        <p>Be specific and respectful. Say what is wrong, why it matters, and what would fix it. Avoid personal remarks about the authors, and avoid vague praise or vague criticism that the author cannot act on.</p>
      </Section>

      <Section id="timeliness" title="6. Timeliness">
        <p>Reviews should be completed within 2 to 4 weeks of accepting the invitation. If you realise you cannot meet the deadline, tell the editor as soon as possible so the manuscript is not left waiting.</p>
      </Section>
    </ResourcePage>
  );
}
