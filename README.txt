Biblioteca Mia v0.3
Caricare tutti i nove file nella radice del repository GitHub.
Backup JSON dei libri prima di aggiornare. La chiave localStorage dei libri e invariata. La coda ISBN e locale e separata dal backup libri.
Fonti automatiche: Open Library, Google Books (chiave facoltativa ma richiesta ufficialmente), BnF SRU, Wikidata per ISBN. Le chiamate possono fallire per CORS, quote o rete; non sono state testate dal vivo. SBN disponibile come link manuale, non API.
Scansione continua: ZXing, permesso fotocamera, HTTPS, selezione stato, coda persistente, retry. Non salvare risultati non esatti. Import JSON aggiuntivo da ChatGPT con conferma. Nessuna API AI a pagamento.

Versione 0.4: diagnostica per fonte in Impostazioni e dettagli ricerca. Chiave locale, mai mostrata nei risultati. SBN manuale.
