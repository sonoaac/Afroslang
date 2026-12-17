# Mooré dictionary check (12/17)

Every Mooré word in the new course is checked with `Downloads/Afroslang_tests/moore_dict/modict.py` against:
- **SIL Webonary Mooré-French-English dictionary** (2021 PDF, about 12,000 entries with example sentences), official spelling
- **FSI Moré Basic Course** (old spelling, folded by the checker: ɩ->i, ʋ->u, tone marks dropped)

`HEAD` = a headword, `SEEN` = in an example sentence or as a variant, `MISSING` = not in the dictionary as written.

## Stage 1 (mo1.json: 130 words, 53 phrases)
- Found: 126 of 130 (112 headwords, 14 in examples).
- Not found as written:
  - boatã: boata (found) + the definite ending -ã.
  - noaga, rasmata, tibo: personal names (Noaga appears in the FSI course as a child's name: "Mam yuud la a Noaaga").
- Whole sentences taken from the dictionary as they stand: Widg bugmã tɩ yaa lika · Kiis bugmã · Wa ka · Maneg n togs ·
  Y kabr tɩ m looge · Wẽnd na kõ-d nindaare · Wẽnd na kõ-d bilfu · Wẽnd na gãneg-y bãane · Y yibeoog yaa laafɩ? ·
  Fo yʋʋr la bõe? · Laafɩ bala · Ne y waoongo · Ne y yaamse.
- Built from dictionary patterns (need native review first):
  - "Mam yʋʋr la a …" (FSI "Mam yúud la á Kulga" in the standard spelling).
  - "Kõ-m koom tɩ m yũ" (from "Pʋdg koomã n kõ-m tɩ m yũ").
  - "Ning ballã goeelã zugu / tẽngre / saeegẽ", "boatã pʋgẽ" (postpositions zugu, tẽngre, saeegẽ, pʋgẽ are all headwords).
  - "Gõdg rɩtgo / goabga", "Kẽng susi", "Lebg n kuili", "Raagã bɛɛ?" (from "F biigã bɛɛ?").
  - "Mam yaame", "Mam waame", "Mam na n wa beoogo", "Mam kẽnga raagã zaame", "Fo pʋʋsda sõama", "Fo yaa biig sõngo",
    "Zak rãmbã laafɩ?", "Yibeoog yaa", "Ayo, mam ka gũs sõama ye".
- The greeting answers Naaba (a man) and Ẽyyn (a woman) are dictionary entries ("naaba3", "ẽyyn"); the course teaches both.
- Every line still needs native review (verb endings -me / -a / -da, tones).
