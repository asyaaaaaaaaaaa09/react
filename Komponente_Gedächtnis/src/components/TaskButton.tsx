import React from "react";

type Props = { title: string; Priority?: string };

export default function TaskButton({ title, Priority = "Normal" }: Props) {
  const [isDone, setIsDone] = React.useState<boolean>(false);
  return (
    <div>
      <p>title: {title}</p>
      <p>Priority: {Priority}</p>
      <button onClick={() => setIsDone(!isDone)}>
        {isDone ? "Undo" : "Complete"}
      </button>
    </div>
  );
}
