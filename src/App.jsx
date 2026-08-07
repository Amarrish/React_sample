import './App.css'
import Buttons from './components/Buttons'
import UserCardContainer from './components/UserCardContainer'

function App() {
  
  return (
    <>
  <UserCardContainer/>
  <br />

  <Buttons label="Save" variant="primary"/>
  <Buttons label="Delete" variant="danger"/>
    </>
  )
}

export default App
