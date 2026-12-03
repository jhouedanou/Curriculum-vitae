// Défilement fluide (Lenis) synchronisé avec GSAP ScrollTrigger.
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

export default defineNuxtPlugin(() => {
  gsap.registerPlugin(ScrollTrigger, SplitText)
  const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let lenis: Lenis | null = null
  if (!calme) {
    lenis = new Lenis({ lerp: 0.1, anchors: true })
    lenis.on('scroll', ScrollTrigger.update)
    // Une seule boucle d'animation pour tout le site : celle de GSAP.
    gsap.ticker.add(temps => lenis!.raf(temps * 1000))
    gsap.ticker.lagSmoothing(0)
  }
  return { provide: { lenis, gsap, ScrollTrigger, SplitText } }
})
