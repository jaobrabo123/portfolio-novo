import { useEffect, useState } from 'react'

const created = '2026-05-17'
const fallback = 15_000

const iso = (date: Date) => date.toISOString().slice(0, 10)

// A API do npm limita cada consulta a 18 meses, então o total é a soma de períodos de um ano.
function periods() {
  const today = iso(new Date())
  const out: string[] = []
  const start = new Date(created)
  while (iso(start) <= today) {
    const end = new Date(start)
    end.setUTCFullYear(end.getUTCFullYear() + 1)
    end.setUTCDate(end.getUTCDate() - 1)
    out.push(`${iso(start)}:${iso(end) < today ? iso(end) : today}`)
    start.setUTCFullYear(start.getUTCFullYear() + 1)
  }
  return out
}

async function fetchDownloads(signal: AbortSignal) {
  const counts = await Promise.all(
    periods().map(async (period) => {
      const response = await fetch(`https://api.npmjs.org/downloads/point/${period}/vsrepo`, { signal })
      if (!response.ok) throw new Error(`npm respondeu ${response.status}`)
      const { downloads } = (await response.json()) as { downloads: number }
      return downloads
    }),
  )
  return counts.reduce((sum, n) => sum + n, 0)
}

export function useDownloads() {
  const [text, setText] = useState('Já passou de 15 mil downloads no npm.')

  useEffect(() => {
    const controller = new AbortController()
    fetchDownloads(controller.signal)
      .then((total) => {
        if (total > fallback) setText(`Já soma ${total.toLocaleString('pt-BR')} downloads no npm.`)
      })
      .catch(() => {}) // sem resposta do npm, fica o texto padrão
    return () => controller.abort()
  }, [])

  return text
}
