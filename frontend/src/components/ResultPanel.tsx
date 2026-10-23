interface ResultPanelProps {
  result: unknown
  error?: string | null
  loading?: boolean
}

export default function ResultPanel({ result, error, loading }: ResultPanelProps) {
  return (
    <section className="result-panel">
      <h2>Results</h2>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && result == null && <p>No results yet. Submit the form.</p>}
      {result != null && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </section>
  )
}
