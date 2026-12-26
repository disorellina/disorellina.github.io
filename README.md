# di Sorellina

Sajt za ručno heklane torbice i korpice. Običan HTML, CSS i JavaScript: nema instalacije, nema servera, radi čim se otvori `index.html`.

## Kako da sajt ode na internet (GitHub Pages)

1. Na github.com napravi novi javni repozitorijum, na primer `disorellina`.
2. Izaberi **Add file → Upload files** i prevuci sve iz ovog foldera (sadržaj foldera, ne sam folder). Potvrdi sa **Commit changes**.
3. Otvori **Settings → Pages**. Pod **Build and deployment** izaberi **Deploy from a branch**, granu **main** i folder **/ (root)**, pa **Save**.
4. Posle minut-dva sajt je na adresi `https://TVOJE-IME.github.io/disorellina/`.

### Sopstveni domen

1. **Settings → Pages → Custom domain**: upiši domen (npr. `tvoj-domen.rs`) i sačuvaj.
2. Kod firme gde je domen kupljen dodaj četiri **A** zapisa za sam domen:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. Dodaj i **CNAME** zapis za `www` koji vodi na `TVOJE-IME.github.io`.
4. Kad se zapisi prošire (nekad treba i do 24 sata), uključi **Enforce HTTPS**.
5. U `index.html` nađi `og:image` i ispred `og.jpg` upiši celu adresu, npr. `https://tvoj-domen.rs/og.jpg`. Tako se vidi lepa slika kad neko podeli link.

## Kako da se nešto promeni

| Šta | Gde |
| --- | --- |
| Nova torbica u kolekciji | `index.html`, deo „Kolekcija“: iskopiraj jedan `<li>` i promeni sliku, ime i opis. Uputstvo stoji u komentaru iznad liste. |
| Cena uz torbicu | U opis dodaj `<span class="cena">2.800 din</span>` |
| Tekst o brendu | `index.html`, deo „O meni“ |
| Boje pređe u „Smisli svoju“ | `index.html`, deo „Smisli svoju“: svaki `<label>` je jedna boja (`--b` boja, `--s` senka, `--p` pozadina) |
| Boje sajta i fontovi | Prvi redovi u `css/stil.css` |
| Fotografije na dnu | `img/instagram/`, kvadratne slike od 01 do 10 |
| Instagram nalog | Potraži `disorellina` u `index.html` |

Torbica bez pozadine izgleda najlepše kao providan `.webp` ili `.png`, širok oko 1000 px. Obična fotografija ide sa `class="foto"` i popuni ceo kvadrat.

## Šta je unutra

```
index.html              početna strana (ceo sajt)
404.html                strana za pogrešnu adresu
og.jpg                  slika koja se vidi kad se podeli link
css/stil.css            izgled
js/sajt.js              biranje boje i poruka za Instagram
img/                    torbice, šavovi, porub, klupko
img/boje/               slojevi za bojenje u „Smisli svoju“
img/instagram/          kvadratne fotografije na dnu
fonts/                  fontovi
```

## Fontovi

- **Commissioner** (The Commissioner Project Authors), licenca SIL Open Font License 1.1.
- **Sorellina Display** je font Elsie (Alejandro Inler) proširen slovima č, ć, ž, š i đ, koja original nema. Zbog pravila iste licence ima drugo ime.

Tekst licence je u `fonts/OFL.txt`.
