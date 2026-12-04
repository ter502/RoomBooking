import { useState } from 'react'
import type { FormEvent } from 'react'
import { createBooking } from '../api/bookings'
import { ApiError } from '../api/client'
import { fetchAvailableRooms } from '../api/rooms'
import type { Room } from '../types'
import { TIME_SLOTS, toOffsetDateTime, todayInTaipei } from '../utils/time'

type Message = { type: 'success' | 'error'; text: string }

function describeError(error: unknown): string {
  if (error instanceof ApiError) {
    return error.detail ?? error.message
  }
  return error instanceof Error ? error.message : String(error)
}

export default function RoomSearch() {
  const [date, setDate] = useState(todayInTaipei())
  const [startTime, setStartTime] = useState('10:00')
  const [endTime, setEndTime] = useState('11:00')
  const [capacity, setCapacity] = useState(1)
  const [rooms, setRooms] = useState<Room[] | null>(null)
  const [message, setMessage] = useState<Message | null>(null)
  const [loading, setLoading] = useState(false)

  const startAt = toOffsetDateTime(date, startTime)
  const endAt = toOffsetDateTime(date, endTime)

  async function handleSearch(event: FormEvent) {
    event.preventDefault()
    setLoading(true)
    setMessage(null)
    try {
      setRooms(await fetchAvailableRooms(startAt, endAt, capacity))
    } catch (error) {
      setRooms(null)
      setMessage({ type: 'error', text: describeError(error) })
    } finally {
      setLoading(false)
    }
  }

  async function handleBook(room: Room) {
    const title = window.prompt(`預約 ${room.name}（${date} ${startTime}–${endTime}）\n請輸入會議主題：`)
    if (!title?.trim()) {
      return
    }
    try {
      await createBooking({ roomId: room.id, title: title.trim(), startAt, endAt })
      setMessage({ type: 'success', text: `已預約 ${room.name}：${date} ${startTime}–${endTime}「${title.trim()}」` })
      setRooms((current) => current?.filter((r) => r.id !== room.id) ?? null)
    } catch (error) {
      setMessage({ type: 'error', text: describeError(error) })
    }
  }

  return (
    <section className="card">
      <h2>查詢空會議室</h2>
      <form className="search-form" onSubmit={handleSearch}>
        <label>
          日期
          <input type="date" value={date} min={todayInTaipei()} onChange={(e) => setDate(e.target.value)} required />
        </label>
        <label>
          開始
          <select value={startTime} onChange={(e) => setStartTime(e.target.value)}>
            {TIME_SLOTS.slice(0, -1).map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          結束
          <select value={endTime} onChange={(e) => setEndTime(e.target.value)}>
            {TIME_SLOTS.slice(1).map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          人數
          <input
            type="number"
            min={1}
            max={200}
            value={capacity}
            onChange={(e) => setCapacity(Number(e.target.value))}
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? '查詢中…' : '查詢'}
        </button>
      </form>

      {message && <p className={message.type}>{message.text}</p>}

      {rooms &&
        (rooms.length === 0 ? (
          <p>這個時段沒有符合條件的空會議室。</p>
        ) : (
          <ul className="room-list">
            {rooms.map((room) => (
              <li key={room.id} className="room-item">
                <div>
                  <strong>{room.name}</strong>　{room.floor}・{room.capacity} 人
                  {room.hasProjector && '・投影機'}
                  {room.hasVideo && '・視訊'}
                </div>
                <button onClick={() => void handleBook(room)}>預約</button>
              </li>
            ))}
          </ul>
        ))}
    </section>
  )
}