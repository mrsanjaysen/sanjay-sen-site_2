# Sanjay Sen - portfolio site

Plain HTML, CSS and JavaScript. No build step.

## Pages
- `index.html`: home
- `my-work.html`: password-protected downloads (portfolio and resume)
- `my-story.html`: profile, experience, awards, facts, resume download, art
- `my-perspectives.html`: Perspectives, pulled live from medium.com/@sanjaysen
- `resume.html`: the resume as a web page. The same resume is also on `my-work.html`; edit both.
- `contact.html`: email, phone, LinkedIn, Instagram

The nav and footer are added by `assets/js/main.js`, so edit them there once.

## Common edits
- **Change the Work password:** run `printf 'newpassword' | shasum -a 256` and paste the result into `WORK_HASH` in `assets/js/main.js`. Also update the password printed on the resume.
- **Swap the resume or portfolio:** replace the files in `files/` and keep the same names.
- **Contact details:** the `SITE` object at the top of `assets/js/main.js`, and `contact.html`.
- **Photo:** `assets/img/sanjay_hero.jpg`, used on the home hero, the footer and the Profile page. Replace it with a file of the same name to change it everywhere.

## About the password
This is a static site, so the password is checked in the browser. It keeps casual visitors out, but anyone who knows the file address (`files/Sanjay-Sen-Portfolio.pdf`) can download it directly. For real protection, use your host's password feature (Netlify, Vercel and Cloudflare Pages all offer one) on the `files/` folder.

## Perspectives feed
Medium's feed can't be read directly from a browser, so it goes through the free rss2json.com service and is cached in the visitor's browser for an hour. If the service is down, the page shows a link to Medium instead.

## Publishing
Upload the whole folder to any static host: Netlify Drop (drag the folder in), Vercel, Cloudflare Pages or GitHub Pages. Then point sanjaysen.me at it in your domain settings.

Note: the portfolio PDF is about 100 MB. GitHub refuses files over 100 MB, and some hosts cap file size, so consider exporting a compressed copy (around 20 MB) for the site.

## Preview locally
From the folder above this one: `perl serve.pl 8080`, then open http://localhost:8080

## Instagram strip (Profile, "When I'm not designing")
Instagram doesn't let a website read posts directly. To show your latest 4 posts:
1. Create a free account at behold.so and connect the @sencanvasstudio Instagram account.
2. Create a feed and copy its JSON feed URL.
3. Paste it into `instagramFeed: ""` at the top of `assets/js/main.js`.
Posts refresh at most once an hour per visitor. Until a URL is set (or if the feed fails), the mosaic uses art1.jpg–art12.jpg from `assets/img` (any missing image shows as a plain @sencanvasstudio tile).
