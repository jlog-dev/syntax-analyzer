import React from 'react'
import type { Token } from '../types'

type Props = { tokens: Token[], highlighted: number[], selected: number[] }

const posColors: Record<string, string> = {
  NOUN: '#fde68a', VERB: '#a7f3d0', ADJ: '#fca5a5', ADV: '#bfdbfe',
  PRON: '#ddd6fe', DET: '#fecaca', ADP: '#c7d2fe', CCONJ: '#fecdd3', SCONJ: '#e9d5ff',
  PART: '#d1fae5', NUM: '#fde68a', AUX: '#bae6fd', PROPN: '#fbcfe8', PUNCT: '#e5e7eb',
}

export default function PosTags({ tokens, highlighted, selected }: Props) {
  return (
    <div className="pos-ribbon">
      {tokens.map(t => {
        const isHighlighted = highlighted.includes(t.i)
        const isSelected = selected.includes(t.i)
        return (
          <span
            key={t.i}
            className={`pos-chip ${isHighlighted ? 'hl' : ''} ${isSelected ? 'sel' : ''}`}
            style={{ backgroundColor: posColors[t.pos] || '#e5e7eb' }}
            title={`${t.text} — ${t.pos} (${t.tag})`}
          >
            <b>{t.text}</b>
            <small>{t.pos}</small>
          </span>
        )
      })}
    </div>
  )
}
