# Portfolio — Maria BAKEKOLO, Community Manager & Social Media Manager

**BAKEKOLO OTEYBET Guychelvie Maria Germina** — community manager freelance et social media manager à Brazzaville, aussi à distance.
Expériences : Community Manager à Molakisi · expérience au SEOPC · Social Media Manager à Jeune Emploi.
Réseaux : TikTok, Facebook, LinkedIn. Outils : Canva, CapCut, Meta Business Suite.
WhatsApp : 05 503 93 06 · Email : mariabakekolo916@gmail.com (déjà branchés dans le site).

Site une-page en **Next.js + TypeScript**, police **Poppins**, pensé d’abord pour le téléphone.
Couleurs principales : **bleu** (`#1464d8`) et **vert** (`#067647`), avec des touches menthe/bleu clair — définies dans les variables `:root` de `app/globals.css`.
Cible : **ONG uniquement** (événements, campagnes, emploi des jeunes, insertion professionnelle), à Brazzaville et à distance.

## Lancer le site

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000

Pour la production :

```bash
npm run build
npm start
```

## À compléter avant diffusion (important)

Aucun chiffre, client ou témoignage n’a été inventé. Tous les emplacements sont écrits `[à compléter]` dans le code.

Tout se modifie principalement dans **`lib/data.ts`** :

1. **Profil** — formation, disponibilité, délai de réponse, et périodes/poste exact au SEOPC (le reste est déjà rempli).
2. **Études de cas** (`caseStudies`) — les 3 expériences réelles (SEOPC, Molakisy Center, Jeune Emploi), avec leurs visuels :
   problème au départ, actions menées, période et résultats avant / après à compléter avec des chiffres relevés.
3. **Galerie** (`galleryItems`) — affichée dans cet ordre, en deux groupes numérotés :
   **Affiches** (`seopc-mjv.jpg`, `jibc-appel-candidature.jpg`, `molakisy-noel-solidaire.jpg`), puis **Vidéos** (`video-jeunes-emploi.mp4` 28 s et `video-reussir-au-congo.mp4` 57 s, avec leurs affiches `-poster.jpg`).
   Les fichiers hors ONG (`geokim-formation-makeup.jpg`, `anniversaire-coach-nanti.jpg`, `design-david.jpg`) restent dans `/public` mais ne sont plus affichés.
   Pour ajouter un média : déposez le fichier dans `/public`, puis ajoutez une entrée dans `galleryItems` (les affiches portrait vont dans le groupe Affiches, les vidéos dans le groupe Vidéos, automatiquement).
4. **Compétences** (`skills`) — réseaux et outils réellement utilisés.
5. **Témoignages** (`testimonials`) — citations exactes, avec l’accord des ONG.

Autres endroits :

- **Photo** : déjà en place dans l’accueil (`/public/Maria.jpeg`).
- **Tarifs** : section Services, texte « sur devis » ou vos forfaits réels.
- **Contact WhatsApp** : déjà branché sur le 05 503 93 06 de Maria (`https://wa.me/242055039306`). Le formulaire ouvre WhatsApp avec le message déjà rédigé.

## Structure du site

1. Accueil — nom, promesse, bouton contact
2. À propos (100 mots maximum)
3. Services — ce que l’ONG reçoit concrètement + démarche en 3 étapes
4. Études de cas — onglets SEOPC / Molakisy / Jeune Emploi, tableau avant / après, visuel réel
5. Galerie — groupes ordonnés Affiches puis Vidéos (numérotés), filtres, détail et lecture vidéo au clic
6. Compétences et outils
7. Témoignages
8. Contact — formulaire qui prépare le message à envoyer à Maria
# MAriabk
