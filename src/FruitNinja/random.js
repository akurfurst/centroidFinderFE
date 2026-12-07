
/**
 * Returns a pseudorandom number between 0 and the given number
 * @param {number} max The maximum number
 * @returns A number between 0 and max
 */
export function getRandom(max) {
    const rand = Math.random();
    const num = rand * max;

    return num;
}

/**
 * Returns a pseudorandom number between min and max (inclusive)
 * @param {number} min The minimum number
 * @param {number} max The maximum number
 * @returns A number between min and max
 */
export function getRandomFromRange(min, max) {
    const rand = Math.random();
    if (max < min) console.error("Cannot get Random from invalid range")
    const spread = max-min

    const num = ( rand * spread ) + min;

    return num;
}