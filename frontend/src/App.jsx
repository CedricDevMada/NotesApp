import { useState } from "react";
import "./App.css";
import CategoryList from "./components/CategoryList";
import NoteList from "./components/NoteList";
function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  const triggerNotesRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };
  return (
    <div className="dashboard">
      <CategoryList onCategoryChange={triggerNotesRefresh} />
      <NoteList refreshKey={refreshKey} />
    </div>
  );
}

export default App;
