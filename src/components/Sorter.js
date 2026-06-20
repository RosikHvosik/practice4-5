import { useState } from "react";

const FIELDS = ["Название", "Жанр", "Страна", "Режиссёр", "Год", "Продолжительность", "Рейтинг"];
//props.sotring - функция сортировки беру ее из table.js applySort
const Sorter = (props) => {
  const [levels, setLevels] = useState([
    { field: "", order: "asc" },
    { field: "", order: "asc" },
    { field: "", order: "asc" }
  ]);

  const [sortfield, setSortField] = useState("")

  const getUsedFields = (currentIndex) => {
    const used = [];
    for (let i = 0; i < currentIndex; i++) {
      if (levels[i].field !== "") {
        used.push(levels[i].field);
      }
    }
    return used;
  };
//обработчик изменения уровня сортрровки
  const handleChange = (index, key, value) => {
    const newLevels = [...levels];
    //key это порядок или поле меняем
    newLevels[index][key] = value;
    setLevels(newLevels);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const activeLevels = levels.filter(l => l.field !== "");
    //передал данные по которым сортировать
    props.sorting(activeLevels);
  };

  const handleReset = (event) => {
    event.preventDefault();
    setLevels([
      { field: "", order: "asc" },
      { field: "", order: "asc" },
      { field: "", order: "asc" }
    ]);
    //вызвал sorting c пустыми данными
    props.sorting([]);
  };

  return (
    <form onSubmit={handleSubmit} onReset={handleReset}>
      <h4>Сортировка</h4>
      {[0, 1, 2].map(i => {
        const usedFields = getUsedFields(i);
        const availableFields = FIELDS.filter(f => !usedFields.includes(f));
        
        return (
          <p key={i}>
            <label>Уровень {i + 1}: </label>
            <select 
              value={levels[i].field}
              onChange={(e) => handleChange(i, "field", e.target.value)}
            >
              <option value="">нет</option>
              {availableFields.map(f => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
            <select 
              value={levels[i].order}
              onChange={(e) => handleChange(i, "order", e.target.value)}
            >
              <option value="asc">По возрастанию</option>
              <option value="desc">По убыванию</option>
            </select>
          </p>
        );
      })}
      <p>
        <button type="sumbit">Применить</button>
        <button type="reset">Сбросить</button>
      </p>
      <p>
        <input type="text" value={sortfield}  onChange={(e) => setSortField(e.target.value)}></input>
        <button onClick={(e) => handleChange(0, "field", sortfield)}>Сортировать</button>
      </p>
    </form>
  );
};

export default Sorter;