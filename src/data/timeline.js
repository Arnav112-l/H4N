// Hackathon timeline — June 12–14 2026
export const HACKATHON_START = 'June 12, 2026 09:00:00';

export const timelineEvents = [
  {
    id: 1,
    date: 'JUN 12',
    time: '09:00 AM',
    title: 'OPENING CEREMONY',
    description: 'Kickoff keynotes, sponsor intros, and track reveals.',
    type: 'milestone',
    active: false,
  },
  {
    id: 2,
    date: 'JUN 12',
    time: '11:00 AM',
    title: 'HACKING BEGINS',
    description: '48 hours starts now. Build what matters.',
    type: 'start',
    active: false,
  },
  {
    id: 3,
    date: 'JUN 13',
    time: '02:00 PM',
    title: 'MENTOR SESSIONS',
    description: 'Live Q&A with industry experts across all tracks.',
    type: 'session',
    active: false,
  },
  {
    id: 4,
    date: 'JUN 14',
    time: '10:00 AM',
    title: 'FINAL SUBMISSIONS',
    description: 'Code freeze. Submit your project & demo video.',
    type: 'deadline',
    active: true,
  },
  {
    id: 5,
    date: 'JUN 14',
    time: '03:00 PM',
    title: 'JUDGING & AWARDS',
    description: 'Top teams present live. Winners announced.',
    type: 'milestone',
    active: false,
  },
];
