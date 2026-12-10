import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { INITIAL_CATEGORIES, INITIAL_ENTRIES, INITIAL_SETTINGS } from "./data/initialData";
import PortalPage from "./pages/PortalPage";
import CardDetailPage from "./pages/CardDetailPage";

export default function App() {
  const [entries] = useState(INITIAL_ENTRIES);
  const [categories] = useState(INITIAL_CATEGORIES);
  const [settings] = useState(INITIAL_SETTINGS);
  const [prefill, setPrefill] = useState("");

  function openChat(question = "") {
    if (question) setPrefill(question);
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-canvas-alabaster">

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 bg-canvas-alabaster">
        <Routes>
          <Route
            path="/"
            element={
              <PortalPage
                entries={entries}
                categories={categories}
                settings={settings}
                prefillQuestion={prefill}
                clearPrefill={() => setPrefill("")}
              />
            }
          />
          <Route
            path="/kartu/:id"
            element={
              <div className="lg:col-span-12 p-3xl">
                <CardDetailPage entries={entries} onAskChatbot={openChat} />
              </div>
            }
          />
        </Routes>
      </main>

    </div>
  );
}
