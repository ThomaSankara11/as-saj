# As-Saj — notes de projet (mémoire entre les sessions)

Appli perso d'Ilian : lecteur audio du Coran inspiré de Quranify, en PWA (iPhone + PC), hébergée sur GitHub Pages.

## Architecture
- `index.html` : tout le code (HTML/CSS/JS vanilla, aucune dépendance). Données intégrées : 114 sourates (nom, arabe, sens en français, versets) et 19 récitants.
- `sw.js` : mode hors ligne de l'interface uniquement, « réseau d'abord ». Ne touche jamais l'audio ni les autres domaines (sinon la lecture casse sur iPhone).
- `manifest.webmanifest` + icônes : installation « Sur l'écran d'accueil ».
- Mémoire : localStorage, clé `assaj.v1` (sourate, récitant, position, vitesse, favoris, stats, objectif).

## Audio
- Un seul élément `<audio>` réutilisé. Chaîne de secours par récitant : mp3quran.net → download.quranicaudio.com → cdn.islamic.network (si dispo).
- Adresses des serveurs issues du paquet npm `quran-audio` 0.6.0 (data/reciters.json). Au démarrage, l'appli tente de rafraîchir les serveurs via l'API mp3quran (`/api/v3/reciters`), mise en cache 7 jours ; en cas d'échec (réseau, CORS), elle garde les adresses intégrées.
- Écran verrouillé : Media Session (titre, récitant, précédent/suivant, position).

## Testé (bac à sable, Chrome + iPhone simulé, faux MP3)
34/34 : lecture, secours après 404, changement de sourate/récitant, vitesse, barre de progression, glisser pour fermer, repli de la barre, recherche (latin, arabe, numéro, français), stats, enchaînement auto, reprise après réouverture, message propre si tout échoue.

## Pas encore confirmé (à vérifier sur le vrai iPhone)
- Les vrais serveurs audio depuis GitHub Pages.
- La lecture écran verrouillé en mode « écran d'accueil » (point fragile connu des PWA sur iOS).
- Si l'API mp3quran accepte les appels depuis le navigateur (CORS) — sans conséquence si non.

## Étape 2 prévue
Playlists, son de fond (ambiances), minuteur de sommeil, téléchargement hors ligne des sourates, texte du Coran.


## v1.1 (déc. 2026) — ajouts
- Récitants : 23 au total. Ajoutés : `mansor` (Mansour Al-Salimi, 1 source mp3quran), `lhdan` (Muhammad Al-Luhaidan, mp3quran + quranicaudio), `asim` (Asim Al-Luhaidan, 1 source), `islam` (Islam Sobhi, 109 sourates, 1 source ; champ `only` = sourates dispo ; manquent 37, 39, 40, 45, 65). Les récitants à source unique n'ont PAS de secours : si mp3quran est en panne, ils ne jouent pas.
- État v2 (`assaj.v1`, champ `v:2`) : `fav2` = ["recId:n"], `pin` (épinglés, affichés en premier ; défaut mansor, asim, lhdan), `hid` (masqués). Migration automatique de l'ancien `favs` (numéros) vers `fav2` avec le récitant courant + préremplissage "islam:88".
- Page Favoris (`#favView`) + liste de lecture `PL` (enchaîne les favoris, `goNext/prev`). Étoile du lecteur = favori (récitant + sourate).
- Audition (`#aud`) : 30 s d'Ar-Rahman (55) par récitant non épinglé/non masqué ; 👍 épingle, 👎 masque ; flag `AUD` protège les écouteurs audio (stats, position, media session). Gérer les récitants : feuille avec ★ / Visible-Masqué.
- Sourates indisponibles : grisées (`.qi.na`), `load()` refuse + toast, suivant/précédent les sautent.
- SW cache `assaj-v2`. Tests : t1.py (34), t4.py (29), t3.py (mise en page).
- Non trouvés dans les sources gratuites : Mahdi ash-Shishani, Abdul Rahman Mossad (seulement ~12 sourates sur archive.org via surahquran, pas complet), Omar Bn DiaaAldeen.
- Reste (étape 2, sur demande) : minuteur de sommeil, playlists, sons de fond (curseur de volume), hors-ligne, texte du Coran.

## v1.2 (3 déc. 2026)
- Audition : vraie barre de progression (scrub sur toute la sourate), bouton « Autre sourate » (feuille avec les sourates dispo du récitant + « Au hasard »), bouton « Limite 30 s / Sans limite » (la fenêtre de 30 s repart du point où on a déplacé la barre).
- Lecteur : swipe bas -> haut sur la zone du nom de la sourate (ou sur la pochette) ouvre la liste des sourates ; swipe haut -> bas sur le nom la referme. Écoute des mouvements sur `window` (sinon le mouvement est perdu dès que le doigt sort de la zone). Swipe bas depuis le haut du lecteur = fermer (inchangé).
- SW cache `assaj-v3`. Tests : t1 (34), t4 (29), t5 (14), t3 (mise en page).
- À prévoir : sauvegarde/export-import des données (favoris, épinglés, masqués, position) — mémoire de l'appli installée séparée de Safari.

## v1.3 (3 déc. 2026)
- Lecteur : quand la liste des sourates est ouverte, la flèche en haut à gauche (#pClose) ferme seulement la liste ; un 2e appui ferme le lecteur. Swipe bas sous la liste = fermer la liste (inchangé). SW cache `assaj-v4`. Test : t6.py.
