import { ResourcePage, Section } from "../_shared";

export default function CopyrightAndLicensingPage() {
  const toc = [
        { id: "ownership", label: "Who owns the work" },
        { id: "licence", label: "The licence we use" },
        { id: "authors", label: "What authors may do" },
        { id: "readers", label: "What readers may do" },
        { id: "third party", label: "Third party material" },
        { id: "changes", label: "After publication" },
      ];

  const related = [
        { href: "/resources/open-access", label: "Open Access Policy" },
        { href: "/resources/retraction-policy", label: "Retraction Policy" },
        { href: "/resources/data-sharing-policy", label: "Data Sharing Policy" },
        { href: "/resources/submission-guidelines", label: "Submission Guidelines" },
      ];

  return (
    <ResourcePage eyebrow="Open Access and Policies" title="Copyright and Licensing" intro="Who owns the work published in Journivo, what readers may do with it, and what authors need to check before they reuse other people's material." toc={toc} related={related}>
      <Section id="ownership" title="1. Who owns the work">
        <p>Authors retain copyright in their work. When a manuscript is accepted, the authors grant Journivo a nonexclusive licence to publish the article, and to distribute it as part of the journal. Because the licence is nonexclusive, authors keep the right to use and share their own work as described below.</p>
      </Section>

      <Section id="licence" title="2. The licence we use">
        <p>Journivo publishes under a Creative Commons licence, typically CC BY 4.0, unless otherwise stated on the article. Under CC BY 4.0, anyone may share and adapt the work, including for commercial purposes, provided they give appropriate credit to the authors, link to the licence, and say whether changes were made.</p>
        <p>The licence is shown on the article page. If a different licence applies to a particular article — for example, where a funder or a third party rights holder requires it — that licence is stated on the article instead.</p>
      </Section>

      <Section id="authors" title="3. What authors may do">
        <ul className="list-disc space-y-2 pl-5">
          <li>Share the published version on a personal website, an institutional repository, or a subject repository.</li>
          <li>Share the work on social media and with colleagues.</li>
          <li>Use the work in teaching, in a thesis, or in a later book or article, with a citation to the published version.</li>
          <li>Post a preprint of the manuscript before or after publication, citing the published version once it appears.</li>
        </ul>
        <p>There is no embargo period on sharing accepted manuscripts.</p>
      </Section>

      <Section id="readers" title="4. What readers may do">
        <p>Readers may read, download, share and reuse published articles in line with the Creative Commons licence on the article. The main conditions are:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Give proper credit to the authors and to Journivo.</li>
          <li>Link to the licence and to the published article.</li>
          <li>Say if the work has been changed.</li>
          <li>Do not suggest that the authors endorse your use of the work.</li>
        </ul>
        <p>Educational reuse — in courses, workshops and teaching materials — and research reuse, including citation and meta analysis, are both allowed under the licence.</p>
      </Section>

      <Section id="third party" title="5. Third party material">
        <p>If your manuscript includes a figure, table, photograph, long quotation or other material that someone else owns, you must get written permission from the rights holder before publication, and include a credit line with the material. This applies even when the material is freely available online — availability is not the same as permission.</p>
        <p>Keep copies of all permissions and send them to the editorial office with the final manuscript files. If permission cannot be obtained, remove the material or replace it with your own original version.</p>
      </Section>

      <Section id="changes" title="6. After publication">
        <p>If an error is found after publication, or if the licence needs to change for legal reasons, the article page is updated and, where the change is significant, a correction notice is published. See the Retraction Policy for how corrections and retractions are handled.</p>
      </Section>
    </ResourcePage>
  );
}
