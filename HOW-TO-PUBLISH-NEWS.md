# How to Write, Publish, Edit and Delete News

## Two ways to manage news

### Option 1 – Easiest while starting
Send the new story + photos to the person helping with the website.  
They will update the site for you within a short time.

### Option 2 – Self-service admin dashboard (recommended)
Log in at `/admin/` and publish yourself. One-time setup takes about 20–30 minutes.

---

## Setting up the admin dashboard (one-time)

### 1. Put the website on GitHub
1. Go to https://github.com and create an account (or log in).
2. Click **New repository**.
3. Name it e.g. `genuine-hands-website` (public or private is fine).
4. Upload **all** the files and folders from this website package into the repository.
   - You can drag the whole folder, or use the GitHub “Upload files” button.
   - Make sure folders such as `admin/`, `css/`, `data/`, `images/`, `js/` are included.

### 2. Deploy on Netlify (free hosting)
1. Go to https://www.netlify.com → Sign up / Log in with GitHub.
2. Click **Add new site** → **Import an existing project**.
3. Choose the `genuine-hands-website` repository.
4. Leave build settings empty (this is a static site). Click **Deploy site**.
5. You will get a free address, for example:  
   `https://genuine-hands-xxxxx.netlify.app`  
   You can later change it to a custom domain if you wish.

### 3. Turn on Login (Identity + Git Gateway)
1. In Netlify open your site → **Site configuration** → **Identity**.
2. Click **Enable Identity**.
3. Under Registration preferences choose **Invite only**.
4. Go to **Services** (or Identity → Services) and enable **Git Gateway**.
5. Still under Identity → **Invite users** → invite your own email address.
6. Open the invitation email you receive and set a secure password.

### 4. Log in and publish
Open:  
**https://YOUR-SITE-NAME.netlify.app/admin/**

Log in with the email and password you just set.

---

## How to publish a new news post

1. Open `/admin/` and log in.
2. Click **News Posts** (or “All News Posts”).
3. You will see the current list of posts.
4. Click **Add news posts** (or the “+” / Add item button).
5. Fill in the fields:
   - **Unique ID** – short key with no spaces, e.g. `christmas-2026`
   - **Title** – the headline visitors will see
   - **Date** – choose the date
   - **Tag** – Celebration, Education, Update, etc.
   - **Featured Image** – click and upload a photo (it is saved into the `images` folder automatically)
   - **Article Body** – write the full story. Leave a blank line between paragraphs.
6. Click **Publish** / **Save** / **Save and Publish**.
7. Netlify will rebuild the live website in 1–2 minutes. Refresh the News page to see the new post.

### How to edit a post
Open the same list in the admin, click the post, change any field (title, body, image…), then save.

### How to delete a post
In the News Posts list, remove the item you no longer want, then save / publish.

---

## Uploading photos for the Gallery

1. Put new photo files into the `images` folder (via GitHub or the media library inside the admin).
2. To show them on the Gallery page, edit `gallery.html` and add a new block like the existing ones, or ask the person helping with the website to add them.

---

## Need help with the setup?

The first time connecting GitHub + Netlify + Login can feel a bit technical.  
Just reply and we can walk through it step by step together.

You can also continue sending news and photos and they can be published for you until the login system is fully working on your side.


---

## Managing the Gallery from admin

1. Open `/admin/` → **Gallery**
2. You will see sections (e.g. Christmas Celebration, Everyday Care).
3. Add a new section or open an existing one.
4. Inside a section, add photos: upload image, write caption and optional alt text.
5. Save / Publish. The Gallery page updates automatically.

## Managing donation links from admin

1. Open `/admin/` → **Donations & Support Links**
2. Edit bank account details anytime.
3. To add a new way to give (PayPal, GoFundMe, Mobile Money, etc.):
   - Click **Add** under Donation & notify links
   - Set **Kind** to **Donation platform**
   - Enter the button label and full URL
   - Enable it
4. Links with Kind = **Notify** appear under the bank card (WhatsApp / Email).
5. Links with Kind = **Donation platform** appear as extra “Other ways to give” buttons.
6. Save / Publish.
