/* ==============================
   FORBINDELSE TIL SUPABASE
   ============================== */

// Adresse til Supabases REST API
const apiurl = "https://seucntxlgmzuffedelcw.supabase.co/rest/v1/";

// Offentlig API-nøgle fra Supabase
const key = "sb_publishable_oOGEYAbqPF40wrbw6GAY3g_kRngs-76";
/* ==============================
   HENT SYMPTOMER FRA SUPABASE
   ============================== */

async function initSymptomkort() {
  // Tomt objekt til at gemme symptomernes data
  const symptoms = {};

  try {
    // Henter data fra tabellen symptoms i Supabase
    const response = await fetch(apiurl + "symptoms?select=svg_id,title,description", {
      headers: {
        apikey: key,
      },
    });

    // Kontrollerer om forbindelsen virker
    if (!response.ok) {
      throw new Error("Kunne ikke hente symptomer: " + response.status);
    }

    // Omdanner svaret fra Supabase til JavaScript-data
    const data = await response.json();

    // Gemmer hvert symptom med dets SVG-id som nøgle
    data.forEach((symptom) => {
      symptoms[symptom.svg_id] = symptom;
    });

    // Tester om data er hentet korrekt
    // Finder infoboksens elementer i viden.html
    const title = document.getElementById("symptom-title");
    const description = document.getElementById("symptom-description");

    // Viser det valgte symptoms titel og beskrivelse
    function showSymptom(id) {
      // Finder symptomet via dets svg_id fra Supabase
      const symptom = symptoms[id];

      // Stopper funktionen, hvis symptomet ikke findes
      if (!symptom) return;

      // Indsætter data fra Supabase i infoboksen
      title.textContent = symptom.title;
      description.textContent = symptom.description;
    }

    // Viser Søvnproblemer som standard ved indlæsning
    showSymptom("soevn");
    // Finder SVG-illustrationen i viden.html
    const symptomMap = document.getElementById("symptom-map");

    // Kobler SVG-elementerne sammen med data fra Supabase
    function setupSymptomkort() {
      // Giver adgang til elementerne inde i SVG-filen
      const svgDoc = symptomMap.contentDocument;

      if (!svgDoc) return;

      // Gennemgår alle symptomernes SVG-id'er
      Object.keys(symptoms).forEach((id) => {
        // Finder det matchende element i SVG-filen
        const element = svgDoc.getElementById(id);

        if (!element) return;

        // Viser en hånd, når musen er over symptomet
        element.style.cursor = "pointer";

        // Viser symptomet ved hover
        element.addEventListener("mouseenter", () => {
          showSymptom(id);
        });

        // Viser symptomet ved klik, også på mobil
        element.addEventListener("click", () => {
          showSymptom(id);
        });
      });
    }

    // Venter på, at SVG-filen er indlæst
    symptomMap.addEventListener("load", setupSymptomkort);

    // Starter også funktionen, hvis SVG-filen allerede er indlæst
    if (symptomMap.contentDocument?.documentElement) {
      setupSymptomkort();
    }
  } catch (error) {
    console.error("Supabase-fejl:", error);
  }
}

// Starter funktionen, når JavaScript-filen udføres
initSymptomkort();
