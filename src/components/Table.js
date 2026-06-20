import { useState } from "react";
import TableHead from './TableHead.js';
import TableBody from './TableBody.js';
import Filter from './Filter.js';
import Sorter from './Sorter.js';

const Table = (props) => {

  const [activePage, setActivePage] = useState("1");

  const updateFilter = (arr) => {
    props.filtering(arr); 
    setActivePage("1");
  };

  const applySort = (levels) => {
    if (levels.length === 0) {
      props.filtering(props.fullData);
      setActivePage("1");
      return;
    }

    const sorted = [...props.data].sort((a, b) => {
      for (const level of levels) {
        const { field, order } = level;
        const valA = a[field];
        const valB = b[field];

        if (valA !== valB) {
          const isAsc = order === "asc";
          if (typeof valA === "string") {
            return isAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
          } else {
            return isAsc ? valA - valB : valB - valA;
          }
        }
      }
      return 0;
    });

    props.filtering(sorted);
    setActivePage("1");
  };

  const amountRows = Number(props.amountRows)
  const n = Math.ceil(props.data.length / amountRows);
  const arr = Array.from({ length: n }, (v, i) => i + 1);

  const changeActive = (event) => {
    setActivePage(event.target.innerHTML);
  };

  const pages = arr.map((item, index) => (
    <span
      key={index}
      onClick={changeActive}
      className={activePage === String(item) ? "active-page" : "page-number"}
    >
      {item}
    </span>
  ));

  return (
    <>
      <Sorter sorting={applySort} />
      <Filter filtering={updateFilter} fullData={props.fullData} />
      <table>
        <TableHead head={Object.keys(props.fullData[0])} />
        <TableBody
          body={props.data}
          amountRows={amountRows}
          numPage={activePage}
        />
      </table>
      {<div>{pages}</div>}
    </>
  );
};

export default Table;