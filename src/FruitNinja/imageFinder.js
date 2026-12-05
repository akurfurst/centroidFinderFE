import { toBlob } from "html-to-image";

// Unwritten
export async function getImageOfGame(element) {
    return await toBlob(element);
}