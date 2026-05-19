// ===== Reusable Navbar Component =====
(function () {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  const navbarHTML = `
    <nav class="nav-glass fixed top-0 left-0 w-full z-50 transition-all duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <!-- Logo + Brand -->
          <a href="index.html" class="flex items-center gap-3 group">
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg group-hover:shadow-amber-400/30 transition-all duration-300">
              <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <div>
              <h1 class="text-lg font-bold text-gray-900 dark:text-white leading-tight">Headlight</h1>
              <p class="text-[10px] font-medium text-amber-500 -mt-1 tracking-widest uppercase">Restoration</p>
            </div>
          </a>

          <!-- Desktop Nav -->
          <div class="hidden lg:flex items-center gap-1">
            <!-- Home Dropdown -->
            <div class="relative group">
              <button class="nav-link px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:text-amber-500 dark:hover:text-amber-400 transition-all duration-300 flex items-center gap-1" id="homeDropdownBtn">
                Home
                <svg class="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              <div class="dropdown-menu absolute top-full left-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 z-50">
                <a href="index.html" class="block px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-500 transition-all duration-200 rounded-lg mx-2 ${currentPath === 'index.html' ? 'bg-amber-50 dark:bg-amber-900/30 shadow-sm text-amber-500' : ''}">
                  <div class="flex items-center gap-3">
                    <svg class="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
                    <span>Home 1</span>
                  </div>
                </a>
                <a href="home2.html" class="block px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-500 transition-all duration-200 rounded-lg mx-2 ${currentPath === 'home2.html' ? 'bg-amber-50 dark:bg-amber-900/30 shadow-sm text-amber-500' : ''}">
                  <div class="flex items-center gap-3">
                    <svg class="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
                    <span>Home 2</span>
                  </div>
                </a>
              </div>
            </div>

            <a href="about.html" class="nav-link px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${currentPath === 'about.html' ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/30 shadow-sm active' : 'text-gray-700 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-gray-100 dark:hover:bg-gray-800'}">About</a>
            <a href="services.html" class="nav-link px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${currentPath === 'services.html' ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/30 shadow-sm active' : 'text-gray-700 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-gray-100 dark:hover:bg-gray-800'}">Services</a>
            <a href="lens-polish.html" class="nav-link px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${currentPath === 'lens-polish.html' ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/30 shadow-sm active' : 'text-gray-700 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-gray-100 dark:hover:bg-gray-800'}"> Polish</a>
            <a href="pricing.html" class="nav-link px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${currentPath === 'pricing.html' ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/30 shadow-sm active' : 'text-gray-700 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-gray-100 dark:hover:bg-gray-800'}">Pricing</a>
            <a href="contact.html" class="nav-link px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${currentPath === 'contact.html' ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/30 shadow-sm active' : 'text-gray-700 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-gray-100 dark:hover:bg-gray-800'}">Contact</a>
          </div>

          <!-- Right Section -->
          <div class="flex items-center gap-2 sm:gap-3">
            <!-- Language/Direction Toggle (desktop) -->
            <button id="rtlToggle" style="display:none" title="Toggle Language Direction" aria-label="Toggle RTL/LTR" class="dir-toggle-btn flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:border-amber-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-all duration-300 text-xs font-semibold tracking-wide shadow-sm hover:shadow-md">
              <!-- Globe icon -->
              <svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/>
              </svg>
              <span id="rtlToggleLabel" class="leading-none">LTR</span>
              <!-- Animated swap arrows -->
              <svg class="w-3 h-3 flex-shrink-0 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 7h12m0 0l-4-4m4 4l-4 4M4 17h12m0 0l-4-4m4 4l-4 4"/>
              </svg>
            </button>

            <!-- Dark Mode Toggle -->
            <button id="darkModeToggle" style="display:none" class="p-2 text-gray-600 dark:text-gray-400 hover:text-amber-500 dark:hover:text-amber-400 transition-all duration-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800" title="Toggle Dark Mode">
              <svg id="sunIcon" class="w-5 h-5 hidden dark:block" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
              </svg>
              <svg id="moonIcon" class="w-5 h-5 block dark:hidden" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
              </svg>
            </button>

            <!-- Login & Signup (Desktop) -->
            <a href="login.html" class="hidden lg:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-amber-500 transition-all duration-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/>
              </svg>
              Login
            </a>
            <a href="signup.html" class="btn-primary btn-nav !hidden lg:!inline-flex">
              Sign Up
            </a>

            <!-- Mobile Menu Toggle -->
            <button id="mobileMenuBtn" class="lg:hidden p-2 text-gray-600 dark:text-gray-400 hover:text-amber-500 transition-all duration-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              <svg id="menuIcon" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
              <svg id="closeIcon" class="w-6 h-6 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div id="mobileMenu" class="mobile-menu lg:hidden bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-gray-800">
        <div class="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
          <div class="space-y-1">
            <button id="mobileHomeToggle" class="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-500 transition-all">
              <span>Home</span>
              <svg id="mobileHomeArrow" class="w-4 h-4 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            <div id="mobileHomeDropdown" class="hidden ps-4 space-y-1">
              <a href="index.html" class="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20 rounded-lg transition-all ${currentPath === 'index.html' ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/30 shadow-sm' : ''}">
                <svg class="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
                Home 1
              </a>
              <a href="home2.html" class="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20 rounded-lg transition-all ${currentPath === 'home2.html' ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/30 shadow-sm' : ''}">
                <svg class="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
                Home 2
              </a>
            </div>
          </div>

          <a href="about.html" class="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-500 transition-all ${currentPath === 'about.html' ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/30 shadow-sm' : ''}">
            <svg class="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
            About
          </a>
          <a href="services.html" class="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-500 transition-all ${currentPath === 'services.html' ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/30 shadow-sm' : ''}">
            <svg class="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>
            Services
          </a>
          <a href="lens-polish.html" class="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-500 transition-all ${currentPath === 'lens-polish.html' ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/30 shadow-sm' : ''}">
            <svg class="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
             Polish
          </a>
          <a href="pricing.html" class="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-500 transition-all ${currentPath === 'pricing.html' ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/30 shadow-sm' : ''}">
            <svg class="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 24 24"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/></svg>
            Pricing
          </a>
          <a href="contact.html" class="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-500 transition-all ${currentPath === 'contact.html' ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/30 shadow-sm' : ''}">
            <svg class="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
            Contact
          </a>

          <div class="border-t border-gray-100 dark:border-gray-800 my-3 pt-3">
            <button id="mobileDarkModeToggle" class="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-500 transition-all mb-1">
              <svg class="w-4 h-4 hidden dark:block" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
              </svg>
              <svg class="w-4 h-4 block dark:hidden" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
              </svg>
              <span class="dark:hidden">Dark Mode</span>
              <span class="hidden dark:inline">Light Mode</span>
            </button>
            <button id="mobileRtlToggle" class="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-500 transition-all mb-1">
              <!-- Globe icon -->
              <svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/>
              </svg>
              <span class="flex-1 text-start" id="mobileRtlToggleLabel">Switch to RTL</span>
              <!-- State pill badge -->
              <span id="mobileRtlBadge" class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400">LTR</span>
            </button>
            <a href="login.html" class="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-500 transition-all">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/>
              </svg>
              Login
            </a>
            <a href="signup.html" class="flex items-center gap-3 px-4 py-3 text-sm font-medium text-amber-500 bg-amber-50 dark:bg-amber-900/20 rounded-lg hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-all mt-1 whitespace-nowrap">
              <svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
              </svg>
              Sign Up
            </a>
          </div>
        </div>
      </div>
    </nav>
    <!-- Mobile Backdrop -->
    <div id="mobileBackdrop" class="mobile-backdrop"></div>
    <!-- Spacer for fixed navbar -->
    <div class="h-20"></div>
  `;

  // Insert navbar at the beginning of body
  const insertNavbar = () => {
    document.body.insertAdjacentHTML('afterbegin', navbarHTML);

    // Initialize Navbar Logic
    
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileBackdrop = document.getElementById('mobileBackdrop');
    const menuIcon = document.getElementById('menuIcon');
    const closeIcon = document.getElementById('closeIcon');

    if (mobileMenuBtn && mobileMenu) {
      function toggleMobileMenu(open) {
        const isOpen = open !== undefined ? open : !mobileMenu.classList.contains('open');
        mobileMenu.classList.toggle('open', isOpen);
        if (mobileBackdrop) mobileBackdrop.classList.toggle('show', isOpen);
        menuIcon.classList.toggle('hidden', isOpen);
        closeIcon.classList.toggle('hidden', !isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
      }

      mobileMenuBtn.addEventListener('click', function () {
        toggleMobileMenu();
      });

      if (mobileBackdrop) {
        mobileBackdrop.addEventListener('click', function () {
          toggleMobileMenu(false);
        });
      }

      const mobileLinks = mobileMenu.querySelectorAll('a');
      mobileLinks.forEach(link => {
        link.addEventListener('click', function () {
          toggleMobileMenu(false);
        });
      });
    }

    // 2. Mobile Home Dropdown
    const mobileHomeToggle = document.getElementById('mobileHomeToggle');
    const mobileHomeDropdown = document.getElementById('mobileHomeDropdown');
    const mobileHomeArrow = document.getElementById('mobileHomeArrow');

    if (mobileHomeToggle && mobileHomeDropdown) {
      mobileHomeToggle.addEventListener('click', function () {
        mobileHomeDropdown.classList.toggle('hidden');
        if (mobileHomeArrow) {
          mobileHomeArrow.style.transform = mobileHomeDropdown.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(180deg)';
        }
      });
    }

    // 3. Dark Mode Toggles (Desktop & Mobile)
    const darkModeToggles = [document.getElementById('darkModeToggle'), document.getElementById('mobileDarkModeToggle')];
    
    if (localStorage.getItem('darkMode') === 'true') {
      document.documentElement.classList.add('dark');
    }

    darkModeToggles.forEach(toggle => {
      if (toggle) {
        toggle.addEventListener('click', function () {
          document.documentElement.classList.toggle('dark');
          localStorage.setItem('darkMode', document.documentElement.classList.contains('dark'));
        });
      }
    });

    // 4. RTL / LTR Direction Toggle — Universal system
    const rtlToggle        = document.getElementById('rtlToggle');
    const rtlToggleLabel   = document.getElementById('rtlToggleLabel');
    const mobileRtlToggle  = document.getElementById('mobileRtlToggle');
    const mobileRtlLabel   = document.getElementById('mobileRtlToggleLabel');
    const mobileRtlBadge   = document.getElementById('mobileRtlBadge');

    // Apply persisted RTL state on load
    const isRtlStored = localStorage.getItem('rtl') === 'true';
    if (isRtlStored) {
      document.body.classList.add('rtl');
      document.documentElement.setAttribute('dir', 'rtl');
      document.documentElement.setAttribute('lang', 'ar');
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
    }

    // Sync all RTL button visuals to current state
    function syncRtlButtons() {
      const isRtl = document.body.classList.contains('rtl');

      // Desktop pill button
      if (rtlToggleLabel) {
        rtlToggleLabel.textContent = isRtl ? 'RTL' : 'LTR';
      }
      if (rtlToggle) {
        rtlToggle.style.background = isRtl
          ? 'linear-gradient(135deg,#f59e0b,#d97706)'
          : '';
        rtlToggle.style.color  = isRtl ? '#fff' : '';
        rtlToggle.style.border = isRtl ? '1px solid #f59e0b' : '';
      }

      // Mobile menu badge + label
      if (mobileRtlLabel) mobileRtlLabel.textContent = isRtl ? 'Switch to LTR' : 'Switch to RTL';
      if (mobileRtlBadge) mobileRtlBadge.textContent = isRtl ? 'RTL' : 'LTR';
    }

    function applyRTL(isRtl) {
      if (isRtl) {
        document.body.classList.add('rtl');
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
      } else {
        document.body.classList.remove('rtl');
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.removeAttribute('lang');
      }
      localStorage.setItem('rtl', isRtl);
      syncRtlButtons();
      // Dispatch event so other page scripts can react
      document.dispatchEvent(new CustomEvent('rtl-change', { detail: { isRtl } }));
    }

    function toggleRTL() {
      applyRTL(!document.body.classList.contains('rtl'));
    }

    if (rtlToggle)       rtlToggle.addEventListener('click', toggleRTL);
    if (mobileRtlToggle) mobileRtlToggle.addEventListener('click', toggleRTL);

    syncRtlButtons(); // Set initial visual state

    // 5. Show desktop-only buttons (darkModeToggle & rtlToggle) only on lg+ screens
    //    Uses JS instead of Tailwind classes because navbar HTML is injected dynamically
    //    and Tailwind CDN may not scan dynamically inserted content.
    const desktopOnlyBtns = [document.getElementById('darkModeToggle'), document.getElementById('rtlToggle')];
    function syncDesktopButtons() {
      const isDesktop = window.innerWidth >= 1024;
      desktopOnlyBtns.forEach(btn => {
        if (btn) btn.style.display = isDesktop ? 'inline-flex' : 'none';
      });
    }
    syncDesktopButtons();
    window.addEventListener('resize', syncDesktopButtons);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', insertNavbar);
  } else {
    insertNavbar();
  }
})();
