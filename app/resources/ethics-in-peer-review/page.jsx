import { ResourcePage, Section } from "../_shared";

export default function EthicsInPeerReviewPage() {
  const toc = [
        { id: "confidentiality", label: "Confidentiality" },
        { id: "conflict", label: "Conflicts of interest" },
        { id: "bias", label: "Fairness and bias" },
        { id: "unpublished", label: "Use of unpublished material" },
        { id: "conduct", label: "Conduct and tone" },
        { id: "misconduct", label: "Suspected misconduct" },
        { id: "ai", label: "Generative AI in review" },
      ];

  const related = [
        { href: "/guidelines/reviewers", label: "Reviewer Guidelines — the full guide" },
        { href: "/resources/review-checklist", label: "Review Checklist" },
        { href: "/resources/evaluation-form", label: "Evaluation Form" },
        { href: "/resources/plagiarism-and-ethics", label: "Plagiarism and Ethics Policy" },
      ];

  return (
    <ResourcePage eyebrow="For Reviewers" title="Ethics in Peer Review" intro="The ethical rules that every Journivo reviewer must follow. Peer review only works when authors trust that their work will be judged fairly, in confidence, and on its merits alone." toc={toc} related={related}>
      <Section id="confidentiality" title="1. Confidentiality">
        <p>A manuscript under review is confidential. Do not share it, copy it, discuss it with colleagues, or show it to anyone else without the editor's permission. Do not contact the authors directly — all communication goes through the editor.</p>
        <p>Delete or securely dispose of the manuscript and your notes when the review is complete, and do not keep copies for your own use.</p>
      </Section>

      <Section id="conflict" title="2. Conflicts of interest">
        <p>Decline the review, or tell the editor immediately, if you have any of the following:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>A personal relationship with any of the authors — as a friend, family member, colleague in the same department, or recent collaborator.</li>
          <li>A professional rivalry or dispute with any of the authors that could affect your judgement.</li>
          <li>A financial interest in the outcome of the research, such as shares in a company, a patent, or paid consultancy connected to the work.</li>
          <li>You have reviewed the same manuscript for another journal, or you are working on closely related research that has not yet been published.</li>
        </ul>
        <p>When in doubt, disclose the connection to the editor and let the editor decide. Disclosing a possible conflict is never held against a reviewer.</p>
      </Section>

      <Section id="bias" title="3. Fairness and bias">
        <p>Judge the manuscript on its scholarly merit alone. Do not let the authors' identity, institution, country, gender, language or reputation influence your judgement — and remember that in double blind review you should not know who the authors are in the first place.</p>
        <p>Do not recommend rejection because the findings disagree with your own views, and do not recommend acceptance because you know or admire the authors. If a manuscript challenges your position, that is a reason to read it more carefully, not less.</p>
      </Section>

      <Section id="unpublished" title="4. Use of unpublished material">
        <p>Ideas, data and methods in a manuscript under review belong to the authors until they are published. You must not use them in your own research, teaching or writing, cite them, or pass them to anyone else. If a manuscript gives you an idea for your own work, wait until the work is published and cite it properly.</p>
      </Section>

      <Section id="conduct" title="5. Conduct and tone">
        <ul className="list-disc space-y-2 pl-5">
          <li>Write comments that are honest, specific and respectful. Criticise the work, never the person.</li>
          <li>Do not use the review to promote your own work, or to insist that the authors cite your papers unless those citations are genuinely needed.</li>
          <li>Do not make the review conditional on the authors accepting your views. Your role is to advise the editor, not to rewrite the paper.</li>
          <li>Keep your language professional throughout, even when the manuscript has serious problems.</li>
        </ul>
      </Section>

      <Section id="misconduct" title="6. Suspected misconduct">
        <p>If you suspect plagiarism, fabricated or manipulated data, duplicate publication, or any other form of misconduct, do not investigate the authors yourself and do not accuse them in your comments to the authors. Raise the concern in your confidential comments to the editor, with the evidence you noticed, and let the editorial office handle the investigation.</p>
      </Section>

      <Section id="ai" title="7. Generative AI in review">
        <ul className="list-disc space-y-2 pl-5">
          <li>Do not upload the manuscript, or any part of it, to a generative AI tool or any other external service. Doing so would break confidentiality and hand unpublished work to a third party.</li>
          <li>You may use a spellchecker or similar tool on your own review text, but the judgement in the review must be your own.</li>
          <li>If you have used any AI assistance in preparing your report, say so in your confidential comments to the editor.</li>
        </ul>
      </Section>
    </ResourcePage>
  );
}
