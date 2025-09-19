import './App.css';
import Board  from './components/board/Board';
import Button from 'react-bootstrap/Button';
import timao from './assets/timao.png'
import nike from './assets/nike.png'

function App() {

  return (
    <>
      <img className='timao' src={timao} alt="corinthians?"/>
      <img className='nike' src={nike} alt="Simbolo da nike"/>
      <h1>Tic tac toe <br /> dos loko</h1>
      <Board/>
      <Button as='a' variant='primary'/>
    </>
  )
}

export default App
