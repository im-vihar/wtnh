// wtnh: whens the next holiday?
// sections: elements, theme/settings, country picker, credits, holiday apis,
// provider order, search + calendar, ai features, encrypted key, startup

// ---- elements ----
const form = document.getElementById("holiday-form");
const input = document.getElementById("country");
const list = document.getElementById("country-list");
const flagBox = document.getElementById("selected-flag");
const button = document.getElementById("go");
const result = document.getElementById("result");
const source = document.getElementById("source");
const calendar = document.getElementById("calendar");
const themeSwitch = document.getElementById("theme-switch");
const settingsToggle = document.getElementById("settings-toggle");
const settingsModal = document.getElementById("settings-modal");
const providerList = document.getElementById("provider-order");
const sources = {
    nager: { label: "nager.date", url: "https://date.nager.at/" },
    calendarglobe: { label: "calendarglobe", url: "https://www.calendarglobe.com/" },
    openworkdays: { label: "openworkdays", url: "https://openworkdays.com/" },
    toolboxday: { label: "toolboxday", url: "https://toolboxday.com/en/" },
    glassyear: { label: "glassyear", url: "https://glassyear.com/" },
    worldholidays: { label: "world holidays", url: "https://holiday.omikuji.dev/en/" },
    tallyfy: { label: "tallyfy", url: "https://tallyfy.com/national-holidays/" }
};
const COUNTRIES = [["Afghanistan","AF"],["Åland Islands","AX"],["Albania","AL"],["Algeria","DZ"],["American Samoa","AS"],["Andorra","AD"],["Angola","AO"],["Anguilla","AI"],["Antarctica","AQ"],["Antigua and Barbuda","AG"],["Argentina","AR"],["Armenia","AM"],["Aruba","AW"],["Australia","AU"],["Austria","AT"],["Azerbaijan","AZ"],["Bahamas","BS"],["Bahrain","BH"],["Bangladesh","BD"],["Barbados","BB"],["Belarus","BY"],["Belgium","BE"],["Belize","BZ"],["Benin","BJ"],["Bermuda","BM"],["Bhutan","BT"],["Bolivia","BO"],["Bosnia and Herzegovina","BA"],["Botswana","BW"],["Bouvet Island","BV"],["Brazil","BR"],["British Indian Ocean Territory","IO"],["British Virgin Islands","VG"],["Brunei","BN"],["Bulgaria","BG"],["Burkina Faso","BF"],["Burundi","BI"],["Cambodia","KH"],["Cameroon","CM"],["Canada","CA"],["Cape Verde","CV"],["Caribbean Netherlands","BQ"],["Cayman Islands","KY"],["Central African Republic","CF"],["Chad","TD"],["Chile","CL"],["China","CN"],["Christmas Island","CX"],["Cocos (Keeling) Islands","CC"],["Colombia","CO"],["Comoros","KM"],["Congo","CG"],["Cook Islands","CK"],["Costa Rica","CR"],["Croatia","HR"],["Cuba","CU"],["Curaçao","CW"],["Cyprus","CY"],["Czechia","CZ"],["Denmark","DK"],["Djibouti","DJ"],["Dominica","DM"],["Dominican Republic","DO"],["DR Congo","CD"],["Ecuador","EC"],["Egypt","EG"],["El Salvador","SV"],["Equatorial Guinea","GQ"],["Eritrea","ER"],["Estonia","EE"],["Eswatini","SZ"],["Ethiopia","ET"],["Falkland Islands","FK"],["Faroe Islands","FO"],["Fiji","FJ"],["Finland","FI"],["France","FR"],["French Guiana","GF"],["French Polynesia","PF"],["French Southern and Antarctic Lands","TF"],["Gabon","GA"],["Gambia","GM"],["Georgia","GE"],["Germany","DE"],["Ghana","GH"],["Gibraltar","GI"],["Greece","GR"],["Greenland","GL"],["Grenada","GD"],["Guadeloupe","GP"],["Guam","GU"],["Guatemala","GT"],["Guernsey","GG"],["Guinea","GN"],["Guinea-Bissau","GW"],["Guyana","GY"],["Haiti","HT"],["Heard Island and McDonald Islands","HM"],["Honduras","HN"],["Hong Kong","HK"],["Hungary","HU"],["Iceland","IS"],["India","IN"],["Indonesia","ID"],["Iran","IR"],["Iraq","IQ"],["Ireland","IE"],["Isle of Man","IM"],["Israel","IL"],["Italy","IT"],["Ivory Coast","CI"],["Jamaica","JM"],["Japan","JP"],["Jersey","JE"],["Jordan","JO"],["Kazakhstan","KZ"],["Kenya","KE"],["Kiribati","KI"],["Kosovo","XK"],["Kuwait","KW"],["Kyrgyzstan","KG"],["Laos","LA"],["Latvia","LV"],["Lebanon","LB"],["Lesotho","LS"],["Liberia","LR"],["Libya","LY"],["Liechtenstein","LI"],["Lithuania","LT"],["Luxembourg","LU"],["Macau","MO"],["Madagascar","MG"],["Malawi","MW"],["Malaysia","MY"],["Maldives","MV"],["Mali","ML"],["Malta","MT"],["Marshall Islands","MH"],["Martinique","MQ"],["Mauritania","MR"],["Mauritius","MU"],["Mayotte","YT"],["Mexico","MX"],["Micronesia","FM"],["Moldova","MD"],["Monaco","MC"],["Mongolia","MN"],["Montenegro","ME"],["Montserrat","MS"],["Morocco","MA"],["Mozambique","MZ"],["Myanmar","MM"],["Namibia","NA"],["Nauru","NR"],["Nepal","NP"],["Netherlands","NL"],["New Caledonia","NC"],["New Zealand","NZ"],["Nicaragua","NI"],["Niger","NE"],["Nigeria","NG"],["Niue","NU"],["Norfolk Island","NF"],["North Korea","KP"],["North Macedonia","MK"],["Northern Mariana Islands","MP"],["Norway","NO"],["Oman","OM"],["Pakistan","PK"],["Palau","PW"],["Palestine","PS"],["Panama","PA"],["Papua New Guinea","PG"],["Paraguay","PY"],["Peru","PE"],["Philippines","PH"],["Pitcairn Islands","PN"],["Poland","PL"],["Portugal","PT"],["Puerto Rico","PR"],["Qatar","QA"],["Réunion","RE"],["Romania","RO"],["Russia","RU"],["Rwanda","RW"],["Saint Barthélemy","BL"],["Saint Helena, Ascension and Tristan da Cunha","SH"],["Saint Kitts and Nevis","KN"],["Saint Lucia","LC"],["Saint Martin","MF"],["Saint Pierre and Miquelon","PM"],["Saint Vincent and the Grenadines","VC"],["Samoa","WS"],["San Marino","SM"],["São Tomé and Príncipe","ST"],["Saudi Arabia","SA"],["Senegal","SN"],["Serbia","RS"],["Seychelles","SC"],["Sierra Leone","SL"],["Singapore","SG"],["Sint Maarten","SX"],["Slovakia","SK"],["Slovenia","SI"],["Solomon Islands","SB"],["Somalia","SO"],["South Africa","ZA"],["South Georgia","GS"],["South Korea","KR"],["South Sudan","SS"],["Spain","ES"],["Sri Lanka","LK"],["Sudan","SD"],["Suriname","SR"],["Svalbard and Jan Mayen","SJ"],["Sweden","SE"],["Switzerland","CH"],["Syria","SY"],["Taiwan","TW"],["Tajikistan","TJ"],["Tanzania","TZ"],["Thailand","TH"],["Timor-Leste","TL"],["Togo","TG"],["Tokelau","TK"],["Tonga","TO"],["Trinidad and Tobago","TT"],["Tunisia","TN"],["Türkiye","TR"],["Turkmenistan","TM"],["Turks and Caicos Islands","TC"],["Tuvalu","TV"],["Uganda","UG"],["Ukraine","UA"],["United Arab Emirates","AE"],["United Kingdom","GB"],["United States","US"],["United States Minor Outlying Islands","UM"],["United States Virgin Islands","VI"],["Uruguay","UY"],["Uzbekistan","UZ"],["Vanuatu","VU"],["Vatican City","VA"],["Venezuela","VE"],["Vietnam","VN"],["Wallis and Futuna","WF"],["Western Sahara","EH"],["Yemen","YE"],["Zambia","ZM"],["Zimbabwe","ZW"]];
let selectedCode = null;
let activeIndex = -1;
let visible = [];
let inputWasFocused = false;
let closeTimer = null;

