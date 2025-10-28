import { useState } from "react";
import PetList from "./components/PetList";
import FavoriteList from "./components/FavoriteList";
import "./index.css";

function App() {
  const [pets, setPets] = useState([
    { id: 1, name: "Buddy", type: "Dog", age: 2, image: "https://place-puppy.com/150x150" },
    { id: 2, name: "Milo", type: "Cat", age: 1, image: "https://placekitten.com/150/150" },
    { id: 3, name: "Rocky", type: "Dog", age: 3, image: "https://place-puppy.com/151x151" },
    { id: 4, name: "Luna", type: "Cat", age: 2, image: "https://placekitten.com/151/151" },
  ]);

  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (pet) => {
    if (favorites.find((fav) => fav.id === pet.id)) {
      setFavorites(favorites.filter((fav) => fav.id !== pet.id));
    } else {
      setFavorites([...favorites, pet]);
    }
  };

  return (
    <div className="container">
      <h1>🐾 Pet Adoption App</h1>
      <p>Pilih hewan kesayanganmu dan tandai sebagai favorit!</p>

      <div className="grid">
        <div>
          <h2>Daftar Hewan</h2>
          <PetList pets={pets} toggleFavorite={toggleFavorite} favorites={favorites} />
        </div>

        <div>
          <h2>Favorit Kamu ❤️</h2>
          <FavoriteList favorites={favorites} />
        </div>
      </div>
    </div>
  );
}

export default App;
