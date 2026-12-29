# ichub-site · www.ichub.it

Sito personale di ichub – Innovation Consulting HUB, senza finalità commerciali.
Pubblicato gratis con GitHub Pages: ogni modifica salvata qui va online da sola in 1-2 minuti.

---

## 🇮🇹 Come pubblicare

### Un nuovo articolo (3 minuti)

1. Apri la cartella **`_posts`** e scegli **Add file → Create new file**.
2. Dai al file un nome nel formato **`AAAA-MM-GG-titolo-breve.md`**, ad esempio `2026-12-10-agenti-ai-in-azienda.md`. La data nel nome è la data di pubblicazione.
3. Copia dentro il contenuto di **`_templates/nuovo-articolo.md`**, cambia titolo, descrizione e temi (`tags`) e scrivi il testo sotto le righe `---`.
4. Premi **Commit changes**. Dopo 1-2 minuti l'articolo è su www.ichub.it/blog e compare in home.

Per correggere un articolo apri il file, clicca la matita ✏️, modifica e premi **Commit changes**.
Per toglierlo dal sito senza cancellarlo aggiungi la riga `published: false` tra le righe `---`.

**Immagini:** apri **`assets/blog`**, scegli **Add file → Upload files** e trascina l'immagine (meglio .jpg sotto 500 KB, nome senza spazi). Poi usala nell'articolo come copertina (`image: /assets/blog/nome.jpg`) o nel testo (`![descrizione](/assets/blog/nome.jpg)`).

**Formattazione:** `## Titoletto`, `**grassetto**`, `*corsivo*`, `[testo](https://link)`, righe che iniziano con `- ` per gli elenchi, `> ` per le citazioni.

### Una serie di articoli

Le righe `serie`, `parte` e `parti` tra le righe `---` creano il riquadro della serie. I link fra le parti si attivano da soli quando l'altra parte è online; nel testo si scrivono con l'include `serie-link.html`.

Questo repository è pubblico: carica un articolo in **`_posts`** solo il giorno in cui deve uscire, con la data di quel giorno nel nome. Un articolo con data futura resta nascosto sul sito, ma chiunque può leggerlo qui.

### La vetrina Instagram

1. In **`_config.yml`** scrivi il nome utente in `instagram_username: "nome_utente"`, senza @.
2. Carica le immagini dei post scelti in **`assets/instagram`** (Add file → Upload files).
3. In **`_data/instagram.yml`** aggiungi un blocco per post con immagine, link e didascalia: il file contiene già un esempio.

La sezione non incorpora script di Instagram, quindi non servono banner cookie.

### In alternativa

Scrivi l'articolo dove preferisci (Notion, Word, una mail) e chiedi a Claude di pubblicarlo.

---

## 🇬🇧 How to publish

### A new article (3 minutes)

1. Open the **`_posts`** folder and choose **Add file → Create new file**.
2. Name it **`YYYY-MM-DD-short-title.md`**, e.g. `2026-12-10-ai-agents-at-work.md`. The date in the name is the publication date.
3. Paste the content of **`_templates/nuovo-articolo.md`**, change title, description and topics (`tags`), add `lang: en` for English articles, and write below the `---` lines.
4. Click **Commit changes**. After 1-2 minutes the article is live on www.ichub.it/blog and on the home page.

To edit, open the file, click the pencil ✏️, change it and **Commit changes**. To hide an article without deleting it, add `published: false` between the `---` lines.

**Images:** open **`assets/blog`**, choose **Add file → Upload files** and drop the image (ideally .jpg under 500 KB, no spaces in the name). Use it as a cover (`image: /assets/blog/name.jpg`) or in the text (`![description](/assets/blog/name.jpg)`).

### The Instagram showcase

1. In **`_config.yml`** set `instagram_username: "username"` (no @).
2. Upload the selected post images to **`assets/instagram`**.
3. Add one block per post to **`_data/instagram.yml`** (image, link, caption); the file includes an example.

### Or simply

Write the article wherever you like and ask Claude to publish it.

---

## Struttura · Structure

| Percorso | Contenuto |
| --- | --- |
| `_posts/` | articoli del blog (Markdown) |
| `_templates/nuovo-articolo.md` | modello da copiare |
| `_data/instagram.yml` | vetrina Instagram |
| `_config.yml` | impostazioni (Instagram, articoli in home) |
| `assets/blog/`, `assets/instagram/` | immagini |
| `index.html`, `blog/`, `note-legali.html`, `privacy.html` | pagine |
| `_layouts/`, `_includes/`, `assets/css/`, `assets/js/` | grafica e funzionamento: non serve toccarli |
