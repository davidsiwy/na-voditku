# Na vodítku

Hra do prohlížeče. Skutečný park Parukářka na Žižkově, jeden drží vodítko, druhej je pes.

**Hrát:** https://davidsiwy.github.io/na-voditku/

Verze 0.1, rozehraná a plná chyb. Když něco spadne, hra to vypíše vlevo dole.

## O co jde

Vydělat 10 000 Kč, porazit tři psí alfáky a koupit hospodu v parku. Pes vyčmuchá a vykope věci, páníček je přetáhne na vodítku a prodá ve stánku.

## Ovládání

| | Mobil | Počítač |
|---|---|---|
| Chůze | levej palec | WASD |
| Rozhlížení | tah vpravo | myš |
| Běh | BĚŽ, pes ťuká do rytmu | mezerník |
| Akce | velký tlačítko | E |
| Cinknutí pivem / štěkot | CINK / HAF | Q / B |
| Pustit nebo připnout | PUSTIT | F |
| Čůrat, kadit | ČŮRAT, KADIT | C, R |
| Kanón | PAL | G |
| Prohodit role | 🔄 | Tab |

Role jsou páníček, pes, nebo oba najednou. Volnou roli hraje robot.

## Vývoj

```
npm install
npm run dev
npm run build
```

Build jde do `docs/`, odtud ho servírují GitHub Pages.

## Zdroje

* Mapa © přispěvatelé OpenStreetMap, [ODbL](https://www.openstreetmap.org/copyright)
* Terén, výšky a ortofoto © ČÚZK, [CC BY 4.0](https://geoportal.cuzk.gov.cz), upraveno do low poly
* Pohyby postav Microsoft Rocketbox, MIT
* Zvuky z Freesound, CC0, vybrané přes ESC-50, seznam v `THIRD_PARTY.md`
* Písmo Grandstander, OFL
* Engine three.js, MIT

Postavy, psi a příběhy jsou kreslená nadsázka.
