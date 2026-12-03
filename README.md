# Shreenidhi E — Personal Developer Portfolio

A modern, responsive personal developer portfolio for **Shreenidhi E**, a Computer Science and Engineering student building practical software across web development, Python, data analysis, machine learning, and NLP.

## Folder Structure

```text
/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── abstract-workflow.svg
│   └── icons/
│       └── favicon.svg
└── README.md
```

## Sections & Features

- **Home**: Concise developer introduction, clear positioning, primary CTAs, and GitHub/LinkedIn links.
- **About**: Text-focused overview paired with an abstract workflow graphic.
- **Skills**: Organized technical categories (`Programming`, `Web Development`, `Data & Machine Learning`, `Databases`, `Tools`, `Core`) and subtle professional strengths.
- **Projects**: Featured build + 2-column project showcase with custom abstract SVG visuals, tech tags, and direct GitHub repository links.
- **Experience**: Clean internship timeline for Kaizen Informatic.
- **Contact**: Pre-form CTA banner, direct channels (email with copy button, phone, location, GitHub, LinkedIn), and a client-side validated form with a pre-filled `mailto:` draft fallback.
- **Responsive & Accessible**: Semantic HTML5, sticky compact-on-scroll navbar, mobile hamburger menu, dark/light theme toggle, `IntersectionObserver` scroll reveals, and `prefers-reduced-motion` support across `360px` to `1440px+` viewports.

## Technologies Used

- HTML5
- CSS3 (CSS Custom Properties, Grid, Flexbox)
- Vanilla JavaScript (ES6+, `IntersectionObserver`, Clipboard API)
- Inline & Standalone SVG Visuals

## Running Locally

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser (or open `index.html` directly).

## Optional Contact Form Backend Configuration

The contact form performs client-side validation and generates a `mailto:` draft so visitors can send messages through their email client without a server. To send form submissions directly without opening an email app, connect `#contact-form` in `js/script.js` to an email API or form backend (such as Formspree or EmailJS).
