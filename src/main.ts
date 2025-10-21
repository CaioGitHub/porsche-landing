import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  duration: 1.2,
  easing: (t: number) => 1 - Math.pow(1 - t, 3),
  touchMultiplier: 1.5,
  infinite: false
});

['wheel', 'touchmove'].forEach(evt => window.addEventListener(evt, () => {}, { passive: false }));

function raf(time: number) {
  lenis.raf(time);
  ScrollTrigger.update();
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

lenis.on('scroll', ScrollTrigger.update);

bootstrapApplication(App).catch(console.error);
