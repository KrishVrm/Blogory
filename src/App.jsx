import Homepage from './components/Homepage'
import { ThemeProvider } from './context/ThemeContext'
import './index.css'

function App() {
  return (
    <ThemeProvider>
      <Homepage />
    </ThemeProvider>
  )
}

export default App
