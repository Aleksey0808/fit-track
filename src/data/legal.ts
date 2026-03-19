export const LEGAL_LAST_UPDATED = 'March 5, 2026';

export const legalContent = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Information We Collect',
        content:
          'FitTrack stores workouts, progress and profile details directly on your device to support fitness tracking.',
      },
      {
        heading: 'How We Use Information',
        content:
          'Data is used only inside the app for your dashboard, progress summaries and personalized experience.',
      },
      {
        heading: 'Data Storage',
        content:
          'Your information is stored locally using app storage and is not uploaded to third-party servers by default.',
      },
      {
        heading: 'Contact',
        content: 'For privacy questions, contact: privacy@fittrack.com',
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    sections: [
      {
        heading: 'Acceptance',
        content:
          'By using FitTrack, you agree to these terms. If you disagree, stop using the application.',
      },
      {
        heading: 'Health Notice',
        content:
          'FitTrack is not a medical product. Consult a healthcare professional before changing your training routine.',
      },
      {
        heading: 'Liability',
        content:
          'The app is provided as-is. You remain responsible for your training choices and personal safety.',
      },
      {
        heading: 'Contact',
        content: 'For legal questions, contact: legal@fittrack.com',
      },
    ],
  },
} as const;
