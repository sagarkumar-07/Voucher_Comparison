// 1. Import dependencies
console.log("Backgournd Worker has started");

import Fuse from './lib/fuse-esm.js';

// --- CONSTANTS & CONFIG ---
const BUYHATKE_PRODUCT_LIST = "https://buyhatke.com/api/giftVoucher-list";
const WOHOO_PRODUCT_LIST_API = "https://www.woohoo.in/proxy/locale/en-in/v3/search/";
const WOHOO_PRODUCT_INFO_API = "https://www.woohoo.in/proxy/locale/en-in/v3/catalog/products/";
const WOHOO_BASE_URL = "https://www.woohoo.in/";
const GYFTER_PRODUCT_INFO_API = "https://api.gyftr.com/gyftrapi/api/v1/brand/detail";
const GYFTR_PRODUCT_LIST_API = "https://api.gyftr.com/gyftrapi/api/v1/home/brand/list";
const MAXIMIZE_MONEY_PRODUCT_INFO_LIST = "https://savemax.maximize.money/api/savemax/giftcard/nsession/list?sort=alphabet_asc";

const PRIORITY_WORDS = new Set([
    'man', 'women', 'men', 'bus', 'hotel', 'flight', 'cab', 'rail', "3", "lite", "12"
]);

// --- UTILS & MATCHING LOGIC (Previously in content.js) ---

