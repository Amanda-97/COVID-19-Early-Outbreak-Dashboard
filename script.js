
// ======================================
// COVID-19 EARLY OUTBREAK DASHBOARD
// ======================================

// Store the COVID-19 data
let covidData = [];

// Store chart instances
let lineChartInstance = null;
let barChartInstance = null;

// Get HTML elements
const countrySelect = document.getElementById("countrySelect");
const startDate = document.getElementById("startDate");
const endDate = document.getElementById("endDate");
const filterButton = document.getElementById("filterButton");
const resetButton = document.getElementById("resetButton");

// ======================================
// LOAD COVID-19 DATA
// ======================================

async function loadCovidData() {

    try {

        const response = await fetch("covid-19.json");

        if (!response.ok) {
            throw new Error("Could not load COVID-19 data.");
        }

        const data = await response.json();

        covidData = data.countries;

        console.log("COVID-19 data loaded successfully!");
        console.log(covidData);

        populateCountries();

    } catch (error) {

        console.error("Error loading data:", error);

        countrySelect.innerHTML =
            '<option value="">Error loading countries</option>';

        alert("Unable to load COVID-19 data. Please check your JSON file.");

    }
}


// ======================================
// POPULATE COUNTRY DROPDOWN
// ======================================

function populateCountries() {

    countrySelect.innerHTML = "";

    covidData.forEach(function(country) {

        const option = document.createElement("option");

        option.value = country.code;
        option.textContent = country.country;

        countrySelect.appendChild(option);

    });

    if (covidData.length > 0) {

        countrySelect.value = covidData[0].code;

        updateDashboard();

    }

    console.log("Country selector populated successfully!");

}


// ======================================
// GET SELECTED COUNTRY DATA
// ======================================

function getSelectedCountry() {

    return covidData.find(function(country) {

        return country.code === countrySelect.value;

    });

}


// ======================================
// APPLY DATE FILTER
// ======================================

function getFilteredData(country) {

    let records = country.data;

    if (startDate.value) {

        records = records.filter(function(record) {

            return record.date >= startDate.value;

        });

    }

    if (endDate.value) {

        records = records.filter(function(record) {

            return record.date <= endDate.value;

        });

    }

    return records;

}


// ======================================
// UPDATE DASHBOARD
// ======================================

function updateDashboard() {

    const country = getSelectedCountry();

    if (!country) return;

    const records = getFilteredData(country);

    if (records.length === 0) {

        document.getElementById("confirmedCases").textContent = "0";
        document.getElementById("deaths").textContent = "0";
        document.getElementById("recovered").textContent = "0";
        document.getElementById("activeCases").textContent = "0";

    } else {

        const latest = records[records.length - 1];

        const activeCases =
            latest.confirmed - latest.deaths - latest.recovered;

        document.getElementById("confirmedCases").textContent =
            latest.confirmed.toLocaleString();

        document.getElementById("deaths").textContent =
            latest.deaths.toLocaleString();

        document.getElementById("recovered").textContent =
            latest.recovered.toLocaleString();

        document.getElementById("activeCases").textContent =
            Math.max(0, activeCases).toLocaleString();

    }

    createLineChart(country);

    createBarChart(country);

}


// ======================================
// CREATE LINE CHART
// ======================================

function createLineChart(country) {

    const records = getFilteredData(country);

    const labels = records.map(function(record) {
        return record.date;
    });

    const confirmed = records.map(function(record) {
        return record.confirmed;
    });

    const deaths = records.map(function(record) {
        return record.deaths;
    });

    const recovered = records.map(function(record) {
        return record.recovered;
    });

    const ctx = document.getElementById("lineChart");

    if (lineChartInstance) {
        lineChartInstance.destroy();
    }

    lineChartInstance = new Chart(ctx, {

        type: "line",

        data: {

            labels: labels,

            datasets: [

                {
                    label: "Confirmed Cases",
                    data: confirmed,
                    borderColor: "blue",
                    backgroundColor: "rgba(0, 0, 255, 0.1)",
                    tension: 0.3
                },

                {
                    label: "Deaths",
                    data: deaths,
                    borderColor: "red",
                    backgroundColor: "rgba(255, 0, 0, 0.1)",
                    tension: 0.3
                },

                {
                    label: "Recovered",
                    data: recovered,
                    borderColor: "green",
                    backgroundColor: "rgba(0, 128, 0, 0.1)",
                    tension: 0.3
                }

            ]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {
                    display: true
                }

            },

            scales: {

                y: {
                    beginAtZero: true
                }

            }

        }

    });

}


// ======================================
// CREATE BAR CHART
// ======================================

function createBarChart(country) {

    const records = getFilteredData(country);

    const labels = records.map(function(record) {
        return record.date;
    });

    const newCases = records.map(function(record, index) {

        if (index === 0) {
            return record.confirmed;
        }

        return Math.max(
            0,
            record.confirmed - records[index - 1].confirmed
        );

    });

    const ctx = document.getElementById("barChart");

    if (barChartInstance) {
        barChartInstance.destroy();
    }

    barChartInstance = new Chart(ctx, {

        type: "bar",

        data: {

            labels: labels,

            datasets: [

                {
                    label: "Additional Confirmed Cases",
                    data: newCases,
                    backgroundColor: "orange"
                }

            ]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {
                    display: true
                }

            },

            scales: {

                y: {
                    beginAtZero: true
                }

            }

        }

    });

}


// ======================================
// COUNTRY SELECTION EVENT
// ======================================

countrySelect.addEventListener("change", function() {

    updateDashboard();

});


// ======================================
// APPLY DATE FILTER
// ======================================

filterButton.addEventListener("click", function() {

    if (
        startDate.value &&
        endDate.value &&
        startDate.value > endDate.value
    ) {

        alert("Start date cannot be later than end date.");

        return;

    }

    updateDashboard();

});


// ======================================
// RESET DATE FILTER
// ======================================

resetButton.addEventListener("click", function() {

    startDate.value = "";
    endDate.value = "";

    updateDashboard();

});


// ======================================
// START DASHBOARD
// ======================================

loadCovidData();
