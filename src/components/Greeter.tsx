import { ChangeEvent, useState } from "react";
import { invoke } from "@tauri-apps/api/core";

const Greeter = () => {
  const [name, setName] = useState<string>("");
  const [greeting, setGreeting] = useState<string>("");

  async function handleClick(): Promise<void> {
    console.log("calling greet:", name);
    invoke<string>("greet", {
      name: name,
    }).then((message) => {
      setGreeting(message);
      console.log(message);
    });
  }

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  return (
    <>
      <input
        type="text"
        id="greet-input"
        placeholder="Enter your name..."
        value={name}
        onChange={handleNameChange}
      />
      <button onClick={handleClick}>Greet</button>
      {greeting && <p id="greet-message">{greeting}</p>}
    </>
  );
};

export default Greeter;
