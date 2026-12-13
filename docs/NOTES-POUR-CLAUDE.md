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

## v1.4 (3 déc. 2026) — Mahdi ash-Shishani
- Récitant `shish` (24e) : source Quran Central (podcast gratuit), fichiers nommés `https://podcasts.qurancentral.com/mahdi-ash-shishani/<titre-en-minuscules-avec-tirets>.mp3`. Seul `sourate-ya-sin.mp3` est CONFIRMÉ (F12 par Ilian) ; les 29 autres noms sont déduits des titres de la page -> à valider avec `verif-shishani.html` (page de test à ouvrir sur le PC). 30 sourates entières (champ `files` {n:[urls]} + `only`) ; les extraits (Al-Baqarah 1-141, Al-Imran, At-Tawbah en morceaux, Ayat Al-Kursi, etc.) ne sont PAS intégrés : à prévoir comme rubrique « Extraits ». At-Tawbah « 1 114 » (53 min) ignoré (douteux).
- « English » dans les titres = traduction écrite seulement (Ilian), pas d'audio anglais.
- Migration d'état v3 : Shishani épinglé en tête pour les installations existantes. SW cache `assaj-v5`. Tests : t7.py.

## v1.5 (3 déc. 2026) — Omar Bn DiaaAldeen
- Récitant `omar` (25e) : source way2quran.com, base `https://media.way2quran.com/omar-diaa-al-din/hafs-an-asim/NNN.mp3`, 51 sourates (champ `only`), pas de secours. Adresses lues sur la page du récitant (https://way2quran.com/en/reciters/omar-diaa-al-din) ; à valider avec `verif-omar.html`. Point ouvert : protection éventuelle contre l'accès depuis un autre site (referer) -> à tester sur l'iPhone.
- Migration d'état v4 : Omar épinglé. SW cache `assaj-v6`. Test : t8.py.
- Abdul Rahman Mossad : toujours absent (Quran Central 7 fichiers ; chaîne YouTube ~50 sourates, inutilisable pour As-Saj : YouTube ne joue pas écran verrouillé).

## v1.6.1 (3 déc. 2026) — Abdul Rahman Mossad
- Récitant `mossad` (26e) : Quran Central, base `https://podcasts.qurancentral.com/abdul-rahman-mossad/NNN.mp3` (adresse de 032 confirmée par Ilian via F12 ; les 6 autres suivent le modèle numéroté, à valider avec `verif-mossad.html`). 7 sourates seulement : 10, 23, 29, 32, 73, 100, 107. Durées Apple : Yunus 14 min, Al-Muminoon 12 min, Al-Muzzammil 6 min -> peut-être partielles (à écouter). Sa chaîne YouTube (~50 sourates) inutilisable (pas de lecture écran verrouillé).
- Migration d'état v5 : Mossad épinglé. SW cache `assaj-v7`. Test : t9.py.

## v1.6.1 — hotlink Quran Central
- Shishani et Mossad (podcasts.qurancentral.com) ne jouaient pas dans l'appli sur GitHub Pages alors que le vérificateur (ouvert en file://) disait OK, et qu'Omar (way2quran) marche. Hypothèse : protection anti-hotlink par Referer. Correctif : <meta name="referrer" content="no-referrer"> (CACHE assaj-v8). À confirmer par l'utilisateur.
- Si ça ne suffit pas : piste relais Cloudflare Worker (gratuit) ou autre source. Risque : Omar pourrait exiger un Referer (peu probable).

## v1.7 — sourates courtes de Shishani hébergées dans l'appli
- Quranify héberge ses fichiers en HLS (m3u8 + segments .ts, liens à jeton) : NE PAS les utiliser (décision d'Ilian : tout centraliser dans As-Saj, pas de redirection ni de liens vers d'autres sites).
- Ilian télécharge lui-même des mp3 et les envoie à Claude. Fichiers reçus : 97, 102, 110, 112, 113, 114 (Shishani). 5 sur 7 étaient du WebM/Opus renommé .mp3 → reconvertis en vrai mp3 96 kbps, loudnorm -18 LUFS, métadonnées/pochette retirées. Stockés dans `audio/shishani/NNN.mp3` (liens relatifs dans gen_data.py). Le service worker ne met jamais l'audio en cache (CACHE assaj-v9).
- Shishani : 36 sourates. At-Tawbah « 1-114 » (53 min 52 s, partiel) converti mais NON branché : attend la rubrique « Extraits » (38 Mo à 96 kbps → trop gros pour l'upload web GitHub, limite 25 Mo par fichier : à couper en 2).
- Manquent encore (playlist AkhyShakir) : 2 Al-Baqarah complète (2 h 25, très lourde : à couper en morceaux < 25 Mo), 23 Al-Muminoon, 56 Al-Waqi'a, 85 Al-Burooj. Ayat Al-Kursi de la playlist = 1 h (boucle probable).
- Arbi Ash-Shishani : seule trace trouvée = « Juz Amma » dans un podcast Quran Central ; à rechercher plus tard.

## v1.8 — versions multiples d'une même sourate
- Données : `rec.vers[n] = [{f:[urls], l:"libellé", d:durée s, p:1 si suite d'une partie}]` (seulement Shishani). `S.k` = version en cours (validée au démarrage). `sources(rec,n,k)`, `load(n,rec,t,autoplay,keepPL,k)`.
- Liste : la version 0 s'affiche sur la ligne de la sourate, les autres en sous-lignes « ↳ » (classe `.qv`, `data-k`). Lecteur : libellé avant le nom du récitant.
- Enchaînement : fin d'une version -> version suivante si lecture auto ; les parties d'un même long fichier (p:1) s'enchaînent toujours. « Précédent » revient à la version d'avant.
- Ordre des versions : sourate entière d'abord, puis extraits par premier verset (le plus long d'abord à égalité).
- Lot 2 : 23 Al-Muminoon entière, 2 Al-Baqarah entière en 5 parties (~29 min, coupées dans des pauses), extraits 3 (×4), 5, 7, 9 (1-114 en 2 parties), 14, 18, 22, 26, 29, 31 (29-34), 32, 33, 35. Niveau : gain fixe vers -18 LUFS + limiteur (pas de loudnorm dynamique). Données des fichiers : build/shish_batch2.json.
- Écartés : doublons Ash-Shu'ara 1-159 (version 68 kbps) et At-Tawbah 1-114 (1re copie opus) ; Luqman 1-28 signé « Redouane Ash-Shishani » (autre récitant ?) en attente de la réponse d'Ilian.
- Taille : audio ~245 Mo (limite GitHub : 25 Mo par fichier envoyé par le site, 1 Go pour un site Pages).
- v1.8.1 : Luqman 1-28 « Redouane Ash-Shishani » ajouté comme version de la sourate 31 chez Shishani (voix proche, choix d'Ilian), libellé « voix de Redouane Ash-Shishani ».

## v1.8.2 (3 déc. 2026) — lot 3
- Ajout `audio/shishani/009-48-81.mp3` (At-Tawbah versets 48-81, 17 min, envoyé par Ilian, mp3 déjà valide, -18.5 LUFS, pochette retirée) → 3ᵉ version de la sourate 9 (libellé « Versets 48-81 »). Les extraits « Mahdi Ash-Shishani » n'ont pas de mention « voix de » (c'est le nom du récitant) ; seul Redouane en a une.
- Al-Baqarah : fichier d'origine complet (≈2 h 25) découpé en 5 parties pour GitHub ; pas de plage de versets (Ilian a renoncé à l'indication). At-Tawbah « 1-114 » : titre fourni par Ilian, 2 parties (≈54 min), conservé tel quel.
- sw.js CACHE assaj-v12. Livraison : zip « As-Saj-envoi-v1-8-2 » (index.html, sw.js, docs, audio/shishani/009-48-81.mp3).
- Recherche tolérante (v1.8.2) : `sk()` retire espaces, tirets, apostrophes, accents ; `noArt()` rend « al/el/an/as/ar/at… » facultatifs ; `has()` accepte aussi plusieurs mots dans le désordre (« mansour salimi »). Utilisée par `matchSurah` (recherche + file du lecteur) et la recherche de récitants. Test : `test/t14.py` (39 cas).

