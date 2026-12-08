
const TEMP_WIDTH = 50;
const TEMP_HEIGHT = 50;

const TEMP_GRAVITY = 1;

/** 
 * Fruit represents an object with position and velocity
 * 
 * @typedef {Object} Fruit
 * @property {Vector2D} position Position of the Fruit
 * @property {Vector2D} velocity Velocity of the Fruit
 * @property {(canvas: HTMLCanvasElement) => void} drawToCanvas - Draws the fruit onto the given canvas
 * 
 * @typedef {Object} Vector2D
 * @property {number} x The x-coordinate
 * @property {number} y The y-coordinate
 */
export default class Fruit {
    /**
     * Creates a new Fruit with the given options
     * 
     * @typedef {Object} FruitOptions
     * @property {Vector2D} position 
     * @property {Vector2D} velocity 
     * 
     * @param {FruitOptions} options
     */
    constructor({ position: { x: pX, y: pY }, velocity: { x: vX, y: vY } }) {
        this.position = { x: pX, y: pY};
        this.velocity = { x: vX, y: vY };
    }

    /**
     * Draws the Fruit onto the given canvas
     * @param {HTMLCanvasElement} canvas The canvas to draw the fruit to
     */
    drawToCanvas(canvas) {
        const context = canvas.getContext('2d');
        // Draw fruit's shape
        context.fillStyle = this.color;
        context.fill(this.path);
    }

    /**
     * Updates the Fruit's position based on velocity and acceleration
     */
    update() {
        // Translate position based on Velocity
        this.position.x += this.velocity.x
        this.position.y -= this.velocity.y

        // Update velocity based on acceleration (gravity)
        this.velocity.y -= TEMP_GRAVITY
    }

    /**
     * Returns whether the Fruit is under the screen and falling
     * 
     * @param {HTMLCanvasElement} canvas The canvas to use the bounds of
     * @returns {boolean} True if out of bounds, False if not
     */
    isOutOfBounds(canvas) {
        const isUnderScreen = this.position.y > canvas.height;
        const isFalling = this.velocity.y < 0;

        return isUnderScreen && isFalling;
    }
    
    /**
     * Returns a path representing this Fruit
     * 
     * @returns {Path2D} A path representing this Fruit
     */
    get path() {
        const path = new Path2D();
        path.rect(
            this.position.x,
            this.position.y,
            TEMP_WIDTH,
            TEMP_HEIGHT
        )
        return path;
    }

    get color() {
        return "#000000"
    }

    get isBomb() {
        return false;
    }
}

// Sub fruits

export class Bomb extends Fruit {
    get isBomb() {
        return true;
    }

    get color() {
        return "#5d5d5d"
    }

    get path() {
        const path = new Path2D();
        path.ellipse(
            this.position.x,
            this.position.y,
            35, // Width
            35, // Height
            0, // Rotation
            0,
            Math.PI * 2
        )
        return path;
    }
}

export class Apple extends Fruit{
    get color() {
        return "#ff0000"
    }

    get path() {
        const path = new Path2D();
        path.ellipse(
            this.position.x,
            this.position.y,
            40, // Width
            35, // Height
            0, // Rotation
            0, 
            Math.PI*2
        )
        return path;
    }
}

export class Watermelon extends Fruit {
    get color() {
        return "#009f0b"
    }

    get path() {
        const path = new Path2D();
        path.ellipse(
            this.position.x,
            this.position.y,
            75, // Width
            55, // Height
            0, // Rotation
            0,
            Math.PI * 2
        )
        return path;
    }
}

export class Banana extends Fruit {
    get color(){return "#ffff00"}

    get path() {
        const path = new Path2D();
        path.ellipse(
            this.position.x,
            this.position.y,
            25, // Width
            55, // Height
            0, // Rotation
            0,
            Math.PI * 2
        )
        return path;
    }
}