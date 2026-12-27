import { Icon } from './Icon'
import { words } from './words'
import { pages } from './pages'
import type { Language } from './content'
export function Demo({ language }: { language: Language }) {
  const d = words[language],
    p = pages[language]
  const names = [d.one, d.two, d.three, d.four, d.five, d.six]
  return (
    <div id="demo">
      <div className="frame">
        <div className="window">
          <div className="bar" aria-hidden="true">
            <div className="tab">
              <Icon name="folder" />
              {d.album}
              <Icon name="close" />
            </div>
            ＋
            <div className="controls">
              <Icon name="min" />
              <Icon name="box" />
              <Icon name="close" />
            </div>
          </div>
          <div className="tools">
            <Icon name="back" />
            <Icon name="arrow" />
            <Icon name="up" />
            <Icon name="refresh" />
            <div>
              <Icon name="cloud" />
              MirrorPulse <Icon name="right" />
              {d.space}
              <Icon name="right" />
              {d.album}
            </div>
            <div className="search">
              {d.album}
              <Icon name="search" />
            </div>
          </div>
          <div className="layout">
            <div className="side" aria-hidden="true">
              <span>
                <Icon name="home" />
                {p.home}
              </span>
              <span>
                <Icon name="image" />
                {d.gallery}
              </span>
              <span>
                <Icon name="cloud" />
                MirrorPulse
              </span>
              <hr />
              <span className="active">
                <Icon name="folder" />
                {d.album}
              </span>
              <span>
                <Icon name="desktop" />
                {d.desktop}
              </span>
              <span>
                <Icon name="down" />
                {p.download}
              </span>
              <span>
                <Icon name="file" />
                {p.start}
              </span>
            </div>
            <div className="files">
              <div className="heads">
                {d.name}
                <span>{d.status}</span>
                <span>{d.size}</span>
              </div>
              <div id="rows">
                {names.map((name, i) => (
                  <button
                    key={name}
                    type="button"
                    disabled
                    aria-pressed={i === 0}
                    className="item"
                    data-local={i % 2 === 1}
                    data-n={i}
                  >
                    <span>
                      <Icon name={i === 3 ? 'play' : 'image'} />
                      <bdi>
                        {name}.{i === 3 ? 'mp4' : 'jpg'}
                      </bdi>
                    </span>
                    <span className="cloud" role="img" aria-label={d.online}>
                      <Icon name="cloud" />
                    </span>
                    <span className="local" role="img" aria-label={d.offline}>
                      <Icon name="check" />
                    </span>
                    <small dir="ltr">
                      {[4.8, 3.2, 5.1, 128, 6.7, 2.9][i]} MB
                    </small>
                  </button>
                ))}
              </div>
            </div>
            <aside>
              <canvas id="art" width="660" height="400" aria-hidden="true" />
              <strong id="filename">
                <bdi>{d.one}.jpg</bdi>
              </strong>
              <div
                className="desc"
                id="state"
                aria-live="polite"
                data-online={d.online}
                data-offline={d.offline}
                data-transfer={d.transfer}
              >
                {d.online}
              </div>
              <button
                className="btn mini enhanced"
                id="save"
                data-pin={d.pin}
                data-free={d.free}
              >
                {d.pin}
              </button>
            </aside>
          </div>
          <div className="status">
            <span>{d.selected} · 1 / 6</span>
            <span>
              <i />
              {d.space}
            </span>
          </div>
        </div>
      </div>
      <p className="note enhanced">{d.hint}</p>
    </div>
  )
}
