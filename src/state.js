import { PJM_ELEMENTARY, PJM_ADVANCE } from "./words.js";

const LOCAL_STORAGE_KEY = "pata-flashcard-data";

export const useState = () => {
  const setWordState = (word, state) => {
    const data = getWordsWithState();
    data[word] = state;

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));

    return data;
  };
  const getWordsWithState = () => {
    const storedData = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || "{}");
    const defaultObject = Object.fromEntries(getWordsArrayNoWeights().map((aWord) => [aWord, 0]));

    return { ...defaultObject, ...storedData };
  };
  const getWordsArrayNoWeights = () => {
    return [...PJM_ELEMENTARY, ...PJM_ADVANCE];
  };

  return { setWordState, getWordsWithState, getWordsArrayNoWeights };
};
