import axios from 'axios'
import {
  useEffect,
  useState
} from 'react'

import type { FormEvent } from 'react'
import ResultPanel from '../components/ResultPanel'

export default function ThreeSumPage() {
  // TODO: call useThreeSum() and pull out what the form needs:
  //   - numsInput + setter (string, parsed to number[] on submit)
  //   - result (ThreeSumResponse | null), error (string | null), loading (boolean)
  //   - a submit handler
  const [numsInput, setNumsInput] = useState<string | null>(null)
  const [result, setResult] = useState<string | null>(null)


  const handleSubmit = async (e) => {
    e.preventDefault()
    let stringNums: string = e.target.sequenceOfNums.value
    const nums = stringNums.split(',').map((s) => s.trim()).filter((s) => s !== '').map(Number)
    console.log(stringNums)
    console.log(nums)
    const response = await axios.post(
      'http://127.0.0.1:8000/api/problems/three-sum/',
      { nums }
    )
    let theResult = response.data.result[0]
    console.log(theResult)
    theResult = theResult.join(',')
    setResult(theResult)
  }

  return (
    <div>
      <h2>Three Sum</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Numbers (comma separated)
          <input
            type="text"
            name="sequenceOfNums"
            value={numsInput}
            onChange={(e) => setNumsInput(e.target.value)}
            placeholder="-1, 0, 1, 2, -1, -4"
          />
        </label>
        <button type="submit">Submit</button>
      </form>
      <ResultPanel result={result} />
    </div>
  )
}
