// ==============================
// RÉCUPÉRATION DES ÉLÉMENTS
// ==============================
console.log(window.jspdf);
console.log(window.html2canvas);
const dateInput = document.getElementById("dateInput");
const ouvertureInput = document.getElementById("ouvertureInput");
const fermetureInput = document.getElementById("fermetureInput");

const ouvert = document.getElementById("ouvert");
const ferme = document.getElementById("ferme");

const dateAffiche = document.getElementById("dateAffiche");
const statutAffiche = document.getElementById("statutAffiche");
const horaireAffiche = document.getElementById("horaireAffiche");
const titreAffiche = document.getElementById("titreAffiche");

const jours = ["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"];
const mois = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];

function mettreAJourDate(){

    if(dateInput.value===""){
        dateAffiche.textContent="";
        return;
    }

    const d = new Date(dateInput.value);

    dateAffiche.textContent =
        jours[d.getDay()] + " " +
        d.getDate() + " " +
        mois[d.getMonth()] + " " +
        d.getFullYear();

}

function mettreAJourHoraires(){

    horaireAffiche.textContent =
        ouvertureInput.value.replace(":","h")
        + " - " +
        fermetureInput.value.replace(":","h");

}
// ==============================
// STATUT
// ==============================

function mettreAJourStatut() {

    if (ouvert.checked) {

        statutAffiche.textContent = "OUVERT";

        titreAffiche.innerHTML =
            "HORAIRES<br>EXCEPTIONNELS";

        horaireAffiche.style.display = "block";

        ouvertureInput.disabled = false;
        fermetureInput.disabled = false;

    } else {

        statutAffiche.textContent = "magasin FERMÉ";

        titreAffiche.innerHTML =
            "FERMETURE<br>EXCEPTIONNELLE";

        horaireAffiche.style.display = "none";

        ouvertureInput.disabled = true;
        fermetureInput.disabled = true;

    }

}


// ==============================
// MISE À JOUR GLOBALE
// ==============================

function mettreAJourAffiche(){

    mettreAJourDate();

    mettreAJourHoraires();

    mettreAJourStatut();

}


// ==============================
// ÉVÉNEMENTS
// ==============================

dateInput.addEventListener(
    "input",
    mettreAJourAffiche
);

ouvertureInput.addEventListener(
    "input",
    mettreAJourAffiche
);

fermetureInput.addEventListener(
    "input",
    mettreAJourAffiche
);

ouvert.addEventListener(
    "change",
    mettreAJourAffiche
);

ferme.addEventListener(
    "change",
    mettreAJourAffiche
);
// ==============================
// EXPORT PDF
// ==============================

async function exporterPDF() {

    const { jsPDF } = window.jspdf;

    const element = document.getElementById("pagePDF");

    const canvas = await html2canvas(element, {
        scale: 4,
        useCORS: true,
        backgroundColor: "#ffffff"
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
    });

    pdf.addImage(
        imgData,
        "PNG",
        0,
        0,
        210,
        297
    );

    pdf.save("Affiche_Monoprix.pdf");

}

// ==============================
// BOUTON EXPORT
// ==============================

const exportPDF = document.getElementById("exportPDF");

exportPDF.addEventListener("click", exporterPDF);

// ==============================
// RÉINITIALISER
// ==============================

const resetBtn = document.getElementById("resetBtn");

resetBtn.addEventListener("click", reinitialiser);

function reinitialiser() {

    dateInput.value = "";

    ouvertureInput.value = "09:00";

    fermetureInput.value = "19:00";

    ouvert.checked = true;

    ferme.checked = false;

    mettreAJourAffiche();

}



// ==============================
// INITIALISATION
// ==============================

mettreAJourAffiche();



// ==============================
// AMÉLIORATION FUTURE
// ==============================

// Ici nous pourrons ajouter :
//
// • Plusieurs modèles
// • Instagram
// • Recrutement
// • Soldes
// • QR Code
// • NFC
// • Import d'images
// • Sauvegarde automatique