import React from "react";
import { Layout } from "antd";
import { BookOutlined } from "@ant-design/icons";

const { Header } = Layout;

const AppHeader = () => (
  <Header style={{ display: "flex" }}>
    <BookOutlined
      style={{ color: "white", fontSize: "20px", marginRight: "15px" }}
    />
    <h1 style={{ color: "white", margin: 0 }}>Recipe Finder</h1>
  </Header>
);

export default AppHeader;

// #1F1E24
// #6556CD
// #FACC15
// #18181B
