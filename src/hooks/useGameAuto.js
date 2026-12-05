// The fruit-player brain
// It's the brain, insane. Membrane. heh, yeah.
// I'll call him Brian

import { useEffect, useRef } from "react";
import { getImageOfGame } from "../FruitNinja/imageFinder";

// How often a frame is processed
// Thinks per second
const THINK_RATE = 5;
// How often the status of a frame is checked
// Checks per second
const CHECK_RATE = 4;

async function processFrame(image) {
    // Post to start frame processing
    const jobId = await fetch("/fruits/process", {
        method: "POST",
        body: JSON.stringify({ image }),
        headers: { "Content-Type": "application/json" }
    })
        .then(res => res.json())
        .catch(e => {
            console.error(`fetch POST failed: ${e}`);
            return null;
        });
    return jobId;
}

async function getResult(jobId) {
    return new Promise((resolve, reject) => {
        const interval = setTimeout(async () => {
            const data = await fetch(`/fruits/status/${jobId}`, {
                method: "GET"
            })
            .then(res => res.ok ? res.json() : { status: undefined })
            .catch(e => console.error(`fetch GET failed: ${e}`));

            switch (data.status) {
                case "done":
                    // Pull out the result data
                    // clearInterval(interval);
                    resolve( {x: 0, y: 0} ); //TODO: Replace with actual result
                    break;
                case "error":
                    // clearInterval(interval);
                    reject(new Error("Backend failed to process frame"));
                    break;
            }
        }, (1000 / CHECK_RATE));
    })
}

async function getFruitCoordinates(frame) {
    // return [{x: 600, y: 300}];
    return await processFrame(frame)
        .then(jobId => getResult(jobId))
        .catch(e => console.error(`Failed to get fruit coordinates: ${e}`));
}

export default function useGameAuto(playing, sliceFunc, pageRef) {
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
            // Take the data and call slice on the coordinates
            coordinates.forEach(({x, y}) => {
                sliceRef.current(x, y)
        });
        }

        const thinkInterval = setInterval(() => {
            onThink();
        }, 1000 / THINK_RATE)

        return () => {
            clearInterval(thinkInterval);
        }
    }, [playing, pageRef])
}