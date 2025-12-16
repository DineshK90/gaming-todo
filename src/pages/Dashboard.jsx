import { Container, Row, Col } from 'react-bootstrap'
import GameList from '../components/GameList'
import TodoList from '../components/TodoList'


export default function Dashboard() {
return (
<Container fluid className="py-4">
<Row className="g-4">
<Col md={4}><GameList /></Col>
<Col md={8}><TodoList /></Col>
</Row>
</Container>
)
}