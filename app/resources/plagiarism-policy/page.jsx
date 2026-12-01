import { ResourcePage, Section } from "../_shared";

export default function PlagiarismPolicyPage() {
  const toc = [
        { id: "what", label: "What counts as plagiarism" },
        { id: "screening", label: "Similarity screening" },
        { id: "self", label: "Self plagiarism and duplicate submission" },
        { id: "ai", label: "Generative AI" },
        { id: "consequences", label: "What happens if plagiarism is found" },
        { id: "staying-safe", label: "How to stay safe" },
      ];

  const related = [
        { href: "/resources/plagiarism-and-ethics", label: "Plagiarism and Ethics Policy — the full policy" },
        { href: "/resources/retraction-policy", label: "Retraction Policy" },
        { href: "/resources/ethics-in-peer-review", label: "Ethics in Peer Review" },
        { href: "/resources/submission-guidelines", label: "Submission Guidelines" },
      ];

  return (
    <ResourcePage eyebrow="For Authors" title="Plagiarism Policy" intro="A short summary of what Journivo counts as plagiarism, how manuscripts are checked, and what happens when a problem is found. The full policy, with definitions, procedures and sanctions, is the Plagiarism and Ethics Policy." toc={toc} related={related}>
      <Section id="what" title="1. What counts as plagiarism">
        <p>Plagiarism is using another person's ideas, words, data or images without proper attribution. It includes:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Copying text</strong> — reproducing another author's words without quotation marks and a citation.</li>
          <li><strong>Unattributed paraphrase</strong> — rewriting another author's ideas in your own words without citing the source.</li>
          <li><strong>Using data or images</strong> — presenting another person's data, figures or photographs as your own.</li>
          <li><strong>Fabrication and falsification</strong> — inventing data or results, or manipulating data or images so they misrepresent the findings.</li>
        </ul>
        <p>All authors are responsible for the originality of the work they submit, including any part written by a coauthor.</p>
      </Section>

      <Section id="screening" title="2. Similarity screening">
        <p>Every manuscript submitted to Journivo is checked with similarity detection software. Editors read the similarity report in context — a high match does not automatically mean plagiarism, and a low match does not guarantee originality.</p>
        <p>As a guide, an overall similarity above 15 to 20 percent, or a large match with a single source, triggers a closer manual investigation by the handling editor.</p>
      </Section>

      <Section id="self" title="3. Self plagiarism and duplicate submission">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Text recycling</strong> — reusing your own previously published words without disclosure is not acceptable. Disclose any reuse, and cite the original publication.</li>
          <li><strong>Conference papers</strong> — a conference paper expanded into a journal article must cite the original conference paper.</li>
          <li><strong>Preprints</strong> — posting a preprint is allowed, but the preprint must be cited in the submission.</li>
          <li><strong>Duplicate submission</strong> — a manuscript must not be submitted to more than one journal at the same time.</li>
        </ul>
      </Section>

      <Section id="ai" title="4. Generative AI">
        <ul className="list-disc space-y-2 pl-5">
          <li>AI tools may assist with grammar and clarity only.</li>
          <li>Any use of generative AI must be disclosed in the manuscript.</li>
          <li>AI tools must not generate ideas, data or conclusions.</li>
          <li>AI systems cannot be listed as authors.</li>
        </ul>
      </Section>

      <Section id="consequences" title="5. What happens if plagiarism is found">
        <p>If plagiarism or another integrity problem is found before publication, the manuscript may be rejected. If it is found after publication, the article may be corrected or retracted, and the authors' institutions may be informed. Serious or repeated misconduct can lead to a ban on future submissions to Journivo.</p>
        <p>Authors are always given a chance to respond before a decision is made, and may appeal a decision by providing evidence and justification to the editorial office.</p>
      </Section>

      <Section id="staying-safe" title="6. How to stay safe">
        <ul className="list-disc space-y-2 pl-5">
          <li>Put quotation marks around any words you copy, and cite the source.</li>
          <li>Cite the source even when you paraphrase an idea in your own words.</li>
          <li>Keep careful notes of where every idea, quotation and figure came from while you write.</li>
          <li>Get permission before reusing a figure or table from another publication.</li>
          <li>If you are unsure whether something needs a citation, cite it — it is always the safer choice.</li>
        </ul>
      </Section>
    </ResourcePage>
  );
}
