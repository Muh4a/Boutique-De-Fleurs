import React from "react";
import { Form } from "react-bootstrap";

function SearchBar({ recherche, setRecherche }) {
  return (
    <>
      <Form.Control
        type="text"
        placeholder="🔎Rechercher une plante..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        className="w-25 ms-auto"
        style={{ marginBottom: "10px" }}
      />
    </>
  );
}

export default SearchBar;
