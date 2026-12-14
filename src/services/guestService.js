/**
 * Guest & Invitation Service
 * ------------------------------------------------------------
 * Phase 1: Uses local mock data & session state.
 * Phase 2: Plug in `firebase/app` and `firebase/firestore` here
 *          without changing any UI component contracts.
 */

export const WEDDING_CONFIG = {
  groomFullName: 'Jacob S Wijaya',
  groomShortName: 'Jacob',
  groomParents: 'Son of Natalia Rosmalida',
  brideFullName: 'Nabila Unzila Rizkia',
  brideShortName: 'Nabila',
  brideParents: 'Daughter of Fidi Afriadi & Syafra Nur',
  dateDisplay: 'Sunday, 25 April 2027',
  dateDots: '25 . 04 . 2027',
  eventIsoDate: '2027-04-25T15:30:00+07:00',
  venueName: 'Sanggar de Batavia',
  venueMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sanggar+de+Batavia',
  akadTime: '15:30 WIB',
  receptionTime: '19:00 WIB',
  whatsappNumber: '6285128009510',
  eventKey: 'JacobNabila2027',
  bankDetails: {
    bankName: 'Bank BCA',
    accountNumber: '1234',
    accountName: 'Jacob S Wijaya / Nabila Unzila Rizkia',
  },
};

const MOCK_GUESTS = {
  '250915': {
    code: '250915',
    guestName: 'Daniel',
    maxSeats: 2,
    rsvpStatus: null,
    confirmedSeats: 0,
  },
  'JN-2027': {
    code: 'JN-2027',
    guestName: 'Budi Santoso & Partner',
    maxSeats: 2,
    rsvpStatus: null,
    confirmedSeats: 0,
  },
  'VIP-03': {
    code: 'VIP-03',
    guestName: 'Keluarga Besar Wijaya',
    maxSeats: 3,
    rsvpStatus: null,
    confirmedSeats: 0,
  },
};

const INITIAL_WISHES = [
  {
    id: 'w-1',
    guestName: 'Budi Santoso & Partner',
    attendance: 'attending',
    message:
      'Wishing Jacob and Nabila a lifetime of love, grace, and endless happiness together. May your marriage be blessed always.',
    createdAt: '2 days ago',
  },
  {
    id: 'w-2',
    guestName: 'Keluarga Besar Wijaya',
    attendance: 'attending',
    message:
      'So overjoyed to witness this beautiful union. Counting down the days to celebrate with both families at Sanggar de Batavia!',
    createdAt: '5 days ago',
  },
  {
    id: 'w-3',
    guestName: 'Amanda & Reza',
    attendance: 'unable',
    message:
      'Sending our warmest prayers from afar. May every chapter ahead be filled with warmth, laughter, and cherished memories.',
    createdAt: '1 week ago',
  },
];

export async function validatePasscode(rawCode) {
  const normalized = String(rawCode || '').trim().toUpperCase();
  const guest = MOCK_GUESTS[normalized];
  if (!guest) {
    return null;
  }
  return { ...guest };
}

export async function submitRsvp(code, { status, confirmedSeats }) {
  const normalized = String(code || '').trim().toUpperCase();
  if (MOCK_GUESTS[normalized]) {
    MOCK_GUESTS[normalized] = {
      ...MOCK_GUESTS[normalized],
      rsvpStatus: status,
      confirmedSeats: status === 'attending' ? confirmedSeats : 0,
    };
    return { ...MOCK_GUESTS[normalized] };
  }
  return {
    code: normalized,
    rsvpStatus: status,
    confirmedSeats: status === 'attending' ? confirmedSeats : 0,
  };
}

export async function getWishes() {
  return [...INITIAL_WISHES];
}

export async function addWish({ guestName, message, attendance = 'attending' }) {
  return {
    id: `w-${Date.now()}`,
    guestName: guestName.trim(),
    attendance,
    message: message.trim(),
    createdAt: 'Just now',
  };
}
