# Podcast RSS – Universal Audio Downloader

Μια ελαφριά, **single-file HTML** εφαρμογή (Ελληνικά / English) που διαβάζει δημόσια RSS 2.0 / Atom feeds, αναζητά podcasts (μέσω ονόματος ή Apple Podcasts link) και σε βοηθά να κατεβάσεις μαζικά τα επεισόδια.

## Αρχεία του Repository

* `index.html` (μετονομασμένο το `podcast_rss_downloader.html`) – Το frontend.
* `worker.js` – Το δικό σου **Cloudflare Worker** (CORS proxy) με ασφαλή όρια.
* `README.md` – Οδηγίες εγκατάστασης & χρήσης.

## Βήμα 1: Ανέβασμα στο GitHub Pages

1. Φτιάξε ένα νέο repository στο GitHub.
2. Ανέβασε το `podcast_rss_downloader.html` και μετονόμασέ το σε **`index.html`**.
3. Ανέβασε επίσης τα `worker.js` και `README.md`.
4. Πήγαινε στα **Settings → Pages** → επίλεξε branch `main` (root) → **Save**.
5. Η σελίδα σου θα είναι live στο `https://<username>.github.io/<repo>/`.

## Βήμα 2: Deploy του `worker.js` στο Cloudflare (Δωρεάν)

1. Μπες στο [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Create Worker**.
2. Δώσε ένα όνομα (π.χ. `podcast-cors-proxy`) και πάτησε **Deploy**.
3. Πάτησε **Edit code**, επικόλλησε όλο το περιεχόμενο του **`worker.js`** και πάτησε **Deploy**.
4. Αντέγραψε το URL του Worker (π.χ. `https://podcast-cors-proxy.<subdomain>.workers.dev`).
5. Στο `index.html`, βάλε αυτό το URL στη μεταβλητή `WORKER_PROXY_URL` και κάνε commit.
6. *(Προαιρετικά για ασφάλεια)*: Στο `worker.js`, άλλαξε το `ALLOWED_ORIGINS` από `["*"]` σε `["https://<username>.github.io"]`.

## Εφεδρικές Επιλογές Εξαγωγής

Αν δεν ρυθμιστεί Cloudflare Worker, η εφαρμογή προσφέρει:
* **PowerShell (`.ps1`)** – Χωρίς εγκατάσταση στα Windows (δεξί κλικ → Εκτέλεση με PowerShell).
* **Python (`.py`)** – Cross-platform script.
* **URLs (`.txt`)** – Για χρήση με Download Managers (**Motrix**, **JDownloader 2**, **aria2c**).

## Αποποίηση Ευθύνης (Disclaimer)

Το εργαλείο διαβάζει μόνο **δημόσια RSS feeds** και προορίζεται αποκλειστικά για **προσωπική χρήση και offline ακρόαση**. Σεβαστείτε τα πνευματικά δικαιώματα των δημιουργών.