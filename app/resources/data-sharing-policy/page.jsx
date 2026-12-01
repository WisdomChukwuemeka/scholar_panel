import { ResourcePage, Section } from "../_shared";

export default function DataSharingPolicyPage() {
  const toc = [
        { id: "why", label: "Why share data" },
        { id: "what", label: "What to share" },
        { id: "where", label: "Where to share it" },
        { id: "statement", label: "Data availability statement" },
        { id: "privacy", label: "Privacy and sensitive data" },
        { id: "code", label: "Code and materials" },
        { id: "exceptions", label: "When data cannot be shared" },
      ];

  const related = [
        { href: "/resources/manuscript-template", label: "Manuscript Template" },
        { href: "/resources/submission-guidelines", label: "Submission Guidelines" },
        { href: "/resources/conflict-of-interest-form", label: "Conflict of Interest Form" },
        { href: "/resources/open-access", label: "Open Access Policy" },
      ];

  return (
    <ResourcePage eyebrow="Tools and Templates" title="Data Sharing Policy" intro="What Journivo expects authors to share, where to share it, and how to write the data availability statement that appears with every published article." toc={toc} related={related}>
      <Section id="why" title="1. Why share data">
        <p>Sharing the data behind a publication lets other researchers check the findings, build on the work, and reuse the data for new questions. It makes research more transparent, more trustworthy and more useful. Journivo encourages all authors to share their data wherever it is possible and lawful to do so.</p>
      </Section>

      <Section id="what" title="2. What to share">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>The data behind the results</strong> — the datasets used for the analyses reported in the article, in a usable format, with enough documentation for another researcher to understand them.</li>
          <li><strong>Code and analysis scripts</strong> — where the analysis depends on code, share the code that produced the reported results.</li>
          <li><strong>Materials</strong> — questionnaires, interview guides, experimental protocols and similar materials that another researcher would need to repeat the study.</li>
        </ul>
        <p>Share the data in its final, cleaned form — the form used for the analysis — not raw files that only the original researcher can interpret.</p>
      </Section>

      <Section id="where" title="3. Where to share it">
        <ul className="list-disc space-y-2 pl-5">
          <li>Use a recognised public repository where one exists for your field or data type — for example, a subject repository, an institutional repository, or a general repository such as Zenodo.</li>
          <li>Choose a repository that gives the dataset a permanent identifier, such as a DOI, so it can be cited.</li>
          <li>Do not share data only as a supplementary file attached to the article. Repositories preserve data properly and make it findable.</li>
          <li>Cite the dataset in your reference list, with its DOI, so that the data itself receives credit.</li>
        </ul>
      </Section>

      <Section id="statement" title="4. Data availability statement">
        <p>Every article must include a data availability statement, placed before the references. Examples:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>“The data supporting this study are openly available in Zenodo at [DOI].”</li>
          <li>“The data supporting this study are available from the corresponding author on reasonable request.”</li>
          <li>“This study did not generate new data. All data analysed are available in the cited sources.”</li>
        </ul>
      </Section>

      <Section id="privacy" title="5. Privacy and sensitive data">
        <p>Data about people must be anonymised before sharing, so that no individual can be identified. Remove names, addresses, dates of birth and any other identifying details, and check that combinations of variables cannot identify someone indirectly.</p>
        <p>Where data cannot be anonymised — for example, interview recordings, or data about a small or vulnerable group — do not share it openly. Explain the restriction in the data availability statement, and say how qualified researchers can request access under appropriate safeguards.</p>
        <p>Always follow the consent given by participants, and the requirements of the ethics approval for the study. Consent to take part in research is not the same as consent to share identifiable data.</p>
      </Section>

      <Section id="code" title="6. Code and materials">
        <p>Where the analysis depends on code, share the code in a public repository with a clear licence and a short readme explaining how to run it. The same applies to study materials such as questionnaires and protocols: share them, or explain where they can be obtained.</p>
      </Section>

      <Section id="exceptions" title="7. When data cannot be shared">
        <p>Some data cannot be shared: data owned by a third party, data under a confidentiality agreement, commercially sensitive data, or data that would identify participants. In these cases, say so in the data availability statement and give the reason. The editorial office may ask for evidence of the restriction. Data that cannot be shared openly should still be available to editors and reviewers on request, where lawful, so the work can be properly evaluated.</p>
      </Section>
    </ResourcePage>
  );
}
