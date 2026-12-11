# Ironside Training Co. — Joshua Jones

Ironside Training Co. is a five-page ITD 210 capstone site for a fictional personal training business. Visitors can learn about the business, compare services, browse training media, and send a message through the contact form.

**Live site:** https://joshuajonesdeveloper-cpu.github.io/jones_capstone/

**Source:** https://github.com/joshuajonesdeveloper-cpu/jones_capstone

## Technology and features

- Semantic HTML, a shared CSS stylesheet, and plain JavaScript keep all five pages consistent.
- Responsive layouts support phones, tablets, and desktops. The mobile menu closes after a selection or with Escape.
- Every page has text-size controls, a reading-progress bar, a back-to-top button, and a subtle section entrance animation. The animation respects reduced-motion preferences.
- The services page has an FAQ, the gallery has image and media controls, and the contact page has a validated Formspree form.
- The content includes descriptive alternative text, a skip link, visible focus styles, and accessible labels.

## Project structure

- `index.html`, `about.html`, `services.html`, `gallery.html`, `contact.html`
- `css/style.css`: shared, commented styles
- `js/script.js`: shared navigation, text-size controls, scroll tools, and page interactions
- `img/`: logo, studio illustration, eight licensed fitness photos and video poster
- `media/`: original video, original audio and text descriptions/credits

Open the pages through a local static server or the GitHub Pages site. Services uses the required Tailwind Play CDN and needs an internet connection for its utility-styled FAQ. The rest of the site uses the shared stylesheet.

## Source credits

The gallery photographs come from Pexels under its free-use license. Individual photo links and the license URL are in `media/credits.txt`. The video is an original canvas animation, and the audio is an original synthesized chime sample. Neither contains third-party recordings or music.

## Checks completed

All five pages passed layout and interaction checks at 375px, 768px, and 1280px. The mobile menu opened and closed with Escape; the text-size controls and back-to-top button worked; and reduced-motion settings stopped the entrance animation. All local links and assets resolved. Video and audio metadata and playback were tested. The contact form blocked empty fields, an invalid email, and a short message, and accepted valid fields without sending a test message.

## Contact form

The form posts to the project's Formspree endpoint. A live message delivery check is required after publication.

## Prior feedback

The About assignment was graded 100/100. The instructor praised the grid layouts, SVG logo, accessible image text and consistent branding, and requested no corrections. Those approved elements were retained.

## Short reflection

- **Best decision:** Keeping one shared stylesheet and script made it easier to carry the same navigation and accessibility controls across all five pages.
- **What improved:** The final pass added controls that visitors can use on every page and checked the layouts at phone, tablet, and desktop widths.
- **What I would revisit:** I would replace the services page's Tailwind Play CDN with a production build and run a real contact-form delivery test.
- **Next step:** I want to keep improving my web-development skills by building more sites with the same attention to responsive layout and accessibility.
