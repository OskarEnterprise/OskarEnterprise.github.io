# Enterprise HUB · The Enterprise (Howest)

One place for all the apps we build for The Enterprise. It is a static site on GitHub Pages: no build step and no server.

## Put it online

1. Create a **public** repository named exactly **`OskarEnterprise.github.io`** under the GitHub account OskarEnterprise.
2. Upload all files from this folder (**Add file → Upload files**), including the `fonts` folder.
3. Go to **Settings → Pages**. Set *Source: Deploy from a branch*, branch `main`, folder `/ (root)`.
4. After 1 to 2 minutes the HUB is at **https://oskarenterprise.github.io/**.

The Blikopener planner (`/Blikopener-planner/`) is on the same site. It uses the same login: anyone signed in to the HUB can open the app straight away, and the other way round.

## Add an app

Open `apps.json` on GitHub (pencil icon) and add a block:

```json
{
  "naam": "Naam van de app",
  "beschrijving": "Wat doet de app, in één of twee zinnen.",
  "url": "/naam-van-de-repository/",
  "kleur": "#F395C7",
  "icoon": "NA",
  "status": "In ontwikkeling",
  "tags": ["Team", "Onderwerp"]
}
```

- `status`: `Live`, `In ontwikkeling` or `Gepland`. *Gepland* shows the card without a link.
- `icoon`: two letters, or the path to an image (`icons/app.svg`).
- `kleur`: brand colours `#77C4CD` (turquoise), `#F395C7` (pink), `#FFF200` (yellow), `#19545E` (petrol).

A new app on this site (`https://oskarenterprise.github.io/<repo>/`) can use the same login. Copy `hub-auth.js` into the app and call `await requireLogin(document.getElementById('app'), { hubUrl: '/' })` before the app starts.

## Login

- `hub-config.json` stores only a **salted hash** of the password (PBKDF2-SHA256, 600,000 rounds). The password itself is not in the repository.
- **Change the password:** open `/wachtwoord.html`, enter the new password and replace the contents of `hub-config.json` with the result. Everyone then has to sign in again.
- *Aangemeld blijven* keeps you signed in for 30 days; otherwise for 12 hours.

> **What this login does and does not do.** GitHub Pages serves every file publicly. The login keeps casual visitors and search engines out (`noindex`), but someone who knows the address of a file can still read it. Do not put confidential data or personal data in this repository or in an app that has no real sign-in. For real protection, use Microsoft sign-in with your Howest account (through Howest IT), or host the HUB behind your organisation's own sign-in.