// ---- theme + settings modal ----
function syncThemeSwitch() {
    themeSwitch.checked = document.documentElement.dataset.theme === "dark";
}

syncThemeSwitch();

// follow system preference until manually changed
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch {}
    if (saved) return;
    document.documentElement.dataset.theme = e.matches ? "dark" : "light";
    syncThemeSwitch();
});

themeSwitch.addEventListener("change", () => {
    const next = themeSwitch.checked ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
        localStorage.setItem("theme", next);
        const all = JSON.parse(localStorage.getItem("wtnh-settings") || "{}");
        all.theme = next;
        localStorage.setItem("wtnh-settings", JSON.stringify(all));
    } catch {}
});

function closeSettings() {
    if (settingsModal.hidden || settingsModal.classList.contains("closing")) return;
    settingsModal.classList.add("closing");
    settingsToggle.setAttribute("aria-expanded", "false");
    setTimeout(() => {
        settingsModal.hidden = true;
        settingsModal.classList.remove("closing");
    }, 180);
}

settingsToggle.addEventListener("click", () => {
    settingsModal.classList.remove("closing");
    settingsModal.hidden = false;
    settingsToggle.setAttribute("aria-expanded", "true");
    document.getElementById("theme-switch").focus();
});

document.getElementById("settings-close").addEventListener("click", closeSettings);
document.getElementById("settings-backdrop").addEventListener("click", closeSettings);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !settingsModal.hidden) closeSettings();
});

// ---- country picker ----
function flagImg(code) {
    const img = document.createElement("img");
    img.className = "flag";
    img.src = `https://flagcdn.com/w40/${code.toLowerCase()}.png`;
    img.alt = "";
    img.loading = "lazy";
    img.width = 24;
    img.height = 18;
    return img;
}

function normalize(text) {
    return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function fuzzyScore(query, text) {
    if (!query) return 0;
    const t = normalize(text);
    if (t.startsWith(query)) return 1000 - t.length;
    const pos = t.indexOf(query);
    if (pos !== -1) return 500 - pos;
    let qi = 0;
    let streak = 0;
    let score = 0;
    for (let i = 0; i < t.length && qi < query.length; i++) {
        if (t[i] === query[qi]) {
            qi++;
            streak++;
            score += streak * 2;
        } else {
            streak = 0;
        }
    }
    return qi === query.length ? score : -1;
}

function editDistance(a, b) {
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            dp[i][j] = Math.min(
                dp[i - 1][j] + 1,
                dp[i][j - 1] + 1,
                dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
            );
        }
    }
    return dp[a.length][b.length];
}

function typoScore(query, name) {
    if (query.length < 3) return -1;
    const t = normalize(name);
    const candidates = new Set();
    for (const part of [t, ...t.split(/[^a-z0-9]+/)]) {
        for (const len of [query.length - 1, query.length, query.length + 1]) {
            if (len > 0 && len <= part.length) candidates.add(part.slice(0, len));
        }
    }
    let best = Infinity;
    for (const c of candidates) {
        const d = editDistance(query, c);
        if (d < best) best = d;
        if (best === 0) break;
    }
    if (best <= 1) return 300 - best * 80;
    if (query.length >= 6 && best <= 2) return 150;
    return -1;
}

function renderOptions(query) {
    const q = normalize(query.trim());
    const scored = [];
    for (const [name, code] of COUNTRIES) {
        const nameScore = fuzzyScore(q, name);
        const codeScore = q && normalize(code).startsWith(q) ? 1000 : -1;
        const typo = typoScore(q, name);
        const score = Math.max(nameScore, codeScore, typo);
        if (score >= 0) scored.push({ name, code, score });
    }
    scored.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
    visible = scored.slice(0, 80);
    activeIndex = -1;
    list.innerHTML = "";
    if (visible.length === 0) {
        const li = document.createElement("li");
        li.className = "empty";
        li.textContent = "no countries found";
        list.appendChild(li);
    } else {
        visible.forEach((c, i) => {
            const li = document.createElement("li");
            li.setAttribute("role", "option");
            li.dataset.code = c.code;
            li.appendChild(flagImg(c.code));
            const name = document.createElement("span");
            name.className = "name";
            name.textContent = c.name;
            li.appendChild(name);
            const code = document.createElement("span");
            code.className = "code";
            code.textContent = c.code;
            li.appendChild(code);
            if (c.code === selectedCode) {
                li.classList.add("active");
                activeIndex = i;
            }
            list.appendChild(li);
        });
    }
    clearTimeout(closeTimer);
    list.classList.remove("closing");
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
}

function closeList() {
    if (list.hidden || list.classList.contains("closing")) return;
    list.classList.add("closing");
    input.setAttribute("aria-expanded", "false");
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
        list.hidden = true;
        list.classList.remove("closing");
        activeIndex = -1;
    }, 140);
}

