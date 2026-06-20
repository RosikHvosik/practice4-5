import * as d3 from "d3";
import { useState } from "react";
import ChartDraw from "./ChartDraw";

const Chart = (props) => {
    const [ox, setOx] = useState("Жанр");
    const [oy, setOy] = useState([true, false]);
    const [type, setType] = useState("Точечная диаграмма");

    const handleSubmit = (event) => {
        event.preventDefault();
        setOx(event.target['ox'].value);
        setOy([event.target['oy'][0].checked, event.target['oy'][1].checked]);
        setType(event.target['type'].value);
    };

    const createArrGraph = (data, key) => {
        const groupObj = d3.group(data, d => d[key]);
        let arrGraph = [];
        for (let entry of groupObj) {
            let minMax = d3.extent(entry[1].map(d => d['Продолжительность']));
            arrGraph.push({ labelX: entry[0], values: minMax });
        }
        if (key === "Год") {
            arrGraph.sort((a, b) => a.labelX - b.labelX);
        }
        return arrGraph;
    };

    const isAnyChecked = oy[0] || oy[1];

    return (
        <>
            <h4>Визуализация</h4>
            <form onSubmit={handleSubmit}>
                <p>Значение по оси OX:</p>
                <div>
                    <input type="radio" name="ox" value="Жанр" defaultChecked={ox === "Жанр"} />
                    Жанр
                    <br />
                    <input type="radio" name="ox" value="Страна" />
                    Страна
                    <br />
                    <input type="radio" name="ox" value="Год" />
                    Год
                </div>

                <p>Значение по оси OY:</p>
                <div>
                    <input type="checkbox" name="oy" defaultChecked={oy[0] === true} />
                    Максимальная продолжительность
                    <br />
                    <input type="checkbox" name="oy" defaultChecked={oy[1] === true} />
                    Минимальная продолжительность
                </div>

                <p>Тип диаграммы
                    <select name="type" defaultValue={type}>
                        <option>Точечная диаграмма</option>
                        <option>Гистограмма</option>
                    </select>
                </p>

                <p>
                    <button type="submit">Построить</button>
                </p>
            </form>

            {isAnyChecked ? (
                <ChartDraw data={createArrGraph(props.data, ox)} oy={oy} type={type} />
            ) : (
                <p style={{ color: "red" }}>Выберите хотя бы одно значение по оси OY</p>
            )}
        </>
    );
};

export default Chart;