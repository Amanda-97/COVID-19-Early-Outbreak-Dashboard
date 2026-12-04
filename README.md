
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
- Bar chart displaying increases in confirmed cases between recorded dates.
- Automatic updates when a different country is selected.
- Date range filtering and reset functionality.
- Responsive dashboard layout.

## Calculations

### Active Cases

Active cases are calculated by subtracting deaths and recoveries from confirmed cases.

Formula:

Active Cases = Confirmed Cases - Deaths - Recoveries

### Increases in Confirmed Cases Between Recorded Dates

The bar chart shows the increase in confirmed cases between consecutive recorded dates. This is calculated by subtracting the previous recorded confirmed case total from the current recorded total.

Since the dataset contains records for selected dates rather than every day, the values represent increases between recorded dates and not daily new cases.

## How to Run the Project

1. Download or clone the repository.
2. Open the project folder in Visual Studio Code.
3. Start the project using the Live Server extension.
4. Open the dashboard in your web browser.
5. Select a country to view its statistics and charts.

## Testing

The dashboard was tested using all five countries: China, Italy, South Korea, the United States and South Africa.

The following features were checked:

- Country selector updates the dashboard.
- Metric cards display the selected country's figures.
- Line chart updates when a different country is selected.
- Bar chart updates when a different country is selected.
- Active cases calculations were checked.
- South Africa's first confirmed case appears on 5 March 2020.
- Date range filtering works correctly.
- Reset button restores the full date range.
- Responsive layout was checked on desktop, tablet and mobile screens.

## Data Source

Johns Hopkins University Center for Systems Science and Engineering (CSSE) COVID-19 Data Repository.

## Project Period

February to March 2020.
