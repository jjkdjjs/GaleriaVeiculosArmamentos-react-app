import React, { useState } from "react";
import Card, { Header } from "../../components/Card";

function Home() {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("");

  return (
    <>
      <Header
        search={search}
        setSearch={setSearch}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
      />
      <Card
        search={search}
        selectedType={selectedType}
      />
      <footer>
        <span id="year">{new Date().getFullYear()}</span>
      </footer>
    </>
  );
}

export default Home;