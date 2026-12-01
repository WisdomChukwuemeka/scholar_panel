import { ResourcePage, Section } from "../_shared";

export default function ReviewChecklistPage() {
  const toc = [
        { id: "before", label: "Before you start" },
        { id: "originality", label: "Originality and significance" },
        { id: "methods", label: "Methods" },
        { id: "results", label: "Results and analysis" },
        { id: "writing", label: "Writing and presentation" },
        { id: "ethics", label: "Ethics and integrity" },
        { id: "references", label: "References" },
        { id: "recommendation", label: "Your recommendation" },
      ];

  const related = [
        { href: "/guidelines/reviewers", label: "Reviewer Guidelines — the full guide" },
        { href: "/resources/reviewer-guidelines", label: "Reviewer Guidelines (overview)" },
        { href: "/resources/evaluation-form", label: "Evaluation Form" },
        { href: "/resources/ethics-in-peer-review", label: "Ethics in Peer Review" },
      ];

  return (
    <ResourcePage eyebrow="For Reviewers" title="Review Checklist" intro="A working checklist for reviewers. Go through it while you read the manuscript, and use your notes to build your report. Tick each item off as you check it — anything you cannot tick is something to raise with the editor or the authors." toc={toc} related={related}>
      <Section id="before" title="1. Before you start">
        <ul className="list-disc space-y-2 pl-5">
          <li>You have the expertise to judge this manuscript.</li>
          <li>You have no conflict of interest with the authors or the topic.</li>
          <li>You can complete the review within 2 to 4 weeks.</li>
          <li>You have read the manuscript in full, not only the abstract and conclusion.</li>
        </ul>
      </Section>

      <Section id="originality" title="2. Originality and significance">
        <ul className="list-disc space-y-2 pl-5">
          <li>The research question is clear and worth asking.</li>
          <li>The work adds something new — a finding, a method, a synthesis or a perspective.</li>
          <li>The contribution is stated clearly and honestly, without overstating what was found.</li>
          <li>The work fits the scope of Journivo.</li>
        </ul>
      </Section>

      <Section id="methods" title="3. Methods">
        <ul className="list-disc space-y-2 pl-5">
          <li>The study design is appropriate for the question asked.</li>
          <li>Participants, materials and procedures are described in enough detail for the work to be repeated.</li>
          <li>The sample, instruments and measures are suitable and clearly reported.</li>
          <li>Ethical approvals are stated where the research involved people or animals.</li>
          <li>Any limitations of the design are acknowledged by the authors.</li>
        </ul>
      </Section>

      <Section id="results" title="4. Results and analysis">
        <ul className="list-disc space-y-2 pl-5">
          <li>The analysis is appropriate for the data and the question.</li>
          <li>Results are reported completely and accurately — including results that do not support the authors' expectations.</li>
          <li>Figures and tables are clear, correctly labelled and consistent with the text.</li>
          <li>Statistics are reported correctly, with the information a reader needs to judge them.</li>
          <li>The conclusions follow from the results and do not go beyond what the evidence supports.</li>
        </ul>
      </Section>

      <Section id="writing" title="5. Writing and presentation">
        <ul className="list-disc space-y-2 pl-5">
          <li>The manuscript is well organised, with a clear flow from introduction to conclusion.</li>
          <li>The writing is clear and readable; technical terms are explained where needed.</li>
          <li>Headings, tables and figures are formatted consistently.</li>
          <li>The abstract accurately reflects the content of the paper.</li>
        </ul>
      </Section>

      <Section id="ethics" title="6. Ethics and integrity">
        <ul className="list-disc space-y-2 pl-5">
          <li>Sources are cited wherever another person's ideas, words or data are used.</li>
          <li>There is no sign of plagiarism, duplicate publication or manipulated data or images.</li>
          <li>Authorship looks appropriate, and contributions are fairly represented.</li>
          <li>Conflicts of interest are declared.</li>
          <li>Any use of generative AI is disclosed.</li>
        </ul>
      </Section>

      <Section id="references" title="7. References">
        <ul className="list-disc space-y-2 pl-5">
          <li>References are complete, accurate and consistently formatted in one style.</li>
          <li>Key literature is covered, and recent work is included where it matters.</li>
          <li>Citations in the text match the entries in the reference list.</li>
        </ul>
      </Section>

      <Section id="recommendation" title="8. Your recommendation">
        <p>Choose one recommendation and give a short reason for it in your report:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Accept</strong> — the manuscript is ready to publish, with at most trivial corrections.</li>
          <li><strong>Minor revision</strong> — the work is sound, but needs small, clearly defined changes.</li>
          <li><strong>Major revision</strong> — the work has promise, but needs substantial changes and a second review.</li>
          <li><strong>Reject</strong> — the work has a fundamental problem that revision cannot fix, or it does not fit the journal.</li>
        </ul>
        <p>If you are unsure between two recommendations, say so in your confidential comments to the editor and explain what would settle it.</p>
      </Section>
    </ResourcePage>
  );
}
