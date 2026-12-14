// Telos natal onboarding regression tests. Run: node tests/telos-natal.test.js
const fs = require('fs'), assert = require('assert');
global.window = global;
global.localStorage = { _:{}, getItem(k){return this._[k]||null;}, setItem(k,v){this._[k]=v;}, removeItem(k){delete this._[k];} };
eval(fs.readFileSync('sky.js','utf8')+";global.Astro=Astro;");
eval(fs.readFileSync('gazetteer.js','utf8')+";global.HouseGazetteer=HouseGazetteer;");
eval(fs.readFileSync('profile.js','utf8'));
const telos = fs.readFileSync('telos.html','utf8');
const start = telos.indexOf('let prof = null;');
const end = telos.indexOf('function answer(raw){');
assert(start >= 0 && end > start, 'onboarding segment found');
const esc = s => String(s);
const dealThree = prefix => ({__deal:true, prefix});
eval(telos.slice(start,end) + `
;global.__t = {parseBirthDate, parseBirthTime, onboardAnswer,
  setOnboard(v){onboard=v;}, getOnboard(){return onboard;}, getProf(){return prof;}};`);
const T = global.__t;

// Exact Matthew case: date+time in first message must not re-ask time,
// and 12:24am must cast 00:24 EDT, not noon.
HouseProfile.clear();
T.setOnboard({step:'date', draft:{name:''}});
let r = T.onboardAnswer('May 12 1992 12:24am');
assert.match(r, /place you were born/i, 'combined date+time advances to place: '+r);
assert.strictEqual(T.getOnboard().draft.birthTime, '00:24');
r = T.onboardAnswer('Columbia, Maryland');
assert.match(r, /Taurus/); assert.match(r, /Virgo/); assert.match(r, /Capricorn rising/);
assert.doesNotMatch(r, /Libra|Leo rising/);
let chart = HouseProfile.natalChart(HouseProfile.get());
assert(Math.abs(chart.sun.degree-21.7)<0.2, 'Sun Taurus ~21.7 '+chart.sun.degree);
assert(Math.abs(chart.moon.degree-24.9)<0.2, 'Moon Virgo ~24.9 '+chart.moon.degree);
assert(Math.abs(chart.asc.degree-18.4)<0.2, 'Asc Capricorn ~18.4 '+chart.asc.degree);

// Parser guards: date numbers are not a time; marked times parse.
assert.strictEqual(T.parseBirthTime('may 12 1992', true), null);
assert.strictEqual(T.parseBirthTime('12:24am', true), '00:24');
assert.strictEqual(T.parseBirthTime('6:30 pm', true), '18:30');
assert.strictEqual(T.parseBirthTime('18:30', true), '18:30');

// Unknown time: Sun+Moon kept, no Rising, place still asked then skip.
HouseProfile.clear();
T.setOnboard({step:'date', draft:{name:''}});
r = T.onboardAnswer('May 12, 1992'); assert.match(r,/hour you were born/i);
r = T.onboardAnswer('unknown'); assert.match(r,/place you were born/i);
r = T.onboardAnswer('skip');
assert.match(r,/Taurus/); assert.doesNotMatch(r,/rising/i);
assert.strictEqual(HouseProfile.get().birthTime,'');

// Skip at date: no profile chart forced, draw offered.
HouseProfile.clear();
T.setOnboard({step:'date', draft:{name:''}});
r = T.onboardAnswer('skip');
assert.match(r,/draw/i); assert.strictEqual(T.getOnboard(),null);

console.log('telos-natal: all tests pass');
