import { useState } from "react";
import "./App.css";
import  Search  from "./components/search";

function App() {

const [SearchTerm, SetSearchTerm ] = useState('')

  return (
    <main>
      <div className="pattern" />

      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="Hero Banner" />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
            Without the Hassle
          </h1>
        </header>
        <Search SearchTerm={SearchTerm} SetSearchTerm={SetSearchTerm}/>
        <h1 className="text-white">{SearchTerm}</h1>
      </div>
    </main>
  );
}

export default App;
