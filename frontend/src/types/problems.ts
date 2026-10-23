export interface TwoSumRequest {
  nums: number[]
  target: number
}

export interface ThreeSumRequest {
  nums: number[]
}

// Backend echoes `nums` back alongside `result`; confirm shapes against the API.
export interface TwoSumResponse {
  nums: number[]
  result: number[]
}

export interface ThreeSumResponse {
  nums: number[]
  result: number[][]
}