function choose(country) {
    selectedCode = country.code;
    input.value = `${country.name} (${country.code})`;
    flagBox.innerHTML = "";
    flagBox.appendChild(flagImg(country.code));
    flagBox.hidden = false;
    closeList();
}

function setActive(index) {
    const items = [...list.querySelectorAll('li:not(.empty)')];
    if (!items.length) return;
    activeIndex = (index + items.length) % items.length;
    items.forEach((li, i) => li.classList.toggle("active", i === activeIndex));
    items[activeIndex].scrollIntoView({ block: "nearest" });
}

function clearSelected() {
    selectedCode = null;
    input.value = "";
    flagBox.hidden = true;
    flagBox.innerHTML = "";
}

input.addEventListener("focus", () => {
    if (selectedCode) clearSelected();
    renderOptions(input.value);
});

input.addEventListener("mousedown", () => {
    inputWasFocused = document.activeElement === input;
});

input.addEventListener("click", () => {
    if (inputWasFocused) {
        if (!list.hidden && !list.classList.contains("closing")) {
            closeList();
        } else if (selectedCode) {
            clearSelected();
            renderOptions("");
        } else {
            renderOptions(input.value);
        }
    }
});

input.addEventListener("input", () => {
    selectedCode = null;
    flagBox.hidden = true;
    flagBox.innerHTML = "";
    renderOptions(input.value);
});

input.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && selectedCode) {
        e.preventDefault();
        clearSelected();
        renderOptions("");
    } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (list.hidden || list.classList.contains("closing")) renderOptions(selectedCode ? "" : input.value);
        setActive(activeIndex + 1);
    } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive(activeIndex - 1);
    } else if (e.key === "Enter" && !list.hidden && !list.classList.contains("closing") && visible.length > 0) {
        e.preventDefault();
        const country = activeIndex >= 0 ? visible[activeIndex] : visible[0];
        choose({ name: country.name, code: country.code });
    } else if (e.key === "Escape") {
        closeList();
    }
});

list.addEventListener("mousedown", (e) => {
    const li = e.target.closest("li[data-code]");
    if (!li) return;
    e.preventDefault();
    const code = li.dataset.code;
    const country = COUNTRIES.find(c => c[1] === code);
    choose({ name: country[0], code });
});

list.addEventListener("mousemove", (e) => {
    const li = e.target.closest("li[data-code]");
    if (!li) return;
    const items = [...list.querySelectorAll('li:not(.empty)')];
    const index = items.indexOf(li);
    if (index !== activeIndex) setActive(index);
});

document.addEventListener("click", (e) => {
    if (!e.target.closest(".combo")) closeList();
});

// ---- credits modal ----
const apisButton = document.getElementById("apis");
const apisModal = document.getElementById("apis-modal");
const apisClose = document.getElementById("apis-close");

let modalCloseTimer = null;

function closeModal() {
    if (apisModal.hidden || apisModal.classList.contains("closing")) return;
    apisModal.classList.add("closing");
    clearTimeout(modalCloseTimer);
    modalCloseTimer = setTimeout(() => {
        apisModal.hidden = true;
        apisModal.classList.remove("closing");
    }, 160);
}

apisButton.addEventListener("click", () => {
    clearTimeout(modalCloseTimer);
    apisModal.classList.remove("closing");
    apisModal.hidden = false;
    apisClose.focus();
});

apisClose.addEventListener("click", closeModal);

apisModal.querySelector(".modal-backdrop").addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !apisModal.hidden) closeModal();
});

// ---- holiday apis (one fetcher per provider) ----
async function fromNager(country, year) {
    const res = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/${country}`);
    if (res.status === 204 || !res.ok) return null;
    const holidays = await res.json();
    return holidays.map(h => ({ date: h.date, name: h.name }));
}

async function fromCalendarGlobe(country, year) {
    const res = await fetch("https://www.calendarglobe.com/api/v1/countries.json");
    if (!res.ok) return null;
    const { countries } = await res.json();
    const match = countries.find(c => c.code === country);
    const url = match && match.years[String(year)];
    if (!url) return null;
    const data = await fetch(url);
    if (!data.ok) return null;
    const json = await data.json();
    return json.holidays
        .filter(h => h.type === "public")
        .map(h => ({ date: h.date, name: h.name }));
}

function localDateString(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

async function fromOpenWorkdays(country, year) {
    const res = await fetch(`https://openworkdays.com/api/v1/${country.toLowerCase()}/${year}.json`);
    if (!res.ok) return null;
    const json = await res.json();
    if (!Array.isArray(json.holidays)) return null;
    return json.holidays.map(h => ({ date: h.date, name: h.name }));
}

async function fromToolboxDay(country, year) {
    const res = await fetch(`https://toolboxday.com/data/v1/holidays/${country.toLowerCase()}/${year}.json`);
    if (!res.ok) return null;
    const json = await res.json();
    if (!Array.isArray(json.holidays)) return null;
    return json.holidays.filter(h => h.nationwide !== false).map(h => ({ date: h.date, name: h.name }));
}

async function fromGlassyear(country, year) {
    const res = await fetch(`https://glassyear.com/api/v1/${country.toLowerCase()}/${year}.json?lang=en`);
    if (!res.ok) return null;
    const json = await res.json();
    if (!Array.isArray(json.holidays)) return null;
    return json.holidays.map(h => ({ date: h.date, name: h.name_en || h.name }));
}

async function fromWorldHolidays(country, year) {
    const res = await fetch(`https://holiday.omikuji.dev/api/v1/country/${country.toLowerCase()}.json`);
    if (!res.ok) return null;
    const json = await res.json();
    if (!Array.isArray(json.holidays)) return null;
    return json.holidays
        .filter(h => h.date.startsWith(`${year}-`) && (!h.regions || h.regions.length === 0) && !h.scope)
        .map(h => ({
            date: h.date,
            name: typeof h.name === "string" ? h.name : (h.name && h.name.en) || h.local || "holiday"
        }));
}

async function fromTallyfy(country, year) {
    const res = await fetch(`https://tallyfy.com/national-holidays/api/${country.toUpperCase()}/${year}.json`);
    if (!res.ok) return null;
    const json = await res.json();
    if (!Array.isArray(json.holidays)) return null;
    return json.holidays
        .filter(h => !h.type || h.type === "national")
        .map(h => ({ date: h.date, name: h.name }));
}

const providers = {
    nager: fromNager,
    calendarglobe: fromCalendarGlobe,
    openworkdays: fromOpenWorkdays,
    toolboxday: fromToolboxDay,
    glassyear: fromGlassyear,
    worldholidays: fromWorldHolidays,
    tallyfy: fromTallyfy
};
const defaultProviderOrder = Object.keys(providers);

