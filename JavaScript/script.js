// ===== Traductions =====

const traductions = {
    fr: {
        // onglets nav
        accueil: "Accueil",
        apropos: "À propos",
        competences: "Compétences",
        projets: "Projets",
        contact: "Contact",

        // accueil
        accueilIntroduction: "Bonjour, moi c'est",
        h2pt1: "Étudiant en BUT Informatique à l'IUT de Lens",
        h2pt2 : "En recherche d'un stage en développement back-end à partir du 12 avril 2027",
        accueilDescription : "Je développe des projets pour explorer de nouvelles technologies et donner vie à mes idées. Curieux de nature, j'aime expérimenter, apprendre et concrétiser ce que j'imagine.",
        boutonPrincipal : "Découvrir mes projets ↓",
        boutonSecondaire : "Me contacter",
        boutonLienGit : "Voir le projet sur GitHub ↗",
        boutonLienProjet : "Tester le projet →",

        // à propos
        AProposP : "Pour en savoir plus",
        AProposH2 : "À propos de",
        AProposMoi : "Moi",
        AproposFormation : "Formation",
        AProposExperiences : "Engagements et expériences",
        AProposCertifications : "Mes certifications",
        // à propos de moi
        MeP1 : "Actuellement en deuxième année de BUT Informatique à l’IUT de Lens, je développe mes compétences à travers différents projets personnels qui me permettent d’explorer la programmation et de découvrir de nouvelles technologies.",
        MeP2 : "J’aime particulièrement apprendre en expérimentant et donner vie à mes propres idées. Chaque projet est l’occasion pour moi de relever de nouveaux défis, de résoudre des problèmes et de gagner en expérience.",
        // à propos de ma formation
        parcoursEtablissementIUT : "IUT de Lens",
        parcoursDescriptionIUT : "Actuellement en deuxième année de BUT Informatique, je développe mes compétences en programmation, en conception logicielle et dans différents domaines de l'informatique, à travers les enseignements de ma formation et la réalisation de projets.",
        bacGeneral : "Baccalauréat général",
        parcoursEtablissementLycée : "Lycée Albert CHATELET à Douai",
        parcoursDescriptionLycée : "C'est au lycée que j'ai commencé à m'intéresser à la programmation et au développement de logiciels. J'ai choisi la spécialité Numérique et Sciences Informatiques (NSI), qui m'a permis de découvrir les bases de la programmation, tout en suivant les spécialités mathématiques et physique-chimie.",
        // à propos de mes engagements
        EngagementsTitre1 : "BDE Informatique",
        EngagementsDescription1 : "Lors de ma deuxième année à l'IUT, j'ai rejoint le BDE afin de m'investir davantage dans la vie étudiante. Depuis, je participe à l'organisation d'événements et aux différentes activités qui contribuent à faire vivre l'IUT.",
        EngagementsDuree2 : "7 février 2026",
        EngagementsTitre2 : "Journées portes ouvertes",
        EngagementsDescription2 : "Lors des portes ouvertes, j'accueille et accompagne les familles dans la découverte de l'IUT. Je réponds à leurs questions et leur présente la formation en informatique ainsi que la vie au sein de l'établissement.",
        EngagementsDuree3 : "7 octobre 2026",
        EngagementsTitre3 : "Animation – Fête de la science",
        EngagementsDescription3 : "Animation d'un stand de découverte de la programmation. Accueil des participants et accompagnement dans la réalisation de programmes simples afin de leur faire découvrir les bases de l'informatique.",
        // à propos de mes certifications
        certificationVoltaireTitre : "Certification Voltaire",
        certificationVoltaireDescription : "Certification attestant de mon niveau en orthographe et en expression écrite.",
        certificationVoltaireScore : "Score obtenu : 571 (correspondant au niveau : \"orthographe professionnel\")",
        certificationVoltaireDate : "Date d'obtention : avril 2026",
        certificationVoltaireLien : "Consulter ma certification ↗",

        // Compétences
        competences1 : "Ce que je sais utiliser",
        competences2 : "Mes compétences",
        competencesSection1 : "Langages",
        competencesSection2 : "Environnements de développement",
        competencesSection3 : "Bases de données",
        competencesSection4 : "Bureautique et Sytèmes d'exploitation",

        // Projets
        projets1 : "Ce que j'ai réalisé",
        projets2 : "Mes projets",
        ongletPP : "Projets personnels",
        ongletPS : "Projets scolaires",
        // Projets perso
        lofiInstantDescription : "[En cours] LofiInstant est une application web interactives qui permet de créer des ambiances sonores personnalisées en mélangeant différents sons et bruits d'ambiance.",
        vocalstreamDescription : "[En cours] Un lecteur musical développé en Java et JavaFX autour de l'univers Vocaloid, avec pour objectif de proposer une expérience d'écoute personnalisée.",
        botDiscordDescription : "Un bot Discord développé en JavaScript avec discord.js, créé pour explorer les commandes interactives, la personnalisation et le développement de fonctionnalités originales.",
        projetsPersoBouton : "Découvrir le projet →",
        // projets scolaire
        PStitreOtakuList : "OtakuList",
        PSdescriptionOtakuList : "Application web en PHP permettant de gérer et de consulter une liste d'anime. Développé dans le cadre d'un tp en deuxième année, celle ci dispose d'un système de comptes avec gestion de droit et de permissions.",
        // projets scolaire
        PStitreSpaceInvaders : "Space Invaders",
        PSdescriptionSpaceInvaders : "Implémentation du jeu de Space-Invaders en JavaFX. Le projet à été réalisé par groupe de 5 dans le cadre d'un TP en deuxième année de BUT informatique (cours : IHM (Intéraction Homme-Machine)",
        // projets scolaire
        PStitreFractalens : "Fractalens : générateur de fractales",
        PSdescriptionFractalens : "Projet réalisé en groupe de quatre en Java, autour de la manipulation des nombres complexes pour générer des fractales et explorer la création d'art fractal.",
        // projets scolaire
        PStitreFractalensConcours : "Fractalens Concours",
        PSdescriptionFractalensConcours : "Site de concours d'images fractales en Laravel permettant aux utilisateurs via un système de compte de publier leurs farctales.",
        // projets scolaire
        PStitrePacman : "PacMan",
        PSdescriptionPacman : "Version simplifié du jeu de PacMan dans le cadre d'un TP en IHM en première année.",
        // projets scolaire
        PStitreCabinetMedical : "Application de gestion d'un cabinet médical",
        PSdescriptionCabinetMedical : "Création d'une version simplifié d'un logiciel de gestion destiné à un centre de soin dans le cadre d'une SAE en première année.",

        // Contact
        contact1 : "Restons en contact",
        contact2 : "Un projet ou une opportunité ?",
        contact3 : "Vous souhaitez en savoir plus sur mon parcours ou échanger avec moi ?",
        contact4 : "Retrouvez mes informations ci-dessous.",
        contactCVtitre : "Mon CV",
        contactCVdescription : "Consulter mon parcours et mes compétences.",
        contactCVbouton : "Voir le CV →",
        contactGithubDescription : "Découvrir mes projets et mon code source.",
        contactGithubBouton : "Voir mon profil →",
        contactLinkedinDescription : "Consulter mon profil professionnel.",
        contactLinkedinBouton : "Voir mon profil →",
        contactMailTitre : "Me contacter",
        contactMailDescription : "Échanger directement par e-mail.",
        contactMailBouton : "M'envoyer un e-mail →",
        

    },

    en: {
        // onglets nav
        accueil: "Home",
        apropos: "About",
        competences: "Skills",
        projets: "Projects",
        contact: "Contact",

        // accueil
        accueilIntroduction: "Hello, I'm",
        h2pt1: "Student in BUT at the IUT of Lens",
        h2pt2 : "Looking for a back-end development internship starting April 12, 2027",
        accueilDescription : "I build projects to explore new technologies and bring my ideas to life. Naturally curious, I enjoy experimenting, learning, and turning my ideas into reality.",
        boutonPrincipal : "Discover my projects ↓",
        boutonSecondaire : "Contact me",
        boutonLienGit : "See the project on GitHub ↗",
        boutonLienProjet : "Test the project →",

        // à propos
        AProposP : "Learn more",
        AProposH2 : "About",
        AProposMoi : "Me",
        AproposFormation : "Education",
        AProposExperiences : "Commitments and experiences",
        AProposCertifications : "My certifications",
        // à propos de moi
        MeP1 : "I’m currently in my second year of a Bachelor’s degree in Computer Science at IUT de Lens, where I’m developing my skills through personal projects that allow me to explore programming and discover new technologies.",
        MeP2 : "I particularly enjoy learning by experimenting and bringing my own ideas to life. Each project is an opportunity to take on new challenges, solve problems, and gain experience.",
        // à propos de ma formation
        parcoursEtablissementIUT : "IUT of Lens",
        parcoursDescriptionIUT : "Currently in my second year of a Bachelor’s degree in Computer Science, I’m developing my skills in programming, software design, and various areas of computer science through my coursework and projects.",
        bacGeneral : "General Baccalaureate",
        parcoursEtablissementLycée : "Albert CHATELET High School in Douai",
        parcoursDescriptionLycée : "It was during high school that I first became interested in programming and software development. I chose Computer Science (NSI), which allowed me to learn the fundamentals of programming while also studying mathematics and physics and chemistry.",
        // à propos de mes engagements
        EngagementsTitre1 : "BDE Informatique",
        EngagementsDescription1 : "During my second year at the IUT, I joined the BDE to get more involved in campus life. Since then, I’ve been helping organize events and taking part in activities that bring the student community together.",
        EngagementsDuree2 : "February 7 2026",
        EngagementsTitre2 : "Open days",
        EngagementsDescription2 : "During open days, I welcome families and guide them around the IUT. I answer their questions and introduce them to the computer science program and student life at the institution.",
        EngagementsDuree3 : "October 7 2026",
        EngagementsTitre3 : "Entertainment – Science Festival",
        EngagementsDescription3 : "Animation of a stand to discover the program. Welcoming participants and accompanying them in the simple programs to make them Discover the basics of computer science.",
        // à propos de mes certifications
        certificationVoltaireTitre : "Certification Voltaire",
        certificationVoltaireDescription : "Certification attesting to my level in spelling and written expression.",
        certificationVoltaireScore : "Score obtained: 571 (corresponding to the level: \"professional spelling\")",
        certificationVoltaireDate : "Date obtained: April 2026",
        certificationVoltaireLien : "View my certification ↗",
        
        // Compétences
        competences1 : "What I know how to use",
        competences2 : "My skills",
        competencesSection1 : "Languages",
        competencesSection2 : "Development environments",
        competencesSection3 : "Databases",
        competencesSection4 : "Office Automation and Operating Systems",

        // Projets
        projets1 : "What I Achieved",
        projets2 : "My projects",
        ongletPP : "Personal projects",
        ongletPS : "School projects",
        // Projets perso
        lofiInstantDescription : "[In progress] LofiInstant is an interactive web application that allows you to create custom sound atmospheres by mixing different sounds and ambient noises.",
        vocalstreamDescription : "[In progress] A music player developed with Java and JavaFX, centered around the Vocaloid universe and designed to offer a personalized listening experience.",
        botDiscordDescription : "A Discord bot built with JavaScript and discord.js, created to explore interactive commands, customization, and the development of original features.",
        projetsPersoBouton : "Discover the project →",
        // projets scolaire
        PStitreOtakuList : "OtakuList",
        PSdescriptionOtakuList : "PHP web application allowing you to manage and consult a list of anime. Developed as part of a TP in the second year, it has an account system with rights and permission management.",
        // projets scolaire
        PStitreSpaceInvaders : "Space Invaders",
        PSdescriptionSpaceInvaders : "Implementation of the Space-Invaders game in JavaFX. The project was carried out in groups of 5 as part of TP in the second year (in HMI (Human-Machine Interaction))",
        // projets scolaire
        PStitreFractalens : "Fractalens: Fractal Generator",
        PSdescriptionFractalens : "A group project developed in Java by a team of four, exploring complex numbers to generate fractals and create fractal art.",
        // projets scolaire
        PStitreFractalensConcours : "Fractalens Concours",
        PSdescriptionFractalensConcours : "Fractal image contest site in Laravel allowing users to post their farctales via an account system.",
        // projets scolaire
        PStitrePacman : "PacMan",
        PSdescriptionPacman : "Simplified version of the PacMan game as part of a TP in the first year.",
        // projets scolaire
        PStitreCabinetMedical : "Medical practice management application",
        PSdescriptionCabinetMedical : "Creation of a simplified version of a management software for a care center as part of a SAE in the first year.",

        
        // Contact
        contact1 : "Let's stay in touch",
        contact2 : "A project or an opportunity?",
        contact3 : "Would you like to know more about my career or talk to me ?",
        contact4 : "Find my information below.",
        contactCVtitre : "My CV",
        contactCVdescription : "Consult my background and my skills.",
        contactCVbouton : "See the CV →",
        contactGithubDescription : "Discover my projects and my source code.",
        contactGithubBouton : "See my profile →",
        contactLinkedinDescription : "View my professional profile.",
        contactLinkedinBouton : "See my profile →",
        contactMailTitre : "Contact me",
        contactMailDescription : "Communicate directly by e-mail.",
        contactMailBouton : "Email me→",


    }
};









 // ===== Système de traduction =====

