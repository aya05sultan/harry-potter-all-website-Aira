$(document).ready(function(){
  toastr.options = {
    "closeButton": true,
    "progressBar": true,
    "positionClass": "toast-top-right",
    "timeOut": "2000"
  };

  // دالة للتحقق من الإيميل
  function validateEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
  }

  // دالة للتحقق من قوة الباسورد (8+ حروف على الأقل)
  function validatePassword(password) {
    return password.length >= 8;
  }

  // Fake AJAX Login
  $("#loginBtn").click(function () {
    let email = $("#email").val().trim();
    let password = $("#password").val().trim();

    if (!email || !password) {
      toastr.error("Please enter email and password");
      return;
    }

    if (!validateEmail(email)) {
      toastr.error("Please enter a valid email address");
      return;
    }

    if (!validatePassword(password)) {
      toastr.error("Password must be at least 8 characters long");
      return;
    }

    toastr.info("Checking credentials...");
    setTimeout(() => {
      toastr.success("Login successful ✅");
      window.location.href = "index.html"; // الرابط للصفحة الرئيسية
    }, 1000);
  });

  // فتح نافذة إنشاء الحساب
  $(".create-account").click(function(){
    $("#registerModal").fadeIn();
  });

  // إغلاق نافذة إنشاء الحساب
  $(".close, #backToLoginBtn").click(function(){
    $("#registerModal").fadeOut();
    $("#newName, #newEmail, #newPassword").val("");
  });

  // Fake AJAX Register Validation
  $("#registerBtn").click(function () {
    let name = $("#newName").val().trim();
    let email = $("#newEmail").val().trim();
    let password = $("#newPassword").val().trim();

    if (!name || !email || !password) {
      toastr.error("Please fill in all fields");
      return;
    }

    if (!validateEmail(email)) {
      toastr.error("Please enter a valid email address");
      return;
    }

    if (!validatePassword(password)) {
      toastr.error("Password must be at least 8 characters long");
      return;
    }

    toastr.info("Creating your account...");
    setTimeout(() => {
      toastr.success("Account created successfully ✅");
      $("#registerModal").fadeOut();
      $("#newName, #newEmail, #newPassword").val("");
    }, 1000);
  });

  // إخفاء المودال عند التحميل
  $("#registerModal").hide();
});


