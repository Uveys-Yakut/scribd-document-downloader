importScripts("pdf-lib.min.js");

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "GENERATE_PDF") {
        generatePdf(message.images, message.pdf_name, sender.tab.id);
        return true;
    }
});

async function notifyPdfProgress(tabId, progress) {
    try {
        await chrome.scripting.executeScript({
            target: {
                tabId
            },
            func: (progress) => {
                window.postMessage({
                    type: "PDF_PROGRESS",
                    progress
                }, "*");
            },
            args: [progress]
        });
    } catch (err) {
        console.warn("tab message could not be sent:", err.message);
    }
}

async function notifyPdfDone(tabId) {
    try {
        await chrome.scripting.executeScript({
            target: {
                tabId
            },
            func: () => {
                window.postMessage({
                    type: "PDF_DONE"
                }, "*");
            }
        });
    } catch (err) {
        console.warn("tab message could not be sent:", err.message);
    }
}

async function generatePdf(imageUrls, pdf_name, tabId) {
    if (!imageUrls || !imageUrls.length) return;

    const {
        PDFDocument
    } = PDFLib;
    const pdfDoc = await PDFDocument.create();

    for (let i = 0; i < imageUrls.length; i++) {
        const res = await fetch(imageUrls[i]);
        const bytes = await res.arrayBuffer();

        let img;
        if (imageUrls[i].endsWith(".png")) {
            img = await pdfDoc.embedPng(bytes);
        } else {
            img = await pdfDoc.embedJpg(bytes);
        }

        const page = pdfDoc.addPage([img.width, img.height]);
        page.drawImage(img, {
            x: 0,
            y: 0,
            width: img.width,
            height: img.height
        });

        const progress = Math.round(((i + 1) / imageUrls.length) * 100);
        await notifyPdfProgress(tabId, progress);
    }

    await notifyPdfProgress(tabId, "Saving PDF");
    const pdfBytes = await pdfDoc.save();

    const base64 = arrayBufferToBase64(pdfBytes);
    const dataUrl = `data:application/pdf;base64,${base64}`;
    await chrome.downloads.download({
        url: dataUrl,
        filename: `${pdf_name}.pdf`,
        saveAs: true
    });

    await notifyPdfDone(tabId);
}

function arrayBufferToBase64(buffer) {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}
