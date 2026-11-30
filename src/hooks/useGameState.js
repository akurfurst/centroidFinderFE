import { useState } from "react";


export default function(setFruits) {
    const [lives, setLives] = useState(3);
    const [playing, setPlaying] = useState(false);

    // Removes player lives, ending the game if none remain
    function loseLife(amount) {
        setLives(l => {
            const newAmount = l - amount
            if (newAmount <= 0) {
                setPlaying(false)
                setFruits([])
            }
            return newAmount
        })
    }

    // Starts the Game
    function startGame() {
        setLives(3);
        setPlaying(true);
    }

    return { lives, playing, loseLife, startGame }
}