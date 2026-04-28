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

const FrequentlyAskedQuestions = {
    "63_0": {
        pos: 63,
        voucherType: "0",
        title: "Amazon Pay Gift Card",
        sections: [{
            paragraphs: ["Amazon has reached remarkable global success as a comprehensive online shopping hub. In June 2013, Amazon launched its Indian counterpart, Amazon.in, which has mirrored the success of its global parent by catering to every shopper's need across a vast array of product categories. Since its launch, Amazon has encountered significant competition from various Indian e-commerce platforms. Nevertheless, it now stands as the leading choice for online shopping in India, offering everything from fashion to mobile devices and electronics."]
        }, {
            heading: "Amazon Gift Card – The Ideal Present for Any Occasion",
            paragraphs: ["Surprise your loved ones with Amazon E-Gift Cards for a variety of special occasions and allow them to enjoy instant shopping satisfaction. With numerous gift-giving events throughout the year, it's natural to feel overwhelmed when trying to choose the perfect present each time. The great news is, you don't need to pick a specific item. No matter the occasion, Amazon has the ideal gift for everyone. So, don't stress about whether they will appreciate it or not, let your gift recipient make the choice! Take a moment from your hectic schedule to buy an Amazon Gift Card, and see your gift recipient's joy unfold in under 5 minutes. They can log on to Amazon.in and use your E-Gift Card to buy whatever they wish. Go ahead, brighten someone's day today! Amazon E-Gift Cards are the ultimate gifts for any occasion, from birthdays to anniversaries to festive celebrations.", "Amazon gift cards can be effortlessly transformed into an Amazon Pay balance. Customers can now utilize their Amazon Pay balance to shop from over 10 crore products on Amazon, recharge their mobile numbers, and buy gift cards from more than 150 brands available on Amazon. Additionally, the Amazon Pay balance can also be used for payments at third-party merchants such as Redbus, Bookmyshow, Faasos, Fresh Menu, etc."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select amazon pay gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem Amazon Pay Gift Card",
            steps: ["Sign in to your account on Amazon.", "Go to Amazon Pay Balance from the account menu.", "Click Add Gift Card to Balance.", "Enter your gift card voucher code in the redemption box.", "Click Add Gift Card to balance to complete the process.", "Once successful, the amount will be added instantly to your Amazon Pay balance and can be used for eligible purchases."]
        },
        faqs: [{
            question: "What is the validity for my Amazon Pay Gift Card?",
            answer: "The Amazon gift cards remain valid for 365 days (one year) from the date they are issued."
        }, {
            question: "Can another person utilize my Amazon Gift Card code?",
            answer: "Indeed, anyone who possesses your Amazon Gift Card code can utilize it according to the guidelines provided on this page. You can easily share your voucher with them through E-mail."
        }, {
            question: "Is it possible to use my Amazon Gift Card during sales and shopping festivals on Amazon?",
            answer: "Yes, your Amazon Pay Gift Card can be used during all shopping festivals and sales organized by Amazon. Since the voucher amount is credited to your Amazon Pay wallet, there are no restrictions on its usage."
        }, {
            question: "What items can I buy with my Amazon gift card?",
            answer: "You are able to buy any product available on Amazon's online store with your gift card. This encompasses items from all categories."
        }]
    },
    "2_0": {
        pos: 2,
        voucherType: "0",
        title: "Flipkart Gift Card",
        sections: [{
            paragraphs: ["Flipkart stands as one of India's most formidable digital marketplaces, redefining the way millions shop every day. What began as a modest online bookstore gradually evolved into a comprehensive e-commerce powerhouse. Vision expanded. Categories multiplied. Ambition transformed into industry leadership. Today, Flipkart is synonymous with variety, value, and veracity. From cutting-edge electronics to contemporary fashion, from essential home utilities to lifestyle indulgences, the platform curates an expansive assortment designed to meet the dynamic needs of modern consumers. It is not merely a shopping destination; it is a retail ecosystem engineered for convenience.", "What should I buy for my loved ones? This question comes up every time their birthday, anniversary, or another special occasion gets closer. While there are many choices available in the market, not every item is a good gift. This is where Flipkart Gift Cards come in. One of the benefits of Gift Cards is the flexibility they offer to the recipients. They can choose whatever they want or need from this online store. Sending an e-voucher is as easy as posting something on social media. Whether you're looking for the perfect gift for Diwali or something special for a birthday, a Flipkart voucher is ideal for any occasion. It can also be sent for Father's Day, Mother's Day, Rakshabandhan, Christmas, New Year, Teacher's Day, Women's Day, and other significant days."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select flipkart gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem Flipkart Gift Card",
            steps: ["Sign in to your account on Flipkart.", "Go to Saved Cards & Wallet from your account section.", "Under Payments, select Gift Card.", "Click Add a Gift Card.", "Enter your gift card voucher code and PIN.", "Click Add Gift Card to Account to redeem it.", "Once added, the gift card amount will be credited to your account balance and can be used during checkout."]
        },
        faqs: [{
            question: "How can I send a Flipkart Gift card to someone else directly?",
            answer: "You can easily share a Flipkart Gift Card by sending the voucher code and PIN to the recipient."
        }, {
            question: "How long are my Flipkart Gift Cards valid?",
            answer: "The Flipkart gift cards remain valid for 365 days (one year) from the date they are issued."
        }, {
            question: "What should I do if my final bill is higher than the value of my Flipkart voucher?",
            answer: "If your final bill is greater than the value of your Flipkart voucher, you will need to pay the difference using one of the payment options available."
        }, {
            question: "What can I buy with a Flipkart Gift Voucher?",
            answer: "With a Flipkart Gift voucher, you can buy anything available on their online store. This includes electronics, home appliances, books, office supplies, laptops, furniture, clothing and accessories, daily necessities, groceries, and much more that you can find on this platform."
        }, {
            question: "What is the maximum voucher amount that can be generated at a time?",
            answer: "The maximum voucher amount that can be generated at a time is ₹10,000 on Flipkart."
        }, {
            question: "Can someone else use my Flipkart Gift Cards?",
            answer: "Yes, if someone has your Flipkart Gift Voucher Code, they can easily use your voucher. You can just send the voucher message to your friends, family, or coworkers to let them use it."
        }, {
            question: "If there is a Flipkart Sale today? Can I use my Voucher?",
            answer: "Yes, you can use your voucher today even if there is a Flipkart Sale happening, without any issues."
        }]
    },
    "111_0": {
        pos: 111,
        voucherType: "0",
        title: "Myntra Gift Card",
        sections: [{
            paragraphs: ["Myntra is the trendiest fashion hub in India, featuring a variety of international and Indian brands. It began as a B2B business focused on selling customized products. The desire to reach new heights led the company to branch out into the fashion industry. Nowadays, Myntra is a platform that will never let you down. It has become a name synonymous with fashion, offering an amazing collection of clothing, home décor, and furnishings that reflect the latest trends. Myntra believes that fashion should be accessible to everyone, regardless of age or gender. Therefore, it serves men, women, and children of all ages. This platform aims to turn everyone into a fashionista and help them avoid outdated styles. Shoppers can browse the latest fashion from the comfort of their homes and easily select the best products with minimal effort."]
        }, {
            heading: "Myntra E-Gift Cards – The Ultimate Blend of Modern Gifting and Style",
            paragraphs: ["Are you struggling to pick the perfect gift for your picky shopaholic friend or family member? Do you find yourself puzzled about what to give for different occasions? Or maybe you just don't care much about fashion? These are some common dilemmas we face when trying to find a gift for our loved ones. No matter what we choose, we often fall short of meeting a fashionista's expectations. Luckily, your fashion lifesaver, the Myntra gift card, is here to help, allowing your recipients to select their own gifts."]
        }, {
            heading: "What Makes a Myntra E-Gift Card the Ultimate Fashion Gift",
            paragraphs: ["Myntra offers the top brands and carefully selected designs by their fashion experts all in one place. Their amazing collection features clothing, accessories, and footwear. This fashion destination guarantees perfect shopping options for every season and occasion, whether it's a first date, birthday party, first day of college, or a brunch. No matter what the event is, with a Myntra e-gift card, your recipients won't have to stress at all. Since style isn't limited to just clothing, Myntra also has a variety of unique furniture and home décor. With various offers, deals, free shipping, easy payment methods, and quick delivery, Myntra is the first choice for many people. By giving a Myntra gift card, you can be sure to bring a smile to your loved one's face. Your recipient will definitely have no reason to pretend how much they appreciate the gift. After all, who doesn't want to look good with minimal effort? You can now buy Myntra e-gift cards on buyhatke and send them to your recipient instantly via email. This Myntra e-gift card can even be used during sales and other promotions."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select myntra gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem Myntra Gift Card",
            steps: ["Sign in to your account on Myntra.", "Go to your Myntra Credit section from the account menu.", "Click Add Gift Card.", "Enter your gift card voucher code and PIN.", "Click Add to Account to redeem it.", "Once successful, the gift card amount will be added instantly to your Myntra Credit balance and can be used for future purchases."]
        },
        faqs: [{
            question: "Why Should I Consider Purchasing a Myntra Gift Card?",
            answer: "A Myntra Gift Card gives you awesome discounts on Myntra's clothing, accessories, winter wear, ethnic wear, sports wear, home decor, and much more."
        }, {
            question: "Is It A Physical Gift Card?",
            answer: "No, the Myntra Gift Card is not a physical card. You will get your Gift Card sent to you through email."
        }, {
            question: "Where Can I Use the Myntra Gift Card?",
            answer: "Gift Cards can be used as a payment method for shopping at their online store."
        }, {
            question: "What If My Myntra Gift Card Expires?",
            answer: "Buyhatke recommends that you use your Myntra Gift Card before the expiration date. The Gift Card will no longer be valid after the date specified in the card details."
        }, {
            question: "What Payment Methods Can I Use to Buy a Gift Card?",
            answer: "You can make the payment by using UPI."
        }]
    },
    "-334_0": {
        pos: -334,
        voucherType: "0",
        title: "Google Play Gift Card",
        sections: [{
            paragraphs: ["Recharge your Play Store balance instantly with the Google Play Gift Card on Buyhatke and enjoy up to 2.38% discount on every purchase. Whether you're buying premium apps, unlocking in-game upgrades, subscribing to digital content, or gifting someone special, this voucher makes payments quick, secure, and hassle-free.", "The Google Play Gift Card can be redeemed directly on the Google Play Store for apps, games, music, and in-app purchases. Delivered digitally, the voucher ensures seamless redemption within seconds. Plus, with Buyhatke's Refer & Earn program, you can unlock additional rewards when your friends purchase vouchers."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select google play gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem Google Play Gift Card",
            steps: ["Open the Google Play Store app and sign in to your Google account.", "Tap on your profile icon and select Payments & Subscriptions.", "Click on Redeem Code.", "Enter your gift card code.", "Tap on Redeem to add the balance to your account.", "The amount will be added to your Google Play balance and can be used for apps, games, and other purchases."]
        },
        faqs: [{
            question: "Where can I redeem the Google Play Gift Card?",
            answer: "The gift card can be redeemed only on the Google Play Store."
        }, {
            question: "How long do I have to redeem a Google Play Gift Card?",
            answer: "There is no expiry date for Google Play Gift Cards. You can redeem them at any time that's convenient for you, as long as the code hasn't already been used or redeemed by someone else."
        }, {
            question: "Can I transfer my Google Play balance to my bank account?",
            answer: "No, Google does not allow transferring Play Store balance to a bank account. The balance can only be used for purchases on the Google Play Store, such as apps, games, subscriptions, and digital content."
        }, {
            question: "Can the gift card be redeemed for cash?",
            answer: "No. The Google Play Gift Card is non-refundable and cannot be exchanged for cash."
        }, {
            question: "What happens if I don't use the full balance at once?",
            answer: "Any remaining balance will stay in your Google Play account and can be used for future purchases until the card's validity expires."
        }, {
            question: "Is the Google Play Gift Card refundable?",
            answer: "No. Once purchased, the voucher is non-refundable."
        }]
    },
    "16844_0": {
        pos: 16844,
        voucherType: "0",
        title: "Dominos Gift Card",
        sections: [{
            paragraphs: ["Dominos is a name that needs no introduction, as it's the top choice for every pizza enthusiast. With 1200 pizza locations in 270 cities, it has won the hearts of pizza lovers everywhere. Its strong delivery system is a lifesaver for any occasion. Whether you're dealing with late-night cravings or having a group study session with friends, it's always the right time for a delicious cheesy pizza. Amazing deals, prompt delivery, a vast network of stores across cities, and a creative range of tasty pizzas have made it unbeatable in the market.", "Are you confused about what to give your loved ones for their birthdays, anniversaries, festivals, or any special occasion? Don't worry! We have the perfect gift for every food lover - the Dominos gift voucher. There's no better present for a pizza lover than a Dominos gift card. Tasty Dominos pizzas are the heart of family gatherings and sleepovers with friends, and they also serve as a guilty pleasure for those watching their diets. It's clear that the Dominos e-gift card is not just a ticket to one smile from your recipient, but many more who come together to enjoy that pizza. So, without hesitation, buy a Dominos E-gift card to unite your loved ones and strengthen your bonds. These gift cards can be easily redeemed on their app and website, making it super convenient."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select dominos gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem Dominos Gift Card",
            steps: ["Open the Domino's Pizza app and sign in to your account.", "Browse the menu and add your favorite items to the cart.", "Proceed to checkout when you're ready to place the order.", "On the payment page, select Gift Cards/E-Vouchers as your payment option.", "Enter your 16-digit voucher code and 6-digit PIN.", "Click Submit to apply the voucher.", "The voucher amount will be deducted instantly from your total bill."]
        },
        faqs: [{
            question: "What can I order with my Domino's Pizza Gift Cards?",
            answer: "Using your Domino's Gift Voucher or Gift Card, you can order anything from the restaurant's delivery menu. This includes pizzas, garlic breadsticks, desserts, and soft drinks."
        }, {
            question: "What's the validity of my Domino's Pizza voucher?",
            answer: "Your Domino's voucher will be valid for 6 months."
        }, {
            question: "Where can I use a Domino's Pizza Gift Card?",
            answer: "You can use your Domino's Gift Card through the app or website."
        }, {
            question: "What if my final bill is higher than the Domino's voucher?",
            answer: "If your order total is greater than the voucher amount, you will need to pay the difference using one of the available payment methods."
        }, {
            question: "Can this Domino's Gift voucher be used more than once?",
            answer: "No, this voucher can be used only one time on Dominos."
        }]
    },
    "2055_0": {
        pos: 2055,
        voucherType: "0",
        title: "PVR Gift Card",
        sections: [{
            paragraphs: ["PVR Inox is the leading cinema exhibition company in India, formed through the merger of PVR Cinemas and INOX Leisure. With a strong presence in major cities, PVR INOX offers a high-quality movie-watching experience that features advanced screens, comfortable seating, excellent sound systems, and a diverse range of food and drink options. Whether it's blockbuster hits, regional films, or international movies, it offers the best in entertainment.", "A PVR Gift Card makes an excellent gift for anyone who loves movies. It lets the recipients book movie tickets, enjoy delicious snacks, and have a full cinematic experience at participating PVR INOX theatres.", "The e-gift card is simple to buy and easy to share online. After receiving it, the voucher code can be used online through the official website or mobile app, or at the cinema box office, based on the terms provided. It offers great flexibility, making it a perfect gift for birthdays, anniversaries, festive celebrations, or corporate rewards."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select pvr gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem PVR Gift Card",
            steps: ["Visit the PVR INOX website or open the PVR Cinemas app and sign in.", "Click Book Now to start your booking.", "Select your preferred city, movie or event, cinema, show date, show time, and seats.", "Proceed to the payment page after reviewing your booking details.", "Choose the Gift Card option under payment methods.", "Enter your gift voucher number and required details.", "Click Make the Payment to apply the gift card.", "If the voucher does not cover the full amount, pay the remaining balance using any available payment method."]
        },
        faqs: [{
            question: "I have several PVR Gift Cards with me. Can I use them all in one transaction?",
            answer: "Yes, even if you possess more than one PVR gift card, you can still utilize them in a single transaction."
        }, {
            question: "Where can I redeem my PVR Gift Cards?",
            answer: "You can redeem your PVR gift card at www.pvrcinemas.com and on the PVR Cinema Mobile App."
        }, {
            question: "What is the validity period of a PVR gift card?",
            answer: "A PVR gift card typically has a validity of 12 months. However, we recommend checking your gift card message for the specific details."
        }, {
            question: "What should I do if my final bill exceeds the PVR Gift Card amount?",
            answer: "If your final bill at PVR is greater than the voucher amount, you will need to pay the remaining balance in cash or through other payment methods such as debit/credit card, net banking, or UPI payment."
        }, {
            question: "Is it possible to cancel or receive a refund for my PVR INOX E-Gift Card after I buy it online?",
            answer: "No. PVR INOX Gift Cards bought online are final and non-refundable. They cannot be cancelled or exchanged after purchase."
        }]
    },
    "7740_0": {
        pos: 7740,
        voucherType: "0",
        title: "Blinkit Gift Card",
        sections: [{
            paragraphs: ["Blinkit is a leading quick-commerce platform in India that delivers groceries, household essentials, fresh produce, and more directly to customers' doorsteps. Known for its ultra-fast delivery—often within minutes—Blinkit operates in 80+ cities across the country. The app offers a smooth and user-friendly shopping experience, with a wide range of products including packaged foods, personal care items, and fresh fruits and vegetables. It has become a go-to choice for users looking for instant, hassle-free shopping.", "In addition to its services, Blinkit also offers Blinkit Gift Cards, which allow users to conveniently pay for their orders without using cash or cards. These gift cards can be redeemed within the app and are perfect for gifting friends or family who frequently shop for groceries and essentials online."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select blinkit gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem Blinkit Gift Card",
            steps: ["Open the Blinkit app and log in to your account.", "Tap Blinkit Money in the top-right corner of the home screen.", "Select Claim Gift Card from the available options.", "Enter your 16-digit alphanumeric voucher code and 6-digit PIN carefully.", "Tap Continue to complete the redemption.", "Once successful, the gift card amount will be added instantly to your Blinkit Money wallet and can be used on your next orders."]
        },
        faqs: [{
            question: "Can a Blinkit gift card be used for partial payments?",
            answer: "Yes, Blinkit gift cards can be used for partial payments. If your order value exceeds the gift card balance, you can easily pay the remaining amount using other payment methods."
        }, {
            question: "How long is a Blinkit gift card valid for?",
            answer: "Blinkit gift cards usually come with a 12-month validity period from the date of issue. After this time, any unused balance may expire, so it's best to use it within the given timeframe."
        }, {
            question: "Where can I use a Blinkit gift card?",
            answer: "Blinkit gift cards can be used exclusively on the Blinkit app or website to purchase groceries, essentials, and other available products."
        }, {
            question: "Can I get a refund on a Blinkit gift card?",
            answer: "No, Blinkit gift cards are non-refundable and cannot be exchanged for cash once purchased."
        }]
    },
    "7907_0": {
        pos: 7907,
        voucherType: "0",
        title: "Zepto Gift Card",
        sections: [{
            paragraphs: ["Zepto is your trusted quick commerce platform designed to make everyday shopping faster and more convenient than ever. Whether you need daily groceries, farm-fresh fruits and vegetables, dairy products, snacks, beverages, personal care essentials, household supplies, or even small electronics, Zepto delivers everything straight to your doorstep in just minutes. With an easy-to-use app, seamless ordering experience, and reliable delivery service, it ensures you never have to step out for last-minute essentials again.", "To make your shopping even more budget-friendly, you can explore exciting deals and discounted Zepto Gift Card through Buyhatke. By checking Buyhatke before placing your order, you can stay updated on the latest offers, compare savings opportunities, and maximize value on every purchase. It's a smarter way to get instant deliveries while staying in control of your spending."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select Zepto gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem Zepto Gift Card",
            steps: ["Open the Zepto app or website and log in to your account.", "Go to the My Profile or Settings section.", "Select Zepto Cash & Gift Card from the menu.", "Click on Add Card to redeem your gift card.", "Enter your 16-digit gift card number and 6-digit PIN.", "Click Submit to complete the redemption.", "Once successful, the gift card amount will be added instantly to your Zepto Cash balance and can be used for future orders."]
        },
        faqs: [{
            question: "What items can I buy using my Zepto Gift Card?",
            answer: "Zepto Gift Cards can be used to buy a wide range of products including fresh fruits and vegetables, groceries, daily household essentials, snacks, drinks, personal care items, etc."
        }, {
            question: "How Many Times Can Zepto Gift Cards Be Used?",
            answer: "Once the Zepto Gift Card is added to your Zepto wallet, the balance can be used partially across multiple orders until the entire amount is fully utilized."
        }, {
            question: "Where can I use a Zepto Gift Card?",
            answer: "You can use this gift card only on Zepto through the official website or the Zepto mobile app."
        }, {
            question: "What are the available denominations for Zepto Gift Cards?",
            answer: "On Buyhatke, Zepto Gift Cards are available in multiple denominations ranging from a minimum of ₹100 to a maximum of ₹10,000, allowing you to choose the amount that best fits your needs."
        }, {
            question: "What happens if my Zepto Gift Card expires?",
            answer: "Buyhatke recommends redeeming your Zepto Gift Card before the expiry date. Once the validity period is over, the gift card is no longer usable and cannot be redeemed."
        }]
    },
    "2190_0": {
        pos: 2190,
        voucherType: "0",
        title: "Tatacliq Fashion Gift Card",
        sections: [{
            paragraphs: ["Tata CliQ stands as one of India's foremost destinations for fashion and lifestyle, providing a premium array of clothing, footwear, accessories, beauty, and luxury items from leading Indian and international brands. Renowned for its carefully curated collections and genuine merchandise sourced directly from brands and authorized retailers, Tata CliQ ensures a reliable and seamless shopping experience.", "With a robust omni-channel presence, Tata CliQ merges the convenience of online shopping with the dependability of partner stores throughout India, offering customers flexibility and ease at every stage.", "Tata CliQ Fashion Gift Card available on Buyhatke is an ideal gifting option for fashion lovers and style enthusiasts. Whether it's a birthday, anniversary, festival, or any special occasion, it gives your loved ones the freedom to choose exactly what they want. From trendy clothing and stylish footwear to premium beauty and lifestyle products, the Tata CliQ Gift Card unlocks access to a wide range of authentic brands and exciting choices."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select TataCliQ Fashion gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem TataCliQ Fashion Gift Card",
            steps: ["Open the Tata CLiQ app or website and go to your profile.", "Select the gift card option.", "Click on add it to your account option.", "Verify your mobile number to complete KYC.", "Enter your Gift Card Code and pin to add the amount to your CLiQ Cash balance.", "Proceed to checkout and select CLiQ Cash as the payment option.", "Apply the available balance to complete your purchase."]
        },
        faqs: [{
            question: "What is the validity period of the Tata CLiQ Gift Card?",
            answer: "The Tata CLiQ Gift Card is valid for one year from the date it is issued."
        }, {
            question: "Is it possible to use the Tata CLiQ Gift Card multiple times?",
            answer: "Absolutely, you can use the gift card multiple times until the entire balance is spent within the validity timeframe."
        }, {
            question: "Can I combine the gift card with other promotions?",
            answer: "Yes, you can combine brand-funded promotions when using the Tata CLiQ Gift Card. However, it cannot be used for the purchase of gold or silver items, including jewelry and coins."
        }, {
            question: "Is it possible to use the Tata CLiQ Gift Card along with Tata Neu Coins?",
            answer: "No, the Tata CLiQ Gift Card cannot be used in conjunction with Tata Neu Coins in a single transaction."
        }, {
            question: "Where can I redeem my Tata CLiQ Gift Card?",
            answer: "You can redeem the gift card on the Tata CLiQ official website gift card section."
        }]
    },
    "-268_0": {
        pos: -268,
        voucherType: "0",
        title: "BookMyShow Gift Card",
        sections: [{
            paragraphs: ["If you enjoy staying updated with the latest movies, live events, music concerts, or stand-up comedy shows in your city, a BookMyShow voucher is a great way to enhance your entertainment experience. It also makes for a thoughtful gift, letting your friends and loved ones choose what they enjoy the most.", "When you purchase a Bookmyshow gift card through Buyhatke, you can unlock great savings, making your entertainment plans even more affordable. So go ahead—enjoy more and spend less, without holding back on your favorite experiences!"]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select Bookmyshow gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem BookMyShow Gift Card",
            steps: ["Log in to your account on the BookMyShow app or visit the official website. Register if you are a new user and update your location.", "Select your preferred location, event, or movie venue, show date, time, and seats as per your choice.", "Proceed to the payment page after confirming your booking details.", "Click on More Payment Options and select the Gift Voucher option.", "Enter your gift voucher code in the required field.", "Click on Pay Now to apply the voucher and complete your booking."]
        },
        faqs: [{
            question: "Where can I redeem my BookMyShow Gift Voucher?",
            answer: "The voucher can be redeemed only on the BookMyShow website or mobile app. It cannot be used directly at the cinema or venue box office."
        }, {
            question: "What can I purchase using the BookMyShow Gift Voucher?",
            answer: "You can use the voucher to book e-tickets for movies, virtual events, plays, concerts, sports events, and BMS Stream available on BookMyShow."
        }, {
            question: "Can I use multiple vouchers in one transaction?",
            answer: "Yes, multiple Gift Vouchers can be used in a single transaction. You can also combine the voucher with other available payment methods on BookMyShow."
        }, {
            question: "How long is the Gift Voucher valid?",
            answer: "The BookMyShow Gift Voucher is valid for 6 months from the date of issue and can be used multiple times until the balance is fully exhausted within the validity period."
        }, {
            question: "Can the Gift Voucher be cancelled, refunded, or replaced if lost?",
            answer: "No, the voucher cannot be cancelled, refunded, replaced, or revalidated once expired. It also cannot be exchanged for cash or used to purchase another gift card."
        }, {
            question: "Can I use the BookMyShow Gift Voucher to buy another Gift Card?",
            answer: "No, the Gift Voucher cannot be used to purchase another Gift Card."
        }]
    },
    "2191_0": {
        pos: 2191,
        voucherType: "0",
        title: "Ajio Gift Card",
        sections: [{
            paragraphs: ["AJIO is one of India's leading online shopping destinations, offering a stylish mix of global brands, home-grown labels, and the latest international trends—all in one place. From fashionable apparel and accessories to home décor, AJIO has something for everyone, making it easy to upgrade your lifestyle with just a few clicks.", "An AJIO E-Gift Card is a perfect way to treat your loved ones with premium fashion and lifestyle choices. Whether it's a birthday, anniversary, wedding, or festive celebration, it lets them pick exactly what they love, ensuring a smooth and enjoyable shopping experience."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select Ajio gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem Ajio Gift Card",
            steps: ["Visit the AJIO website or open the AJIO mobile app.", "Log in to your AJIO account.", "Browse and add your desired products to the cart.", "Proceed to checkout.", 'On the payment page, select "Gift Card / Voucher" option.', "Enter your gift card code and PIN.", "Click on Apply.", "Complete the payment (if any balance remains)."]
        },
        faqs: [{
            question: "What are the available denominations of AJIO Gift Vouchers?",
            answer: "On Buyhatke, AJIO Gift Vouchers are available in multiple denominations ranging from ₹100 to ₹10,000, allowing you to choose the value that best fits your needs."
        }, {
            question: "Is it a physical gift voucher?",
            answer: "No, AJIO Gift Vouchers are digital and not physical. You will receive your e-Gift Voucher via email."
        }, {
            question: "Where can I use the AJIO Gift Voucher?",
            answer: "You can redeem your AJIO Gift Voucher seamlessly on both the AJIO website and the mobile app for a smooth shopping experience."
        }, {
            question: "What if my AJIO Gift Voucher expires?",
            answer: "Buyhatke recommends redeeming it before the expiry date, as it cannot be used once the validity period is over."
        }, {
            question: "What happens if my order value exceeds the AJIO Gift Voucher amount?",
            answer: "If your order value is higher than the gift voucher balance, you can pay the remaining amount using other available payment methods."
        }]
    },
    "2050_0": {
        pos: 2050,
        voucherType: "0",
        title: "Zomato Gift Card",
        sections: [{
            paragraphs: ["Zomato has become one of India's most popular food delivery platforms, connecting users to over 2,80,000 restaurants. It makes ordering your favorite meals quick and convenient, all with just a few clicks. From discovering highly rated restaurants to exploring a wide variety of cuisines, Zomato has transformed the way people enjoy food. With exciting offers and deals, the app ensures a smooth and rewarding experience, allowing you to easily browse options based on cuisine, ratings, or nearby locations.", "With a Zomato Gift Card, you can enjoy great savings on everyday food orders, bulk orders for house parties, and even dining experiences. Whether you missed packing lunch or skipped breakfast, simply use your gift voucher to order your favorite meals anytime. It also makes a perfect gift, letting your friends and loved ones enjoy their favorite food with ease."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select Zomato gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem Zomato Gift Card",
            steps: ["Download or update the latest version of the Zomato app and log in to your account.", "Go to your Profile section.", "Scroll down and tap on 'Claim Gift Card' under the 'Credits and Gift Cards' section.", "Enter the 16-digit card number and 6-digit PIN, then tap on 'Claim'.", "The gift card amount will be added to your Zomato Credits balance.", "Use the available balance to place orders or make dining payments on the Zomato app."]
        },
        faqs: [{
            question: "Why Should You Consider a Zomato Gift Card?",
            answer: "If you love food, you should totally get a Zomato Gift Card. Or maybe you know someone in your family or friend group who enjoys indulging in tasty treats, so you could think about giving them a Zomato Gift Card."
        }, {
            question: "Do You Receive a Physical or Online Gift Card?",
            answer: "The Zomato Gift Card is issued in digital format only and is not available as a printed card. Once purchased, the gift card details are shared via email and can also be accessed anytime from the dashboard."
        }, {
            question: "Can a Zomato Gift Card Be Used Multiple Times?",
            answer: "The gift card allows one-time redemption only, and partial usage is not permitted. The complete value must be applied in a single order."
        }, {
            question: "What Should I Do If My Zomato Gift Card Has Expired?",
            answer: "Your Zomato Gift Card will expire after the mentioned date and cannot be redeemed once it has lapsed. We recommend using the card well before the expiry date to prevent any issues. Please refer to the gift card details section to confirm its validity."
        }, {
            question: "How to Share a Zomato Gift Card with Someone Else?",
            answer: "Visit Buyhatke, search for the Zomato Gift Card, choose the value, complete payment, and share the generated voucher code and PIN with the recipient to redeem on Zomato."
        }]
    },
    "2335_0": {
        pos: 2335,
        voucherType: "0",
        title: "Decathlon Gift Card",
        sections: [{
            paragraphs: ["Decathlon is a leading retail brand known for offering a wide range of high-quality sports equipment, apparel, and fitness products for enthusiasts of all levels. Whether you are a beginner or a professional, Decathlon provides reliable and innovative gear designed to enhance your performance and comfort.", "From water sports and racket sports to fitness training, team sports, outdoor adventures, and roller sports, you can find durable and thoughtfully designed products for every activity. With a strong focus on affordability, quality, and functionality, Decathlon makes it easy for everyone to stay active and pursue a healthy lifestyle.", "Decathlon Gift Cards make your shopping experience quicker, easier, and more convenient. At Buyhatke, we help you save more on every purchase by offering a seamless gift card experience along with an exciting discount on Decathlon."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select Decathlon gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem Decathlon Gift Card",
            steps: ["Visit the official website of Decathlon or go to a nearby Decathlon store.", "Select your desired products and proceed to checkout.", "At the payment page, choose the 'Have a Gift Card' option.", "Enter your Voucher Code and PIN.", "If shopping in-store, share the voucher code with the cashier before billing.", "Complete the payment. If the order total exceeds the gift card amount, pay the remaining balance using another available payment method."]
        },
        faqs: [{
            question: "Where can I use the Decathlon Gift Card?",
            answer: "The Decathlon E-Gift Card can be redeemed on the official Decathlon India website, mobile app, or at any Decathlon store across India."
        }, {
            question: "Can I use the gift card for third-party products or services?",
            answer: "No. The E-Gift Card cannot be used for payment or settlement of third-party products or services."
        }, {
            question: "What is the validity of the Decathlon Gift Card?",
            answer: "The E-Gift Card is valid for 1 year from the date of issue. Any unused balance after expiry will be forfeited."
        }, {
            question: "Can I use the Decathlon Gift Card multiple times?",
            answer: "Yes. The E-Gift Card can be redeemed on one or more occasions until the total card value is exhausted or until the card expires."
        }, {
            question: "What if my purchase amount exceeds the gift card value?",
            answer: "If the invoice value is higher than the E-Gift Card balance, you can pay the remaining amount using any other available payment method."
        }, {
            question: "Is the Decathlon Gift Card refundable or redeemable for cash?",
            answer: "No. The E-Gift Card is non-refundable and cannot be exchanged for cash."
        }]
    },
    "1288_0": {
        pos: 1288,
        voucherType: "0",
        title: "MakeMyTrip Gift Card",
        sections: [{
            paragraphs: ["MakeMyTrip is one of India's leading online travel platforms, offering a wide range of travel products and services in one place. Designed with the traveler in mind, it has transformed the way people plan and book their journeys by simplifying the entire process.", "With MakeMyTrip, you can enjoy quick and easy bookings across flights, hotels, and holiday packages, along with a variety of travel options to suit every need. Backed by 24/7 customer support, it ensures a smooth, reliable, and hassle-free travel experience from start to finish.", "Now you can give your loved ones the gift of unforgettable travel experiences with a MakeMyTrip E-Gift Card. Whether it's your parents' anniversary, your sibling's birthday, or any special occasion, you can easily send a thoughtful travel gift that lets them plan their perfect trip their way."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select MakeMyTrip gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem MakeMyTrip Gift Card",
            steps: ["Visit the MakeMyTrip website or app and select Flight, Hotel, or Holiday, then complete your booking till the payment page.", "On the payment page, click on the Gift Cards option to redeem.", "In the Gift Card section, select Add MMT e Pay Gift Card.", "Enter your registered mobile number and 16-digit voucher code, then click Send OTP and verify.", "Enter the OTP and select Verify and Add Card.", "The gift card amount will be applied to your total bill.", "Pay the remaining balance, if any, using other available payment methods."]
        },
        faqs: [{
            question: "Where can I use the MakeMyTrip Gift Card?",
            answer: "You can redeem the gift card on the MakeMyTrip website or mobile app."
        }, {
            question: "What are the available denominations?",
            answer: "MakeMyTrip Gift Cards are available in multiple denominations ranging from ₹100 to ₹1,00,000, allowing you to choose an amount that suits your needs."
        }, {
            question: "How do I redeem my MakeMyTrip Gift Card?",
            answer: "During checkout, select the gift card option and enter your voucher code and PIN to apply it to your booking."
        }, {
            question: "What happens if my booking amount exceeds the gift card value?",
            answer: "If the booking amount is higher, you can pay the remaining balance using other payment methods."
        }, {
            question: "What if my MakeMyTrip Gift Card expires?",
            answer: "The gift card must be used before its expiry date, as it becomes invalid after the validity period ends."
        }]
    },
    "71_0": {
        pos: 71,
        voucherType: "0",
        title: "Croma Gift Card",
        sections: [{
            paragraphs: ["Croma is a trusted electronics retailer offering a wide range of the latest gadgets, home appliances, and tech accessories designed to make everyday life easier. With top brands like Apple, Samsung, LG, Sony, and more, Croma caters to all your needs, whether you're upgrading your smartphone, building a smart home, or shopping for kitchen essentials.", "Croma E-Gift Cards are a great choice for tech lovers and smart shoppers, giving instant access to thousands of products both online and across 300+ stores in India. They make for a perfect gift for any occasion, allowing recipients the freedom to choose from a wide selection of electronics and enjoy a seamless shopping experience."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select Croma gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem Croma Gift Card",
            steps: ["Log in to your Croma account.", "Select the products you wish to purchase and click on Buy Now or add them to your cart.", "Proceed to checkout and click on Proceed to Payment.", "Select Gift Card / Voucher as the payment option.", "Enter your gift card details.", "Click on Apply to redeem the gift card.", "The amount will be deducted from your total bill."]
        },
        faqs: [{
            question: "Where can I redeem the Croma Electronic Gift Voucher?",
            answer: "The voucher can be redeemed online at croma.com and at all Croma retail stores across India."
        }, {
            question: "What is the validity of the Croma Gift Voucher?",
            answer: "The voucher is valid for 365 days from the date of issuance (or as per the purchase condition mentioned at the time of buying)."
        }, {
            question: "What is the minimum and maximum value of the voucher?",
            answer: "Croma EGVs can be purchased for a minimum value of ₹500 and a maximum value of ₹10,000."
        }, {
            question: "Can I use multiple vouchers in one transaction?",
            answer: "Yes. You can use up to 5 Croma EGVs per invoice in a single transaction (online or offline)."
        }, {
            question: "Can the voucher be used multiple times?",
            answer: "No. The voucher must be fully utilized in a single transaction. Any unused balance will not be carried forward."
        }]
    },
    "2265_0": {
        pos: 2265,
        voucherType: "0",
        title: "FirstCry Gift Card",
        sections: [{
            paragraphs: ["FirstCry is one of India's leading online stores for baby and kids' products, offering a wide range of essentials for newborns, infants, and growing children. From clothing, toys, diapers, and feeding products to school supplies and baby gear, FirstCry brings together trusted brands and quality products for every stage of your child's growth.", "FirstCry E-Gift Cards make a thoughtful and practical gifting option for parents and families. Whether it's a baby shower, birthday, or special occasion, these gift cards allow recipients to choose exactly what they need, ensuring a convenient and hassle-free shopping experience across a wide selection of baby and kids' products."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select FirstCry gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem FirstCry Gift Card",
            steps: ["Visit the FirstCry website or app and sign in to your account.", "Select the products you wish to purchase and add them to your cart.", "Go to the cart page and proceed to checkout.", "Choose the Gift Certificate option under payment methods.", "Enter your 16-digit gift card number and 6-digit PIN.", "Click on Apply to redeem the gift card.", "The gift card amount will be deducted from your total bill."]
        },
        faqs: [{
            question: "Where can I use my FirstCry E-Gift Card?",
            answer: "You can use the E-Gift Card for purchases on the FirstCry website."
        }, {
            question: "Can I use one E-Gift Card for multiple purchases?",
            answer: "Yes, a single E-Gift Card can be redeemed across multiple orders until the balance is fully used."
        }, {
            question: "Can I use multiple E-Gift Cards in one order?",
            answer: "No, only one E-Gift Card can be applied per order."
        }, {
            question: "What is the validity of the FirstCry E-Gift Card?",
            answer: "The E-Gift Card is valid for 1 year from the date of purchase and can only be used for orders shipped within India."
        }]
    },
    "45_0": {
        pos: 45,
        voucherType: "0",
        title: "Shoppers Stop Gift Card",
        sections: [{
            paragraphs: ["Shoppers Stop serves as a comprehensive hub for fashion enthusiasts seeking high-quality clothing, footwear, accessories, beauty products, and home decor. By featuring top Indian and global brands, it presents carefully selected collections for men, women, and children. Whether you're updating your wardrobe, shopping for special events, or selecting daily necessities, Shoppers Stop ensures that premium shopping is both easy and enjoyable.", "The Shoppers Stop E-Gift Card, available on Buyhatke, is the perfect choice for gifts on birthdays, anniversaries, festive occasions, and corporate incentives. Rather than guessing sizes or tastes, allow your loved ones to pick exactly what they desire. Delivered electronically in just minutes, this gift card provides flexibility and convenience, making it an excellent option for last-minute gifts as well."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select Shoppers Stop gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem Shoppers Stop Gift Card",
            steps: ["Visit the Shoppers Stop website/app or go to a nearby store.", "Select your desired products.", "Proceed to checkout or the billing counter.", "Choose Gift Card as the payment option.", "Enter or share your gift card number and PIN.", "Complete the payment.", "If the order value exceeds the gift card amount, pay the remaining balance using another payment method."]
        },
        faqs: [{
            question: "Where can I use the Shoppers Stop Gift Card?",
            answer: "You can use it on the Shoppers Stop website/app as well as in offline stores."
        }, {
            question: "What happens if my order value exceeds the gift card amount?",
            answer: "You can pay the remaining balance using other available payment methods."
        }, {
            question: "What if my gift card expires?",
            answer: "The gift card must be used before the expiry date, as it becomes invalid after that."
        }, {
            question: "Is this a physical or digital gift card?",
            answer: "This is a digital gift card and the details are shared via email."
        }, {
            question: "What is the validity of the gift card?",
            answer: "The gift card is valid for 1 year from the date of issue."
        }]
    },
    "-266_0": {
        pos: -266,
        voucherType: "0",
        title: "Steam Gift Card",
        sections: [{
            paragraphs: ["Steam is a leading digital platform for gaming enthusiasts, offering a vast library of games, downloadable content, software, and in-game purchases across multiple genres. From action and adventure to strategy and simulation, Steam brings together top global publishers and indie developers, making it a one-stop destination for gamers of all levels. Whether you're exploring new releases or revisiting classic titles, Steam delivers a seamless and engaging gaming experience.", "The Steam E-Gift Card, available on Buyhatke, is an ideal gifting option for gamers on occasions like birthdays, festivals, or special celebrations. Instead of choosing a specific game, let your friends and loved ones decide what they want—be it games, add-ons, or in-game items. Delivered instantly via email, the Steam E-Gift Card offers unmatched convenience and flexibility, making it a great choice even for last-minute gifting."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select Steam gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem Steam Gift Card",
            steps: ["Open the Steam app or visit the Steam website and sign in to your account.", "Click on your profile name and go to Account Details.", "Select Add Funds to your Steam Wallet.", "Click on Redeem a Steam Gift Card or Wallet Code.", "Enter your gift card code.", "Click on Continue to redeem the gift card.", "The amount will be added to your Steam Wallet and can be used for purchases."]
        },
        faqs: [{
            question: "Where can I use the Steam Gift Card?",
            answer: "You can redeem the Steam Gift Card on the Steam platform to purchase games, downloadable content (DLC), software, and in-game items."
        }, {
            question: "How do I redeem my Steam Gift Card?",
            answer: "Log in to your Steam account, go to Redeem a Steam Gift Card or Wallet Code, enter your code, and the amount will be added to your Steam Wallet."
        }, {
            question: "What happens if my purchase amount exceeds the gift card value?",
            answer: "You can pay the remaining balance using other payment methods available on Steam."
        }, {
            question: "Is the Steam Gift Card physical or digital?",
            answer: "This is a digital gift card, and the code will be delivered via email."
        }, {
            question: "What if my Steam Gift Card expires?",
            answer: "Steam Wallet codes generally do not expire, but it's recommended to redeem them as soon as possible."
        }]
    },
    "25618_0": {
        pos: 25618,
        voucherType: "0",
        title: "Uber Gift Card",
        sections: [{
            paragraphs: ["Uber is one of India's most reliable ride-booking apps, offering convenient options like bikes, autos, parcel delivery, and multiple cab categories for daily commutes, airport transfers, and outstation travel. Users can choose from budget-friendly rides like Uber Go, comfortable sedans, or larger options like Uber XL, along with services like Uber Rentals for hourly bookings and Uber Intercity for travel between cities. With features such as live tracking, trip sharing, in-app support, and driver ratings, Uber ensures a safe and seamless travel experience.", "The Uber Gift card voucher available on Buyhatke is a smart and versatile gifting option, perfect for both daily use and special occasions. Since travel is an essential part of everyday life, this voucher adds real convenience and value. It's an ideal choice for students relying on daily commutes, professionals managing work travel, and families planning airport transfers or city rides with ease."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select Uber gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem Uber Gift Card",
            steps: ["Log in to your account in the Uber app.", "Tap on your profile icon and go to the Wallet section.", "Select Add Gift Card option.", "Enter the gift card code received via email.", "Tap on Add, and the balance will be instantly credited to your Uber Wallet."]
        },
        faqs: [{
            question: "Where do I find my gift card?",
            answer: "The gift card is sent to your email after purchasing the digital gift card on Buyhatke."
        }, {
            question: "Does my Uber gift card expire?",
            answer: "Uber gift cards are valid for 1 year from the date of purchase."
        }, {
            question: "Can I transfer my gift card balance to another account?",
            answer: "No, once redeemed, the balance cannot be transferred to another Uber account."
        }, {
            question: "Will my gift card work for Uber Auto and Uber Moto?",
            answer: "Yes, the gift card balance can be used across all available Uber ride options."
        }, {
            question: "Where can I buy Uber gift cards?",
            answer: "You can purchase Uber gift cards on Buyhatke with great discount."
        }]
    },
    "1830_0": {
        pos: 1830,
        voucherType: "0",
        title: "Nykaa Gift Card",
        sections: [{
            paragraphs: ["Nykaa is among India's leading destinations for beauty and lifestyle, presenting a vast assortment of skincare, makeup, haircare, wellness, and personal care products from top-tier Indian and international brands. From everyday necessities to luxurious beauty items, Nykaa provides all that you need in one convenient location.", "With the Nykaa Gift Card offered on Buyhatke, you can effortlessly shop for your beloved beauty products or surprise someone with the freedom to select what they genuinely appreciate. It is the perfect gift for birthdays, anniversaries, festive occasions, or simply as a self-care indulgence."]
        }],
        howToBuy: ["Visit our website buyhatke.com/gift-cards", "Search or select Nykaa gift card", "Login to your account", "Choose your gift card denomination", "Click on Create Voucher", "Proceed to checkout", "Complete the payment securely", "Receive your gift card instantly via email"],
        howToRedeem: {
            title: "How to Redeem Nykaa Gift Card",
            steps: ["Open the Nykaa website, select your desired product.", "Proceed to the payment page while placing your order.", "Select the Gift Card option under available payment methods.", "Enter your 16-digit gift card code and corresponding PIN.", "Click Apply to redeem the gift card.", "The gift card amount will be deducted instantly from your total payable amount.", "If the gift card balance is lower than your order value, you can pay the remaining amount using another available payment method."]
        },
        faqs: [{
            question: "What is the duration of validity for the Nykaa Gift Card?",
            answer: "The Nykaa Gift Card remains valid for 365 days (1 year) from the date it is issued."
        }, {
            question: "Is it possible to use multiple Nykaa Gift Cards in a single order?",
            answer: "No, you can only redeem one gift card per order."
        }, {
            question: "Can I use the Nykaa Gift Card to buy gold, silver, or jewelry?",
            answer: "No. The Nykaa Gift Cards and any associated wallet balances cannot be utilized for purchasing gold/silver coins, bars, or jewelry."
        }, {
            question: "Is it possible to combine the Nykaa Gift Card with promo codes or other payment methods?",
            answer: "Yes, the gift card can be used alongside promotional codes and other payment methods. However, it cannot be used to buy additional gift cards."
        }, {
            question: "What if my order total exceeds the gift card amount?",
            answer: "If your order total is greater than the gift card value, you will need to cover the remaining balance with another payment method."
        }]
    }
}

const PromptForDataExtraction = `
Task: Extract structured data and determine the 'True Product Name' from voucher info.

Naming Strategy (improved_name):
- Identify the specific product: If 'name' is generic (e.g., "Amazon") but 'info' or 'T&C' reveals it is for a specific service (e.g., "Prime Shopping," "Fresh," "Pay"), the improved_name MUST reflect that specific service (ingore: Electronic).
- Maintain Brand: Always keep the primary brand name at the start.
- Be Precise: If the voucher is restricted to a category (e.g., "Accessories," "Dining"), include that category in the name.
- Example: Name "Flipkart" + Info "SuperCoin Voucher" -> "Flipkart SuperCoins Rewards".
- Example: Name "Lenskart" + Info "Gold Membership" -> "Lenskart Gold Membership".

Extraction Rules:
- validity: Integer ONLY if days/months/years are explicit. Convert to total days (12 months = 365 days, 1 month = 30, 1 year = 365). Otherwise, null.
- coolDownPeriod: Integer in minutes. Look for "cooldown" or "redeemable after X hours/minutes". (1 hr = 60, 1 day = 1440). Default is 0.
- isOnline: 1 if "online," "app," "web," or link mentioned. Otherwise 0.
- isOffline: 1 if "in-store," "outlet," "physical," or "offline" mentioned. Otherwise 0.
- isOneTimeUse: 1 if the text says "one-time use," "single use," "cannot be used partially," or "no balance remains after use." Set to 0 if "multiple use" or "partial redemption" is mentioned. If not explicitly mentioned or unsure, use null.

Output: Raw JSON array only. No Markdown, no prose. Start with [ and end with ].

Fields:
{"id": "", "name": "", "improved_name": "", "validity": int/null, "coolDownPeriod": int, "isOnline": 1/0, "isOffline": 1/0, "isOneTimeUse": 1/0/null}

Input Data:
[Insert Data Here]
`




function normalize(text) {
    if (!text) return "";
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

/**
 * Enhanced Matcher: Identity First (Hard), then Attribute Priority (Soft)
 */
function findBestMatchCompatible(anchor, candidates) {
    if (!candidates || candidates.length === 0) return null;

    let query = anchor.improved_name
        .replace(/Electronics/gi, '')
        .replace(/E[‑-]Gift/gi, 'Gift')
        .replace(/\s+/g, ' ')
        .trim();
    const normalizedQuery = normalize(query);
    const queryWords = normalizedQuery.split(' ');
    const [firstWord, secondWord] = queryWords;

    // 1. EXACT IDENTITY CHECK
    const exact = candidates.find(
        item => normalize(item.improved_name) === normalizedQuery
    );
    if (exact) return exact;

    // 2. FUSE.JS IDENTITY SCORING
    // We map 'improved_name' to 'name' for internal Fuse compatibility
    const fuseList = candidates.map(c => ({ ...c, fuse_name: normalize(c.improved_name) }));
    const fuse = new Fuse(fuseList, {
        keys: ['fuse_name'],
        threshold: 0.35,
        includeScore: true,
        ignoreLocation: true
    });

    const scores = new Map();
    queryWords.forEach((word, index) => {
        // Simple weight: first words matter more
        const weight = index === 0 ? 1.5 : 1.0; 
        const results = fuse.search(word);

        results.forEach(({ item, score }) => {
            const prev = scores.get(item) || 0;
            scores.set(item, prev + (1 - score) * weight);
        });
    });

    // Rank candidates by Identity Score
    let ranked = [...scores.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([item]) => item);

    if (ranked.length === 0) return null;

    // 3. HARD VALIDATION LAYER (Your Brand & Priority Word Logic)
    const validIdentityMatches = ranked.filter(best => {
        const normalizedBest = normalize(best.improved_name);
        const bestWords = normalizedBest.split(' ');
        const bestFirstWord = bestWords[0];

        // --- Brand Check
        if (!bestFirstWord.startsWith(firstWord)) return false;

        // --- Priority Words Check
        const triggeredPriorityWords = new Set();
        for (let qWord of queryWords) {
            for (let pWord of PRIORITY_WORDS) {
                if (qWord.includes(pWord)) triggeredPriorityWords.add(pWord);
            }
        }

        for (let pWord of triggeredPriorityWords) {
            const hasPriorityMatch = bestWords.some(w => w.includes(pWord));
            if (!hasPriorityMatch) return false;
        }

        // --- Intent Check (Second Word)
        if (secondWord) {
            const intentMatch = bestWords.some(w => normalize(w).includes(secondWord));
            // If the second word exists in query but is missing in candidate, we lower priority
            if (!intentMatch) return false;
        }

        return true;
    });

    if (validIdentityMatches.length === 0) return null;

    // 4. ATTRIBUTE SCORING LAYER (Tie-Breaker for Validity & Mode)
    // If we have multiple candidates that passed the identity check
    return validIdentityMatches.sort((a, b) => {
        let scoreA = 0;
        let scoreB = 0;

        // Priority 1: Same Validity
        if (a.validity === anchor.validity) scoreA += 10;
        if (b.validity === anchor.validity) scoreB += 10;

        // Priority 2: Same Online Mode
        if (a.isOnline === anchor.isOnline) scoreA += 5;
        if (b.isOnline === anchor.isOnline) scoreB += 5;

        // Priority 3: Same Offline Mode
        if (a.isOffline === anchor.isOffline) scoreA += 2;
        if (b.isOffline === anchor.isOffline) scoreB += 2;

        return scoreB - scoreA;
    })[0];
}

/**
 * Main Controller to get the [BuyHatke, Woohoo, Gyftr, Maximize] array
 */
function getFinalComparisonSet(allEnrichedVouchers) {
    const anchor = allEnrichedVouchers.find(v => v.id.startsWith('buyhatke'));
    if (!anchor) return null;

    const results = {
        buyHatke: anchor,
        woohoo: null,
        gyftr: null,
        maximize: null
    };

    const sources = ['woohoo', 'gyftr', 'maximize'];

    sources.forEach(source => {
        const candidates = allEnrichedVouchers.filter(v => v.id.startsWith(source));
        results[source] = findBestMatchCompatible(anchor, candidates);
    });

    return results;
}




// --- UTILS & MATCHING LOGIC (Previously in content.js) ---

// function normalize(text) {
//     if (!text) return "";
//     return text.toLowerCase()
//         .replace(/[^a-z0-9\s]/g, '')
//         .replace(/\s+/g, ' ')
//         .trim();
// }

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


const callLLM = async (prompt, retries = 3, delay = 3000) => {
    //  we need to add retry becuase sometimes LLM throws error
    for (let i = 0; i < retries; i++) {
        try {
            const response = await fetch('https://ail.buyhatke.com/api/v1/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: 'openai/gpt-oss-120b',
                    input: prompt,
                    store: false
                })
            });

            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

            const data = await response.json();
            
            // Extract the content from the specific message type
            const chatMessage = data?.output?.find(item => item.type === 'message')?.content;

            // console.log(`LLM Response (Attempt ${i + 1}):`, chatMessage);

            return chatMessage;

        } catch (error) {
            console.error(`LLM Attempt ${i + 1} failed:`, error.message);
            
            if (i === retries - 1) {
                console.error("Final retry attempt failed. Returning null.");
                return null;
            }

            // Wait for specified delay before next attempt
            await new Promise(res => setTimeout(res, delay));
        }
    }
};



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

/**
 * Extracts complete lines from the text that contain the word "validity" or "valid".
//  * @param {string} htmlText - The raw HTML string provided.
//  * @returns {Array} - An array of strings containing the relevant lines.
//  */
function getValidityLines(htmlText, keywords) {
    // 1. Create a temporary element to strip HTML tags and get clean text
    // If running in Node.js, you can use a regex replacement instead: 
    // const cleanText = htmlText.replace(/<[^>]*>?/gm, ' ');
    
    let cleanText = htmlText.replace(/<[^>]*>?/gm, '\n');

    // 2. Split the text into individual lines/sentences
    const lines = cleanText.split('\n');
    const result = lines
        .map(line => line.trim())
        .filter(line => {
            const lowerLine = line.toLowerCase();
            return keywords.some(keyword => lowerLine.includes(keyword)) && line.length > 5;
        });

    // 4. Remove duplicates
    return [...new Set(result)];
}


/**
 * Strips HTML tags, removes extra whitespace, 
 * and decodes basic HTML entities.
 */
function cleanHTML(htmlString) {
    if (!htmlString) return "";

    return htmlString
        // 1. Remove HTML tags
        .replace(/<[^>]*>?/gm, ' ')
        // 2. Fix common entities like &nbsp; &amp; &bull;
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&bull;/g, '•')
        .replace(/&quot;/g, '"')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        // 3. Replace multiple spaces/newlines with a single space
        .replace(/\s+/g, ' ')
        .trim();
}

// --- SCRAPING HANDLERS ---

async function getWoohooDetails(params) {
    try {
        const normalizedFullSearch = normalize(params.fullSearchText || "");
        const firstWord = normalizedFullSearch.split(' ')[0];
        const encodedQuery = btoa(firstWord.substring(0, 4));

        const res = await fetch(`${WOHOO_PRODUCT_LIST_API}${encodedQuery}`);
        const json = await res.json();
        
        const potentialProducts = (json.products || []).filter(p => 
            normalize(p.name).includes(firstWord)
        );

        const detailedProducts = await Promise.all(
            potentialProducts.map(async (p, index) => {
                try {
                    const htmlRes = await fetch(`${WOHOO_BASE_URL}${p.url}`);
                    const html = await htmlRes.text();
                    const actualSku = extractSkuFromHtmlString(html);
                    
                    if (!actualSku) return null;

                    const detailRes = await fetch(`${WOHOO_PRODUCT_INFO_API}${actualSku}`);
                    const detailJson = await detailRes.json();
                    
                    let description = detailJson?.description;
                    let cleanDescr = cleanHTML(description);
                    let impInstruction = cleanHTML(detailJson?.importantInstructions);
                    let validity = detailJson?.expiry;
                    let redeemLinesArr = getValidityLines(detailJson?.tnc?.content, ["redeem", "redemption", "cooldown", "wait", "once", "multiple"]);

                    // unique ID for this specific voucher/product
                    const uniqueId = `woohoo-${index}`;

                    // Array of strings for info
                    let tAndC = [cleanDescr, impInstruction, validity, ...redeemLinesArr].filter(str => str.trim().length > 0);

                    const isOnlineRedeemable = detailJson?.cpg?.redeemable?.some(
                        val => val.toLowerCase() === "online"
                    ) ? 1 : 0;

                    const isOfflineRedeemable = detailJson?.cpg?.redeemable?.some(
                        val => val.toLowerCase() === "offline"
                    ) ? 1 : 0;

                    return {
                        detail: {
                            id: uniqueId,
                            name: detailJson?.name || p.name,
                            sku_id: actualSku,
                            isOnline: isOnlineRedeemable,
                            isOffline: isOfflineRedeemable,
                            offers: (detailJson.campaigns || []).map(camp => ({
                                name: camp.name,
                                valueType: camp.actions?.[0]?.valueType || "N/A",
                                value: camp.actions?.[0]?.value || "0",
                                coupon: camp.couponCode || "NONE"
                            }))
                        },
                        info: {
                            id: uniqueId,
                            name: detailJson?.name || p.name,
                            info: tAndC // This is already an array
                        }
                    };
                } catch (err) {
                    return null;
                }
            })
        );

        const validResults = detailedProducts.filter(p => p !== null);

        // Separate into two distinct arrays
        const woohooDetails = validResults.map(r => r.detail);
        const woohooInfo = validResults.map(r => r.info);

        // console.log("Separated Woohoo Data:", { woohooDetails, woohooInfo });
        return { woohooDetails, woohooInfo };
        
    } catch (e) { 
        return { woohooDetails: [], woohooInfo: [], error: e.message }; 
    }
}

async function getGyftrDetails(params) {
    try {
        const normalizedFullSearch = normalize(params.fullSearchText || "");
        const firstWord = normalizedFullSearch.split(' ')[0];

        // 1. Fetch the master list of brands
        const res = await fetch(GYFTR_PRODUCT_LIST_API);
        const json = await res.json();
        if (!json.data?.brands) return { gyftrDetails: [], gyftrInfo: [] };

        // 2. Filter brands based on the first word (similar to Woohoo logic)
        const potentialBrands = json.data.brands.filter(b => 
            normalize(b.brand_name).includes(firstWord)
        );

        // 3. Fetch detailed info for each potential match
        const detailedResults = await Promise.all(
            potentialBrands.map(async (brand, index) => {
                try {
                    const detailRes = await fetch(`${GYFTER_PRODUCT_INFO_API}/${brand.slug}`);
                    const detailJson = await detailRes.json();
                    
                    if (!detailJson.data) return null;

                    const brandData = detailJson.data.brand;
                    const uniqueId = `gyftr-${index}`;

                    // Extracting Info: Long Description, Instructions, and FAQs
                    // We clean HTML from these strings as they contain tags like <ul> and <p>

                    let validityLinesArr = getValidityLines(brandData?.faqs, ["validity", "valid", "expire", "days", "months", "year", "redeem", "redemption", "cooldown", "wait", "after", "hours", "minutes" , "once", "multiple", "single", "one-time"]);

                    let infoArray = [
                        cleanHTML(brandData.short_description || ""),
                        cleanHTML(brandData.important_instruction || ""),
                        cleanHTML(brandData.checkout_instruction || ""), // to get info of cool_down period
                        ...validityLinesArr,
                    ].filter(str => str.trim().length > 0);


                    return {
                        detail: {
                            id: uniqueId,
                            name: brandData.brand_name,
                            sku_id: brand.slug,
                            offers: (detailJson.data.pgmodes || []).map(camp => ({
                                name: camp.pg_name,
                                valueType: "PERCENTAGE",
                                value: camp.pg_discount || "0",
                                coupon: camp.pg_slug || "NONE"
                            }))
                        },
                        info: {
                            id: uniqueId,
                            name: brandData.brand_name,
                            info: infoArray // This is the array for FAQ appending later
                        }
                    };
                } catch (err) {
                    console.error(`Error fetching Gyftr brand ${brand.brand_name}:`, err);
                    return null;
                }
            })
        );

        // 4. Filter out nulls and split into two arrays
        const validResults = detailedResults.filter(r => r !== null);

        return {
            gyftrDetails: validResults.map(r => r.detail),
            gyftrInfo: validResults.map(r => r.info)
        };

    } catch (e) { 
        console.error("Gyftr Main Error:", e);
        return { gyftrDetails: [], gyftrInfo: [] }; 
    }
}

async function getMaximizeMoneyDetails(params) {
    try {
        const normalizedFullSearch = normalize(params.fullSearchText || "");
        const firstWord = normalizedFullSearch.split(' ')[0];

        // 1. Fetch the master list of gift cards
        const res = await fetch(MAXIMIZE_MONEY_PRODUCT_INFO_LIST);
        const json = await res.json();
        const giftCards = json?.data?.giftCardList || [];
        
        // 2. Filter based on stock and search match
        const potentialCards = giftCards.filter(c => 
            c.stock && normalize(c.giftCardName).includes(firstWord)
        );

        // 3. Fetch specific details for each card
        const detailedResults = await Promise.all(
            potentialCards.map(async (card, index) => {
                try {
                    const detailRes = await fetch(`https://savemax.maximize.money/api/savemax/giftcard/nsession/details?flow=GIFTCARD&giftCardId=${card.id}`);
                    const detailJson = await detailRes.json();
                    
                    if (!detailJson.data) return null;

                    const d = detailJson.data;
                    const uniqueId = `maximize-${index}`;

                    // --- Processing Info Array ---
                    let infoArray = [];
                    
                    // Add Description
                    if (d.giftcard_description) infoArray.push(cleanHTML(d.giftcard_description));
                    
                    // Add ShortInfo (Title + Subtext)
                    if (d.shortInfo && Array.isArray(d.shortInfo)) {
                        d.shortInfo.forEach(item => {
                            infoArray.push(`${item.title}: ${item.subtext}`);
                        });
                    }

                    // Add Terms
                    if (d.terms && Array.isArray(d.terms)) {
                        infoArray = [...infoArray, ...d.terms];
                    }

                    // --- Processing Online/Offline Flags ---
                    const channel = (d.channel || "").toLowerCase();
                    const isOnline = (channel === "online" || channel === "both") ? 1 : 0;
                    const isOffline = (channel === "offline" || channel === "both") ? 1 : 0;

                    return {
                        detail: {
                            id: uniqueId,
                            name: d.giftCardName,
                            sku_id: d.id,
                            isOnline: isOnline,
                            isOffline: isOffline,
                            offers: (d.paymentMethods || []).map(pm => ({
                                name: pm.name,
                                valueType: "PERCENTAGE",
                                value: pm.discount || d.discount || "0",
                                coupon: pm.pgCode || "NONE"
                            }))
                        },
                        info: {
                            id: uniqueId,
                            name: d.giftCardName,
                            info: infoArray // Pre-formatted array for FAQ logic
                        }
                    };
                } catch (err) {
                    console.error(`Error fetching Maximize card ${card.giftCardName}:`, err);
                    return null;
                }
            })
        );

        const validResults = detailedResults.filter(r => r !== null);

        return {
            maximizeDetails: validResults.map(r => r.detail),
            maximizeInfo: validResults.map(r => r.info)
        };

    } catch (e) { 
        console.error("Maximize Money Main Error:", e);
        return { maximizeDetails: [], maximizeInfo: [] }; 
    }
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
        
        const activeVouchers = (json.data?.voucherChoices || []).filter(v => v.status === 'ACTIVE');
        const sku_id = `${pos}~${voucherType}`

        // Array 1: Main Voucher Details
        const vouchers = activeVouchers.map((v, index) => ({
            id: `buyhatke-${index}`,
            sku_id: sku_id, // Unique ID linking both arrays
            name: v.title,
            discount: v.brandDiscount,
            isOnline: v.availableOnline,
            coolDownPeriod: v.coolDownPeriod,
            isOneTimeUse: v.isOneTimeUse,
            maxVouchersPerUserTransaction: v.maxVouchersPerUserTransaction
        }));


        // Array 2: Terms and Conditions (Info)
        const voucherInfo = activeVouchers.map((v, index) => ({
            id: `buyhatke-${index}`, // Matching Unique ID
            name: v.title,
            info: v.termsAndConditions
        }));

        
        return { vouchers, voucherInfo };
    } catch (e) { 
        return { vouchers: [], voucherInfo: [] }; 
    }
}

async function startGlobalScrape(siteSop) {
    console.log("🚀 Starting Global Scrape in Background... : ", siteSop);
    try {
        const bhResponse = await fetch(`${BUYHATKE_PRODUCT_LIST}`);
        const bhJson = await bhResponse.json();
        const siteList = bhJson?.data?.siteList || [];

        let siteCnt = 0;
        for (const site of siteList) {
            siteCnt++;
            if (siteCnt == siteSop) break;
            if (siteCnt % 10 === 0) await new Promise(r => setTimeout(r, 5000));

            const { vouchers, voucherInfo } = await fetchBuyHatkeVouchers(site.pos, site.voucherType);

            // Append FAQs to BuyHatke Info
            for (let vInfo of voucherInfo) {
                let faqKey = `${site.pos}_${site.voucherType}`;
                const entry = FrequentlyAskedQuestions[faqKey];
                if (entry && entry.faqs) {
                    if (!Array.isArray(vInfo.info)) vInfo.info = vInfo.info ? [vInfo.info] : [];
                    entry.faqs.forEach(item => { if (item.answer) vInfo.info.push(item.answer); });
                }
            }

            for (let bhVoucher of vouchers) {

                // 1. Clean and Update the bhVoucher object properties
                bhVoucher.name = (bhVoucher.name || "").trim();
                
                let firstWord = bhVoucher.name.split(' ')[0] || "";

                // 2. Handle MMT / Brand Expansion
                if (firstWord.toUpperCase() === "MMT") {
                    bhVoucher.name = bhVoucher.name.replace(/MMT/i, "MakeMyTrip");
                    firstWord = "MakeMyTrip";
                }

                // 3. Set search params using the updated object
                console.log("Searching For:", bhVoucher.name);
                
                const params = { 
                    firstWord: firstWord.toLowerCase(), 
                    fullSearchText: bhVoucher.name 
                };

                // 1. Fetch Alternatives from APIs
                const { woohooDetails, woohooInfo } = await getWoohooDetails(params);
                const { gyftrDetails, gyftrInfo } = await getGyftrDetails(params);
                const { maximizeDetails, maximizeInfo } = await getMaximizeMoneyDetails(params);

                // 2. Prepare Enrichment List for LLM
                const currentBhInfo = voucherInfo.find(info => info.id === bhVoucher.id);
                const enrichmentList = [
                    ...(currentBhInfo ? [currentBhInfo] : []),
                    ...(woohooInfo || []),
                    ...(gyftrInfo || []),
                    ...(maximizeInfo || [])
                ];

                if (enrichmentList.length > 0) {
                    try {
                        // 3. LLM Step 1: Extract Improved Name & Validity
                        const enrichPrompt = `${PromptForDataExtraction} ${JSON.stringify(enrichmentList)}`;
                        const enrichRes = await callLLM(enrichPrompt);
                        const enrichedData = JSON.parse(enrichRes.replace(/```json|```/g, "").trim());

                        console.log("LLM Enrichment Result:", enrichedData);

                        // 4. Identify the Best Match Set
                        // Note: findBestMatchCompatible uses bhVoucher.title vs enrichedData.improved_name
                        const matchedSet = getFinalComparisonSet(enrichedData, bhVoucher);

                        // 5. MERGE RAW API DATA (Offers, SKU, etc.)

                        const finalComparisonResult = {
                            buyHatke: null, // Start with the anchor
                            woohoo: null,
                            gyftr: null,
                            maximize: null
                        };

                        const enrichedBh = enrichedData.find(e => e.id === bhVoucher.id);
                        finalComparisonResult.buyHatke = {
                            ...bhVoucher,      // Original discount, online status
                            ...enrichedBh      // LLM improved_name, validity, isOnline/isOffline
                        };

                         // This attaches the raw offers/skus back to the LLM-selected matches
                        const rawSources = {
                            woohoo: woohooDetails,
                            gyftr: gyftrDetails,
                            maximize: maximizeDetails
                        };


                        ['woohoo', 'gyftr', 'maximize'].forEach(platform => {
                            const match = matchedSet[platform];
                            if (!match) return;

                            const rawData = rawSources[platform].find(r => r.id === match.id);
                            if (rawData) {
                                // Prioritize rawData (API) for online/offline/offers
                                finalComparisonResult[platform] = { ...match, ...rawData };
                            } else {
                                finalComparisonResult[platform] = match;
                            }
                        });

                        console.log("✅ Final Processed Payload:", finalComparisonResult);
                        
                        // 6. Save result
                        const finalPayload = {
                            site: site.name,
                            brand: bhVoucher.title,
                            timestamp: new Date().toISOString(),
                            vouchers: finalComparisonResult
                        };
                        await saveToLocalFile(finalPayload);

                    } catch (err) {
                        console.error("Processing failed for", bhVoucher.name, err);
                    }
                }
                await new Promise(r => setTimeout(r, 1000));
            }
        }
    } catch (err) { console.error("Fatal Error:", err); }
}

// Trigger logic (can be a button or listener)
setTimeout(()=>{startGlobalScrape(400)}, 5000);