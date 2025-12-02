import { useState, useEffect } from 'react'
import './App.css'
import films from "./data/films"


function App() {
  const [search, setSearch] = useState("");
  const [filtredArraay, setFiltredArray] = useState(films);

  useEffect(() => {
const newArray = films.filter((todo) => todo.title.includes(search));
setFiltredArray(newArray);
  }, [search]);

  return (
    <><main>
      <div>
        <h1>my films</h1>
        <ul>
          {
            filtredArraay.map((film , index) => {
              <li key={index}>{film.title}</li>
            })
          }
        </ul>
      </div>
      </main>
    </>
  )
}

export default App
