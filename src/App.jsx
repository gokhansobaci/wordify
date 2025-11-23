import { useState } from "react";
import HomePage from "./components/HomePage";
import LearnWordsPage from "./components/LearnWordsPage";
import AddWordPage from "./components/AddWordPage";

function App() {
  const [page, setPage] = useState("home"); // "home" | "learn" | "add"

  return (
    <>
      {page === "home" && (
        <HomePage
          onStartLearning={() => setPage("learn")}
          onGoToAddWord={() => setPage("add")}
        />
      )}

      {page === "learn" && (
        <LearnWordsPage onBackHome={() => setPage("home")} />
      )}

      {page === "add" && (
        <AddWordPage onBackHome={() => setPage("home")} />
      )}
    </>
  );
}

export default App;
