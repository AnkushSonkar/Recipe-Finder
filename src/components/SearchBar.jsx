import { Input } from "antd";
import { debounce } from "lodash";

const { Search } = Input;

const SearchBar = ({ onSearch }) => {
  const handleSearch = debounce((value) => {
    onSearch(value);
  }, 300);

  return (
    <Search
      className="search-bar"
      placeholder="Search recipes"
      onChange={(e) => handleSearch(e.target.value)}
      style={{ display: "block", margin: "20px auto", width: "80%" }}
    />
  );
};

export default SearchBar;
