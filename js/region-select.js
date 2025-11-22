
const searchCountryForm = document.querySelector(".searchCountryForm");
const searchCountryDropdowns = document.querySelectorAll(".searchCountryDropdown");

// Check if searchCountryDropdowns are Exist
// Loop searchCountryDropdowns and Create Custom searchCountryDropdown for each Select Element
if (searchCountryDropdowns.length > 0) {
    searchCountryDropdowns.forEach((searchCountryDropdown) => {
        createCustomsearchCountryDropdown(searchCountryDropdown);
    });
}

// Check if searchCountryForm Element Exist on Page
if (searchCountryForm !== null) {
    searchCountryForm.addEventListener("submit", (e) => {
        e.preventDefault();
    });
}

// Create Custom searchCountryDropdown
function createCustomsearchCountryDropdown(searchCountryDropdown) {
    // Get All Select Options
    // And Convert them from NodeList to Array
    const options = searchCountryDropdown.querySelectorAll("option");
    const optionsArr = Array.prototype.slice.call(options);

    // Create Custom searchCountryDropdown Element and Add Class searchCountryDropdown
    const customsearchCountryDropdown = document.createElement("div");
    customsearchCountryDropdown.classList.add("searchCountryDropdown");
    searchCountryDropdown.insertAdjacentElement("afterend", customsearchCountryDropdown);

    // Create Element for Selected Option
    const selected = document.createElement("div");
    selected.classList.add("searchCountryDropdown-select");
    selected.textContent = optionsArr[0].textContent;
    customsearchCountryDropdown.appendChild(selected);

    // Create Element for searchCountryDropdown Menu
    // Add Class and Append it to Custom searchCountryDropdown
    const menu = document.createElement("div");
    menu.classList.add("searchCountryDropdown-menu");
    customsearchCountryDropdown.appendChild(menu);
    selected.addEventListener("click", togglesearchCountryDropdown.bind(menu));

    // Create Search Input Element
    const search = document.createElement("input");
    search.placeholder = "Search...";
    search.type = "text";
    search.classList.add("searchCountryDropdown-menu-search");
    menu.appendChild(search);

    // Create Wrapper Element for Menu Items
    // Add Class and Append to Menu Element
    const menuInnerWrapper = document.createElement("div");
    menuInnerWrapper.classList.add("searchCountryDropdown-menu-inner");
    menu.appendChild(menuInnerWrapper);

    // Loop All Options and Create Custom Option for Each Option
    // And Append it to Inner Wrapper Element
    optionsArr.forEach((option) => {
        const item = document.createElement("div");
        item.classList.add("searchCountryDropdown-menu-item");
        item.dataset.value = option.value;
        item.textContent = option.textContent;
        menuInnerWrapper.appendChild(item);

        item.addEventListener(
            "click",
            setSelected.bind(item, selected, searchCountryDropdown, menu)
        );
    });

    // Add Selected Class to First Custom Select Option
    menuInnerWrapper.querySelector("div").classList.add("selected");

    // Add Input Event to Search Input Element to Filter Items
    // Add Click Event to Element to Close Custom searchCountryDropdown if Clicked Outside
    // Hide the Original searchCountryDropdown(Select)
    search.addEventListener("input", filterItems.bind(search, optionsArr, menu));
    document.addEventListener(
        "click",
        closeIfClickedOutside.bind(customsearchCountryDropdown, menu)
    );
    searchCountryDropdown.style.display = "none";
}

// Toggle for Display and Hide searchCountryDropdown
function togglesearchCountryDropdown() {
    if (this.offsetParent !== null) {
        this.style.display = "none";
    } else {
        this.style.display = "block";
        this.querySelector("input").focus();
    }
}

// Set Selected Option
function setSelected(selected, searchCountryDropdown, menu) {
    // Get Value and Label from Clicked Custom Option
    const value = this.dataset.value;
    const label = this.textContent;

    // Change the Text on Selected Element
    // Change the Value on Select Field
    selected.textContent = label;
    searchCountryDropdown.value = value;

    // Close the Menu
    // Reset Search Input Value
    // Remove Selected Class from Previously Selected Option
    // And Show All Div if they Were Filtered
    // Add Selected Class to Clicked Option
    menu.style.display = "none";
    menu.querySelector("input").value = "";
    menu.querySelectorAll("div").forEach((div) => {
        if (div.classList.contains("is-select")) {
            div.classList.remove("is-select");
        }
        if (div.offsetParent === null) {
            div.style.display = "block";
        }
    });
    this.classList.add("is-select");
}

// Filter the Items
function filterItems(itemsArr, menu) {
    // Get All Custom Select Options
    // Get Value of Search Input
    // Get Filtered Items
    // Get the Indexes of Filtered Items
    const customOptions = menu.querySelectorAll(".searchCountryDropdown-menu-inner div");
    const value = this.value.toLowerCase();
    const filteredItems = itemsArr.filter((item) =>
        item.value.toLowerCase().includes(value)
    );
    const indexesArr = filteredItems.map((item) => itemsArr.indexOf(item));

    // Check if Option is not Inside Indexes Array
    // And Hide it and if it is Inside Indexes Array and it is Hidden Show it
    itemsArr.forEach((option) => {
        if (!indexesArr.includes(itemsArr.indexOf(option))) {
            customOptions[itemsArr.indexOf(option)].style.display = "none";
        } else {
            if (customOptions[itemsArr.indexOf(option)].offsetParent === null) {
                customOptions[itemsArr.indexOf(option)].style.display = "block";
            }
        }
    });
}

// Close searchCountryDropdown if Clicked Outside searchCountryDropdown Element
function closeIfClickedOutside(menu, e) {
    if (
        e.target.closest(".searchCountryDropdown") === null &&
        e.target !== this &&
        menu.offsetParent !== null
    ) {
        menu.style.display = "none";
    }
}


