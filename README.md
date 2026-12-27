# KoViZzz >The Hacker<

**Premium Black & Neon Yellow Cybersecurity Portfolio**

A futuristic, fully responsive personal portfolio website for **Kovida Kaushalya (KoViZzz)** — SLHH Member & Beginner Cybersecurity Enthusiast from Sri Lanka.

![Theme](https://img.shields.io/badge/Theme-Black%20%26%20Neon%20Yellow-F5FF00?style=flat-square&labelColor=050505)
![Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-F5FF00?style=flat-square&labelColor=050505)
![Hosting](https://img.shields.io/badge/Hosting-GitHub%20Pages-ready-00ff88?style=flat-square&labelColor=050505)

---

## 📁 Project Structure

```
KoViZzz-Portfolio/
│
├── index.html          # Main homepage
├── style.css           # All styles (black & neon yellow theme)
├── script.js           # Interactions, animations, data
│
├── assets/
│   ├── kovizzz-profile.jpg   # Your profile photo
│   ├── downzz-profile.jpg    # DoWnZz profile photo
│   └── favicon.png           # Browser tab icon
│
└── README.md           # This file
```

---

## 🚀 Run Locally

1. **Download / Clone** this repository.
2. Open `index.html` in any modern browser  
   **OR** use a local server (recommended):

```bash
# Python 3
python -m http.server 8000

# Node (if you have npx)
npx serve .
```

3. Visit `http://localhost:8000`

No build step. No dependencies. Pure static files.

---

## 🖼️ Replace Profile Photos

### Method 1 — Browser Upload (quick preview)
- Hover over any profile image on the site.
- Click the upload overlay.
- Select an image from your device.
- Preview appears instantly (stored in session only — refresh clears it).

### Method 2 — Permanent (recommended for GitHub Pages)
1. Prepare square images (recommended **400×400** or larger, JPG/PNG).
2. Replace the files inside the `assets/` folder:
   - `assets/kovizzz-profile.jpg` → **Your** photo
   - `assets/downzz-profile.jpg` → **DoWnZz** photo
3. Keep the **exact same filenames**.
4. Commit and push to GitHub. The live site will update.

> Tip: Use `object-fit: cover` friendly images (faces centered). Circular crop is applied automatically by CSS.

---

## ✏️ Edit Personal Information

### Skills (percentages & descriptions)
Open `script.js` and edit the `skillsData` array at the top:

```js
const skillsData = [
    {
        name: "Python",
        icon: "🐍",
        percent: 45,          // ← change this (0–100)
        description: "..."
    },
    // ...
];
```

### Projects
Edit the `projectsData` array in `script.js`:

```js
const projectsData = [
    {
        title: "Python Projects",
        description: "...",
        tags: ["Python", "Scripting"],
        github: "https://github.com/yourusername/repo"  // ← real link later
    },
    // ...
];
```

### Contact Details
In `index.html` search for:
- `0768350025` (phone)
- `kovidakaushalya@gmail.com` (email)
- `https://wa.me/94768350025` (WhatsApp link)

Update both the visible text and the `href` attributes.

### Name / Username / Bio
Search inside `index.html` for the relevant sections (Hero, About, Profile). All text is plain HTML — easy to edit.

### Hacker Level Progress
In `index.html` find the progress bar:

```html
<span class="progress-percent" id="levelProgress">35%</span>
...
<div class="progress-fill" id="levelBar" style="width: 35%"></div>
```

Change both values together.

---

## 🌐 Publish on GitHub Pages

1. Create a new GitHub repository (e.g. `KoViZzz-Portfolio` or `username.github.io`).
2. Upload all files **keeping the structure** (index.html must be at the root of the repo).
3. Go to **Settings → Pages**.
4. Under **Source**, select the branch (`main` or `master`) and folder `/ (root)`.
5. Click **Save**.
6. Your site will be live at:
   - `https://<username>.github.io/<repo-name>/`  
   - or `https://<username>.github.io/` if the repo is named `<username>.github.io`.

**Important:**  
- Use **relative paths** only (already done).  
- After replacing photos, commit the new `assets/*.jpg` files so visitors can see them.  
- No API keys, no backend, no build required.

---

## ✨ Features

- Full-screen Hero with typing animation & live terminal
- Matrix digital rain background
- Glassmorphism cards + neon glow effects
- Custom cursor (desktop)
- Smooth scroll + scroll-reveal animations
- Animated skill progress bars
- Interactive beginner roadmap
- Image upload / replacement system
- Working WhatsApp & Email links + copy buttons
- Mobile-responsive navigation
- Loading screen
- Back-to-top button
- `prefers-reduced-motion` support
- 100% static — GitHub Pages ready

---

## 🎨 Color Palette

| Role              | Hex       |
|-------------------|-----------|
| Main Background   | `#050505` |
| Secondary BG      | `#101010` |
| Primary Neon      | `#F5FF00` |
| Secondary Neon    | `#DFFF00` |
| White             | `#FFFFFF` |
| Gray              | `#888888` |

---

## 📌 Notes

- All skill percentages and project links are **placeholders** — edit them to match your real progress.
- No professional certifications or advanced hacking claims are made. Current level is clearly shown as **Beginner**.
- Designed for performance: matrix rain is lightweight; animations respect reduced-motion preferences.

---

**Designed & Develop By DoWnZz**  
© 2027 DoWnZz. All Rights Reserved.
