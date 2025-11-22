
function resetForm() {
    // Reset radio buttons
    document.getElementById('select-category').checked = true;

    // Uncheck all checkboxes in the company-intelligence section
    var checkboxes = document.querySelectorAll('#company-intelligance-select input[type="checkbox"]');
    checkboxes.forEach(function (checkbox) {
        checkbox.checked = false;
    });

    // Uncheck all radio buttons in the Head Count section
    var headCountRadios = document.querySelectorAll('input[name="Head Count"]');
    headCountRadios.forEach(function (radio) {
        radio.checked = false;
    });

    // Uncheck all radio buttons in the Revenue section
    var revenueRadios = document.querySelectorAll('input[name="revenue"]');
    revenueRadios.forEach(function (radio) {
        radio.checked = false;
    });

    // Reset the country dropdown
    var countryDropdown = document.getElementById('country');
    console.log(countryDropdown.value);
    countryDropdown.value = "";

    var countryDropdown_initialState = document.querySelector(".searchCountryDropdown-select")
    countryDropdown_initialState.innerText = "Select your region"



    // Uncheck all checkboxes in the Industry section
    var industryCheckboxes = document.querySelectorAll('input[name="dropdown-checkbox-group"]');
    industryCheckboxes.forEach(function (checkbox) {
        checkbox.checked = false;
    });

    var industryCheckboxes_initialState1 = document.querySelector(".dropdown-checkbox-label1")
    var industryCheckboxes_initialState2 = document.querySelector(".dropdown-checkbox-label2")
    industryCheckboxes_initialState1.innerText = "Company Type"
    industryCheckboxes_initialState2.innerText = "Industry"


    // Reset the Fiscal Year End dropdown
    document.querySelector('.select-country').value = "";

    // Reset the display state of the company-intelligance-select section
    x.style.display = "none";
}

// Add an event listener to the reset button
document.getElementById('resetButton').addEventListener('click', resetForm);

// Your existing code to handle the display of company-intelligance-select section
document.getElementById('company-intelligence').addEventListener('click', function () {
    var selectedValue = this.value;

    if (selectedValue === "CompanyIntelligence") {
        x.style.display = "block";
    } else {
        x.style.display = "none";
    }
});

document.getElementById('industry-intelligence').addEventListener('click', function () {
    var selectedValue = this.value;

    if (selectedValue !== "CompanyIntelligence") {
        x.style.display = "none";
    }
});

document.getElementById('others').addEventListener('click', function () {
    var selectedValue = this.value;

    if (selectedValue !== "CompanyIntelligence") {
        x.style.display = "none";
    }
});

document.getElementById('select-category').addEventListener('click', function () {
    var selectedValue = this.value;

    if (selectedValue !== "CompanyIntelligence") {
        x.style.display = "none";
    }
});


