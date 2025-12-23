import { useState } from "react";
import "./Filters.css";

export default function Filters({ setCategory }) {
  const [open, setOpen] = useState(true);

  return (
    <aside className="filters">
      <label className="checkbox">
        <input type="checkbox" /> CUSTOMIZABLE
      </label>

      <div className="filter-section">
        <div className="filter-title" onClick={() => setOpen(!open)}>
          IDEAL FOR
        </div>

        {open && (
          <div className="filter-options">
            <button onClick={() => setCategory("ALL")}>All</button>
            <button onClick={() => setCategory("men's clothing")}>Men</button>
            <button onClick={() => setCategory("women's clothing")}>
              Women
            </button>
            <button onClick={() => setCategory("jewelery")}>Jewellery</button>
            <button onClick={() => setCategory("electronics")}>
              Electronics
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
