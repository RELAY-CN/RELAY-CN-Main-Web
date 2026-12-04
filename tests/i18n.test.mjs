import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import 'vue';

let moduleId = 0;
const loadI18n = async () => (await import(`../src/i18n.js?test=${moduleId++}`)).useI18n();

afterEach(() => {
  delete globalThis.window;
  delete globalThis.document;
});

function storage(stored = 'zh') {
  const writes = [];
  globalThis.window = { localStorage: {
    getItem: () => stored,
    setItem: (key, value) => writes.push([key, value]),
  } };
  globalThis.document = { documentElement: { lang: '' } };
  return writes;
}

test('合法语言同步翻译、文档与持久化状态', async () => {
  const writes = storage('en');
  const i18n = await loadI18n();
  assert.equal(i18n.locale.value, 'en');
  assert.equal(i18n.isEnglish.value, true);
  assert.equal(document.documentElement.lang, 'en');
  assert.equal(i18n.t('nav.about'), 'About');
  i18n.toggleLocale();
  assert.equal(i18n.locale.value, 'zh');
  assert.equal(i18n.t('nav.about'), '关于我们');
  assert.equal(document.documentElement.lang, 'zh');
  assert.deepEqual(writes, [['relay-cn-locale', 'zh']]);
});

test('拒绝原型属性名与非字符串输入且不写入任何状态', async () => {
  const writes = storage('en');
  const i18n = await loadI18n();
  for (const value of ['constructor', 'toString', '__proto__', '', 'fr', ['en'], null, {}, undefined]) {
    i18n.setLocale(value);
    assert.equal(i18n.locale.value, 'en');
    assert.equal(i18n.isEnglish.value, true);
    assert.equal(document.documentElement.lang, 'en');
    assert.equal(i18n.t('nav.about'), 'About');
  }
  assert.deepEqual(writes, []);
});

test('缺失翻译返回键名且不读取继承属性', async () => {
  storage();
  const { t } = await loadI18n();
  for (const key of ['missing.key', 'nav.toString', '__proto__.constructor', 'constructor']) {
    assert.equal(t(key), key);
  }
});

for (const failure of ['getter', 'getItem', 'setItem']) {
  test(`localStorage ${failure} 抛错时仍可使用内存语言`, async () => {
    storage();
    const fail = () => { throw new Error('storage denied'); };
    if (failure === 'getter') Object.defineProperty(window, 'localStorage', { get: fail });
    else window.localStorage[failure] = fail;
    const i18n = await loadI18n();
    assert.equal(i18n.locale.value, 'zh');
    i18n.setLocale('en');
    assert.equal(i18n.locale.value, 'en');
    assert.equal(document.documentElement.lang, 'en');
    assert.equal(i18n.t('nav.about'), 'About');
  });
}

test('无浏览器环境与无效存储值使用中文默认值', async () => {
  assert.equal((await loadI18n()).locale.value, 'zh');
  for (const value of ['constructor', ['en'], 'fr', null]) {
    storage(value);
    assert.equal((await loadI18n()).locale.value, 'zh');
    assert.equal(document.documentElement.lang, 'zh');
  }
});
