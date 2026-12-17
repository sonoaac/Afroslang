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

## Stage 2 (mo2.json: 87 words, 38 phrases)
- Found: 83 of 87 (73 headwords, 10 in examples).
- Not found as written: gũndgã, lekollã (gũndgu, lekolle + the definite -ã), tar-m (tar "have" + -m "me", from the dictionary's
  "Kom n tar-a" = he is hungry), tudgame (tudgi "make a mistake", found, + -me).
- **Proverbs:** all four are the dictionary's own entries with its meanings: Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo (sõng-taaba),
  Yik pĩnd são kẽn-fãoodem (kẽn-fãoodem), Gãm rũndã são gãm beoogo (gãm), Yol-vɩʋʋg pa tilgd ye (yol-vɩʋʋgo).
- Also from the dictionary as they stand: Yel ka be · Gũus f menga · Yaa bõe? · Yaa sɩda · Ne y tʋʋmde (answer Naaba) ·
  Wa lɩɩs-m · Da maan-y yɩɩr … (shortened to "Da maan yɩɩre": needs native review).
- Kola nut = gʋʋre (plural gʋya). Numbers yembre, yiibu, tãabo, naase, nu are headwords; "ku a yiibu" follows the dictionary's
  "naoor a tãabo" (three times).

## Stage 3 (mo3.json: 95 words, 49 phrases)
- Found: 87 of 95 (77 headwords, 10 in examples).
- Not found as written (all built from found parts): gomd-kãngã / sõd-bil-kãngã ("this word / number": gomde, sõd-bila +
  kãngã "this"), gʋls-moogã / walgã (gʋls-moogo, walga + the definite -ã), karen-bi-sõngo (karen-biiga + sõngo "good",
  made like the stage 1 "biig sõngo"), pẽng-m (penge "lend" + -m), sõdẽ (sõde + -ẽ), sĩnd-y (sĩndi + the plural command -y,
  as in the dictionary's "Yik-y-yã").
- From the dictionary as they stand: "Lak f sebrã" (open your book) · "Maneg n togs" (say it again) · "Fo tara yʋʋm a wãna?"
  (how old are you) · "Wẽn na kõ-f yõ-woko" (may God give you a long life) · "Zĩnd-y …" · "Yik-y-yã" · õhõo · bilf-bilfu.
- Numbers: piig la a ye / tãabo / naase / nu / yoobe are listed; 12 and 17-19 follow the same pattern. pisi = 20 and also
  100 francs CFA (both in the dictionary); pis-yoobe = 60 (pis- = tens).
- Pattern-built, needs native review: "Wa n rɩ" (come and eat), "Rɩɩbã bɩɩme" (food is cooked), "M ka wʋm ye", "M ka tar ye",
  "Vʋʋsg wakat ta" (break time), "Rũndã yaa m daar tẽegre", "Mam zãmsda moore".
