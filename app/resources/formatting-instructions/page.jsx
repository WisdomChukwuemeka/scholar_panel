import { ResourcePage, Section } from "../_shared";

export default function FormattingInstructionsPage() {
  const toc = [
        { id: "general", label: "General layout" },
        { id: "headings", label: "Headings" },
        { id: "citations", label: "Citations and references" },
        { id: "figures", label: "Figures and tables" },
        { id: "language", label: "Language and style" },
        { id: "mistakes", label: "Common mistakes" },
      ];

  const related = [
        { href: "/resources/manuscript-template", label: "Manuscript Template" },
        { href: "/resources/submission-guidelines", label: "Submission Guidelines" },
        { href: "/guidelines/author", label: "Author Publishing Guidelines" },
      ];

  return (
    <ResourcePage eyebrow="For Authors" title="Formatting Instructions" intro="The formatting rules for manuscripts submitted to Journivo. Follow them closely: a well formatted manuscript is easier to review, faster to edit, and looks professional when published." toc={toc} related={related}>
      <Section id="general" title="1. General layout">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>File format</strong> — Word (.docx) or PDF.</li>
          <li><strong>Font</strong> — Times New Roman, 12 point, for the main text.</li>
          <li><strong>Spacing</strong> — double spaced throughout the main text, including references.</li>
          <li><strong>Margins</strong> — 1 inch (2.54 cm) on all sides.</li>
          <li><strong>Page size</strong> — A4 or Letter.</li>
          <li><strong>Page numbers</strong> — number every page, starting from the title page.</li>
          <li><strong>Paragraphs</strong> — align text to the left, do not justify, and do not add extra blank lines between paragraphs beyond the double spacing.</li>
        </ul>
      </Section>

      <Section id="headings" title="2. Headings">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>First level</strong> — numbered 1, 2, 3, in bold, on its own line.</li>
          <li><strong>Second level</strong> — numbered 1.1, 1.2, in bold, on its own line.</li>
          <li><strong>Third level</strong> — numbered 1.1.1, in bold italics, on its own line.</li>
          <li>Do not number the abstract, acknowledgements, conflict of interest statement or references, and do not use more than three levels of heading.</li>
        </ul>
      </Section>

      <Section id="citations" title="3. Citations and references">
        <p>Choose one reference style — APA, MLA or Chicago — and use it consistently for every citation and every reference list entry. Do not mix styles.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Cite sources in the text by author and year (or by number, if your chosen style uses numbers), and give the full details in the reference list.</li>
          <li>List references alphabetically by first author's surname, or in citation order if your style requires it.</li>
          <li>Include a DOI or stable link for online sources where one exists.</li>
          <li>Check every reference against the original source: names, years, titles, volume and page numbers must be correct.</li>
        </ul>
      </Section>

      <Section id="figures" title="4. Figures and tables">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Placement</strong> — place each figure or table close to the first place it is mentioned in the text, or collect them at the end of the manuscript and mark their positions clearly in the text.</li>
          <li><strong>Captions</strong> — table captions go above the table; figure captions go below the figure. Captions should be complete enough to understand the figure or table without reading the text.</li>
          <li><strong>Tables</strong> — keep tables simple, with clear column headings and units. Use footnotes below the table for explanations, not inside the cells.</li>
          <li><strong>Figures</strong> — use clear labels and a font size that stays readable at publication size. Supply photographs at high resolution (300 dpi or higher at the size they will appear).</li>
          <li><strong>Colour</strong> — figures may use colour, but make sure they still make sense in black and white, since some readers print in greyscale.</li>
        </ul>
      </Section>

      <Section id="language" title="5. Language and style">
        <ul className="list-disc space-y-2 pl-5">
          <li>Write in clear academic English. If English is not your first language, have the manuscript read by a fluent speaker before submitting.</li>
          <li>Define every abbreviation at first use, and use it consistently afterwards.</li>
          <li>Use SI units unless your field uses another standard.</li>
          <li>Write numbers as numerals for measurements and statistics; spell out a number that begins a sentence.</li>
          <li>Keep sentences clear and direct. Avoid jargon that readers outside your field will not understand, or explain it when you use it.</li>
        </ul>
      </Section>

      <Section id="mistakes" title="6. Common mistakes to avoid">
        <ul className="list-disc space-y-2 pl-5">
          <li>Author names or affiliations left in the main text or in the file properties — Journivo reviews double blind, so remove all identifying information from the manuscript file.</li>
          <li>Mixed reference styles, or references in the list that are never cited in the text.</li>
          <li>Figures with tiny, unreadable labels, or tables pasted in as images.</li>
          <li>An abstract longer than 250 words, or missing keywords.</li>
          <li>Submitting the same manuscript to another journal at the same time — this is not permitted.</li>
        </ul>
      </Section>
    </ResourcePage>
  );
}
