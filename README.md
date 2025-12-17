# MethTech Solutions - Portfolio Professionnel

Portfolio moderne développé avec React Router v7, TypeScript et Tailwind CSS.

## 🚀 Technologies utilisées

- **Frontend**: React 19, TypeScript
- **Routing**: React Router v7
- **Styling**: Tailwind CSS v4
- **Build Tool**: Vite
- **Linting**: ESLint
- **Package Manager**: npm

## 📁 Structure du projet

```
MethTech-Solutions/
│
├── app/
│   ├── root.tsx              # Layout racine React Router v7
│   └── routes.ts             # Configuration des routes
│
├── public/
│   ├── images/
│   └── index.html
│
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Layout.tsx
│   │   │
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── SectionTitle.tsx
│   │   │
│   │   └── common/
│   │       ├── SkillCard.tsx
│   │       ├── ProjectCard.tsx
│   │       └── ExperienceCard.tsx
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── About/
│   │   ├── Projects/
│   │   ├── Services/
│   │   ├── Blog/
│   │   └── Contact/
│   │
│   ├── data/
│   │   ├── projects.json
│   │   ├── skills.json
│   │   └── experiences.json
│   │
│   ├── hooks/
│   │   └── useScrollTop.ts
│   │
│   └── styles/
│       └── globals.css
│
├── .env.example
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🛠️ Installation

1. **Cloner le repository**
   ```bash
   git clone https://github.com/methtech/methtech-solutions.git
   cd MethTech-Solutions
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configurer les variables d'environnement**
   ```bash
   cp .env.example .env
   # Modifier les valeurs dans .env selon vos besoins
   ```

4. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

5. **Ouvrir dans le navigateur**
   ```
   http://localhost:5173
   ```

## 📝 Scripts disponibles

- `npm run dev` - Lance le serveur de développement
- `npm run build` - Build de production
- `npm run start` - Lance le serveur de production
- `npm run typecheck` - Vérifie les types TypeScript
- `npm run lint` - Vérifie le code avec ESLint

## 🎨 Personnalisation

### Données du portfolio
Les données sont stockées dans des fichiers JSON dans le dossier `src/data/` :

- `projects.json` - Vos projets
- `skills.json` - Vos compétences  
- `experiences.json` - Votre parcours professionnel

### Images
Placez vos images dans `public/images/`

## 🚀 Déploiement

### Netlify (Recommandé)
```bash
npm run build
# Uploader le dossier build/ sur Netlify
```

### Vercel
```bash
npm run build
# Connecter le repository sur Vercel
```

### Railway
```bash
# Connecter le repository sur Railway
```

## 📱 Fonctionnalités

- ✅ Design responsive et moderne
- ✅ Navigation fluide avec React Router v7
- ✅ Composants réutilisables
- ✅ Système de thème avec Tailwind CSS v4
- ✅ Optimisation des performances
- ✅ SEO-friendly
- ✅ Accessibilité (a11y)
- ✅ TypeScript pour la sécurité des types

## 👨‍💻 Auteur

**MethTech Solutions**
- Website: [https://methtech.dev](https://methtech.dev)
- Email: contact@methtech.com
- LinkedIn: [https://linkedin.com/in/methtech](https://linkedin.com/in/methtech)
- GitHub: [https://github.com/methtech](https://github.com/methtech)

---

⭐ N'hésitez pas à donner une étoile au projet si il vous a été utile !
# Meth-Solutions
