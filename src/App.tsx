import { useState } from 'react';
import { arrangements, contact, filmContest } from './content';
import scoreImage from './assets/musescore-image.png';

const brand = import.meta.env.BASE_URL + 'favicon.svg';

function VideoEntry({ entry }: { entry: (typeof filmContest.entries)[number] }) {
  const [playing, setPlaying] = useState(false);
  return (
    <article className="entry">
      <div className="entry-header">
        <h3>{entry.title}</h3>
        <a href={'https://www.youtube.com/watch?v=' + entry.videoId} target="_blank" rel="noreferrer">YouTube</a>
      </div>
      <div className="video-frame">
        {playing ? (
          <iframe
            src={'https://www.youtube-nocookie.com/embed/' + entry.videoId + '?autoplay=1'}
            title={filmContest.title + ' — ' + entry.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" className={'video-poster ' + (entry.title === 'Animation' ? 'animation' : 'live-action')} onClick={() => setPlaying(true)} aria-label={'Play ' + entry.title + ' film-scoring entry'}>
            <span className="play-icon" aria-hidden="true" />
            <span>Play {entry.title.toLowerCase()} entry</span>
          </button>
        )}
      </div>
      <p className="caption">{entry.description}</p>
    </article>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <a href="#top" className="brand" aria-label="Carlo Barone, home">
          <img src={brand} alt="" width="44" height="44" />
          <span>Carlo Barone<span className="brand-sub">Creative portfolio</span></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#film-scoring">Film scoring</a>
          <a href="#arrangements">Arrangements</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Composition · Arrangements · Sound design</p>
            <h1 id="hero-title">Music,<br /><em>in motion.</em></h1>
            <p className="intro">I’m Carlo Barone. My creative work explores the relationships between sound, timing and storytelling — from writing music for film to compositions and arrangements across genres.</p>
            <a className="button" href="#film-scoring">Explore my work <span aria-hidden="true">↓</span></a>
          </div>
          <figure className="hero-image">
            <img src={scoreImage} alt="Sheet-music artwork from Carlo's MuseScore portfolio" width="512" height="512" fetchPriority="high" />
            <figcaption>Music &amp; arrangements</figcaption>
          </figure>
        </section>

        <section id="film-scoring" className="film-section" aria-labelledby="film-title">
          <div className="wrap">
            <div className="section-lead">
              <div>
                <p className="eyebrow">Film scoring · {filmContest.year}</p>
                <h2 id="film-title">{filmContest.title}</h2>
              </div>
              <p>Two original scoring entries exploring how composition, sound, and timing can support very different kinds of moving image.</p>
            </div>
            <dl className="facts">
              <div><dt>Role</dt><dd>{filmContest.role}</dd></div>
              <div><dt>Format</dt><dd>{filmContest.format}</dd></div>
              <div><dt>Focus</dt><dd>{filmContest.focus}</dd></div>
            </dl>
            <div className="film-intro">
              <h3>Writing for picture means listening to what the image needs.</h3>
              <p>This project brings together two original entries — one animation and one live-action extract. Timing, atmosphere, musical structure and sound design become tools for supporting a visual narrative.</p>
            </div>
            <div className="entries">
              {filmContest.entries.map(entry => <VideoEntry key={entry.videoId} entry={entry} />)}
            </div>
            <div className="film-reflection">
              <h3>Different images, different musical decisions.</h3>
              <div>
                <p>Putting both entries together makes the contrast part of the project: the same core craft — composition for picture — has to adapt to different pacing, tone and visual language.</p>
                <p>That adaptability is useful to my wider design practice too: rhythm, emphasis, atmosphere and timing all shape how an experience is perceived.</p>
                <a className="text-link" href={filmContest.originalUrl} target="_blank" rel="noreferrer">Original project page</a>
              </div>
            </div>
          </div>
        </section>

        <section id="arrangements" className="arrangements wrap" aria-labelledby="arrangements-title">
          <div>
            <p className="eyebrow">MuseScore · {arrangements.dates}</p>
            <h2 id="arrangements-title">{arrangements.title}</h2>
          </div>
          <div>
            <p>{arrangements.description}</p>
            <a className="button" href={arrangements.url} target="_blank" rel="noreferrer">Explore my scores <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div className="wrap contact-inner">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 id="contact-title">Let’s make something.</h2>
            </div>
            <a className="button" href={'mailto:' + contact.email}>Get in touch</a>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} Carlo Barone</span>
        <div className="portfolio-links" aria-label="Other portfolios">
          <a href={contact.design}>Design &amp; engineering</a>
          <a href={contact.events}>Events &amp; coordination</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
