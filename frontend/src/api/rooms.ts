import type { Room } from '../types'
import { apiFetch } from './client'

export function fetchAvailableRooms(start: string, end: string, capacity: number): Promise<Room[]> {
  const params = new URLSearchParams({ start, end, capacity: String(capacity) })
  return apiFetch<Room[]>(`/api/rooms/available?${params}`)
}