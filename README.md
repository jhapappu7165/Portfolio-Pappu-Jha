# Pappu Jha – Academic Portfolio

Personal academic website of Pappu Jha, a Computer Science undergraduate at The University of Southern Mississippi.

Live site: [jhapappu.com.np](https://jhapappu.com.np)

## Pages

| Page | What it shows |
|---|---|
| `index.html` | Home: short bio, research interests, graduate study plans |
| `research.html` | Research interests and projects |
| `publications.html` | Papers, preprints, and presentations |
| `experience.html` | Research, work, teaching, and leadership |
| `education.html` | Degree, coursework, and honors |
| `talks.html` | TEDx talk, podcasts, and media |
| `cv.html` | CV that can be read online or downloaded |
| `contact.html` | Email and profile links |

## Folder layout

```
├── *.html                  The pages above
├── Curriculum_Vitae__Pappu_Jha_.pdf   The CV
├── assets/
│   ├── css/style.css       Site styling
│   ├── js/script.js        Mobile menu
│   └── images/             Photos
├── CNAME                   Custom domain
├── robots.txt, sitemap.xml Search engine files
└── google…html             Google Search Console verification
```

## View it on your computer

No install needed. Open a terminal in this folder and run:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Update the CV

Replace `Curriculum_Vitae__Pappu_Jha_.pdf` with the new file, keeping the same name. In `cv.html`, change the number after `?v=` everywhere it appears (for example, to today's date) so browsers load the new copy instead of an old one.

## Hosting

The site is hosted for free on GitHub Pages. Changes merged into `main` go live within a few minutes.
