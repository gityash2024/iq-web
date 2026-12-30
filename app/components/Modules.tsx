'use client';
import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpDown,
  Check,
  FileCheck,
  Database,
  Network,
  Hospital,
  ArrowLeftRight,
} from 'lucide-react';
import { solutions } from '../data/site';
import { MriWorklistCard } from './Workspace';
import { productIcons } from './Visuals';
function Decision() {
  const [action, setAction] = useState('');
  const [draft, setDraft] = useState('Pulmonary nodule, right upper lobe, 8 mm.');
  return (
    <>
      <h3>Review a finding</h3>
      <div className="finding">
        <strong>Pulmonary nodule</strong>
        <p>Right upper lobe · 8 mm · Solid</p>
      </div>
      <div className="filters">
        {['Accept', 'Modify', 'Dismiss'].map((a) => (
          <button
            key={a}
            disabled={a === 'Accept' && !draft.trim()}
            aria-pressed={action === a}
            onClick={() => setAction(a)}
          >
            {a}
          </button>
        ))}
      </div>
      {action === 'Modify' ? (
        <label>
          Illustrative draft
          <textarea aria-label="Edit finding" value={draft} onChange={(e) => setDraft(e.target.value)} />
          {!draft.trim() && <small>Enter a finding to accept the draft.</small>}
        </label>
      ) : (
        <p role="status">
          {action ? (
            action === 'Dismiss' ? (
              'Removed from the example draft.'
            ) : (
              <>
                <strong>Draft for sign-off</strong>
                <br />
                {draft}
              </>
            )
          ) : (
            'Choose how to handle the draft suggestion.'
          )}
        </p>
      )}
    </>
  );
}
function Queue() {
  const [sort, setSort] = useState(true);
  const rows = [
    ['Illustrative', 'CT head', 'Review'],
    ['Illustrative', 'Chest X-ray', 'Review'],
    ['Illustrative', 'Brain MRI', 'Review'],
    ['Illustrative', 'Abdominal US', 'Review'],
  ];
  return (
    <>
      <h3>Radiology worklist</h3>
      <button className="more" onClick={() => setSort(!sort)}>
        Sort by {sort ? 'exam' : 'priority'}
        <ArrowUpDown />
      </button>
      {(sort ? rows : rows.sort((a, b) => a[1].localeCompare(b[1]))).map(([level, title, score]) => (
        <div className="work-row" key={title}>
          <span data-level={level}>{level}</span>
          <strong>{title}</strong>
          <small>{score}</small>
        </div>
      ))}
    </>
  );
}
function ModuleArt({ index }: { index: number }) {
  if (!index) return <MriWorklistCard />;
  return (
    <div className="demo-art">
      <small>Illustrative example · {solutions[index].tag}</small>
      {index === 1 ? (
        <Decision />
      ) : index === 2 ? (
        <Queue />
      ) : index === 3 ? (
        <>
          <h3>Lesion volume</h3>
          <div className="graph">
            <div>
              8.4 cm³
              <i />
              Baseline
            </div>
            <ArrowRight />
            <div>
              2.1 cm³
              <i />
              12 months
            </div>
          </div>
          <p>75% reduction in measured volume</p>
        </>
      ) : index === 4 ? (
        <>
          <h3>
            Report draft <FileCheck />
          </h3>
          <p>
            <b>Findings</b>
          </p>
          <p>
            Non-contrast CT of the head demonstrates a <mark>hyperdense focus</mark> in the right basal
            ganglia, measuring <mark>2.1 × 1.8 cm</mark>.
          </p>
          <p>
            <b>Impression</b>
          </p>
          <p>
            Findings consistent with acute right basal ganglia hemorrhage. Clinical correlation
            recommended.
          </p>
          <small>Awaiting clinician sign-off</small>
        </>
      ) : (
        <>
          <h3>Imaging data exchange</h3>
          <div className="protocols">
            <div>
              <Database />
              PACS
            </div>
            <ArrowLeftRight />
            <div>
              <Network />
              iQ
            </div>
            <ArrowLeftRight />
            <div>
              <Hospital />
              EHR
            </div>
          </div>
          <p>DICOM SR · HL7 FHIR · SSO / SAML</p>
        </>
      )}
    </div>
  );
}
export function Modules() {
  return (
    <div className="wrap modules">
      {solutions.map((s, index) => {
        const I = productIcons[index];
        return (
          <section key={s.number} className="pair module" id={'solution-' + s.number}>
            <div className="reveal">
              <div className="module-num">
                <I />
                {s.number} / 06
              </div>
              <h2>{s.cardTitle}</h2>
              <p>{s.description}</p>
              <ul className="checks">
                {s.bullets.map((b) => (
                  <li key={b}>
                    <Check />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="module-art reveal">
              <ModuleArt index={index} />
            </div>
          </section>
        );
      })}
    </div>
  );
}
