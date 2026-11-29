import { useState } from "react";
import Fruit from "../FruitNinja/fruit"
import FruitCanvas from "../components/FruitCanvas";

const TEMP_FRUIT_OPTIONS = {
    position: {x: 50, y: 50},
    velocity: {x: 0, y: 0}
}

export default function FruitPage() {
    const [fruits, setFruits] = useState([]);

    function addFruit() {
        const newFruit = new Fruit(TEMP_FRUIT_OPTIONS);
        setFruits(oldFruits => [newFruit, ...oldFruits]);
    }

    
    return (
        <>
            <button onClick={addFruit} />
            <FruitCanvas fruits={fruits}/>
        </>
    )

}