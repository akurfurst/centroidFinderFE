import { useEffect, useState } from "react";

export default function useGameLoop(playing, tickRate) {
    const [tick, setTick] = useState(0);

    // Create tick-interval
    useEffect(() => {
        if (!playing) return;
        const tickInterval = setInterval(() => {
            setTick((old) => {
                return old + 1
            });
        }, 1000 / tickRate)
        return () => clearInterval(tickInterval);
    }, [playing, tickRate]);

    return { tick }
}