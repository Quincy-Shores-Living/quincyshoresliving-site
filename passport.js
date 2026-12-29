/* Shop Local Passport. Michael edits this file.
   Readers get a stamp at each stop by typing the stop's code word on the site or scanning its QR link.
   Code words are stored scrambled ("hash"), so readers can't look them up in this file.
   To add a stop or change a code word: open the site with ?passport-admin=1#passport, pick the stop id,
   type the code word, and copy the hash and QR link it gives you.
   Award levels are under "levels" below. sample:true shows a "sample" label. Dates are YYYY-MM-DD. */
window.QSL_PASSPORT={
title:"Shop Local Passport",
season:"Winter 2027",
start:"2027-01-04",
end:"2027-02-28",
/* Award levels, lowest first. req = what a reader must do to use the reward (shown on the Rewards page, #rewards).
   stamps:"all" = every stop. entries = extra drawing entries earned at that level
   (they add up: Explorer 1, Local 1+2=3, Shore Champion 1+2+5=8). Rewards are spent at participating stops. */
levels:[
 {id:"explorer",name:"Explorer",stamps:3,entries:1,reward:"$5 off a $25 purchase at any participating stop",req:"Spend at least $25 in one visit"},
 {id:"local",name:"Local",stamps:5,entries:2,reward:"$10 to spend at any participating stop",req:"No minimum purchase"},
 {id:"champion",name:"Shore Champion",stamps:"all",entries:5,reward:"$25 to spend at any participating stop, plus your name in the magazine's Shore Champions list",req:"No minimum purchase",magazine:true}
],
rewardsUseBy:"2027-03-30",
/* Staff PIN that marks a reward used at the counter, stored scrambled. Make a new one with the admin helper. Sample PIN: 1792 */
staffPinHash:"b5818ed04a903a314ae8c90d3487c444e4a7988262ea12fa436031480c3fed5b",
prize:"A $250 Shop Local gift basket from our passport partners",
intro:"Visit Quincy businesses this winter, collect a stamp at each one, and enter to win. At the counter, tap Scan QR code and point your phone at the passport sign, or ask for the code word.",
rules:[
 "Collect stamps to reach each level. Every level earns a reward and more chances in the grand prize drawing.",
 "Stamps are saved on the phone or computer you use, so use the same one each time.",
 "No purchase necessary to get a stamp or enter the drawing; just stop in and ask for the code word.",
 "One entry per person. The winner is drawn after the passport closes and contacted by email."
],
rewardRules:[
 "Use rewards in person at any participating passport business, one reward per visit. Show the reward screen at the counter before you pay.",
 "Rewards can't be used on alcohol, tobacco, vapes, cannabis, lottery tickets, gift cards, tax, tips or delivery apps, and can't be combined with other offers.",
 "No cash value. Not transferable. One set of rewards per person.",
 "Use rewards by the date shown on the reward screen."
],
stops:[
 {id:"harborlight",sample:true,name:"Harborlight Café",category:"Café",hood:"Wollaston",offer:"Free cookie with any coffee for passport holders",address:"000 Sample Ave, Quincy, MA 02170",hash:"3c2be996e390c50416f465e2d9db6eb75863244e2ee73f80c67d2d96f975d0ed"},
 {id:"granite",sample:true,name:"Granite Street Tavern",category:"Pub",hood:"Quincy Center",offer:"10% off food Monday to Thursday",address:"000 Sample St, Quincy, MA 02169",hash:"465ecffc7a48b69d2915e5e2a414a5508363014984b19288a5cac09c636c6969"},
 {id:"bayside",sample:true,name:"Bayside Bagel Co.",category:"Bakery",hood:"Squantum",offer:"Free schmear upgrade",address:"000 Sample Rd, Quincy, MA 02171",hash:"d58f644f6dc478b29eb04c2b142c559107de4a774d837364a50097673bf3372f"},
 {id:"seawall",sample:true,name:"Seawall Books & Gifts",category:"Shop",hood:"Houghs Neck",offer:"15% off one book",address:"000 Sample Way, Quincy, MA 02169",hash:"3008bbe1e45bd03c8e518722c910ab3f61481dc26176499641d6d002f95841a0"},
 {id:"pennshill",sample:true,name:"Penn's Hill Florist",category:"Florist",hood:"Penn's Hill",offer:"Free stem with any bouquet",address:"000 Sample Ln, Quincy, MA 02169",hash:"fdbf213415fee5d716d7101701481fe777369b7c266eae46355ee6d5f2e81b65"},
 {id:"shoreline",sample:true,name:"Shoreline Hardware",category:"Home & garden",hood:"North Quincy",offer:"$5 off a $25 purchase",address:"000 Sample Blvd, Quincy, MA 02171",hash:"5eac9f0be85ebf4d051332c609337e453035cf68f67c32a5f7da05f4a2ffd1a9"}
]
};
