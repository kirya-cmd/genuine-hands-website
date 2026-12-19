# Genuine Hands Children Support Organization – Website

Professional static website for **Genuine Hands Children Support Organization Ltd** (Kayunga, Uganda).

## What’s included

| Page / Feature | Description |
|---|---|
| **Home** | Hero, story, programs preview, impact numbers, recent moments |
| **About Us** | Full story and founder profile |
| **What We Do** | Five program areas + how supporters can help |
| **Gallery** | Christmas 2025 celebration + everyday life photos |
| **News & Updates** | Dynamic list loaded from `data/news.json` |
| **Contact & Support** | Contact form, bank donation details, volunteer form |
| **Admin dashboard** | `/admin/` – publish news articles with images (Decap CMS) |

## Quick start – deploy on Netlify (recommended)

1. Create a free GitHub repository and upload **everything** in this folder.
2. Go to [netlify.com](https://www.netlify.com) → Sign up with GitHub.
3. **Add new site** → Import the repository → Deploy (publish directory = root `/`).
4. You will receive a free URL such as `https://genuine-hands.netlify.app`.

### Turn on the Admin login (one-time, ~20 minutes)

1. In Netlify → your site → **Site configuration** → **Identity** → **Enable Identity**.
2. Registration preference → **Invite only**.
3. **Services** → enable **Git Gateway**.
4. Identity → **Invite users** → invite your own email address.
5. Open the invitation email, set a password.
6. Visit: `https://YOUR-SITE-NAME.netlify.app/admin/`
7. Log in and start publishing.

Full step-by-step instructions are in **HOW-TO-PUBLISH-NEWS.md**.

## Publishing a news post

1. Open `/admin/` and log in.
2. Go to **News Posts**.
3. Add a new item to the list:
   - Unique ID (e.g. `easter-2026`)
   - Title, Date, Tag
   - Upload a Featured Image
   - Write the Article Body
4. Click **Publish** / **Save**.
5. Netlify rebuilds the site in 1–2 minutes. The new post appears on the News page.

## Adding photos

- Place image files in the **`images/`** folder (via GitHub web upload or the CMS media library).
- Recommended: JPG or WebP, reasonably sized (under ~800 KB each for faster loading).
- The Gallery page currently lists photos by hand in `gallery.html`. New photos can be added there or later made fully dynamic.

## Project structure

```
genuine-hands-website/
├── index.html
├── about.html
├── programs.html
├── gallery.html
├── news.html
├── contact.html
├── admin/
│   ├── index.html          ← CMS entry point
│   └── config.yml          ← CMS configuration
├── css/
│   └── style.css
├── js/
│   └── main.js
├── data/
│   └── news.json           ← All news posts live here
├── images/                 ← Put all photos here
├── netlify.toml
├── HOW-TO-PUBLISH-NEWS.md
└── README.md
```

## Contact

- Email: genuinehandsc@gmail.com
- Phone / WhatsApp: +256 772 670204
- Location: Kayunga, Uganda
- Company Reg. No. 80034435576861

---

Built with care for Genuine Hands Children Support Organization.
