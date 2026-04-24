
// HELPER FUCNTIONS
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const PRIORITY_WORDS = new Set([
  'man', 'women', 'men', 'bus', 'hotel', 'flight', 'cab', 'rail' , "3", "lite", "12"
]);


function findBestMatch(query, list) {

    const normalizedQuery = normalize(query);

    // if exact match return
    const exact = list.find(
    item => normalize(item.name) === normalizedQuery
    );

    if (exact) return exact;

    const words = normalize(query).split(' ');

    const fuse = new Fuse(list, {
    keys: ['name'],
    threshold: 0.35,
    includeScore: true,
    ignoreLocation: true
    });

    const scores = new Map();

    // global scoring with gradient weights
    words.forEach((word, index) => {
    const weight = getWordWeight(word, index);

    const results = fuse.search(word);

    results.forEach(({ item, score }) => {
        const prev = scores.get(item) || 0;
        scores.set(item, prev + (1 - score) * weight);
    });
    });

    const ranked = [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([item]) => item);

    console.log("THis is sorted:",ranked );

    if (ranked.length === 0) return null;

    const best = ranked[0];

    // VALIDATION LAYER

    const [firstWord, secondWord] = words;

    const normalizedBestName = normalize(best.name);
    const bestFirstWord = normalizedBestName.split(' ')[0];

    // --- 1. BRAND CHECK (no Fuse)
    if (!bestFirstWord.startsWith(firstWord)) {
        return null;
    }


    // handel cases to have important words
    const normalizedBest = normalize(best.name);

// 1. Find which priority words are triggered by query
    const triggeredPriorityWords = new Set();

    for (let qWord of words) {
        const q = qWord.toLowerCase();

        for (let pWord of PRIORITY_WORDS) {
            const p = pWord.toLowerCase();

            if (q.includes(p)) {
                triggeredPriorityWords.add(p);
            }
        }
    }

    const bestWords = normalizedBest.split(' ');

    for (let pWord of triggeredPriorityWords) {
        const match = bestWords.some(w => w.includes(pWord));

        if (!match) {
            return null;
        }
    }

    // --- 2. SECOND WORD (intent)
    if (secondWord) {
    const intentFuse = new Fuse([best], {
        keys: ['name'],
        threshold: 0.35,
        includeScore: true,
        ignoreLocation: true
    });

    const intentMatch = intentFuse.search(secondWord);

    if (!intentMatch.length || (1 - intentMatch[0].score) < 0.6) {
        return null;
    }
    }

    return best;
}


// Woohoo Scrapping Function
async function ScrapFromWoohoo(searchKeyword, fullTargetName) {
    // 1. Search via Proxy API (as discussed before)
    const encodedQuery = btoa(searchKeyword.substring(0, 4));
    console.log("This is encodedQuery: ",encodedQuery);
    const searchResponse = await chrome.runtime.sendMessage({
        action: "WOOHOO_PROXY_SEARCH",
        params: { query: encodedQuery }
    });

    // console.log("Search Response: ",searchResponse);
    const products = searchResponse.data || [];
    console.log("Produces: ",products);
    const bestMatch = findBestMatch(fullTargetName, products);

    console.log("Searching For: ", bestMatch);

    if (!bestMatch) return null;

    // 2. Tell background to handle the HTML -> SKU -> Details flow
    // Pass the full URL: https://www.woohoo.in/ + the slug
    const finalResult = await chrome.runtime.sendMessage({
        action: "WOOHOO_GET_PRODUCT_DETAIL",
        params: { url: bestMatch.sku_id }
    });

    // hogo sepcial cases handeled
    const getFirstWord = (str) => normalize(str).split(' ')[0];
    const firstWordA = getFirstWord(finalResult.data.name);
    const firstWordB = getFirstWord(bestMatch.name);
    // Check if A contains B OR B contains A
    if (!firstWordA.includes(firstWordB) && !firstWordB.includes(firstWordA)) {
        return null;
    }
    return finalResult?.data || null;
    // return finalResult.success ? finalResult.data : null;
}

// Gyftr Scrapping Fucntion
async function ScrapeGyftr(searchKeyword, fullTargetName) {
    console.log("[GyFTR] Requesting filtered brand list for:", searchKeyword);

    const response = await new Promise(res => {
        chrome.runtime.sendMessage({ 
            action: "GET_GYFTR_BRAND_LIST", 
            searchKeyword: searchKeyword 
        }, res);
    });

    if (!response || !response.success || !response.data) {
        console.error("[GyFTR] Failed to get filtered list from Background.");
        return null;
    }

    const productsArray = response.data;
    console.log("[GyFTR] API Results received:", productsArray);

    if (productsArray.length === 0) {
        console.warn("[GyFTR] No brands found matching the keyword:", searchKeyword);
        return null;
    }

    // 2. Use Fuse.js to pick the winner from the filtered list
    let match = findBestMatch(fullTargetName, productsArray);
    console.log("Searching For: ", match);

    if (match) {
        return new Promise(res => 
            chrome.runtime.sendMessage({
                action: "GYFTR_GET_PRODUCT_DETAIL", 
                params: { sku: match.sku_id }
            }, (response) => {
                // Return the data obj
                // consect directly so it looks like: { name: "...", offers: [...] }
                console.log(response);
                if (response && response.success) {
                    res(response.data || { name: fullTargetName, offers: [] });
                } else {
                    res({ name: fullTargetName, offers: [] });
                }
            })
        );
    }

    return null;
}

// MaximuizeMoney Scrapping Fucntion
async function scrapFromMaximizeMoney(searchKeyword, fullTargetName) {
    console.log("[Maximize.money] searching for: ",fullTargetName);
    let authDataRaw = sessionStorage.getItem('auth-store-maximize-new') || localStorage.getItem('auth-store-maximize-new');
    let token = null;
    if (authDataRaw) {
        const parsedAuth = JSON.parse(authDataRaw);
        token = parsedAuth.json?.state?.auth_token || parsedAuth.state?.auth_token;
    }

    if (!token) return null;
    console.log("This is token: ",token);
    return new Promise((resolve) => {
        chrome.runtime.sendMessage({
            action: "MAXIMIZE_MONEY_GET_PRODUCT_DETAIL",
            params: { authToken: token }
        }, (response) => {
            if (response && response.success && Array.isArray(response.offers)) {
                
                // DEBUG LOG
                console.log("[Maximize.Money] Full Results Found:", response.offers);

                let exactMatch=findBestMatch(fullTargetName, response.offers);
                console.log("Response: ",exactMatch);
                resolve(exactMatch || {});
            } else {
                resolve({});
            }
        });
    });
}



chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    const { action, params } = request;

    if (action === "SCRAPE_WOOHOO") {
        ScrapFromWoohoo(params.firstWord, params.fullSearchText).then(sendResponse);
        return true; 
    }
    
    if (action === "SCRAPE_GYFTR") {
        ScrapeGyftr(params.firstWord, params.fullSearchText).then(sendResponse);
        return true;
    }

    if (action === "SCRAPE_MAXIMIZE") {
        scrapFromMaximizeMoney(params.firstWord, params.fullSearchText).then(sendResponse);
        return true;
    }
});