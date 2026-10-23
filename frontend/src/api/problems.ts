import { api } from './client'
import type {
  ThreeSumRequest,
  ThreeSumResponse,
  TwoSumRequest,
  TwoSumResponse,
} from '../types/problems'

// TODO: POST to the two-sum route and return the response data
export async function submitTwoSum(payload: TwoSumRequest): Promise<TwoSumResponse> {
  void api
  void payload
  throw new Error('Not implemented')
}

// TODO: POST to the three-sum route and return the response data
export async function submitThreeSum(payload: ThreeSumRequest): Promise<ThreeSumResponse> {
  void api
  void payload
  throw new Error('Not implemented')
}
