/* Site-wide alerts banner. The daily update refreshes this file.
   level: "warn" (storms, closures, parking bans) or "info" (trash delays, schedule changes).
   until: local time "YYYY-MM-DDTHH:MM"; an alert hides itself after this. Empty items = no banner. */
window.QSL_ALERTS={updated:"2026-12-27",items:[
 {id:"high-wind-warning-1228",level:"warn",h:"High Wind Warning Monday, 10 a.m. to 10 p.m.",s:"The National Weather Service expects east winds of 25 to 35 mph Monday with gusts up to 60 mph, enough to bring down trees and power lines. Outages are likely; secure loose outdoor items and charge phones Sunday night.",u:"https://forecast.weather.gov/showsigwx.php?warnzone=MAZ016&warncounty=MAC021&firewxzone=MAZ016&local_place1=Quincy+MA&lat=42.2529&lon=-71.0023",src:"National Weather Service",until:"2026-12-28T22:00"},
 {id:"flood-watch-1228",level:"warn",h:"Flood and coastal flood watches Monday",s:"One to three inches of rain could fall Monday into early Tuesday, and Monday afternoon's high tide may bring shallow flooding to low-lying shoreline roads. Don't drive through standing water.",u:"https://forecast.weather.gov/showsigwx.php?warnzone=MAZ016&warncounty=MAC021&firewxzone=MAZ016&local_place1=Quincy+MA&lat=42.2529&lon=-71.0023",src:"National Weather Service",until:"2026-12-29T07:00"}
]};
