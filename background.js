console.log("Background worker is running");

// constants
const WOHOO_PRODUCT_LIST_API = "https://www.woohoo.in/proxy/locale/en-in/v3/search/"
const WOHOO_PRODUCT_INFO_API = "https://www.woohoo.in/proxy/locale/en-in/v3/catalog/products/";
const WOHOO_BASE_URL = "https://www.woohoo.in/";
const GYFTER_PRODUCT_INFO_API = "https://api.gyftr.com/gyftrapi/api/v1/brand/detail";
const GYFTR_PRODUCT_LIST_API = "https://api.gyftr.com/gyftrapi/api/v1/home/brand/list" ;
const MAXIMIZE_MONEY_PRODUCT_INFO_LIST="https://savemax.maximize.money/api/savemax/giftcard/list-all-max-coins?sort=alphabet_asc";




async function handleWoohooFlow(url) {
    const response = await fetch(url);
    const html = await response.text();

    const sku = extractSkuFromHtmlString(html);
    if (!sku) throw new Error("SKU not found");

    const res = await fetch(`${WOHOO_PRODUCT_INFO_API}${sku}`);
    const responseJson = await res.json();

    const campaigns = responseJson?.campaigns || [];

    const resultallDiscounts = campaigns.map(camp => {
        const action = camp.actions?.[0] || {};
        return {
            name: camp.name,
            valueType: action.valueType || "N/A",
            value: action.value || "0",
            coupon: camp.couponCode || "NONE"
        };
    });

    return {
        name: responseJson?.name,
        offers: resultallDiscounts,
    };
}

/**
 * Regex-based parser to find JSON-LD in a string (Since DOMParser is unavailable)
 */
