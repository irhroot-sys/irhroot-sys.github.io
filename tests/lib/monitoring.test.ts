import { describe, expect, it } from 'vitest';
import { beforeSend, monitoringConfig, scrubText, scrubUrl } from '../../src/lib/monitoring.js';

const live = { version: 'abc123', hostname: 'aalkc.com', navigator: {} };

describe('monitoringConfig', () => {
  it('sends to US5 without cookies, replay or a visitor identifier', () => {
    expect(monitoringConfig(live)).toMatchObject({
      site: 'us5.datadoghq.com', service: 'aalkc-website', env: 'production', version: 'abc123',
      sessionPersistence: 'memory', trackAnonymousUser: false, sessionReplaySampleRate: 0, telemetrySampleRate: 0,
      defaultPrivacyLevel: 'mask-user-input',
    });
  });

  it.each([
    ['another host', { ...live, hostname: '127.0.0.1' }],
    ['a look-alike host', { ...live, hostname: 'aalkc.com.example.org' }],
    ['an automated browser', { ...live, navigator: { webdriver: true } }],
    ['a visitor who has opted out', { ...live, navigator: { globalPrivacyControl: true } }],
  ])('stays off for %s', (_name, input) => {
    expect(monitoringConfig(input)).toBeNull();
  });
});

describe('scrubbing', () => {
  it.each([
    ['Write to sale@aalkc.com now', 'Write to [email] now'],
    ['Call +966 55 123 4567', 'Call [phone]'],
    ['اتصل على ٠٥٥١٢٣٤٥٦٧', 'اتصل على [phone]'],
    ['at https://aalkc.com/assets/index-4YcnT-Ew.js:49:88210', 'at https://aalkc.com/assets/index-4YcnT-Ew.js:49:88210'],
    ['at start (https://aalkc.com/contact?name=Sami:12:5)', 'at start (https://aalkc.com/contact:12:5)'],
    ['Commercial Registration, 12.5 tonnes, since 2017', 'Commercial Registration, 12.5 tonnes, since 2017'],
  ])('text: %s', (input, expected) => {
    expect(scrubText(input)).toBe(expected);
  });

  it.each([
    ['https://aalkc.com/contact?email=a@b.com&utm_source=google#form', 'https://aalkc.com/contact?utm_source=google'],
    ['https://aalkc.com/ar/services', 'https://aalkc.com/ar/services'],
    ['https://www.google.com/search?q=private', 'https://www.google.com/search'],
  ])('url: %s', (input, expected) => {
    expect(scrubUrl(input)).toBe(expected);
  });
});

describe('beforeSend', () => {
  it('cleans every field a visitor detail could reach', () => {
    const event = {
      type: 'error',
      view: { url: 'https://aalkc.com/?phone=0551234567', referrer: 'https://example.com/?id=7' },
      error: { message: 'bad a@b.com', stack: 'Error: bad a@b.com\n at x', resource: { url: 'https://aalkc.com/api/quotes?x=1' } },
    };
    expect(beforeSend(event)).toBe(true);
    expect(event).toEqual({
      type: 'error',
      view: { url: 'https://aalkc.com/', referrer: 'https://example.com/' },
      error: { message: 'bad [email]', stack: 'Error: bad [email]\n at x', resource: { url: 'https://aalkc.com/api/quotes' } },
    });
  });

  it('cleans addresses nested in the script list of a slow task', () => {
    const event = {
      type: 'long_task',
      version: '0123456789abcdef',
      view: { url: 'https://aalkc.com/', referrer: '' },
      long_task: { duration: 80, scripts: [{ source_url: 'https://aalkc.com/?email=a@b.com', invoker: 'https://aalkc.com/?email=a@b.com' }] },
    };
    expect(beforeSend(event)).toBe(true);
    expect(event.long_task.scripts).toEqual([{ source_url: 'https://aalkc.com/', invoker: 'https://aalkc.com/' }]);
    expect(event.version).toBe('0123456789abcdef');
  });

  it('drops errors thrown by browser extensions', () => {
    expect(beforeSend({ type: 'error', view: { url: '' }, error: { message: 'x', stack: 'at chrome-extension://abc/x.js' } })).toBe(false);
  });
});
