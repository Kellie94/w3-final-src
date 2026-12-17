import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(DrawSVGPlugin)
gsap.registerPlugin(SplitText)

export function gsapAnimations() {

const parallax = document.querySelector("#hero")
const manette = document.querySelector("#manette")
const question = document.querySelector("#question")

// Animation du Hero dans l'accueil
  if(parallax) { gsap.timeline({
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
  }


  // Dessin de la manette dans la page jeu
  if(manette) { gsap.fromTo(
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
      end: "start 33%",
      scrub: 1,
      markers: true,
    },
  },
);
}

  // Titre de formulaire
  if (question) {
    const txt = SplitText.create(".text", { type: "chars" })
  
    gsap.from(txt.chars, {
      y: -100,
      opacity: 0,
      duration: 0.8,
      ease: "back.out(2)",
      stagger: 0.05     // 👈 une lettre après l'autre
    })
  }
}