// ---- preferred api order ----
function loadProviderOrder() {
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem("providerOrder")) || []; } catch {}
    if (!Array.isArray(saved)) saved = [];
    const order = saved.filter(key => providers[key]);
    for (const key of defaultProviderOrder) {
        if (!order.includes(key)) order.push(key);
    }
    return order;
}

let providerOrder = loadProviderOrder();

function saveProviderOrder() {
    try { localStorage.setItem("providerOrder", JSON.stringify(providerOrder)); } catch {}
}

function renderProviderOrder() {
    providerList.innerHTML = "";
    providerOrder.forEach((key, index) => {
        const item = document.createElement("li");
        item.className = "provider-item";
        item.dataset.key = key;
        item.tabIndex = 0;
        item.setAttribute("aria-label", `${sources[key].label}, position ${index + 1} of ${providerOrder.length}. use arrow keys to reorder.`);

        const handle = document.createElement("span");
        handle.className = "drag-handle";
        handle.setAttribute("aria-hidden", "true");
        for (let i = 0; i < 3; i++) handle.appendChild(document.createElement("span"));

        const name = document.createElement("span");
        name.className = "provider-name";
        name.textContent = sources[key].label;

        item.appendChild(handle);
        item.appendChild(name);
        providerList.appendChild(item);
    });
}

renderProviderOrder();

function updateProviderLabels() {
    [...providerList.children].forEach((item, index) => {
        item.setAttribute("aria-label", `${sources[item.dataset.key].label}, position ${index + 1} of ${providerOrder.length}. use arrow keys to reorder.`);
    });
}

function cancelSettleAnimations() {
    for (const item of providerList.children) {
        item.getAnimations().forEach(animation => {
            if (!animation.transitionProperty) animation.cancel();
        });
    }
}

function animateProviderItems(previous) {
    for (const item of providerList.children) {
        const before = previous.get(item);
        if (!before) continue;
        const after = item.getBoundingClientRect();
        const delta = before.top - after.top;
        if (!delta) continue;
        item.animate(
            [{ transform: `translateY(${delta}px)` }, { transform: "translateY(0)" }],
            { duration: 260, easing: "cubic-bezier(0.22, 0.8, 0.2, 1)" }
        );
    }
}

let dragState = null;

providerList.addEventListener("pointerdown", (e) => {
    if (dragState || (e.pointerType === "mouse" && e.button !== 0)) return;
    const item = e.target.closest(".provider-item");
    if (!item) return;
    e.preventDefault();
    cancelSettleAnimations();
    const items = [...providerList.children];
    const rects = items.map(row => row.getBoundingClientRect());
    const gap = parseFloat(getComputedStyle(providerList).rowGap) || 0;
    const step = rects[1] ? rects[1].top - rects[0].top : rects[0].height + gap;
    const index = items.indexOf(item);
    dragState = {
        item,
        items,
        pointerId: e.pointerId,
        startY: e.clientY,
        index,
        targetIndex: index,
        step
    };
    item.classList.add("dragging");
    providerList.classList.add("reordering");
    item.setPointerCapture(e.pointerId);
});

providerList.addEventListener("pointermove", (e) => {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    e.preventDefault();
    const { item, items, index, step } = dragState;
    const count = items.length;
    const rawDelta = e.clientY - dragState.startY;
    const delta = Math.max(-index * step, Math.min((count - 1 - index) * step, rawDelta));
    const targetIndex = Math.max(0, Math.min(count - 1, index + Math.round(delta / step)));
    dragState.targetIndex = targetIndex;

    item.style.transform = `translateY(${delta}px) scale(1.02)`;
    items.forEach((row, i) => {
        if (row === item) return;
        let shift = 0;
        if (targetIndex > index && i > index && i <= targetIndex) shift = -step;
        else if (targetIndex < index && i >= targetIndex && i < index) shift = step;
        row.style.transform = shift ? `translateY(${shift}px)` : "";
    });
});

function finishProviderDrag(e) {
    if (!dragState || (e && e.pointerId !== dragState.pointerId)) return;
    const state = dragState;
    dragState = null;
    const previous = new Map(state.items.map(item => [item, item.getBoundingClientRect()]));

    providerList.classList.remove("reordering");
    state.items.forEach(item => {
        item.style.transform = "";
        item.classList.remove("dragging");
    });

    if (state.targetIndex !== state.index) {
        const reference = state.items[state.targetIndex];
        providerList.insertBefore(state.item, state.targetIndex > state.index ? reference.nextSibling : reference);
    }

    providerOrder = [...providerList.children].map(item => item.dataset.key);
    saveProviderOrder();
    updateProviderLabels();
    animateProviderItems(previous);
}

providerList.addEventListener("pointerup", finishProviderDrag);
providerList.addEventListener("pointercancel", finishProviderDrag);

providerList.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    const item = e.target.closest(".provider-item");
    if (!item) return;
    const index = providerOrder.indexOf(item.dataset.key);
    const target = index + (e.key === "ArrowUp" ? -1 : 1);
    if (target < 0 || target >= providerOrder.length) return;
    e.preventDefault();
    cancelSettleAnimations();
    const items = [...providerList.children];
    const previous = new Map(items.map(row => [row, row.getBoundingClientRect()]));
    const reference = items[target];
    providerList.insertBefore(item, target < index ? reference : reference.nextSibling);
    providerOrder = [...providerList.children].map(row => row.dataset.key);
    saveProviderOrder();
    updateProviderLabels();
    animateProviderItems(previous);
    item.focus();
});

// ---- search + calendar ----
async function findNext(country, startYear) {
    const today = localDateString(new Date());
    for (const year of [startYear, startYear + 1]) {
        for (const key of providerOrder) {
            let holidays = null;
            try { holidays = await providers[key](country, year); } catch {}
            if (!holidays || holidays.length === 0) continue;
            const sorted = [...holidays].sort((a, b) => a.date.localeCompare(b.date));
            const next = sorted.find(h => h.date >= today);
            if (next) return { ...next, source: key, holidays: sorted };
            break;
        }
    }
    return null;
}

