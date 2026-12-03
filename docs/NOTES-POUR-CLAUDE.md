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
