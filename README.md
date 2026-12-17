# Orange Square Realty Corporation website

React + Vite website with five pages (Home, About, Services, Team, Contact) and an admin page where the company can edit the tagline, video, text, team photos, contact details and social links.

- Public site: `#/`   (also `#/about`, `#/services`, `#/team`, `#/contact`)
- Admin page: `#/admin`
- Developer proposal page (not in the menu): `#/proposal`

## Run on your computer
```bash
npm install
npm run dev
```
Without Supabase the admin runs in **demo mode**: it works, but edits are saved only in that browser.

## Make the admin live (Supabase, free plan)
1. Create a project at supabase.com. Use the client's email so they own it.
2. **SQL Editor > New query**: open `supabase/setup.sql`, replace `admin@example.com` with the admin's email (5 places), paste it in and click **Run**.
3. **Authentication > Users > Add user**: create the admin with that same email and a strong password.
4. **Authentication > Sign In / Providers**: turn **off** "Allow new users to sign up" so only that admin can log in.
5. **Project Settings > API**: copy the **Project URL** and the **anon public key**.
6. On GitHub, open the repo: **Settings > Secrets and variables > Actions > Variables > New repository variable**. Add:
   - `VITE_SUPABASE_URL` = the Project URL
   - `VITE_SUPABASE_ANON_KEY` = the anon public key
7. **Actions** tab > **Deploy to GitHub Pages** > **Run workflow**. When it turns green, `#/admin` asks for a login and saves for real.

To test the live admin locally, copy `.env.example` to `.env.local`, fill it in and run `npm run dev`.

Tip: for the video, upload it to YouTube or TikTok and paste the link in the admin. Direct uploads work but the free Supabase plan limits file size and storage.

## Put it online (GitHub Pages)
1. Push to a public GitHub repo on the `main` branch.
2. **Settings > Pages > Source: GitHub Actions.**
3. Your link: `https://YOUR-USERNAME.github.io/YOUR-REPO/`

### Use the company's own domain
1. Buy the domain (for example a .com or .com.ph).
2. **Settings > Pages > Custom domain**: enter it and follow GitHub's DNS instructions.
3. Tick **Enforce HTTPS** once it is available.

## Content to confirm with the client
All text is draft copy, editable in the admin: mission, vision, objectives, service details, property types, contact details, social links, and the CEO and spouse names, titles and photos.
