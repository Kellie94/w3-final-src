import "./style.css"
import { gsapAnimations } from "./gsap.js"
import '@fontsource/chicle';
import "./contact.js"

const interrupteurMode = document.querySelector(".theme-controller")

const musique = document.querySelector("#musique")
const btnLecture = document.querySelector(".btn-lecture");

/* MODE LIGHT/DARK */
// Au chargement, on vérifie le contenu du localStorage
// et on coche le theme controller selon la condition
if (localStorage.getItem('theme') === 'dark') {
  interrupteurMode.checked = true
}

// Au changement, on sauvegarde
interrupteurMode.addEventListener("change", () => {
  if (interrupteurMode.checked) {
    localStorage.setItem('theme', 'dark')
  } else {
    localStorage.setItem('theme', 'light')
  }
})

/* MUSIQUE ON/OFF */

btnLecture.addEventListener("click", jouerMusique);

    function jouerMusique() {
        if (musique.paused) {
            btnLecture.innerHTML = '<span class="icon-pause"></span>'; 
            musique.play();
            musique.volume = 0.4;
        } else {
            musique.pause();
            btnLecture.innerHTML = '<span class="icon-play"></span>';
        }
    };

    // À FAIRE: ENREGISTREMENT DE LA MUSIQUE D'UN ÉTAT À L'AUTRE

gsapAnimations()