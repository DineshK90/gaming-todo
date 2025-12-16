import { useState } from 'react'
import { Card, Form, Button, Container, Alert } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../store/authSlice'
import { loadGames } from '../store/gamesSlice'
import { useNavigate, Link } from 'react-router-dom'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  const users = useSelector(s => s.users)
  const dispatch = useDispatch()
  const nav = useNavigate()

  const submit = e => {
    e.preventDefault()
    setError(null)

    if (!users[username]) {
      setError('User does not exist')
      return
    }

    if (users[username].password !== password) {
      setError('Incorrect password')
      return
    }

    dispatch(login(username))
    dispatch(loadGames(users[username].games))
    nav('/')
  }

  return (
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: '80vh' }}
    >
      <Card bg="dark" text="light" className="p-4 border-secondary" style={{ width: 360 }}>
        <h4 className="mb-3">Login</h4>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={submit}>
          <Form.Control
            className="mb-2"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />

          <Form.Control
            className="mb-3"
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <Button type="submit" className="w-100">
            Login
          </Button>
        </Form>

        <div className="text-center mt-3">
          <Link to="/register" className="text-info">
            Create an account
          </Link>
        </div>
      </Card>
    </Container>
  )
}
