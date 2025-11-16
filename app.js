const cases = [... document.querySelectorAll('.case')]
const joueur = document.querySelector('#joueur')


let partie = {
    joueurEnCours : 1,
    case1 : 0,
    case2 : 0,
    case3 : 0,
    case4 : 0,
    case5 : 0,
    case6 : 0,
    case7 : 0,
    case8 : 0,
    case9 : 0
}

// reset entre chaque parties 
const reset = () => {
    partie.joueurEnCours = 1
    partie.case1 = 0
    partie.case2 = 0
    partie.case3 = 0
    partie.case4 = 0
    partie.case5 = 0
    partie.case6 = 0
    partie.case7 = 0
    partie.case8 = 0
    partie.case9 = 0

    joueur.innerHTML = 1

    cases.forEach(e => {
        e.innerHTML = ""
    });
}

// vérification victoire ou nul
const verifVictoire = () => {
    if(
        (partie.case1 == partie.case2 && partie.case2 == partie.case3 && partie.case1 > 0) ||
        (partie.case4 == partie.case5 && partie.case5 == partie.case6 && partie.case4 > 0) ||
        (partie.case7 == partie.case8 && partie.case8 == partie.case9 && partie.case7 > 0) ||
        (partie.case1 == partie.case4 && partie.case4 == partie.case7 && partie.case1 > 0) ||
        (partie.case2 == partie.case5 && partie.case5 == partie.case8 && partie.case2 > 0) ||
        (partie.case3 == partie.case6 && partie.case6 == partie.case9 && partie.case3 > 0) ||  
        (partie.case1 == partie.case5 && partie.case5 == partie.case9 && partie.case1 > 0) ||
        (partie.case3 == partie.case5 && partie.case5 == partie.case7 && partie.case3 > 0) 
    ){
      return true  
    } else if (partie.case1 && partie.case2 && partie.case3 & partie.case4 && partie.case5 &&
        partie.case6 && partie.case7 && partie.case8 && partie.case9 > 0){
        return null
    } else{
        return false
    }
}

// function jouer
const jouer = (e) => {
    let id = e.target.id
    // empêcher de jouer une case déja prise
    if(partie[id] > 0) return

    if(partie.joueurEnCours == 1){
        e.target.innerHTML = "X"
        partie[id] = partie.joueurEnCours
        partie.joueurEnCours = 2
        joueur.innerHTML = partie.joueurEnCours
    } else{
        e.target.innerHTML = "O"
        partie[id] = partie.joueurEnCours
        partie.joueurEnCours = 1
        joueur.innerHTML = partie.joueurEnCours

    }

    let isVictoire = verifVictoire()
    if(isVictoire === true){
        if(partie.joueurEnCours == 1){
            partie.joueurEnCours = 2
            alert("Victoire du joueur " + partie.joueurEnCours + " !")
        }else{
            partie.joueurEnCours = 1
            alert("Victoire du joueur " + partie.joueurEnCours + " !")
        }
        reset()
    } else if(isVictoire == null) {
        alert("Match nul !")
        reset()
    } else {
        
    } 
}

// si joueur click appeler fontion jouer
cases.forEach((e) => {
    e.addEventListener("click", jouer)
})