import { useState } from 'react'
import { Form, Button } from 'react-bootstrap'
import { useDispatch } from 'react-redux'
import { addGame } from '../store/gamesSlice'

export default function GameForm() {
  const [name, setName] = useState('')
  const dispatch = useDispatch()

  const submit = e => {
    e.preventDefault()
    if (!name.trim()) return
    dispatch(addGame(name.trim()))
    setName('')
  }

  return (
    <Form onSubmit={submit} className="mb-3">
      <Form.Control
        placeholder="Add a game"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <Button type="submit" className="w-100 mt-2">
        + Add Game
      </Button>
    </Form>
  )
}
