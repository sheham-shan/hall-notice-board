import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [notices, setNotices] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)

  const [isAdmin, setIsAdmin] = useState(false)
  const [password, setPassword] = useState('')
  const [showLogin, setShowLogin] = useState(false)

  useEffect(() => {
    fetchNotices()
  }, [])

  const fetchNotices = async () => {
    setLoading(true)
    const res = await fetch('https://hall-notice-board.onrender.com/api/notices')
    const data = await res.json()
    setNotices(data)
    setLoading(false)
  }

  const addNotice = async () => {
    await fetch('https://hall-notice-board.onrender.com/api/notices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content })
    })
    setTitle('')
    setContent('')
    fetchNotices()
  }

  const deleteNotice = async (id) => {
    await fetch(`https://hall-notice-board.onrender.com/api/notices/${id}`, {
      method: 'DELETE'
    })
    fetchNotices()
  }
  const login = async () => {
    const res = await fetch('https://hall-notice-board.onrender.com/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password })
    })
    const data = await res.json()
    if (data.token) {
      localStorage.setItem('token', data.token)
      setIsAdmin(true)
      setShowLogin(false)
      setPassword('')
    } else {
      alert('Wrong password!')
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setIsAdmin(false)
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Hall Notice Board</h1>
        {isAdmin 
          ? <button onClick={logout}>Logout</button>
          : <button onClick={() => setShowLogin(!showLogin)}>Admin Login</button>
        }
      </div>

      {showLogin && (
        <div className="form">
          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={login}>Login</button>
        </div>
      )}

      {isAdmin && (
        <div className="form">
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button onClick={addNotice}>Post Notice</button>
        </div>
      )}

      <div className="notices-grid">
        {loading && <p style={{ color: '#64748b' }}>Loading notices...</p>}
        {notices.length === 0 && !loading && <p style={{ color: '#64748b' }}>No notices posted yet.</p>}
        {notices.map((notice) => (
          <div key={notice._id} className="notice-card">
            <h3>{notice.title}</h3>
            <p>{notice.content}</p>
            <small style={{ color: '#64748b' }}>{new Date(notice.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</small>
            <br/>
            {isAdmin && <button className="delete-btn" style={{ marginTop: '10px' }} onClick={() => deleteNotice(notice._id)}>Delete</button>}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App