const boutonLangue = document.querySelector("#bouton-langue");

let langueActuelle = localStorage.getItem("langue") || "fr";

function changerLangue(langue) {
    // Parcourir tous les éléments possédant data-i18n
    document.querySelectorAll("[data-i18n]").forEach((element) => {  // récup tout les éléments html avec cet attribut
        const cle = element.dataset.i18n;  // récup clé de trad
        const traduction = traductions[langue][cle];  // recup le texte correspondant dans la langue choisi

        // Modifier le texte uniquement si la traduction existe
        if (traduction !== undefined) {
            element.textContent = traduction;
        }
    });

    // Mémoriser la langue sélectionnée
    langueActuelle = langue;
    localStorage.setItem("langue", langue);  // enregistre la langue choisi

    // Afficher la langue vers laquelle on peut basculer
    boutonLangue.textContent = langue === "fr" ? "EN" : "FR";

    // Définir la langue du document HTML
    document.documentElement.lang = langue;
}

// Basculer entre le français et l'anglais
boutonLangue.addEventListener("click", () => {
    const nouvelleLangue = langueActuelle === "fr" ? "en" : "fr";
    changerLangue(nouvelleLangue);
});

// Appliquer la langue enregistrée au chargement
changerLangue(langueActuelle);


















 
 
 // ===== Onglets À propos =====

