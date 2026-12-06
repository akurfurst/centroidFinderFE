import { toBlob } from "html-to-image";

// Unwritten
export async function getImageOfGame(element) {
    const blob = await toBlob(element, { 
        pixelRatio: 1, 
        canvasWidth: element.width, 
        canvasHeight: element.height 
    });

    return blob;
}