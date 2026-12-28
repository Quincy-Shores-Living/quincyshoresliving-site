/* Site-wide alerts banner. The daily update refreshes this file.
   level: "warn" (storms, closures, parking bans) or "info" (trash delays, schedule changes).
   until: local time "YYYY-MM-DDTHH:MM"; an alert hides itself after this. Empty items = no banner. */
window.QSL_ALERTS={updated:"2026-12-28",items:[
 {id:"high-wind-warning-1228",level:"warn",h:"High Wind Warning Monday, 10 a.m. to 10 p.m.",s:"The National Weather Service expects east winds of 25 to 35 mph with gusts up to 65 mph, enough to bring down trees and power lines. Power outages are expected and driving will be difficult.",u:"https://forecast.weather.gov/MapClick.php?lat=42.2529&lon=-71.0023",src:"National Weather Service",until:"2026-12-28T22:00"},
 {id:"coastal-flood-warning-1228",level:"warn",h:"Coastal Flood Warning Monday, noon to 6 p.m.",s:"One to two feet of water could cover low-lying areas near the shore around the 2:22 p.m. high tide. Move cars off flood-prone shoreline streets before noon and never drive through standing water.",u:"https://forecast.weather.gov/MapClick.php?lat=42.2529&lon=-71.0023",src:"National Weather Service",until:"2026-12-28T18:00"},
 {id:"flood-watch-1228",level:"warn",h:"Flood Watch until 7 a.m. Tuesday",s:"Two to three inches of rain are possible Monday, heavy at times, with more overnight. Streets that usually flood and streams could fill quickly.",u:"https://forecast.weather.gov/MapClick.php?lat=42.2529&lon=-71.0023",src:"National Weather Service",until:"2026-12-29T07:00"}
]};
