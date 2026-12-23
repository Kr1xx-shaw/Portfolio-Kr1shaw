// One viewport-based shell shared by Work, About and project pages.
const email = 'chris190731@qq.com';

export function portfolioShell(active) {
 const link = (id, label, url) => `<a href="${url}"${active === id ? ' aria-current="page"' : ''}>${active === id ? '→' : ''}${label}</a>`;
 return `
  <div class="site-chrome">
   <a class="site-brand" href="/">XICHEN ZHAO</a>
   <small class="site-copyright">© 2026 · Beijing / London / Hong Kong</small>
   <span class="site-menu-label">Menu</span>
   <button class="mobile-menu" aria-controls="site-nav" aria-label="Menu" aria-expanded="false" type="button"></button>
   <nav id="site-nav" class="site-nav" aria-label="Portfolio navigation">
    ${link('work', 'WORK', '/work')}${link('about', 'ABOUT', '/about')}
    <button type="button" class="contact-trigger" aria-haspopup="dialog" aria-controls="contact-card">CONTACT</button>
   </nav>
   <div class="site-meta">
    <div class="site-location">Visual / Multimedia<br>Beijing / London / Hong Kong</div>
    <a class="site-email" href="mailto:${email}">For inquiries&nbsp; <u>${email}</u></a>
   </div>
   <dialog class="contact-card" id="contact-card" aria-labelledby="contact-card-name">
    <div class="contact-card-panel">
     <div class="contact-card-heading">
      <h2 id="contact-card-name">XICHEN ZHAO</h2>
      <form method="dialog"><button type="submit" aria-label="Close contact card" autofocus>×</button></form>
     </div>
     <dl>
      <div><dt>China</dt><dd><a href="tel:+8613520592978">+86 13520592978</a></dd></div>
      <div><dt>UK</dt><dd><a href="tel:+447762843610">+44 7762843610</a></dd></div>
      <div><dt>Email</dt><dd><a href="mailto:${email}">${email}</a></dd></div>
      <div><dt>Instagram</dt><dd><a href="https://www.instagram.com/krisz510/" target="_blank" rel="noopener noreferrer">@krisz510</a></dd></div>
     </dl>
    </div>
   </dialog>
  </div>`;
}

export function bindContactCard(container) {
 const menu=container.querySelector('.mobile-menu');
 const shell=menu.closest('.site-chrome');
 function expand(open){
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Menu');
 }
 menu.addEventListener('click',()=>expand(menu.getAttribute('aria-expanded')!=='true'));
 shell.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){expand(false);menu.focus()}
 });
 shell.addEventListener('focusout',e=>{
  if(e.relatedTarget&&!shell.contains(e.relatedTarget))expand(false);
 });
 shell.querySelector('.site-nav').addEventListener('click',()=>expand(false));
 const trigger = container.querySelector('.contact-trigger');
 const card = container.querySelector('.contact-card');

 trigger.addEventListener('click', () => {
  trigger.focus({ preventScroll: true });
  card.showModal();
 });
 card.addEventListener('click', event => {
  if (event.target === card) card.close();
 });
 // The modal handles its own input instead of driving the page's scroll effects.
 card.addEventListener('keydown', event => event.stopPropagation());
 card.addEventListener('wheel', event => event.stopPropagation());
}
