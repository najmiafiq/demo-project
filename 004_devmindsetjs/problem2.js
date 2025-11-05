// Function to check temperate and display cold, warm or hot
function checkTemperature(temperature) {
    if (temperature < 10) {
        console.log("It's cold!");
    } else if (temperature <= 25) {
        console.log("It's warm!");
    } else
        console.log("It's hot!");
}



function getDayType(day) {
    //switch style
    /*switch (day) {
        case "Monday":
        case "Tuesday":
        case "Wednesday":
        case "Thursday":
        case "Friday":
            console.log("It's a weekday.");
            break;
        case "Saturday":
        case "Sunday":
            console.log("It's the weekend!");
            break;
        default:
            console.log("No day entered or capitalization is incorrect.");
    }*/
    //if style
    if (['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].includes(day)) {
        console.log("It's a weekday.");
    } else if (['Saturday', 'Sunday'].includes(day))
        console.log("It's the weekend!");
    else
        console.log("No day entered or capitalization is incorrect.");
}

function getSeasonActivity(season, temperature) {
    if (temperature > 25) {
        switch (season) {
            case "spring":
            case "fall":
            case "winter":
                console.log("Enjoy the day!");
                break;
            case "summer":
                console.log("Go to the beach!");
        }
    } else if (temperature < 0) {
        switch (season) {
            case "spring":
            case "fall":
            case "summer":
                console.log("Enjoy the day!");
                break;
            case "winter":
                console.log("Go skiing!");
        }
    } else
        console.log("Enjoy the day!");
}

function generateWeatherReport(weatherStatus, temperature) {
    //error handling
    if (typeof weatherStatus != "string") {
        console.log("Invalid weather provided.");
        return;
    }
    if (temperature == null || isNaN(temperature)) {
        console.log("Invalid temperature provided.");
        return;
    }

    switch (weatherStatus) {
        case "thunder":
        case "stormy":
        case "rainy":
            if (temperature < 10)
                console.log("Stay indoors and dress warmly.");
            else
                console.log("Stay indoors.");
            break;
        case "cloudy":
        case "sunny":
            if (temperature >= 15 && temperature <= 25)
                console.log("Perfect day for a hike!");
            else if (temperature > 25)
                console.log("Careful to not get heatstroke!");
            else
                console.log("Please dress warmly.");
            break;
        default:
            console.log("Weather is not in database.");
    }
}


//Test case for checkTemperature
console.log("Testing for checkTemperature function.");
console.log("Temp: 0");
checkTemperature(0);
console.log("Temp: 10");
checkTemperature(10);
console.log("Temp: 26");
checkTemperature(26);
console.log("Testing for checkTemperature is complete.");


//test case for getDayType
console.log("Testing for getDayType");
console.log("Day: Tuesday");
getDayType("Tuesday");
console.log("Day: Sunday");
getDayType("Sunday");
console.log("Day: friday");
getDayType("friday");
console.log("Test for getDayType is complete");

//test case for generateWeatherReport
console.log("Testing for generateWeatherReport");
console.log("Weather: rainy, Temperature: 10");
generateWeatherReport("rainy", 10);
console.log("Weather: sunny, Temperature: 20");
generateWeatherReport("sunny", 20);
console.log("Weather: Thunder, Temperature: 0");
generateWeatherReport("Thunder", 0);
console.log("Testing for misinput");
generateWeatherReport(0, 0);
generateWeatherReport("sunny", null);