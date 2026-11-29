// import { useEffect, useRef } from "react";

// // The game canvas size
// // TODO: Convert to Context
// const CANVAS_WIDTH = 600;
// const CANVAS_HEIGHT = 300;

// /**
//  * 
//  * @typedef {Object} FruitCanvasProps
//  * @property {Array<import('../FruitNinja/fruit').Fruit>} fruits The current fruits
//  * 
//  * @param {FruitCanvasProps} props 
//  * @returns {JSX.Element}
//  */
// export default function FruitCanvas({ fruits, tick }) {
//     const canvasRef = useRef(null);

//     useEffect(() => {
//         const canvas = canvasRef.current;
//         if (canvas == null) return;
//         const context = canvas.getContext('2d');

//         // Clear the canvas
//         context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
//         // Render fruit here
//         fruits.forEach(fruit => {
//             fruit.drawToCanvas(canvas);
//         });
//     }, [fruits, tick])

//     return (
//         <div>
            
//         </div>
//     )
// }