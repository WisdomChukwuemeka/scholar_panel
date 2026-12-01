import { ResourcePage, Section } from "../_shared";

export default function EditorialBestPracticesPage() {
  const toc = [
        { id: "reviewers", label: "Choosing and managing reviewers" },
        { id: "timelines", label: "Keeping to timelines" },
        { id: "authors", label: "Communicating with authors" },
        { id: "disagreement", label: "When reviewers disagree" },
        { id: "records", label: "Keeping records" },
        { id: "growth", label: "Learning and improving" },
      ];

  const related = [
        { href: "/guidelines/editors", label: "Editorial Guidelines — the full guide" },
        { href: "/resources/editorial-policies", label: "Editorial Policies" },
        { href: "/resources/editorial-ethical-standards", label: "Ethical Standards for Editors" },
        { href: "/resources/decision-letter-templates", label: "Decision Letter Templates" },
      ];

  return (
    <ResourcePage eyebrow="For Editors" title="Best Practices for Editors" intro="Practical guidance for Journivo editors on running a smooth, fair and timely editorial process — from choosing reviewers to writing decision letters that authors can act on." toc={toc} related={related}>
      <Section id="reviewers" title="1. Choosing and managing reviewers">
        <ul className="list-disc space-y-2 pl-5">
          <li>Invite reviewers whose expertise matches the manuscript's topic and methods — not simply the most available names.</li>
          <li>Invite more reviewers than you need, since some will decline or be too busy.</li>
          <li>Check for conflicts of interest before inviting, and respect a reviewer's decision to decline.</li>
          <li>Give reviewers clear instructions, a deadline, and the evaluation criteria they should use.</li>
          <li>Thank reviewers for their work. A short note of thanks costs nothing and keeps good reviewers willing to help again.</li>
        </ul>
      </Section>

      <Section id="timelines" title="2. Keeping to timelines">
        <ul className="list-disc space-y-2 pl-5">
          <li>Set a clear deadline when you invite a reviewer — normally 2 to 4 weeks.</li>
          <li>Send a polite reminder a few days before the deadline, and follow up promptly if it passes.</li>
          <li>If a reviewer withdraws late, invite a replacement at once rather than waiting.</li>
          <li>Keep authors informed if a delay is unavoidable. Silence is the most common source of author frustration.</li>
        </ul>
      </Section>

      <Section id="authors" title="3. Communicating with authors">
        <ul className="list-disc space-y-2 pl-5">
          <li>Write decision letters in plain, respectful language. State the decision first, then the reasons.</li>
          <li>Separate what must be changed from what is a suggestion. Authors should be able to tell which comments are conditions of acceptance.</li>
          <li>Do not copy reviewer comments into a decision letter without reading them first. Remove any comment that is rude, personal or unprofessional, and summarise it fairly instead.</li>
          <li>When you ask for a revision, give a realistic deadline and say what the revised manuscript should include — including a point by point response to the reviewers.</li>
        </ul>
      </Section>

      <Section id="disagreement" title="4. When reviewers disagree">
        <ul className="list-disc space-y-2 pl-5">
          <li>Read the manuscript yourself before deciding whose view to follow. An editor who has not read the paper cannot resolve a disagreement fairly.</li>
          <li>Consider inviting a third reviewer for an independent view, especially when the disagreement turns on a technical question.</li>
          <li>Explain in the decision letter how the disagreement was handled, so the authors understand the reasoning.</li>
        </ul>
      </Section>

      <Section id="records" title="5. Keeping records">
        <ul className="list-disc space-y-2 pl-5">
          <li>Keep a record of every decision, who made it, and the reasons given.</li>
          <li>Keep reviewer identities confidential, and store reports securely.</li>
          <li>Record any conflicts of interest declared, and how they were handled.</li>
        </ul>
      </Section>

      <Section id="growth" title="6. Learning and improving">
        <ul className="list-disc space-y-2 pl-5">
          <li>Ask authors and reviewers for feedback on the editorial process, and act on what you hear.</li>
          <li>Keep up with developments in publishing ethics and peer review practice.</li>
          <li>Share what works with other editors, and learn from decisions that did not go well.</li>
        </ul>
      </Section>
    </ResourcePage>
  );
}
