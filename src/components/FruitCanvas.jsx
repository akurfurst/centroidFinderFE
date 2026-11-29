import { useEffect, useRef } from "react";

/**
 * 
 * @typedef {Object} FruitCanvasProps
 * @property {Array<import('../FruitNinja/fruit').Fruit>} fruits The current fruits
 * 
 * @param {FruitCanvasProps} props 
 * @returns 
 */
export default function FruitCanvas({ fruits, tick }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas == null) return;
        const context = canvas.getContext('2d');
        context.clearRect(0,0,600,300);
        // Render fruit here
        fruits.forEach(fruit => {
            fruit.drawToCanvas(canvas);
        });
    }, [fruits, tick])

    return (
        <div>
            <canvas ref={canvasRef} width="600" height="300" />
        </div>
    )
}