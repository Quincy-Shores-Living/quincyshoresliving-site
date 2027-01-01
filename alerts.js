/* Site-wide alerts banner. The daily update refreshes this file.
   level: "warn" (storms, closures, parking bans) or "info" (trash delays, schedule changes).
   until: local time "YYYY-MM-DDTHH:MM"; an alert hides itself after this. Empty items = no banner. */
window.QSL_ALERTS={updated:"2027-01-01",items:[
 {id:"trash-delay-newyear-2027",level:"info",h:"Friday trash pickup moves to Saturday, Jan. 2",s:"There is no curbside trash or recycling collection on New Year's Day. If Friday is your pickup day, put barrels out for Saturday instead.",u:"https://www.quincyma.gov/trash_pickup_delay/index.php",src:"City of Quincy",until:"2027-01-02T18:00"},
 {id:"library-closed-newyear-2027",level:"info",h:"Quincy's libraries are closed Friday, Jan. 1",s:"All Thomas Crane Public Library locations are closed for New Year's Day. The main library and the North Quincy branch reopen Saturday at 9 a.m.",u:"https://tcplquincy.org/visit/locations/",src:"Thomas Crane Public Library",until:"2027-01-01T23:59"}
]};
