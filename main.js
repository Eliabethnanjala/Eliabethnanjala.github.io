{
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const chips = a => '<div class="chips">' + a.map(t => '<span>' + esc(t) + '</span>').join('') + '</div>';

  // ---------- Projects: edit this list ----------
  const projects = [
    {big:true, t:'BookEase: salon booking app', cat:'Full stack', k:'book',
     d:'A live booking system for Aura Salon & Spa. Clients create an account, pick one or more services, see only the times when a stylist is free, and follow their booking status in their account while the salon confirms appointments.',
     s:['React','Node.js','Express','PostgreSQL','Supabase','Cloudflare Workers'], live:'https://bookease.elizabethnanjala658.workers.dev', code:''},
    {t:'Voren Fashion KE: online clothing store', cat:'Full stack', k:'shop',
     d:'A clothing store built from scratch with a mobile-friendly shop, cart, M-Pesa STK Push checkout, printable receipts and a secure admin dashboard for products, stock and orders.',
     s:['JavaScript','PHP 8','MySQL','M-Pesa Daraja API'], live:'', code:'https://github.com/Eliabethnanjala/VOREN-FASHION.KE'},
    {t:'Authentication login system', cat:'Web apps', k:'login',
     d:'A login and sign-up flow that verifies a user before giving access to an application, with form validation and protected pages.',
     s:['HTML','CSS','JavaScript'], live:'', code:'https://github.com/Eliabethnanjala/AUTHENTICATION-LOGIN-SYSTEM'},
    {t:'Interactive image gallery', cat:'Web apps', k:'gallery',
     d:'A responsive image gallery built to practise DOM manipulation and event handling, with interactive viewing on any screen size.',
     s:['HTML5','CSS3','JavaScript'], live:'', code:'https://github.com/Eliabethnanjala/Image-Gallery'},
    {t:'Fruit website', cat:'E-commerce', k:'fruit',
     d:'A colourful fruit shop website with product sections and interactive elements built in vanilla JavaScript.',
     s:['HTML','CSS','JavaScript'], live:'', code:'https://github.com/Eliabethnanjala/Fruit-Website'},
    {t:'Glassmorphism login form', cat:'UI design', k:'glass',
     d:'A login form with frosted-glass styling, layered transparency and smooth interactions in vanilla JavaScript and CSS.',
     s:['CSS','JavaScript'], live:'', code:'https://github.com/Eliabethnanjala/Glassmorphism-Form'},
    {t:'Neumorphic form', cat:'UI design', k:'neu',
     d:'A soft UI web form where elements look raised from or pressed into the background, using layered shadows.',
     s:['HTML','CSS'], live:'', code:'https://github.com/Eliabethnanjala/Neumorphic-form'},
    {t:'Multi-coloured text animation', cat:'UI design', k:'text',
     d:'A glowing text effect with smooth, looping colour transitions built with CSS animations and JavaScript.',
     s:['HTML','CSS','JavaScript'], live:'', code:'https://github.com/Eliabethnanjala/Multi-colored-text-animation'}
  ];

  const shot = kind => {
    const c2 = '#1a6a4e', L = '#c8f169', M = '#7ee2b8', W = '#f3faf6';
    const body = {
      shop:'<rect x="24" y="48" width="96" height="74" rx="8" fill="'+c2+'"/><rect x="132" y="48" width="96" height="74" rx="8" fill="'+c2+'"/><rect x="240" y="48" width="96" height="74" rx="8" fill="'+c2+'"/><circle cx="72" cy="85" r="18" fill="'+M+'" opacity=".7"/><rect x="160" y="70" width="40" height="34" rx="6" fill="'+M+'" opacity=".7"/><path d="M268 104l20-30 20 30Z" fill="'+M+'" opacity=".7"/><rect x="24" y="132" width="60" height="9" rx="4" fill="'+W+'" opacity=".7"/><rect x="132" y="132" width="60" height="9" rx="4" fill="'+W+'" opacity=".7"/><rect x="240" y="132" width="60" height="9" rx="4" fill="'+W+'" opacity=".7"/><rect x="24" y="148" width="36" height="9" rx="4" fill="'+L+'"/><rect x="132" y="148" width="36" height="9" rx="4" fill="'+L+'"/><rect x="240" y="148" width="36" height="9" rx="4" fill="'+L+'"/><rect x="290" y="12" width="48" height="18" rx="9" fill="'+L+'"/>',
      board:'<rect x="24" y="46" width="96" height="120" rx="8" fill="'+c2+'"/><rect x="132" y="46" width="96" height="120" rx="8" fill="'+c2+'"/><rect x="240" y="46" width="96" height="120" rx="8" fill="'+c2+'"/><rect x="32" y="56" width="80" height="26" rx="5" fill="'+W+'" opacity=".85"/><rect x="32" y="88" width="80" height="26" rx="5" fill="'+L+'"/><rect x="140" y="56" width="80" height="26" rx="5" fill="'+W+'" opacity=".85"/><rect x="248" y="56" width="80" height="26" rx="5" fill="'+W+'" opacity=".85"/><rect x="248" y="88" width="80" height="26" rx="5" fill="'+M+'"/>',
      chart:'<rect x="24" y="46" width="200" height="120" rx="8" fill="'+c2+'"/><path d="M36 148 L76 122 L116 130 L156 92 L208 70" stroke="'+L+'" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="236" y="46" width="100" height="56" rx="8" fill="'+c2+'"/><rect x="236" y="110" width="100" height="56" rx="8" fill="'+c2+'"/><rect x="248" y="62" width="50" height="14" rx="4" fill="'+W+'"/><rect x="248" y="126" width="70" height="14" rx="4" fill="'+M+'"/>',
      book:'<rect x="24" y="46" width="200" height="120" rx="8" fill="'+c2+'"/>'+[0,1,2,3,4,5].map(i=>[0,1,2].map(j=>'<rect x="'+(36+i*31)+'" y="'+(60+j*34)+'" width="24" height="24" rx="5" fill="'+((i+j)%4==1?L:(i==4&&j==2?M:'#0b3b2c'))+'"/>').join('')).join('')+'<rect x="236" y="46" width="100" height="26" rx="13" fill="'+M+'"/><rect x="236" y="80" width="100" height="26" rx="13" fill="#0b3b2c"/><rect x="236" y="114" width="100" height="26" rx="13" fill="#0b3b2c"/><rect x="236" y="146" width="100" height="20" rx="10" fill="'+L+'"/>',
      login:'<rect x="110" y="46" width="140" height="124" rx="10" fill="'+c2+'"/><circle cx="180" cy="70" r="12" fill="'+M+'"/><rect x="126" y="92" width="108" height="16" rx="5" fill="#062219"/><rect x="126" y="114" width="108" height="16" rx="5" fill="#062219"/><rect x="126" y="140" width="108" height="18" rx="6" fill="'+L+'"/>',
      glass:'<circle cx="120" cy="80" r="44" fill="'+L+'" opacity=".8"/><circle cx="250" cy="140" r="38" fill="'+M+'" opacity=".8"/><rect x="110" y="50" width="140" height="118" rx="14" fill="'+W+'" opacity=".18" stroke="'+W+'" stroke-opacity=".5"/><rect x="128" y="78" width="104" height="14" rx="5" fill="'+W+'" opacity=".35"/><rect x="128" y="100" width="104" height="14" rx="5" fill="'+W+'" opacity=".35"/><rect x="128" y="130" width="104" height="18" rx="6" fill="'+W+'" opacity=".8"/>',
      neu:'<rect x="96" y="48" width="168" height="120" rx="18" fill="#11513c" stroke="#1d6a50"/><rect x="116" y="70" width="128" height="18" rx="9" fill="#0b3b2c"/><rect x="116" y="98" width="128" height="18" rx="9" fill="#0b3b2c"/><rect x="146" y="130" width="68" height="22" rx="11" fill="#1a6a4e" stroke="'+M+'" stroke-opacity=".5"/>',
      gallery:'<rect x="24" y="46" width="100" height="56" rx="6" fill="'+M+'" opacity=".8"/><rect x="130" y="46" width="100" height="56" rx="6" fill="'+L+'" opacity=".8"/><rect x="236" y="46" width="100" height="56" rx="6" fill="'+c2+'"/><rect x="24" y="108" width="100" height="56" rx="6" fill="'+c2+'"/><rect x="130" y="108" width="100" height="56" rx="6" fill="'+M+'" opacity=".6"/><rect x="236" y="108" width="100" height="56" rx="6" fill="'+L+'" opacity=".6"/><path d="M246 94l20-24 16 16 10-10 20 18Z" fill="#0b3b2c" opacity=".6"/>',
      fruit:'<circle cx="80" cy="104" r="34" fill="#ff7b72"/><path d="M80 70c4-10 12-14 20-14-2 8-8 14-20 14Z" fill="'+L+'"/><circle cx="170" cy="110" r="30" fill="#f5b041"/><circle cx="256" cy="104" r="34" fill="'+L+'"/><rect x="40" y="150" width="80" height="12" rx="6" fill="'+W+'" opacity=".7"/><rect x="236" y="14" width="100" height="10" rx="5" fill="'+M+'"/>',
      text:'<text x="180" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="46"><tspan fill="'+L+'">Hel</tspan><tspan fill="'+M+'">lo</tspan><tspan fill="#ff7b72"> W</tspan><tspan fill="#f5d76e">orld</tspan></text>',
      api:'<rect x="24" y="46" width="312" height="120" rx="8" fill="#062219"/><g font-family="JetBrains Mono,monospace" font-size="13"><text x="40" y="74" fill="'+L+'">GET</text><text x="80" y="74" fill="'+W+'">/api/bookings</text><text x="270" y="74" fill="'+M+'">200</text><text x="40" y="102" fill="'+L+'">POST</text><text x="88" y="102" fill="'+W+'">/api/bookings</text><text x="270" y="102" fill="'+M+'">201</text><text x="40" y="130" fill="'+L+'">PATCH</text><text x="96" y="130" fill="'+W+'">/api/users/:id</text><text x="270" y="130" fill="'+M+'">200</text></g>'
    }[kind];
    return '<svg class="shot" viewBox="0 0 360 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="360" height="180" fill="#11513c"/><rect width="360" height="34" fill="#082d22"/><circle cx="18" cy="17" r="5" fill="#ff7b72"/><circle cx="34" cy="17" r="5" fill="#f5d76e"/><circle cx="50" cy="17" r="5" fill="#7ee2b8"/><rect x="70" y="10" width="140" height="14" rx="7" fill="#104a37"/>' + body + '</svg>';
  };

  const cats = ['All', ...new Set(projects.map(p => p.cat))];
  let cur = 'All';
  const drawProjects = () => {
    $('filters').innerHTML = cats.map(c => '<button type="button" data-c="' + esc(c) + '" aria-pressed="' + (c === cur) + '">' + esc(c) + '</button>').join('');
    $('plist').innerHTML = projects.filter(p => cur === 'All' || p.cat === cur).map(p =>
      '<article class="proj' + (p.big && cur === 'All' ? ' big' : '') + '">' + shot(p.k) +
      '<div class="in"><span class="tag">' + esc(p.cat) + '</span><h3>' + esc(p.t) + '</h3><p>' + esc(p.d) + '</p>' + chips(p.s) +
      '<div class="acts">' + (p.live ? '<a href="' + esc(p.live) + '" rel="noopener">Visit live site →</a>' : '') + (p.code ? '<a href="' + esc(p.code) + '" rel="noopener">View code on GitHub →</a>' : '') + '</div></div></article>'
    ).join('');
  };
  if ($('plist')) {
    $('filters').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { cur = b.dataset.c; drawProjects(); } });
    drawProjects();
  }
  if ($('featured')) {
    $('featured').innerHTML = projects.slice(0, 2).map(p =>
      '<article class="proj">' + shot(p.k) + '<div class="in"><span class="tag">' + esc(p.cat) + '</span><h3>' + esc(p.t) + '</h3><p>' + esc(p.d) + '</p>' + chips(p.s) +
      '<div class="acts">' + (p.live ? '<a href="' + esc(p.live) + '" rel="noopener">Visit live site →</a>' : '') + (p.code ? '<a href="' + esc(p.code) + '" rel="noopener">View code on GitHub →</a>' : '') + '</div></div></article>'
    ).join('');
  }

  // ---------- Skills ----------
  const icons = {
    front:'<svg width="38" height="38" viewBox="0 0 36 36"><rect x="3" y="6" width="30" height="24" rx="4" fill="#7ee2b8"/><rect x="3" y="6" width="30" height="6" rx="3" fill="#4fb98f"/><path d="m14 17-4 4 4 4M22 17l4 4-4 4" stroke="#0a2a1f" stroke-width="2.2" fill="none"/></svg>',
    back:'<svg width="38" height="38" viewBox="0 0 36 36"><rect x="5" y="5" width="26" height="11" rx="3" fill="#1a6a4e" stroke="#7ee2b8"/><rect x="5" y="20" width="26" height="11" rx="3" fill="#1a6a4e" stroke="#7ee2b8"/><circle cx="11" cy="10.5" r="2" fill="#c8f169"/><circle cx="11" cy="25.5" r="2" fill="#c8f169"/></svg>',
    data:'<svg width="38" height="38" viewBox="0 0 36 36"><ellipse cx="18" cy="9" rx="12" ry="5" fill="#e0fa9e"/><path d="M6 9v18c0 2.8 5.4 5 12 5s12-2.2 12-5V9c0 2.8-5.4 5-12 5S6 11.8 6 9Z" fill="#c8f169"/><path d="M6 18c0 2.8 5.4 5 12 5s12-2.2 12-5" stroke="#e0fa9e" fill="none"/></svg>',
    ops:'<svg width="38" height="38" viewBox="0 0 36 36"><path d="M10 27a7 7 0 0 1-.6-14 9 9 0 0 1 17.3 2.2A6 6 0 0 1 26 27Z" fill="#7ee2b8"/><path d="m15 20 3-3 3 3M18 17v7" stroke="#0a2a1f" stroke-width="2.2" fill="none"/></svg>'
  };
  const lvl = {3:['Advanced','92%'],2:['Proficient','72%'],1:['Learning','40%']};
  const skills = [
    {k:'front', t:'Frontend', s:[['React',2],['JavaScript and the DOM',3],['HTML5 and CSS3',3],['Bootstrap and responsive design',3]]},
    {k:'back', t:'Backend', s:[['Node.js',2],['Express.js',2],['PHP',2],['REST APIs',2],['Authentication',2],['M-Pesa payments',2]]},
    {k:'data', t:'Databases', s:[['PostgreSQL',2],['Supabase',2],['MySQL',2]]},
    {k:'ops', t:'Tools and deployment', s:[['Git and GitHub',3],['Cloudflare Workers',2],['VS Code',3]]}
  ];
  if ($('sgrid')) $('sgrid').innerHTML = skills.map(x =>
    '<article class="layer"><header>' + icons[x.k] + '<h3>' + esc(x.t) + '</h3></header><div class="bars">' +
    x.s.map(([n, l]) => '<div class="bar"><span>' + esc(n) + '</span><em>' + lvl[l][0] + '</em><i style="--w:' + lvl[l][1] + '"></i></div>').join('') +
    '</div></article>').join('');
  if ($('tools')) $('tools').insertAdjacentHTML('beforeend', '<div class="chips">' + ['Glassmorphism','Neumorphism','CSS animations','UI design','Figma'].map(t => '<span>' + esc(t) + '</span>').join('') + '</div>');

  // ---------- Connect: edit links ----------
  const so = {
    gh:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"/></svg>',
    li:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z"/></svg>',
    x:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8Zm-1.1 16.2h1.7L7.4 4.7H5.6Z"/></svg>',
    live:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    dev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5V5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-1.5ZM8 7h6M8 11h8"/></svg>'
  };
  const socials = [
    {i:'gh', n:'GitHub', h:'@Eliabethnanjala', u:'https://github.com/Eliabethnanjala'},
    {i:'li', n:'LinkedIn', h:'Connect professionally', u:'https://www.linkedin.com/in/elizabeth-nanjala-86a055365'},
    {i:'live', n:'BookEase', h:'See my live project', u:'https://bookease.elizabethnanjala658.workers.dev'}
  ];
  if ($('socials')) $('socials').innerHTML = socials.map(s =>
    '<a href="' + esc(s.u) + '" rel="noopener">' + so[s.i] + '<span><b>' + esc(s.n) + '</b><small>' + esc(s.h) + '</small></span></a>'
  ).join('');

  // ---------- Contact ----------
  $('yr').textContent = new Date().getFullYear();
  if ($('form')) {
  const copy = $('copy');
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('email').textContent); copy.textContent = 'Copied'; }
    catch (e) { copy.textContent = 'Select to copy'; }
    setTimeout(() => copy.textContent = 'Copy', 1800);
  });

  $('form').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, out = $('sent');
    if (!f.checkValidity()) { out.textContent = 'Please fill in your name, a valid email and a message.'; out.classList.add('on'); return; }
    const to = $('email').textContent;
    const subj = encodeURIComponent($('ctype').value + ' from ' + $('cname').value);
    const body = encodeURIComponent($('cmsg').value + '\n\n' + $('cname').value + ' (' + $('cmail').value + ')');
    out.innerHTML = 'Thanks! Your message is ready. <a href="mailto:' + esc(to) + '?subject=' + subj + '&body=' + body + '">Open it in your email app</a> to send it, or write to ' + esc(to) + ' directly.';
    out.classList.add('on');
  });
  }
}
