import { useEffect, useRef, useState } from "react";
import { Apple, Bomb, Watermelon } from "../FruitNinja/fruit"

const Fruits = [Apple, Bomb, Watermelon]

// The game canvas size
const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 600;

// Ticks per second
const TICK_RATE = 50;

// Ticks between spawns
const SPAWN_INTERVAL = 50;

function getRandomFruit() {
    const chosenFruit = Fruits[Math.floor(Math.random() * Fruits.length)];

    return chosenFruit;
}

function getRandomSpawn() {
    const spawnX = Math.floor(((Math.random() * 0.6) + 0.2) * CANVAS_WIDTH)
    const spawnVX = Math.floor(Math.random() * 10) - 5
    const spawnVY = Math.floor(Math.random() * 10) + 25

    return {
        position: { x: spawnX, y: CANVAS_HEIGHT },
        velocity: { x: spawnVX, y: spawnVY }
    }
}

/**
 * Displays the Fruit game
 * @returns {JSX.Element}
 */
export default function FruitPage() {
    const [tick, setTick] = useState(0);
    const lastUpdate = useRef(0);
    const nextSpawnTick = useRef(0);
    const [fruits, setFruits] = useState([]);
    const canvasRef = useRef(null);
    const [lives, setLives] = useState(3);
    const [playing, setPlaying] = useState(false);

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

    function addFruit() {
        const spawnType = getRandomFruit();
        const spawnPosition = getRandomSpawn();
        const newFruit = new spawnType(spawnPosition);
        setFruits(oldFruits => [newFruit, ...oldFruits]);
    }

    function removeFruit(target) {
        setFruits(oldFruits => oldFruits.filter(el => el !== target))
    }

    function slicePosition(x, y) {
        const canvas = canvasRef.current;
        if (canvas == null) return;
        const context = canvas.getContext('2d');
        fruits.forEach(fruit => {
            // If Fruit is at position
            if (context.isPointInPath(fruit.path, x, y)) {
                if (fruit.isBomb) {
                    // Sliced a bomb!!!
                    loseLife(999)
                } else {
                    // Slice the Fruit
                    removeFruit(fruit);
                }
            }
        });
    }

    function handleCanvasClick(event) {
        const canvas = canvasRef.current;

        // Scale multiplier
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;

        // Account for margins
        const x = (event.clientX - rect.left) * scaleX;
        const y = (event.clientY - rect.top) * scaleY;

        console.log("Clicked on: " + x, y)
        slicePosition(x, y)
    }

    function startGame() {
        setLives(3);
        setPlaying(true);
    }

    // Updates the game every tick
    useEffect(() => {
        const canvas = canvasRef.current
        if (canvas == null) return;
        function stepPhysics() {
            // Prevent updating on the same tick
            if (lastUpdate.current == tick) return;
            // Update each fruit
            fruits.forEach(fruit => {
                fruit.update();
                if (fruit.isOutOfBounds(canvas)) {
                    removeFruit(fruit);
                    if (!fruit.isBomb) loseLife(1);
                }
            });
            lastUpdate.current = tick;
        }
        function render() {
            const context = canvas.getContext('2d');

            // Clear the canvas
            context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
            // Render fruit
            fruits.forEach(fruit => {
                fruit.drawToCanvas(canvas);
            });
        }

        stepPhysics();
        render();

        // Unclear where to abort
        return;
    }, [fruits, tick])

    // Create tick-interval
    useEffect(() => {
        if (!playing) return;
        const tickInterval = setInterval(() => {
            setTick((old) => {
                if (lastUpdate.current != old) console.warn("Did not render previous tick");
                return old + 1
            });
        }, 1000 / TICK_RATE)
        return () => clearInterval(tickInterval);
    }, [playing]);

    // Create wave-interval
    useEffect(() => {
        if (nextSpawnTick.current <= tick) {
            addFruit();
            nextSpawnTick.current = tick + SPAWN_INTERVAL
        }
    }, [tick])

    return (
        <>
            <main>
                <h1>Fruit</h1>
                {!playing && <div>
                    {lives <= 0 && <p>You Lost!</p> }
                    <button onClick={startGame}>Start</button>
                </div>    
                }
                {playing && <div>
                    <button onClick={addFruit}>Add</button>
                    <span>{lives}</span>
                    <div>
                        <canvas onClick={handleCanvasClick} className="fruit-canvas" ref={canvasRef} width={CANVAS_WIDTH} height={CANVAS_HEIGHT} />
                    </div>
                </div>}
            </main>
        </>
    )

}