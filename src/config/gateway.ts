/**
 * Airways Aviation Academy – Gateway Destination Configuration
 * Update the URLs below whenever the academy website or registration form changes.
 */
export const GATEWAY_CONFIG = {
  logoPath: '/assets/aistudio/images__1__521a170a.png',
  logoAlt: 'Airways Aviation Academy',
  headline: 'YOUR PILOT JOURNEY STARTS HERE.',
  subtitle:
    'Every great pilot begins with a first step. Discover your possibilities and take your first step towards the skies.',
  stepOne: {
    stepLabel: 'STEP 01',
    title: 'EXPLORE THE ACADEMY',
    description:
      'Discover our training programmes, aircraft fleet, facilities and global opportunities.',
    buttonText: 'EXPLORE OUR WEBSITE',
    url: 'https://airways-aviation-india.marketing-aviationacademy.workers.dev/',
    imageUrl: '/src/assets/images/academy_fleet_apron_1798007781800.jpg',
    imageAlt:
      'Two modern single-engine Diamond DA40-style training aircraft parked outside the Airways Aviation Academy hangar',
    visitedLabel: 'VISITED',
  },
  stepTwo: {
    stepLabel: 'STEP 02',
    title: 'TAKE YOUR FIRST STEP',
    description:
      'Share your details with us and let our academy team guide you towards your pilot training journey.',
    buttonText: 'REGISTER YOUR INTEREST',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSd4FI0hvMAD4Ls6IbUk5ZjLQukj9fXt9zjIxOjMSa5zZrMVlw/viewform?usp=header',
    imageUrl: '/src/assets/images/student_pilot_cockpit_1798007780915.jpg',
    imageAlt:
      'Student pilot in uniform wearing an aviation headset inside a glass-cockpit training aircraft',
  },
  footer: {
    tagline: "THE SKY IS NOT THE LIMIT. IT'S YOUR BEGINNING.",
    attribution: 'Airways Aviation Academy | Hyderabad',
  },
} as const;
