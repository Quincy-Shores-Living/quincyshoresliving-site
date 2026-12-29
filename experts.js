/* Expert Contributors. Michael edits this file.
   Two pages carry expert articles: the Real Estate page and the Local Services guide.
   Each page has two slots that take turns: slot A shows in odd months (Jan, Mar, May, Jul, Sep, Nov),
   slot B in even months (Feb, Apr, Jun, Aug, Oct, Dec). Each expert appears every other month.
   expert:null shows an "open spot" card. sample:true shows a "sample" label.
   photo = path in photos/ (square, at least 400 px), or "" for initials. url = their website, or "".
   body = one entry per paragraph; the first paragraph shows, the rest open with "Read the full article".
   To preview another month, add ?expmonth=3 (any month number) to the address. */
window.QSL_EXPERTS={
realestate:{
 heading:"Ask a Real Estate Expert",
 category:"real estate",
 slots:[
  {months:"odd", expert:{
   sample:true, name:"Jordan Ellis", role:"Realtor", business:"Bayside Hearth Realty", photo:"", url:"",
   bio:"Jordan has helped Quincy families buy and sell homes from Squantum to Houghs Neck.",
   title:"Five things to check before you list your Quincy home this spring",
   body:[
    "Spring buyers start looking in late winter, so the work you do in February and March shows up in your sale price in April and May.",
    "Walk your home the way a buyer will. Start at the curb: clear walkways, a working porch light and a clean front door make the first photo.",
    "Fix the small things inspectors note: dripping faucets, sticking doors, missing outlet covers and cracked caulk around tubs. Each is minor, but a long list worries buyers.",
    "Gather your paperwork early: utility costs for the past year, dates of roof, boiler and window work, and any permits. Buyers trust a seller who can answer quickly.",
    "Finally, look at what similar homes on your street actually sold for, not what they were listed at. The recent sales list on this page is a good place to start."
   ]}},
  {months:"even", expert:null}
 ]
},
services:{
 heading:"Ask a Local Pro",
 category:"home and local services",
 slots:[
  {months:"odd", expert:{
   sample:true, name:"Dana Morales", role:"Licensed plumber", business:"Shoreline Plumbing & Heating", photo:"", url:"",
   bio:"Dana has kept Quincy homes warm and dry through more than twenty winters.",
   title:"How to keep your pipes from freezing in a cold snap",
   body:[
    "Most frozen pipes run along outside walls, in crawl spaces or under kitchen and bathroom sinks. A few simple steps protect them when the temperature drops into the teens.",
    "Open the cabinet doors under sinks on outside walls so warm room air can reach the pipes.",
    "On the coldest nights, let a thin trickle of water run from the faucet farthest from where water enters your home. Moving water is much slower to freeze.",
    "Keep the heat at 55 degrees or higher, even when you're away, and disconnect garden hoses from outdoor spigots.",
    "If a faucet only trickles when you turn it on, a pipe may already be freezing. Keep the faucet open, warm the pipe with a hair dryer, never an open flame, and call a licensed plumber if you can't find the cold spot."
   ]}},
  {months:"even", expert:null}
 ]
}
};
