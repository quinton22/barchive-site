import { getApps, initializeApp, type FirebaseApp } from 'firebase/app'

// Web app config for the Barchive app's project (the-proof-2024), used for site
// analytics and the beta sign-up list (`barchiveSignup`). The admin portal will
// use it too.
const barchiveConfig = {
  apiKey: 'AIzaSyD5IIg3j16aXE_9nYnI0qO5SQbgp6j2QJM',
  authDomain: 'the-proof-2024.firebaseapp.com',
  projectId: 'the-proof-2024',
  storageBucket: 'the-proof-2024.appspot.com',
  messagingSenderId: '110241381320',
  appId: '1:110241381320:web:727a4f2b517869e8845efd',
  measurementId: 'G-L0MN03PYQP',
}

export const getBarchiveApp = (): FirebaseApp => getApps()[0] ?? initializeApp(barchiveConfig)
