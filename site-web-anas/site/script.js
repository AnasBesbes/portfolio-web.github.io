// ===== Année automatique dans le pied de page =====
var annee = document.getElementById("annee");
if (annee) {
  annee.textContent = new Date().getFullYear();
}

// ===== Message de bienvenue (page d'accueil) =====
var bienvenue = document.getElementById("bienvenue");
if (bienvenue) {
  var heure = new Date().getHours();
  if (heure < 18) {
    bienvenue.textContent = "Bonne journée et bonne visite !";
  } else {
    bienvenue.textContent = "Bonne soirée et bonne visite !";
  }
}

// ===== Quiz =====
var formQuiz = document.getElementById("formQuiz");

if (formQuiz) {
  // Numéro de la bonne réponse pour chaque question (0 = 1re, 1 = 2e, 2 = 3e)
  var bonnesReponses = [2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 1, 0];

  // Texte des bonnes réponses
  var textes = ["Hyper Text Markup Language", "<h1>", "<nav>", "href", "<img>", "Cascading Style Sheets", "color", "<link>", "JavaScript", "<table>", "<footer>", "document.getElementById()"];

  var resultat = document.getElementById("resultat");
  var questions = document.querySelectorAll("#formQuiz fieldset");

  // Transforme < et > en &lt; et &gt; pour que "<h1>" s'affiche comme du texte
  // (sinon le navigateur croit que c'est une vraie balise HTML)
  function echapper(texte) {
    return texte.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  }

  // Quand on clique sur "Valider"
  formQuiz.addEventListener("submit", function (event) {
    event.preventDefault(); // empêche le rechargement de la page

    // 1) Vérifier que toutes les questions ont une réponse
    var nbReponses = document.querySelectorAll("#formQuiz input:checked").length;
    if (nbReponses < bonnesReponses.length) {
      alert("Tu dois répondre à toutes les questions ! (" + nbReponses + " / " + bonnesReponses.length + ")");
      return; // on arrête ici
    }

    // 2) Calculer la note et préparer les lignes du tableau de correction
    var note = 0;
    var lignes = "";

    for (var i = 0; i < bonnesReponses.length; i++) {
      var choix = document.querySelector('input[name="q' + (i + 1) + '"]:checked');
      var maReponse = choix.parentNode.textContent.trim(); // texte de la réponse choisie

      var icone;
      if (Number(choix.value) === bonnesReponses[i]) {
        note = note + 1;
        questions[i].className = "juste"; // la question devient verte
        icone = '<i class="fa-solid fa-circle-check bon"></i>';
      } else {
        questions[i].className = "fausse"; // la question devient rouge
        icone = '<i class="fa-solid fa-circle-xmark faux"></i>';
      }

      lignes += "<tr>"
              + "<td>" + (i + 1) + "</td>"
              + "<td>" + echapper(maReponse) + "</td>"
              + "<td>" + echapper(textes[i]) + "</td>"
              + "<td>" + icone + "</td>"
              + "</tr>";
    }

    // 3) Choisir un message et une couleur selon la note
    var message;
    var couleur;
    if (note >= 10) {
      message = "Excellent, bravo ! 🎉";
      couleur = "score-bon";
    } else if (note >= 6) {
      message = "Bien joué, tu peux encore progresser ! 👍";
      couleur = "score-moyen";
    } else {
      message = "Il faut réviser un peu, courage ! 💪";
      couleur = "score-faible";
    }

    var pourcentage = Math.round(note * 100 / bonnesReponses.length);

    // 4) Afficher le résultat : la note, puis le tableau de correction
    resultat.innerHTML = '<div class="score ' + couleur + '">'
                       +   "<strong>" + note + " / " + bonnesReponses.length + "</strong>"
                       +   "<span>" + pourcentage + " % de bonnes réponses</span>"
                       +   "<p>" + message + "</p>"
                       + "</div>"
                       + "<h3>Correction</h3>"
                       + "<table>"
                       +   "<thead><tr><th>Question</th><th>Ta réponse</th><th>Bonne réponse</th><th>Résultat</th></tr></thead>"
                       +   "<tbody>" + lignes + "</tbody>"
                       + "</table>";

    // Faire défiler la page jusqu'au résultat
    resultat.scrollIntoView();
  });

  // Quand on clique sur "Recommencer" : on efface le résultat et les couleurs
  formQuiz.addEventListener("reset", function () {
    resultat.innerHTML = "";
    for (var i = 0; i < questions.length; i++) {
      questions[i].className = "";
    }
    window.scrollTo(0, 0); // retour en haut de la page
  });
}