function renderCalendar(year, monthIndex, holidays, selectedKey) {
    calendar.innerHTML = "";

    const title = document.createElement("p");
    title.className = "calendar-title";
    title.textContent = new Date(year, monthIndex, 1).toLocaleDateString(undefined, {
        month: "long",
        year: "numeric"
    });
    calendar.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "calendar-grid";

    for (const dayName of ["sun", "mon", "tue", "wed", "thu", "fri", "sat"]) {
        const label = document.createElement("span");
        label.className = "calendar-weekday";
        label.textContent = dayName;
        grid.appendChild(label);
    }

    const totalDays = new Date(year, monthIndex + 1, 0).getDate();
    const now = new Date();
    const isCurrentMonth = now.getFullYear() === year && now.getMonth() === monthIndex;
    const holidayDays = [...holidays.keys()].map(k => Number(k.split("-")[2])).sort((a, b) => a - b);
    const firstHoliday = holidayDays[0];
    const lastHoliday = holidayDays[holidayDays.length - 1];
    let rangeStart = 1, rangeEnd = totalDays;
    if (holidayDays.length) {
        let lo = firstHoliday, hi = lastHoliday;
        if (isCurrentMonth) { lo = Math.min(lo, now.getDate()); hi = Math.max(hi, now.getDate()); }
        rangeStart = Math.max(1, lo - new Date(year, monthIndex, lo).getDay());
        rangeEnd = Math.min(totalDays, hi + (6 - new Date(year, monthIndex, hi).getDay()));
    }
    const leadingBlanks = new Date(year, monthIndex, rangeStart).getDay();
    for (let i = 0; i < leadingBlanks; i++) {
        const blank = document.createElement("span");
        blank.className = "calendar-day blank";
        grid.appendChild(blank);
    }

    for (let day = rangeStart; day <= rangeEnd; day++) {
        const cell = document.createElement("span");
        cell.className = "calendar-day";
        if (holidayDays.length && (day < firstHoliday || day > lastHoliday)) cell.classList.add("out-of-range");
        cell.textContent = day;
        const key = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        const names = holidays.get(key);
        const isToday = isCurrentMonth && day === now.getDate();
        if (names) {
            cell.classList.add("holiday");
            cell.classList.add("selectable");
            if (key === selectedKey) cell.classList.add("selected");
            cell.addEventListener("click", () => {
                calendar.querySelectorAll(".calendar-day.selected").forEach(c => c.classList.remove("selected"));
                cell.classList.add("selected");
                const d = new Date(year, monthIndex, day);
                const nice = d.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
                if (window.selectHoliday) window.selectHoliday(names[0], nice);
            });
        }
        if (isToday) cell.classList.add("today");
        const tooltip = [isToday ? "Today" : null, names ? names.join(", ") : null].filter(Boolean).join(": ");
        if (tooltip) {
            const column = new Date(year, monthIndex, day).getDay();
            if (column <= 1) cell.classList.add("tooltip-left");
            else if (column >= 5) cell.classList.add("tooltip-right");
            cell.dataset.tooltip = tooltip;
            cell.tabIndex = 0;
            cell.setAttribute("aria-label", isToday && names ? `Today: ${names.join(", ")}` : isToday ? "Today" : `${day}: ${names.join(", ")}`);
        }
        grid.appendChild(cell);
    }

    calendar.appendChild(grid);
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    let country = selectedCode;
    if (!country) {
        const typed = input.value.trim();
        const byName = COUNTRIES.find(c => normalize(c[0]) === normalize(typed) || normalize(`${c[0]} (${c[1]})`) === normalize(typed));
        if (byName) country = byName[1];
        else if (/^[a-z]{2}$/i.test(typed)) country = typed.toUpperCase();
    }
    if (!country) { result.textContent = "pick a country from the list."; return; }
    const countryEntry = COUNTRIES.find(c => c[1] === country);
    if (countryEntry) choose({ name: countryEntry[0], code: countryEntry[1] });
    selectedCode = country;
    closeList();
    document.body.classList.add("compact");
    result.innerHTML = '<span class="spinner" aria-hidden="true"></span><span>loading holidays...</span>';
    result.className = "loading";
    source.hidden = true;
    calendar.hidden = true;
    document.getElementById("ai").hidden = true;
    document.getElementById("selected-holiday").hidden = true;
    button.disabled = true;
    try {
        const next = await findNext(country, new Date().getFullYear());
        if (!next) throw new Error();
        const [y, m, d] = next.date.split("-").map(Number);
        const holidayDate = new Date(y, m - 1, d);
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const days = Math.round((holidayDate - today) / 86400000);
        const niceDate = holidayDate.toLocaleDateString(undefined, {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
        const countdown = days === 0 ? "today" : days === 1 ? "tomorrow" : `in ${days} days`;
        result.innerHTML = `<span class="result-name"></span><span class="result-meta"><span class="result-date"></span><span class="result-countdown"></span></span>`;
        result.querySelector(".result-name").textContent = next.name;
        result.querySelector(".result-date").textContent = niceDate;
        result.querySelector(".result-countdown").textContent = countdown;
        result.className = "success";
            document.body.classList.add("compact");
            document.getElementById("share").hidden = false;
            try {
                const url = new URL(location.href);
                url.searchParams.set("country", country);
                history.replaceState(null, "", url);
            } catch {}
            document.getElementById("ai-input").focus({ preventScroll: true });
        const s = sources[next.source];
        source.innerHTML = `source: <a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`;
        source.hidden = false;
        const monthHolidays = new Map();
        for (const h of next.holidays) {
            const [hy, hm] = h.date.split("-").map(Number);
            if (hy === y && hm === m) {
                if (!monthHolidays.has(h.date)) monthHolidays.set(h.date, []);
                monthHolidays.get(h.date).push(h.name);
            }
        }
        renderCalendar(y, m - 1, monthHolidays, next.date);
        calendar.hidden = false;
        if (window.selectHoliday) window.selectHoliday(next.name, niceDate);
        document.getElementById("ai").hidden = false;
    } catch {
        result.textContent = "could not fetch holidays for that country.";
        result.className = "error";
    } finally {
        button.disabled = false;
    }
});

// ---- ai features (bring your own key) ----
let currentHoliday = null;
window.selectHoliday = (name, date) => {
    currentHoliday = { name, date, country: input.value.trim() };
    document.getElementById("selected-name").textContent = name;
    document.getElementById("selected-date").textContent = date;
    document.getElementById("selected-holiday").hidden = false;
    aiChat.innerHTML = "";
    aiHistory = [];
    aiStatus.textContent = "";
    const inp = document.getElementById("ai-input");
    if (inp) inp.placeholder = `ask ai about ${name}... (empty = summary)`;
};
let aiKey = ""; // memory only, never stored
let aiHistory = [];
const AI_PROVIDERS = {
    gemini: { models: ["gemini-3.5-flash-lite", "gemini-3.5-flash", "gemini-3-pro", "gemini-2.5-flash-lite"], hint: "free key from aistudio.google.com, best free option." },
    groq: { models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "openai/gpt-oss-120b", "openai/gpt-oss-20b"], hint: "free key from console.groq.com, very fast, slightly dumber." },
    openai: { models: ["gpt-4o-mini", "gpt-4o", "gpt-5-mini", "gpt-5"], hint: "key from platform.openai.com, paid but cheap." },
    claude: { models: ["claude-haiku-4-5", "claude-sonnet-4-5", "claude-opus-4-5"], hint: "key from console.anthropic.com, paid." }
};
const aiProvider = document.getElementById("ai-provider");
const aiModel = document.getElementById("ai-model");
const aiKeyInput = document.getElementById("ai-key");
const aiHint = document.getElementById("ai-key-hint");
const aiStatus = document.getElementById("ai-status");
const aiChat = document.getElementById("ai-chat");

