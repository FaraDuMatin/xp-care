# Application Overview

## Description de l'application

L'application est une plateforme de soutien pour la gestion des maladies
chroniques. Elle combine : - une **gamification légère** (classes,
évolutions, statistiques), - un **aspect social basé sur les groupes
d'amis**, - une **relation sécurisée patient ↔ pharmacien**, - une UX
ultra simple basée sur des choix rapides (3 boutons).

### Fonctionnalités principales

#### 🧑‍🤝‍🧑 Groupes sociaux entre amis

-   Chaque patient peut créer ou rejoindre un groupe avec des amis.
-   Le groupe permet de partager : progression, badges, évolution de la
    classe.
-   Aucune donnée médicale sensible n'est partagée dans le groupe.

#### 👩‍⚕️ Relation patient ↔ pharmacien

-   Deux types de comptes : **patient** et **pharmacien**.
-   Le patient peut autoriser un pharmacien à voir :
    -   sa progression,
    -   sa constance,
    -   ses indicateurs anonymisés.
-   Le pharmacien reçoit un tableau clair et minimaliste des progrès.

#### 🎮 Gamification

-   Classes : Guerrier, Sage, Alchimiste. (exemple et peut-être pas les classes final)
-   Chaque classe évolue selon la constance (ex : Guerrier II, Guerrier
    III).
-   Statistiques simples : constance, points, jours suivis.
-   Pas d'autres récompenses (volontairement minimal et éthique).

#### 🎛 UX à boutons

-   Interface basée sur 2--3 choix géants par interaction.
-   Navigation ultra simple pour personnes âgées / débutants
    technologiques.

------------------------------------------------------------------------

# Détails techniques

## Technologies principales

### 🎯 Frontend & Framework

-   **Next.js (App Router)**\
-   **TypeScript**
-   **TailwindCSS**\
-   **Framer Motion** (animations douces)

### 🔐 Authentification

-   **Better Auth** (https://www.better-auth.com/docs/introduction)
    -   Gestion des comptes patients et pharmaciens.
    -   Rôles : patient / pharmacien.
    -   Sessions sécurisées.

### 🗄 Base de données

-   **SQLite** (via **Prisma** ORM)
    -   Tables principales : User, PatientProfile, PharmacistProfile,
        Groups, Memberships, Progress, Evolutions, Permissions.



### 📊 Graphiques et UI

-   **Recharts** : visualisation des progrès (courbes simples).
-   **Shadcn/UI** : composants UI propres et accessibles.

### 🧠 Stockage et logique

#### 🔹 Pour les classes et l'évolution

-   Une fonction qui calcule :
    -   constance
    -   points
    -   niveau de classe

#### 🔹 Pour les groupes sociaux

-   CRUD simple :
    -   CreateGroup
    -   JoinGroup
    -   LeaveGroup
    -   FetchGroupMembers

#### 🔹 Pour le lien patient → pharmacien

-   Permission explicite : `allowShare = true/false`.
-   Dashboard pharmacien :
    -   progression hebdo,
    -   classe actuelle,
    -   constance.

### 🏗 Structure globale Next.js

    /app
      /dashboard
        /patient
        /pharmacist
      /groups
      /auth
      /api
        /groups
        /progress
        /pharmacist
    /lib
      auth.ts
      prisma.ts
      classSystem.ts
      evolutions.ts
    /components
      ChoiceButton
      GroupCard
      StatCard
      ClassBadge

------------------------------------------------------------------------

# Notes importantes pour LLM dans l'éditeur

-   Toujours produire du code **Next.js App Router**.
-   Utiliser **Better Auth** pour toutes les routes protégées.
-   Utiliser **Prisma** avec un schéma PostgreSQL.
-   Garder l'UX **ultra minimaliste** (max 3 boutons par interaction).
-   Ne jamais générer d'interactions sociales complexes :
    -   pas de messages privés,
    -   pas de commentaires,
    -   pas de likes.
-   Les données médicales restent **privées** :\
    seules les métriques de progression sont partagées.
