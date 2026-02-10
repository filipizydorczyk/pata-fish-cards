import { PJM_ELEMENTARY, PJM_ADVANCE } from "./words.js";

const LOCAL_STORAGE_KEY = "pata-flashcard-data";

export const useState = () => {
  const setWordState = (word, state) => {
    const data = getWordsWithState();
    data[word] = state;

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));

    return data;
  };
  const getWordsWithState = (filterState) => {
    const storedData = Object.fromEntries(
      Object.entries(JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || "{}")).filter((key, val) => {
        if (filterState === "basic") {
          return PJM_ELEMENTARY.includes(key);
        }

        if (filterState === "advance") {
          return PJM_ADVANCE.includes(key);
        }

        return true;
      })
    );
    const defaultObject = Object.fromEntries(
      getWordsArrayNoWeights()
        .filter((aWord) => {
          if (filterState === "basic") {
            return PJM_ELEMENTARY.includes(aWord);
          }

          if (filterState === "advance") {
            return PJM_ADVANCE.includes(aWord);
          }

          return true;
        })
        .map((aWord) => [aWord, 0])
    );

    return { ...defaultObject, ...storedData };
  };
  const getWordsArrayNoWeights = () => {
    return [...PJM_ELEMENTARY, ...PJM_ADVANCE];
  };
  const resetState = () => {
    const defaultObject = Object.fromEntries(getWordsArrayNoWeights().map((aWord) => [aWord, 0]));
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(defaultObject));
  };

  return { setWordState, getWordsWithState, getWordsArrayNoWeights, resetState };
};