function setModelOptions(models, selected) {
    aiModel.innerHTML = "";
    for (const m of models) {
        const opt = document.createElement("option");
        opt.value = m;
        const prefix = aiProvider.value + "-";
        opt.textContent = m.startsWith(prefix) ? m.slice(prefix.length) : m;
        aiModel.appendChild(opt);
    }
    if (selected && models.includes(selected)) aiModel.value = selected;
}
function syncAiProvider() {
    setModelOptions(AI_PROVIDERS[aiProvider.value].models);
    aiHint.textContent = AI_PROVIDERS[aiProvider.value].hint;
    loadProviderModels();
}
async function loadProviderModels() {
    const key = aiKeyInput.value.trim();
    if (!key) return;
    const provider = aiProvider.value;
    const current = aiModel.value;
    try {
        let models = [];
        if (provider === "gemini") {
            const data = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=100", { headers: { "x-goog-api-key": key } }).then(r => r.json());
            models = (data.models || []).filter(m => (m.supportedGenerationMethods || []).includes("generateContent")).map(m => m.name.replace("models/", ""));
        } else if (provider === "claude") {
            const data = await fetch("https://api.anthropic.com/v1/models?limit=100", { headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" } }).then(r => r.json());
            models = (data.data || []).map(m => m.id);
        } else {
            const base = provider === "groq" ? "https://api.groq.com/openai/v1" : "https://api.openai.com/v1";
            const data = await fetch(`${base}/models`, { headers: { "Authorization": `Bearer ${key}` } }).then(r => r.json());
            models = (data.data || []).map(m => m.id).filter(id => !/embed|whisper|tts|dall|image|audio|moderation|realtime|transcribe/i.test(id)).sort();
        }
        if (models.length) setModelOptions(models, current);
    } catch { /* keep defaults */ }
}
aiKeyInput.addEventListener("change", loadProviderModels);
syncAiProvider();
aiProvider.addEventListener("change", syncAiProvider);
// custom provider dropdown: description in menu, name only when selected
const providerBtn = document.getElementById("ai-provider-btn");
const providerListEl = document.getElementById("ai-provider-list");
const PROVIDER_INFO = {
    gemini: ["gemini", "best free tier"],
    groq: ["groq", "free, very fast"],
    openai: ["openai", "paid, cheap models"],
    claude: ["claude", "paid, good writing"]
};
function renderProviderDropdown() {
    providerBtn.textContent = PROVIDER_INFO[aiProvider.value][0];
    providerListEl.innerHTML = "";
    for (const [value, [name, desc]] of Object.entries(PROVIDER_INFO)) {
        const li = document.createElement("li");
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", String(value === aiProvider.value));
        if (value === aiProvider.value) li.className = "active";
        const n = document.createElement("span"); n.className = "cs-name"; n.textContent = name;
        const d = document.createElement("span"); d.className = "cs-desc"; d.textContent = desc;
        li.append(n, d);
        li.addEventListener("click", () => {
            aiProvider.value = value;
            providerListEl.hidden = true;
            providerBtn.setAttribute("aria-expanded", "false");
            renderProviderDropdown();
            syncAiProvider();
        });
        providerListEl.appendChild(li);
    }
}
providerBtn.addEventListener("click", () => {
    providerListEl.hidden = !providerListEl.hidden;
    providerBtn.setAttribute("aria-expanded", String(!providerListEl.hidden));
});
document.addEventListener("click", (e) => {
    if (!e.target.closest("#ai-provider-custom")) {
        providerListEl.hidden = true;
        providerBtn.setAttribute("aria-expanded", "false");
    }
});
renderProviderDropdown();

function aiSystemPrompt() {
    const now = new Date();
    const today = now.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const holiday = currentHoliday ? ` The user is looking at the holiday "${currentHoliday.name}" on ${currentHoliday.date} in ${currentHoliday.country}.` : "";
    return `You are the AI assistant inside wtnh (whens the next holiday?), a webapp that shows upcoming holidays. Today's date is ${today} (year ${now.getFullYear()}).${holiday} Act like a human: a friendly, informative assistant. Talk naturally, contractions and all, not like a corporate FAQ. Be genuinely informative though, real facts, interesting detail, no filler or hype. Keep replies short: 2-4 sentences, about 80 words max, unless the user explicitly asks for more detail. No bullet lists unless they genuinely help. Light markdown is fine, it gets rendered.`;
}

async function callAi(messages) {
    const system = aiSystemPrompt();
    const provider = aiProvider.value;
    const model = aiModel.value || AI_PROVIDERS[provider].models[0];
    if (provider === "gemini") {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-goog-api-key": aiKey },
            body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: messages.map(m => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })) })
        });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error?.message || "gemini request failed");
        return data.candidates?.[0]?.content?.parts?.map(p => p.text).join("") || "";
    }
    if (provider === "claude") {
        const r = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-api-key": aiKey, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
            body: JSON.stringify({ model, max_tokens: 400, system, messages })
        });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error?.message || "claude request failed");
        return data.content?.map(c => c.text || "").join("") || "";
    }
    const base = provider === "groq" ? "https://api.groq.com/openai/v1" : "https://api.openai.com/v1";
    const r = await fetch(`${base}/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${aiKey}` },
        body: JSON.stringify({ model, messages: [{ role: "system", content: system }, ...messages] })
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error?.message || "request failed");
    return data.choices?.[0]?.message?.content || "";
}

