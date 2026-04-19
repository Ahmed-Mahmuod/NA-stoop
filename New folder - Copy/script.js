// يحدد اللينك الخاص بالصفحة الحالية ويضيف له "active"
//  Add "active" class to the current page link
const currentPage = window.location.pathname.split("/").pop();
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

//  إخفاء الهيدر عند النزول وإظهاره عند الصعود
//  Hide header on scroll down, show on scroll up
   let lastScrollTop = 0;
    const header = document.getElementById("mainHeader");
  window.addEventListener("scroll", function () {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
      header.style.top = "-100px"; // يخفي الهيدر لفوق
    } else {
      header.style.top = "0"; // يظهر الهيدر تاني
    }

    lastScrollTop = scrollTop;
  });



  //------------------------------HOME----------------------------

  // Hamburger Menu Toggle
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener('click', function() {
      // Toggle hamburger animation
      hamburgerBtn.classList.toggle('active');
      
      // Toggle mobile menu
      mobileMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', function() {
        hamburgerBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      if (!hamburgerBtn.contains(event.target) && !mobileMenu.contains(event.target)) {
        hamburgerBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
      }
    });
  }

  // ------------------------------ LOGIN ----------------------------
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const goToRegister = document.getElementById('goToRegister');
  const goToLogin = document.getElementById('goToLogin');
  const loginSwitch = document.getElementById('loginSwitch');
  const loginTitle = document.getElementById('loginTitle');
  const loginSubtitle = document.getElementById('loginSubtitle');

  function showLogin() {
    if (!loginForm || !registerForm) return;
    registerForm.classList.add('d-none');
    loginForm.classList.remove('d-none');
    loginForm.classList.remove('was-validated');
    registerForm.classList.remove('was-validated');
    const regErr = document.getElementById('registerError');
    const logErr = document.getElementById('loginError');
    if (regErr) regErr.classList.add('d-none');
    if (logErr) logErr.classList.add('d-none');
    if (loginSwitch) loginSwitch.classList.remove('d-none');
    if (loginTitle) loginTitle.classList.remove('d-none');
    if (loginSubtitle) loginSubtitle.classList.remove('d-none');
  }

  function showRegister() {
    if (!loginForm || !registerForm) return;
    loginForm.classList.add('d-none');
    registerForm.classList.remove('d-none');
    loginForm.classList.remove('was-validated');
    registerForm.classList.remove('was-validated');
    const regErr = document.getElementById('registerError');
    const logErr = document.getElementById('loginError');
    if (regErr) regErr.classList.add('d-none');
    if (logErr) logErr.classList.add('d-none');
    if (loginSwitch) loginSwitch.classList.add('d-none');
    if (loginTitle) loginTitle.classList.add('d-none');
    if (loginSubtitle) loginSubtitle.classList.add('d-none');
  }

  if (goToRegister) {
    goToRegister.addEventListener('click', function (e) {
      e.preventDefault();
      showRegister();
    });
  }

  if (goToLogin) {
    goToLogin.addEventListener('click', function (e) {
      e.preventDefault();
      showLogin();
    });
  }
  if (loginForm) {
    const emailInput = document.getElementById('emailInput');
    const passwordInput = document.getElementById('passwordInput');
    const passwordToggle = document.getElementById('passwordToggle');
    const loginError = document.getElementById('loginError');
    const googleLoginBtn = document.getElementById('googleLoginBtn');

    // Toggle password visibility
    if (passwordToggle && passwordInput) {
      passwordToggle.addEventListener('click', function () {
        const isHidden = passwordInput.type === 'password';
        passwordInput.type = isHidden ? 'text' : 'password';
        const icon = this.querySelector('i');
        if (icon) {
          icon.classList.toggle('bi-eye');
          icon.classList.toggle('bi-eye-slash');
        }
        this.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
      });
    }

    // Submit handler with basic validation
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      loginError.classList.add('d-none');

      // Trigger Bootstrap validation styles
      loginForm.classList.add('was-validated');

      const emailValid = emailInput && emailInput.checkValidity();
      const passwordValid = passwordInput && passwordInput.checkValidity();

      if (!emailValid || !passwordValid) {
        return; // Invalid fields will show feedback via Bootstrap
      }

      // Demo: simulate login
      const email = emailInput.value.trim();
      const password = passwordInput.value;

      // Replace this demo logic with real API call
      const simulateSuccess = email.length > 0 && password.length >= 6;
      if (simulateSuccess) {
        // Redirect to home for demo
        window.location.href = 'index.html';
      } else {
        loginError.textContent = 'Invalid email or password. Please try again.';
        loginError.classList.remove('d-none');
      }
    });

    if (googleLoginBtn) {
      googleLoginBtn.addEventListener('click', function () {
        loginError.textContent = 'Google sign-in is not configured yet.';
        loginError.classList.remove('d-none');
      });
    }
  }

  // ------------------------------ REGISTER ----------------------------
  if (registerForm) {
    const regNameInput = document.getElementById('regNameInput');
    const regEmailInput = document.getElementById('regEmailInput');
    const regDobInput = document.getElementById('regDobInput');
    const regPasswordInput = document.getElementById('regPasswordInput');
    const regConfirmInput = document.getElementById('regConfirmInput');
    const termsCheck = document.getElementById('termsCheck');
    const registerError = document.getElementById('registerError');

    registerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      registerError.classList.add('d-none');

      registerForm.classList.add('was-validated');

      const nameValid = regNameInput && regNameInput.checkValidity();
      const emailValid = regEmailInput && regEmailInput.checkValidity();
      // Validate DOB: user must be between 13 and 120
      let ageValid = false;
      if (regDobInput && regDobInput.value) {
        const today = new Date();
        const dob = new Date(regDobInput.value);
        const minDate = new Date(today.getFullYear() - 120, today.getMonth(), today.getDate());
        const maxDate = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());

        if (!isNaN(dob.getTime()) && dob >= minDate && dob <= maxDate) {
          ageValid = true;
          regDobInput.setCustomValidity('');
        } else {
          ageValid = false;
          regDobInput.setCustomValidity('Invalid');
        }
      }
      const passValid = regPasswordInput && regPasswordInput.checkValidity();
      const confirmValid = regConfirmInput && regConfirmInput.checkValidity();
      const termsValid = termsCheck && termsCheck.checkValidity();

      // Check password match manually
      let passwordsMatch = true;
      if (regPasswordInput && regConfirmInput) {
        passwordsMatch = regPasswordInput.value === regConfirmInput.value;
        if (!passwordsMatch) {
          regConfirmInput.setCustomValidity('Passwords do not match');
        } else {
          regConfirmInput.setCustomValidity('');
        }
      }

      if (!nameValid || !emailValid || !ageValid || !passValid || !confirmValid || !termsValid || !passwordsMatch) {
        return;
      }

      // Demo: simulate registration success then switch to login
      showLogin();
      const logErr = document.getElementById('loginError');
      if (logErr) {
        logErr.classList.remove('d-none');
        logErr.classList.remove('alert-danger');
        logErr.classList.add('alert-success');
        logErr.textContent = 'Account created successfully. Please log in.';
      }
    });
  }
