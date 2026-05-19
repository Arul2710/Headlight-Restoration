// ===== Reusable Footer Component =====
(function () {
  const footerHTML = `
    <footer class="bg-slate-900 dark:bg-black relative overflow-hidden">
      <!-- Top Decorative Line -->
      <div class="h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600"></div>

     

      <!-- Main Footer Content -->
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          <!-- Column 1: Logo & Description -->
          <div class="sm:col-span-2 lg:col-span-1">
            <a href="index.html" class="flex items-center gap-3 mb-5">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg">
                <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <div>
                <h2 class="text-lg font-bold text-white leading-tight">Headlight</h2>
                <p class="text-[10px] font-medium text-amber-400 -mt-1 tracking-widest uppercase">Restoration</p>
              </div>
            </a>
            <p class="text-slate-400 text-sm leading-relaxed mb-6">
              Premium headlight restoration and lens polishing services. We bring clarity back to your drive with professional-grade restoration techniques and UV protection coating.
            </p>
            <!-- Social Icons -->
            <div class="flex items-center gap-2">
              <a href="#" class="social-icon bg-white/10 hover:!bg-amber-500 text-slate-400 hover:!text-white">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" class="social-icon bg-white/10 hover:!bg-amber-500 text-slate-400 hover:!text-white">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
              <a href="#" class="social-icon bg-white/10 hover:!bg-amber-500 text-slate-400 hover:!text-white">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="#" class="social-icon bg-white/10 hover:!bg-amber-500 text-slate-400 hover:!text-white">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
            </div>
          </div>

          <!-- Column 2: Quick Links -->
          <div>
            <h4 class="text-white font-semibold text-sm uppercase tracking-wider mb-5">Quick Links</h4>
            <ul class="space-y-3">
              <li><a href="index.html" class="text-slate-400 hover:text-amber-400 text-sm transition-all duration-300 flex items-center gap-2 group"><span class="w-1 h-1 bg-amber-500 rounded-full group-hover:w-2 transition-all duration-300"></span>Home</a></li>
              <li><a href="about.html" class="text-slate-400 hover:text-amber-400 text-sm transition-all duration-300 flex items-center gap-2 group"><span class="w-1 h-1 bg-amber-500 rounded-full group-hover:w-2 transition-all duration-300"></span>About Us</a></li>
              <li><a href="services.html" class="text-slate-400 hover:text-amber-400 text-sm transition-all duration-300 flex items-center gap-2 group"><span class="w-1 h-1 bg-amber-500 rounded-full group-hover:w-2 transition-all duration-300"></span>Services</a></li>
              <li><a href="lens-polish.html" class="text-slate-400 hover:text-amber-400 text-sm transition-all duration-300 flex items-center gap-2 group"><span class="w-1 h-1 bg-amber-500 rounded-full group-hover:w-2 transition-all duration-300"></span>Lens Polish</a></li>
              <li><a href="pricing.html" class="text-slate-400 hover:text-amber-400 text-sm transition-all duration-300 flex items-center gap-2 group"><span class="w-1 h-1 bg-amber-500 rounded-full group-hover:w-2 transition-all duration-300"></span>Pricing</a></li>
              <li><a href="contact.html" class="text-slate-400 hover:text-amber-400 text-sm transition-all duration-300 flex items-center gap-2 group"><span class="w-1 h-1 bg-amber-500 rounded-full group-hover:w-2 transition-all duration-300"></span>Contact</a></li>
            </ul>
          </div>

          <!-- Column 3: Services -->
          <div>
            <h4 class="text-white font-semibold text-sm uppercase tracking-wider mb-5">Our Services</h4>
            <ul class="space-y-3">
              <li><a href="services.html" class="text-slate-400 hover:text-amber-400 text-sm transition-all duration-300 flex items-center gap-2 group"><span class="w-1 h-1 bg-amber-500 rounded-full group-hover:w-2 transition-all duration-300"></span>Headlight Restoration</a></li>
              <li><a href="lens-polish.html" class="text-slate-400 hover:text-amber-400 text-sm transition-all duration-300 flex items-center gap-2 group"><span class="w-1 h-1 bg-amber-500 rounded-full group-hover:w-2 transition-all duration-300"></span>Lens Polishing</a></li>
              <li><a href="services.html" class="text-slate-400 hover:text-amber-400 text-sm transition-all duration-300 flex items-center gap-2 group"><span class="w-1 h-1 bg-amber-500 rounded-full group-hover:w-2 transition-all duration-300"></span>Scratch Removal</a></li>
              <li><a href="services.html" class="text-slate-400 hover:text-amber-400 text-sm transition-all duration-300 flex items-center gap-2 group"><span class="w-1 h-1 bg-amber-500 rounded-full group-hover:w-2 transition-all duration-300"></span>Foggy Lens Cleaning</a></li>
              <li><a href="services.html" class="text-slate-400 hover:text-amber-400 text-sm transition-all duration-300 flex items-center gap-2 group"><span class="w-1 h-1 bg-amber-500 rounded-full group-hover:w-2 transition-all duration-300"></span>UV Protection Coating</a></li>
              <li><a href="services.html" class="text-slate-400 hover:text-amber-400 text-sm transition-all duration-300 flex items-center gap-2 group"><span class="w-1 h-1 bg-amber-500 rounded-full group-hover:w-2 transition-all duration-300"></span>Car Light Enhancement</a></li>
            </ul>
          </div>

          <!-- Column 4: Contact Info -->
          <div>
            <h4 class="text-white font-semibold text-sm uppercase tracking-wider mb-5">Contact Info</h4>
            <ul class="space-y-4">
              <li class="flex items-start gap-3">
                <div class="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                </div>
                <div>
                  <p class="text-white text-sm font-medium">Email Us</p>
                  <a href="mailto:info@headlightrestoration.com" class="text-slate-400 hover:text-amber-400 text-sm transition-all">info@headlightrestoration.com</a>
                </div>
              </li>
              <li class="flex items-start gap-3">
                <div class="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                </div>
                <div>
                  <p class="text-white text-sm font-medium">Call Us</p>
                  <a href="tel:+1234567890" class="text-slate-400 hover:text-amber-400 text-sm transition-all">+1 (234) 567-890</a>
                </div>
              </li>
              <li class="flex items-start gap-3">
                <div class="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                </div>
                <div>
                  <p class="text-white text-sm font-medium">Our Location</p>
                  <p class="text-slate-400 text-sm">123 Auto Service Dr, Suite 100<br>Detroit, MI 48201</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Copyright Bar -->
      <div class="relative z-10 border-t border-white/10 py-6">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p class="text-slate-500 text-sm">&copy; ${new Date().getFullYear()} Headlight Restoration & Lens Polishing. All rights reserved.</p>
          <div class="flex items-center gap-4">
            <a href="#" class="text-slate-500 hover:text-amber-400 text-xs transition-all">Privacy Policy</a>
            <span class="text-slate-600">|</span>
            <a href="#" class="text-slate-500 hover:text-amber-400 text-xs transition-all">Terms of Service</a>
            <span class="text-slate-600">|</span>
            <a href="#" class="text-slate-500 hover:text-amber-400 text-xs transition-all">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  `;

  // Insert footer at the end of body
  const insertFooter = () => {
    document.body.insertAdjacentHTML('beforeend', footerHTML);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', insertFooter);
  } else {
    insertFooter();
  }
})();
