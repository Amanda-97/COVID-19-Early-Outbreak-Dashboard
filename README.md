# COVID-19 Early Outbreak Dashboard

## Project Overview

The COVID-19 Early Outbreak Dashboard is a web-based application that visualises the spread of COVID-19 between February and March 2020.

The dashboard allows users to select different countries and view COVID-19 statistics through metric cards and charts.

The five countries included are China, Italy, South Korea, the United States and South Africa.

## Technologies Used

- HTML
- CSS
- JavaScript
- JSON
- Chart.js
- Visual Studio Code
- GitHub

## Dashboard Features

- Country selection for five countries.
- Metric cards displaying confirmed cases, deaths, recoveries and active cases.
- Line chart showing COVID-19 trends over time.
- Bar chart displaying changes in new confirmed cases.
- Automatic updates when a different country is selected.
- Responsive dashboard layout.

## Calculations

**Active Cases**

Active cases are calculated by subtracting deaths and recoveries from confirmed cases.

Formula:

Active Cases = Confirmed Cases - Deaths - Recoveries

**Daily New Cases**

New cases are calculated by subtracting the previous cumulative confirmed cases from the current cumulative confirmed cases.

Formula:

New Cases = Current Confirmed Cases - Previous Confirmed Cases

The calculation uses consecutive records available in the dataset.

## How to Run the Project

1. Download or clone the repository.
2. Open the project folder in Visual Studio Code.
3. Start the project using the Live Server extension.
4. Open the dashboard in your web browser.
5. Select a country to view its statistics and charts.

## Testing

The dashboard was tested using different countries, including China, Italy and South Africa.

The following features were checked:

- Country selector updates the dashboard.
- Metric cards display the selected country's figures.
- Line chart updates when a different country is selected.
- Daily new cases bar chart updates when a different country is selected.
- Active cases calculations were checked against expected figures.
- South Africa's first confirmed case appears on 5 March 2020.

## Data Source

Johns Hopkins University Center for Systems Science and Engineering (CSSE) COVID-19 Data Repository.

## Project Period

February to March 2020.
