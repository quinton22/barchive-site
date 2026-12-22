import { getApps, initializeApp, type FirebaseApp } from 'firebase/app'

// Web app config for the qBit Core Firebase project. The beta sign-up list
// (`barchiveSignup`) and site analytics have lived there since before this
// site moved out of the qbitcore repo. The admin portal will talk to the
// Barchive app's project (the-proof-2024) through a separate app instance.
const qbitcoreConfig = {
  apiKey: 'AIzaSyDgrpzy1F2EHSOic2Kr8g58zLSaha8FQLw',
  authDomain: 'qbit-core.firebaseapp.com',
  projectId: 'qbit-core',
  storageBucket: 'qbit-core.appspot.com',
  messagingSenderId: '403059901450',
  appId: '1:403059901450:web:5822f82bc1953d6a684bf3',
  measurementId: 'G-91R1022J55',
}

export const getQbitcoreApp = (): FirebaseApp =>
  getApps().find(app => app.name === '[DEFAULT]') ?? initializeApp(qbitcoreConfig)
