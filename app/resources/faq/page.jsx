import { ResourcePage, Section } from "../_shared";

export default function FaqPage() {
  const toc = [
        { id: "submit", label: "How do I submit a paper?" },
        { id: "review", label: "What is the review process?" },
        { id: "cost", label: "How much does it cost?" },
        { id: "time", label: "How long does publishing take?" },
      ];

  const related = [
        { href: "/resources/submission-guidelines", label: "Submission Guidelines" },
        { href: "/resources/reviewer-guidelines", label: "Reviewer Guidelines (overview)" },
        { href: "/resources/editorial-policies", label: "Editorial Policies" },
        { href: "/resources/manuscript-template", label: "Manuscript Template" },
      ];

  return (
    <ResourcePage eyebrow="Resources" title="Frequently Asked Questions" intro="Answers to the questions authors, reviewers and readers ask us most often. If your question is not answered here, contact the editorial office and we will help." toc={toc} related={related}>
      <Section id="submit" title="How do I submit a paper?">
        <ol className="list-decimal space-y-2 pl-5">
          <li>Prepare your manuscript using the Manuscript Template, following the Formatting Instructions.</li>
          <li>Write a cover letter using the Cover Letter Template.</li>
          <li>Create an author account on Journivo, or sign in to the one you have.</li>
          <li>Upload your manuscript through the submission portal, attach your cover letter, and confirm your agreement with Journivo's publishing policies.</li>
          <li>Watch for the acknowledgement email confirming receipt. If you do not receive one, contact the editorial office — do not submit the same manuscript twice.</li>
        </ol>
        <p>Your manuscript must be original work that has not been published elsewhere and is not under consideration by another journal. For the full steps, see the Submission Guidelines.</p>
      </Section>

      <Section id="review" title="What is the review process?">
        <p>Journivo uses double blind peer review. After an initial screening for completeness, scope and originality, the manuscript is sent to independent reviewers who do not know who the authors are, and the authors do not know who the reviewers are.</p>
        <p>Reviewers evaluate originality, significance, methodology, clarity and relevance, and recommend accept, minor revision, major revision or reject. The handling editor weighs the reports and sends a decision letter with the reviewers' comments. If revision is requested, the authors return a revised manuscript with a point by point response to every comment. Reviewers normally complete their reports within 2 to 4 weeks.</p>
        <p>See the Reviewer Guidelines and the Editorial Policies for the full process.</p>
      </Section>

      <Section id="cost" title="How much does it cost?">
        <p>There is no charge to submit a manuscript to Journivo. A modest publication processing fee applies to accepted papers. Fee waivers or reductions may be considered for authors from under resourced institutions, students and early career researchers.</p>
        <p>Editorial decisions are never influenced by fees: reviewers and editors do not know whether a fee or a waiver applies when they judge a manuscript. For current fee details, contact the editorial office before you submit.</p>
      </Section>

      <Section id="time" title="How long does publishing take?">
        <p>The time from submission to publication depends on the manuscript and on the review. As a guide, reviewers normally complete their reports within 2 to 4 weeks of accepting an invitation. After that, the time needed depends on the revisions requested, how quickly the authors return the revised manuscript, and the copyediting and proofing of the accepted paper.</p>
        <p>Manuscripts that need major revision, or a second round of review, take longer. The editorial office will keep you informed of the status of your submission, and you are welcome to ask about it at any stage.</p>
      </Section>
    </ResourcePage>
  );
}
