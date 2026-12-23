import { Fragment, useRef, useState, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'
import logo from './assets/vsrepository.webp'
import { Code } from './Code'
import { CopyButton } from './CopyButton'
import { packages } from './data'
import { useDownloads } from './downloads'
import {
  describe,
  fields,
  filtersFor,
  operations,
  stacks,
  type Condition,
  type Field,
  type Joiner,
  type Operation,
  type Stack,
} from './method'

type Option = { value: string; label: string }

function Choice(props: {
  legend: string
  name: string
  options: Option[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <fieldset className="choice">
      <legend>{props.legend}</legend>
      <div className="choice-options">
        {props.options.map((o) => (
          <label key={o.value}>
            <input
              type="radio"
              name={props.name}
              checked={props.value === o.value}
              onChange={() => props.onChange(o.value)}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

const fieldNames = Object.keys(fields) as Field[]

const plain = (keys: string[]) => keys.map((k) => ({ value: k, label: k }))

export function VSRepository() {
  const [operation, setOperation] = useState<Operation>('findBy')
  const [conditions, setConditions] = useState<Condition[]>([
    { joiner: 'And', field: 'Name', filter: 'Contains' },
    { joiner: 'Or', field: 'Email', filter: 'EndsWith' },
  ])
  const [stack, setStack] = useState<Stack>('prisma')
  const downloads = useDownloads()
  const pieces = useRef<HTMLDivElement>(null)

  const method = describe(operation, conditions)
  const { install, code } = stacks[stack]
  const joiners = conditions.slice(1).map((c) => c.joiner)
  const mixed = joiners.includes('And') && joiners.includes('Or')
  const freeField = fieldNames.find((f) => !conditions.some((c) => c.field === f))

  function change(index: number, patch: Partial<Condition>) {
    setConditions(conditions.map((c, i) => (i === index ? { ...c, ...patch } : c)))
  }

  // Cada campo aparece uma vez só: no vsrepo, repetir um campo com And descarta a primeira condição.
  // Escolher um campo já usado troca as duas condições de lugar.
  function changeField(index: number, field: Field) {
    const current = conditions[index]
    const other = conditions.findIndex((c) => c.field === field)
    if (other === -1) {
      change(index, { field, filter: current.filter in filtersFor(field) ? current.filter : '' })
      return
    }
    setConditions(
      conditions.map((c, i) => {
        const source = i === index ? conditions[other] : i === other ? current : c
        return { ...source, joiner: c.joiner }
      }),
    )
  }

  function add(field: Field) {
    flushSync(() => setConditions([...conditions, { joiner: 'And', field, filter: '' }]))
    pieces.current?.querySelector<HTMLElement>(`[name="joiner-${conditions.length}"]:checked`)?.focus()
  }

  function remove(index: number) {
    flushSync(() => setConditions(conditions.filter((_, i) => i !== index)))
    pieces.current?.querySelector<HTMLElement>('.add')?.focus()
  }

  return (
    <section id="vsrepository" className="vs" aria-labelledby="vs-title">
      <div className="wrap vs-intro">
        <div>
          <h2 id="vs-title">VSRepository</h2>
          <p className="vs-lead">
            Criei uma biblioteca de código aberto em que o nome do método já é a consulta. Você declara, ela
            interpreta e o TypeScript confere os tipos.
          </p>
          <p>
            É inspirada no Spring Data JPA e funciona com mais de um ORM por meio de adapters. {downloads} A
            versão 3, mostrada aqui, está em desenvolvimento na tag dev.
          </p>
        </div>
        <img
          src={logo}
          alt="Logo do VSRepository: uma orca vermelha saltando sobre um banco de dados"
          width="758"
          height="870"
        />
      </div>

      <div className="wrap">
        <div className="builder">
          <h3>Monte um método</h3>
          <output
            className="method"
            aria-live="polite"
            aria-label={method.name}
            style={{ '--length': method.name.length } as CSSProperties}
          >
            <span className="piece">{operation}</span>
            {conditions.map((c, i) => (
              <Fragment key={i}>
                <wbr />
                {i > 0 && <span>{c.joiner}</span>}
                <span className="piece">{c.field}</span>
                {c.filter && <span className="piece">{c.filter}</span>}
              </Fragment>
            ))}
          </output>
          <p className="method-says">
            {method.sentence}
            {mixed && ' O And é resolvido antes do Or.'}
          </p>

          <div className="pieces" ref={pieces}>
            {conditions.map((c, i) => (
              <div className="piece-column" key={i} role="group" aria-label={`Condição ${i + 1}`}>
                {i === 0 ? (
                  <Choice
                    legend="Operação"
                    name="operation"
                    options={plain(Object.keys(operations))}
                    value={operation}
                    onChange={(v) => setOperation(v as Operation)}
                  />
                ) : (
                  <Choice
                    legend="Juntar com"
                    name={`joiner-${i}`}
                    options={plain(['And', 'Or'])}
                    value={c.joiner}
                    onChange={(v) => change(i, { joiner: v as Joiner })}
                  />
                )}
                <Choice
                  legend="Campo"
                  name={`field-${i}`}
                  options={plain(fieldNames)}
                  value={c.field}
                  onChange={(v) => changeField(i, v as Field)}
                />
                <Choice
                  legend="Filtro"
                  name={`filter-${i}`}
                  options={Object.entries(filtersFor(c.field)).map(([value, f]) => ({ value, label: f.label }))}
                  value={c.filter}
                  onChange={(filter) => change(i, { filter })}
                />
                {i > 0 && (
                  <button type="button" className="remove" onClick={() => remove(i)}>
                    Remover condição
                  </button>
                )}
              </div>
            ))}
            {freeField && (
              <button type="button" className="add" onClick={() => add(freeField)}>
                Adicionar condição
              </button>
            )}
          </div>

          <Choice
            legend="Usar com"
            name="stack"
            options={Object.entries(stacks).map(([value, s]) => ({ value, label: s.label }))}
            value={stack}
            onChange={(v) => setStack(v as Stack)}
          />

          <div className="panel">
            <Code source={code(method)} highlight={method.name} />
            <div className="install">
              <code tabIndex={0}>{install}</code>
              <CopyButton text={install} label="Copiar" />
            </div>
          </div>
        </div>

        <h3>Repositórios</h3>
        <ul className="packages">
          {packages.map((p) => (
            <li key={p.pkg}>
              <a href={p.href} target="_blank" rel="noreferrer">
                {p.name}
              </a>
              <code>{p.pkg}</code>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
