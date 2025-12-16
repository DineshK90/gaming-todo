import { useState } from 'react'
import { Card, Form, Button, Container, Alert } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { registerUser } from '../store/usersSlice'
import { useNavigate, Link } from 'react-router-dom'

export default function Register() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  const users = useSelector(s => s.users)
  const dispatch = useDispatch()
  const nav = useNavigate()

  const submit = e => {
    e.preventDefault()
    setError(null)

    if (!username.trim() || !password.trim()) {
      setError('Username and password are required')
      return
    }

    if (users[username]) {
      setError('Username already exists')
      return
    }

    dispatch(registerUser({ username: username.trim(), password }))
    nav('/login')
  }

  return (
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: '80vh' }}
    >
      <Card bg="dark" text="light" className="p-4 border-secondary" style={{ width: 360 }}>
        <h4 className="mb-3">Create Account</h4>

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
            Register
          </Button>
        </Form>

        <div className="text-center mt-3">
          <Link to="/login" className="text-info">
            Already have an account? Login
          </Link>
        </div>
      </Card>
    </Container>
  )
}
