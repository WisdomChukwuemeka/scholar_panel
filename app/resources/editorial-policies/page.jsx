import { ResourcePage, Section } from "../_shared";

export default function EditorialPoliciesPage() {
  const toc = [
        { id: "role", label: "The role of editors" },
        { id: "process", label: "The decision process" },
        { id: "decisions", label: "Types of decision" },
        { id: "appeals", label: "Appeals" },
        { id: "transparency", label: "Transparency and accountability" },
      ];

  const related = [
        { href: "/guidelines/editors", label: "Editorial Guidelines — the full guide" },
        { href: "/resources/editorial-best-practices", label: "Best Practices for Editors" },
        { href: "/resources/editorial-ethical-standards", label: "Ethical Standards for Editors" },
        { href: "/resources/decision-letter-templates", label: "Decision Letter Templates" },
        { href: "/resources/retraction-policy", label: "Retraction Policy" },
      ];

  return (
    <ResourcePage eyebrow="For Editors" title="Editorial Policies" intro="How editorial decisions are made at Journivo — from the first screening of a manuscript to the final decision letter. This page summarises the process; the full Editorial Guidelines set out the standards every editor is expected to meet." toc={toc} related={related}>
      <Section id="role" title="1. The role of editors">
        <p>Editors are responsible for the integrity, fairness and quality of everything Journivo publishes. They decide which manuscripts go to review, choose reviewers, weigh the reviewers' reports, and make the final decision. Every decision must be based on scholarly merit and relevance to the journal's mission — never on the author's identity, institution or personal connection to the editor.</p>
      </Section>

      <Section id="process" title="2. The decision process">
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>Initial screening.</strong> The editorial office checks that the manuscript is complete, in scope and correctly formatted, and runs a similarity screening. Manuscripts that fail the basic checks, or that fall outside the journal's scope, are returned without review.</li>
          <li><strong>Editor assignment.</strong> A handling editor is assigned. If the editor has a conflict of interest with the manuscript, it is reassigned to another editor without delay.</li>
          <li><strong>Reviewer selection.</strong> The editor invites qualified, impartial reviewers with expertise in the subject, and checks that the double blind process is preserved.</li>
          <li><strong>Peer review.</strong> Reviewers evaluate the manuscript and return reports, normally within 2 to 4 weeks. The editor monitors the timeline and sends reminders where needed.</li>
          <li><strong>Decision.</strong> The editor weighs the reviewers' reports, the originality of the work and its fit with journal standards, and issues a decision with clear, respectful reasons.</li>
          <li><strong>Communication.</strong> The decision letter goes to the authors with the reviewers' comments. Where revision is requested, the authors return a revised manuscript with a point by point response to every comment.</li>
        </ol>
      </Section>

      <Section id="decisions" title="3. Types of decision">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Accept</strong> — the manuscript is ready for publication, with at most trivial corrections.</li>
          <li><strong>Minor revision</strong> — small, clearly defined changes are needed before acceptance.</li>
          <li><strong>Major revision</strong> — substantial changes are needed, and the revised manuscript will be reviewed again.</li>
          <li><strong>Reject</strong> — the manuscript should not be published in Journivo.</li>
        </ul>
        <p>When reviewers disagree, the editor may invite an additional reviewer, or make a decision based on the balance of the reports and their own reading of the manuscript. The editor's judgement, explained clearly in the decision letter, is final unless an appeal is upheld.</p>
      </Section>

      <Section id="appeals" title="4. Appeals">
        <p>Authors who believe a decision was unfair may appeal to the editorial office, giving evidence and a clear explanation of the grounds for the appeal. Appeals are considered by an editor who was not involved in the original decision. A successful appeal normally leads to a fresh review, not to automatic acceptance.</p>
      </Section>

      <Section id="transparency" title="5. Transparency and accountability">
        <p>Editorial policies and decisions should be transparent. Any change to a policy is communicated clearly to authors, reviewers and the academic community. Editors keep records of the decisions they make, so that the process can be reviewed and improved.</p>
      </Section>
    </ResourcePage>
  );
}
