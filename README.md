# DCT Administratie & Advies – statische website

Statische HTML/CSS/JS-versie van dct-administratie.nl (oorspronkelijk WordPress + Kadence).

- Elke pagina staat in `<pagina>/index.html`; alle links zijn relatief, dus de map werkt op elke host.
- Afbeeldingen, CSS en JS staan lokaal in `wp-content/`, `wp-includes/` en `assets/`.
- Het contactformulier (`contact/`) opent het e-mailprogramma van de bezoeker met een ingevuld bericht
  aan info@dct-administratie.nl (`assets/js/contact-form.js`).
- `404.html` gebruikt `<base href="/dct-administratie/">`; pas dit aan naar `/` bij een eigen domein.
