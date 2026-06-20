import './CSS/App.css';
import { useState } from "react";
import movies from './data.js';
import Table from './components/Table.js';
import Chart from './components/Chart.js';  // НОВОЕ

function App() {
  const [dataTable, setDataTable] = useState(movies);

  return (
    <div className="App">
      <h3>Рейтинг фильмов</h3>
      <Chart data={dataTable} />
      <Table 
        data={dataTable}
        fullData={movies}
        amountRows="15"  
        filtering={setDataTable}
      />
    </div>
  );
}

export default App;