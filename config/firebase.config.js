  const Firebase = require('firebase-admin');

  const serviceAccount = require('../drive-edac0-firebase-adminsdk-fbsvc-4b7792a909.json');


  const firebase = Firebase.initializeApp({
    credentials: Firebase.credential.cert(serviceAccount),
    storageBucket: 'drive-edac0.firebasestorage.app'
  })


  module.exports = Firebase; 