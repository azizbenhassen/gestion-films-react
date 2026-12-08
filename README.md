# 🎬 CinéThèque - Application web de gestion des films

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-1-5A29E4?logo=axios&logoColor=white)

Mini-projet React.js réalisé en binôme dans le cadre du cours de développement web.

**CinéThèque** est une application web qui permet de consulter, rechercher, ajouter, modifier et supprimer des films. Elle est reliée à une API REST fournie par l'enseignante.

---

## 👥 Membres du groupe

| Membre | Partie réalisée |
|---|---|
| **Aziz Ben Hassen** ([@azizbenhassen](https://github.com/azizbenhassen)) | Affichage des films, recherche et filtre, formulaire et validation, ajout d'un film |
| **Ramez Ben Mohamed** ([@ramez-code-div](https://github.com/ramez-code-div)) | Navigation (React Router), Context API, détails, modification et suppression, favoris (bonus) |

---

## ✨ Fonctionnalités

### Consultation
- Liste des films sous forme de cartes : affiche, titre, genre, année et note sur 10
- Page de détails : réalisateur, genre, année, durée et note
- Message **« Film introuvable »** si l'identifiant n'existe pas
- Page **404** pour les adresses inconnues

### Recherche et filtre
- Recherche par titre, sans tenir compte des majuscules
- Filtre par genre
- Message **« Aucun film ne correspond à votre recherche »** si aucun résultat

### Gestion des films (CRUD)
- **Ajouter** un film avec un formulaire validé
- **Modifier** un film : le formulaire est pré-rempli
- **Supprimer** un film après une confirmation
- Message de confirmation après chaque action

### ⭐ Bonus : Favoris
- Icône ❤️ pour ajouter ou retirer un film des favoris
- Page **« Mes favoris »**
- Nombre de favoris affiché dans la barre de navigation
- Favoris sauvegardés dans le **localStorage** : ils restent après le rechargement de la page

---

## ✅ Règles de validation du formulaire

| Champ | Règle |
|---|---|
| Titre | Obligatoire |
| Réalisateur | Obligatoire |
| Genre | Obligatoire (liste déroulante) |
| Année | Nombre entier entre **1888** et l'année actuelle |
| Durée | Nombre strictement positif (en minutes) |
| Note | Nombre entre **0** et **10** |
| Affiche | URL valide (`http://` ou `https://`) |

Les erreurs s'affichent sous chaque champ. Un aperçu de l'affiche apparaît quand l'URL est valide.

---

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| **React.js** + **Vite** | Création et lancement de l'application |
| **React Router** | Navigation entre les pages (`useParams`, `useNavigate`, `NavLink`) |
| **Context API** | Partage des films (`FilmsContext`) et des favoris (`FavorisContext`) |
| **Axios** | Requêtes HTTP vers l'API REST |
| **HTML5 / CSS3** | Structure et style (responsive) |
| **Git / GitHub** | Travail en binôme avec branches et Pull Requests |

---

## 🚀 Installation et lancement

### Prérequis
- [Node.js](https://nodejs.org/) (version LTS)
- [Git](https://git-scm.com/)

L'application a besoin de l'API. Il faut donc ouvrir **2 terminaux**.

### Terminal 1 : lancer l'API

```bash
git clone https://github.com/sirineelayeb/api-films.git
cd api-films
npm install
npm start
```

L'API est disponible sur **http://localhost:3000/movies**.

### Terminal 2 : lancer l'application React

```bash
git clone https://github.com/azizbenhassen/gestion-films-react.git
cd gestion-films-react
npm install
npm run dev
```

L'application est disponible sur **http://localhost:5173**.

> 💡 Si la liste des films ne s'affiche pas, vérifiez que l'API est bien lancée dans le premier terminal.

---

## 🗺️ Pages de l'application

| Page | Adresse | Description |
|---|---|---|
| Accueil | `/` | Présentation et accès au catalogue |
| Liste des films | `/films` | Cartes, recherche et filtre par genre |
| Détails | `/films/:id` | Informations complètes, modifier et supprimer |
| Ajouter | `/films/ajouter` | Formulaire d'ajout |
| Modifier | `/films/modifier/:id` | Formulaire pré-rempli |
| Mes favoris | `/favoris` | Films favoris (bonus) |
| Page 404 | `*` | Adresse inconnue |

---

## 🔌 Requêtes vers l'API

Toutes les requêtes sont regroupées dans `src/api/filmsApi.js`.

| Méthode | Adresse | Fonction | Rôle |
|---|---|---|---|
| `GET` | `/movies` | `getFilms()` | Récupérer tous les films |
| `GET` | `/movies/:id` | `getFilmById(id)` | Récupérer un film |
| `POST` | `/movies` | `addFilm(film)` | Ajouter un film |
| `PUT` | `/movies/:id` | `updateFilm(id, film)` | Modifier un film |
| `DELETE` | `/movies/:id` | `deleteFilm(id)` | Supprimer un film |

---

## 📁 Structure du projet

```
gestion-films-react/
├── public/
│   └── logo.svg
├── src/
│   ├── api/
│   │   └── filmsApi.js            # Requêtes Axios vers l'API
│   ├── components/
│   │   ├── Affiche.jsx            # Image du film (avec image de remplacement)
│   │   ├── BoutonFavori.jsx       # Icône cœur (bonus)
│   │   ├── FilmCard.jsx           # Carte d'un film
│   │   ├── FilmForm.jsx           # Formulaire d'ajout et de modification
│   │   ├── GenreFilter.jsx        # Filtre par genre
│   │   ├── Message.jsx            # Messages d'info, de succès et d'erreur
│   │   ├── Navbar.jsx             # Barre de navigation
│   │   └── SearchBar.jsx          # Recherche par titre
│   ├── context/
│   │   ├── FavorisContext.jsx     # Favoris + localStorage (bonus)
│   │   └── FilmsContext.jsx       # Liste des films + fonctions CRUD
│   ├── hooks/
│   │   └── useMessageNavigation.js # Messages de confirmation entre les pages
│   ├── pages/
│   │   ├── Accueil.jsx
│   │   ├── AjouterFilm.jsx
│   │   ├── DetailsFilm.jsx
│   │   ├── Favoris.jsx
│   │   ├── ListeFilms.jsx
│   │   ├── ModifierFilm.jsx
│   │   └── NotFound.jsx
│   ├── utils/
│   │   ├── genres.js              # Liste des genres
│   │   └── validation.js          # Règles de validation
│   ├── App.jsx                    # Définition des routes
│   ├── index.css                  # Styles
│   └── main.jsx                   # Point d'entrée + Providers
├── index.html
├── package.json
└── vite.config.js
```

---

## 📸 Captures d'écran

| Accueil | Liste des films |
|---|---|
| ![Accueil](captures/accueil.png) | ![Liste](captures/liste.png) |

| Détails d'un film | Formulaire avec erreurs |
|---|---|
| ![Détails](captures/details.png) | ![Formulaire](captures/formulaire.png) |

| Mes favoris | Page 404 |
|---|---|
| ![Favoris](captures/favoris.png) | ![404](captures/404.png) |

---

## 🔀 Organisation du travail en binôme

- Un dépôt GitHub partagé, avec l'enseignante ajoutée comme collaboratrice
- Une **branche par étape et par membre** (ex. `etape2-aziz`, `etape3-ramez`)
- Chaque branche est fusionnée dans `main` avec une **Pull Request**, après relecture par l'autre membre
- Des commits réguliers à chaque étape du projet

| Étape | Contenu |
|---|---|
| 1 | Initialisation du projet Vite, CSS, appels API, pages Accueil et 404 |
| 2 | Liste des films, cartes, recherche et filtre, barre de navigation |
| 3 | React Router et Context API |
| 4 | Formulaire, validation, ajout et modification |
| 5 | Détails, suppression et connexion complète à l'API |
| Bonus | Favoris avec localStorage |
| 6 | Tests, README et captures d'écran |
