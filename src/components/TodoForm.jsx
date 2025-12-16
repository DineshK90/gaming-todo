import { useState } from 'react'
import { Form, Button } from 'react-bootstrap'

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('')
  const [due, setDue] = useState('')
  const [recurring, setRecurring] = useState(false)

  const submit = e => {
    e.preventDefault()
    if (!text.trim()) return
    onAdd(text, due, recurring)
    setText('')
    setDue('')
    setRecurring(false)
  }

  return (
    <Form onSubmit={submit} className="mb-3">
      <Form.Control
        className="mb-2"
        placeholder="Todo description"
        value={text}
        onChange={e => setText(e.target.value)}
      />

      <Form.Control
        type="datetime-local"
        className="mb-2"
        value={due}
        onChange={e => setDue(e.target.value)}
      />

      <Form.Check
        className="mb-2"
        type="checkbox"
        label="Repeat daily"
        checked={recurring}
        onChange={e => setRecurring(e.target.checked)}
      />

      <Button type="submit" className="w-100">
        + Add Todo
      </Button>
    </Form>
  )
}
