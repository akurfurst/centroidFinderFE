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
    return await fetch("/fruits/process", {
        method: "POST",
        body: image,
    })
    .then(res => res.ok && res.json())
    .then(data => data.coordinates)
    .catch(e => console.error(`Failed to get fruit coordinates: ${e}`));
}

export default function useGameAuto(playing, sliceFunc, pageRef) {
    const [coordinate, setCoordinate] = useState([]);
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
            const coordinates = await getFruitCoordinates(image) || [];
            setCoordinate(coordinates);
            // Take the data and call slice on the coordinates
            coordinates.forEach(({x, y}) => {
                sliceRef.current(x * 8, y * 8)
        });
        }

        const thinkInterval = setInterval(() => {
            onThink();
        }, 1000 / THINK_RATE)

        return () => {
            clearInterval(thinkInterval);
        }
    }, [playing, pageRef])

    return coordinate;
}