function renderMarkdown(text) {
    const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const inline = (t) => esc(t)
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
        .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    const lines = text.split("\n");
    let html = "", inList = false, inCode = false, codeBuf = [];
    const closeList = () => { if (inList) { html += "</ul>"; inList = false; } };
    for (const line of lines) {
        if (line.trim().startsWith("```")) {
            if (inCode) { html += `<pre><code>${esc(codeBuf.join("\n"))}</code></pre>`; codeBuf = []; inCode = false; }
            else { closeList(); inCode = true; }
            continue;
        }
        if (inCode) { codeBuf.push(line); continue; }
        const h = line.match(/^(#{1,4})\s+(.*)/);
        const li = line.match(/^\s*(?:[-*]|\d+\.)\s+(.*)/);
        if (h) { closeList(); html += `<p class="ai-h">${inline(h[2])}</p>`; }
        else if (li) { if (!inList) { html += "<ul>"; inList = true; } html += `<li>${inline(li[1])}</li>`; }
        else if (!line.trim()) { closeList(); }
        else { closeList(); html += `<p>${inline(line)}</p>`; }
    }
    closeList();
    if (inCode) html += `<pre><code>${esc(codeBuf.join("\n"))}</code></pre>`;
    return html;
}

function addAiMessage(role, text) {
    const div = document.createElement("div");
    div.className = `ai-msg ai-${role}`;
    if (role === "assistant") div.innerHTML = renderMarkdown(text);
    else div.textContent = text;
    aiChat.appendChild(div);
    return div;
}

document.getElementById("ai-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const inputEl = document.getElementById("ai-input");
    const text = inputEl.value.trim();
    aiKey = aiKeyInput.value.trim();
    if (!currentHoliday) { aiStatus.textContent = "find a holiday first."; return; }
    if (!document.getElementById("ai-enabled").checked) { aiStatus.textContent = "ai is off, enable it in settings (gear, top right)."; return; }
    if (!aiKey && localStorage.getItem("wtnh-ai-key")) {
        document.getElementById("unlock-modal").hidden = false;
        setTimeout(() => document.getElementById("unlock-password").focus(), 50);
        return;
    }
    if (!aiKey) { aiStatus.textContent = "add an api key in settings first, gemini and groq are free."; return; }
    inputEl.value = "";
    let prompt;
    if (!aiHistory.length) {
        // first message: empty means summary, text is a question
        prompt = text
            ? `The reader is looking at the holiday "${currentHoliday.name}" (${currentHoliday.date}, ${currentHoliday.country}) and asks: ${text}\n\nAnswer using your own knowledge, in a short, friendly way. You may use light markdown (bold, lists, headings), it will be rendered.`
            : `Summarize the holiday "${currentHoliday.name}" (${currentHoliday.date}, ${currentHoliday.country}) in a short, friendly way for a general reader, using your own knowledge. Cover what it is, why it exists, and how people mark it. You may use light markdown (bold, lists, headings), it will be rendered.`;
        if (text) addAiMessage("user", text);
    } else {
        if (!text) { aiStatus.textContent = "type a follow-up, or pick another holiday for a fresh summary."; return; }
        prompt = text;
        addAiMessage("user", text);
    }
    aiHistory.push({ role: "user", content: prompt });
    aiStatus.textContent = "thinking...";
    try {
        const reply = await callAi(aiHistory);
        aiHistory.push({ role: "assistant", content: reply });
        addAiMessage("assistant", reply);
        aiStatus.textContent = "";
        document.getElementById("ai-form").scrollIntoView({ behavior: "smooth", block: "nearest" });
        inputEl.placeholder = "ask ai...";
    } catch (err) {
        aiHistory.pop();
        aiStatus.textContent = `that failed: ${err.message}. check your key and model in settings.`;
    }
});

// ---- encrypted key storage (aes-gcm + pbkdf2, local only) ----
const aiSaveKey = document.getElementById("ai-save-key");
const aiSaveBox = document.getElementById("ai-save-box");
const aiUnlockBox = document.getElementById("ai-unlock-box");
const aiSaveStatus = document.getElementById("ai-save-status");
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (str) => Uint8Array.from(atob(str), c => c.charCodeAt(0));

async function deriveKey(password, salt) {
    const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
        { name: "PBKDF2", salt, iterations: 200000, hash: "SHA-256" },
        material, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}

function refreshSavedKeyUi() {
    const saved = localStorage.getItem("wtnh-ai-key");
    aiUnlockBox.hidden = !saved || !!aiKeyInput.value;
    if (saved) { aiSaveKey.checked = true; aiSaveBox.hidden = !aiKeyInput.value; }
    document.getElementById("ai-password-label").textContent = saved ? "change password" : "password";
    document.getElementById("ai-password").placeholder = saved ? "new password..." : "set a password...";
    document.getElementById("ai-save-btn").textContent = saved ? "change password" : "save encrypted";
    document.getElementById("ai-encrypt-note").hidden = !!saved;
    const locked = !!saved && !aiKeyInput.value;
    document.querySelector(".ai-row").hidden = locked;
    document.getElementById("ai-model-note").hidden = locked;
    document.getElementById("ai-key-label").hidden = locked;
    aiKeyInput.hidden = locked;
    document.getElementById("ai-key-hint").hidden = locked;
    document.getElementById("ai-save-toggle").hidden = locked;
    document.getElementById("ai-intro-note").hidden = false;
    document.getElementById("ai-enabled-row").hidden = locked;
}
aiSaveKey.addEventListener("change", () => { aiSaveBox.hidden = !aiSaveKey.checked; });
const aiEnabled = document.getElementById("ai-enabled");
const aiConfig = document.getElementById("ai-config");
function syncAiVisibility() { aiConfig.hidden = !aiEnabled.checked; }
aiEnabled.addEventListener("change", syncAiVisibility);
syncAiVisibility();
refreshSavedKeyUi();

document.getElementById("ai-save-btn").addEventListener("click", async () => {
    const password = document.getElementById("ai-password").value;
    const key = aiKeyInput.value.trim();
    if (!key) { aiSaveStatus.textContent = localStorage.getItem("wtnh-ai-key") ? "unlock your saved key first, then change the password." : "paste your api key first."; return; }
    if (password.length < 4) { aiSaveStatus.textContent = "password needs at least 4 characters."; return; }
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const aes = await deriveKey(password, salt);
    const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aes, new TextEncoder().encode(JSON.stringify({ key, provider: aiProvider.value, model: aiModel.value })));
    localStorage.setItem("wtnh-ai-key", JSON.stringify({ salt: b64(salt), iv: b64(iv), cipher: b64(cipher) }));
    document.getElementById("ai-password").value = "";
    aiSaveStatus.textContent = "saved encrypted.";
    refreshSavedKeyUi();
});

document.getElementById("ai-unlock-btn").addEventListener("click", async () => {
    const password = document.getElementById("ai-unlock-password").value;
    try {
        const saved = JSON.parse(localStorage.getItem("wtnh-ai-key"));
        const aes = await deriveKey(password, unb64(saved.salt));
        const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(saved.iv) }, aes, unb64(saved.cipher));
        const data = JSON.parse(new TextDecoder().decode(plain));
        aiKeyInput.value = data.key;
        if (data.provider) { aiProvider.value = data.provider; renderProviderDropdown(); syncAiProvider(); }
        if (data.model) { if (![...aiModel.options].some(o => o.value === data.model)) setModelOptions([data.model, ...AI_PROVIDERS[aiProvider.value].models]); aiModel.value = data.model; } loadProviderModels();
        document.getElementById("ai-enabled").checked = true; syncAiVisibility();
        document.getElementById("ai-unlock-password").value = "";
        aiSaveStatus.textContent = "unlocked.";
        refreshSavedKeyUi();
    } catch {
        aiSaveStatus.textContent = "wrong password. no recovery, clear it and paste the key again if you've lost it.";
    }
});

