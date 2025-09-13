import React from "react";
import { Row, Col } from "antd";
import RecipeCard from "./RecipeCard";

const RecipeList = ({ recipes }) =>
  recipes.length === 0 ? (
    <div
      style={{
        textAlign: "center",
        alignItems: "center",
        marginTop: "35vh",
      }}
    >
      <h2>No recipes found</h2>
      <p>
        Try adjusting your search or filter to find what you're looking for.
      </p>
    </div>
  ) : (
    <Row gutter={[16, 16]}>
      {recipes.map((recipe) => (
        <Col
          key={recipe.id}
          xs={24}
          sm={12}
          md={8}
          lg={6}
          style={{ display: "flex" }}
        >
          <RecipeCard recipe={recipe} />
        </Col>
      ))}
    </Row>
  );

export default RecipeList;
