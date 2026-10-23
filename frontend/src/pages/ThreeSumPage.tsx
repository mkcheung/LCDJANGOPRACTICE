import type { FormEvent } from 'react'
import ResultPanel from '../components/ResultPanel'

export default function ThreeSumPage() {
  // TODO: call useThreeSum() and pull out what the form needs:
  //   - numsInput + setter (string, parsed to number[] on submit)
  //   - result (ThreeSumResponse | null), error (string | null), loading (boolean)
  //   - a submit handler


  return (
    <div>
      <h2>Three Sum</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Numbers (comma separated)
          <input
            type="text"
            value={numsInput}
            onChange={(e) => setNumsInput(e.target.value)}
            placeholder="-1, 0, 1, 2, -1, -4"
          />
        </label>
        <button type="submit">Submit</button>
      </form>
      <ResultPanel result={result} error={error} loading={loading} />
    </div>
  )
}
