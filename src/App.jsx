import { useState, useEffect } from "react";
import MoodSlider from "./components/MoodSlider";
import TaskBoard from "./components/TaskBoard";
import ScatteredTaskBoard from "./components/ScatteredTaskBoard";
import { moodTasks } from "./data/models";
import {
  getMoodFromSlider,
  buildReflectionSentence,
  getSuggestions,
} from "./logic/moodLogic";

function App() {
  const [sliderValue, setSliderValue] = useState(60);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Derived state
  const currentMood = getMoodFromSlider(sliderValue);
  const reflectionSentence = buildReflectionSentence(currentMood);
  const suggestionList = getSuggestions(currentMood);
  
  // Get tasks for the current mood, default to Centered if not found
  const currentTasks = currentMood ? moodTasks[currentMood.id] : moodTasks["Centered"];

  // Initial tasks for scattered view (always Centered to match initial slider)
  const initialTasks = moodTasks["Centered"];

  // Helper to format bold text
  const formatText = (text) => {
    return text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  };

  const handleSliderChange = (value) => {
    setSliderValue(value);
    if (!hasInteracted) {
      setHasInteracted(true);
    }
  };

  // Apply theme
  useEffect(() => {
    if (currentMood) {
      const root = document.documentElement;
      root.style.setProperty("--accent", currentMood.theme.thumbColor);
      root.style.setProperty("--bg", currentMood.theme.backgroundColor);
    }
  }, [currentMood]);

  return (
    <div className="app-container">
      <header>
        <h1>
          {!hasInteracted ? "How are you feeling?" : currentMood?.label || "Mood"}
        </h1>
      </header>

      <main>
        <MoodSlider value={sliderValue} onChange={handleSliderChange} />

        {!hasInteracted ? (
          <ScatteredTaskBoard tasks={initialTasks} />
        ) : (
          <>
            <div className="reflection-area">
              <p
                dangerouslySetInnerHTML={{
                  __html: formatText(reflectionSentence),
                }}
              />
              {suggestionList.length > 0 && (
                <ul className="suggestions">
                  {suggestionList.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              )}
            </div>

            <TaskBoard tasks={currentTasks} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
