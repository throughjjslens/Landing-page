# Through JJ's Lens: Coming soon page

A simple Next.js (App Router) page for throughjjslens.com while the full website is being finished.

## Run it on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Put it live

1. Go to vercel.com and sign in with GitHub.
2. Click **Add New, Project** and choose this repository.
3. Click **Deploy**. No settings need to change.
4. In the project's **Settings, Domains**, add `throughjjslens.com` and follow the DNS steps shown there.

## Edit the text

Most of the words, links and clips are in `lib/siteContent.js`, prices and packages are in `lib/packages.js`; section headings are in `app/components`. Colors are at the top of `app/globals.css`.

## Live Instagram numbers

The Work section adds up views, likes and comments across every Instagram post. It refreshes about every 6 hours. Without a token it shows the saved numbers in `lib/siteContent.js`.

1. The Instagram account must be a Business or Creator account.
2. At developers.facebook.com, create a Business app and add Instagram, then open **API setup with Instagram business login**.
3. Add the account and click **Generate token**. Allow `instagram_business_basic` and `instagram_business_manage_insights`.
4. Put the token in `.env.local` as `INSTAGRAM_TOKEN=...`, and in the Vercel project's environment variables, then redeploy. Never commit it.

Tokens last 60 days. The site asks Instagram to renew it weekly. If the date under the numbers stops moving, generate a new token.
