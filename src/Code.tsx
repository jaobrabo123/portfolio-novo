const token =
  /("[^"]*")|(@\w+)|\b(import|from|type|class|extends|constructor|super|new|declare|const|await|export|private|readonly|return|this)\b|\b([A-Z]\w*|string|number|boolean|null)\b/g

export function Code({ source, highlight }: { source: string; highlight: string }) {
  return (
    <pre className="code" tabIndex={0} aria-label="Exemplo de código">
      <code>
        {source.split(highlight).map((chunk, i) => (
          <span key={i}>
            {i > 0 && <mark>{highlight}</mark>}
            {paint(chunk)}
          </span>
        ))}
      </code>
    </pre>
  )
}

function paint(chunk: string) {
  const out = []
  let last = 0
  for (const m of chunk.matchAll(token)) {
    out.push(chunk.slice(last, m.index))
    const kind = m[1] ? 'str' : m[2] || m[3] ? 'key' : 'type'
    out.push(
      <span key={m.index} className={`t-${kind}`}>
        {m[0]}
      </span>,
    )
    last = m.index + m[0].length
  }
  out.push(chunk.slice(last))
  return out
}
