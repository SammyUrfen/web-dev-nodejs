import reactLogo from './assets/react.svg'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="App">
      <Navbar />
      <div className="container">
        <img src={reactLogo} alt="React Logo" />
        <h1>Hello</h1>
      </div>
    </div>
  )
}

export default App
