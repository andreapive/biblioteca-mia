BIBLIOTECA MIA - VERSIONE 0.2

AGGIORNAMENTO DEL PROGETTO GITHUB ESISTENTE
1. Prima di aggiornare, esporta un Backup JSON dalla vecchia app sul dispositivo dove hai salvato i libri. Non caricare il backup su GitHub.
2. Estrai lo ZIP. Apri https://github.com/andreapive/biblioteca-mia e scegli Code > Add file > Upload files.
3. Seleziona tutti i nove file contenuti nella cartella estratta (non lo ZIP, non la cartella intera). Sovrascrivi i cinque file omonimi e aggiungi gli altri quattro. Commit changes nel branch main.
4. GitHub Pages e' gia' configurato: non cambiarne le impostazioni. Controlla Actions o Settings > Pages per verificare la pubblicazione.
5. Apri https://andreapive.github.io/biblioteca-mia/ su Safari (modalita' normale). Aggiorna la pagina. Su iPhone, se avevi aggiunto l'app alla Home, chiudila completamente e riaprila. Se vedi ancora la vecchia versione, verifica prima la pubblicazione e aggiorna; non cancellare i dati dei siti web.
6. In Impostazioni deve comparire "VERSIONE 0.2". Il database precedente resta leggibile nella stessa origine e nello stesso contesto di archiviazione (localStorage, chiave biblioteca-mia-v1). Safari, navigazione privata e app Home possono avere archivi separati. Se necessario ripristina il backup JSON.

FUNZIONI E LIMITI
- Libreria a scaffale/elenco, ricerca, filtri per stato/genere, ordinamento, modifica/eliminazione, duplicati, wishlist, date acquisto/fine lettura, note e valutazioni.
- Dimenticati: libri con stato Da leggere e data acquisto anteriore alla soglia scelta (3/6/12/24 mesi). I libri senza data sono mostrati separatamente. Suggerimenti casuali, non un modello AI. Nessuna notifica push.
- Open Library: ricerca gratuita e preferenza italiana; dati e copertine dipendono dal catalogo. Anno dell'opera separato dall'anno dell'edizione; genere proposto da regole sui soggetti. ISBN non verificato non viene attribuito automaticamente a un'edizione.
- Google Books: opzionale, disattivata finche' non inserisci una chiave personale in Impostazioni. Non e' necessaria. Non attivare servizi a pagamento. Se usi una chiave, limitala all'API Books e al tuo sito; non caricarla su GitHub.
- Scansione ISBN: fotografa il codice a barre EAN-13, non solo il fronte. Usa BarcodeDetector se disponibile e ZXing Browser 0.1.5 come alternativa; se non funziona tenta OCR delle cifre con controllo ISBN. Non e' una scansione video in diretta.
- OCR copertina: Tesseract.js 5.1.1, italiano/inglese, contrasto e ridimensionamento, ricerca automatica e proposte alternative. Una sola copertina per foto. Non garantisce il riconoscimento e non riconosce interi scaffali. Le foto sono elaborate nel browser e non vengono salvate in libreria. La ricerca usa il testo riconosciuto o l'ISBN.
- Prima scansione e ricerche richiedono internet. Il catalogo locale funziona anche offline dopo il caricamento iniziale; le copertine esterne potrebbero non essere disponibili offline.
- I dati restano sul dispositivo: non c'e' sincronizzazione tra dispositivi. Esporta regolarmente Backup JSON. Non inserire dati personali nel repository pubblico.

FONTI TECNICHE
https://openlibrary.org/dev/docs/api/search
https://developers.google.com/books/docs/v1/using
https://github.com/zxing-js/browser
https://github.com/naptha/tesseract.js
