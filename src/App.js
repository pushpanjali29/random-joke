import { useState } from "react";
import "./App.css";

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchJoke = async () => {
    setLoading(true);
    setError(false);

    try {
      const res = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
      );

      if (!res.ok) {
        throw new Error("Failed");
      }

      const data = await res.json();
      setJoke(`${data.setup} ${data.punchline}`);
    } catch (err) {
      setError(true);
      setJoke(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="card">
        <h1>Random Joke</h1>
        <p>Click the button to fetch a fresh one.</p>

        <button onClick={fetchJoke} disabled={loading}>
          {loading ? "Fetching..." : "Fetch joke"}
        </button>

        {!joke && !error && <p>No joke yet.</p>}

        {joke && <p>{joke}</p>}

        {error && (
          <>
            <p className="error">Could not fetch a joke. Try again.</p>
            <button className="link-btn" onClick={fetchJoke}>
              Try again
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
