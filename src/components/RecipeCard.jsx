import React from "react";
import { Card } from "antd";

const { Meta } = Card;

const RecipeCard = ({ recipe }) => (
  <Card
    style={{ flex: 1 }}
    hoverable
    cover={<img alt={recipe.name} src={recipe.image} />}
  >
    <Meta title={recipe.name} description={recipe.ingredients.join(", ")} />
  </Card>
);

export default RecipeCard;
