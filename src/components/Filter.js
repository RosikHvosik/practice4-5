import { useState } from "react";

const Filter = (props) => {
  //props.fullData - полные данные
  //props.filtering - обновляем данные в таблице функция берем из table updateFilter
  const [filterValues, setFilterValues] = useState({
    "Название": "",
    "Жанр": "",
    "Страна": "",
    "Режиссёр": "",
    "Год от": "",
    "Год до": "",
    "Продолжительность от": "",
    "Продолжительность до": "",
    "Рейтинг от": "",
    "Рейтинг до": ""
  });

 
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFilterValues(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    
    const filterField = {
      "Название": filterValues["Название"].toLowerCase(),
      "Жанр": filterValues["Жанр"].toLowerCase(),
      "Страна": filterValues["Страна"].toLowerCase(),
      "Режиссёр": filterValues["Режиссёр"].toLowerCase(),
      "Год": [
        filterValues["Год от"] === "" ? -Infinity : Number(filterValues["Год от"]),
        filterValues["Год до"] === "" ? Infinity : Number(filterValues["Год до"])
      ],
      "Продолжительность": [
        filterValues["Продолжительность от"] === "" ? -Infinity : Number(filterValues["Продолжительность от"]),
        filterValues["Продолжительность до"] === "" ? Infinity : Number(filterValues["Продолжительность до"])
      ],
      "Рейтинг": [
        filterValues["Рейтинг от"] === "" ? -Infinity : Number(filterValues["Рейтинг от"]),
        filterValues["Рейтинг до"] === "" ? Infinity : Number(filterValues["Рейтинг до"])
      ]
    };

    let arr = props.fullData;

    for (const key of ["Название", "Жанр", "Страна", "Режиссёр"]) {
      if (filterField[key]) {
        arr = arr.filter(item => 
          item[key].toLowerCase().includes(filterField[key])
        );
      }
    }

    for (const key of ["Год", "Продолжительность", "Рейтинг"]) {
      const [min, max] = filterField[key];
      arr = arr.filter(item => 
        item[key] >= min && item[key] <= max
      );
    }

    props.filtering(arr);
  };

  const handleReset = (event) => {
    event.preventDefault();
    setFilterValues({
      "Название": "",
      "Жанр": "",
      "Страна": "",
      "Режиссёр": "",
      "Год от": "",
      "Год до": "",
      "Продолжительность от": "",
      "Продолжительность до": "",
      "Рейтинг от": "",
      "Рейтинг до": ""
    });
    props.filtering(props.fullData);
  };

  return (
    <form onSubmit={handleSubmit} onReset={handleReset}>
      <h4>Фильтры</h4>
      <p>
        <label>Название: </label>
        <input name="Название" type="text" value={filterValues["Название"]} onChange={handleChange} />
      </p>
      <p>
        <label>Жанр: </label>
        <input name="Жанр" type="text" value={filterValues["Жанр"]} onChange={handleChange} />
      </p>
      <p>
        <label>Страна: </label>
        <input name="Страна" type="text" value={filterValues["Страна"]} onChange={handleChange} />
      </p>
      <p>
        <label>Режиссёр: </label>
        <input name="Режиссёр" type="text" value={filterValues["Режиссёр"]} onChange={handleChange} />
      </p>
      <p>
        <label>Год от: </label>
        <input name="Год от" type="number" value={filterValues["Год от"]} onChange={handleChange} />
        <label> до: </label>
        <input name="Год до" type="number" value={filterValues["Год до"]} onChange={handleChange} />
      </p>
      <p>
        <label>Продолжительность от: </label>
        <input name="Продолжительность от" type="number" value={filterValues["Продолжительность от"]} onChange={handleChange} />
        <label> до: </label>
        <input name="Продолжительность до" type="number" value={filterValues["Продолжительность до"]} onChange={handleChange} />
      </p>
      <p>
        <label>Рейтинг от: </label>
        <input name="Рейтинг от" type="number" step="0.1" value={filterValues["Рейтинг от"]} onChange={handleChange} />
        <label> до: </label>
        <input name="Рейтинг до" type="number" step="0.1" value={filterValues["Рейтинг до"]} onChange={handleChange} />
      </p>
      <p>
        <button type="submit">Фильтровать</button>
        <button type="reset">Очистить фильтр</button>
      </p>
      <p>
        <label> Поле для сортировкми</label>
      </p>
    </form>
  );
};

export default Filter;