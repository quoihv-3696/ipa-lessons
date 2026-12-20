// Picks the speech-synthesis voice for words and sentences that have no recorded audio.
// Shared by every lesson page. The voice comes from the viewer's own device/browser,
// so rank what is there: a female voice first, then British English (the lessons teach
// British IPA), then natural-sounding voices before the older compact ones. The novelty
// voices macOS ships (Grandpa, Bubbles, Whisper...) are never used: they sound hoarse or silly.
// Browsers do not report a voice's gender, so female voices are recognised by name.
window.pickBestEnglishVoice = (function () {
  const NOVELTY = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Eddy|Flo|Fred|Good News|Grandma|Grandpa|Jester|Junior|Kathy|Organ|Ralph|Reed|Rocko|Sandy|Shelley|Superstar|Trinoids|Whisper|Wobble|Zarvox)\b/i;
  // Google "... Female"; Apple Kate/Serena/Stephanie/Martha/Samantha/Karen/Moira/Tessa...;
  // Microsoft Sonia/Libby/Maisie/Hazel/Susan (UK), Aria/Jenny/Zira (US)
  const FEMALE = /\b(Female|Kate|Serena|Stephanie|Martha|Fiona|Samantha|Ava|Allison|Victoria|Zoe|Joelle|Nicky|Karen|Moira|Tessa|Veena|Catherine|Sonia|Libby|Maisie|Hazel|Susan|Abbi|Bella|Hollie|Olivia|Aria|Jenny|Zira|Michelle)\b/i;

  function quality(v) {
    if (/Natural|Neural|Premium|Enhanced/i.test(v.name)) return 3; // Edge online, downloaded Apple voices
    if (/^Google/i.test(v.name)) return 2;                          // Chrome's online Google voices
    return 1;                                                       // compact voices such as Samantha
  }
  const score = v => (FEMALE.test(v.name) ? 20 : 0) + (/^en[-_]GB/i.test(v.lang) ? 10 : 0) + quality(v);

  // voices: defaults to the browser's list; returns null when it has no English voice yet
  return function pickBestEnglishVoice(voices) {
    const english = (voices || speechSynthesis.getVoices()).filter(v => /^en/i.test(v.lang));
    const usable = english.filter(v => !NOVELTY.test(v.name));
    // sort is stable, so equal scores keep the browser's own order
    return (usable.length ? usable : english).slice().sort((a, b) => score(b) - score(a))[0] || null;
  };
})();
