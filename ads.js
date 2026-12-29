/* Website ad placements. Each slot shows an "Advertise here" placeholder until you add a sponsor.
   To sell a slot, fill in sponsor: {name, line, cta, url, img (optional image path), color (optional)}
   For a finished banner picture, use {name, url, banner:"photos/x.png", bannerPhone:"photos/x-phone.png" (optional), alt, width:300 (for box ads)} instead: the picture is the whole ad. */
window.QSL_ADS={
 "weather-presented":{label:"Weather presenting sponsor",size:"Presented-by spot in the forecast, every page",sponsor:null},
 "home-headline":{label:"Home headline box",size:"Small box · 280×140",sponsor:null},
 "home-leaderboard":{label:"Home page banner",size:"Full-width banner · 970×120",sponsor:null},
 "home-rect":{label:"Home page box",size:"Medium rectangle · 300×250",sponsor:{name:"SAH Design, LLC",alt:"SAH Design, LLC: architecture, design, drafting and existing conditions. Design services from conceptual to construction documents. (508) 988-0358, sahdesignllc@gmail.com.",url:"mailto:sahdesignllc@gmail.com",banner:"photos/ad-sah-design.png",width:300}},
 "home-midbanner":{label:"Home page bottom banner",size:"Full-width banner · 970×120",sponsor:{name:"WJ Plumbing Co",alt:"WJ Plumbing Co: 24-hour emergency plumbing services. Request your free estimate today, 508-507-8946. MA Lic 32391, LSRC Lic# LR000781.",url:"https://www.wjplumbingco.com/",banner:"photos/ad-wj-plumbing.png",bannerPhone:"photos/ad-wj-plumbing-phone.png"}},
 "home-weekend":{label:"This weekend in Quincy sponsor",size:"Presented-by line in the weekend box on the Today page",sponsor:null},
 "news-infeed":{label:"News in-feed",size:"Native card between stories",sponsor:{name:"Handyman on Wheels",alt:"Handyman on Wheels, South Shore, MA: the South Shore's trusted handyman. Licensed and insured home repair and maintenance, repairs, installs and small jobs, Quincy to Plymouth. Call or text (774) 719-4398, handymanonwheels.co.",url:"https://handymanonwheels.co/",banner:"photos/ad-handyman-on-wheels.png"}},
 "news-bottom":{label:"News page banner",size:"Full-width banner · 970×120",sponsor:null},
 "guides-box":{label:"Guides page box",size:"Medium rectangle · 300×250",sponsor:null},
 "guides-eat":{label:"Where to Eat & Drink sponsor",size:"Category banner",sponsor:null},
 "guides-specials":{label:"3 on the Shore sponsor",size:"Category banner",sponsor:null},
 "guides-services":{label:"Local Services sponsor",size:"Category banner",sponsor:null},
 "guides-city":{label:"City Info sponsor",size:"Category banner",sponsor:null},
 "guides-passport":{label:"Shop Local Passport presenting sponsor",size:"Category banner on the passport page",sponsor:null},
 "events-presented":{label:"Events calendar presenting sponsor",size:"Presented-by strip",sponsor:null},
 "events-infeed":{label:"Events in-feed",size:"Native card in the calendar",sponsor:null},
 "sports-presented":{label:"Scoreboard presenting sponsor",size:"Presented-by strip",sponsor:null},
 "sports-rect":{label:"Sports page box",size:"Medium rectangle · 300×250",sponsor:null},
 "local-tides":{label:"Tides presenting sponsor",size:"Presented-by box beside the tide table",sponsor:null},
 /* The Real Estate Report sponsor can also carry: agent (name), headline, body, phone */
 "local-realestate":{label:"Quincy Real Estate Report presenting sponsor",size:"Sponsor panel with agent photo and offer, under recent sales",sponsor:null},
 "feature-banner":{label:"Feature article banner",size:"Full-width banner · 970×120",sponsor:null},
 "spotlight-banner":{label:"Spotlight interview banner",size:"Full-width banner · 970×120",sponsor:null},
 "citizen-banner":{label:"Citizen Spotlight banner",size:"Full-width banner · 970×120",sponsor:null},
 "magazine-banner":{label:"Magazine page banner",size:"Full-width banner · 970×120",sponsor:null},
 "contests-banner":{label:"Contests page banner",size:"Full-width banner · 970×120",sponsor:null}
};
