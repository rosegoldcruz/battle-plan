import { useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ClipboardList,
  SlidersHorizontal,
  UsersRound,
} from 'lucide-react'
import { PageTitle } from './PageTitle'
import { assets, costs, scenarios, topics, worlds } from './strategy'
import { budgetCents, formatTotal, scenarioTotal } from './draft.mjs'

const steps = ['Shape the pilot', 'Model the budget', 'Record the decision']
function Select({
  label,
  options,
  value,
  change,
  empty = 'Choose an option',
  required = false,
}) {
  return (
    <label>
      {label}
      <select value={value || ''} onChange={(e) => change(e.target.value)}>
        {!required && <option value="">{empty}</option>}
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  )
}

export default function Roundtable({ fields, set }) {
  const [step, setStep] = useState(0)
  const [scenario, setScenario] = useState(0)
  const total = (index) =>
    scenarioTotal(costs.map((_, j) => fields['cost.' + index + '.' + j] || ''))
  const outcome = fields.outcome || 'Open for discussion'
  const icons = [UsersRound, SlidersHorizontal, ClipboardList]
  const Icon = icons[step]
  const panelTitle = useRef(null)
  function showStep(index) {
    setStep(index)
    requestAnimationFrame(() => {
      panelTitle.current?.focus({ preventScroll: true })
      panelTitle.current?.scrollIntoView({ block: 'nearest' })
    })
  }
  return (
    <div className="frame interior">
      <PageTitle title="Roundtable">
        A working session for SNRG Labs, Signature Apps and NGCG. Choose the
        first pilot, price the work and give the next decision an owner.
      </PageTitle>
      <div className="meeting-note">
        <span className="signal" />
        Meeting draft · edits stay in this browser. Share your screen to work
        through the plan together.
      </div>
      <nav className="stepper" aria-label="Meeting steps">
        {steps.map((name, i) => (
          <button
            key={name}
            aria-current={i === step ? 'step' : undefined}
            onClick={() => showStep(i)}
          >
            <span>0{i + 1}</span>
            {name}
          </button>
        ))}
      </nav>
      <div className="meeting-grid">
        <section className="meeting-panel" key={step}>
          <div className="eyebrow">
            <Icon size={16} />
            Meeting agenda · 0{step + 1}
          </div>
          <h2 ref={panelTitle} tabIndex={-1}>
            {steps[step]}
          </h2>
          {step === 0 && (
            <>
              <p>
                Start with one free property and a receiving world. Invite each
                partner to change the brand, offer or route before discussing
                spend.
              </p>
              <div className="two-fields">
                <Select
                  label="Freemium asset"
                  options={assets.map((a) => a.name)}
                  value={fields.asset}
                  change={(v) => set('asset', v)}
                  empty="Choose an asset"
                />
                <Select
                  label="Receiving world"
                  options={worlds.map((w) => w.name)}
                  value={fields.world}
                  change={(v) => set('world', v)}
                  empty="Choose a world"
                />
              </div>
              {topics.map(([id, label, prompt]) => (
                <label key={id}>
                  {label}
                  <textarea
                    rows={2}
                    value={fields[id] || ''}
                    onChange={(e) => set(id, e.target.value)}
                    placeholder={prompt}
                  />
                </label>
              ))}
            </>
          )}
          {step === 1 && (
            <>
              <p>
                Enter proposed costs in US dollars. Compare options before
                asking anyone to authorize spend. Blank lines are unpriced and
                excluded from estimates.
              </p>
              <Select
                required
                label="Budget scenario"
                options={scenarios}
                value={scenarios[scenario]}
                change={(v) => setScenario(scenarios.indexOf(v))}
                empty="Select a scenario"
              />
              <div className="budget">
                {costs.map((name, i) => {
                  const key = 'cost.' + scenario + '.' + i
                  const invalid = Number.isNaN(budgetCents(fields[key] || ''))
                  return (
                    <label key={name}>
                      {name}
                      <span className="money">
                        <span>$</span>
                        <input
                          inputMode="decimal"
                          placeholder="Unpriced"
                          value={fields[key] || ''}
                          aria-invalid={invalid}
                          aria-describedby={invalid ? 'err-' + i : undefined}
                          onChange={(e) => set(key, e.target.value)}
                        />
                      </span>
                      {invalid && (
                        <small className="invalid" id={'err-' + i}>
                          Enter 0–999,999,999 with up to two decimal places,
                          without commas.
                        </small>
                      )}
                    </label>
                  )
                })}
              </div>
              <div className="total">
                <span>Scenario estimate</span>
                <strong>{formatTotal(total(scenario))}</strong>
              </div>
              <label>
                Release condition
                <textarea
                  value={fields['condition.' + scenario] || ''}
                  onChange={(e) => set('condition.' + scenario, e.target.value)}
                  rows={2}
                  placeholder="What evidence and whose approval would release this spend?"
                />
              </label>
            </>
          )}
          {step === 2 && (
            <>
              <p>
                Read the proposal back to the group. A decision to develop a
                pilot still requires a separate funding authorization before
                spend.
              </p>
              <div className="two-fields">
                <Select
                  label="Meeting outcome"
                  options={[
                    'Proceed to commissioning',
                    'Revise the proposal',
                    'Defer the pilot',
                  ]}
                  value={fields.outcome}
                  change={(v) => set('outcome', v)}
                  empty="Open for discussion"
                />
                <Select
                  label="Scenario for review"
                  options={scenarios}
                  value={fields.selectedScenario}
                  change={(v) => set('selectedScenario', v)}
                  empty="No scenario selected"
                />
              </div>
              <label>
                Decision & open questions
                <textarea
                  value={fields.decision || ''}
                  onChange={(e) => set('decision', e.target.value)}
                  rows={3}
                  placeholder="What did the group agree on? Which questions still need an answer?"
                />
              </label>
              <label>
                Next action
                <input
                  value={fields.action || ''}
                  onChange={(e) => set('action', e.target.value)}
                  placeholder="What will the owner deliver?"
                />
              </label>
              <div className="two-fields">
                <label>
                  Accountable owner
                  <input
                    value={fields.accountable || ''}
                    onChange={(e) => set('accountable', e.target.value)}
                    placeholder="Name the person responsible"
                  />
                </label>
                <label>
                  Next review
                  <input
                    type="date"
                    value={fields.review || ''}
                    onChange={(e) => set('review', e.target.value)}
                  />
                </label>
              </div>
              <label>
                Review criteria
                <textarea
                  value={fields.criteria || ''}
                  onChange={(e) => set('criteria', e.target.value)}
                  rows={2}
                  placeholder="Agree on a cost cap, minimum evidence and when to pause."
                />
              </label>
            </>
          )}
          <div className="meeting-controls">
            {step > 0 && (
              <button className="text-link" onClick={() => showStep(step - 1)}>
                <ArrowLeft size={16} />
                Back
              </button>
            )}
            {step < 2 ? (
              <button
                className="button primary"
                onClick={() => showStep(step + 1)}
              >
                {steps[step + 1]}
                <ArrowRight size={16} />
              </button>
            ) : (
              <a className="button primary" href="#execution">
                Open commissioning
                <ArrowRight size={16} />
              </a>
            )}
          </div>
        </section>
        <aside className="meeting-summary">
          <div className="eyebrow">Working record</div>
          <h2>Pilot brief</h2>
          <dl>
            {[
              ['Asset', fields.asset],
              ['Commercial world', fields.world],
              ['Outcome', outcome],
              ['Accountable owner', fields.accountable],
              ['Next action', fields.action],
              ['Next review', fields.review],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value || 'Open'}</dd>
              </div>
            ))}
          </dl>
          <h3>Scenario comparison</h3>
          {scenarios.map((name, i) => (
            <button
              className="scenario-line"
              key={name}
              onClick={() => {
                setScenario(i)
                showStep(1)
              }}
            >
              <span>
                {name}
                {fields.selectedScenario === name && (
                  <small>Selected for review</small>
                )}
              </span>
              <b>{formatTotal(total(i))}</b>
            </button>
          ))}
          <p className="note">
            All amounts are discussion estimates. Funding requires explicit
            partner approval.
          </p>
        </aside>
      </div>
    </div>
  )
}
