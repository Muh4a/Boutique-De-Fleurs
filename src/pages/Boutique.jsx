import React from "react";
import ListePlantes from "../components/ListePlantes";
import SearchBar from "../components/SearchBar";
import { useState } from "react";

function Boutique() {
  const [recherche, setRecherche] = useState("");
  return (
    <>
      <SearchBar recherche={recherche} setRecherche={setRecherche} />
      <ListePlantes recherche={recherche} />
    </>
  );
}

export default Boutique;
