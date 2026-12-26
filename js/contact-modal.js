/* Nines Media: open the contact form in a popup from any contact link */
(function () {
  if (location.pathname.replace(/\/$/, '') === '/contact.html') return;
  var css = '\
.nm-cm{position:fixed;inset:0;z-index:10000;display:none;align-items:center;justify-content:center;padding:1rem;background:rgba(10,10,10,.6);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}\
.nm-cm.open{display:flex;animation:nmcmf .2s ease}\
@keyframes nmcmf{from{opacity:0}to{opacity:1}}\
.nm-cm-box{background:#fff;color:#0a0a0a;width:100%;max-width:560px;max-height:calc(100vh - 2rem);overflow:auto;border-radius:8px;padding:clamp(1.5rem,4vw,2.5rem);position:relative;box-shadow:0 30px 80px rgba(0,0,0,.35);font-family:Inter,system-ui,sans-serif}\
.nm-cm-x{position:absolute;top:.75rem;right:.75rem;width:40px;height:40px;border:0;background:transparent;font-size:1.6rem;line-height:1;cursor:pointer;color:#555;border-radius:50%}\
.nm-cm-x:hover{background:#f2f2f0}\
.nm-cm-label{font-size:.72rem;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:#FF2D6B;margin:0 0 .5rem}\
.nm-cm h2{font-family:"Barlow Condensed",Inter,sans-serif;font-weight:700;font-size:clamp(1.9rem,5vw,2.4rem);line-height:1;text-transform:uppercase;margin:0 0 .5rem}\
.nm-cm p.nm-cm-sub{color:#666;font-size:.95rem;line-height:1.6;margin:0 0 1.5rem}\
.nm-cm form{display:flex;flex-direction:column;gap:1rem}\
.nm-cm .r{display:grid;grid-template-columns:1fr 1fr;gap:1rem}\
.nm-cm label{display:block;font-size:.75rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#333;margin-bottom:.35rem}\
.nm-cm input,.nm-cm select,.nm-cm textarea{width:100%;box-sizing:border-box;padding:.75rem .85rem;border:1px solid #ddd;border-radius:4px;font:inherit;font-size:1rem;background:#fff;color:#0a0a0a}\
.nm-cm textarea{min-height:110px;resize:vertical}\
.nm-cm input:focus,.nm-cm select:focus,.nm-cm textarea:focus{outline:none;border-color:#FF2D6B;box-shadow:0 0 0 3px rgba(255,45,107,.15)}\
.nm-cm button[type=submit]{align-self:flex-start;background:#0a0a0a;color:#fff;border:0;padding:.95rem 1.6rem;font-size:.8rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;border-radius:2px}\
.nm-cm button[type=submit]:hover{background:#FF2D6B}\
.nm-cm button[disabled]{opacity:.6;cursor:wait}\
.nm-cm .st{font-size:.92rem;line-height:1.5}.nm-cm .st.ok{color:#1a8f4d}.nm-cm .st.err{color:#c0123f}\
.nm-cm .alt{font-size:.85rem;color:#777;margin-top:.25rem}.nm-cm .alt a{color:#0a0a0a}\
@media(max-width:520px){.nm-cm .r{grid-template-columns:1fr}}\
@media(prefers-color-scheme:dark){:root:not([data-theme=light]) .nm-cm-box{background:#141414;color:#fff}:root:not([data-theme=light]) .nm-cm h2{color:#fff}:root:not([data-theme=light]) .nm-cm label{color:#ccc}:root:not([data-theme=light]) .nm-cm input,:root:not([data-theme=light]) .nm-cm select,:root:not([data-theme=light]) .nm-cm textarea{background:#0a0a0a;color:#fff;border-color:#333}:root:not([data-theme=light]) .nm-cm button[type=submit]{background:#FF2D6B}:root:not([data-theme=light]) .nm-cm .alt a{color:#fff}}\
:root[data-theme=dark] .nm-cm-box{background:#141414;color:#fff}:root[data-theme=dark] .nm-cm h2{color:#fff}:root[data-theme=dark] .nm-cm label{color:#ccc}:root[data-theme=dark] .nm-cm input,:root[data-theme=dark] .nm-cm select,:root[data-theme=dark] .nm-cm textarea{background:#0a0a0a;color:#fff;border-color:#333}:root[data-theme=dark] .nm-cm button[type=submit]{background:#FF2D6B}\
@media(prefers-reduced-motion:reduce){.nm-cm.open{animation:none}}\
.nm-cm-tab{position:fixed;left:0;top:50%;z-index:9990;transform:translateY(-50%) rotate(180deg);writing-mode:vertical-rl;background:#FF2D6B;color:#fff;border:0;padding:1.1rem .7rem;font:600 .75rem/1 Inter,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;cursor:pointer;border-radius:0 6px 6px 0;box-shadow:0 6px 20px rgba(255,45,107,.35);transition:padding .2s ease,background .2s ease}\
.nm-cm-tab:hover,.nm-cm-tab:focus-visible{background:#0a0a0a;padding-left:1rem}\
.nm-cm-tab:focus-visible{outline:2px solid #FF2D6B;outline-offset:2px}\
@media(max-width:760px){.nm-cm-tab{top:auto;bottom:1.25rem;left:1rem;transform:none;writing-mode:horizontal-tb;padding:.85rem 1.1rem;border-radius:30px;font-size:.7rem}.nm-cm-tab:hover{padding-left:1.1rem}}\
@media print{.nm-cm-tab{display:none}}';
  var opts = ['Google Ads / PPC Management', 'Facebook &amp; Meta Advertising', 'LinkedIn / YouTube / TikTok Ads', 'Social Media Management', 'Branding &amp; Creative Design', 'Content Creation', 'Digital Strategy &amp; AI Marketing', 'AI Visibility &amp; ChatGPT Listing', 'Website Design &amp; Development', 'White-label for agencies', 'Consulting &amp; Training', 'Something else'];
  var html = '<div class="nm-cm" id="nm-cm" role="dialog" aria-modal="true" aria-labelledby="nm-cm-h" aria-hidden="true"><div class="nm-cm-box">' +
    '<button type="button" class="nm-cm-x" aria-label="Close">&times;</button>' +
    '<p class="nm-cm-label">Get in touch</p><h2 id="nm-cm-h">Let\'s Talk</h2>' +
    '<p class="nm-cm-sub">Tell us about your business and we\'ll be in touch shortly.</p>' +
    '<form id="nm-cm-form" novalidate>' +
    '<input type="hidden" name="_subject" value="Website enquiry (popup form)"><input type="hidden" name="page" id="nm-cm-page">' +
    '<div class="r"><div><label for="nm-cm-fname">First Name</label><input id="nm-cm-fname" name="fname" placeholder="Jane" autocomplete="given-name" required></div>' +
    '<div><label for="nm-cm-lname">Last Name</label><input id="nm-cm-lname" name="lname" placeholder="Smith" autocomplete="family-name" required></div></div>' +
    '<div><label for="nm-cm-email">Email Address</label><input id="nm-cm-email" type="email" name="email" placeholder="jane@yourcompany.com" autocomplete="email" required></div>' +
    '<div><label for="nm-cm-subject">What can we help with?</label><select id="nm-cm-subject" name="subject"><option value="">Select a service...</option>' + opts.map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select></div>' +
    '<div><label for="nm-cm-message">Message</label><textarea id="nm-cm-message" name="message" placeholder="Tell us about your project or brand..."></textarea></div>' +
    '<div class="st" role="status" aria-live="polite"></div>' +
    '<button type="submit">Send Message</button>' +
    '<p class="alt">Prefer to chat? <a href="https://wa.me/27786975931">WhatsApp us</a> or call <a href="tel:+27786975931">078 697 5931</a>.</p>' +
    '</form></div></div>';
  var built = false, modal, form, st, lastFocus;
  var styled = false;
  function style() { if (styled) return; styled = true; var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); }
  function build() {
    if (built) return; built = true; style();
    var w = document.createElement('div'); w.innerHTML = html; modal = w.firstChild; document.body.appendChild(modal);
    form = modal.querySelector('form'); st = modal.querySelector('.st');
    modal.querySelector('.nm-cm-x').addEventListener('click', close);
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        var f = modal.querySelectorAll('button,input:not([type=hidden]),select,textarea,a[href]'); var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault(); st.className = 'st'; st.textContent = '';
      var bad = null;
      form.querySelectorAll('[required]').forEach(function (i) {
        var v = i.value.trim(), b = !v || (i.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
        i.style.borderColor = b ? '#c0123f' : ''; if (b && !bad) bad = i;
      });
      if (bad) { st.className = 'st err'; st.textContent = 'Please fill in your name and a valid email address.'; bad.focus(); return; }
      var btn = form.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Sending...';
      fetch('https://formspree.io/f/xvzjvjyy', { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form) })
        .then(function (r) { if (!r.ok) throw 0; st.className = 'st ok'; st.textContent = "Thanks for reaching out. We'll be in touch shortly."; form.reset();
          if (typeof gtag === 'function') gtag('event', 'generate_lead', { form_type: 'contact_popup' }); })
        .catch(function () { st.className = 'st err'; st.innerHTML = 'Something went wrong. Please try again, or email <a href="mailto:info@ninesmedia.co.za">info@ninesmedia.co.za</a>.'; })
        .then(function () { btn.disabled = false; btn.textContent = 'Send Message'; });
    });
  }
  function open(mode) {
    build(); lastFocus = document.activeElement;
    var q = mode === 'quote';
    modal.querySelector('.nm-cm-label').textContent = q ? 'Free quote' : 'Get in touch';
    modal.querySelector('#nm-cm-h').textContent = q ? 'Get a Free Quote' : "Let's Talk";
    modal.querySelector('input[name=_subject]').value = q ? 'Free quote request (popup form)' : 'Website enquiry (popup form)';
    modal.querySelector('#nm-cm-page').value = location.href;
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    setTimeout(function () { modal.querySelector('#nm-cm-fname').focus(); }, 50);
    if (typeof gtag === 'function') gtag('event', 'contact_popup_open');
  }
  function close() {
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var u; try { u = new URL(a.getAttribute('href'), location.href); } catch (x) { return; }
    if (u.origin !== location.origin || !/\/contact\.html$/.test(u.pathname) || u.hash) return;
    e.preventDefault(); open('contact');
  });
  function addTab() {
    if (document.querySelector('.nm-cm-tab')) return;
    style();
    var b = document.createElement('button'); b.type = 'button'; b.className = 'nm-cm-tab'; b.textContent = 'Get a Free Quote';
    b.setAttribute('aria-haspopup', 'dialog'); b.addEventListener('click', function () { open('quote'); });
    document.body.appendChild(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addTab); else addTab();
  window.nmOpenContact = open;
})();
