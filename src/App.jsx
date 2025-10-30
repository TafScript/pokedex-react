import { useState } from 'react'
import data from './data'
import Pokemon from './Pokemon'
import Pokedex from './Pokedex'

function App() {

  const [pokedex, setPokedex] = useState([])
  const [pokemon] = useState(data)
  const [show, setShow] = useState(false)

  return (
    <div>
      <h1>Catch 'em all!</h1>
      <h2 
        onClick={() => {
          setShow(!show)
        }}
      >
        Pokedex
      </h2>
      <Pokedex 
        className={show ? 'visible' : ''} 
      />
      <ul>
        {pokemon.map(p => 
          <Pokemon 
            key={p.id} 
            {...p} 
            setPokedex={setPokedex}
          />
      
        )}
      </ul>
      <Pokedex pokedex={pokedex} />
    </div>
  )
}

export default App