## v1.9 (3 déc. 2026) — Arbi ash-Shishani + photos de récitants
- Nouveau récitant `arbi` (« Arbi ash-Shishani », عربي الشيشاني), 20 fichiers envoyés par Ilian, tous déjà en vrai mp3 128 kbps (pochette PNG retirée, niveau -18 LUFS, réencodés en 128 kbps) → `audio/arbi/NNN.mp3` : 101 à 114 (14 sourates courtes), 61, 62, 67, 69, 71 + extrait Al-Imran 181-200 (`003-181-200.mp3`, libellé « Versets 181-200 »). Données : `build/gen_data.py` lit `/home/claude/arbi/arbi.json`. Migration S.v=6 : « arbi » ajouté aux récitants épinglés.
- Nouveau réglage d'encodage pour les prochains fichiers : 128 kbps (demande d'Ilian, il écoute en voiture).
- Photos de récitants : appui long (550 ms) sur un avatar `.av[data-av]` → feuille « Photo de … » (📷 Choisir une photo / Retirer / Annuler). Image recadrée carrée 256 px JPEG, stockée dans localStorage `assaj.pics` ({id: dataURL}) ; ne se synchronise pas entre appareils. `avatar()` affiche l'image si présente ; `refreshAv(id)` met à jour en place. Depuis « Gérer les récitants », la feuille revient à la liste. À prévoir dans la future sauvegarde/export des données : inclure `assaj.pics`.
- sw.js CACHE assaj-v13. Tests : t14 (recherche), t15 (photos, 22 tests).

