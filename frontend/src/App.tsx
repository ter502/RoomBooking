import RoomSearch from './components/RoomSearch'
import { useEffect, useState } from 'react'
import { fetchCurrentUser, login, logout } from './api/auth'
import type { Me } from './types'
import './App.css'

type AuthState =
  | { status: 'loading' }
  | { status: 'anonymous' }
  | { status: 'authenticated'; user: Me }
  | { status: 'error'; message: string }

export default function App() {
  const [auth, setAuth] = useState<AuthState>({ status: 'loading' })

  useEffect(() => {
    fetchCurrentUser()
      .then((user) => setAuth(user ? { status: 'authenticated', user } : { status: 'anonymous' }))
      .catch((error: unknown) =>
        setAuth({ status: 'error', message: error instanceof Error ? error.message : String(error) }),
      )
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <h1>會議室預約</h1>
        {auth.status === 'authenticated' && (
          <div className="user-box">
            <span>
              {auth.user.displayName}
              {auth.user.roles.includes('ADMIN') && <span className="badge">管理員</span>}
            </span>
            <button onClick={() => void logout()}>登出</button>
          </div>
        )}
      </header>

      <main>
        {auth.status === 'loading' && <p>載入中…</p>}
        {auth.status === 'anonymous' && (
          <section className="welcome">
            <p>請先登入才能預約會議室。</p>
            <button onClick={login}>使用公司帳號登入</button>
          </section>
        )}
         {auth.status === 'authenticated' && <RoomSearch />}
        {auth.status === 'error' && <p className="error">發生錯誤：{auth.message}</p>}
      </main>
    </div>
  )
}