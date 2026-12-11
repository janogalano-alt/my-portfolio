# JANO TECH Developer Portfolio

A responsive developer portfolio for Jano Gelano, a Computer Science student focused on programming, software development, and modern web technologies.

## Features

- Dark navy and cyan developer-focused design.
- Responsive navigation, animated role text, accessible About tabs, and scroll reveals.
- Technical skills grouped by frontend, programming languages, databases/backend, and development tools.
- Project cards rendered and filtered from a separate static JavaScript data file.
- Responsive development service cards and contact form validation.
- Contact form is prepared for future integration but does not send or store messages yet.
- Reduced-motion support and keyboard-friendly interactions.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

The site uses no JavaScript framework. Poppins is loaded from Google Fonts when a network connection is available, with local system-font fallbacks.

## Project architecture

```text
index.html
css/
  styles.css
js/
  projects-data.js
  main.js
assets/
.gitignore
README.md
```

## Run locally

Open `index.html` in a browser, or serve the project root using any static HTTP server. No build step or package installation is required.

## Update personal information

- Update page copy, contact details, and metadata in `index.html`.
- Change colors, layout, responsive breakpoints, and motion in `css/styles.css`.
- The hero profile photograph is loaded from `assets/images/jano-background.webp`; replace that file to update the photo.
- Enable the CV buttons only after the real CV is added at `assets/cv/Jano-Gelano-CV.pdf`.
- The GitHub profile links to [github.com/janogalano-alt](https://github.com/janogalano-alt).
- Add only confirmed proficiency levels; the current layout does not imply skill ratings.

## Add projects

Add or edit entries in `js/projects-data.js` using this shape:

```js
{
  id: 1,
  title: "Project title",
  category: "Web Development",
  description: "A short, accurate description.",
  image: "assets/images/project-image.png",
  technologies: ["HTML", "CSS", "JavaScript"],
  liveUrl: "",
  githubUrl: "",
  status: "Status not provided"
}
```

Supported categories are `Web Development`, `Software Development`, `Database Projects`, and `Java Applications`. Use an empty string for an unavailable image or URL. Missing images render an accessible placeholder, and demo/source links appear only when valid HTTP(S) destinations are supplied. Keep status and technologies accurate; do not mark unfinished work as complete.

## Deploy to Vercel

1. Push the project to a GitHub repository.
2. Import that repository into Vercel.
3. Use the project root as the root directory; no build command or output directory is required.
4. Deploy and verify the site on desktop and mobile.

## Future Supabase integration

The project data is separated from rendering so a future Supabase query can replace the static array without rewriting project cards. A future contact form should submit to a trusted server-side endpoint or Supabase Edge Function with server-side validation and spam protection. Never put Supabase service-role keys or email credentials in frontend files. Until that integration is implemented, the form only validates fields and explicitly reports that messages are not sent.
