import { useEffect, useState } from "react";
import MatchList from "./Matchlist";
import "./App.css";

function App() {
  const [matches, setMatches] = useState<any[]>([]);

  useEffect(() => {
    const request = new XMLHttpRequest();

    request.open("GET", "https://api.openligadb.de/getmatchdata/wm2026/2026");

    request.onload = function () {
      const data = JSON.parse(request.responseText);
      setMatches(data);
    };

    request.send();
  }, []);

  return (
    <div>
      <h1>Football History</h1>
      <p>Alle Spiele der WM 2026</p>

      <MatchList matches={matches} />
    </div>
  );
}

export default App;
