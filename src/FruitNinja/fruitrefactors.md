* Separate Random out
* Pull stepPhysics and render out of the useEffect
* Reset spawn timing on game load
* Apply state changes once (removeFruit and loseLife inside forEach loops)
* return after hitting a bomb
* Remove the return at the end of the physics effect


AI's breakdown of Monolithic game:
1. useGameLoop
    - Tick
2. useFruitPhysics
    - lastUpdate
    - Fruit UPDATES
3. renderFruits (INSIDE OF useFruitPhysics)
    - Fruit DRAWING
4. useFruitSpawner
    - nextSpawnTick
5. useGameState
    - Lives
    - Playing state
6. FruitPage
    - fruits
    - canvasRef