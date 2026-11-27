
import { useEffect, useState } from "react";
import MatchList from "./Matchlist";

function App() {

  const [matches, setMatches] = useState<any[]>([]);

  useEffect(() => {

    //  erstellen eine Anfrage an die API.
    const request = new XMLHttpRequest();

    //  wählen GET und geben die API-Adresse an.
    request.open("GET", "https://api.openligadb.de/getmatchdata/wm2026/2026");

    // Wenn die Antwort kommt, speichern  die Spiele.
    request.onload = function () {
      const data = JSON.parse(request.responseText);
      setMatches(data);
    };

    //  starten die Anfrage.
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
