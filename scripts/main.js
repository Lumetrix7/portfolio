const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const roleText = document.querySelector('.role-text');
const roles = [
  'Software Developer',
  'Full-Stack Developer',
  'веб-разработчик',
  'создатель Telegram-ботов',
  'разработчик Mini Apps',
];

if (roleText && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let roleIndex = 0;
  let characterIndex = roles[roleIndex].length;
  let deleting = true;

  const typeRole = () => {
    const role = roles[roleIndex];
    roleText.textContent = role.slice(0, characterIndex);

    if (deleting) {
      characterIndex -= 1;
      if (characterIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    } else {
      characterIndex += 1;
      if (characterIndex > roles[roleIndex].length) {
        deleting = true;
        window.setTimeout(typeRole, 1500);
        return;
      }
    }

    window.setTimeout(typeRole, deleting ? 42 : 75);
  };

  window.setTimeout(typeRole, 1800);
}

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav?.classList.toggle('open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  });
});

const accentToggle = document.querySelector('.accent-toggle');
const toggleLabel = accentToggle?.querySelector('.toggle-label');

accentToggle?.addEventListener('click', () => {
  const isActive = accentToggle.getAttribute('aria-pressed') === 'true';
  accentToggle.setAttribute('aria-pressed', String(!isActive));
  document.body.classList.toggle('accent-mode', !isActive);
  if (toggleLabel) toggleLabel.textContent = isActive ? 'Включить подсветку' : 'Подсветка включена';
});

const contactDialog = document.querySelector('.contact-dialog');
document.querySelectorAll('[data-open-contact]').forEach((button) => {
  button.addEventListener('click', () => contactDialog?.showModal());
});

contactDialog?.querySelector('.dialog-close')?.addEventListener('click', () => contactDialog.close());
contactDialog?.addEventListener('click', (event) => {
  if (event.target === contactDialog) contactDialog.close();
});

const copyEmailButton = document.querySelector('[data-copy-email]');
const copyEmailLabel = document.querySelector('[data-copy-label]');
copyEmailButton?.addEventListener('click', async () => {
  const email = 'antigravityyy333@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const temporaryInput = document.createElement('textarea');
    temporaryInput.value = email;
    temporaryInput.style.position = 'fixed';
    temporaryInput.style.opacity = '0';
    document.body.append(temporaryInput);
    temporaryInput.select();
    document.execCommand('copy');
    temporaryInput.remove();
  }
  copyEmailButton.classList.add('is-copied');
  copyEmailButton.setAttribute('aria-label', 'Скопировано');
  if (copyEmailLabel) copyEmailLabel.textContent = 'Скопировано!';
  window.setTimeout(() => {
    copyEmailButton.classList.remove('is-copied');
    copyEmailButton.setAttribute('aria-label', 'Скопировать');
    if (copyEmailLabel) copyEmailLabel.textContent = 'Скопировать';
  }, 2200);
});

const ideaPrompt = document.querySelector('[data-idea-prompt]');
const nextIdeaButton = document.querySelector('[data-next-idea]');
const ideaPromptProgress = document.querySelector('.idea-prompt-progress i');
const ideaPrompts = [
  'Пишите — вместе придумаем, как её воплотить.',
  'Нужен сайт? Давайте создадим его для вашей идеи.',
  'Есть задумка для бота? Обсудим и соберём.',
  'Опишите задачу — подберём подходящее решение.',
];
let ideaPromptIndex = 0;
let ideaPromptTimer;
const restartIdeaProgress = () => {
  if (!ideaPromptProgress) return;
  ideaPromptProgress.style.animation = 'none';
  void ideaPromptProgress.offsetWidth;
  ideaPromptProgress.style.animation = '';
};
const showNextIdeaPrompt = () => {
  if (!ideaPrompt) return;
  ideaPromptIndex = (ideaPromptIndex + 1) % ideaPrompts.length;
  ideaPrompt.classList.remove('is-changing');
  void ideaPrompt.offsetWidth;
  ideaPrompt.textContent = ideaPrompts[ideaPromptIndex];
  ideaPrompt.classList.add('is-changing');
  restartIdeaProgress();
};
nextIdeaButton?.addEventListener('click', () => {
  showNextIdeaPrompt();
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && contactDialog?.open) {
    window.clearInterval(ideaPromptTimer);
    ideaPromptTimer = window.setInterval(showNextIdeaPrompt, 4000);
  }
});
contactDialog?.addEventListener('close', () => {
  window.clearInterval(ideaPromptTimer);
  if (ideaPromptProgress) ideaPromptProgress.style.animation = 'none';
});
contactDialog?.addEventListener('close', () => {
  if (!ideaPromptProgress) return;
  void ideaPromptProgress.offsetWidth;
  ideaPromptProgress.style.animation = '';
});
if (ideaPrompt && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  contactDialog?.addEventListener('close', () => window.clearInterval(ideaPromptTimer));
  document.querySelectorAll('[data-open-contact]').forEach((button) => {
    button.addEventListener('click', () => {
      window.clearInterval(ideaPromptTimer);
      restartIdeaProgress();
      ideaPromptTimer = window.setInterval(showNextIdeaPrompt, 4000);
    });
  });
}
