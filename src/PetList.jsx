function PetList({ pets, toggleFavorite, favorites }) {
    return (
      <div className="list">
        {pets.map((pet) => {
          const isFavorite = favorites.some((fav) => fav.id === pet.id);
          return (
            <div key={pet.id} className="card">
              <img src={pet.image} alt={pet.name} />
              <h3>{pet.name}</h3>
              <p>Jenis: {pet.type}</p>
              <p>Usia: {pet.age} tahun</p>
              <button onClick={() => toggleFavorite(pet)}>
                {isFavorite ? "💔 Hapus Favorit" : "❤️ Tambah Favorit"}
              </button>
            </div>
          );
        })}
      </div>
    );
  }
  
  export default PetList;
  