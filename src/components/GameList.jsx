import { Card, ListGroup, Button, Badge } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveGame, deleteGame } from '../store/gamesSlice'
import GameForm from './GameForm'

export default function GameList() {
  const { games, activeGameId } = useSelector(s => s.games)
  const dispatch = useDispatch()

  return (
    <Card bg="dark" text="light" className="border-secondary">
      <Card.Body>
        <Card.Title>🎮 Games</Card.Title>

        <GameForm />

        <ListGroup variant="flush">
          {games.map(g => (
            <ListGroup.Item
              key={g.id}
              className={`bg-dark text-light border-start border-4 border-${g.color}`}
              style={{ cursor: 'pointer' }}
              onClick={() => dispatch(setActiveGame(g.id))}
              active={g.id === activeGameId}
            >
              <Badge bg={g.color} className="me-2">
                &nbsp;
              </Badge>
              {g.name}

              <Button
                size="sm"
                variant="danger"
                className="float-end"
                onClick={e => {
                  e.stopPropagation()
                  dispatch(deleteGame(g.id))
                }}
              >
                ✕
              </Button>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Card.Body>
    </Card>
  )
}
