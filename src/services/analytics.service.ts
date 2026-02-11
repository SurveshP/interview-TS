import { getCurrentWeather, getforecast } from "./weather.service";
import {db} from "../config/db";

export const analyzeCities = async (cities: string[], threshold = 35) => {
    const results = [];

    for(const city of cities){
        const data = await getCurrentWeather(city);

        const temp = data.main.temp;
        const min = data.main.temp_min;
        const max = data.main.temp_max;

        results.push({city, temp});

        await db.execute(
            `INSERT INTO weather_data (city, temperature, min_temp, max_temp) VALUES (?, ?, ?, ?)`,
            [city,temp,min,max]
        );
    }

    const temps = results.map(r => r.temp);
    const average = temps.reduce((a,b) => a+b, 0) /temps.length;

    const highest = results.reduce((prev, curr) => 
        curr.temp > prev.temp ? curr : prev
    );

    const lowest = results.reduce((prev, curr) => 
        curr.temp < prev.temp ? curr : prev
    );

    return {
        averageTemperature: Number(average.toFixed(2)),
        highestTemperature: highest,
        lowestTemperature: lowest,
    };
};

export const getCityAnalytics = async (city: string) => {
    const current = await getCurrentWeather(city);
    const forecast = await getforecast(city);

    const forecastlist = forecast.list
    .filter((_: any, index: number) => index % 8 === 0)
    .slice(0, 5)
    .map((item: any) => ({
        date: item.dt_txt,
        min: item.main.temp_min,
        max: item.main.temp_max,
    }));

    return {
        city,
        currentTemperature: current.main.temp,
        forecast: forecastlist,
    };
};