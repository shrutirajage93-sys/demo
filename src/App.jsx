import { useState } from "react";
import { supabase } from "./supabase";

function App() {
  const [name, setName] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const { error } = await supabase
      .from("student")
      .insert([
        { name: name }
      ]);

    if (error) {
      alert(error.message);
    } else {
      alert("Data submitted successfully!");
      setName("");
    }
  }

  return (
    <div>
      <h1>Supabase Demo</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <button type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;