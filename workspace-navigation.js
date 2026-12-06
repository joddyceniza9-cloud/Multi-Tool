(() => {
  'use strict';

  const toggle = document.querySelector('.workspace-toggle');
  const sections = ['workspaceTopbar', 'workspaceHeading', 'workspaceTabs']
    .map(id => document.getElementById(id));

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    sections.forEach(section => { section.hidden = expanded; });
    document.body.classList.toggle('navigation-hidden', expanded);
    toggle.setAttribute('aria-expanded', String(!expanded));
    toggle.querySelector('span').textContent = expanded ? 'Show navigation' : 'Hide navigation';
  });
})();
