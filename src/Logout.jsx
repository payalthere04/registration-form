import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Logout.css'

function Logout() {
  const navigate = useNavigate()

  useEffect(() => {
    // Remove login flag
    localStorage.removeItem('isLoggedIn')

    // Redirect to login after 2 seconds
    setTimeout(() => {
      navigate('/login')
    }, 2000)
  }, [navigate])

  return (
    <div className="logout-page">
      <h1>Logged Out Successfully ✅</h1>
      <p>Redirecting to Login page...</p>
    </div>
  )
}

export default Logout
