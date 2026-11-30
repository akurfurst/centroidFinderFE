
export function getRandom(spread) {
    const rand = Math.random();
    const num = rand * spread;

    return num;
}

export function getRandomFromRange(min, max) {
    const rand = Math.random();
    if (max < min) console.error("Cannot get Random from invalid range")
    const spread = max-min

    const num = ( rand * spread ) + min;

    return num;
}