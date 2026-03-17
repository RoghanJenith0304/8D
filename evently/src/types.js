// User Profile example
export const UserProfile = {
  uid: '',
  displayName: '',
  email: '',
  photoURL: '', // optional
  role: 'user' // or 'admin'
};

// Event example
export const Event = {
  id: '',
  title: '',
  description: '',
  date: '',
  location: '',
  createdBy: '',
  creatorName: '',
  createdAt: '',
  imageUrl: '' // optional
};

// RSVP example
export const RSVP = {
  eventId: '',
  userId: '',
  userName: '',
  status: 'going', // 'maybe' | 'not_going'
  timestamp: ''
};

// Comment example
export const Comment = {
  id: '',
  eventId: '',
  userId: '',
  userName: '',
  userPhoto: '', // optional
  text: '',
  timestamp: ''
};