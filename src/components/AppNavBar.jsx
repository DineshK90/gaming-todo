import { Navbar, Nav, Container, Button } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../store/authSlice'
import { saveUserGames } from '../store/usersSlice'
import { clearGames } from '../store/gamesSlice'

export default function AppNavbar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const currentUser = useSelector(state => state.auth.currentUser)
  const games = useSelector(state => state.games.games)

  function handleLogout() {
    if (currentUser) {
      // Save data
      dispatch(saveUserGames({ username: currentUser, games }))
    }

    // Clear memory
    dispatch(clearGames())

    // Clear auth state
    dispatch(logout())

    // Redirect to home
    navigate('/')
  }

  return (
    <Navbar
      bg="dark"
      variant="dark"
      expand="md"
      className="border-bottom border-secondary"
    >
      <Container>
        {/*  Home */}
        <Navbar.Brand as={Link} to="/">
          🎮 GamingTodo
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto align-items-md-center gap-2">
            {!currentUser ? (
              <>
                {/* Logged OUT */}
                <Nav.Link as={Link} to="/login">
                  Login
                </Nav.Link>

                <Nav.Link as={Link} to="/register">
                  Register
                </Nav.Link>
              </>
            ) : (
              <>
                {/* Logged IN */}
                <Navbar.Text className="me-2 text-info">
                  Signed in as <strong>{currentUser}</strong>
                </Navbar.Text>

                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
