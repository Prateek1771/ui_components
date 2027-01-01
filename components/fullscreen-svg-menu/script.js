import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

const navToggle = document.querySelector('.nav-toggle');
const toggleMenu = document.querySelector('.nav-toggle-menu');
const toggleClose = document.querySelector('.nav-toggle-close');
const menu = document.querySelector('.menu');
const menuBg = document.querySelector('#menu-path');
const menuSvg = document.querySelector('#menu-svg');
const navLogo = document.querySelector('.nav-logo');
const menuLogo = document.querySelector('.menu-logo');
const menuLinks = document.querySelectorAll('.menu-links a');
const menuFooterItems = document.querySelectorAll('.menu-footer > *');

const w = menuSvg.viewBox.baseVal.width;
const h = menuSvg.viewBox.baseVal.height;
const cx = w / 2;

const OPEN_HIDDEN = `M 0 0 L 0 0 Q ${cx} 0 ${w} 0 L ${w} 0 Z`;
const OPEN_BULGE = `M 0 0 L 0 0 Q ${cx} ${h * 0.75} ${w} 0 L ${w} 0 Z`;
const OPEN_FULL = `M 0 0 L 0 ${h} Q ${cx} ${h} ${w} ${h} L ${w} 0 Z`;
const CLOSE_START = `M 0 0 L 0 ${h} Q ${cx} ${h} ${w} ${h} L ${w} 0 Z`;
const CLOSE_BULGE = `M 0 0 L 0 ${h} Q ${cx} 0 ${w} ${h} L ${w} 0 Z`;
const CLOSE_HIDDEN = `M 0 0 L 0 0 Q ${cx} 0 ${w} 0 L ${w} 0 Z`;

gsap.set(menuBg, { attr: { d: OPEN_HIDDEN } });

const splits = [];

menuLinks.forEach((link) => {
  const split = new SplitText(link, { type: 'chars', charsClass: 'char' });
  splits.push(split);
  gsap.set(split.chars, { opacity: 0, x: '750%' });
});

gsap.set(menuFooterItems, { opacity: 0, y: 100 });

let isOpen = false;
let isAnimating = false;

navToggle.addEventListener('click', () => {
  if (isAnimating) return;
  isAnimating = true;
  isOpen = !isOpen;
  if (isOpen) {
    openMenu();
  } else {
    closeMenu();
  }
});

function openMenu() {
  menu.classList.add('is-open');

  gsap.to(toggleMenu, { opacity: 0, duration: 0.2, ease: 'none' });
  gsap.to(toggleClose, { opacity: 1, duration: 0.2, ease: 'none', delay: 0.2 });

  const chars = splits.flatMap((split) => split.chars);

  const tl = gsap.timeline({
    onComplete: () => {
      isAnimating = false;
    },
  });

  tl.to(menuBg, { attr: { d: OPEN_BULGE }, duration: 0.6, ease: 'power4.in' })
    .to(menuBg, { attr: { d: OPEN_FULL }, duration: 0.6, ease: 'power4.out' })
    .to(navLogo, { opacity: 0, duration: 0.4, ease: 'none' }, '-=0.75')
    .to(menuLogo, { opacity: 1, duration: 0.5, ease: 'none' }, '<')
    .to(
      menuFooterItems,
      { opacity: 1, y: 0, duration: 0.6, ease: 'none', stagger: 0.05 },
      '-=0.6'
    )
    .fromTo(
      chars,
      { x: '750%', opacity: 0 },
      { x: '0%', duration: 1.1, ease: 'elastic.out(1, 0.5)', stagger: 0.01 },
      0.05
    )
    .to(chars, { opacity: 1, duration: 0.3, ease: 'none', stagger: 0.01 }, 0.05);
}

function closeMenu() {
  gsap.set(menuBg, { attr: { d: CLOSE_START } });

  gsap.to(toggleClose, { opacity: 0, duration: 0.2, ease: 'none' });
  gsap.to(toggleMenu, { opacity: 1, duration: 0.3, ease: 'none', delay: 0.25 });

  const chars = splits.flatMap((split) => split.chars);

  const tl = gsap.timeline({
    onComplete: () => {
      menu.classList.remove('is-open');
      gsap.set(menuBg, { attr: { d: OPEN_HIDDEN } });
      splits.forEach((split) => {
        gsap.set(split.chars, { opacity: 0, x: '750%' });
      });
      gsap.set(menuLinks, { opacity: 1 });
      gsap.set(menuFooterItems, { opacity: 0, y: 100 });
      gsap.set(menuLogo, { opacity: 0 });
      gsap.set(navLogo, { opacity: 1 });
      isAnimating = false;
    },
  });

  tl.to(navLogo, { opacity: 1, duration: 0.3, ease: 'none' }, '<')
    .to([menuLogo, chars, menuFooterItems], { opacity: 0, duration: 0.3, ease: 'none' }, '<')
    .to(menuBg, { attr: { d: CLOSE_BULGE }, duration: 0.5, ease: 'power4.in' }, '<')
    .to(menuBg, { attr: { d: CLOSE_HIDDEN }, duration: 0.5, ease: 'power4.out' });
}
