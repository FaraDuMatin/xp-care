# XP Care - Guide de Configuration

## ✅ Ce qui est installé

- Next.js 16 (App Router)
- TypeScript
- TailwindCSS 4
- Better Auth avec Prisma adapter
- Framer Motion (animations)
- Recharts (graphiques)
- Radix UI (composants)
- Lucide React (icônes)

## 🚀 Prochaines étapes

### 1. Configuration de la base de données PostgreSQL

Vous avez 3 options simples pour le MVP :

#### Option A : Vercel Postgres (Recommandé)
1. Créez un projet sur [Vercel](https://vercel.com)
2. Dashboard → Storage → Create Database → Postgres
3. Copiez le `DATABASE_URL` depuis l'onglet `.env.local`
4. Collez-le dans votre fichier `.env`

#### Option B : Neon (Gratuit)
1. Créez un compte sur [Neon](https://neon.tech)
2. Créez un nouveau projet
3. Copiez la connection string
4. Collez-la dans `.env` comme `DATABASE_URL`

#### Option C : Supabase (Gratuit)
1. Créez un compte sur [Supabase](https://supabase.com)
2. Créez un nouveau projet
3. Settings → Database → Connection string (URI)
4. Collez-la dans `.env` comme `DATABASE_URL`

### 2. Générer un secret pour Better Auth

Exécutez cette commande pour générer un secret sécurisé :

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Ajoutez le résultat dans `.env` :
```
BETTER_AUTH_SECRET=votre_secret_genere_ici
```

### 3. Initialiser Prisma

Une fois votre `DATABASE_URL` configuré :

```powershell
# Générer le client Prisma
npx prisma generate

# Créer les tables avec Better Auth CLI
npx @better-auth/cli generate

# Pousser le schema vers la DB
npx prisma db push
```

### 4. Lancer le projet

```powershell
npm run dev
```

Visitez http://localhost:3000

## 📁 Structure créée

```
src/
├── lib/
│   ├── auth.ts              # Configuration Better Auth
│   ├── auth-client.ts       # Client Better Auth (React)
│   ├── prisma.ts            # Client Prisma
│   ├── classSystem.ts       # Logique gamification
│   └── utils.ts             # Utilitaires (cn)
├── components/
│   ├── ChoiceButton.tsx     # Bouton de choix (UX 3 boutons)
│   ├── StatCard.tsx         # Carte de statistiques
│   ├── ClassBadge.tsx       # Badge de classe (Guerrier, etc.)
│   └── GroupCard.tsx        # Carte de groupe social
├── app/
│   ├── api/auth/[...all]/   # Routes API Better Auth
│   ├── page.tsx             # Page d'accueil
│   └── ...
```

## 🎯 Fonctionnalités à implémenter ensuite

1. **Pages d'authentification** (`/auth/signin`, `/auth/signup`)
2. **Dashboard Patient** (`/dashboard/patient`)
3. **Dashboard Pharmacien** (`/dashboard/pharmacist`)
4. **Système de groupes** (`/groups`)
5. **API Routes** pour :
   - Progress tracking
   - Groupes (CRUD)
   - Permissions patient → pharmacien

## 📝 Variables d'environnement requises

Votre `.env` doit contenir :

```env
DATABASE_URL="postgresql://user:password@host:5432/dbname?sslmode=require"
BETTER_AUTH_SECRET="votre-secret-de-32-chars-minimum"
BETTER_AUTH_URL="http://localhost:3000"
```

## 🚢 Déploiement sur Vercel

1. Poussez votre code sur GitHub
2. Importez le projet sur Vercel
3. Ajoutez les variables d'environnement dans Settings → Environment Variables
4. Vercel détectera automatiquement Next.js et déploiera

Le build command par défaut `next build` fonctionnera automatiquement.

## ⚠️ Notes importantes

- **SQLite ne fonctionne PAS sur Vercel** (système de fichiers read-only)
- Le schema Prisma a été migré vers PostgreSQL
- Better Auth est configuré avec l'adapter Prisma
- Le système de classes est prêt à être utilisé
- Les composants UI de base sont créés avec Framer Motion

Besoin d'aide ? Consultez :
- [Better Auth Docs](https://www.better-auth.com/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Vercel Docs](https://vercel.com/docs)
