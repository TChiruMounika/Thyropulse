require('dotenv').config();
const mongoose = require('mongoose');
const Remedy = require('./models/Remedy');

const remedies = [
  {
    title: 'Shankh Mudra (Conch Mudra)',
    category: 'Mudra',
    severityLevel: 'Mild',
    durationMins: 5,
    steps: [
      'Encircle your left thumb with the four fingers of your right hand.',
      'Touch your right thumb to the extended middle finger of your left hand.',
      'Hold gently near your chest and breathe slowly for 5 minutes to soothe throat tension.',
    ],
  },
  {
    title: 'Lukewarm Water Hydration',
    category: 'Home Remedy',
    severityLevel: 'Mild',
    durationMins: 5,
    steps: [
      'Sip a full glass of lukewarm water slowly.',
      'Avoid chilled drinks, ice cream, and loud speaking for the next hour.',
    ],
  },
  {
    title: 'Udana Vayu Mudra',
    category: 'Mudra',
    severityLevel: 'Moderate',
    durationMins: 10,
    steps: [
      'Touch the tips of your index, middle, and ring fingers to the tip of your thumb.',
      'Keep your little finger extended straight.',
      'Rest hands on your knees palms up and practice slow breathing for 10 minutes.',
    ],
  },
  {
    title: 'Warm Salt-Water Gargle & Ginger-Tulsi Tea',
    category: 'Home Remedy',
    severityLevel: 'Moderate',
    durationMins: 10,
    steps: [
      'Mix 1/2 teaspoon of salt in a glass of warm water and gargle gently for 30 seconds.',
      'Follow with warm ginger-tulsi tea and 30 minutes of vocal rest.',
    ],
  },
  {
    title: 'Strict Vocal Rest & Steam Inhalation',
    category: 'Home Remedy',
    severityLevel: 'Severe',
    durationMins: 15,
    steps: [
      'Inhale plain warm steam for 5–10 minutes to relax irritated vocal cords.',
      'Avoid talking—and do not whisper, as whispering strains the vocal cords more.',
      'Apply a warm compress gently to the front of the neck.',
    ],
  },
  {
    title: 'Consult an ENT or Endocrinologist',
    category: 'Medical Alert',
    severityLevel: 'Severe',
    durationMins: 0,
    steps: [
      'High vocal strain or visible neck swelling was detected.',
      'If throat pain, hoarseness, or swallowing discomfort persists beyond 3 days, book a clinical evaluation.',
    ],
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Remedy.deleteMany({});
    await Remedy.insertMany(remedies);
    console.log('Remedies seeded successfully!');
    process.exit();
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seed();