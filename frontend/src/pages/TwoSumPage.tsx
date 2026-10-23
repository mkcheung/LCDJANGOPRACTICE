import axios from 'axios'
import type { FormEvent } from 'react'
import {
  useState,
  useEffect
} from 'react'
import ResultPanel from '../components/ResultPanel'

export default function TwoSumPage() {
  // TODO: call useTwoSum() and pull out what the form needs:
  //   - numsInput + setter (string, parsed to number[] on submit)
  //   - targetInput + setter (string, parsed to number on submit)
  //   - result (TwoSumResponse | null), error (string | null), loading (boolean)
  //   - a submit handler

  const [numsInput, setNumsInput] = useState<string | null>(null)
  const [targetInput, setTargetInput] = useState<string | null>(null)
  const [result, setResult] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      let stringOfNums: string = e.target.sequenceOfNums.value
      let desired: number = e.target.desired.value
      console.log(stringOfNums + ' ' + desired)

      const nums = stringOfNums.split(',').map((s) => s.trim()).filter((s) => s !== '').map(Number)
      const target = Number(desired)
      const response = await axios.post(
        'http://127.0.0.1:8000/api/problems/two-sum/',
        { nums, target }
      )
      let theResult = response.data.result
      theResult = theResult.join(',')
      setResult(theResult)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div>
      <h2>Two Sum</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Numbers (comma separated)
          <input
            type="text"
            name="sequenceOfNums"
            value={numsInput}
            onChange={(e) => setNumsInput(e.target.value)}
            placeholder="2, 7, 11, 15"
          />
        </label>
        <label>
          Target
          <input
            type="number"
            name="desired"
            value={targetInput}
            onChange={(e) => setTargetInput(e.target.value)}
            placeholder="9"
          />
        </label>
        <button type="submit">Submit</button>
      </form>
      <ResultPanel result={result} loading={loading} />
    </div>
  )
}
