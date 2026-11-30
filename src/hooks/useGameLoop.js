import { useEffect, useState } from "react";

export default function useGameLoop(playing, tickRate, onTick) {
    const [tick, setTick] = useState(0);

    // Create tick-interval
    useEffect(() => {
        if (!playing) return;
        const tickInterval = setInterval(() => {
            setTick((old) => old + 1);
            onTick()
        }, 1000 / tickRate)
        return () => clearInterval(tickInterval);
    }, [playing, tickRate, onTick]);

    return { tick }
}