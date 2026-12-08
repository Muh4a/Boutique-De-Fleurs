import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

function Plantes({ nom, prix, categorie, arrosage, image, description }) {
  return (
    <Card style={{ height: "100%" }}>
      <Card.Img
        variant="top"
        src={image}
        style={{ height: "250px", borderRadius: "5px" }}
      />
      <Card.Body>
        <Card.Title>{nom}</Card.Title>
        <Card.Text>{categorie}</Card.Text>
        <Card.Text>${prix}</Card.Text>
        <div>
          {arrosage === "Faible"
            ? "💧"
            : arrosage === "Modéré"
              ? "💧💧"
              : "💧💧💧"}
        </div>
        <Card.Text>{description}</Card.Text>
        <Button variant="primary">Details</Button>
      </Card.Body>
    </Card>
  );
}

export default Plantes;
