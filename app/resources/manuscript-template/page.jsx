import { ResourcePage, Section } from "../_shared";

export default function ManuscriptTemplatePage() {
  const toc = [
        { id: "structure", label: "Required structure" },
        { id: "title-page", label: "Title page" },
        { id: "abstract", label: "Abstract and keywords" },
        { id: "main-text", label: "Main text and headings" },
        { id: "figures", label: "Figures and tables" },
        { id: "references", label: "References" },
        { id: "checklist", label: "Presubmission checklist" },
      ];

  const related = [
        { href: "/resources/submission-guidelines", label: "Submission Guidelines" },
        { href: "/resources/formatting-instructions", label: "Formatting Instructions" },
        { href: "/resources/cover-letter", label: "Cover Letter Template" },
        { href: "/guidelines/author", label: "Author Publishing Guidelines" },
      ];

  return (
    <ResourcePage eyebrow="For Authors" title="Manuscript Template" intro="Use this structure when preparing a manuscript for Journivo. A manuscript that follows this template moves through screening and peer review faster, because editors and reviewers can find every part of the work where they expect it." toc={toc} related={related}>
      <Section id="structure" title="1. Required structure">
        <p>Every manuscript submitted to Journivo should contain the following parts, in this order:</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>Title page</strong> — title, authors, affiliations, corresponding author.</li>
          <li><strong>Abstract</strong> — 150 to 250 words, followed by 4 to 6 keywords.</li>
          <li><strong>Introduction</strong> — background, problem, purpose and contribution.</li>
          <li><strong>Methods</strong> — design, participants or materials, procedures and analysis, in enough detail for the work to be repeated.</li>
          <li><strong>Results</strong> — findings, with figures and tables where they help.</li>
          <li><strong>Discussion</strong> — what the findings mean, their limits, and what should happen next.</li>
          <li><strong>Conclusion</strong> — a short closing statement of the contribution.</li>
          <li><strong>Acknowledgements</strong> — funding and help received (see our Acknowledgement Guidelines).</li>
          <li><strong>Conflict of interest statement</strong> — a declaration from every author.</li>
          <li><strong>References</strong> — complete and consistently formatted.</li>
          <li><strong>Appendices</strong> — only where needed, for extra material that supports the main text.</li>
        </ol>
        <p>Review articles, case studies and commentaries may adapt this structure, but they should still open with an abstract and close with a conclusion and references. If you are unsure whether your article type fits, contact the editorial office before submitting.</p>
      </Section>

      <Section id="title-page" title="2. Title page">
        <p>The title page carries the information that identifies the work and its authors:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Title</strong> — clear, specific and no longer than about 20 words. Avoid abbreviations in the title.</li>
          <li><strong>Authors</strong> — full names in the order agreed by all authors, with each author's affiliation (department, institution, city, country).</li>
          <li><strong>Corresponding author</strong> — one author, with an email address that will remain active during review and after publication.</li>
          <li><strong>Short running title</strong> — optional, no more than about 50 characters.</li>
          <li><strong>Word count</strong> — of the main text, excluding references, tables and figures.</li>
        </ul>
        <p>Journivo uses double blind peer review, so the main manuscript file must not contain author names, affiliations or acknowledgements. Put all identifying information on the title page only, as a separate file or a separate first page that the editorial office can remove before review.</p>
      </Section>

      <Section id="abstract" title="3. Abstract and keywords">
        <p>The abstract is a complete summary of the work in 150 to 250 words. It should state the purpose, the methods, the main findings and the conclusion, without citations, abbreviations that are not explained, or claims that do not appear in the main text.</p>
        <p>Follow the abstract with 4 to 6 keywords that describe the topic, the method and the field. Good keywords help readers and indexing services find your work.</p>
      </Section>

      <Section id="main-text" title="4. Main text and headings">
        <p>Write in clear academic English, in the third person where possible, and keep sentences short enough to follow easily. Define every abbreviation the first time you use it.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Headings</strong> — use no more than three levels. Main headings are numbered (1, 2, 3), subheadings (1.1, 1.2) and, where needed, a third level (1.1.1). Do not number the abstract, acknowledgements or references.</li>
          <li><strong>Paragraphs</strong> — one idea per paragraph, with a clear first sentence.</li>
          <li><strong>Numbers and units</strong> — use numerals for measurements and statistics, spell out numbers at the start of a sentence, and use SI units unless your field uses another standard.</li>
          <li><strong>Quotations</strong> — short quotations run in the text with quotation marks; longer quotations (more than about 40 words) are set as a separate indented paragraph, without quotation marks.</li>
        </ul>
      </Section>

      <Section id="figures" title="5. Figures and tables">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Numbering</strong> — number figures and tables in the order they appear (Figure 1, Table 1), and refer to each one by number in the text.</li>
          <li><strong>Captions</strong> — every figure and table needs a caption that explains what it shows. Table captions go above the table; figure captions go below the figure.</li>
          <li><strong>Quality</strong> — supply figures as high resolution images so text inside them stays sharp and readable at publication size. Photographs should be at least 300 dpi at the size they will appear.</li>
          <li><strong>Permissions</strong> — if a figure or table is reproduced from another source, include written permission and a full credit line.</li>
          <li><strong>Data</strong> — tables should present data clearly, with units in the column headings and notes below the table for anything that needs explaining.</li>
        </ul>
      </Section>

      <Section id="references" title="6. References">
        <p>Use one reference style throughout — APA, MLA or Chicago — and apply it consistently. Every source cited in the text must appear in the reference list, and every entry in the reference list must be cited in the text.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Check that author names, years, titles and page numbers match the original sources.</li>
          <li>For online sources, include the DOI or a stable link where one exists.</li>
          <li>Do not cite sources you have not read, and do not pad the reference list with works that are not used in the paper.</li>
        </ul>
      </Section>

      <Section id="checklist" title="7. Presubmission checklist">
        <p>Work through this list before you submit. A manuscript that passes every item is ready to send:</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>The manuscript follows the structure above, in order.</li>
          <li>The abstract is 150 to 250 words, with 4 to 6 keywords.</li>
          <li>Author names and affiliations appear only on the title page, not in the main text.</li>
          <li>All figures and tables are numbered, captioned and referred to in the text.</li>
          <li>All references are complete, consistent and cited in the text.</li>
          <li>The work is original, all sources are acknowledged, and any use of generative AI is disclosed.</li>
          <li>A conflict of interest statement is included.</li>
          <li>A cover letter is attached (see the Cover Letter Template).</li>
        </ol>
      </Section>
    </ResourcePage>
  );
}
