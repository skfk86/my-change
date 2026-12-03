  try {
    const { initializeApp } = await import("https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js");
    const { getAnalytics } = await import("https://www.gstatic.com/firebasejs/12.16.0/firebase-analytics.js");
    const {
      getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
      signOut, sendPasswordResetEmail, updateProfile, updatePassword,
      onAuthStateChanged, EmailAuthProvider, reauthenticateWithCredential
    } = await import("https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js");

    const firebaseConfig = {
      apiKey: "AIzaSyDkti1-N7Hz6qZwJTLEPLHxFwtKuPQNR0c",
      authDomain: "to-throb.firebaseapp.com",
      projectId: "to-throb",
      storageBucket: "to-throb.firebasestorage.app",
      messagingSenderId: "9758606855",
      appId: "1:9758606855:web:86d8bbe22ed6f158dc0ca2",
      measurementId: "G-CKK8NTY5LL"
    };

    const app = initializeApp(firebaseConfig);
    try { getAnalytics(app); } catch (e) { /* Analytics مش حرج، نتجاهل فشلها بهدوء */ }
    const auth = getAuth(app);

    window.fbSignUp = async (name, email, password) => {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: name });
      return { name, email: cred.user.email };
    };

    window.fbSignIn = async (email, password) => {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      return { name: cred.user.displayName || email.split('@')[0], email: cred.user.email };
    };

    window.fbSignOut = () => signOut(auth);

    window.fbResetPassword = (email) => sendPasswordResetEmail(auth, email);

    window.fbUpdateDisplayName = async (name) => {
      await updateProfile(auth.currentUser, { displayName: name });
      return { name, email: auth.currentUser.email };
    };

    window.fbChangePassword = async (currentPassword, newPassword) => {
      const user = auth.currentUser;
      if (!user) throw { code: 'auth/no-current-user' };
      const cred = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, cred);
      await updatePassword(user, newPassword);
    };

    window.fbOnAuthStateChanged = (callback) => onAuthStateChanged(auth, callback);

    window.firebaseAuthReady = true;
    window.dispatchEvent(new Event('firebase-ready'));
    console.log('✅ Firebase Auth جاهز');
  } catch (err) {
    window.firebaseInitError = err;
    console.error('❌ فشل تهيئة Firebase:', err);
  }
