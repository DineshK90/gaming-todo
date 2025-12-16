import { Container, Button, Card, ListGroup } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Home() {
  const currentUser = useSelector(s => s.auth.currentUser)
  const games = useSelector(s => s.games.games)

  // Collect all todos for logged-in user
  const allTodos = games.flatMap(g =>
    g.todos.map(t => ({ ...t, gameName: g.name }))
  )

  const upcoming = allTodos
    .filter(t => t.due)
    .sort((a, b) => new Date(a.due) - new Date(b.due))
    .slice(0, 5)

  //  NOT LOGGED IN TO SPLASH PAGE
  if (!currentUser) {
    return (
      <Container className="py-5 text-center">
        <h1 className="mb-3">🎮 GamingTodo</h1>
        <p className="text-secondary mb-4">
          Track your games, plan your sessions, and never forget a quest again.
        </p>

        <Button as={Link} to="/login" size="lg">
          Login to Manage Todos
        </Button>
      </Container>
    )
  }

  //  LOGGED IN ENTER TODO OVERVIEW
  return (
    <Container className="py-4">
      <Card bg="dark" text="light" className="border-secondary mb-3">
        <Card.Body>
          <Card.Title>📌 Upcoming Todos</Card.Title>

          {upcoming.length === 0 ? (
            <div className="text-secondary">
              No planned todos yet
            </div>
          ) : (
            <ListGroup variant="flush">
              {upcoming.map(t => (
                <ListGroup.Item
                  key={t.id}
                  className="bg-dark text-light border-secondary"
                >
                  <strong>{t.text}</strong>
                  <div className="small text-info opacity-75">
                    ⏰ {new Date(t.due).toLocaleString()} — 🎮 {t.gameName}
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}

          <Button
            as={Link}
            to="/dashboard"
            className="mt-3 w-100"
          >
            + Add / Manage Todos
          </Button>
        </Card.Body>
      </Card>
    </Container>
  )
}
