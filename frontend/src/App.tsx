import React, { useState } from 'react'
import { analyze } from './api'
import type { AnalyzeResponse, Token } from './types'
import SentenceForm from './components/SentenceForm'
import AnalysisView from './components/AnalysisView'

export default function App() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<AnalyzeResponse | null>(null)
  const [highlighted, setHighlighted] = useState<number[]>([])

  async function onAnalyze(sentence: string) {
    setLoading(true)
    setError(null)
    setData(null)
    try {
      const res = await analyze(sentence)
      setData(res)
    } catch (e: any) {
      setError(e?.response?.data?.error || e.message || 'Failed to analyze')
    } finally {
      setLoading(false)
    }
  }

  function onHoverTokens(indices: number[]) {
    setHighlighted(indices)
  }

  return (
    <div className="container">
      <h1>Syntax Analyzer</h1>
      <SentenceForm onAnalyze={onAnalyze} loading={loading} />
      {error && <div className="error">{error}</div>}
      {data && (
        <AnalysisView
          data={data}
          highlighted={highlighted}
          onHoverTokens={onHoverTokens}
        />
      )}
    </div>
  )
}