const ongletsProfil = document.querySelectorAll(".profil-onglet");
const panneauxProfil = document.querySelectorAll(".profil-panel");
const imageProfil = document.querySelector(".profil-image");
const sectionProfil = document.querySelector("#a-propos");

ongletsProfil.forEach((onglet) => {
    onglet.addEventListener("click", () => {
        const categorie = onglet.dataset.onglet;

        // Mettre à jour les onglets
        ongletsProfil.forEach((element) => {
            const selectionne = element === onglet;

            element.classList.toggle("actif", selectionne);
            element.setAttribute("aria-selected", selectionne);
            element.tabIndex = selectionne ? 0 : -1;
        });

        // Afficher le bon panneau
        panneauxProfil.forEach((panneau) => {
            sectionProfil.classList.toggle("sans-photo", categorie !== "moi");
            const selectionne =
                panneau.id === `contenu-${categorie}`;

            panneau.hidden = !selectionne;
            panneau.classList.toggle("actif", selectionne);
        });

        // Afficher la photo uniquement dans l'onglet « Moi »
        if (imageProfil) {
            imageProfil.hidden = categorie !== "moi";
        }
    });
});





 // ===== Onglets Mes projets =====

const ongletsProjets = document.querySelectorAll(".projets-onglet");
const panneauxProjets = document.querySelectorAll(".projets-panel");

