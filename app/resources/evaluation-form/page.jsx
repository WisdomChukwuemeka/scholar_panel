import { ResourcePage, Section } from "../_shared";

export default function EvaluationFormPage() {
  const toc = [
        { id: "scale", label: "The rating scale" },
        { id: "criteria", label: "Evaluation criteria" },
        { id: "recommendation", label: "Overall recommendation" },
        { id: "comments", label: "Comments to the editor" },
      ];

  const related = [
        { href: "/guidelines/reviewers", label: "Reviewer Guidelines — the full guide" },
        { href: "/resources/reviewer-guidelines", label: "Reviewer Guidelines (overview)" },
        { href: "/resources/review-checklist", label: "Review Checklist" },
        { href: "/resources/ethics-in-peer-review", label: "Ethics in Peer Review" },
      ];

  return (
    <ResourcePage eyebrow="For Reviewers" title="Evaluation Form" intro="The criteria and rating scale Journivo reviewers use when evaluating a manuscript. Complete the form in the review system when you submit your report; this page explains what each criterion means and what each rating stands for." toc={toc} related={related}>
      <Section id="scale" title="1. The rating scale">
        <p>Rate each criterion on the following scale:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Excellent (5)</strong> — outstanding; no meaningful weakness in this area.</li>
          <li><strong>Good (4)</strong> — strong, with only minor issues.</li>
          <li><strong>Fair (3)</strong> — acceptable, but with clear weaknesses that need attention.</li>
          <li><strong>Poor (2)</strong> — serious problems that affect the quality of the work.</li>
          <li><strong>Very poor (1)</strong> — fundamentally inadequate in this area.</li>
        </ul>
        <p>A single low rating does not decide the outcome on its own. The editor weighs the whole picture — your ratings, your written comments and your recommendation — before deciding.</p>
      </Section>

      <Section id="criteria" title="2. Evaluation criteria">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Originality</strong> — does the work present new ideas, findings or methods, rather than repeating what is already known?</li>
          <li><strong>Significance</strong> — does the question matter to the field, and are the findings important enough to publish?</li>
          <li><strong>Methodology</strong> — is the design sound, the sample or material appropriate, and the analysis correct for the question?</li>
          <li><strong>Results and analysis</strong> — are the findings reported fully and accurately, and do the conclusions follow from the evidence?</li>
          <li><strong>Clarity of writing</strong> — is the manuscript well organised, clearly written and easy to follow?</li>
          <li><strong>Figures and tables</strong> — are they clear, correctly labelled, and do they support the argument?</li>
          <li><strong>References</strong> — are sources properly cited, complete and up to date where it matters?</li>
          <li><strong>Relevance</strong> — does the work fit Journivo's scope and mission?</li>
          <li><strong>Ethical compliance</strong> — are sources acknowledged, conflicts declared, and approvals stated where required?</li>
        </ul>
      </Section>

      <Section id="recommendation" title="3. Overall recommendation">
        <p>After rating the criteria, give one overall recommendation:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Accept</strong> — publish as it is, or with trivial corrections.</li>
          <li><strong>Minor revision</strong> — publish after small, clearly defined changes. A second full review is not usually needed.</li>
          <li><strong>Major revision</strong> — the work has promise but needs substantial changes, and should be reviewed again after revision.</li>
          <li><strong>Reject</strong> — the work should not be published in Journivo, because of a fundamental problem or because it does not fit the journal.</li>
        </ul>
        <p>Give a short reason for your recommendation, and make sure your written comments support it. A recommendation to reject should point to the specific problems that make the work unpublishable, not to a general feeling about it.</p>
      </Section>

      <Section id="comments" title="4. Comments to the editor">
        <p>The form has two comment boxes. Use them correctly:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Comments to the authors</strong> — everything the authors need to improve the manuscript: your summary, major and minor comments, and suggestions. Keep this part constructive and professional.</li>
          <li><strong>Confidential comments to the editor</strong> — your honest assessment, including anything you do not want the authors to see: doubts about the work, concerns about misconduct, conflicts you noticed, or uncertainty about your recommendation. The editor reads this and the authors do not.</li>
        </ul>
        <p>If you need a copy of the evaluation form before accepting a review, contact the editorial office.</p>
      </Section>
    </ResourcePage>
  );
}
