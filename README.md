# Atelier de Noël — Productions Artisanales (100 % Bio)

Page web statique unique (HTML/CSS/JS vanilla, zéro build, zéro dépendance lourde) présentant 4 créations culinaires de Noël faites maison et 100 % biologiques, avec un Easter Egg **Space Invader de Noël** caché en pied de page.

## Structure du projet

```text
.
├── index.html   # Structure sémantique, bandeau 100 % BIO, 4 cartes, modales & SVG inline
├── styles.css   # Direction artistique dark festive, responsive mobile-first, prefers-reduced-motion
├── app.js       # Modales accessibles (focus trap, Échap, onglets) & mini-jeu Canvas 60 FPS + Web Audio
└── README.md    # Documentation et guide de déploiement GitHub Pages
```

## Fonctionnalités

- **Direction artistique sobre & festive** : fond sombre profond (`#0c0f14` / `#12161f`), accents or brossé (`#d4af37`), sapin sombre et bordeaux, typographies Google Fonts avec fallbacks système.
- **Performance & accessibilité** : animations GPU-only (`transform`/`opacity`), respect de `prefers-reduced-motion`, modales accessibles (`role="dialog"`, `aria-modal`, `Échap`, clic extérieur, focus trap, retour du focus).
- **Double fiche interactive** : la carte *Les Vinaigres de Cidre Infusés* propose un sélecteur à onglets clavier/souris sans rechargement (*Figue & Romarin* / *Hibiscus & Miel d'acacia*).
- **Easter Egg rétro** : déclencheur discret en pied de page ouvrant un mini-jeu *Space Invader de Noël* sur Canvas 60 FPS (clavier flèches / `A`–`D` / `Q`–`D` + `Espace`, contrôles tactiles ou glisser/tap, vagues progressives, boucliers bocaux, meilleur score local, son Web Audio API coupé par défaut).

## Aperçu en local

Ouvrir simplement `index.html` dans un navigateur, ou lancer un petit serveur local :

```bash
python -m http.server 8000
```

Puis consulter `http://localhost:8000`.

## Déploiement sur GitHub Pages

1. Pousser les fichiers sur la branche `main` du dépôt GitHub.
2. Aller dans **Settings → Pages**.
3. Dans **Build and deployment**, choisir **Source : Deploy from a branch**.
4. Sélectionner la branche **`main`** et le dossier **`/ (root)`**, puis cliquer sur **Save**.
5. Après quelques instants, la page est disponible à l’adresse `https://<utilisateur>.github.io/<depot>/`.
