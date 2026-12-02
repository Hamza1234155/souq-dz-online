(function () {
  var messages = {
    "auth/invalid-email": "يرجى إدخال بريد إلكتروني صحيح.",
    "auth/user-disabled": "تم إيقاف هذا الحساب. تواصل مع الدعم.",
    "auth/user-not-found": "تعذر العثور على حساب بهذا البريد الإلكتروني.",
    "auth/wrong-password": "كلمة المرور غير صحيحة.",
    "auth/invalid-credential": "بيانات الدخول غير صحيحة. تحقق من البريد وكلمة المرور.",
    "auth/email-already-in-use": "يوجد حساب مسجل بهذا البريد الإلكتروني.",
    "auth/weak-password": "كلمة المرور ضعيفة. استخدم 8 أحرف على الأقل.",
    "auth/too-many-requests": "محاولات كثيرة. يرجى الانتظار قليلاً ثم المحاولة مجدداً.",
    "auth/network-request-failed": "تعذر الاتصال. تحقق من اتصال الإنترنت وحاول مجدداً.",
    "auth/operation-not-allowed": "تسجيل الدخول بالبريد غير مفعّل في إعدادات Firebase.",
    "permission-denied": "لا تسمح قواعد Firestore بهذه العملية. تحقق من نشر قواعد المشروع.",
    "unavailable": "الخدمة غير متاحة مؤقتاً. حاول مرة أخرى لاحقاً."
  };

  function errorMessage(error) {
    var code = error && error.code ? error.code : "";
    return messages[code] || "حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.";
  }

  document.querySelectorAll("form[data-auth-form]").forEach(function (form) {
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      var type = form.getAttribute("data-auth-form");
      var message = form.querySelector(".form-message");
      var button = form.querySelector('button[type="submit"]');
      var email = form.elements.email.value.trim();
      var password = form.elements.password ? form.elements.password.value : "";
      message.textContent = "";
      message.classList.remove("success");

      if (!form.reportValidity()) return;
      button.disabled = true;

      try {
        if (type === "login") {
          await window.souqAuth.signInWithEmailAndPassword(email, password);
          window.location.assign("dashboard.html");
        } else if (type === "signup") {
          var displayName = form.elements.displayName.value.trim();
          if (displayName.length < 2) {
            throw { code: "validation/name" };
          }
          var result = await window.souqAuth.createUserWithEmailAndPassword(email, password);
          await result.user.updateProfile({ displayName: displayName });
          await window.souqDb.collection("users").doc(result.user.uid).set({
            uid: result.user.uid,
            email: result.user.email,
            displayName: displayName,
            role: "user",
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
          });
          window.location.assign("dashboard.html");
        } else if (type === "reset") {
          await window.souqAuth.sendPasswordResetEmail(email);
          message.textContent = "إذا كان البريد مسجلاً، فسيصلك رابط استرجاع كلمة المرور ��ريباً.";
          message.classList.add("success");
          form.reset();
        }
      } catch (error) {
        message.textContent = error && error.code === "validation/name"
          ? "يرجى إدخال اسم مكوّن من حرفين على الأقل."
          : errorMessage(error);
      } finally {
        button.disabled = false;
      }
    });
  });
})();
