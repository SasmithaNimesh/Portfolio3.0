/**
 * Verified academic, professional, competition, volunteering, and certification
 * records displayed in the Certifications & Honours section.
 *
 * Only explicitly verified entries are listed; dates and links are included
 * where available rather than inferred. Credential links point to the public
 * LinkedIn posts where each achievement or certificate was announced.
 */

export interface CredentialLink {
  label: string;
  url: string;
}

export interface CredentialEntry {
  title: string;
  organization?: string;
  detail?: string;
  date?: string;
  metric?: string;
  metricLabel?: string;
  featured?: boolean;
  link?: CredentialLink;
}

export interface CredentialCategory {
  index: string;
  label: string;
  entries: CredentialEntry[];
}

export const LINKEDIN_PROFILE = 'https://www.linkedin.com/in/sasmitha-nimesh-rathnayaka/';

export const CREDENTIALS_LINK: CredentialLink = {
  label: 'VERIFY ON LINKEDIN',
  url: `${LINKEDIN_PROFILE}details/certifications/`,
};

const VIEW_POST: Omit<CredentialLink, 'url'> = { label: 'VIEW POST' };

export const ACADEMIC_PROGRESSION = [
  {
    stage: 'YEAR 01',
    title: 'Diploma in Computer Science with Artificial Intelligence',
    institution: 'NIBM Kandy Innovation Centre',
    status: 'Completed',
    gpa: '4.00 / 4.00',
    gpaLabel: 'FINAL GPA',
    completed: true,
  },
  {
    stage: 'YEAR 02',
    title: 'Higher National Diploma in Computer Science with Artificial Intelligence',
    institution: 'NIBM Kandy Innovation Centre',
    status: 'Currently studying',
    gpa: '4.00 / 4.00',
    gpaLabel: 'CURRENT GPA',
    completed: true,
  },
  {
    stage: 'YEAR 03',
    title: 'BSc (Hons) Computer Science with Artificial Intelligence',
    institution: 'Coventry University, United Kingdom',
    detail: 'Delivered through NIBM\'s academic partnership',
    status: 'Planned progression after successful completion of the HND',
    date: 'Expected 2027 — 2028',
    completed: false,
  },
];

export const CREDENTIAL_CATEGORIES: CredentialCategory[] = [
  {
    index: '01',
    label: 'ACADEMIC EXCELLENCE',
    entries: [
      {
        title: 'Higher National Diploma in Computer Science with AI',
        organization: 'NIBM Kandy Innovation Centre',
        detail: 'Currently studying · Final-stage progression to BSc (Hons) via Coventry University partnership',
        metric: '4.00 / 4.00',
        metricLabel: 'CURRENT GPA',
        featured: true,
      },
      {
        title: 'Diploma in Computer Science with AI',
        organization: 'NIBM Kandy Innovation Centre',
        detail: 'Completed',
        metric: '4.00 / 4.00',
        metricLabel: 'FINAL GPA',
      },
      {
        title: 'BSc (Hons) Computer Science with AI — Planned Progression',
        organization: 'Coventry University, United Kingdom',
        detail: 'Delivered through NIBM\'s academic partnership · Expected 2027–2028 after HND completion',
      },
    ],
  },
  {
    index: '02',
    label: 'HONORS & RECOGNITION',
    entries: [
      {
        title: 'IEEE Innovation Nation Sri Lanka 2026 — Grand Finals Top 5 Finalist',
        organization: 'IEEE',
        detail: 'Team NOVA · AgriGuard AI',
        date: '2026',
        metric: 'TOP 5',
        metricLabel: 'GRAND FINALS FINALIST',
        featured: true,
        link: {
          ...VIEW_POST,
          url: 'https://www.linkedin.com/posts/sasmitha-nimesh-rathnayaka_ieeeinsl-finalist-innovation-activity-7537574841407881216-JMUz',
        },
      },
    ],
  },
  {
    index: '03',
    label: 'MEMBERSHIPS & ACTIVITIES',
    entries: [
      {
        title: 'IEEE Member',
        organization: 'IEEE',
        detail: 'Professional membership',
        link: CREDENTIALS_LINK,
      },
      {
        title: 'NIBMCodeX — Participant',
        organization: 'NIBMCodeX',
        link: { label: 'LINKEDIN PROFILE', url: LINKEDIN_PROFILE },
      },
      {
        title: 'KIC Robo-Invent — Member',
        organization: 'Kandy Innovation Centre',
        link: { label: 'LINKEDIN PROFILE', url: LINKEDIN_PROFILE },
      },
    ],
  },
  {
    index: '04',
    label: 'VOLUNTEERING',
    entries: [
      {
        title: 'Volunteer / District Coordinator — Ongoing',
        organization: 'Sasnaka Sansada Foundation',
        detail: 'Polonnaruwa District · Educational outreach, seminar programs & youth welfare',
      },
      {
        title: 'Ganitha Saviya — Educational Volunteering',
        organization: 'Ganitha Saviya',
        detail: 'Educational outreach initiatives',
      },
      {
        title: 'ReGreen Earth — Environmental Initiative',
        organization: 'ReGreen Earth',
        detail: 'Environmental volunteering initiative',
      },
    ],
  },
  {
    index: '05',
    label: 'CERTIFICATIONS',
    entries: [
      {
        title: 'Fundamentals of Remote Sensing',
        organization: 'NASA ARSET',
        detail: 'Applied Remote Sensing Training · Self-paced course',
        link: {
          ...VIEW_POST,
          url: 'https://www.linkedin.com/posts/sasmitha-nimesh-rathnayaka_fundamentals-of-remote-sensing-activity-7541774611202445312-UEGE',
        },
      },
      {
        title: 'Gemini Certified Student — University',
        organization: 'Google for Education',
        link: {
          ...VIEW_POST,
          url: 'https://www.linkedin.com/posts/sasmitha-nimesh-rathnayaka_google-googleeducation-gemini-activity-7492984514231742464-5fw7',
        },
      },
      {
        title: 'Future of Work — Training of Trainers (ToT) Programme',
        organization: 'ILO & Sasnaka Sansada Foundation',
        detail: 'Certificate of Completion',
        link: {
          ...VIEW_POST,
          url: 'https://www.linkedin.com/posts/sasmitha-nimesh-rathnayaka_futureofwork-trainingoftrainers-certificateofcompletion-activity-7312502603072827392-yXWa',
        },
      },
      {
        title: 'ARCADIA 2026 — The Ultimate Game Design Workshop',
        organization: 'IEEE NIBM',
        detail: 'Certificate of Participation',
        date: '2026',
        link: {
          ...VIEW_POST,
          url: 'https://www.linkedin.com/posts/sasmitha-nimesh-rathnayaka_arcadia2026-ieee-nibm-activity-7494758551123419136-a-rj',
        },
      },
    ],
  },
];
