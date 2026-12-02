(function () {
  var auth = window.souqAuth;
  var db = window.souqDb;
  var nameHeading = document.getElementById("user-name");
  var profileName = document.getElementById("profile-name");
  var profileEmail = document.getElementById("profile-email");
  var profileUid = document.getElementById("profile-uid");
  var avatar = document.getElementById("user-avatar");
  var message = document.getElementById("dashboard-message");
  var logoutButton = document.getElementById("logoutButton");

  function showError(error) {
    var code = error && error.code ? error.code : "";
    if (code === "permission-denied") {
      message.textContent = "تعذر تحميل ملفك. يرجى التحقق من إعدادات قواعد Firestore.";
    } else if (code === "unavailable") {
      message.textContent = "الخدمة غير متاحة حالياً. تحقق من اتصالك بالإنترنت.";
    } else {
      message.textContent = "تعذر تحميل بيانات الحساب. يرجى تحديث الصفحة.";
    }
  }

  auth.onAuthStateChanged(async function (user) {
    if (!user) {
      window.location.replace("index.html");
      return;
    }

    try {
      var userRef = db.collection("users").doc(user.uid);
      var snapshot = await userRef.get();
      var profile = snapshot.exists ? snapshot.data() : null;
      if (!profile) {
        profile = {
          uid: user.uid,
          email: user.email || "",
          displayName: user.displayName || "مستخدم جديد",
          role: "user",
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        };
        await userRef.set(profile);
      }

      var displayName = profile.displayName || user.displayName || "مستخدم";
      nameHeading.textContent = displayName;
      profileName.textContent = displayName;
      profileEmail.textContent = profile.email || user.email || "—";
      profileUid.textContent = user.uid;
      avatar.textContent = displayName.trim().charAt(0) || "س";
    } catch (error) {
      showError(error);
    }
  });

  logoutButton.addEventListener("click", async function () {
    logoutButton.disabled = true;
    try {
      await auth.signOut();
      window.location.replace("index.html");
    } catch (error) {
      message.textContent = "تعذر تسجيل الخروج. حاول مرة أخرى.";
      logoutButton.disabled = false;
    }
  });
})();
