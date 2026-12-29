# PodDeck – Universal RSS Audio Downloader

🇬🇧 **English** | [🇬🇷 Ελληνικά](#ελληνικά)

---

## English

A lightweight, **single-file HTML** web app (English / Greek) that reads public RSS 2.0 / Atom feeds, searches podcasts (by name, Apple Podcasts link, or **Spotify show link**), and helps you batch-download episodes directly to your computer.

### Features
* **Privacy-first:** No cookies, no trackers, no analytics. Uses only browser `localStorage` for your preferences and download history.
* **RSS 2.0, Atom & Spotify support:** Paste any feed URL, Apple Podcasts link, **Spotify show link** (`open.spotify.com/show/...`), or simply search by podcast name.
* **Direct Browser Downloads:** Uses your own Cloudflare Worker CORS proxy to bypass browser restrictions.
* **Fallback Exporters:** Export selected episodes as **PowerShell (`.ps1`)**, **Python (`.py`)**, or **URLs (`.txt`)** for tools like Motrix, JDownloader, or `aria2c`.
* **Built-in Safety Limits:** Includes configurable per-IP and global daily rate limits in the worker to protect your Cloudflare free quota.

### How Spotify Links Work
Spotify does not expose RSS URLs directly. When you paste a public **Spotify show link**, PodDeck fetches the show title via Spotify's public `oembed` endpoint and searches the **iTunes Search API** to automatically locate the matching public RSS feed. *(Spotify-exclusive shows without a public RSS feed are not supported.)*

### Repository Files
* `index.html` (renamed from `podcast_rss_downloader.html`) – The frontend app.
* `worker.js` – Your **Cloudflare Worker** (CORS proxy) with built-in rate limits.
* `README.md` – Setup instructions & documentation.

### Step 1: Deploy to GitHub Pages
1. Create a new **public** repository on GitHub.
2. Upload `podcast_rss_downloader.html` (renamed to **`index.html`**), `worker.js`, and `README.md`.
3. Go to **Settings → Pages** → choose branch `main` (root `/`) → **Save**.
4. Your app will be live at `https://<username>.github.io/<repo>/`.

### Step 2: Deploy `worker.js` on Cloudflare (Free)
1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Create Worker**.
2. Name it (e.g. `podcast-cors-proxy`) and click **Deploy**.
3. Click **Edit code**, paste the entire contents of **`worker.js`**, and click **Deploy**.
4. Copy your Worker URL (e.g. `https://podcast-cors-proxy.<subdomain>.workers.dev`).
5. In `index.html`, paste that URL into `WORKER_PROXY_URL` and commit the change.
6. In `worker.js`, `ALLOWED_ORIGINS` is locked to `https://hub-coaching.github.io` for security (update it if you host your own fork).

### Disclaimer
This tool only reads **publicly available RSS feeds** and is intended strictly for **personal use and offline listening**. Please respect the copyright and terms of service of content creators.

---

## Ελληνικά

Μια ελαφριά, **single-file HTML** εφαρμογή (Ελληνικά / English) που διαβάζει δημόσια RSS 2.0 / Atom feeds, αναζητά podcasts (μέσω ονόματος, Apple Podcasts link ή **Spotify show link**) και σε βοηθά να κατεβάσεις μαζικά τα επεισόδια.

### Χαρακτηριστικά
* **Χωρίς cookies / trackers:** Δεν συλλέγει δεδομένα και δεν χρησιμοποιεί analytics. Χρησιμοποιεί μόνο τοπικό `localStorage` για τις ρυθμίσεις και το ιστορικό λήψεων.
* **Υποστήριξη RSS 2.0, Atom & Spotify:** Επικόλληση URL feed, Apple Podcasts link, **Spotify link** (`open.spotify.com/show/...`) ή αναζήτηση με το όνομα του podcast.
* **Απευθείας λήψεις από browser:** Μέσω του δικού σου Cloudflare Worker CORS proxy.
* **Εφεδρικές επιλογές εξαγωγής:** **PowerShell (`.ps1`)**, **Python (`.py`)** και **URLs (`.txt`)** για Download Managers (**Motrix**, **JDownloader 2**, **aria2c**).
* **Ενσωματωμένα όρια ασφαλείας:** Περιλαμβάνει ημερήσιο όριο ανά IP και συνολικό όριο εφαρμογής στο Worker για να προστατεύει το δωρεάν quota σου στο Cloudflare.

### Πώς δουλεύουν τα Spotify Links
Το Spotify δεν παρέχει απευθείας το RSS feed URL. Όταν επικολλάς ένα δημόσιο **Spotify show link**, το PodDeck διαβάζει τον τίτλο της εκπομπής μέσω του δημόσιου `oembed` endpoint του Spotify και αναζητά αυτόματα το αντίστοιχο δημόσιο RSS feed μέσω του **iTunes Search API**. *(Αποκλειστικά podcasts του Spotify χωρίς δημόσιο RSS δεν υποστηρίζονται.)*

### Αρχεία του Repository
* `index.html` (μετονομασμένο το `podcast_rss_downloader.html`) – Το frontend.
* `worker.js` – Το δικό σου **Cloudflare Worker** (CORS proxy) με ασφαλή όρια.
* `README.md` – Οδηγίες εγκατάστασης & χρήσης.

### Βήμα 1: Ανέβασμα στο GitHub Pages
1. Φτιάξε ένα νέο **public** repository στο GitHub.
2. Ανέβασε το `podcast_rss_downloader.html` (μετονομασμένο σε **`index.html`**), το `worker.js` και το `README.md`.
3. Πήγαινε στα **Settings → Pages** → επίλεξε branch `main` (root `/`) → **Save**.
4. Η σελίδα σου θα είναι live στο `https://<username>.github.io/<repo>/`.

### Βήμα 2: Deploy του `worker.js` στο Cloudflare (Δωρεάν)
1. Μπες στο [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Create Worker**.
2. Δώσε ένα όνομα (π.χ. `podcast-cors-proxy`) και πάτησε **Deploy**.
3. Πάτησε **Edit code**, επικόλλησε όλο το περιεχόμενο του **`worker.js`** και πάτησε **Deploy**.
4. Αντέγραψε το URL του Worker (π.χ. `https://podcast-cors-proxy.<subdomain>.workers.dev`).
5. Στο `index.html`, βάλε αυτό το URL στη μεταβλητή `WORKER_PROXY_URL` και κάνε commit.
6. Στο `worker.js`, το `ALLOWED_ORIGINS` είναι κλειδωμένο στο `https://hub-coaching.github.io` για ασφάλεια (άλλαξέ το αν φιλοξενείς δικό σου fork).

### Αποποίηση Ευθύνης (Disclaimer)
Το εργαλείο διαβάζει μόνο **δημόσια RSS feeds** και προορίζεται αποκλειστικά για **προσωπική χρήση και offline ακρόαση**. Σεβαστείτε τα πνευματικά δικαιώματα των δημιουργών.