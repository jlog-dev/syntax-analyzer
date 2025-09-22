import React, { useState } from 'react'

type Props = { onAnalyze: (s: string) => void, loading?: boolean }

export default function SentenceForm({ onAnalyze, loading }: Props) {
  const [text, setText] = useState('The quick brown fox jumps over the lazy dog.')
  return (
    <form className="form" onSubmit={e => { e.preventDefault(); onAnalyze(text) }}>
      <input
        className="input"
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter a sentence"
      />
      <button className="button" type="submit" disabled={loading}>
        {loading ? 'Analyzing…' : 'Analyze'}
      </button>
    </form>
  )
}
