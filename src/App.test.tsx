import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import { arrangements, contact, filmContest } from './content';

describe('creative portfolio', () => {
  const page = renderToStaticMarkup(<App />);
  it('retains the two original film scores and their credits', () => {
    expect(page).toContain(filmContest.title);
    for (const entry of filmContest.entries) {
      expect(page).toContain('https://www.youtube.com/watch?v=' + entry.videoId);
      expect(page).toContain(entry.description);
    }
    expect(page).toContain(filmContest.originalUrl);
    expect(page).not.toContain('<iframe');
  });
  it('links to the existing MuseScore catalogue', () => {
    expect(page).toContain(arrangements.title);
    expect(page).toContain(arrangements.url);
  });
  it('uses the portrait favicon and valid section links', () => {
    expect(page).toContain('/creative-portfolio/favicon.svg');
    for (const id of ['top', 'main', 'film-scoring', 'arrangements', 'contact']) {
      expect(page).toContain('id="' + id + '"');
      expect(page).toContain('href="#' + id + '"');
    }
    expect(page).toContain('mailto:' + contact.email);
    expect(page).toContain(contact.design);
    expect(page).toContain(contact.events);
  });
});
