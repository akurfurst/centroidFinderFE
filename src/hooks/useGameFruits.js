import { useState } from "react";


export default function useGameFruits() {
    const [fruits, setFruits] = useState([]);

    // Adds a new fruit to the game
    function addFruit(spawnType, spawnPosition) {
        const newFruit = new spawnType(spawnPosition);
        setFruits(oldFruits => [newFruit, ...oldFruits]);
    }

    // Removes fruit from game
    function removeFruit(target) {
        setFruits(oldFruits => oldFruits.filter(el => el !== target))
    }

    // Removes every fruit
    function clearFruits() {
        setFruits([]);
    }

    return { fruits, addFruit, removeFruit, clearFruits }
}