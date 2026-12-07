# EYRIE Website

Static website (HTML + CSS + JS). No build step, no Node needed.

## Structure

```
eyrie-website/
├── index.html          # page shell (header, footer, script/css links)
├── css/style.css       # all styling (colors are variables at the top)
├── js/config.js        # ✏️ EDIT THIS: name, links, stats, features, commands, plans, FAQ
├── js/app.js           # router + page rendering (usually no need to touch)
├── js/security.js      # clickjacking fallback
├── js/motion.js        # macOS-style animations (delete its <script> line in index.html to turn off)
├── _headers            # security headers (Netlify / Cloudflare Pages)
├── vercel.json         # same headers for Vercel
├── .well-known/security.txt   # put your real email here
├── assets/
│   ├── logo.png        # logo used in navbar/footer (512x512)
│   ├── favicon.png     # browser tab icon (64x64)
│   └── logo-original.png
└── README.md
```

## Run in VS Code

1. Open the `eyrie-website` folder in VS Code (File → Open Folder).
2. Install the **Live Server** extension (Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**.
   (Or just double-click `index.html`; it also works directly in the browser.)

## What to edit (all in `js/config.js`)

| Want to change              | Edit                                   |
|-----------------------------|----------------------------------------|
| Invite link                 | `CONFIG.invite` (put your bot's Application ID in `YOUR_BOT_ID`) |
| Support server link         | `CONFIG.support`                       |
| Name, hero text, stats      | `CONFIG.name`, `heroTitle`, `heroText`, `stats` |
| Features and commands       | `FEATURES` (copy one block to add a module) |
| Prices / plans              | `PLANS` (Free, Server Premium $4/month, Lifetime Premium $9 one-time) |
| FAQ                         | `FAQ`                                  |
| Colors                      | top of `css/style.css` (`:root` variables) |
| Logo                        | replace `assets/logo.png` and `assets/favicon.png` |

Pages (Home, Features, Commands, Premium, Support) use `#hash` links, so it works on any static host without server setup.

## Host it (free)

- **GitHub Pages:** push the folder to a repo → Settings → Pages → deploy from `main` / root.
- **Netlify:** drag and drop the `eyrie-website` folder at app.netlify.com/drop.
- **Vercel / Cloudflare Pages:** import the repo, framework preset = "Other", no build command, output directory = `/`.

## Premium buttons

The Premium plan buttons currently open your support server. When you have a payment link (Ko-fi, Patreon, Stripe, etc.),
open `js/config.js` and in `PLANS` change `link:"support"` to your URL, for example `link:"https://ko-fi.com/yourpage"`.

## Security

What is already built in:

- **Content-Security-Policy**: only your own scripts can run; no other site can inject code, load scripts or receive data from the page.
- **Security headers** (`_headers`, `vercel.json`): HTTPS only (HSTS), no framing / clickjacking, no MIME sniffing, strict referrer, camera/mic/location blocked.
- **Safe links**: every outside link is `noopener noreferrer`, and only `https://` links are accepted from `config.js`.
- **No XSS**: all text from `config.js` is escaped before it is shown. There are no forms, no login, no database, no cookies.

What you must do yourself (this is where real attacks happen):

1. Turn on **2FA** for GitHub / Netlify / Vercel / Cloudflare and your domain registrar.
2. **Never** put your bot token, `.env` or any secret inside this website folder. Keep the bot folder separate.
3. For payments use a hosted checkout (Stripe, Ko-fi, Patreon, etc.). Never build your own card form.
4. Only add scripts from your own files. Do not paste random third-party snippets.
5. After deploying, test your site at https://securityheaders.com
6. GitHub Pages cannot send custom headers, so the `<meta>` CSP in `index.html` is the protection there. Netlify / Cloudflare Pages / Vercel are better.

If you ever see the page hang with no live-reload while using VS Code Live Server, just refresh with F5. The strict CSP blocks the dev reload script.
