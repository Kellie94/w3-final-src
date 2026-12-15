import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"

gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(DrawSVGPlugin)

export function gsapAnimations() {

  // METTRE UN IF POUR SAVOIR S'IL Y A LE HERO
// Animation du Hero dans l'accueil
 gsap.timeline({
    defaults: {ease: "none" },
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  })
  
  //Timeline de l'animation du hero dans l'accueil
  .to("#ciel", { yPercent: 70 })
  .to("#arbres-loin", { yPercent: 60 }, "<")
  .to("#arbres-milieu", { yPercent: 45 }, "<")
  .to("#arbres-proches", { yPercent: 25 }, "<")
  .to("#gazon", { yPercent: 15 }, "<")
  .to("#titre", {yPercent: 50 , autoAlpha: 0}, "<")

  // Dessin de la manette dans la page jeu
  gsap.fromTo(
  "#manetteDessin",
  {
    drawSVG: "0%",
    visibility: "visible",
  },
  {
    drawSVG: "100%",
    scrollTrigger: {
      trigger: "#manette",
      start: "center 66%",
      end: "center 33%",
      scrub: 1,
    },
  },
);
}