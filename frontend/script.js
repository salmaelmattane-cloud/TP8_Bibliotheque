const API_URL = "http://127.0.0.1:8000/api/livres";

// Afficher un message
function afficherMessage(message, type) {
    document.getElementById("message").innerHTML = `
        <div class="alert alert-${type}">
            ${message}
        </div>
    `;
}

// Afficher les erreurs de validation
function afficherErreursValidation(erreurs) {
    const message = document.getElementById("message");

    message.innerHTML = "";

    const alerte = document.createElement("div");
    alerte.className = "alert alert-danger";

    const titre = document.createElement("strong");
    titre.textContent = "Veuillez corriger les erreurs suivantes :";
    alerte.appendChild(titre);

    const liste = document.createElement("ul");

    Object.values(erreurs).forEach(erreur => {
        erreur.forEach(texte => {
            const element = document.createElement("li");
            element.textContent = texte;
            liste.appendChild(element);
        });
    });

    alerte.appendChild(liste);
    message.appendChild(alerte);
}

// Charger et afficher les livres
function chargerLivres() {
    fetch(API_URL, {
        headers: {
            "Accept": "application/json"
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Erreur lors du chargement des livres.");
        }
        return response.json();
    })
    .then(result => {
        const tableau = document.getElementById("livresTable");
        tableau.innerHTML = "";

        result.data.forEach(livre => {
            const ligne = document.createElement("tr");

            const valeurs = [
                livre.id,
                livre.titre,
                livre.auteur,
                livre.prix + " DH",
                livre.quantite
            ];

            valeurs.forEach(valeur => {
                const cellule = document.createElement("td");
                cellule.textContent = valeur;
                ligne.appendChild(cellule);
            });

            // Colonne Actions
            const celluleActions = document.createElement("td");

            // Bouton Modifier
            const boutonModifier = document.createElement("button");
            boutonModifier.textContent = "Modifier";
            boutonModifier.className = "btn btn-warning btn-sm me-2";

            boutonModifier.addEventListener("click", () => {
                modifierLivre(livre);
            });

            celluleActions.appendChild(boutonModifier);

            // Bouton Supprimer
            const boutonSupprimer = document.createElement("button");
            boutonSupprimer.textContent = "Supprimer";
            boutonSupprimer.className = "btn btn-danger btn-sm";

            boutonSupprimer.addEventListener("click", () => {
                supprimerLivre(livre.id);
            });

            celluleActions.appendChild(boutonSupprimer);

            ligne.appendChild(celluleActions);
            tableau.appendChild(ligne);
        });
    })
    .catch(error => {
        afficherMessage(error.message, "danger");
    });
}

// Préparer la modification d'un livre
function modifierLivre(livre) {
    document.getElementById("livreId").value = livre.id;
    document.getElementById("titre").value = livre.titre;
    document.getElementById("auteur").value = livre.auteur;
    document.getElementById("prix").value = livre.prix;
    document.getElementById("quantite").value = livre.quantite;

    document.getElementById("btnSubmit").textContent =
        "Enregistrer les modifications";

    afficherMessage("Modification du livre n°" + livre.id, "info");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Supprimer un livre avec confirmation
async function supprimerLivre(id) {

    const confirmation = confirm(
        "Voulez-vous vraiment supprimer ce livre ?"
    );

    if (!confirmation) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            headers: {
                "Accept": "application/json"
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Erreur lors de la suppression."
            );
        }

        afficherMessage(result.message, "success");

        // Actualiser le catalogue
        chargerLivres();

    } catch (error) {
        afficherMessage(error.message, "danger");
    }
}

// Ajouter ou modifier un livre
document.getElementById("formLivre").addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("livreId").value;

    const livre = {
        titre: document.getElementById("titre").value.trim(),
        auteur: document.getElementById("auteur").value.trim(),
        prix: Number(document.getElementById("prix").value),
        quantite: Number(document.getElementById("quantite").value)
    };

    const url = id ? `${API_URL}/${id}` : API_URL;
    const methode = id ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: methode,
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(livre)
        });

        const result = await response.json();

        // Vérifier les erreurs
        if (!response.ok) {

            if (response.status === 422 && result.errors) {
                afficherErreursValidation(result.errors);
                return;
            }

            throw new Error(
                result.message || "Une erreur est survenue."
            );
        }

        // Afficher le message de succès
        afficherMessage(result.message, "success");

        // Réinitialiser le formulaire
        document.getElementById("formLivre").reset();
        document.getElementById("livreId").value = "";
        document.getElementById("btnSubmit").textContent = "Ajouter le livre";

        // Actualiser le catalogue
        chargerLivres();

    } catch (error) {
        afficherMessage(error.message, "danger");
    }
});

// Charger les livres au démarrage
chargerLivres();
