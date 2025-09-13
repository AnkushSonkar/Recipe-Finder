import React, { useState, useEffect } from "react";
import { Layout, Spin, Alert } from "antd";
import { fetchRecipes } from "../services/api";
import SearchBar from "../components/SearchBar";
import RecipeList from "../components/RecipeList";
import AppHeader from "../components/Header";
import AppFooter from "../components/Footer";

const { Content } = Layout;

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getRecipes = async () => {
      try {
        const data = await fetchRecipes();
        setRecipes(data);
        setFilteredRecipes(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getRecipes();
  }, []);

  const handleSearch = (searchTerm) => {
    const filtered = recipes.filter((recipe) =>
      recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredRecipes(filtered);
  };

  if (loading) return <Spin size="large" />;
  if (error)
    return <Alert message="Error" description={error} type="error" showIcon />;

  return (
    <Layout>
      <AppHeader />
      <Content style={{ padding: "0 50px", minHeight: "85vh" }}>
        <SearchBar onSearch={handleSearch} />
        <RecipeList recipes={filteredRecipes} />
      </Content>
      <AppFooter />
    </Layout>
  );
};

export default Home;
