import { ResourcePage, Section } from "../_shared";

export default function DecisionLetterTemplatesPage() {
  const toc = [
        { id: "every-letter", label: "What every decision letter must contain" },
        { id: "accept", label: "Accept" },
        { id: "minor", label: "Minor revision" },
        { id: "major", label: "Major revision" },
        { id: "reject", label: "Reject" },
      ];

  const related = [
        { href: "/guidelines/editors", label: "Editorial Guidelines — the full guide" },
        { href: "/resources/editorial-policies", label: "Editorial Policies" },
        { href: "/resources/editorial-best-practices", label: "Best Practices for Editors" },
        { href: "/resources/reviewer-guidelines", label: "Reviewer Guidelines (overview)" },
      ];

  return (
    <ResourcePage eyebrow="For Editors" title="Decision Letter Templates" intro="Outlines and example wording for the four decision letters Journivo editors send. Adapt the wording to the manuscript and the reviewers' reports — a decision letter should always sound as if it was written for this paper, not copied from a template." toc={toc} related={related}>
      <Section id="every-letter" title="1. What every decision letter must contain">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>The decision</strong> — stated clearly in the first paragraph, so the author does not have to search for it.</li>
          <li><strong>The reasons</strong> — a short summary of why the decision was made, in the editor's own words.</li>
          <li><strong>The reviewers' comments</strong> — attached in full, or summarised fairly where a comment needs editing for tone.</li>
          <li><strong>What happens next</strong> — what the author should do, and by when, for each type of decision.</li>
          <li><strong>A respectful tone</strong> — even a rejection should leave the author able to improve the work and submit elsewhere.</li>
        </ul>
        <p>Never copy reviewer comments into a letter without reading them first. Remove personal remarks and summarise anything that is rude or unprofessional.</p>
      </Section>

      <Section id="accept" title="2. Accept">
        <p>Use when the manuscript is ready for publication, with at most trivial corrections such as typos or formatting fixes.</p>
        <p><em>Example wording:</em> “We are pleased to inform you that your manuscript has been accepted for publication in Journivo. The reviewers found the work original, sound and clearly written. Before publication, please attend to the small corrections listed below and return the final files by [date]. Thank you for choosing Journivo.”</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>List any final corrections clearly, with page and line numbers.</li>
          <li>Give a deadline for returning the final files.</li>
          <li>Explain the next steps: copyediting, proofing and publication.</li>
        </ul>
      </Section>

      <Section id="minor" title="3. Minor revision">
        <p>Use when the work is sound but needs small, clearly defined changes — a clarification, an extra reference, a corrected figure, a tightened conclusion.</p>
        <p><em>Example wording:</em> “The reviewers and I found your manuscript a valuable contribution, and we would like to invite you to revise it. The changes requested are listed below. Please return the revised manuscript, together with a point by point response to each comment, by [date].”</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Separate the changes that are required from those that are suggestions.</li>
          <li>Give a realistic deadline for the revision.</li>
          <li>Say whether the revised manuscript will be reviewed again — for minor revisions, usually not.</li>
        </ul>
      </Section>

      <Section id="major" title="4. Major revision">
        <p>Use when the work has promise but needs substantial changes — reanalysis, a restructured argument, additional evidence, or a clearer account of the methods.</p>
        <p><em>Example wording:</em> “The reviewers and I agree that your manuscript addresses an important question, but that substantial revision is needed before it can be considered for publication. The main issues are listed below. Please return a revised manuscript with a point by point response to each comment by [date]. The revised manuscript will be sent for further review.”</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Name the main issues plainly — the author should know exactly what has to change.</li>
          <li>Give a longer deadline than for a minor revision.</li>
          <li>Say clearly that the revised manuscript will be reviewed again, and that revision does not guarantee acceptance.</li>
        </ul>
      </Section>

      <Section id="reject" title="5. Reject">
        <p>Use when the manuscript has a fundamental problem that revision cannot fix, or when it does not fit the journal. A rejection should be honest, specific and kind.</p>
        <p><em>Example wording:</em> “Thank you for submitting your manuscript to Journivo. After careful consideration of the reviewers' reports, I regret that we are unable to publish it. The main reasons are listed below. I hope the reviewers' comments are useful as you develop the work further, and I wish you well in finding a suitable home for it.”</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Give the real reasons — a vague rejection helps no one.</li>
          <li>Keep the tone respectful. The author has spent months on this work.</li>
          <li>Do not invite resubmission of the same manuscript unless you genuinely mean it. If a different version of the work might fit in future, say so plainly.</li>
        </ul>
      </Section>
    </ResourcePage>
  );
}
