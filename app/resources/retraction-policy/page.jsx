import { ResourcePage, Section } from "../_shared";

export default function RetractionPolicyPage() {
  const toc = [
        { id: "difference", label: "Correction, retraction or expression of concern" },
        { id: "when", label: "When a retraction is needed" },
        { id: "process", label: "How it works" },
        { id: "notice", label: "What the notice says" },
        { id: "raising", label: "Raising a concern" },
      ];

  const related = [
        { href: "/resources/plagiarism-and-ethics", label: "Plagiarism and Ethics Policy" },
        { href: "/resources/copyright-and-licensing", label: "Copyright and Licensing" },
        { href: "/resources/editorial-ethical-standards", label: "Ethical Standards for Editors" },
        { href: "/resources/open-access", label: "Open Access Policy" },
      ];

  return (
    <ResourcePage eyebrow="Open Access and Policies" title="Retraction Policy" intro="When Journivo corrects or retracts a published article, how the decision is made, and what readers see. The scholarly record must be reliable, and correcting it openly is part of keeping it that way." toc={toc} related={related}>
      <Section id="difference" title="1. Correction, retraction or expression of concern">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Correction</strong> — for an honest error that does not change the findings: a wrong figure label, a misspelled name, a missing acknowledgement. A correction notice is published and linked to the article, and the article itself is corrected.</li>
          <li><strong>Retraction</strong> — for a serious problem that undermines the findings or the integrity of the work: plagiarism, fabricated data, duplicate publication, or a major error that invalidates the conclusions. The article stays online, clearly marked as retracted, so the record is not hidden.</li>
          <li><strong>Expression of concern</strong> — published while an investigation is under way, to warn readers that the reliability of an article is in question. It is replaced by a correction, a retraction, or a statement clearing the article once the investigation ends.</li>
        </ul>
      </Section>

      <Section id="when" title="2. When a retraction is needed">
        <p>Journivo will retract an article when:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Plagiarism or duplicate publication is confirmed.</li>
          <li>Data or results are found to have been fabricated, falsified or manipulated.</li>
          <li>A major error is found that invalidates the findings.</li>
          <li>The research was carried out without the required ethics approval.</li>
          <li>Authorship was misrepresented in a serious way, for example by listing someone who did not contribute, or omitting someone who did.</li>
        </ul>
        <p>A retraction is not a punishment. It is a correction to the scholarly record, and it applies to the article, not to the authors as people.</p>
      </Section>

      <Section id="process" title="3. How it works">
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>A concern is raised</strong> — by a reader, a reviewer, an author, or the editorial office itself.</li>
          <li><strong>Initial assessment</strong> — the editor decides whether the concern is credible and serious enough to investigate.</li>
          <li><strong>Investigation</strong> — the authors are contacted and asked for an explanation and, where needed, for the raw data or original materials. The investigation is kept confidential while it runs.</li>
          <li><strong>Decision</strong> — the editor decides, on the evidence, whether a correction, a retraction, an expression of concern, or no action is needed. The authors are told the outcome before anything is published.</li>
          <li><strong>Publication of the notice</strong> — the notice is published, linked to the article, and the article is marked accordingly. Indexing services are notified where applicable.</li>
        </ol>
        <p>Authors are always given a chance to respond before a decision is made, and may appeal a decision by providing evidence to the editorial office.</p>
      </Section>

      <Section id="notice" title="4. What the notice says">
        <p>A retraction notice states which article is retracted, why, who requested the retraction, and whether the authors agree or disagree. It is written plainly, so that any reader can understand what happened and why the article should no longer be relied on.</p>
        <p>The original article remains available online, with a clear retraction watermark and a link to the notice. Removing the article entirely would hide the record; marking it openly corrects it.</p>
      </Section>

      <Section id="raising" title="5. Raising a concern">
        <p>Anyone who believes a published article has a problem should contact the editorial office at wisdomchukwuemeka97@gmail.com, giving the article details and the evidence for the concern. Concerns are handled confidentially, and the person who raises one will be told the outcome where possible.</p>
      </Section>
    </ResourcePage>
  );
}
