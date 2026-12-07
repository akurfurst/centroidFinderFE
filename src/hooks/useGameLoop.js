import { useEffect, useRef, useState } from "react";

export default function useGameLoop(playing, tickRate, onTick) {
    // for causing react updates
    const [tick, setTick] = useState(0);
    // for ontick
    const curTick = useRef(0);
    const onTickRef = useRef(onTick);

    useEffect(() => {
        onTickRef.current = onTick;
    }, [onTick])

    // Create tick-interval
    useEffect(() => {
        if (!playing) return;
        const tickInterval = setInterval(() => {
            curTick.current++;
            setTick(old => old + 1);
            onTickRef.current(curTick.current) 
        }, 1000 / tickRate)
        return () => clearInterval(tickInterval);
    }, [playing, tickRate]);

    return { tick }
}