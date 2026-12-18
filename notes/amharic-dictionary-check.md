# Amharic dictionary check (12/17)

Every Amharic word the course uses is checked before native review (rule: target words come from dictionaries /
courses, never from AI alone). Checker: `python -X utf8 -I Downloads/Afroslang_tests/amharic_dict/amdict.py <words>`.

Sources (all free):
- **Wiktionary** Amharic entries (kaikki.org dump, 2,477 entries, CC BY-SA): HEAD = a headword, FORM = a listed inflection.
- **Wikivoyage Amharic phrasebook** (CC BY-SA): PHRASE = the Ge'ez appears in it.
- **FSI Amharic Basic Course** (Obolensky et al., 1964, 2 vols, public domain; archive.org OCR) and the **DLIFLC Amharic
  Cultural Orientation** (US government): their Amharic is in Latin transcription, so a word is matched through its
  consonants (`ethiopic.py` skeleton: ሰላም -> slm). FSI~ = 3+ consonants match; FSI~2 = only 2 consonants (weak: the
  meaning was checked by hand in the source).
- Bilingual references to use next (not free online): Kane, *Amharic-English Dictionary* (1990); Leslau, *Concise
  Amharic Dictionary* (1976); Baeteman, *Dictionnaire amarigna-français* (1929).

## Stage 1 (Adebabay): 128 words, 109 found directly
- FSI~2, checked by meaning in FSI / DLI: ቀስ (slow), ወደ (to), ዋሉ / አመሹ / እደሩ (DLI "indemen walk / aameshaKh",
  "dehinaa ider"), ጋሽ (sir), ማታ (evening), መጡ (you came), እትዬ (madam).
- Not found as such, root found: መብራቱን (መብራት + the object ending -ን), ደክሞኛል (ደከመ "be tired", HEAD),
  እርስዎም (እርስዎ HEAD + -ም "too"), ቅርጫቱን / ይውሰዱ (ወሰደ "take", HEAD; FSI wessede), ሁላችሁም (ሁሉ "all", HEAD),
  ይሻልዎታል (ሻለ "get better"), የሰፈር (ሰፈር "neighbourhood", FSI sefer).
- Not found anywhere free: ቅርጫት (basket), ዳዊት (the name Dawit). Kane / native review.
