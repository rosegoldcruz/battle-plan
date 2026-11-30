import { useEffect, useRef, useState } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BookOpen,
  ChevronDown,
  CircleDot,
  Clapperboard,
  Globe2,
  Layers3,
  Orbit,
  Radio,
  Route,
} from 'lucide-react'
import { assets, curriculum, film, gates, worlds } from './strategy'
import { readDraft, storageKey } from './draft.mjs'
import Roundtable from './Roundtable'
import { PageTitle } from './PageTitle'

const sections = ['Briefing', 'Portfolio', 'Execution', 'Roundtable']
function route() {
  const [page, sub] = window.location.hash.slice(1).split('/')
  return {
    page: sections.some((label) => label.toLowerCase() === page)
      ? page
      : 'briefing',
    sub,
  }
}
function Wordmark() {
  return (
    <span className="wordmark">
      <b>SNRG</b>
      <i>/</i>LABS
    </span>
  )
}
function Go({ href, children, primary = false }) {
  return (
    <a className={primary ? 'button primary' : 'text-link'} href={href}>
      {children}
      <ArrowRight size={17} />
    </a>
  )
}
function Header({ page }) {
  return (
    <header className="topbar">
      <div className="frame bar-inner">
        <a href="#briefing" aria-label="SNRG Labs briefing">
          <Wordmark />
        </a>
        <nav aria-label="Battle plan">
          {sections.map((label) => (
            <a
              key={label}
              href={'#' + label.toLowerCase()}
              aria-current={page === label.toLowerCase() ? 'page' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          className="site-link"
          href="https://snrglabs.com"
          target="_blank"
          rel="noreferrer"
        >
          <Globe2 size={15} />
          <span>snrglabs.com</span>
          <ArrowUpRight size={14} />
        </a>
      </div>
    </header>
  )
}
function Film() {
  return (
    <div className="film">
      {film ? (
        <video
          controls
          preload="metadata"
          poster="/terrain.webp"
          aria-label="Partner briefing film"
        >
          <source src={film.src} />
          <track
            kind="captions"
            src={film.captions}
            srcLang="en"
            label="English"
            default
          />
        </video>
      ) : (
        <div className="film-still">
          <Clapperboard size={23} />
          <div>
            <strong>Mission film</strong>
            <span>Briefing video pending</span>
          </div>
        </div>
      )}
    </div>
  )
}
function Briefing() {
  return (
    <>
      <section className="hero">
        <div className="frame hero-inner">
          <div className="eyebrow">
            <span className="signal" />
            Strategic partner briefing
          </div>
          <h1>
            Commercial
            <br />
            <span>battle plan.</span>
          </h1>
          <p>
            Ten freemium assets. Twelve commercial worlds. A working plan for
            SNRG Labs and its partners to choose the first campaign together.
          </p>
          <div className="actions">
            <Go primary href="#portfolio">
              Explore the portfolio
            </Go>
            <Go href="#roundtable">Open roundtable</Go>
          </div>
        </div>
      </section>
      <div className="stats">
        <div className="frame stat-inner">
          {[
            [worlds.length, 'Public worlds', Orbit],
            [assets.length, 'Freemium assets', Layers3],
            [1, 'Development week', Radio],
          ].map(([value, label, Icon]) => (
            <div className="stat" key={label}>
              <Icon aria-hidden="true" />
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="frame section-space">
        <section className="mandate">
          <div>
            <div className="eyebrow">
              <CircleDot size={14} />
              Partner mandate
            </div>
            <h2>Choose the first campaign.</h2>
            <p>
              SNRG Labs developed ten distinct freemium marketing assets in one
              week. Commercial implementation is still ahead. Which offer earns
              a visitor’s attention, and which team should take the next call?
            </p>
            <p>
              Signature Apps and NGCG are independent strategic partners with
              capital capacity. Branding, audience, distribution and any funding
              decision are open to all three teams.
            </p>
          </div>
          <Film />
        </section>
        <div className="brief-links">
          {[
            [
              Orbit,
              'Portfolio',
              'Explore the worlds and the freemium inventory.',
              '#portfolio',
            ],
            [
              Route,
              'Execution',
              'Commission the visitor journey and plan activation.',
              '#execution',
            ],
            [
              AudioLines,
              'Roundtable',
              'Model spend, record decisions and name owners.',
              '#roundtable',
            ],
          ].map(([Icon, label, desc, href]) => (
            <a href={href} key={label}>
              <Icon />
              <h3>{label}</h3>
              <p>{desc}</p>
              <ArrowUpRight className="link-arrow" size={18} />
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
function Portfolio({ sub }) {
  const isAssets = sub === 'assets'
  const [open, setOpen] = useState('')
  const list = isAssets ? assets : worlds
  return (
    <div className="frame interior">
      <PageTitle title="Portfolio">
        Explore the public destinations and the free properties designed to
        introduce people to them.
      </PageTitle>
      <div className="switcher" aria-label="Portfolio view">
        {[
          ['worlds', 'Commercial worlds', worlds.length],
          ['assets', 'Freemium assets', assets.length],
        ].map(([key, name, count]) => (
          <a
            key={key}
            className={isAssets === (key === 'assets') ? 'selected' : ''}
            aria-current={isAssets === (key === 'assets') ? 'true' : undefined}
            href={'#portfolio/' + key}
          >
            {name} <small>{count}</small>
          </a>
        ))}
      </div>
      <div className="index-layout">
        <aside>
          <div className="eyebrow">
            <Orbit size={15} />
            Portfolio index
          </div>
          <h2>{isAssets ? 'Marketing assets' : 'Public worlds'}</h2>
          <p>
            {isAssets
              ? 'Developed in one week. The offers, delivery paths and campaign handoffs still need commissioning. Open an asset for a question to bring to the meeting.'
              : 'The twelve destinations listed by SNRG Labs include products, services, education and two independent strategic partners. Open a world to inspect its role.'}
          </p>
          <a
            className="text-link"
            href="https://www.snrglabs.com"
            target="_blank"
            rel="noreferrer"
          >
            Public directory <ArrowUpRight size={16} />
          </a>
        </aside>
        <div className="index">
          {list.map((item, i) => {
            const expanded = open === item.name
            return (
              <article
                className={'index-row ' + (expanded ? 'expanded' : '')}
                key={item.name}
              >
                <button
                  className="item-head"
                  aria-expanded={expanded}
                  aria-controls={'item-' + i}
                  onClick={() => setOpen(expanded ? '' : item.name)}
                >
                  <span className="number">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <strong>{item.name}</strong>
                  <small>{isAssets ? 'Freemium' : item.kind}</small>
                  <ChevronDown size={17} />
                </button>
                <div className="item-body" id={'item-' + i} hidden={!expanded}>
                  {isAssets ? (
                    <>
                      <div className="eyebrow">Partner discussion</div>
                      <p>{item.prompt}</p>
                      <Go href="#roundtable">Discuss a pilot</Go>
                    </>
                  ) : (
                    <>
                      <p>{item.detail}</p>
                      <a
                        className="text-link"
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Visit {item.name}
                        <ArrowUpRight size={15} />
                      </a>
                    </>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
function Execution({ fields, set }) {
  const [open, setOpen] = useState(0)
  const tasks = gates.flatMap((g) => g.tasks)
  const checked = tasks.filter(([id]) => fields['check.' + id] === 'yes').length
  return (
    <div className="frame interior">
      <PageTitle title="Execution">
        Take one offer from a working asset to an accountable campaign. Use this
        punch list for the pilot selected at the roundtable.
      </PageTitle>
      <div className="index-layout">
        <aside>
          <div className="eyebrow">
            <Route size={15} />
            Commercial commissioning
          </div>
          <h2>Launch sequence</h2>
          <p>
            Walk the full path with the receiving team before opening
            distribution. Assign an owner and review date at each stage.
          </p>
          <div className="completion">
            <strong>
              {checked} / {tasks.length}
            </strong>
            <span>checks recorded in this draft</span>
            <progress
              value={checked}
              max={tasks.length}
              aria-label="Draft checklist completion"
            />
          </div>
          <Go href="#roundtable">Open pilot decisions</Go>
        </aside>
        <div className="gates">
          {gates.map((gate, i) => (
            <article
              className={'gate ' + (open === i ? 'expanded' : '')}
              key={gate.title}
            >
              <button
                className="item-head"
                aria-expanded={open === i}
                aria-controls={'gate-' + i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span className="number">0{i + 1}</span>
                <strong>{gate.title}</strong>
                <ChevronDown size={19} />
              </button>
              <div className="gate-body" hidden={open !== i} id={'gate-' + i}>
                <p>{gate.description}</p>
                {gate.tasks.map(([id, label, detail]) => (
                  <label className="task" key={id}>
                    <input
                      type="checkbox"
                      checked={fields['check.' + id] === 'yes'}
                      onChange={(e) =>
                        set('check.' + id, e.target.checked ? 'yes' : '')
                      }
                    />
                    <span>
                      <b>{label}</b>
                      <small>{detail}</small>
                    </span>
                  </label>
                ))}
                <div className="two-fields">
                  <label>
                    Stage owner
                    <input
                      value={fields['owner.' + i] || ''}
                      onChange={(e) => set('owner.' + i, e.target.value)}
                      placeholder="Assign a person"
                    />
                  </label>
                  <label>
                    Review date
                    <input
                      type="date"
                      value={fields['due.' + i] || ''}
                      onChange={(e) => set('due.' + i, e.target.value)}
                    />
                  </label>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <section className="journey">
        <div className="eyebrow">
          <ArrowDownRight size={15} />
          Example campaign
        </div>
        <h2>A cabinet buyer’s path</h2>
        <div className="path">
          {[
            [
              'Discover',
              'A multifamily builder finds a cabinet bid checklist.',
            ],
            [
              'Use the offer',
              'They compare scope, finishes and delivery needs.',
            ],
            [
              'Request help',
              'They ask for a quote review and provide the project and bid date.',
            ],
            [
              'Confirm fit',
              'Vulpine accepts the inquiry and records the next step.',
            ],
          ].map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <p className="note">
          Proposed pilot journey. The group can choose another audience, offer
          or receiving world.
        </p>
      </section>
      <section className="academy">
        <div className="eyebrow">
          <BookOpen size={15} />
          AEON methodology
        </div>
        <h2>The full-stack operator</h2>
        <p>
          Daniel Cruz is developing a book that teaches beginners to direct AI
          and operate what they build. The manuscript and curriculum are in
          development. A proposed first field test is to have a new operator
          commission a real asset using the instructions alone.
        </p>
        <div className="curriculum">
          {curriculum.map(([title, detail]) => (
            <details key={title}>
              <summary>
                {title}
                <ChevronDown size={16} />
              </summary>
              <p>{detail}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}

export default function BattlePlan() {
  const [{ page, sub }, navigate] = useState(route)
  const [fields, update] = useState(() => {
    try {
      return readDraft(window.localStorage)
    } catch {
      return {}
    }
  })
  const [saveError, setSaveError] = useState(false)
  const main = useRef(null)
  useEffect(() => {
    const onRoute = () => {
      navigate(route())
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', onRoute)
    return () => window.removeEventListener('hashchange', onRoute)
  }, [])
  useEffect(() => {
    document.title =
      sections.find((s) => s.toLowerCase() === page) +
      ' · SNRG Labs Battle Plan'
  }, [page])
  useEffect(() => {
    function syncDraft(event) {
      if (event.key === storageKey || event.key === null) {
        try {
          update(readDraft(window.localStorage))
        } catch {
          setSaveError(true)
        }
      }
    }
    window.addEventListener('storage', syncDraft)
    return () => window.removeEventListener('storage', syncDraft)
  }, [])
  function set(key, value) {
    let next = { ...fields, [key]: value }
    try {
      next = {
        ...readDraft(window.localStorage),
        ...(saveError ? fields : {}),
        [key]: value,
      }
      window.localStorage.setItem(
        storageKey,
        JSON.stringify({ version: 1, fields: next }),
      )
      setSaveError(false)
    } catch {
      setSaveError(true)
    }
    update(next)
  }
  return (
    <>
      <a
        className="skip"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault()
          main.current?.focus()
        }}
      >
        Skip to content
      </a>
      <Header page={page} />
      <main id="main-content" ref={main} tabIndex={-1}>
        {page === 'briefing' ? (
          <Briefing />
        ) : page === 'portfolio' ? (
          <Portfolio sub={sub} />
        ) : page === 'execution' ? (
          <Execution fields={fields} set={set} />
        ) : (
          <Roundtable fields={fields} set={set} />
        )}
      </main>
      <footer className="frame">
        <Wordmark />
        <span>Strategic partner battle plan</span>
        {(page === 'execution' || page === 'roundtable') && (
          <small role="status">
            {saveError
              ? 'Storage unavailable · edits last for this session only'
              : 'Draft saves on this browser only'}
          </small>
        )}
      </footer>
      {saveError && (page === 'execution' || page === 'roundtable') && (
        <div className="save-error" role="status">
          Browser storage unavailable. Edits last for this session only.
        </div>
      )}
    </>
  )
}
