const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../assets/language.js'), 'utf8');

function visit({route = '/', page = 'home', lang = 'en', languages = ['en-US'], stored = null, blocked = false} = {}) {
    let redirected;
    let preference = stored;
    const context = {
        URL,
        navigator: {languages, language: languages[0]},
        window: {location: {href: 'https://lunakeep.github.io' + route, replace(url) { redirected = url; }}},
        document: {documentElement: {lang, dataset: {page}}, addEventListener() {}},
        localStorage: {
            getItem() { if (blocked) throw Error('Storage blocked'); return preference; },
            setItem(key, value) { if (blocked) throw Error('Storage blocked'); preference = value; }
        }
    };
    vm.runInNewContext(source, context);
    return {redirected, preference};
}

for (const locale of ['zh-Hant', 'zh-Hant-TW', 'zh-TW', 'zh-HK', 'zh-MO', 'ZH-hant']) {
    test(`Traditional Chinese browser ${locale} enters Chinese`, () => {
        assert.equal(visit({languages: [locale]}).redirected, 'https://lunakeep.github.io/zh/');
    });
}
for (const languages of [['en-US'], ['fr-FR'], ['zh-CN'], ['zh-Hans-TW'], ['zh'], ['en-AU', 'zh-TW']]) {
    test(`${languages.join(', ')} defaults to English`, () => assert.equal(visit({languages}).redirected, undefined));
}
test('Preferred supported locale ordering is respected', () => {
    assert.equal(visit({languages: ['fr-FR', 'zh-TW', 'en-US']}).redirected, 'https://lunakeep.github.io/zh/');
});
test('Manual English overrides browser Chinese and stored Chinese', () => {
    assert.deepEqual(visit({route: '/?lang=en', languages: ['zh-TW'], stored: 'zh-Hant'}), {redirected: undefined, preference: 'en'});
});
test('Stored manual choice overrides browser detection', () => {
    assert.equal(visit({languages: ['zh-TW'], stored: 'en'}).redirected, undefined);
    assert.equal(visit({stored: 'zh-Hant'}).redirected, 'https://lunakeep.github.io/zh/');
});
test('Explicit Chinese deep link remains Chinese despite saved English', () => {
    assert.equal(visit({route: '/zh/support/', page: 'support', lang: 'zh-Hant', stored: 'en'}).redirected, undefined);
});
test('Legacy fragment selects matching Chinese policy and preserves query parameters', () => {
    assert.equal(visit({route: '/privacy/?source=app#zh', page: 'privacy', stored: 'en'}).redirected, 'https://lunakeep.github.io/zh/privacy/?source=app');
});
test('Explicit choice wins over legacy fragment', () => {
    assert.equal(visit({route: '/support/?lang=en#zh', page: 'support', languages: ['zh-TW']}).redirected, 'https://lunakeep.github.io/support/?lang=en');
});
test('Auto-routing preserves unrelated fragments and parameters', () => {
    assert.equal(visit({route: '/?source=app#app-preview', languages: ['zh-Hant']}).redirected, 'https://lunakeep.github.io/zh/?source=app#app-preview');
});
test('Blocked storage does not prevent explicit English selection', () => {
    assert.equal(visit({route: '/?lang=en', languages: ['zh-TW'], blocked: true}).redirected, undefined);
});
test('Invalid preferences cannot become redirect targets', () => {
    assert.equal(visit({route: '/?lang=https://example.com', stored: 'arbitrary'}).redirected, undefined);
});
test('Auto-routing never stores a language preference', () => {
    assert.equal(visit({languages: ['zh-TW']}).preference, null);
});
test('A redirected page settles without another redirect', () => {
    const first = visit({route: '/support/?source=app#zh', page: 'support'});
    assert(first.redirected);
    const target = new URL(first.redirected);
    assert.equal(visit({route: target.pathname + target.search + target.hash, page: 'support', lang: 'zh-Hant'}).redirected, undefined);
});
