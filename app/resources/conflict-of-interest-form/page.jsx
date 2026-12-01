import { ResourcePage, Section } from "../_shared";

export default function ConflictOfInterestFormPage() {
  const toc = [
        { id: "what", label: "What is a conflict of interest" },
        { id: "who", label: "Who must declare" },
        { id: "when", label: "When to declare" },
        { id: "how", label: "How to declare" },
        { id: "reviewers-editors", label: "Reviewers and editors" },
        { id: "undisclosed", label: "If a conflict is not disclosed" },
      ];

  const related = [
        { href: "/resources/submission-guidelines", label: "Submission Guidelines" },
        { href: "/resources/ethics-in-peer-review", label: "Ethics in Peer Review" },
        { href: "/resources/editorial-ethical-standards", label: "Ethical Standards for Editors" },
        { href: "/resources/manuscript-template", label: "Manuscript Template" },
      ];

  return (
    <ResourcePage eyebrow="Tools and Templates" title="Conflict of Interest Form" intro="What counts as a conflict of interest, who must declare one, and how to make the declaration. A declared conflict is not a problem — an undisclosed one is." toc={toc} related={related}>
      <Section id="what" title="1. What is a conflict of interest">
        <p>A conflict of interest is any financial, personal or professional relationship that could be seen to influence — or to have influenced — the work, its evaluation, or its publication. It does not mean wrongdoing. It means the relationship exists and should be known, so that readers and editors can judge the work with full information.</p>
        <p>Conflicts include:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Financial</strong> — funding from a company with an interest in the results; shares, patents or paid consultancy connected to the work; employment by an organisation that stands to gain from the findings.</li>
          <li><strong>Personal</strong> — a close relationship with a coauthor, reviewer or editor; family ties to anyone involved in the work.</li>
          <li><strong>Professional</strong> — a recent collaboration with, or supervision of, another author; a direct rivalry with another research group working on the same question; holding a role in an organisation connected to the research.</li>
          <li><strong>Institutional</strong> — your institution, or an organisation you advise, has a financial or reputational interest in the outcome.</li>
        </ul>
      </Section>

      <Section id="who" title="2. Who must declare">
        <p>Every author of a submitted manuscript must declare any conflict of interest, or state that they have none. Reviewers must declare conflicts when they accept or decline a review. Editors must declare conflicts and step aside from any manuscript where a conflict exists.</p>
      </Section>

      <Section id="when" title="3. When to declare">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>At submission</strong> — include a conflict of interest statement with the manuscript.</li>
          <li><strong>During review</strong> — if a new conflict arises while the manuscript is under review, tell the editorial office at once.</li>
          <li><strong>After publication</strong> — if a conflict comes to light after publication, contact the editorial office so a correction can be published.</li>
        </ul>
      </Section>

      <Section id="how" title="4. How to declare">
        <p>Include a short statement in the manuscript, under the heading “Conflicts of Interest”, before the references. Examples:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>“The authors declare no conflicts of interest.”</li>
          <li>“Author A received funding from [organisation] for this study. Author B holds shares in [company]. The funders had no role in the design, analysis or writing of the study.”</li>
          <li>“Author C is a paid consultant for [organisation]. The remaining authors declare no conflicts of interest.”</li>
        </ul>
        <p>Be specific: name the organisation, the type of relationship, and the person it applies to. A vague statement such as “there may be conflicts” is not enough. If you are unsure whether something counts, declare it and let the editor decide — declaring a possible conflict is never held against an author.</p>
      </Section>

      <Section id="reviewers-editors" title="5. Reviewers and editors">
        <p>Reviewers who have a conflict with a manuscript should decline the review, or tell the handling editor immediately. Editors with a conflict must not handle the manuscript and should have it reassigned to another editor. See Ethics in Peer Review and Ethical Standards for Editors for the full rules.</p>
      </Section>

      <Section id="undisclosed" title="6. If a conflict is not disclosed">
        <p>An undisclosed conflict discovered before publication may lead to rejection of the manuscript. If discovered after publication, it may lead to a correction, or to retraction where the conflict is serious enough to undermine trust in the findings. Authors who are unsure should ask the editorial office — asking first is always the safer choice.</p>
      </Section>
    </ResourcePage>
  );
}