function extractSkuFromHtmlString(html) {
    try {
        // Look for the script tag containing "@type":"Product"
        const scriptRegex = /<script [^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/g;
        let match;

        while ((match = scriptRegex.exec(html)) !== null) {
            const content = match[1];
            if (content.includes('"@type":"Product"')) {
                const json = JSON.parse(content.trim());
                if (json.sku) return json.sku;
            }
        }
    } catch (e) {
        console.error("Regex parsing failed", e);
    }
    return null;
}


chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "WOOHOO_PROXY_SEARCH") {
        const url = `${WOHOO_PRODUCT_LIST_API}${message.params.query}`;
        // console.log(url);
        fetch(url)
            .then(res => res.json())
            .then(response => {
                // 3. Navigate the Gyftr API structure
                // console.log("Respoinse", response);
                if (response && response.products){
                    const filteredBrands = response.products
                        .map(brand => ({
                            name: brand.name,
                            sku_id: brand.url
                        }));

                    // 4. Send filtered results back
                    sendResponse({ success: true, data: filteredBrands });
                } else {
                    sendResponse({ success: false, error: "Invalid API response format" });
                }
            })
            .catch(err => sendResponse({ error: err.message }));
        return true;
    }

    // 2. Handling the Full Flow (HTML -> SKU -> Details)
    else if (message.action === "WOOHOO_GET_PRODUCT_DETAIL") {
        // Line 117 fix: changed request.params to message.params
        const skuId = message.params.url; 

        const productUrl= `${WOHOO_BASE_URL}${skuId}`;
        // console.log(productUrl);

        handleWoohooFlow(productUrl)
            .then(data => sendResponse({ success: true, data }))
            .catch(err => sendResponse({ success: false, error: err.message }));
        
        return true; // Keep channel open for async fetch
    }
    else if (message.action === "GET_GYFTR_BRAND_LIST") { 
        // 2. Extract search data from 'message'
        const searchKeyword = message.searchKeyword || "";
        const firstWord = searchKeyword.split(' ')[0].toLowerCase();

        // console.log("[Background] Fetching brand list for first word:", firstWord);

        fetch(GYFTR_PRODUCT_LIST_API)
            .then(response => response.json())
            .then(res => {
                // 3. Navigate the Gyftr API structure
                if (res && res.status === "SUCCESS" && res.data && res.data.brands) {
                    const filteredBrands = res.data.brands
                        .map(brand => ({
                            name: brand.brand_name,
                            sku_id: `/${brand.slug}`
                        }));

                    // 4. Send filtered results back
                    sendResponse({ success: true, data: filteredBrands });
                } else {
                    sendResponse({ success: false, error: "Invalid API response format" });
                }
            })
            .catch(err => {
                console.error("[Background] Fetch Error:", err);
                sendResponse({ success: false, error: err.message });
            });

        // 5. CRITICAL: Tells Chrome we will send response asynchronously
        return true; 
    }
    else if (message.action === "GYFTR_GET_PRODUCT_DETAIL") {
        const skuId = message.params.sku;

        // console.log("Forwarding SKU to server:", skuId);

        // Replace with your actual server URL
        fetch(`${GYFTER_PRODUCT_INFO_API}${skuId}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(res => res.json())
        .then(response => {
            // console.log("This is response: ",response);
            const campaigns = response?.data?.pgmodes || [];
            const allDiscounts = campaigns.map(camp => {
                
                return {
                    name: camp.pg_name,
                    valueType: camp?.valueType || "PERCENTAGE",
                    value: camp.pg_discount || "0",
                    coupon: camp.pg_slug || "NONE"
                };
            });

            const result =
            {
                name: response?.data?.brand?.brand_name,
                offers : allDiscounts
            }
            // console.log("Extracted Discounts:", result);
            
            sendResponse({ success: true, data: result });
        })
        .catch(err => {
            sendResponse({ success: false, error: err.message });
        });

        return true; // Keep channel open for async fetch
    }
    else if (message.action === "MAXIMIZE_MONEY_GET_PRODUCT_DETAIL") {
        const token = message.params.authToken;

        if (!token) {
            sendResponse({ success: false, error: "No authentication token provided from content script." });
            return true;
        }

        

        fetch(`${MAXIMIZE_MONEY_PRODUCT_INFO_LIST}`, {
                method: 'GET',
                headers: { 
                    'Authorization': `Bearer ${token}`, // This is your "credential"
                    'Accept': 'application/json, text/plain, */*',
                    'Content-Type': 'application/json'
                },
            })
            .then(res => {
                if (res.status === 401) throw new Error("Unauthorized: Token might be expired.");
                return res.json();
            })
            .then(response => {
                // Based on the URL provided, the response usually has data.giftCardList
                // console.log("This is response: ",response);
                const giftCards = response?.data?.giftCardList || [];
                const formattedOffers = giftCards
                .filter(card => card.stock === true) 
                .map(card => ({
                    name: card.giftCardName,
                    offers: [
                        {
                            valueType: (card.discountType || "percentage").toUpperCase(),
                            value: card.discount || "0"
                        }
                    ]
                }));

            // console.log("[Maximize.Money] Formatted Offers: ", formattedOffers);
            sendResponse({ success: true, offers: formattedOffers });
            })
            .catch(err => {
                console.error("Fetch Error:", err);
                sendResponse({ success: false, error: err.message });
            });

        return true; 
    }
});


/**
 * Ensures content script is injected before sending the scrape message
 */
async function ensureAndScrape(domainPart, action, params) {
    return new Promise(async (resolve) => {
        chrome.tabs.query({}, async (tabs) => {
            const targetTab = tabs.find(tab => tab.url && tab.url.includes(domainPart));
            // console.log(targetTab);
            
            if (!targetTab) return resolve({ error: "Tab not open" });
            const tabId = targetTab.id;

            try {
                // 1. Try sending message (Standard)
                const response = await chrome.tabs.sendMessage(tabId, { action, params });
                resolve(response);
            } catch (err) {
                // 2. If it fails, Force Inject scripts and try again
                console.log(`[${domainPart}] Script missing. Force injecting...`);
                try {
                    await chrome.scripting.executeScript({
                        target: { tabId },
                        files: ["lib/fuse.basic.min.js", "content.js"]
                    });
                    
                    // Small delay to let the listener initialize
                    await new Promise(r => setTimeout(r, 4000)); 
                    
                    const retryResponse = await chrome.tabs.sendMessage(tabId, { action, params });
                    resolve(retryResponse);
                } catch (injectErr) {
                    resolve({ error: "Injection failed", detail: injectErr.message });
                }
            }
        });
    });
}

// background.js (Add this logic)

/**
 * Helper to send data to Node.js
 */
async function saveToLocalFile(payload) {
    try {
        await fetch('http://localhost:3000/save-results', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
    } catch (e) {
        console.error("Failed to save to local server. Is it running?");
    }
}

/**
 * Helper to fetch BuyHatke Specific Vouchers
 */
async function fetchBuyHatkeVouchers(pos, voucherType) {
    try {
        const url = `https://ext1.buyhatke.com/giftVoucher/vouchers/voucherChoices?siteId=${pos}&voucherType=${voucherType}`;
        const res = await fetch(url);
        const json = await res.json();
        if (json.status === 1 && json.data?.voucherChoices) {
            return json.data.voucherChoices
                .filter(v => v.status === 'ACTIVE')
                .map(v => ({ title: v.title, discount: v.brandDiscount }));
        }
    } catch (e) { return []; }
    return [];
}

