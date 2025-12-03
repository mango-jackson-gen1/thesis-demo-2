import { moods, categories } from "../data/models";

export function getMoodFromSlider(value) {
  return moods.find((mood) => value >= mood.range[0] && value <= mood.range[1]);
}

export function buildReflectionSentence(mood) {
  if (!mood || !mood.bodyCopy || mood.bodyCopy.length === 0) return "";
  return mood.bodyCopy[0];
}

export function getSuggestions(mood) {
  if (!mood || !mood.bodyCopy || mood.bodyCopy.length < 2) return [];
  return mood.bodyCopy.slice(1);
}

export function sortTasks(tasks, sortingRules) {
  if (!sortingRules) return tasks;

  // Helper to get effort (use task effort or category baseline)
  const getEffort = (task) => {
    if (task.effort !== undefined) return task.effort;
    const cat = categories[task.category];
    return cat ? cat.baselineEffort : 3; // Default to 3 if unknown
  };

  // Helper to get category priority index
  const getCategoryPriority = (task, priorityList) => {
    const index = priorityList.indexOf(task.category);
    return index === -1 ? 999 : index;
  };

  const { primarySort, secondarySort, categoryPriority } = sortingRules;

  return [...tasks].sort((a, b) => {
    let diff = 0;

    // Primary Sort
    switch (primarySort) {
      case "effort_asc":
        diff = getEffort(a) - getEffort(b);
        break;
      case "effort_desc":
        diff = getEffort(b) - getEffort(a);
        break;
      case "category_priority":
        diff =
          getCategoryPriority(a, categoryPriority) -
          getCategoryPriority(b, categoryPriority);
        break;
      case "category_priority_then_effort_asc":
        diff =
          getCategoryPriority(a, categoryPriority) -
          getCategoryPriority(b, categoryPriority);
        if (diff === 0) {
          diff = getEffort(a) - getEffort(b);
        }
        break;
      default:
        diff = 0;
    }

    if (diff !== 0) return diff;

    // Secondary Sort
    switch (secondarySort) {
      case "duration_asc":
        return a.durationMinutes - b.durationMinutes;
      case "duration_desc":
        return b.durationMinutes - a.durationMinutes;
      case "effort_desc":
        return getEffort(b) - getEffort(a);
      default:
        return 0;
    }
  });
}