### Lot final Arbi (3 déc. 2026, suite)
- Arbi ash-Shishani : 50 sourates au total (81-114 ; 72-76, 78-80 ; 61, 62, 67, 69, 71 ; 1 ; extraits Al-Imran 30-49 et 181-200 ; Al-Baqarah « Versets 1-91 » en 2 parties). Manque : 77 Al-Mursalat et le reste (non trouvé par Ilian).
- `baqarah__1-91_.mp3` (reçu sans nom de récitant, supposé Arbi car envoyé avec ses derniers fichiers) : 33 min, -7.9 LUFS à l'origine, coupé en 2 parties à 995.4 s (point le plus calme près du milieu, ≈ -18 dB sous la médiane ; je ne sais pas si c'est une fin de verset). Fichiers `002-1-91-p1/p2.mp3`, chaînés automatiquement.
- gen_data.py (bloc Arbi) gère maintenant libellés d'extraits, parties (« · partie 1/2 ») et tri par premier verset.

## v1.9.1 — réordonner les récitants favoris (glisser)
- Appui long (550 ms) sur la photo d'un récitant FAVORI (accueil `#homeReciters` ou onglet Récitants `#recPinned`) : il se soulève, on le glisse, les voisins s'échangent ; au relâchement l'ordre est enregistré dans `S.pin` (le 1er = tout à gauche / en haut).
- Appui long sans bouger : feuille « Photo de … » (changer la photo). Appui long sur un non-favori : feuille Photo directement.
- Pendant le glissement : overflow du conteneur verrouillé + `scroll-snap-type:none` (sinon la rangée défile toute seule), `touchmove` non passif avec preventDefault, auto-défilement près des bords. `S.hintDrag` = toast d'astuce affiché une seule fois.
- Cache du service worker : `assaj-v14`. Tests : t16 (18) glisser/réordonner.

## v1.9.2 — barre du bas (bug iPhone) + mise à jour plus fiable
- Bug vu en vidéo : barre d'onglets dépliée mais un appui sur Récitants/Playlists/Réglages ouvrait le lecteur. Cause probable : zone tactile du mini-lecteur (`#mini`) restée à sa position « repliée » après l'animation `transform` (WebKit iOS + backdrop-filter), position qui recouvre les 3 onglets du milieu.
- Correctifs : `#mini` n'utilise plus `transform` (anime `bottom/left/right` ; replié = `bottom: sb+9px; left/right: 74px`) ; filet de sécurité JS (clic capturé sur `#mini` dont les coordonnées tombent dans `#tabs` visible → `go(k)` de l'onglet touché).
- `sw.js` : CACHE `assaj-v15` ; `fetch(url.href, {cache:"no-cache"})` pour ne plus servir l'ancienne page gardée ~10 min par le cache HTTP de GitHub Pages (explique le « toujours v1.9 »).
- Tests : t17 (16) dock. À confirmer sur iPhone (non reproductible hors iOS).

