import { Card, ListGroup, Button, Form, Badge } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import {
  addTodo,
  toggleTodo,
  deleteTodo,
  editTodo,
  setActiveGame,
} from '../store/gamesSlice'
import TodoForm from './TodoForm'
import { useEffect, useState } from 'react'

/*Countdown */
function getCountdown(due) {
  if (!due) return null
  const diff = new Date(due) - new Date()
  if (diff <= 0) return 'Expired'

  const mins = Math.floor(diff / 60000)
  const hrs = Math.floor(mins / 60)
  const days = Math.floor(hrs / 24)

  if (days > 0) return `${days}d ${hrs % 24}h`
  if (hrs > 0) return `${hrs}h ${mins % 60}m`
  return `${mins}m`
}

export default function TodoList() {
  const dispatch = useDispatch()
  const { games, activeGameId } = useSelector(s => s.games)
  const game = games.find(g => g.id === activeGameId)

  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')
  const [editDue, setEditDue] = useState('')

  const [, forceTick] = useState(0)

  // Update timers every minute
  useEffect(() => {
    const i = setInterval(() => forceTick(t => t + 1), 60000)
    return () => clearInterval(i)
  }, [])

  if (!game) {
    return (
      <Card bg="dark" text="light">
        <Card.Body>Select a game to manage todos</Card.Body>
      </Card>
    )
  }

  // Planned todos across all games
  const plannedTodos = games.flatMap(g =>
    g.todos
      .filter(t => t.due)
      .map(t => ({
        ...t,
        gameId: g.id,
        gameName: g.name,
        color: g.color,
      }))
  )

  return (
    <>
      {/*  TODOS FOR SELECTED GAME */}
      <Card bg="dark" text="light" className="border-secondary">
        <Card.Body>
          <Card.Title>
            📝 Todos — <Badge bg={game.color}>{game.name}</Badge>
          </Card.Title>

          <TodoForm
            onAdd={(text, due, recurring) =>
              dispatch(addTodo({ text, due, recurring }))
            }
          />

          <ListGroup variant="flush">
            {game.todos.map(t => {
              const countdown = getCountdown(t.due)

              return (
                <ListGroup.Item
                  key={t.id}
                  className={`bg-dark text-light border-start border-4 border-${game.color}`}
                >
                  {editingId === t.id ? (
                    <>
                      {/* ✏️ EDIT MODE */}
                      <Form.Control
                        className="mb-2"
                        value={editText}
                        onChange={e => setEditText(e.target.value)}
                      />

                      <Form.Control
                        type="datetime-local"
                        className="mb-2"
                        value={editDue}
                        onChange={e => setEditDue(e.target.value)}
                      />

                      <div className="d-flex gap-2">
                        <Button
                          size="sm"
                          variant="success"
                          onClick={() => {
                            dispatch(
                              editTodo({
                                id: t.id,
                                text: editText,
                                due: editDue || null,
                              })
                            )
                            setEditingId(null)
                          }}
                        >
                          Save
                        </Button>

                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => setEditingId(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* VIEW MODE */}
                      <div
                        onClick={() => dispatch(toggleTodo(t.id))}
                        style={{ cursor: 'pointer' }}
                      >
                        <strong>{t.text}</strong>

                        {t.due && (
                          <div className="small text-info opacity-75">
                            ⏰ {new Date(t.due).toLocaleString()}
                            {countdown && (
                              <Badge bg={game.color} className="ms-2">
                                {countdown}
                              </Badge>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="mt-2 d-flex gap-2">
                        <Button
                          size="sm"
                          variant="outline-info"
                          onClick={() => {
                            setEditingId(t.id)
                            setEditText(t.text)
                            setEditDue(
                              t.due
                                ? new Date(t.due)
                                    .toISOString()
                                    .slice(0, 16)
                                : ''
                            )
                          }}
                        >
                          Edit
                        </Button>

                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => dispatch(deleteTodo(t.id))}
                        >
                          ✕
                        </Button>
                      </div>
                    </>
                  )}
                </ListGroup.Item>
              )
            })}
          </ListGroup>
        </Card.Body>
      </Card>

      {/*  PLANNER */}
      <Card bg="dark" text="light" className="mt-3 border-secondary">
        <Card.Body>
          <Card.Title>📅 Planned (All Games)</Card.Title>

          <ListGroup variant="flush">
            {plannedTodos.map(t => (
              <ListGroup.Item
                key={t.id}
                className={`bg-secondary text-light border-start border-4 border-${t.color}`}
                style={{ cursor: 'pointer' }}
                onClick={() => dispatch(setActiveGame(t.gameId))}
              >
                <strong>{new Date(t.due).toLocaleDateString()}</strong>
                <div>{t.text}</div>
                <div className="small opacity-75">
                  🎮 {t.gameName}
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Card.Body>
      </Card>
    </>
  )
}
