document.addEventListener("DOMContentLoaded", function() {

    // ==========================================
    // 1. MENU MOBILE
    // ==========================================
    const boutonMenu = document.getElementById("bouton-menu");
    const barreNavigation = document.getElementById("navigation-principale");

    if (boutonMenu && barreNavigation) {
        boutonMenu.addEventListener("click", function() {
            barreNavigation.classList.toggle("active");
        });
    }

    // ==========================================
    // 2. ANIMATIONS AU DÉFILEMENT (SCROLL REVEAL)
    // ==========================================
    const elementsAnimes = document.querySelectorAll(".animation-defilement");

    function verifierPosition() {
        const declencheur = window.innerHeight * 0.85;
        elementsAnimes.forEach(function(element) {
            const hautElement = element.getBoundingClientRect().top;
            if (hautElement < declencheur) {
                element.classList.add("visible");
            }
        });
    }

    window.addEventListener("scroll", verifierPosition);
    verifierPosition(); // Vérification au chargement

    // ==========================================
    // 3. CARROUSEL (PAGE GALERIE)
    // ==========================================
    const diapositives = document.querySelectorAll(".diapositive-carrousel");
    const boutonGauche = document.getElementById("bouton-gauche");
    const boutonDroite = document.getElementById("bouton-droite");
    let indexCourant = 0;

    if (diapositives.length > 0) {
        function changerDiapo(nouvelIndex) {
            diapositives[indexCourant].classList.remove("active");
            
            indexCourant = (nouvelIndex + diapositives.length) % diapositives.length;
            
            diapositives[indexCourant].classList.add("active");
        }

        if (boutonDroite) boutonDroite.addEventListener("click", () => changerDiapo(indexCourant + 1));
        if (boutonGauche) boutonGauche.addEventListener("click", () => changerDiapo(indexCourant - 1));

        // Auto-play du carrousel
        setInterval(() => changerDiapo(indexCourant + 1), 6000);
    }

    // ==========================================
    // 4. FILTRAGE DES RÉGIONS (PAGE RÉGIONS)
    // ==========================================
    const boutonsFiltre = document.querySelectorAll(".bouton-filtre");
    const cartesRegions = document.querySelectorAll(".carte-region");

    if (boutonsFiltre.length > 0) {
        boutonsFiltre.forEach(function(bouton) {
            bouton.addEventListener("click", function() {
                // Style du bouton actif
                boutonsFiltre.forEach(b => b.classList.remove("actif"));
                this.classList.add("actif");

                const cible = this.getAttribute("data-cible") || this.getAttribute("data-filtre");

                cartesRegions.forEach(function(carte) {
                    const zoneCarte = carte.getAttribute("data-zone") || carte.getAttribute("data-categorie");
                    
                    if (cible === "tous" || zoneCarte === cible) {
                        // Réapparition fluide
                        carte.style.display = "inline-block";
                        setTimeout(() => { 
                            carte.style.opacity = "1"; 
                            carte.style.transform = "translateY(0) scale(1)"; 
                        }, 50);
                    } else {
                        // Disparition fluide
                        carte.style.opacity = "0";
                        carte.style.transform = "translateY(20px) scale(0.9)";
                        setTimeout(() => { 
                            carte.style.display = "none"; 
                        }, 400); 
                    }
                });
            });
        });
    }

    // ==========================================
    // 5. FORMULAIRE CONTACT ET ALERTE
    // ==========================================
    const formulaire = document.getElementById("formulaire-contact");
    const alerteFlottante = document.getElementById("alerte-flottante");

    if (formulaire && alerteFlottante) {
        formulaire.addEventListener("submit", function(evenement) {
            evenement.preventDefault();
            
            const nomSaisi = document.getElementById("nom-complet").value;
            alerteFlottante.innerText = `Merci ${nomSaisi} ! Votre demande a été reçue avec succès.`;
            
            alerteFlottante.classList.add("afficher");
            formulaire.reset();
            
            setTimeout(function() {
                alerteFlottante.classList.remove("afficher");
            }, 5000);
        });
    }
});