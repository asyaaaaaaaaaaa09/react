
import React from "react";

interface MatchListProps {
  matches: any[];
}

const MatchList: React.FC<MatchListProps> = ({ matches }) => {
  return (
    <div>

      {matches.map((match: any) => (

        <div key={match.matchID}>

          <h3>
            {match.team1.teamName} - {match.team2.teamName}
          </h3>

          <p>
            Datum: {new Date(match.matchDateTime).toLocaleDateString("de-DE")}
          </p>

          <p>
            Ergebnis: {match.matchResults.length > 0
              ? match.matchResults[0].pointsTeam1 + " : " + match.matchResults[0].pointsTeam2
              : "Noch kein Ergebnis"}
          </p>

          <p>Tore:</p>

          {match.goals?.map((goal: any) => (
            <p key={goal.goalID}>
              {goal.goalGetterName || "Unbekannt"} - {goal.matchMinute} Minute
            </p>
          ))}

          <hr />

        </div>

      ))}

    </div>
  );
};

export default MatchList;
