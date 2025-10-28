function FavoriteList({ favorites }) {
    if (favorites.length === 0) {
      return <p>Belum ada hewan favorit.</p>;
    }
  
    return (
      <div className="list">
        {favorites.map((pet) => (
          <div key={pet.id} className="card">
            <img src={pet.image} alt={pet.name} />
            <h3>{pet.name}</h3>
            <p>{pet.type}</p>
          </div>
        ))}
      </div>
    );
  }
  
  export default FavoriteList;
  