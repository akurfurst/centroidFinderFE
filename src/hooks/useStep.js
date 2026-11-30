import { useEffect, useRef } from "react";

export default function useStep(stepper, onStep) {
    const lastStep = useRef(0);

    // Updates the game every tick
    useEffect(() => {
        // Prevent updating on the same tick
        if (lastStep.current == stepper) return;

        // Updates on Step
        onStep()

        lastStep.current = stepper;
    }, [stepper, onStep])

    return {}
}