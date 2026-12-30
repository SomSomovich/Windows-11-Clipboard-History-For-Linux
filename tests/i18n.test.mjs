import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import ts from 'typescript'

const source = readFileSync(new URL('../src/i18n/messages.ts', import.meta.url), 'utf8')
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText
const { resolveLanguage, translate, formatAge, formatInterval } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`)

test('Language preferences support Russian, English, and the system language', () => {
  assert.equal(resolveLanguage('system', 'ru-RU'), 'ru')
  assert.equal(resolveLanguage(undefined, 'ru_RU'), 'ru')
  assert.equal(resolveLanguage('system', 'de-DE'), 'en')
  assert.equal(resolveLanguage('en', 'ru-RU'), 'en')
  assert.equal(resolveLanguage('ru', 'en-US'), 'ru')
})
test('Translations preserve unknown content and English captions', () => {
  assert.equal(translate('ru', 'Clipboard'), 'Буфер обмена')
  assert.equal(translate('en', 'Clipboard'), 'Clipboard')
  for (const text of ['https://example.com', 'unknown text', 'constructor', '__proto__']) {
    assert.equal(translate('ru', text), text)
  }
})
test('Relative timestamps and auto-delete intervals are formatted correctly', () => {
  const now = new Date('2026-02-01T10:00:00Z').getTime()
  assert.equal(formatAge('ru', '2026-02-01T09:59:55Z', now), 'Только что')
  assert.equal(formatAge('ru', '2026-02-01T09:50:00Z', now), '10 мин назад')
  assert.equal(formatAge('en', '2026-02-01T08:00:00Z', now), '2h ago')
  assert.equal(formatInterval('ru', 1, 'days'), '1 день')
  assert.equal(formatInterval('ru', 2, 'days'), '2 дня')
  assert.equal(formatInterval('ru', 11, 'days'), '11 дней')
  assert.equal(formatInterval('ru', 21, 'weeks'), '21 неделю')
})
test('All supported emoji have Russian CLDR annotations', () => {
  const russian = JSON.parse(readFileSync(new URL('../src/data/emoji-ru.json', import.meta.url), 'utf8'))
  const english = JSON.parse(readFileSync(new URL('../node_modules/emojilib/dist/emoji-en-US.json', import.meta.url), 'utf8'))
  for (const char of Object.keys(english)) assert.ok(russian[char]?.[0], `Missing ${char}`)
  assert.ok(russian['🐱'].join(' ').includes('кош'))
})
