// All content lives here. Prices are demo values per person.

// id, name, region, type, days, price, rating, best months, about, highlights, photo index order
const PLACES = [
  ["goa","Goa","India","Beach",4,14999,4.7,"Nov to Feb","Palm-lined beaches, old forts and slow evenings.","Beach shacks, Fort walk, Sunset cruise"],
  ["kerala","Kerala Backwaters","India","Nature",5,19999,4.8,"Sep to Mar","Houseboats gliding past coconut groves.","Houseboat night, Village canoe, Spice garden"],
  ["jaipur","Jaipur","India","Heritage",3,11999,4.6,"Oct to Mar","The pink city of palaces and bazaars.","Hawa Mahal, Amber Fort, Block printing"],
  ["ladakh","Ladakh","India","Mountain",7,32999,4.9,"Jun to Sep","High roads, blue lakes and monasteries.","Pangong lake, Nubra valley, Monastery morning"],
  ["hampi","Hampi","India","Heritage",3,9999,4.8,"Oct to Feb","Stone temples among giant boulders.","Stone chariot, Coracle ride, Sunrise hill"],
  ["andaman","Andaman","India","Beach",6,34999,4.8,"Oct to May","Clear water, white sand and quiet islands.","Snorkelling, Island hop, Light show"],
  ["varanasi","Varanasi","India","Heritage",3,10999,4.5,"Oct to Mar","Ghats, boats and the evening aarti on the Ganga.","Dawn boat, Ganga aarti, Old lanes"],
  ["munnar","Munnar","India","Nature",3,12999,4.7,"Sep to May","Rolling tea gardens wrapped in mist.","Tea factory, Viewpoint trek, Waterfalls"],
  ["udaipur","Udaipur","India","Heritage",3,13999,4.7,"Oct to Mar","Lake palaces and golden sunsets.","City Palace, Boat ride, Rooftop dinner"],
  ["bali","Bali","Asia","Beach",6,54999,4.8,"Apr to Oct","Lake temples, rice terraces and surf.","Temple tour, Rice walk, Surf lesson"],
  ["dubai","Dubai","Asia","City",5,62999,4.6,"Nov to Mar","Towers, desert safaris and big malls.","Sky deck, Desert safari, Marina walk"],
  ["kyoto","Kyoto","Asia","Heritage",6,129999,4.9,"Mar to May","Pagodas, tea houses and blossom season.","Pagoda walk, Tea ceremony, Bamboo grove"],
  ["maldives","Maldives","Asia","Beach",5,89999,4.9,"Nov to Apr","Overwater villas on turquoise lagoons.","Water villa, Reef snorkel, Sandbank lunch"],
  ["santorini","Santorini","Europe","Beach",6,139999,4.8,"May to Oct","White houses, blue domes and the Aegean.","Oia sunset, Boat tour, Old village walk"],
  ["swiss","Swiss Alps","Europe","Mountain",7,159999,4.9,"Jun to Sep","Green valleys below snowy peaks.","Scenic train, Cable car, Lake day"],
  ["paris","Paris","Europe","City",5,124999,4.7,"Apr to Jun","Art, cafes and the tower at dusk.","Eiffel visit, Museum day, River cruise"],
].map(([id,name,region,type,days,price,rating,best,about,highlights]) => ({ id,name,region,type,days,price,rating,best,about,highlights:highlights.split(", ") }));

const PACKAGES = [
  { id:"golden", name:"Royal India", places:["jaipur","udaipur","varanasi"], days:9, price:34999, img:"udaipur_1", tag:"Heritage" },
  { id:"south", name:"South Green Trail", places:["munnar","kerala","hampi"], days:10, price:38999, img:"munnar_1", tag:"Nature" },
  { id:"sea", name:"Island Hopper", places:["goa","andaman","maldives"], days:13, price:129999, img:"maldives_1", tag:"Beach" },
  { id:"europe", name:"Europe Highlights", places:["paris","swiss","santorini"], days:16, price:389999, img:"swiss_1", tag:"Grand tour" },
];

const EXPERIENCES = [
  { id:"balloon", name:"Balloon Flight", img:"balloon_0", price:8999, place:"jaipur", time:"1 hour", text:["Lift off at sunrise and drift over forts and fields.","Price includes pickup and a light breakfast in this demo."] },
  { id:"trek", name:"Guided Trek", img:"hike_0", price:2499, place:"munnar", time:"5 hours", text:["A guided walk through hills with a local leader.","Wear good shoes and carry water."] },
  { id:"houseboat", name:"Houseboat Night", img:"kerala_1", price:7999, place:"kerala", time:"Overnight", text:["Sleep on the water with a cook on board.","Meals are served as the boat moves past villages."] },
  { id:"aarti", name:"Evening Aarti Boat", img:"varanasi_3", price:999, place:"varanasi", time:"2 hours", text:["Watch the lamps from a wooden boat.","Arrive early for a good view."] },
];

const DEALS = [
  { id:"monsoon", name:"Monsoon Saver", off:15, img:"munnar_0", code:"RAIN15", place:"munnar" },
  { id:"beach", name:"Beach Week", off:20, img:"goa_1", code:"SAND20", place:"goa" },
  { id:"early", name:"Early Bird Ladakh", off:10, img:"ladakh_0", code:"PEAK10", place:"ladakh" },
];

const POSTS = [
  { id:"pack", title:"Pack light, travel far", img:"hike_1", text:["Lay everything out, then take a third away.","Roll soft clothes and keep chargers in one pouch.","Leave space for what you bring home."] },
  { id:"budget", title:"Planning a trip budget", img:"balloon_2", text:["Split it into travel, stay, food and activities.","Keep a tenth aside for surprises.","Booking early usually gives more choice."] },
  { id:"hills", title:"First time in high mountains", img:"ladakh_2", text:["Rest on the first day and drink water.","Climb gradually.","Ask a doctor before you go if you have health conditions."] },
];

const REVIEWS = [
  ["Aditi","Kerala Backwaters",5,"The houseboat evening was so calm."],
  ["Vivek","Ladakh",5,"Every turn looked like a postcard."],
  ["Priyanka","Bali",4,"Well paced, with free time built in."],
  ["Harsha","Hampi",5,"Sunrise from the hill was the best part."],
];

const FAQS = [
  ["Can I book a real trip here?","No. This is a demo site; bookings stay only in your browser."],
  ["Are prices final?","They are sample prices per person."],
  ["How does Compare work?","Pick up to three places and see them side by side."],
  ["How do I save a place?","Press Save trip on any destination."],
];
