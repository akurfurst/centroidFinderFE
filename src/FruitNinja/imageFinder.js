import { toBlob } from "html-to-image";

// Unwritten
export async function getImageOfGame(element) {
    const blob = await toBlob(element, { 
        pixelRatio: 1, 
        canvasWidth: element.width / 8, 
        canvasHeight: element.height / 8 
    });

    return blob;
}