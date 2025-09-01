import { useEffect, useState } from "react";
import Prayer from "./component/prayer";

export default function App() {
  const [prayerTimes, setPrayerTimes] = useState({}); // to add the prayer time
  const [dateTime, setDateTime] = useState(""); // to add the date
  const d = new Date(); // to make the date updatable everyday
  const [city, setCity] = useState("Cairo"); // to select the time for every city from API

  const cities = [
    { name: "القاهرة", value: "Cairo" },
    { name: "الأسكندرية", value: "Alexandria" },
    { name: "الجيزة", value: "Giza" },
    { name: "المنصورة", value: "Mansoura" },
    { name: "أسوان", value: "Aswan" },
    { name: "الأقصر", value: "Luxor" },
  ];

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      try {
        const response = await fetch(
          `https://api.aladhan.com/v1/timingsByCity/${d}?city=Eg&country=${city}`
        );
        const data_prayer = await response.json(); // here i own all data prayer from API

        setPrayerTimes(data_prayer.data.timings); // get the *prayer time* data from API
        setDateTime(data_prayer.data.date.gregorian.date); // get the *date* data from API
      } catch (error) {
        console.error(error);
      }
    };

    fetchPrayerTimes();
  }, [city]); // we add the city to array here to make the useEffect to work more than once but if it empty will work once

  // For adding AM and PM to time
  const formatTimes = (time) => {
    if (!time) {
      return "00:00";
    }
    let [hours, minutes] = time.split(":").map(Number);
    const perd = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${hours}:${minutes < 10 ? "0" + minutes : minutes} ${perd}`;
  };

  return (
    <section id="main">
      <div className="content">
        <div className="top-sec">
          <div className="city">
            <h3>المدينة</h3>
            <select name="" id="" onChange={(e) => setCity(e.target.value)}>
              {cities.map((city) => {
                return (
                  <option key={city.value} value={city.value}>
                    {city.name}
                  </option>
                );
              })}
            </select>
          </div>
          <div className="date">
            <h3>التاريخ</h3>
            <h4>{dateTime}</h4>
          </div>
        </div>
        <Prayer name="الفجر:" time={formatTimes(prayerTimes.Fajr)} />
        <Prayer name="الظهر:" time={formatTimes(prayerTimes.Dhuhr)} />
        <Prayer name="العصر:" time={formatTimes(prayerTimes.Asr)} />
        <Prayer name="المغرب:" time={formatTimes(prayerTimes.Maghrib)} />
        <Prayer name="العشاء:" time={formatTimes(prayerTimes.Isha)} />
      </div>
    </section>
  );
}
