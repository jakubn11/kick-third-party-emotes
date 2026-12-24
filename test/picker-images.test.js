// Which of the picker's images stay loaded: a cap bounds memory, but never at
// the cost of an emote you can see.

loadConst(['PICKER_IMAGE_UNLOAD_BUFFER', 'PICKER_MAX_LOADED']);
load(['pickerUnloadImg', 'pickerEvictFarOrCapped']);

var pumped = 0;
var pickerPumpImageQueue = () => { pumped++; };
var scroll = 0;
var viewport = { getBoundingClientRect: () => ({ top: 0, bottom: 240 }) };
// Seven to a row, 40px rows.
var imgs = [...Array(140)].map((_, i) => ({
  dataset: { kteLoaded: '1' },
  removeAttribute() {},
  parentElement: { getBoundingClientRect: () => ({ top: Math.floor(i / 7) * 40 - scroll, bottom: Math.floor(i / 7) * 40 + 38 - scroll }) },
}));
var content = {
  _kteImageQueue: [],
  querySelectorAll: sel => imgs.filter(i => (sel.includes('capped') ? i.dataset.kteCapped : i.dataset.kteLoaded === '1')),
};
var loaded = () => imgs.filter(i => i.dataset.kteLoaded).length;

pickerEvictFarOrCapped(content, viewport);
check('every emote in view stays, past the cap too', loaded() === 42 && imgs.slice(0, 42).every(i => i.dataset.kteLoaded));
check('nothing to load again yet', content._kteImageQueue.length === 0);

scroll = 80;
pickerEvictFarOrCapped(content, viewport);
check('one the cap took out is loaded again once in view', content._kteImageQueue.length === 14
  && content._kteImageQueue[0] === imgs[42]);
pickerEvictFarOrCapped(content, viewport);
check('and queued once', content._kteImageQueue.length === 14);