/**
 * Main Automation Flow
 */
async function startGlobalScrape() {
    console.log("🚀 Starting Global Scrape Process...");

    try {
        // 1. Fetch the Master List from BuyHatke
        const MAIN_API = 'https://buyhatke.com/api/giftVoucher-list';
        const bhResponse = await fetch(MAIN_API);
        const bhJson = await bhResponse.json();
        const siteList = bhJson?.data?.siteList || [];

        console.log(`📡 Found ${siteList.length} brands to process.`);


        let siteCnt=0;
        for (const site of siteList) {
            siteCnt++;

            // if(siteCnt==30)
            //     break;
            const { name, pos, voucherType } = site;
            console.log(`🔍 Processing: ${siteCnt} - ${name}`);

            // --- ADDED: COOL DOWN LOGIC ---
            // If siteCnt is 10, 20, 30, etc. (and not 0)
            if (siteCnt > 0 && siteCnt % 10 === 0) {
                console.log(`[Throttle] Processed ${siteCnt} items. Resting for 5 seconds to avoid blocking...`);
                await new Promise(r => setTimeout(r, 5000));
            }
            // ------------------------------

            // 2. Fetch specific voucher details (BuyHatke side)
            // Note: Reuse your existing getVoucherDetails logic here
            const BuyhatkeVouchers = await fetchBuyHatkeVouchers(pos, voucherType);

            for (const bhVoucher of BuyhatkeVouchers) {
                
                let firstWord = bhVoucher?.title.trim().split(' ')[0] || "";
                let fullSearchText = bhVoucher?.title || "";

                // 2. Apply replacement logic if "MMT" is found [ sepcial case for MakeMyTrip ]
                if (firstWord.toUpperCase() === "MMT") {
                    firstWord = "MakeMyTrip";
                    // Replace "MMT" with "MakeMyTrip" in the full text (case insensitive)
                    fullSearchText = fullSearchText.replace(/MMT/i, "MakeMyTrip");
                }

                const params = {
                    firstWord: firstWord.toLowerCase(), 
                    fullSearchText: fullSearchText                             
                };
                
                // 2. Scrape external sources in parallel for THIS specific voucher
                const results = await Promise.allSettled([
                    ensureAndScrape("woohoo.in", "SCRAPE_WOOHOO", params),
                    ensureAndScrape("gyftr.com", "SCRAPE_GYFTR", params),
                    ensureAndScrape("maximize.money", "SCRAPE_MAXIMIZE", params)
                ]);

                const woohoo = results[0].status === 'fulfilled' ? results[0].value : { error: "Failed" };
                const gyftr = results[1].status === 'fulfilled' ? results[1].value : { error: "Failed" };
                const maximize_money = results[2].status === 'fulfilled' ? results[2].value : { error: "Failed" };

                // 3. Combine into final payload
                const finalPayload = {
                    storeName: name, // Ensure 'name' is defined in your outer scope
                    timestamp: new Date().toISOString(),
                    buyHatke: bhVoucher, // Saving the individual voucher data
                    external: {
                        woohoo,
                        gyftr,
                        maximize_money
                    }
                };

                // 4. Send to Local Server
                console.log("Payload: ",finalPayload);
                await saveToLocalFile(finalPayload);

                // 5. Small delay to prevent rate-limiting/CPU spikes
                await new Promise(r => setTimeout(r, 500));
            }
        }

        console.log("🏁 Global Scrape Completed!");
    } catch (err) {
        console.error("❌ Fatal Orchestration Error:", err);
    }
}

// Trigger after 5 seconds
setTimeout(startGlobalScrape, 5000);