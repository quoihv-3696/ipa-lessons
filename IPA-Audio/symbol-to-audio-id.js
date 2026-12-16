// IPA symbol -> audio file IPA-Audio/<id>.mp3, shared by every lesson page.
// <id> is the <audio data-id> of the source lesson page; that audio is "SOUND n.mp3",
// the sound of IPA table cell "n)" (comments below). Map by SOUND/cell number,
// never by the source page's "Button n" numbers: those do not follow the cells.
// Mouth/lip pictures use the same id: IPA-Audio/mouth/<id>.png, IPA-Audio/lips/<id>.png|gif.
// Null prototype: lookups like `'constructor' in IPA_AUDIO_ID` stay false.
window.IPA_AUDIO_ID = Object.assign(Object.create(null), {
  'iː': 2274, 'ɪ': 2343, 'ɛ': 2419, 'ɛː': 2493, 'a': 2544,        // 1-5
  'uː': 2551, 'ə': 2559, 'əː': 2568, 'ʌ': 2575, 'ɑː': 2280,      // 6-10
  'ʊ': 2286, 'ɔː': 2293, 'ɒ': 2802,                               // 11-13 (13 = "SOUND 13a")
  'ɪə': 2304, 'eɪ': 2311, 'aʊ': 2319, 'əʊ': 2325, 'ʌɪ': 2332,    // 14-18
  'ɔɪ': 2338, 'ʊə': 2351,                                         // 19-20
  'f': 2357, 'v': 2362, 'θ': 2372, 'ð': 2379, 's': 2384,         // 21-25
  'z': 2390, 'ʃ': 2396, 'ʒ': 2403, 'h': 2411, 'p': 2426,         // 26-30
  'b': 2432, 't': 2437, 'd': 2446, 'k': 2453, 'ɡ': 2458,         // 31-35 (ɡ = IPA g, U+0261)
  'tʃ': 2464, 'dʒ': 2470, 'w': 2477, 'r': 2485, 'j': 2500,       // 36-40
  'l': 2506, 'm': 2511, 'n': 2520, 'ŋ': 2527, 'ʔ': 2532,         // 41-45
  'ɫ': 2538,                                                      // 46
  // other spellings used in the lessons for the same sounds
  'g': 2458, 'e': 2419, 'æ': 2544, 'ɜː': 2568, 'eə': 2493, 'aɪ': 2332,
});
