import { useRef } from "react";

import { getRandom, getRandomFromRange } from "../FruitNinja/random";
import { Apple, Bomb, Watermelon } from "../FruitNinja/fruit"

import useGameLoop from "../hooks/useGameLoop";
import useGameState from "../hooks/useGameState";
import useGameFruits from "../hooks/useGameFruits";
import useGameAuto from "../hooks/useGameAuto";

// Game Constants

// The fruits that can be spawned
const Fruits = [Apple, Bomb, Watermelon]

// The game canvas size
const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 600;

// Ticks per second
const TICK_RATE = 50;

// Ticks between spawns
const SPAWN_INTERVAL = 50;

// Randomization Methods

// Returns a random fruit type
function getRandomFruit() {
    const chosenFruit = Fruits[Math.floor(getRandom(Fruits.length))];

    return chosenFruit;
}

// Returns a random spawn position
function getRandomSpawn() {
    const spawnX = getRandomFromRange(0.2 * CANVAS_WIDTH, 0.8 * CANVAS_WIDTH);
    const spawnVX = getRandomFromRange(-5, 5);
    const spawnVY = getRandomFromRange(25, 30);

    return {
        position: { x: spawnX, y: CANVAS_HEIGHT },
        velocity: { x: spawnVX, y: spawnVY }
    }
}

// Component

/**
 * Displays the Fruit game
 * @returns {JSX.Element}
 */
export default function FruitPage() {
    const canvasRef = useRef(null);
    
    const { 
        fruits, 
        addFruit, 
        removeFruits,
        clearFruits
    } = useGameFruits();

    const { 
        lives, 
        playing, 
        loseLife, 
        startGame 
    } = useGameState(clearFruits);
    
    const nextSpawnTick = useRef(0);
    // The part that makes the game run
    useGameLoop(playing, TICK_RATE, onTick);
    // The part that makes the computer play the game
    const coordinates = useGameAuto(playing, slicePosition, canvasRef);

    // Runs every tick
    function onTick(tick) {
        if (nextSpawnTick.current <= tick) {
            spawnRandomFruit();
            nextSpawnTick.current = tick + SPAWN_INTERVAL
        }

        updatePhysics()
        renderFruits()

    }

    // Steps all fruits physics
    function updatePhysics() {
        const oobFruits = [];
        fruits.forEach(fruit => {
            fruit.update();
            if (fruit.isOutOfBounds(canvasRef.current)) {
                if (!fruit.isBomb) loseLife(1);
                oobFruits.push(fruit);
            }
        });
        if (oobFruits.length > 0) removeFruits(oobFruits);
    }

    // Renders all fruit to the canvas
    function renderFruits() {
        const canvas = canvasRef.current
        if (canvas == null) return;
        const context = canvas.getContext('2d');

        // Clear the canvas
        context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        // Render fruit
        fruits.forEach(fruit => {
             fruit.drawToCanvas(canvas);
        });
    }

    // Spawns a random fruit
    function spawnRandomFruit() {
        const spawnType = getRandomFruit();
        const spawnPosition = getRandomSpawn();
        addFruit(spawnType, spawnPosition);
    }

    // "Slices" the coordinate point, removing fruit overlapping the point
    function slicePosition(x, y) {
        //console.log(`Slicing at x: ${x}, y: ${y}`)
        const canvas = canvasRef.current;
        if (canvas == null) return;
        const context = canvas.getContext('2d');

        const slicedFruits = [];
        fruits.forEach(fruit => {
            // If Fruit is at position
            if (context.isPointInPath(fruit.path, x, y)) {
                if (fruit.isBomb) {
                    // Sliced a bomb!!!
                    loseLife(999)
                } else {
                    // Slice the Fruit
                    slicedFruits.push(fruit);
                }
            }
        });
        if (slicedFruits.length > 0) removeFruits(slicedFruits);
    }
    
    // Input Handler(s)
    function handleCanvasClick(event) {
        const canvas = canvasRef.current;

        // Scale multiplier
        const rect = canvas.getBoundingClientRect();
        const scaleX = CANVAS_WIDTH / rect.width;
        const scaleY = CANVAS_HEIGHT / rect.height;

        // Account for margins
        const x = (event.clientX - rect.left) * scaleX;
        const y = (event.clientY - rect.top) * scaleY;

        console.log("Clicked on: " + x, y)
        slicePosition(x, y)
    }

    return (
        <>
            <main>
                <h1>Fruit</h1>
                {!playing && <div>
                    {lives <= 0 && <p>You Lost!</p>}
                    <button onClick={startGame}>Start</button>
                </div>}
                {playing && <div>
                    <span>{lives}</span>
                    <div>
                        <canvas onClick={handleCanvasClick} className="fruit-canvas" ref={canvasRef} width={CANVAS_WIDTH} height={CANVAS_HEIGHT} />
                    </div>
                    <ul>
                        {coordinates.map(({x, y}, i) => (
                            <li key={i}>X: {x * 8}, Y: {y * 8}</li>
                        ))}
                    </ul>
                </div>}
            </main>
        </>
    )

}