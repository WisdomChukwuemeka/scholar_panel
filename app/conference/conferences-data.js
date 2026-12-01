// Fallback conference directory — real, well-known external academic
// conferences, listed so the conferences pages are never empty.
// These are NOT hosted or organised by Journivo. Dates, locations and
// websites were verified against each conference's official site
// (see the PR description for sources). If the backend ConferenceAPI
// ever returns real data, the pages use that instead and this file is
// only a fallback. Check dates and registration on the official
// website before travelling or submitting.
//
// Shape matches what ConferenceCard in app/conference/*/page.jsx expects:
// id, name, type, mode, banner, description, start_date, end_date,
// location, website, status. banner is null: no invented image URLs.

export const UPCOMING_CONFERENCES = [
  {
    id: 'fallback-neurips-2026',
    name: 'NeurIPS 2026 — 40th Conference on Neural Information Processing Systems',
    type: 'Conference',
    mode: 'In person',
    banner: null,
    description:
      'The 40th annual NeurIPS, the leading peer reviewed machine learning conference, with its main meeting in Sydney and official satellites in Atlanta and Paris.',
    start_date: '2026-12-06',
    end_date: '2026-12-12',
    location: 'Sydney, Australia',
    website: 'https://neurips.cc/Conferences/2026',
    status: 'upcoming',
  },
  {
    id: 'fallback-aera-2027',
    name: 'AERA 2027 Annual Meeting',
    type: 'Conference',
    mode: 'Hybrid',
    banner: null,
    description:
      'The American Educational Research Association Annual Meeting in Toronto, on the theme "Transcending Borders and Boundaries in Education Research: Toward a Beloved Global Community", with a virtual paper option.',
    start_date: '2027-04-14',
    end_date: '2027-04-18',
    location: 'Toronto, Canada',
    website: 'https://www.aera.net/AERA2027',
    status: 'upcoming',
  },
  {
    id: 'fallback-iclr-2027',
    name: 'ICLR 2027 — 15th International Conference on Learning Representations',
    type: 'Conference',
    mode: 'In person',
    banner: null,
    description:
      'The 15th International Conference on Learning Representations, the leading deep learning conference, with the main conference followed by two workshop days.',
    start_date: '2027-04-26',
    end_date: '2027-04-30',
    location: 'San Francisco, California, USA',
    website: 'https://iclr.cc/Conferences/2027',
    status: 'upcoming',
  },
  {
    id: 'fallback-chi-2027',
    name: 'CHI 2027 — ACM Conference on Human Factors in Computing Systems',
    type: 'Conference',
    mode: 'In person',
    banner: null,
    description:
      'The ACM CHI conference, the premier international forum for human computer interaction, in Pittsburgh under the theme "Bridges".',
    start_date: '2027-05-10',
    end_date: '2027-05-14',
    location: 'Pittsburgh, Pennsylvania, USA',
    website: 'https://chi2027.acm.org/',
    status: 'upcoming',
  },
];

export const PAST_CONFERENCES = [
  {
    id: 'fallback-iclr-2025',
    name: 'ICLR 2025 — 13th International Conference on Learning Representations',
    type: 'Conference',
    mode: 'Hybrid',
    banner: null,
    description:
      'The 13th International Conference on Learning Representations, held at Singapore EXPO, with main conference sessions followed by workshops.',
    start_date: '2025-04-24',
    end_date: '2025-04-28',
    location: 'Singapore',
    website: 'https://iclr.cc/Conferences/2025',
    status: 'past',
  },
  {
    id: 'fallback-chi-2025',
    name: 'CHI 2025 — ACM Conference on Human Factors in Computing Systems',
    type: 'Conference',
    mode: 'Hybrid',
    banner: null,
    description:
      'The ACM CHI conference, the premier international forum for human computer interaction, held at PACIFICO Yokohama with remote attendance supported.',
    start_date: '2025-04-26',
    end_date: '2025-05-01',
    location: 'Yokohama, Japan',
    website: 'https://chi2025.acm.org/',
    status: 'past',
  },
  {
    id: 'fallback-icml-2025',
    name: 'ICML 2025 — 42nd International Conference on Machine Learning',
    type: 'Conference',
    mode: 'In person',
    banner: null,
    description:
      'The 42nd International Conference on Machine Learning, held at the Vancouver Convention Center, covering machine learning, AI, statistics and data science.',
    start_date: '2025-07-13',
    end_date: '2025-07-19',
    location: 'Vancouver, Canada',
    website: 'https://icml.cc/Conferences/2025',
    status: 'past',
  },
  {
    id: 'fallback-neurips-2025',
    name: 'NeurIPS 2025 — 39th Conference on Neural Information Processing Systems',
    type: 'Conference',
    mode: 'In person',
    banner: null,
    description:
      'The 39th annual NeurIPS, the leading peer reviewed machine learning conference, held at the San Diego Convention Center, with a parallel site in Mexico City.',
    start_date: '2025-12-02',
    end_date: '2025-12-07',
    location: 'San Diego, California, USA',
    website: 'https://neurips.cc/Conferences/2025',
    status: 'past',
  },
];
