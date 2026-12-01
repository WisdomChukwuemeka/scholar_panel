import { ResourcePage, Section } from "../_shared";

export default function EditorialEthicalStandardsPage() {
  const toc = [
        { id: "integrity", label: "Integrity and fairness" },
        { id: "confidentiality", label: "Confidentiality" },
        { id: "conflict", label: "Conflicts of interest" },
        { id: "misconduct", label: "Handling misconduct" },
        { id: "authorship", label: "Authorship disputes" },
        { id: "accountability", label: "Accountability" },
      ];

  const related = [
        { href: "/guidelines/editors", label: "Editorial Guidelines — the full guide" },
        { href: "/resources/editorial-policies", label: "Editorial Policies" },
        { href: "/resources/editorial-best-practices", label: "Best Practices for Editors" },
        { href: "/resources/plagiarism-and-ethics", label: "Plagiarism and Ethics Policy" },
        { href: "/resources/retraction-policy", label: "Retraction Policy" },
      ];

  return (
    <ResourcePage eyebrow="For Editors" title="Ethical Standards for Editors" intro="The ethical standards every Journivo editor must uphold. Editors hold the trust of authors, reviewers and readers, and that trust depends on decisions that are honest, fair and free from personal interest." toc={toc} related={related}>
      <Section id="integrity" title="1. Integrity and fairness">
        <p>Treat every manuscript impartially. Decisions must be based solely on scholarly merit and relevance to Journivo's mission — never on the author's race, gender, nationality, institution, beliefs or personal relationship with the editor.</p>
        <p>Do not use your position to favour your own work, your students' work, or work that supports your own views. If you cannot judge a manuscript fairly, step aside and let another editor handle it.</p>
      </Section>

      <Section id="confidentiality" title="2. Confidentiality">
        <p>Manuscripts and reviewer reports are confidential. Do not share manuscript content or reviewer identities outside the editorial process, unless legally required. Do not discuss a manuscript under review with colleagues, and do not use unpublished material from a manuscript in your own work.</p>
      </Section>

      <Section id="conflict" title="3. Conflicts of interest">
        <ul className="list-disc space-y-2 pl-5">
          <li>Do not handle a manuscript if you have a financial, personal or professional conflict with any of the authors — for example, if you are a coauthor, a close collaborator, a supervisor, a family member, or a direct competitor.</li>
          <li>Reassign the manuscript to another editor promptly, without reading further into it than necessary to recognise the conflict.</li>
          <li>Declare any conflict to the editorial office, even if you believe it would not affect your judgement.</li>
        </ul>
      </Section>

      <Section id="misconduct" title="4. Handling misconduct">
        <p>Editors are responsible for addressing ethical concerns such as plagiarism, duplicate submission, fabricated data, image manipulation and improper authorship. When a concern is raised:</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Take it seriously and keep it confidential while it is investigated.</li>
          <li>Ask the authors for an explanation and, where needed, for the raw data or original materials.</li>
          <li>Weigh the evidence fairly and give the authors a chance to respond before deciding.</li>
          <li>Decide proportionately — from correction, to rejection, to retraction, to notifying the authors' institution in serious cases.</li>
          <li>Document every step of the investigation.</li>
        </ol>
        <p>For the full procedure, see the Plagiarism and Ethics Policy and the Retraction Policy.</p>
      </Section>

      <Section id="authorship" title="5. Authorship disputes">
        <p>When authors disagree about who should be listed as an author, or in what order, ask for the facts: who did what, and what was agreed at the start of the project. Journivo follows the principle that authorship requires a substantial contribution to the work. If the authors cannot agree, pause the process and ask the authors' institutions to resolve the dispute — editors should not decide authorship for other people's work.</p>
      </Section>

      <Section id="accountability" title="6. Accountability">
        <p>Editors are accountable for the decisions they make. Keep records, explain your reasoning in decision letters, and accept that authors may appeal. If a mistake is made, correct it openly and promptly — a correction published quickly protects the journal's reputation far better than a mistake left standing.</p>
      </Section>
    </ResourcePage>
  );
}
