# Set up your website

This bundle is your complete website — you own it outright. Follow these seven steps in order and you will have it live, with full in-place editing, in about 15 minutes. Everything runs on free tiers.

The terms of your purchase are included in this download as TERMS.md.

This guide is the manual route. Your claim page — the link in your receipt email — has a one-click **Deploy to Netlify** button that does steps 4a and 4b for you, and either route ends in exactly the same place. Use this guide if you prefer doing it by hand, or if the button did not work for you.

Stuck at any step? Reply to your receipt email, or write to james@yourstorefronts.com — we will help you through it.

You will do this once, in order:

1. Create your Supabase project
2. Create the database (run `db/schema.sql`)
3. Load your content (run `db/seed.sql`)
4. Put the site online with Netlify (and enter your 4 settings)
5. Set your login URLs
6. Check your email settings
7. Activate editing and log in

---

## 1. Create your Supabase project

Supabase stores your site's content and logins. It is free.

1. Create a free account at [Supabase](https://supabase.com/dashboard), then click **New project**. Give it any name and wait ~2 minutes for it to finish setting up.
2. In step 4 you will copy your project's URL (shown on the project home page, right under the project name) and two keys from **Project Settings → API Keys** — no need to do anything with them yet.

---

## 2. Create your database

1. In the Supabase left sidebar open **SQL Editor → New query**.
2. Open `db/schema.sql` from this bundle, copy **all** of it, paste it in, and click **Run**.

Check it worked: in the sidebar open **Storage**. You should see a bucket named **`build-assets`** marked *Public* — that is where your replaced images are stored.

---

## 3. Load your content

1. Still in the **SQL Editor**, open another **New query**.
2. Open `db/seed.sql` from this bundle, copy **all** of it, paste it in, and click **Run**.

This loads your site's text, images, and settings. Always run `db/schema.sql` (step 2) **before** `db/seed.sql`.

---

## 4. Put the site online with Netlify

You will put the code on GitHub, then import it into Netlify with your settings already filled in — so your very first deploy is fully working (no broken first attempt).

**a. Put the code on GitHub.** If you do not have a GitHub account yet, create a free one at [github.com/signup](https://github.com/signup) first. Then install [GitHub Desktop](https://desktop.github.com), sign in, then choose **File → Add local repository** and pick this folder (when asked, let it **create a repository** here). Click **Publish repository**. This uploads the whole bundle in one go — the website "upload files" page is not suited to a folder this size, so use GitHub Desktop for this step.

**b. Import it into Netlify.** Create a free account at [Netlify](https://app.netlify.com/start) → **Add new site → Import an existing project** → choose the repository you just published. Netlify reads the included `netlify.toml` and fills in the build settings automatically.

**c. Add your 4 settings before deploying.** On the import screen, open **Add environment variables** (or **Show advanced**) and add these four. Three come from Supabase — the Project URL from your project home page (under the project name), and the two keys from **Project Settings → API Keys**, on the **Legacy anon, service_role API keys** tab (the page opens on its other tab by default):

| Variable | Where it comes from |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project home page — the address shown under the project name (`https://….supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → **Project Settings** → **API Keys** → the **Legacy anon, service_role API keys** tab → the **anon** key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → **Project Settings** → **API Keys** → the **Legacy anon, service_role API keys** tab → the **service_role** key (click Reveal; keep this one secret) |
| `OWNER_EMAIL` | The email you will use to log in and edit — see step 6, it must be a specific address |

`SITE_SLUG` (`jlr-plumbing`) is already built into your download — it is not one of your settings, and there is nothing to enter for it.

**d. Deploy.** Click **Deploy**. When it finishes, Netlify gives you an address like `https://your-site-name.netlify.app`. **Copy it — you need it in steps 5 and 7.** (If you add a custom domain in 4e below, that domain becomes your address instead.)

One check while you are here: on your site's page in Netlify, look for a **Make public** button. If it is there, click it and confirm — a private site cannot be seen by your customers. If it shows **Public** (or "Anyone on the internet") instead, the site is already public and there is nothing to do.

**e. Add a custom domain (optional).** A custom domain like `yourbusiness.com` is optional — the free Netlify address works fully, so skipping this is fine. To buy one: open your site's **Domain management** page in Netlify, click **Add a domain**, then **Buy a new domain** — buying through Netlify is easiest because it configures everything automatically (you can also buy elsewhere and use the next path instead). Already own a domain? Same page: **Add a domain**, then **Add a domain you already own**, and enter it — Netlify then shows you the settings to enter at the company you bought the domain from; make that change there.

An existing domain can take a few hours to start working after that change — that is normal, not a failure. Do not wait for it: continue with steps 5 and 7 right away, using the domain as your address; it will be correct once the domain goes live.

---

## 5. Set your login URLs

Magic-link logins need your real web address, or the link will try to open `localhost` and fail.

In Supabase open **Authentication → URL Configuration** and set:

- **Site URL:** your address from step 4 — your custom domain if you set one up in 4e, otherwise your Netlify address (for example `https://your-site-name.netlify.app`) — your real domain, **not** `localhost`.
- **Redirect URLs:** click **Add URL** and enter that same address with `/**` on the end, for example `https://your-site-name.netlify.app/**` (or, with a custom domain, `https://yourbusiness.com/**`).

Click **Save changes**.

---

## 6. Check your email settings

Your login link arrives by email, so this step decides whether you actually receive it.

> **Important:** the built-in email sender refuses any address that is not a member of your Supabase **organization** (delivery fails with "Email address not authorized"). For a solo account that is just **the address you're signed into Supabase with** (the email you signed up with, or — if you signed in through GitHub — the email on your GitHub account), so set `OWNER_EMAIL` (step 4) to that address.

The default sender is also limited to about **2 emails per hour**. If a login link does not arrive, wait a few minutes before requesting another — repeated attempts are blocked rather than delivered.

Want to log in with a different email, or add more than one editor? Set up a free email sender (about 5 minutes):

1. Create a free account at [Resend](https://resend.com) or [Mailtrap](https://mailtrap.io) and get its SMTP details.
2. In Supabase open **Authentication → Emails → SMTP Settings**, turn on custom SMTP, and paste those details.

After that, `OWNER_EMAIL` can be any address you control. (If you change `OWNER_EMAIL` in Netlify later, redeploy so the new value takes effect.)

---

## 7. Activate editing and log in

1. **Activate (once):** in your browser, visit your site address — your custom domain if you set one up in 4e, otherwise your Netlify address — followed by `/api/owner/claim`, for example `https://your-site-name.netlify.app/api/owner/claim`. You will see an "Editing activated" confirmation. (Safe to visit more than once — it will not create a second owner.)
2. **Log in:** go to your site and click the round **Sign up** button — top-right on a computer, in the menu or bottom-right on a phone. Enter your `OWNER_EMAIL` and submit. The confirmation reads like a newsletter sign-up ("you're on the list") — that is expected; your login link arrives by email.
3. **Open the link** from your inbox. Back on your site, the button now reads **Owner**.
4. **Edit:** click the button again to find your tools — **Edit text**, **Edit images**, **Edit links**, **Special offer** (a promo banner), and **Customers** (people who signed up). Changes save instantly and show to your visitors.

That is it — your site is live and fully yours.

---

## If something does not work

- **No editing tools or no "Owner" button after logging in** → step 7 was not completed, or `OWNER_EMAIL` (step 4) does not match the email you logged in with.
- **The login email never arrives** → check spam first. On the default sender, emails only deliver to members of your Supabase organization — for a solo account that means the address you're signed into Supabase with, so `OWNER_EMAIL` must be that address (step 6; custom SMTP lifts this). The default sender also allows only about 2 emails per hour, so wait a few minutes before trying again.
- **The login link opens `localhost` or fails** → step 5: set your **Site URL** to your site address — your custom domain if you set one up in 4e, otherwise your Netlify address.
- **The Netlify deploy failed** → open your site in Netlify and click **Retry deploy**. If it fails again, reply to your receipt email (or write to james@yourstorefronts.com) with a screenshot and we will fix it.
