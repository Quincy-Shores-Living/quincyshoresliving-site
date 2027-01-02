/* On the Water page (surf and fishing). Michael edits this file; the daily update leaves it alone.
   Conditions load live from the National Weather Service and NOAA. This file holds the fishing rules, spots and links.
   open: date ranges ["MM-DD","MM-DD",limit] when a fish may be kept. CHECK THE RULES EACH SPRING at rulesUrl. */
window.QSL_WATER={
checked:"January 2, 2027",
rulesYear:"2026",
rulesUrl:"https://www.mass.gov/info-details/recreational-saltwater-fishing-regulations",
fish:[
 {n:"Striped bass",size:"28\" to under 31\"",open:[["01-01","12-31","1"]],note:"Circle hooks with natural bait; no gaffs"},
 {n:"Bluefish",size:"No minimum",open:[["01-01","12-31","5"]],note:""},
 {n:"Winter flounder",size:"12\"",open:[["01-01","12-31","8"]],note:""},
 {n:"Mackerel",size:"No minimum",open:[["01-01","12-31","25"]],note:""},
 {n:"Fluke (summer flounder)",size:"16.5\"",open:[["05-24","09-23","5"]],note:"Limits shown are for fishing from shore"},
 {n:"Black sea bass",size:"16\"",open:[["05-16","08-31","4"],["09-01","10-14","2"]],note:""},
 {n:"Scup",size:"9.5\"",open:[["05-01","12-31","30"]],note:"From shore; 11\" from a private boat"},
 {n:"Tautog",size:"16\"",open:[["04-01","05-31","3"],["06-01","07-31","1"],["08-01","10-14","3"],["10-15","12-31","5"]],note:"Only one fish over 21\""},
 {n:"Cod",size:"23\"",open:[["09-01","10-31","1"]],note:""},
 {n:"Haddock",size:"17\"",open:[["04-01","12-31","15"],["01-01","02-28","15"]],note:""}
],
spots:[
 {n:"Neponset Landing Park",a:"2 Hancock St, North Quincy",tag:"Fishing pier",p:"A wooden fishing pier on the Neponset River, open dawn to dusk. Limited parking under the Neponset Avenue Bridge.",u:"https://www.nsrwa.org/listing/neponset-landing/"},
 {n:"Quincy RiverWalk",a:"Neponset River to Squantum Point",tag:"Shore fishing",p:"Fishing is allowed along this two-mile shoreline path, with a natural canoe and kayak launch off Commander Shea Blvd.",u:"https://neponset.org/quincy-riverwalk/"},
 {n:"Houghs Neck Maritime Center",a:"137 Bay View Ave, Houghs Neck",tag:"Boat ramp",p:"A free public ramp with free trailer parking. It is usable about two hours either side of high tide, so plan around the tide.",u:"https://discoverquincy.com/sports-and-rec/houghs-neck-maritime-center-public-landing/"}
],
links:[
 {n:"Boston Harbor marine forecast",s:"National Weather Service",u:"https://forecast.weather.gov/shmrn.php?mz=anz230"},
 {n:"Boston buoy 44013",s:"Waves, wind and water temperature",u:"https://www.ndbc.noaa.gov/station_page.php?station=44013"},
 {n:"Saltwater fishing permits",s:"Who needs one and how to buy it",u:"https://www.mass.gov/info-details/who-needs-a-recreational-saltwater-fishing-permit"},
 {n:"Eating your catch safely",s:"State fish advisories",u:"https://www.mass.gov/info-details/eating-fish-safely-in-massachusetts"}
]};
