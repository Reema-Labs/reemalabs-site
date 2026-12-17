# Reema Labs – nettisivut

Sivut suomeksi ja englanniksi:

| Sivu | Suomi | Englanti |
|---|---|---|
| Etusivu | `index.html` | `en/index.html` |
| Reema Labs | `reema-labs.html` | `en/about.html` |
| Yhteystiedot | `yhteystiedot.html` | `en/contact.html` |
| Tietosuojaseloste | `tietosuoja.html` | `en/privacy.html` |

Muut tiedostot:
- `assets/style.css` – ulkoasu (värit, fontit, asettelu)
- `assets/script.js` – **linkit** (itch.io, TikTok, YouTube) ja valikon pyörivä neliörengas
- `assets/logo.svg`, `assets/favicon.svg`, `assets/og-image.png` – logo, selainvälilehden kuvake ja jakokuva somea varten
- `CNAME` – kertoo GitHubille, että sivu näkyy osoitteessa reemalabs.com
- `404.html` – sivu, joka näytetään, jos osoitetta ei löydy

---

## 1. Lataa sivut GitHubiin

1. Kirjaudu GitHubiin ja paina **New repository**.
2. Nimeksi esimerkiksi `reemalabs-site`. Valitse **Public** (ilmaisessa GitHubissa Pages vaatii julkisen repositorion).
3. Paina **Create repository** ja sitten **uploading an existing file**.
4. Pura zip-tiedosto koneellesi ja **vedä kaikki sen sisältö** (myös kansiot `assets` ja `en`) selaimen ikkunaan.
5. Paina alhaalta **Commit changes**.

## 2. Laita GitHub Pages päälle

1. Repositoriossa: **Settings → Pages**.
2. Kohtaan *Source* valitse **Deploy from a branch**, haara **main** ja kansio **/ (root)**. Tallenna.
3. Kohtaan *Custom domain* kirjoita **reemalabs.com** ja tallenna.

Sivu näkyy hetken päästä osoitteessa `https://<käyttäjänimesi>.github.io/reemalabs-site/`.

## 3. Kytke reemalabs.com (Namecheap)

Namecheap: **Domain List → reemalabs.com → Manage → Advanced DNS**.

1. Poista Namecheapin valmiit "parking"-tietueet (esim. `CNAME www → parkingpage.namecheap.com` ja `URL Redirect @`).
2. Lisää nämä neljä **A Record** -tietuetta, Host `@`:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
3. Lisää **CNAME Record**: Host `www`, Value `<käyttäjänimesi>.github.io`
4. **Älä koske sähköpostin tietueisiin** (MX, TXT/SPF, autodiscover). Ne kuuluvat Microsoftin sähköpostille ja voivat olla samassa listassa rinnakkain.

DNS-muutokset voivat kestää muutamasta minuutista vuorokauteen. Kun GitHubin Pages-asetuksissa lukee, että domain on kunnossa, laita päälle **Enforce HTTPS**.

## 4. Vaihda linkit

Avaa GitHubissa `assets/script.js`, paina kynän kuvaa ja vaihda tiedoston alussa olevat osoitteet:

```js
const LINKS = {
  itch: "https://itch.io",           // VAIHDA: Shiba Blockin itch.io-sivu
  tiktok: "https://www.tiktok.com",  // VAIHDA: TikTok-tilisi
  youtube: "https://www.youtube.com" // VAIHDA: YouTube-kanavasi
};
```

Linkit päivittyvät kaikille sivuille kerralla, sekä suomeksi että englanniksi.

## 5. Tekstien muokkaus

Avaa sivun tiedosto (esim. `index.html`), paina kynän kuvaa, muuta tekstiä ja paina **Commit changes**. Muutos näkyy sivulla noin minuutin päästä. Muista päivittää sama kohta myös englanninkieliseen versioon `en/`-kansiossa.

## Huomioita

- **Tietosuojaseloste** koskee vain verkkosivua. Ennen sovelluskauppajulkaisua Shiba Blockille tarvitaan oma seloste, joka kertoo pelin keräämät tiedot ja sovelluksen sisäiset ostot.
- Sivu käyttää Google Fonts -fontteja (Space Grotesk ja Inter). Tämä on mainittu tietosuojaselosteessa.
