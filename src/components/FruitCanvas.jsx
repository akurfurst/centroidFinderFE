import { useEffect, useRef } from "react";

/**
 * 
 * @typedef {Object} FruitCanvasProps
 * @property {Array<import('../FruitNinja/fruit').Fruit>} fruits The current fruits
 * 
 * @param {FruitCanvasProps} props 
 * @returns 
 */
export default function FruitCanvas({ fruits }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas == null) return;
        // Render fruit here
        fruits.forEach(fruit => {
            fruit.drawToCanvas(canvas);
        });
    }, [fruits])

    return (
        <div>
            <canvas ref={canvasRef} width="300" height="150" />
        </div>
    )
}