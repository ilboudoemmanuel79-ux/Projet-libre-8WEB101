 // Afficher la carte du campus
        // Définir les limites du campus
var limitesCampus = L.latLngBounds(
    [48.413, -71.061],
    [48.426, -71.043]
);

// Afficher la carte du campus
var carte = L.map('carte', {
    minZoom: 16,
    maxZoom: 19,
    maxBounds: limitesCampus,
    maxBoundsViscosity: 1.0
}).setView([48.4195, -71.0515], 17);

carte.setMinZoom(Math.max(
    16, carte.getBoundsZoom(limitesCampus, true)
));
        // Ajouter le fond de carte
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap'
        }).addTo(carte);

        
// Liste des pavillons de l'UQAC

var pavillons = [
    {
        nom: "Pavillon sportif",
        coordonnees: [48.419410, -71.050300]
    },
    {
        nom: "Pavillon Alphonse-Desjardins",
        coordonnees: [48.419919, -71.050954]
    },
    {
        nom: "Pavillon principal",
        coordonnees: [48.420347, -71.052601]
    },
    {
        nom: "Pavillon des Arts",
        coordonnees: [48.419382, -71.052661]
    },
    {
        nom: "Pavillon de la culture des peuples autochtones Rio Tinto",
        coordonnees: [48.420297, -71.051502]
    },
    {
        nom: "Pavillon de recherche sur le givrage",
        coordonnees: [48.419414, -71.053449]
    },
    {
        nom: "Résidences étudiantes Val-Lomberette",
        coordonnees: [48.42133, -71.05215]
    },
    {
        nom: "Pavillon de recherche forestière",
        coordonnees: [48.41899, -71.04895]
    },
    {
        nom: "Aréna Groupe Riverin",
        coordonnees: [48.41842, -71.05016]
    },
    {
        nom: "Terrain synthétique de l'UQAC",
        coordonnees: [48.41808, -71.04938]
    },
    {
        nom: "Pavillon Promotion Saguenay",
        coordonnees: [48.41766, -71.05220]
    },
    {
        nom: "Pavillon Rio Tinto - Laboratoire CURAL",
        coordonnees: [48.41798, -71.05265]
    },
    {
        nom: "Pavillon Parc technologique",
        coordonnees: [48.41747, -71.05318]
    },
    {
        nom: "Centre des technologies de l'aluminium",
        coordonnees: [48.41843, -71.05349]
    }
];

pavillons.push(
    {
        nom: "L'Escale - Café-dépanneur",
        coordonnees: [48.42034, -71.05331]
    },
    {
        nom: "STS - Station UQAC",
        coordonnees: [48.42025, -71.05393]
    },
    {
        nom: "Entrepôt de l'entretien",
        coordonnees: [48.42074, -71.05125]
    },
    {
        nom: "Résidences Val-Lomberette - Bâtiment 2",
        coordonnees: [48.42182, -71.05144]
    },
    {
        nom: "Résidences Val-Lomberette - Bâtiment 3",
        coordonnees: [48.42149, -71.05111]
    },
    {
        nom: "Pavillon des sciences de la santé",
        coordonnees: [48.42151, -71.05283]
    },
    {
        nom: "Stationnement UQAC - P1",
        coordonnees: [48.4195, -71.0516]
    },
    {
        nom: "Stationnement UQAC - P3",
        coordonnees: [48.4214, -71.0491]
    },
    {
        nom: "Stationnement UQAC - P9",
        coordonnees: [48.4199, -71.0548]
    }
);



// Ajouter les marqueurs sur la carte
pavillons.forEach(function(pavillon) {
    pavillon.marqueur = L.marker(pavillon.coordonnees)
        .addTo(carte)
        .bindPopup(pavillon.nom);
});

// Créer la barre de recherche
var recherche = document.createElement("div");

recherche.style.cssText =
    "padding:15px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;";

recherche.innerHTML = `
    <input id="recherche" list="listePavillons"
        placeholder="Rechercher un pavillon..."
        style="padding:12px;width:280px;max-width:90%;">
    <datalist id="listePavillons"></datalist>
    <button id="boutonRecherche"
        style="padding:12px;cursor:pointer;">
        Rechercher
    </button>
`;

carte.getContainer().before(recherche);

// Ajouter les suggestions
pavillons.forEach(function(pavillon) {
    var option = document.createElement("option");
    option.value = pavillon.nom;
    document.getElementById("listePavillons")
        .appendChild(option);
});

// Rechercher un pavillon
function rechercherPavillon() {
    var texte = document.getElementById("recherche")
        .value.toLowerCase().trim();

    if (!texte) return;

    var resultat = pavillons.find(function(pavillon) {
        return pavillon.nom.toLowerCase().includes(texte);
    });

    if (resultat) {
        carte.setView(resultat.coordonnees, 18);
        resultat.marqueur.openPopup();
    } else {
        alert("Pavillon introuvable.");
    }
}

document.getElementById("boutonRecherche")
    .addEventListener("click", rechercherPavillon);

document.getElementById("recherche")
    .addEventListener("keydown", function(e) {
        if (e.key === "Enter") rechercherPavillon();
    });


// Ajouter le bouton de geolocalisation
var boutonGPS = document.createElement("button");

boutonGPS.textContent = "📍 Ma position";
boutonGPS.style.cssText =
    "padding:12px;background:#007bff;color:white;border:none;border-radius:6px;cursor:pointer;";

document.getElementById("boutonRecherche")
    .parentElement.appendChild(boutonGPS);

var marqueurGPS = null;

// Localiser l'utilisateur
boutonGPS.addEventListener("click", function() {

    if (!navigator.geolocation) {
        alert("Geolocalisation non disponible.");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        function(position) {
            var latitude = position.coords.latitude;
            var longitude = position.coords.longitude;

            if (marqueurGPS) {
                carte.removeLayer(marqueurGPS);
            }

            marqueurGPS = L.circleMarker(
                [latitude, longitude],
                {
                    radius: 10,
                    color: "white",
                    fillColor: "#007bff",
                    fillOpacity: 1,
                    weight: 3
                }
            ).addTo(carte);

            marqueurGPS.bindPopup("Vous êtes ici");
            carte.setView([latitude, longitude], 17);
            marqueurGPS.openPopup();
        },
        function() {
            alert("Impossible de vous localiser. Vérifiez les autorisations.");
        },
        { enableHighAccuracy: true, timeout: 15000 }
    );
});

