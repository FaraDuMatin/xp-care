# Configuration PostgreSQL Local avec pgAdmin4

## 🔧 Étapes pour configurer votre DB locale

### 1. Créer la base de données dans pgAdmin4

1. Ouvrez pgAdmin4
2. Connectez-vous à votre serveur PostgreSQL (probablement `localhost`)
3. Clic droit sur "Databases" → "Create" → "Database..."
4. Nom de la base : `xpcare`
5. Owner : `postgres` (ou votre username)
6. Cliquez sur "Save"

### 2. Mettre à jour votre `.env`

Remplacez dans `.env` :

```env
DATABASE_URL="postgresql://postgres:VOTRE_MOT_DE_PASSE@localhost:5432/xpcare"
```

**Remplacez :**
- `postgres` → votre username PostgreSQL (probablement "postgres")
- `VOTRE_MOT_DE_PASSE` → le mot de passe que vous avez défini lors de l'installation de PostgreSQL
- `xpcare` → le nom de la DB que vous avez créée

### 3. Initialiser Prisma

```powershell
# Générer le client Prisma
npx prisma generate

# Créer les tables Better Auth
npx @better-auth/cli generate

# Pousser le schema vers votre DB locale
npx prisma db push
```

### 4. Vérifier dans pgAdmin4

1. Rafraîchissez votre base de données `xpcare`
2. Vous devriez voir les tables : `User`, `Session`, `Account`, `Verification`, `PatientProfile`, etc.

### 5. Lancer le serveur

```powershell
npm run dev
```

---

## 🚀 Pour production (Vercel)

Quand vous serez prêt à déployer :

### Option recommandée : Neon (Gratuit)

1. Allez sur https://neon.tech
2. Créez un compte (gratuit)
3. Créez un nouveau projet
4. Copiez la connection string
5. Dans Vercel → Settings → Environment Variables :
   ```
   DATABASE_URL=votre_connection_string_neon
   BETTER_AUTH_SECRET=WrLRudZ97glx6Dhdz5wvXcn8dkhXgwy4ulviIoytu6M=
   BETTER_AUTH_URL=https://votre-app.vercel.app
   ```

### Pourquoi Neon ?
- ✅ Serverless (se met en veille si inactif)
- ✅ Gratuit (5 projets, 0.5 GB storage)
- ✅ Setup en 2 minutes
- ✅ Compatible Vercel
- ✅ Branchement (une DB par branche Git)

---

## ⚠️ Note importante

Votre DB locale pgAdmin4 est parfaite pour dev, mais elle ne sera **pas accessible** par Vercel. C'est pourquoi vous aurez besoin d'une DB en ligne (Neon/Vercel Postgres) pour la production.
