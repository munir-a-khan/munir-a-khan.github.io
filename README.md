# Munir Khan portfolio

Static portfolio on GitHub Pages. HTML, CSS and JavaScript serve an interactive project map, two short films, a keyboard-accessible screenshot gallery and a clipboard helper. The site needs no build step, backend, analytics or external fonts.

Publish from `main` at `/`. Images and project context are documented in [PROVENANCE.md](PROVENANCE.md). Edit `index.html` and `style.css` to update the site. Keep private source, resumes, reports, logs, and credentials out of this repository.

To preview locally run `python -m http.server 8000 --bind 127.0.0.1` in the site root. Serve the site over HTTP so the browser can load the terrain module and video captions.

- Select a technology on the map with a pointer, touch or the arrow keys. Check that its project links are reachable with Tab. Pause the map and test reduced motion.
- Use Watch intro and Watch a trade. Test the native media controls, English captions for the introduction, transcripts and Escape to close. The two films load only on demand.
- In Work, check the gallery with Tab, Enter, Left and Right. Without JavaScript the film and screenshot links open their files directly, the terrain uses a static image and the contact address remains selectable.
