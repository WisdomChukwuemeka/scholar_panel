import { ResourcePage, Section } from "../_shared";

export default function AcknowledgementGuidelinesPage() {
  const toc = [
        { id: "who", label: "Who to acknowledge" },
        { id: "funding", label: "Funding statements" },
        { id: "wording", label: "How to write it" },
        { id: "placement", label: "Where it goes" },
        { id: "not", label: "What not to include" },
      ];

  const related = [
        { href: "/resources/manuscript-template", label: "Manuscript Template" },
        { href: "/resources/submission-guidelines", label: "Submission Guidelines" },
        { href: "/resources/conflict-of-interest-form", label: "Conflict of Interest Form" },
      ];

  return (
    <ResourcePage eyebrow="Tools and Templates" title="Acknowledgement Guidelines" intro="Who to thank, how to write a funding statement, and what belongs in the acknowledgements rather than in the author list." toc={toc} related={related}>
      <Section id="who" title="1. Who to acknowledge">
        <p>Acknowledge people and organisations that helped the work but did not meet the standard for authorship. This includes:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Funders</strong> — every organisation that funded the research, with grant numbers where they exist.</li>
          <li><strong>Technical help</strong> — people who collected data, ran analyses, built instruments or provided technical support.</li>
          <li><strong>Advice</strong> — colleagues who read drafts, gave useful criticism, or shared data or materials.</li>
          <li><strong>Institutions</strong> — a department, laboratory or library that provided facilities or access.</li>
          <li><strong>Participants</strong> — where appropriate, the people who took part in the study.</li>
        </ul>
        <p>Only acknowledge a person by name if they have agreed to be named. Ask first — being thanked in print is a public association with the work, and not everyone wants it.</p>
      </Section>

      <Section id="funding" title="2. Funding statements">
        <p>Give the full name of each funder and the grant number, so the funding can be verified. Examples:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>“This work was supported by the [Funder Name] under grant [number].”</li>
          <li>“This research received no specific grant from any funding agency in the public, commercial or not-for-profit sectors.”</li>
          <li>“Author A was supported by a [Funder Name] fellowship [number]. The funders had no role in the design, analysis or writing of the study.”</li>
        </ul>
        <p>If a funder had a role in the study — for example, in designing it or deciding to publish — say so honestly. If the funder had no role, say that too.</p>
      </Section>

      <Section id="wording" title="3. How to write it">
        <ul className="list-disc space-y-2 pl-5">
          <li>Keep it short — a few sentences, or a short paragraph.</li>
          <li>Name people and organisations correctly, with their full names.</li>
          <li>Be specific about what each person did: “We thank Dr X for advice on the statistical analysis” is better than “We thank Dr X”.</li>
          <li>Write in the same tone as the rest of the paper — professional and straightforward.</li>
        </ul>
      </Section>

      <Section id="placement" title="4. Where it goes">
        <p>Place the acknowledgements after the conclusion and before the references. In a double blind submission, keep the acknowledgements on the title page, not in the main manuscript file, so the authors' identities are not revealed to reviewers. The acknowledgements are added back into the manuscript when it is accepted.</p>
      </Section>

      <Section id="not" title="5. What not to include">
        <ul className="list-disc space-y-2 pl-5">
          <li>Do not use the acknowledgements to add authors. If someone contributed enough to be an author, list them as an author and explain their contribution.</li>
          <li>Do not thank reviewers or editors by name — peer review is anonymous, and thanking a reviewer would identify them.</li>
          <li>Do not include personal dedications, jokes or private messages. Acknowledgements are part of the published record.</li>
          <li>Do not acknowledge a funder or organisation that did not support the work.</li>
        </ul>
      </Section>
    </ResourcePage>
  );
}