function normalize(text) {
    if (!text) return "";
    return text.toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function getWordWeight(word, index) {
    // Basic weight: earlier words matter slightly more
    return Math.max(0.5, 1.0 - (index * 0.1));
}

function findBestMatch(query, list) {
    const normalizedQuery = normalize(query);
    const exact = list.find(item => normalize(item.name) === normalizedQuery);
    if (exact) return exact;

    const words = normalizedQuery.split(' ');
    const fuse = new Fuse(list, {
        keys: ['name'],
        threshold: 0.35,
        includeScore: true,
        ignoreLocation: true
    });

    const scores = new Map();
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

    if (ranked.length === 0) return null;
    const best = ranked[0];

    // Validation Layer
    const [firstWord, secondWord] = words;
    const normalizedBestName = normalize(best.name);
    
    // Brand Check
    if (!normalizedBestName.split(' ')[0].startsWith(firstWord)) return null;

    // Priority Word Check
    const triggeredPriorityWords = new Set();
    for (let qWord of words) {
        for (let pWord of PRIORITY_WORDS) {
            if (qWord.includes(pWord)) triggeredPriorityWords.add(pWord);
        }
    }

    const bestWords = normalizedBestName.split(' ');
    for (let pWord of triggeredPriorityWords) {
        if (!bestWords.some(w => w.includes(pWord))) return null;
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

function extractSkuFromHtmlString(html) {
    try {
        const scriptRegex = /<script [^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/g;
        let match;
        while ((match = scriptRegex.exec(html)) !== null) {
            const content = match[1];
            if (content.includes('"@type":"Product"')) {
                const json = JSON.parse(content.trim());
                if (json.sku) return json.sku;
            }
        }
    } catch (e) { console.error("Regex parsing failed", e); }
    return null;
}

// --- SCRAPING HANDLERS ---

async function getWoohooDetails(params) {
    try {
        const encodedQuery = btoa(params.firstWord.substring(0, 4));
        const res = await fetch(`${WOHOO_PRODUCT_LIST_API}${encodedQuery}`);
        const json = await res.json();
        
        const products = (json.products || []).map(p => ({ name: p.name, sku_id: p.url }));
        const match = findBestMatch(params.fullSearchText, products);
        if (!match) return null;

        // Get Product Page HTML
        const htmlRes = await fetch(`${WOHOO_BASE_URL}${match.sku_id}`);
        const html = await htmlRes.text();
        const sku = extractSkuFromHtmlString(html);
        if (!sku) return null;

        // Get Final Product JSON
        const detailRes = await fetch(`${WOHOO_PRODUCT_INFO_API}${sku}`);
        const detailJson = await detailRes.json();
        
        return {
            name: detailJson?.name,
            offers: (detailJson.campaigns || []).map(camp => ({
                name: camp.name,
                valueType: camp.actions?.[0]?.valueType || "N/A",
                value: camp.actions?.[0]?.value || "0",
                coupon: camp.couponCode || "NONE"
            }))
        };
    } catch (e) { return { error: e.message }; }
}

async function getGyftrDetails(params) {
    try {
        const res = await fetch(GYFTR_PRODUCT_LIST_API);
        const json = await res.json();
        if (!json.data?.brands) return null;

        const brands = json.data.brands.map(b => ({ name: b.brand_name, sku_id: `/${b.slug}` }));
        const match = findBestMatch(params.fullSearchText, brands);
        if (!match) return null;

        const detailRes = await fetch(`${GYFTER_PRODUCT_INFO_API}${match.sku_id}`);
        const detailJson = await detailRes.json();

        return {
            name: detailJson?.data?.brand?.brand_name,
            offers: (detailJson?.data?.pgmodes || []).map(camp => ({
                name: camp.pg_name,
                valueType: "PERCENTAGE",
                value: camp.pg_discount || "0",
                coupon: camp.pg_slug || "NONE"
            }))
        };
    } catch (e) { return { error: e.message }; }
}

async function getMaximizeMoneyDetails(params) {
    try {
        const res = await fetch(MAXIMIZE_MONEY_PRODUCT_INFO_LIST);
        const json = await res.json();
        const giftCards = json?.data?.giftCardList || [];
        
        const formatted = giftCards.filter(c => c.stock).map(c => ({
            name: c.giftCardName,
            offers: [{ valueType: (c.discountType || "percentage").toUpperCase(), value: c.discount || "0" }]
        }));

        const match = findBestMatch(params.fullSearchText, formatted);
        return match || null;
    } catch (e) { return { error: e.message }; }
}

// --- ORCHESTRATION ---

async function saveToLocalFile(payload) {
    try {
        await fetch('http://localhost:3000/save-results', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
    } catch (e) { console.error("Local server offline."); }
}

async function fetchBuyHatkeVouchers(pos, voucherType) {
    try {
        const url = `https://ext1.buyhatke.com/giftVoucher/vouchers/voucherChoices?siteId=${pos}&voucherType=${voucherType}`;
        const res = await fetch(url);
        const json = await res.json();
        return (json.data?.voucherChoices || [])
            .filter(v => v.status === 'ACTIVE')
            .map(v => ({ title: v.title, discount: v.brandDiscount }));
    } catch (e) { return []; }
}

async function startGlobalScrape() {
    console.log("🚀 Starting Global Scrape in Background...");
    try {
        const bhResponse = await fetch(`${BUYHATKE_PRODUCT_LIST}`);
        const bhJson = await bhResponse.json();
        const siteList = bhJson?.data?.siteList || [];

        let siteCnt = 0;
        for (const site of siteList) {
            siteCnt++;

            if(siteCnt==30)
                break;

            if (siteCnt % 10 === 0) await new Promise(r => setTimeout(r, 5000));

            const vouchers = await fetchBuyHatkeVouchers(site.pos, site.voucherType);

            for (const bhVoucher of vouchers) {
                let firstWord = bhVoucher.title.trim().split(' ')[0] || "";
                let fullSearchText = bhVoucher.title || "";

                if (firstWord.toUpperCase() === "MMT") {
                    firstWord = "MakeMyTrip";
                    fullSearchText = fullSearchText.replace(/MMT/i, "MakeMyTrip");
                }

                console.log("Searching For: ", fullSearchText);
                const params = { firstWord: firstWord.toLowerCase(), fullSearchText };

                // Execute all API scrapes in parallel without needing tabs!
                const [woohoo, gyftr, maximize] = await Promise.all([
                    getWoohooDetails(params),
                    getGyftrDetails(params),
                    getMaximizeMoneyDetails(params)
                ]);

                const finalPayload = {
                    storeName: site.name,
                    timestamp: new Date().toISOString(),
                    buyHatke: bhVoucher,
                    external: { woohoo, gyftr, maximize_money: maximize }
                };
                
                console.log("Final Payload: ",finalPayload);
                await saveToLocalFile(finalPayload);
                await new Promise(r => setTimeout(r, 500));
            }
        }
        console.log("🏁 Scrape Finished.");
    } catch (err) { console.error("Fatal Error:", err); }
}

// Trigger logic (can be a button or listener)
setTimeout(startGlobalScrape, 5000);