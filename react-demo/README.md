# NextStop Travel · Contact Us

On Windows, double-click `start.cmd` to open the React demo. It uses the temporary Node.js installation from this setup if present, or Node.js on your PATH.

For manual setup, use Node.js 22.12+ with npm. In this folder run `npm ci`, then `npm run dev`. For a production build run `npm run build`.

The demo validates requests locally. No information is sent. A valid submission clears the form and shows confirmation for five seconds.

For links to other pages, serve the main repository separately on port 5500, for example with VS Code Live Server. To use a different address, set `VITE_SITE_URL` before starting Vite.

`index.html` loads `src/main.jsx`, which mounts `App.jsx`. The four page components live in `src/components`. ContactForm uses Material UI, React state, a destination list and a timer.
