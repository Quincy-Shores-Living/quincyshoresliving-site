/* Site-wide alerts banner. The daily update refreshes this file.
   level: "warn" (storms, closures, parking bans) or "info" (trash delays, schedule changes).
   until: local time "YYYY-MM-DDTHH:MM"; an alert hides itself after this. Empty items = no banner. */
window.QSL_ALERTS={updated:"2026-12-29",items:[
 {id:"flood-watch-1228",level:"warn",h:"Flood Watch until 7 a.m. Tuesday",s:"Rain is winding down, but the National Weather Service still has a Flood Watch in place after Monday's storm. Go around any street with standing water.",u:"https://forecast.weather.gov/zipcity.php?inputstring=Quincy%2CMA&Go2=Go",src:"National Weather Service",until:"2026-12-29T07:00"},
 {id:"trash-delay-newyear-2027",level:"info",h:"Friday trash pickup moves to Saturday, Jan. 2",s:"There is no curbside trash or recycling collection on New Year's Day. If Friday is your pickup day, put barrels out for Saturday instead.",u:"https://www.quincyma.gov/trash_pickup_delay/index.php",src:"City of Quincy",until:"2027-01-02T18:00"}
]};
