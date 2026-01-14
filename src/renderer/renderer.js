// Renderer Logic

// Renderer Logic

// Access API
let quotes;
let send;

async function init() {
    try {
        if (!window.api) {
            throw new Error("window.api is undefined");
        }
        send = window.api.send;

        console.log("Requesting quotes...");
        quotes = await window.api.getQuotes();
        console.log("Quotes loaded:", Object.keys(quotes));

    } catch (e) {
        console.error("Init Error: " + e.message);
        console.error(e);
    }
}

// State
let currentCategory = "growth"; // default
let nextUpdate = Date.now() + 1800000;

// Elements
const viewHome = document.getElementById('view-home');
const viewQuote = document.getElementById('view-quote');
const quoteText = document.getElementById('quote-text');
const backBtn = document.getElementById('back-btn');
const refreshBtn = document.getElementById('refresh-btn');
const closeBtn = document.getElementById('close-btn');
const pinBtn = document.getElementById('pin-btn');
const progressFill = document.getElementById('progress-fill');
const syncPercent = document.getElementById('sync-percent');
const catButtons = document.querySelectorAll('.cat-btn');

let isPinned = false;

// --- Navigation Logic ---

function showHome() {
    viewQuote.style.display = 'none';
    viewHome.style.display = 'flex';
    backBtn.style.display = 'none';
}

function showQuoteView(category) {
    try {
        currentCategory = category;
        viewHome.style.display = 'none';
        viewQuote.style.display = 'flex';
        backBtn.style.display = 'block';

        // Initial load for this category
        showRandomQuote();
    } catch (e) {
        console.error("Nav Error: " + e.message);
    }
}

// --- Quote Logic ---

function showRandomQuote() {
    if (!quotes) {
        quoteText.innerText = "Error: Quotes not loaded.";
        return;
    }
    const list = quotes[currentCategory] || quotes["growth"];
    if (!list) {
        quoteText.innerText = "Error: No quotes for category " + currentCategory;
        return;
    }
    const randomIndex = Math.floor(Math.random() * list.length);
    quoteText.innerText = list[randomIndex];

    // Reset timer
    nextUpdate = Date.now() + 1800000;
}

// --- Event Listeners ---

// Category Click
catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-category');
        showQuoteView(cat);
    });
});

// Back Button
backBtn.addEventListener('click', () => {
    showHome();
});

// Standard Buttons
refreshBtn.addEventListener('click', () => {
    if (viewQuote.style.display !== 'none') {
        showRandomQuote();
    }
});

closeBtn.addEventListener('click', () => {
    send('close-app');
});

pinBtn.addEventListener('click', () => {
    isPinned = !isPinned;
    send('toggle-always-on-top', isPinned);
    pinBtn.classList.toggle('active', isPinned);
});

// Timer Logic
setInterval(() => {
    const now = Date.now();
    const remaining = nextUpdate - now;
    const duration = 1800000;
    const elapsed = duration - remaining;
    let percent = Math.floor((elapsed / duration) * 100);

    if (percent > 100) {
        percent = 100;
        if (viewQuote.style.display !== 'none') {
            showRandomQuote();
        } else {
            nextUpdate = Date.now() + 1800000;
        }
    }

    progressFill.style.width = `${percent}%`;
    syncPercent.innerText = `${percent}%`;
}, 1000);

// Init
init().then(() => {
    showHome();
    // Clear any previous error logs if successful
    const errs = document.querySelectorAll('div[style*="color: red"]');
    if (quotes) { // Only clear if we actually got quotes
        errs.forEach(el => el.remove());
    }
});
