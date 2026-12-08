// The fruit-player brain
// It's the brain, insane. Membrane. heh, yeah.
// I'll call him Brian

import { useEffect, useRef, useState } from "react";
import { getImageOfGame } from "../FruitNinja/imageFinder";

// How often a frame is processed
// Thinks per second
const THINK_RATE = 25;

async function getFruitCoordinates(image) {
    // return [{x: 600, y: 300}];
    const res = await fetch("/fruits/process", {
        method: "POST",
        body: image,
    });
    if (!res.ok) throw new Error(`Processing failed: ${res.status}`);

    const data = await res.json();
    return {
        coordinates: data.coordinates,
        bombCoordinates: data.bombCoordinates,
    };
}

export default function useGameAuto(playing, sliceFunc, pageRef) {
    const [coordinate, setCoordinate] = useState([]);
    const [bombs, setBombs] = useState([]);
    const sliceRef = useRef(sliceFunc);
    useEffect(() => {
        sliceRef.current = sliceFunc;
    }, [sliceFunc])


    useEffect(() => {
        if (!playing) return;
        // When it thinks
        async function onThink() {
            // Capture an image of the game
            const image = await getImageOfGame(pageRef.current);

            // With the image of the game, get the locations of the fruit
            const {coordinates, bombCoordinates} = await getFruitCoordinates(image) || [];
            setCoordinate(coordinates);
            setBombs(bombCoordinates);
            // Take the data and call slice on the coordinates
            coordinates.forEach(({x, y}) => {
                const sliceX = x * 8;
                const sliceY = y * 8;

                const bombAtSlicePoint = bombCoordinates.some(bomb => {
                    const dx = sliceX - bomb.x * 8;
                    const dy = sliceY - bomb.y * 8;
                    return Math.hypot(dx, dy) <= 75;
                });

            if (!bombAtSlicePoint) {
                sliceRef.current(sliceX, sliceY);
            }
        });
        }

        const thinkInterval = setInterval(() => {
            onThink();
        }, 1000 / THINK_RATE)

        return () => {
            clearInterval(thinkInterval);
        }
    }, [playing, pageRef])

    return [coordinate, bombs];
}