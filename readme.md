# TonDepot+ – Universal RSS Audio Downloader

🇬🇧 **English** | [🇬🇷 Ελληνικά](#ελληνικά)

## English

A lightweight, **single-file HTML** web app (English / Greek) designed for [`tondepot.hubsales.ch`](https://tondepot.hubsales.ch/) that reads public RSS 2.0 / Atom feeds, searches podcasts (by name, Apple Podcasts link, Spotify show link, Pocket Casts, or Overcast), and helps you batch-download episodes directly to your computer.

### Features

* **Privacy-first:** No accounts, no tracking cookies, no analytics. Uses only browser `localStorage` for your preferences, theme, and download history.
* **RSS 2.0, Atom & multi-source support:** Paste any feed URL, Apple Podcasts link, Spotify show link (`open.spotify.com/show/...`), Pocket Casts / Overcast link, search by podcast name, or upload/paste a local `.xml` file.
* **Direct Browser Downloads:** Uses the File System Access API (Chrome / Edge) with pause, resume, stop, retry failed, and skip-completed history via your own Cloudflare Worker CORS proxy.
* **Safe Script Exporters:** Export selected episodes as **PowerShell (`.ps1`)**, **Python (`.py`)**, or **URLs (`.txt`)** with escaped strings for tools like Motrix, JDownloader, or `aria2c`.
* **Dark & Light Mode:** Minimal 2-state theme toggle with persistent `localStorage` preference.
* **Toast Notifications:** Non-intrusive floating notifications for instant status and error feedback.
* **SEO & AI Discovery Ready:** Includes structured data (`JSON-LD`) and `llms.txt`.
* **Built-in Safety Limits:** Includes configurable per-IP and global daily rate limits in the worker to protect your Cloudflare free quota.

### Repository Files

* `index.html` – The **TonDepot+** frontend app (single-file HTML).
* `worker.js` – Your **TonDepot+** Cloudflare Worker (CORS proxy) with built-in rate limits.
* `tondepot_favicon.svg` – Official vector favicon.
* `llms.txt` – AI & LLM discovery summary file.
* `README.md` – Setup instructions & documentation for **TonDepot+**.

### Disclaimer

**TonDepot+** only reads **publicly available RSS feeds** and is intended strictly for **personal use and offline listening**. Please respect the copyright and terms of service of content creators.

---

## Ελληνικά

Μια ελαφριά, **single-file HTML** εφαρμογή (Ελληνικά / English) για το [`tondepot.hubsales.ch`](https://tondepot.hubsales.ch/) που διαβάζει δημόσια RSS 2.0 / Atom feeds, αναζητά podcasts (μέσω ονόματος, Apple Podcasts link, Spotify link, Pocket Casts ή Overcast) και σε βοηθά να κατεβάσεις μαζικά τα επεισόδια.

### Χαρακτηριστικά

* **Χωρίς cookies / trackers:** Δεν απαιτεί λογαριασμό, δεν συλλέγει δεδομένα και δεν χρησιμοποιεί analytics. Χρησιμοποιεί μόνο τοπικό `localStorage` για τις ρυθμίσεις, το θέμα και το ιστορικό λήψεων.
* **Υποστήριξη RSS 2.0, Atom & πολλαπλών πηγών:** Επικόλληση URL feed, Apple Podcasts link, Spotify link (`open.spotify.com/show/...`), Pocket Casts / Overcast link, αναζήτηση με όνομα ή ανέβασμα τοπικού αρχείου `.xml`.
* **Απευθείας λήψεις από browser:** Με επιλογή φακέλου (Chrome / Edge), παύση, συνέχεια, διακοπή, επανάληψη αποτυχημένων και παράλειψη ολοκληρωμένων μέσω του δικού σου Cloudflare Worker CORS proxy.
* **Ασφαλείς επιλογές εξαγωγής:** **PowerShell (`.ps1`)**, **Python (`.py`)** και **URLs (`.txt`)** για Download Managers (**Motrix**, **JDownloader 2**, **aria2c**).
* **Dark & Light Mode:** Εναλλαγή σκούρου/φωτεινού θέματος με αποθήκευση προτίμησης στο `localStorage`.
* **Toast Notifications:** Διακριτικές ειδοποιήσεις κατάστασης κάτω δεξιά.
* **SEO & AI Discovery:** Περιλαμβάνει structured data (`JSON-LD`) και αρχείο `llms.txt`.
* **Ενσωματωμένα όρια ασφαλείας:** Περιλαμβάνει ημερήσιο όριο ανά IP και συνολικό όριο εφαρμογής στο Worker για να προστατεύει το δωρεάν quota σου στο Cloudflare.

### Αρχεία Repository

* `index.html` – Η frontend εφαρμογή **TonDepot+** (single-file HTML).
* `worker.js` – Ο Cloudflare Worker (CORS proxy) με ενσωματωμένα rate limits.
* `tondepot_favicon.svg` – Το επίσημο favicon της εφαρμογής.
* `llms.txt` – Αρχείο περιγραφής για AI & LLMs.
* `README.md` – Τεκμηρίωση και οδηγίες για το **TonDepot+**.

### Αποποίηση Ευθύνης (Disclaimer)

Το **TonDepot+** διαβάζει μόνο **δημόσια RSS feeds** και προορίζεται αποκλειστικά για **προσωπική χρήση και offline ακρόαση**. Σεβαστείτε τα πνευματικά δικαιώματα των δημιουργών.