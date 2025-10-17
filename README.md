# LunaMind Pro – Big v2 (Vercel static-build)

**Fix für weiße Seite**: Vercel baut jetzt mit `@vercel/static-build` → Output `dist`.

## Deploy (neu)
1. Dateien dieses v2 in dein Repo committen (alte ersetzen).
2. In Vercel: Project → Deployments → **Redeploy** (oder neu importieren).
3. Unter *Environment Variables*: `OPENAI_KEY` setzen.

## Lokal
```bash
npm i
npm run dev
# http://localhost:5173
```
