import { Container } from "@mui/material"
import "./App.css"
import Navbar from "./components/Navbar"
import { TaskManager } from "./components/TaskManager"

function App() {
  return (
    <div className="App">
      <Navbar />
      <Container maxWidth="lg">
        <TaskManager />
      </Container>
    </div>
  )
}

export default App
