/* Firebase web configuration retained from the existing project. */
(function () {
  var firebaseConfig = {
    apiKey: "AIzaSyD2tQzA0GYaICs3WcFRzfXKtaKK06r9s5E",
    authDomain: "souq-dz-online.firebaseapp.com",
    projectId: "souq-dz-online",
    storageBucket: "souq-dz-online.firebasestorage.app",
    messagingSenderId: "532907223542",
    appId: "1:532907223542:web:6c2fdb1b65dc2e044d7fd7",
    measurementId: "G-8ZX8C5Y8P2"
  };

  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }

  window.souqAuth = firebase.auth();
  window.souqDb = firebase.firestore();
})();
