# TonDepot+ – Universal RSS Audio Downloader

🇬🇧 **English** | [🇬🇷 Ελληνικά](#ελληνικά)

## English

A lightweight, **single-file HTML** web app (English / Greek) designed for `tondepot.hubsales.ch` that reads public RSS 2.0 / Atom feeds, searches podcasts (by name, Apple Podcasts link, Spotify show link, Pocket Casts, or Overcast), and helps you batch-download episodes directly to your computer.

### Features

* **Privacy-first:** No cookies, no trackers, no analytics. Uses only browser `localStorage` for your preferences and download history.

* **RSS 2.0, Atom & multi-source support:** Paste any feed URL, Apple Podcasts link, Spotify show link (`open.spotify.com/show/...`), Pocket Casts / Overcast link, or simply search by podcast name.

* **Direct Browser Downloads:** Uses your own Cloudflare Worker CORS proxy to bypass browser restrictions.

* **Fallback Exporters:** Export selected episodes as **PowerShell (`.ps1`)**, **Python (`.py`)**, or **URLs (`.txt`)** for tools like Motrix, JDownloader, or `aria2c`.

* **Built-in Safety Limits:** Includes configurable per-IP and global daily rate limits in the worker to protect your Cloudflare free quota.

### Repository Files

* `index.html` (renamed from `podcast_rss_downloader.html`) – The **TonDepot+** frontend app.

* `worker.js` – Your **TonDepot+** Cloudflare Worker (CORS proxy) with built-in rate limits.

* `README.md` – Setup instructions & documentation for **TonDepot+**.

### Disclaimer

**TonDepot+** only reads **publicly available RSS feeds** and is intended strictly for **personal use and offline listening**. Please respect the copyright and terms of service of content creators.

## Ελληνικά

Μια ελαφριά, **single-file HTML** εφαρμογή (Ελληνικά / English) για το `tondepot.hubsales.ch` που διαβάζει δημόσια RSS 2.0 / Atom feeds, αναζητά podcasts (μέσω ονόματος, Apple Podcasts link, Spotify link, Pocket Casts ή Overcast) και σε βοηθά να κατεβάσεις μαζικά τα επεισόδια.

### Χαρακτηριστικά

* **Χωρίς cookies / trackers:** Δεν συλλέγει δεδομένα και δεν χρησιμοποιεί analytics. Χρησιμοποιεί μόνο τοπικό `localStorage` για τις ρυθμίσεις και το ιστορικό λήψεων.

* **Υποστήριξη RSS 2.0, Atom & πολλαπλών πηγών:** Επικόλληση URL feed, Apple Podcasts link, Spotify link (`open.spotify.com/show/...`), Pocket Casts / Overcast link ή αναζήτηση με όνομα.

* **Απευθείας λήψεις από browser:** Μέσω του δικού σου Cloudflare Worker CORS proxy.

* **Εφεδρικές επιλογές εξαγωγής:** **PowerShell (`.ps1`)**, **Python (`.py`)** και **URLs (`.txt`)** για Download Managers (**Motrix**, **JDownloader 2**, **aria2c**).

* **Ενσωματωμένα όρια ασφαλείας:** Περιλαμβάνει ημερήσιο όριο ανά IP και συνολικό όριο εφαρμογής στο Worker για να προστατεύει το δωρεάν quota σου στο Cloudflare.

### Αποποίηση Ευθύνης (Disclaimer)

Το **TonDepot+** διαβάζει μόνο **δημόσια RSS feeds** και προορίζεται αποκλειστικά για **προσωπική χρήση και offline ακρόαση**. Σεβαστείτε τα πνευματικά δικαιώματα των δημιουργών.