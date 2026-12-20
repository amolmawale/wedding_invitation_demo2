export function scrollInvitationToTop() {
  const html = document.documentElement;
  const body = document.body;
  const htmlBehavior = html.style.scrollBehavior;
  const bodyBehavior = body.style.scrollBehavior;

  html.style.scrollBehavior = 'auto';
  body.style.scrollBehavior = 'auto';
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  html.scrollTop = 0;
  body.scrollTop = 0;
  html.style.scrollBehavior = htmlBehavior;
  body.style.scrollBehavior = bodyBehavior;
}

export function lockInvitationScroll() {
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
}

export function unlockInvitationScroll() {
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
}
