import React from "react";
import "./styles.css";

function getQueryNames() {
  const params = new URLSearchParams(window.location.search);
  const namesParam = params.get("names");
  return namesParam ? namesParam.split(",").map((name) => name.trim()) : [];
}

function shuffle(array) {
  return array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}

function App() {
  let names = getQueryNames();

  if (names.length === 0) {
    names = ["Matthew", "Mark", "Luke", "John"];
  }

  names = shuffle(names);

  return (
    <div className="container">
      {names.map((name, index) => (
        <div key={index} className="name-block">
          <strong>{name}</strong>
        </div>
      ))}
    </div>
  );
}

export default App;
