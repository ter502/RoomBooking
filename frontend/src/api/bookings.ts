import type { Booking } from '../types'
import { apiFetch } from './client'

export interface CreateBookingRequest {
  roomId: number
  title: string
  startAt: string
  endAt: string
}

export function createBooking(request: CreateBookingRequest): Promise<Booking> {
  return apiFetch<Booking>('/api/bookings', {
    method: 'POST',
    body: JSON.stringify(request),
  })
}