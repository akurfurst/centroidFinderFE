import { useEffect, useRef, useState } from "react";
import Fruit from "../FruitNinja/fruit"
import FruitCanvas from "../components/FruitCanvas";

const TEMP_FRUIT_OPTIONS = {
    position: {x: 50, y: 50},
    velocity: {x: 5, y: 10}
}

// In milliseconds
const TICK_RATE = 20;

/**
 * Displays the Fruit game using a FruitCanvas
 * @returns {JSX.Element}
 */
export default function FruitPage() {
    const [tick, setTick] = useState(0);
    const lastUpdate = useRef(0);
    const [fruits, setFruits] = useState([]);

    function addFruit() {
        const newFruit = new Fruit(TEMP_FRUIT_OPTIONS);
        setFruits(oldFruits => [newFruit, ...oldFruits]);
    }

    function removeFruit(target) {
        setFruits(oldFruits => oldFruits.filter(el => el !== target))
    }

    //TODO
    function slicePosition({x, y}) {
        // If Fruit is at position
        // Slice the Fruit
    }

    // Updates the game every tick
    useEffect(() => {

        // Prevent updating on the same tick
        if (lastUpdate.current == tick.current) return;
        // Update each fruit
        fruits.forEach(fruit => {
            fruit.update();
            if (fruit.isOutOfBounds) removeFruit(fruit); 
        });
        lastUpdate.current = tick;

        // Never abort
        return;
    }, [fruits, tick])

    // Create tick-interval
    useEffect(() => {
        const tickInterval = setInterval(() => {
            setTick((old) => old+1);
        }, TICK_RATE)
        return () => clearInterval(tickInterval);
    }, []);

    return (
        <>
            <button onClick={addFruit} />
            <FruitCanvas fruits={fruits} tick={tick}/>
        </>
    )

}