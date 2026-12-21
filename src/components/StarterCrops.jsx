const crops = [
  { crop: 'Kale / Sukuma Wiki', days: '50–65', difficulty: 'Easy', companion: 'Onions' },
  { crop: 'Beans', days: '50–60', difficulty: 'Easy', companion: 'Maize' },
  { crop: 'Tomatoes', days: '60–85', difficulty: 'Medium', companion: 'Basil' },
  { crop: 'Spinach', days: '40–50', difficulty: 'Easy', companion: 'Strawberries' },
  { crop: 'Carrots', days: '70–80', difficulty: 'Medium', companion: 'Onions' },
  { crop: 'Maize', days: '90–120', difficulty: 'Medium', companion: 'Beans & Squash' },
]

function StarterCrops() {
  return (
    <section id="crops" className="section">
      <div className="container">
        <h2>Easy Starter Crops</h2>
        <div className="table-wrapper">
          <table className="crop-table">
            <thead>
              <tr>
                <th scope="col">Crop</th>
                <th scope="col">Days to Harvest</th>
                <th scope="col">Difficulty</th>
                <th scope="col">Good Companion</th>
              </tr>
            </thead>
            <tbody>
              {crops.map(({ crop, days, difficulty, companion }) => (
                <tr key={crop}>
                  <td>{crop}</td>
                  <td>{days}</td>
                  <td>{difficulty}</td>
                  <td>{companion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default StarterCrops
