import React from "react";
import Plantes from "./Plantes";
import dataPlantes from "../assets/data/plantes";
import { Col } from "react-bootstrap";

function ListePlantes({ recherche }) {
  const plantesFiltrees = dataPlantes.filter((plante) =>
    plante.nom.toLowerCase().includes(recherche.toLowerCase()),
  );

  return (
    <>
      <div className="nombre-plantes">
        <p>
          {plantesFiltrees.length} / {dataPlantes.length}
        </p>
      </div>
      <div className="row">
        {plantesFiltrees.map((elt) => (
          <Col lg={3} md={4} sm={6} xs={12} key={elt.id}>
            <Plantes {...elt} />
          </Col>
        ))}
      </div>
    </>
  );
}

export default ListePlantes;