document.getElementById("ai-clear-btn").addEventListener("click", () => {
    localStorage.removeItem("wtnh-ai-key");
    aiSaveKey.checked = false;
    aiSaveBox.hidden = true;
    aiSaveStatus.textContent = "saved key forgotten.";
    refreshSavedKeyUi();
});

// ---- unlock popup ----
async function unlockSavedKey(password) {
    const saved = JSON.parse(localStorage.getItem("wtnh-ai-key"));
    const aes = await deriveKey(password, unb64(saved.salt));
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(saved.iv) }, aes, unb64(saved.cipher));
    const data = JSON.parse(new TextDecoder().decode(plain));
    aiKeyInput.value = data.key;
    if (data.provider) { aiProvider.value = data.provider; renderProviderDropdown(); syncAiProvider(); }
    if (data.model) { if (![...aiModel.options].some(o => o.value === data.model)) setModelOptions([data.model, ...AI_PROVIDERS[aiProvider.value].models]); aiModel.value = data.model; }
    document.getElementById("ai-enabled").checked = true;
    syncAiVisibility();
    loadProviderModels();
    refreshSavedKeyUi();
}
const unlockModal = document.getElementById("unlock-modal");
setTimeout(() => { if (!new URLSearchParams(location.search).get("country")) input.focus(); }, 50);
async function tryUnlockPopup() {
    const status = document.getElementById("unlock-status");
    try {
        await unlockSavedKey(document.getElementById("unlock-password").value);
        unlockModal.hidden = true;
        document.getElementById("ai-input").focus();
    } catch {
        status.textContent = "wrong password. try again, or forget the saved key.";
    }
}
document.getElementById("unlock-btn").addEventListener("click", tryUnlockPopup);
document.getElementById("unlock-password").addEventListener("keydown", (e) => { if (e.key === "Enter") tryUnlockPopup(); });
document.getElementById("unlock-forget").addEventListener("click", () => {
    localStorage.removeItem("wtnh-ai-key");
    unlockModal.hidden = true;
    refreshSavedKeyUi();
    input.focus();
});
document.getElementById("unlock-skip").addEventListener("click", () => { unlockModal.hidden = true; input.focus(); });
document.getElementById("unlock-backdrop").addEventListener("click", () => { unlockModal.hidden = true; input.focus(); });

document.querySelector("h1").addEventListener("click", () => {
    document.body.classList.remove("compact");
    input.value = "";
    document.getElementById("result").innerHTML = "";
    document.getElementById("source").textContent = "";
    const cal = document.getElementById("calendar"); if (cal) { cal.hidden = true; cal.innerHTML = ""; }
    document.getElementById("selected-holiday").hidden = true;
    document.getElementById("ai").hidden = true;
    document.getElementById("share").hidden = true;
    try { const url = new URL(location.href); url.searchParams.delete("country"); history.replaceState(null, "", url); } catch {}
    currentHoliday = null;
    aiHistory = [];
    aiChat.innerHTML = "";
    document.getElementById("ai-status").textContent = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
    input.focus({ preventScroll: true });
});

// wrap modal cards so close button can sit on the corner without breaking scroll clipping
document.querySelectorAll(".modal-card").forEach(card => {
    const close = card.querySelector(".modal-close");
    if (!close) return;
    const wrap = document.createElement("div");
    wrap.className = "modal-wrap";
    card.parentNode.insertBefore(wrap, card);
    wrap.appendChild(card);
    wrap.appendChild(close);
});

// remember settings for next visit (theme + provider order already persist)
function saveWtnhSettings() {
    try {
        const prev = JSON.parse(localStorage.getItem("wtnh-settings") || "{}");
        localStorage.setItem("wtnh-settings", JSON.stringify({
            theme: prev.theme || document.documentElement.dataset.theme,
            aiEnabled: document.getElementById("ai-enabled").checked,
            provider: aiProvider.value,
            model: aiModel.value
        }));
    } catch {}
}
try {
    const savedSettings = JSON.parse(localStorage.getItem("wtnh-settings") || "null");
    if (savedSettings) {
        if (savedSettings.provider && AI_PROVIDERS[savedSettings.provider]) {
            aiProvider.value = savedSettings.provider;
            renderProviderDropdown();
            syncAiProvider();
        }
        if (savedSettings.model) {
            if (![...aiModel.options].some(o => o.value === savedSettings.model)) {
                setModelOptions([savedSettings.model, ...AI_PROVIDERS[aiProvider.value].models]);
            }
            aiModel.value = savedSettings.model;
        }
        document.getElementById("ai-enabled").checked = !!savedSettings.aiEnabled;
        syncAiVisibility();
    }
} catch {}
document.getElementById("ai-enabled").addEventListener("change", saveWtnhSettings);
aiProvider.addEventListener("change", saveWtnhSettings);
aiModel.addEventListener("change", saveWtnhSettings);
document.getElementById("ai-provider-list").addEventListener("click", () => setTimeout(saveWtnhSettings, 0));

document.getElementById("unlock-close").addEventListener("click", () => {
    document.getElementById("unlock-modal").hidden = true;
});

document.getElementById("ai-start-fresh").addEventListener("click", () => {
    localStorage.removeItem("wtnh-ai-key");
    aiSaveKey.checked = false;
    aiSaveBox.hidden = true;
    aiSaveStatus.textContent = "saved key forgotten, start fresh.";
    refreshSavedKeyUi();
});

// ---- share link (?country=AU) ----
document.getElementById("share").addEventListener("click", async () => {
    const label = document.getElementById("share-label");
    const url = location.href;
    try {
        if (navigator.share) {
            await navigator.share({ title: "wtnh", text: "whens the next holiday?", url });
            return;
        }
        throw new Error("no share sheet");
    } catch (err) {
        if (err.name === "AbortError") return;
        try {
            await navigator.clipboard.writeText(url);
            label.textContent = "link copied";
        } catch {
            label.textContent = url;
        }
        setTimeout(() => { label.textContent = "share"; }, 2000);
    }
});

// open shared country link straight away
try {
    const shared = new URLSearchParams(location.search).get("country");
    if (shared) {
        const match = COUNTRIES.find(([, code]) => code === shared.toUpperCase());
        if (match) {
            choose({ name: match[0], code: match[1] });
            form.requestSubmit();
        }
    }
} catch {}
