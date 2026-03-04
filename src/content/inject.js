const cache = new Map();

async function extractImgUrlFromJsonp(url) {

    if (cache.has(url)) return cache.get(url);

    const response = await fetch(url);
    const text = await response.text();

    const jsonString = text
        .replace(/^window\.[^(]+\(/, '')
        .replace(/\);?\s*$/, '');

    const data = JSON.parse(jsonString);

    const parser = new DOMParser();
    const doc = parser.parseFromString(data[0], "text/html");

    const img = doc.querySelector("img");

    const result =
        img?.getAttribute("orig") ||
        img?.getAttribute("src") ||
        null;

    cache.set(url, result);

    return result;
}

async function getPagesImgUrlData(pagesData) {
    let pagesImgUrlData = [];

    for (const page of Object.values(pagesData)) {

        if (page.contentUrl == null) {

            const imgElem = page.containerElem?.querySelector("img");

            if (imgElem) {
                const src = imgElem.getAttribute("src");
                const orig = imgElem.getAttribute("orig");

                if (src) {
                    pagesImgUrlData.push(src);
                } else if (orig) {
                    pagesImgUrlData.push(orig);
                } else {
                    pagesImgUrlData.push("");
                }
            } else {
                pagesImgUrlData.push("");
            }

        } else {

            const imgUrl = await extractImgUrlFromJsonp(page.contentUrl);
            pagesImgUrlData.push(imgUrl || "");

        }
    }

    return pagesImgUrlData;
}

(async () => {

    const waitForPages = async () => {

        const pagesData = window.docManager?.pages;

        if (!pagesData) {
            setTimeout(waitForPages, 100);
            return;
        }

        const pagesImgUrlData = await getPagesImgUrlData(pagesData);

        window.postMessage({
            type: "SCRIBD_PAGES_EVENT",
            payload: pagesImgUrlData
        }, "*");
    };

    waitForPages();

})();
