# Somali dictionary check (12/16)

Every Somali word in the new course is checked with `sodict.py` (scratchpad) against full texts on archive.org:
- **Larajasse 1897**, Somali-English and English-Somali dictionary (cu31924026888820), old spelling
- **Kirk 1905**, A grammar of the Somali language (grammarofsomalil00kirkuoft) + Notes on the Somali language
- **Sampson**, Practical grammar (practicalgramma00sampgoog)
- **ERIC ED036423**, a Peace Corps / FSI Somali course
- **Modern Somali spelling**: a Somali phrasebook (SomaliPhrasebook) and the 2016 novel *Ilmada Ilmaha*

The checker folds old spellings to the modern Latin script (kh->h, x->h, dh->d, c dropped, w->u, y->i, doubles collapsed), so
Larajasse's "dhawow", "bidih" and "korrah" count as hits. It also reports which words appear in the modern texts.

## Stage 1 (so1.json: 156 words, 54 phrases)
- Found: 147 of 156 (131 also in the modern texts).
- Changed after the check:
  - basket "dambiil" -> **kolay**: Larajasse has "kolai = basket", and the phrasebook has "kubbadda kolayga" (basketball).
  - ball "kubad" -> **kubbad**: the phrasebook spelling.
- Not found as written. Each one is an inflected form, or a loan from Arabic:
  - assalaamu / calaykum / wacalaykum: Arabic greeting; Kirk writes "Salam aleikum".
  - alxamdulillaah: Arabic; the novel has "Alxamdu…".
  - suuqu, qorraxdu, reerku: subject forms of suuq, qorrax, reer, which are all found.
  - shaahan: shaah (found) + "-an" = this.
- Found in old spelling only (the modern sources are short): salaam, dhawoow, shid, dami, leexo, agtiisa, tagay, taqaannaa,
  eedo, tagayaa, hodan.
- Every line still needs native review (especially the focus words baa / ayaa / waa and the verb endings).

## Stage 2 (so2.json: 129 words, 48 phrases)
- Found: 103 of 129 (91 also in the modern texts).
- **Proverbs:** the downloaded sources hold none, and Kapchits' proverb dictionaries on archive.org are lending-only. So the four proverbs
  were taken from the Somali Wikipedia page **Maahmaah** (so.wikipedia.org/wiki/Maahmaah), a list written by Somali speakers:
  - Far keliya fool ma dhaqdo
  - Nimaan dhul marin dhaayo la'
  - Qunyar socde qodaxi ma mudo
  - Aqoon la'aan waa iftiin la'aan
  - Kor waayeel waa wada indho (used in a tip)

  The English meanings are word-by-word from Larajasse: far, fool, dhaq, dhul, dhaayo, qunyar, mud, aqoon, iftiin, and "hodah" = thorn.
  The Times of Israel essays by Mohamed Osman give the same reading of "Far keliya…" (one finger cannot wash a face).
- Not found as written. All of these are inflected forms whose roots are found:
  - qaldamay (qalad), dhaawacmay (dhaawac), welwelin (welwel), gaajaysanahay (gaajo), harraadsanahay (harraad),
    lumtay (lum), ooynaysaa (ooy), dhaqdo (dhaq)
  - maahmaahda / -dan / -yada (maahmaah = "mahmah" in Larajasse), koobkan (koob), murtidii (murti), weydiisay (weydii),
    shaqayno (shaqo; the modern texts have shaqaysto, shaqeeyaan)
  - wadajir (wada + jir)
- Martisoor (hospitality) and Bismillaah are not in the old dictionaries. Martisoor = marti (guest) + soor (food); native check needed.

## Stage 3 (so3.json: 100 words, 40 phrases)
- Found: 83 of 100 (69 also in the modern texts).
- Changed after the check:
  - firewood = **xaabo**: Larajasse "habo = fuel, firewood". Wood is "hori, pl. -yo" = qori / qoryo.
  - point at the board: "farta ku fiiq" -> **tilmaan** (point out); tilmaan is in the modern texts.
  - wipe the board: "masax" -> **tirtir** (wipe off, erase); the phrasebook has "tirtire".
  - birthday wish: "Cimri dheer" -> **Cimrigaagu ha raago**, from Larajasse's "'emrigagu ha rago, may your life be prolonged".
    The novel has "Cimrigaygu".
  - bless = barakee: Larajasse "bless, v.tr., barakadai".
- Not found as written. These are inflected forms of found roots:
  - boorsadaada, sabuuradda, buugaagtiinna, saxamada, qalinkaaga, nasashada, dhalashadayda, tirinta / tirodan (tiri),
    dhammaanteen (dhammaan), bislaatay (Larajasse "bisishahai" = ripe)
- macallimad (woman teacher) = macallin + -ad, the usual feminine ending; native check needed.

## Stage 4 (so4.json: 113 words, 30 phrases)
- Found: 93 of 113 (82 also in the modern texts). Every word not found is an inflected form of a root that was found:
  - rootiga, ukunta, koobka, shaatiga, boorsadayda, maraqu and similar
  - caawisay (caawi), iibsanayaa / iibisaa (iibso / iibi), sharxi (sharax, in the novel)
- Changed after the check:
  - seller "iibiye" (not found) -> **baayacmushtar**. Larajasse has "Merchant, n., baya mushtari".
- Colours: cas, cad, madow, jaalle, cagaar, buluug.
- Cloth stall: maro, shaati, koofiyad, kabo, masar. All found.
- Change (money back) = haraa: Larajasse "hara", old spelling.

## Stage 5 (so5.json: 123 words, 32 phrases)
- Found: 109 of 123 (86 also in the modern texts).
- Not found as written. These are inflected forms of found roots, or place names:
  - shaatigan, ishaada, sankaaga, dhegtaada, gacantaada, lugtaada
  - xanuunaya / xanuunayaa (xanuun); dawadan (dawo); boosteejada (boosteejo); lumtay (lun)
  - isbitaal: the texts have **isbitaalka** (the hospital)
  - Baydhabo (a town)
- Changed before writing, because these words were not found:
  - customer "macmiil" -> **mushtari** (Larajasse "baya mushtari")
  - "Allaha ku caafiyo" -> **Ilaahay caafimaad ha ku siiyo** (caafimaad = health, in Larajasse as "afimad")
  - "dhaqso" -> **degdeg**
  - "booqo" -> **i soo arag**
- Days: Isniin, Talaado, Arbaca (Larajasse "arbaha"), Khamiis, Jimce, Sabti, Axad.
- Sick = buka (Larajasse "ill, a., ... (sick) buka").
