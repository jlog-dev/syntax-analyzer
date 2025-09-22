import axios from 'axios'
const API_BASE = (import.meta as any).env?.VITE_API_BASE || 'http://localhost:5001'

export async function analyze(sentence: string) {
  const res = await axios.post(`${API_BASE}/api/analyze`, { sentence })
  return res.data
}
