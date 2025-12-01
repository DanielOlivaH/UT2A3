import { Container, Typography, Button } from '@mui/material'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { authActions } from '../store/authSlice'
import { useSelector } from 'react-redux'
import type { RootState } from '../store/index'

export default function Home() {
  const userData = useSelector((state: RootState) => state.authenticator)

  console.log(userData)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(authActions.logout())
    navigate('/')
  }

  return (
    <Container component="main" maxWidth="md" sx={{ mt: 6 }}>
      <Typography variant="h2" component="h2" gutterBottom>
        Página Home de Daniel Oliva Hernández
      </Typography>

      <Typography variant="body1" gutterBottom>
        ¡Bienvenido! Has iniciado sesión correctamente.
      </Typography>

      <Typography variant="h5" component="h5" sx={{ mt: 3 }}>
        Usuario: {userData.userName} <br />
        Rol: {userData.userRol}
      </Typography>

      <Button variant="contained" color="error" sx={{ mt: 4 }} onClick={handleLogout}>
        SALIR
      </Button>
    </Container>
  )
}
