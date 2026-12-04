export interface Me {
  id: number
  email: string
  displayName: string
  roles: string[]
}

export interface Room {
  id: number
  name: string
  floor: string
  capacity: number
  hasProjector: boolean
  hasVideo: boolean
  active: boolean
}

export type BookingStatus = 'CONFIRMED' | 'CHECKED_IN' | 'CANCELLED' | 'RELEASED'

export interface Booking {
  id: number
  roomId: number
  roomName: string
  title: string
  startAt: string
  endAt: string
  status: BookingStatus
}