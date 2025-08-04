interface SearchProps {
  props: string;
  SearchTerm: string;
  SetSearchTerm: string;
}

const Search = ({ SearchTerm, SetSearchTerm: SearchProps }) => {
  return (
    <div className="search">
      <div>
        <img src="search.svg" alt="search" />
        <input type="text" placeholder="Search through thousands of movies"
        value={SearchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}/>
      </div>
    </div>
  );
};

export default Search;
