import { useState, useEffect } from "react";

const API_URL = "https://v2.jokeapi.dev/joke/Programming?safe-mode";

async function getJokeFromApi() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Could not load a joke.");
  }

  const data = await response.json();
  if (data.error) {
    throw new Error("Could not load a joke.");
  }

  return data;
}

export default function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showPunchline, setShowPunchline] = useState(false);

  const fetchJoke = async () => {
    setLoading(true);
    setError(null);
    setShowPunchline(false);
    setJoke(null);

    try {
      const data = await getJokeFromApi();
      setJoke(data);
    } catch {
      setError("Oops! Failed to fetch a joke. Try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">

        
        <div className="flex items-center gap-2 mb-6">
          <span className="text-3xl">😂</span>
          <h1 className="text-2xl font-bold text-gray-800"> Joke Generator</h1>
        </div>

        {/* Card Content */}
        <div className="min-h-36 flex flex-col justify-center">
          {loading && (
            <div className="space-y-3 animate-pulse">
              <div className="h-4 bg-gray-200 rounded-full w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded-full w-full"></div>
              <div className="h-4 bg-gray-200 rounded-full w-5/6"></div>
            </div>
          )}

          {error && !loading && (
            <div className="text-center">
              <p className="text-4xl mb-2">⚠️</p>
              <p className="text-red-500 text-sm">{error}</p>
            </div>
          )}

          {joke && !loading && (
            <div>
            
              {joke.type === "single" && (
                <p className="text-gray-700 text-lg leading-relaxed">{joke.joke}</p>
              )}

          
              {joke.type === "twopart" && (
                <div className="space-y-4">
                  <p className="text-gray-700 text-lg leading-relaxed">
                     {joke.setup}
                  </p>

                  {showPunchline ? (
                    <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
                      <p className="text-indigo-700 text-lg font-semibold leading-relaxed">
                         {joke.delivery}
                      </p>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowPunchline(true)}
                      className="w-full border-2 border-dashed border-gray-300 rounded-xl py-3 text-gray-400 text-sm hover:border-indigo-400 hover:text-indigo-500 transition-colors duration-200 cursor-pointer"
                    >
                      Click to reveal punchline 👇
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Divider */}
        <hr className="my-6 border-gray-100" />

        {/* Next Joke Button */}
        <button
          onClick={fetchJoke}
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors duration-200 cursor-pointer"
        >
          {loading ? "Loading..." : "🎲 Next Joke"}
        </button>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-4">
          Powered by JokeAPI · Safe Mode On
        </p>
      </div>
    </div>
  );
}