## v1.9.3 — barre du bas plus basse + cadrage manuel des photos de récitants
- Barre d'onglets abaissée : nouvelle variable CSS `--db` = max(8px, safe-area-bottom − 8px) (≈ 26 px du bas sur iPhone à trait, au lieu de 42) ; utilisée par `#tabs`, `#tabMini/#searchMini`, `#mini` (+ position repliée). Pour la remonter/baisser encore : changer le « −8px ».
- Choisir une photo ouvre maintenant l'écran de cadrage `#crop` (plein écran) : photo à glisser/pincer/zoomer (curseur 1–4×) dans un rond (78 % de la zone), aperçu rond 76 px + 44 px en direct ; Annuler → retour feuille Photo, Valider → JPEG 256 px carré enregistré dans `assaj.pics` (le rond est toujours rempli, bords bloqués). Code : `openCrop / cropDraw / cropZoomAt / closeCrop / cropEvents` ; `squarePhoto` n'est plus utilisé.
- sw.js CACHE `assaj-v16`. Tests : t17 (16, dock), t18 (14, cadrage + barre basse).

## v1.10 — Son de fond (sons réels + curseur de volume)
- Bouton « Son de fond » du lecteur (`#pAmb`) → feuille à la façon de Quranify : grille de tuiles (Aucun son, Pluie, Feu, Feu & pluie, Rivière, Nuit désert, Vent) + curseur de volume + « Terminé ». La pastille affiche le nom du son actif.
- Moteur Web Audio (iOS ignore `audio.volume`) : bloc « 1b. SON DE FOND » dans le template (`AMBS`, `AMB`, `ambSet/ambApply/ambSheet/ambWind`). Le son accompagne la récitation (démarre/s'arrête avec elle via `renderPlayState → ambSoon`), s'écoute aussi tout de suite quand la feuille est ouverte (`AMB.preview`). État : `S.amb` (id), `S.ambVol` (0–1, gain = vol²). Premier appui de la session : relance du son choisi (geste utilisateur nécessaire sur iOS).
- Fichiers `audio/ambiance/*.mp3` (mp3 96 kbps stéréo, −22 LUFS, ≈1,2–1,8 Mo ; nuit 0,6 Mo). Ce sont des boucles « périodiques » fabriquées par `/home/claude/amb/mk.py` : sources de l'utilisateur (wav ≈2 min : Pluie relaxante, fire-song, Feu camping pluie, Rivière et un peu d'oiseau, Night desert air), silences de début/fin coupés, fondu de boucle en puissance égale (6 s ; 5 s pour la nuit), puis le fichier = 0,5 s + boucle (L) + 0,5 s ; la boucle lue est [0,5 s ; 0,5 s + L] (`loopStart/loopEnd`) → sans coupure même si le décodeur décale de quelques ms. `L` par son dans `AMBS` (pluie 100,0 ; feu 115,6 ; feupluie 145,5 ; rivière 112,0 ; nuit 46,0).
- Vent = synthétisé en Web Audio (bruit brun filtré modulé), `WIND_TRIM`=0.64 pour ≈ −22 LUFS.
- Pour ajouter un son : mp3 → `mk.py` (ligne SRC) → ligne dans `AMBS`. Sons souhaités non fournis : vagues (et pas de grillons pour l'instant).
- À confirmer sur iPhone : le son de fond continue écran verrouillé et reprend à la pause/lecture (Web Audio + élément audio) ; sinon plan B = second élément `<audio>` (volume non réglable sur iOS).
- sw.js CACHE `assaj-v17`. Tests : t19 (23).

## v1.11 — Sauvegarde / restauration des données
- Réglages → Données : « Sauvegarder mes données » (feuille : « Enregistrer un fichier » via Web Share avec fichier `As-Saj-sauvegarde-AAAA-MM-JJ.json` — essai .json puis .txt, secours = téléchargement ; « Copier le texte » = JSON dans le presse-papiers) et « Restaurer une sauvegarde » (choisir un fichier `#bkIn` OU coller le texte dans `#bkTxt`). Dernière sauvegarde : `S.lastBk`.
- Contenu : `{app:"as-saj", format:1, date, v1:S, pics:PICS}` → tout `assaj.v1` (rec, n, k, t, vitesse, fav2, pin, hid, autoNext, repeat, goal, stats, amb, ambVol, hintDrag, lastBk…) + `assaj.pics` (photos JPEG 256 px des récitants).
- Restauration : `bkParse` (vérifie app==="as-saj", pics en data:image jpeg/png < 600 Ko), `bkAsk` (confirmation avec résumé favoris/récitants/photos), puis écrit localStorage et recharge ; `RESTORING=true` bloque `save()` (sinon la sauvegarde auto écraserait les données restaurées). Les migrations `S.v` s'appliquent normalement au rechargement.
- Utile pour : réinstallation, nouvel iPhone, passer de Safari à l'appli installée (mémoires séparées), donner sa configuration à quelqu'un. Pas de sauvegarde automatique/cloud (impossible sans serveur).
- Raccourci clavier Espace ignoré aussi dans un TEXTAREA. sw.js CACHE `assaj-v18`. Tests : t20 (21).

## v1.12 — Téléchargement hors ligne
- Lecteur → « ⋯ » → « Télécharger pour l'écouter hors ligne » (devient « Disponible hors ligne ✓ » / suppression). Réglages → section « Hors ligne » → « Sourates téléchargées » : liste (récitant, parties, taille, ▶ lire, 🗑 supprimer), « Télécharger mes favoris », « Tout supprimer », espace utilisé / restant (`navigator.storage.estimate`). Pastille « ⬇ » dans la liste des sourates du lecteur, « · Hors ligne » sous le titre, barre de progression en haut (`#dlbar`, bouton Annuler).
- Stockage : Cache Storage **`assaj-audio`** (clé = adresse absolue du fichier) + `localStorage["assaj.dl"]` = `{adresse:{r,n,k,s,t}}` (volontairement HORS sauvegarde : les fichiers restent sur l'appareil). `assaj-amb` = copie des sons de fond déjà utilisés (ambLoad : réseau d'abord, copie si hors ligne). sw.js CACHE `assaj-v19` ; `KEEP=[CACHE,"assaj-audio","assaj-amb"]` : le service worker n'efface jamais ces caches et continue d'ignorer tout fichier audio (la page gère elle-même).
- Une « sourate » à télécharger = une version `k` + ses parties suivantes (`chain()` : parties `p:1`, ex. Al-Baqarah en 5 parties Shishani). Téléchargement : file `DLQ`, un fichier à la fois, flux (`ReadableStream` → `cache.put`, pas de gros blob en mémoire), essaie chaque adresse de secours dans l'ordre (`fetch` mode cors pour les autres sites), vérifie la taille (content-length), nettoie si annulé/incomplet. Quota plein → arrêt de la file + message.
- Lecture : `applySrc(i, then)` remplace `audio.src = …` : si l'adresse est dans `DL`, lit le blob (`offBlob`, 3 derniers gardés, `URL.createObjectURL`) sinon l'adresse réseau comme avant. Copie illisible → oubliée + retour au réseau. Hors ligne + non téléchargée → « Pas de connexion : cette sourate n'est pas téléchargée. »
- Démarrage (1,5 s) : `dlReconcile` oublie les entrées dont le fichier a disparu du cache (iOS peut vider) et supprime les fichiers orphelins.
- **Inconnu / à confirmer sur iPhone** : (1) les serveurs externes (mp3quran, quranicaudio, islamic.network, qurancentral, way2quran) acceptent-ils le `fetch` cross-origin (CORS) ? Non testable depuis le bac à sable ; sinon message « le serveur de ce récitant n'autorise pas le téléchargement » → plan B = héberger dans l'appli (comme Arbi/Shishani). Arbi et Shishani (fichiers locaux) fonctionnent à coup sûr. (2) `play()` après l'attente asynchrone du blob au premier toucher de la session (sinon toast « Touche ▶ »). (3) iOS suspend les téléchargements si l'appli passe en arrière-plan (consigne : laisser l'appli ouverte).
- Tests : t21 (47) en ligne/hors ligne (context.set_offline), CORS simulé, annulation, parties, nettoyage, son de fond ; t12/t17 attendent « v1.12 ».

## v1.13 — Lecteur : fond animé + titre arabe fondu dans le décor
- Demande d'Ilian (vidéo de référence Quranify : fond presque noir bleuté avec de grandes lueurs bleues qui dérivent doucement depuis le bas). La carte colorée carrée a disparu : `.artbox` n'a plus de fond, de coins arrondis ni d'ombre ; il reste le titre arabe (grand, blanc, halo de la couleur du récitant) + « Sourate N · traduction » en dessous, sur le fond.
- `#aura` (premier enfant de `#player`, z-index −1) = 4 lueurs `<i>` en `radial-gradient`, animées par `transform` seulement (`@keyframes drift`, 17–27 s, alternate, décalées) → léger pour iPhone. Couleurs : 2 bleus fixes (hsl 222 / 212), + `--h` (teinte du récitant, `hue(nom)`) et `--h2` (= h+35). `@property --h/--h2` pour un fondu de 1,4 s quand on change de récitant. Halo `.artbox::before` qui « respire » (8 s).
- Mouvement seulement pendant la lecture : `#player.paused`, `#player:not(.open)` et `#player.q` (liste ouverte) mettent les animations en pause (économie de batterie). `prefers-reduced-motion` désactive tout.
- `renderNow` : `$("#artbox").style.background = grad(...)` remplacé par `--h/--h2` sur `#player`. Fond de base `#player` : dégradé sombre #03050c → #061031.
- Pour ajuster : couleurs/vitesses dans les `#aura i:nth-child(n)` (variables `--c --x0 --y0 --x1 --y1 --k0 --k1 --d`).
- Tests : t22 (10), captures 90_aura_*.png. sw.js inchangé (assaj-v19).

## v1.14 — Lecteur : fermer la liste en glissant vers le bas depuis son en-tête
- Demande d'Ilian : quand la liste « Continuer la lecture » est ouverte, poser le doigt sur l'en-tête (titre, boutons mélanger/répéter, et barre de recherche) et glisser vers le bas la referme ; glisser vers le haut sur la pochette / le titre de la sourate l'ouvre (inchangé).
- `swipeForList` : zones = `#player .meta`, `#art`, `#queue .qhead`, `#qsearch` ; `touch-action:none` sur `.qhead` et `#qsearch`. Un glissement qui part d'un bouton ferme la liste sans déclencher le bouton (`suppressClick`). Glisser dans la liste elle-même fait toujours défiler.
- Tests : t23 (10). sw.js inchangé (assaj-v19).

## v1.15 — Playlists
- `S.pls=[{id,name,items:["rec:n",…]}]` dans `assaj.v1` (donc inclus dans la sauvegarde). Au premier lancement (si `S.pls` n'est pas un tableau) : 5 playlists vides (Concentration & Travail, Mode Sommeil, Les plus belles récitations, Douaa & Roqya, Récitations émouvantes). Nettoyage au chargement : récitant valide, sourate 1–114, doublons retirés.
- Onglet Playlists : tuile Favoris + playlists + tuile « Nouvelle playlist ». Page `#plView` : Mélanger / Jouer / ⋯ (Renommer, Supprimer), liste avec ⊖ pour retirer. Lecture via `playFavs(items, idx, shuffle)` (même file `PL` que Favoris).
- Ajout : lecteur ⋯ › « Ajouter à une playlist » (`plAddSheet`, bascule la sourate en cours, reste ouverte, « Nouvelle playlist » crée et ajoute).
- Pas encore : réorganisation par glisser. Test : `test/t24.py` (33 contrôles). sw.js inchangé (assaj-v19).

## v1.16 — Texte du Coran (bouton ق du lecteur)
- Données : `quran-ar-fr.json` à la racine du site (2,3 Mo) = `{a:[[versets arabes uthmani]×114], f:[[traduction française]×114]}`, tiré du paquet npm `quran-json` 3.1.2 (licence du dépôt : CC BY-SA 4.0 ; texte arabe : The Noble Qur'an Encyclopedia ; traduction française : Muhammad Hamidullah via tanzil.net). Chargé à la demande par `loadQuranText()` (fetch relatif) ; le service worker (réseau d'abord) en garde une copie → lisible hors ligne après la 1re ouverture. sw.js inchangé (assaj-v19). 6236 versets vérifiés, nombre de versets = SURAHS[n][4] pour les 114 sourates.
- UI : `#txt` (feuille `.glass` dans `.pstage`, classe `.t` sur `#player`, exclusive avec la file `.q`) ; en-tête `.thead` : titre, bouton « Fr » (traduction on/off, `S.txtTr`), « Aa » (4 tailles, `S.txtSz` 0–3), ⌄ fermer ; glissé bas sur l'en-tête ferme (zone ajoutée à `swipeForList`). Basmala affichée en tête sauf sourates 1 et 9. Numéro de verset en pastille ornée ; police `Amiri Quran` → `Amiri` → `Geeza Pro`. Changement de sourate (suivant/précédent) recharge le texte ; fermer le lecteur le ferme.
- Pas encore : suivi du verset en cours pendant la lecture (les fichiers audio sont des sourates entières, sans repères de temps par verset), recherche dans les versets, ouverture du texte hors du lecteur.
- Tests : `test/t25.py` (30 contrôles, dont mode avion avec service worker). Les captures du bac à sable montrent des trous dans certains mots : c'est la police de remplacement du sandbox (sans signes coraniques), pas l'appli.

## v1.17 — Phonétique (bouton « Ph »)
- Fichier `quran-phon-fr.json` (`{p:[[…]×114]}`, ~0,65 Mo), chargé seulement au premier appui sur « Ph » (`loadQuranPhon`, `QP`). Source : translittération anglaise de tanzil.net (via quran-json), convertie par `build/mk_phon.py` : « AA »→3 (ayn), u→ou, oo→oû, ee/ii→î, aa→â, sh→ch, j→dj ; articles solaires assimilés (alrrahmani→arrahmani) et préfixes wa/bi/fa/ka + al (waalnnahara→wannahara, bialhaqqi→bilhaqqi).
- Limites connues (à dire à Ilian) : la source ne distingue pas ح/ه, ص/س, ط/ت, ض/د, ث/ذ (tout en « h », « s », « t », « d », « th ») ; pas de hamza ni de durées exactes pour les voyelles courtes/longues rares. C'est une aide de lecture, pas une référence de tajwid.
- UI : bouton `#tPh` (`S.txtPh`, faux par défaut, nettoyé au chargement) ; ligne `.ph` en italique teintée entre l'arabe et le français. `keepAnchor()` garde le même verset à l'écran quand on bascule Fr / Ph / taille. `content-visibility` retiré des versets (faussait le calcul de position).
- Crédits corrigés : traduction française = Muhammad Hamidullah (tanzil.net), pas quranenc. Test : `test/t26.py` (17 contrôles).

## v1.18 — le texte suit la récitation
- Moteur : `buildTimeline()` / `syncText()` (index.html). Segments `{v,t}` : v = numéro de verset (0 = basmala d'ouverture), t = début en secondes dans le fichier en cours. Appelé à chaque image depuis `updateProgress()` (donc pendant la lecture) et sur `seeked` / `loadedmetadata` (saut dans la sourate, même en pause).
- Deux sources : (1) `quran-sync.json` (15 Ko) = repères mesurés sur les fichiers hébergés `audio/arbi/*` et `audio/shishani/*` (78 fichiers sur 83) ; format `{ "audio/arbi/112.mp3": { v0, s:[débuts des versets suivants] } }` ; (2) sinon estimation : poids de chaque verset = nombre de lettres arabes + 4, répartis sur la durée du fichier (`audio.duration`, ou somme des `d` pour une chaîne de parties) ; basmala comptée en tête pour les sourates ≠ 1 et 9 quand la plage commence au verset 1.
- Mesure (build/sync/build_sync.py, non livré) : ffmpeg → enveloppe d'énergie 50 ms → creux ≥ 12 dB sous le niveau local (seuils 12/9/7 dB) → programmation dynamique qui choisit les creux les plus proches des frontières attendues. Arbi : basmala imposée (hypothèse vérifiée à la main sur 108, 112, 113, 114). Mahdi : essai avec/sans basmala. Échecs/doutes (pas de repère livré, estimation à la place) : Arbi 62, 74, 75, 79, 85, 89, 91, 101, 3 (30-49) ; Mahdi 113.
- Précision : les repères mesurés n'ont pas pu être vérifiés à l'oreille (je n'entends pas l'audio). Sur les fichiers propres, l'estimation seule s'écartait de 3 à 5 % de la durée de la sourate (≈ 1 à 2 s sur 30 s ; jusqu'à 10 s sur 6 min) ; sur Al-Baqarah complète cela peut faire plusieurs versets. Récitants externes : debut d'audio inconnu (isti'adha, basmala) → décalage possible.
- UI : verset en cours en surbrillance teintée (couleur du récitant), autres atténués pendant le suivi ; l'utilisateur qui touche/fait défiler suspend le suivi → bouton « Suivre la lecture » ; bandeau « Suivi estimé… » quand il n'y a pas de repères mesurés ; suivi réarmé à chaque ouverture du texte.
- Pas encore : toucher un verset pour s'y rendre dans l'audio ; recalage manuel (ancres) ; repères mesurés pour les récitants externes (fichiers hors de portée du bac à sable). Test : `test/t27.py` (31 contrôles).

## v1.19 — calage du suivi du texte (13 déc. 2026)
- Priorité des repères (buildTimeline → baseTimeline + warp) : calage mesuré sur l'appareil `localStorage assaj.cal[urlAbsolue]={d,q:[[v,t]],m:[[v,t]]}` > repères livrés pour une URL externe (`quran-sync.json[url]={d,q}`, ex. Alafasy Fatiha `https://server8.mp3quran.net/afs/001.mp3`, d=56.03) > fichiers hébergés `{v0,s}` > estimation. Un `d` différent de audio.duration (±1,5 s) invalide l'entrée.
- Bouton « Caler sur l'audio » (dans #tNote, visible seulement si estimation, pas pour les sourates en plusieurs parties, 15 min max) : fetch (blob: ou cors) → OfflineAudioContext (8000 Hz, replis 22050/44100) → enveloppe dB 50 ms → creux (12/9/7 dB sous le percentile 85 glissant ±100 images) → DP position (port JS de build_sync.py, mêmes règles d'acceptation), hypothèses basmala vrai/faux (faux pénalisé de 2). Validé contre Python sur Arbi 112/113/114 (écart ≤ 0,35 s). Limite connue : sur la Fatiha d'Alafasy il saute le verset 4 → les repères de cette Fatiha sont livrés à la main (analyse des creux), et la correction manuelle existe pour le reste.
- Correction manuelle : toucher un verset → barre #tPin (« Écouter d'ici », « Commence ici », ✕). « Commence ici » enregistre `m:[[verset, temps]]` ; la chronologie est déformée par interpolation linéaire entre les points (0→0, points, fin→fin). « Effacer mon calage » supprime l'entrée.
- assaj.cal n'est PAS dans la sauvegarde (à ajouter si besoin). sw.js inchangé (assaj-v19).
- Test : test/t28.py (26 contrôles). Régression t1–t27 OK.
- Incertitude : les repères d'Alafasy Fatiha (6,4 / 12,45 / 17,95 / 22,55 / 27,1 / 33,75) viennent des creux du fichier, pas d'une écoute ; verset 6/7 ambigu (30,3 possible pour le début du verset 7). À confirmer par l'utilisateur.
