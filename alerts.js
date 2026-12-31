/* Site-wide alerts banner. The daily update refreshes this file.
   level: "warn" (storms, closures, parking bans) or "info" (trash delays, schedule changes).
   until: local time "YYYY-MM-DDTHH:MM"; an alert hides itself after this. Empty items = no banner. */
window.QSL_ALERTS={updated:"2026-12-31",items:[
 {id:"ferry-last-day-1231",level:"info",h:"Quincy ferry's extended weekday service ends Thursday",s:"The MBTA's extra weekday trips from Quincy run through Thursday, Dec. 31, and no ferries run on New Year's Day. Check the MBTA page before you head to the dock.",u:"https://www.mbta.com/schedules/Boat-F7/alerts",src:"MBTA",until:"2026-12-31T20:00"},
 {id:"trash-delay-newyear-2027",level:"info",h:"Friday trash pickup moves to Saturday, Jan. 2",s:"There is no curbside trash or recycling collection on New Year's Day. If Friday is your pickup day, put barrels out for Saturday instead.",u:"https://www.quincyma.gov/trash_pickup_delay/index.php",src:"City of Quincy",until:"2027-01-02T18:00"}
]};