ongletsProjets.forEach((onglet) => {
    onglet.addEventListener("click", () => {
        const categorie = onglet.dataset.categorieProjet;

        // Mettre à jour l'apparence et l'état des onglets
        ongletsProjets.forEach((element) => {
            const selectionne = element === onglet;

            element.classList.toggle("actif", selectionne);
            element.setAttribute("aria-selected", selectionne);
            element.tabIndex = selectionne ? 0 : -1;
        });

        // Afficher uniquement la catégorie sélectionnée
        panneauxProjets.forEach((panneau) => {
            const selectionne =
                panneau.id === `contenu-projets-${categorie}`;

            panneau.hidden = !selectionne;
            panneau.classList.toggle("actif", selectionne);
        });
    });
});



// ===== Changement de thème =====

// on récup les bouttons
const boutonTheme = document.querySelector("#bouton-theme"); // l'identifiant
const iconeTheme = boutonTheme.querySelector("i");  // La seconde récupère l'élément <i> qui contient l'icône Font Awesome.

// Appliquer le thème enregistré au chargement de la page
const themeEnregistre = localStorage.getItem("theme");

if (themeEnregistre === "clair") {
    document.body.classList.add("mode-clair");
}

// Mettre à jour l'icône selon le thème actuel
function actualiserIconeTheme() {
    const modeClairActif = document.body.classList.contains("mode-clair");

    if (modeClairActif) {
        iconeTheme.classList.replace("fa-moon", "fa-sun");  // actualise l'icon
        boutonTheme.setAttribute("aria-label", "Activer le mode sombre");
    } else {
        iconeTheme.classList.replace("fa-sun", "fa-moon");
        boutonTheme.setAttribute("aria-label", "Activer le mode clair");
    }
}

// Changer de thème au clic
boutonTheme.addEventListener("click", () => {
    const modeClairActif = document.body.classList.toggle("mode-clair"); // active/désactive mode clair et sombre

    // Enregistrer le choix
    localStorage.setItem("theme", modeClairActif ? "clair" : "sombre");

    // Actualiser l'icône
    actualiserIconeTheme();
});

// Initialiser l'icône au chargement
actualiserIconeTheme();