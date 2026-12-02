import React, { useState } from "react";
import Plantes from "./Plantes";
import dataPlantes from "../assets/data/plantes";
import { Row, Col } from "react-bootstrap";

function ListePlantes() {
  const [cpt, SetCpt] = useState(0);
  return (
    <>
      <div className="row">
        <h2>Listes des plantes : </h2>
        {dataPlantes.map((elt) => {
          return (
            <Col lg={3} md={4} sm={6} xs={12}>
              <Plantes {...elt} />
            </Col>
          );
        })}
      </div>
      <div>
        <button onClick={() => SetCpt(cpt + 1)}>+1</button>
        <button onClick={() => SetCpt(0)}>Reset</button>
        <button onClick={() => SetCpt(cpt - 1)}>-1</button>
        <p>Vous avez cliquer {cpt} fois</p>
      </div>
    </>
  );
}

export default ListePlantes;
