import { useState, useEffect } from 'react'
import './App.css'


const films = [
  { title: 'Inception', genre: 'Fantascienza' },
  { title: 'Il Padrino', genre: 'Thriller' },
  { title: 'Titanic', genre: 'Romantico' },
  { title: 'Batman', genre: 'Azione' },
  { title: 'Interstellar', genre: 'Fantascienza' },
  { title: 'Pulp Fiction', genre: 'Thriller' },
]


function App() {
  const [search, setSearch] = useState("");
  const [filtredArray, SetFiltredArray] = useState(films);

  useEffect(() => {
    if (search === "") {
       SetFiltredArray(films)
    } else {
    const newArray = films.filter((films) => films.genre === search);
    SetFiltredArray(newArray);
    }
  }, [search]);


  return (
    <>
      <main>
        <h1>my films</h1>

        <label>Seleziona genere</label>
        <select value={search} onChange={(event) => setSearch(event.target.value)}>
          <option value="">Seleziona genere</option>
          <option value="Fantascienza">Fantascienza</option>
          <option value="Thriller">Thriller</option>
          <option value="Romantico">Romantico</option>
          <option value="Azione">Azione</option>
        </select>

        <div>
          <div>
            {filtredArray.map((element, index) => {

              return <div key={index}>
                <h1>{element.title}</h1>
                <p>{element.genre}</p>
              </div>
            })}


          </div>
        </div>
      </main>
    </>
  )
}

export default App
