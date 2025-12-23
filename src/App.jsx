import React, { useState } from "react";
import { Helmet } from "react-helmet";

import Header from "./components/Header/Header";
import Filters from "./components/Filters/Filters";
import ProductGrid from "./components/ProductGrid/ProductGrid";
import Footer from "./components/Footer/Footer";

import "./styles.css";

const App = () => {
  const [category, setCategory] = useState("ALL");
  const [sort, setSort] = useState("RECOMMENDED");
  const [showFilters, setShowFilters] = useState(true);

  return (
    <>

      <Helmet>
        <title>Discover Products | Metta Muse</title>
        <meta
          name="description"
          content="Explore premium curated products across fashion, electronics and jewellery at Metta Muse."
        />
      </Helmet>

      <Header />

      <main className="plp">
        <section className="plp-header">
          <h1>Discover Our Products</h1>
          <p>
            Explore thoughtfully curated collections across fashion, lifestyle
            and accessories.
          </p>
        </section>

        <section className="plp-toolbar">
          <div className="toolbar-left">
            <span>3425 ITEMS</span>
            <button
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              {showFilters ? "HIDE FILTER" : "SHOW FILTER"}
            </button>
          </div>

          <select
            className="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="RECOMMENDED">RECOMMENDED</option>
            <option value="LOW_HIGH">PRICE : LOW TO HIGH</option>
            <option value="HIGH_LOW">PRICE : HIGH TO LOW</option>
          </select>
        </section>

        <section className="plp-body">
          {showFilters && <Filters setCategory={setCategory} />}
          <ProductGrid activeCategory={category} sort={sort} />
        </section>
      </main>

      <Footer />
    </>
  );
};

export default App;
