import { useState } from 'react'
import axios from 'axios'
import { GraphResponse } from '../types'

const API_URL = '/api'

export function useEtymology() {
  const [data, setData] = useState<GraphResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const searchWord = async (word: string) => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await axios.get<GraphResponse>(`${API_URL}/graph/${word}`)
      setData(response.data)
    } catch (err: any) {
      if (err.response?.status === 404) {
        setError(err.response?.data?.detail || 'Word not found')
      } else {
        setError('Failed to fetch etymology. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const expandNode = async (word: string) => {
    await searchWord(word)
  }

  const clearError = () => setError(null)

  return {
    data,
    loading,
    error,
    searchWord,
    expandNode,
    clearError,
  }
}
