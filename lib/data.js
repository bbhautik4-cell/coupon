export const CATEGORIES = [
  { slug: "all",         label: "All Deals",     icon: "🛍️" },
  { slug: "electronics", label: "Electronics",   icon: "📱" },
  { slug: "fashion",     label: "Fashion",       icon: "👗" },
  { slug: "home",        label: "Home & Kitchen",icon: "🏠" },
  { slug: "beauty",      label: "Beauty",        icon: "💄" },
  { slug: "sports",      label: "Sports",        icon: "🏋️" },
  { slug: "books",       label: "Books",         icon: "📚" },
  { slug: "toys",        label: "Toys & Games",  icon: "🎮" },
  { slug: "grocery",     label: "Grocery",       icon: "🛒" },
  { slug: "automotive",  label: "Automotive",    icon: "🚗" },
  { slug: "health",      label: "Health",        icon: "💊" },
];

export const MOCK_DEALS = [
  { asin:"B09G3HRMVB", title:"boAt Rockerz 450 Bluetooth Headphone with Mic, Upto 15 Hours Playback", price:"₹1,299", originalPrice:"₹3,990", discount:"67% off", image:"https://m.media-amazon.com/images/I/61FsDKQBaQL._SL1500_.jpg", category:"electronics", market:"IN", couponCode:"BOAT67", fetchedAt:Date.now()-1000*60*5, url:"https://www.amazon.in/dp/B09G3HRMVB?tag=placeholder-21", badge:"hot" },
  { asin:"B08N5LNQCX", title:"Samsung 80 cm (32 inches) HD Ready Smart LED TV", price:"₹14,990", originalPrice:"₹28,900", discount:"48% off", image:"https://m.media-amazon.com/images/I/71T6Os9IXWL._SL1500_.jpg", category:"electronics", market:"IN", couponCode:null, fetchedAt:Date.now()-1000*60*10, url:"https://www.amazon.in/dp/B08N5LNQCX?tag=placeholder-21", badge:"hot" },
  { asin:"B07DJGX4MK", title:"Instant Pot Duo 7-in-1 Electric Pressure Cooker", price:"$59.99", originalPrice:"$99.99", discount:"40% off", image:"https://m.media-amazon.com/images/I/71V1TQrGgFL._SL1500_.jpg", category:"home", market:"US", couponCode:"SAVE40", fetchedAt:Date.now()-1000*60*15, url:"https://www.amazon.com/dp/B07DJGX4MK?tag=placeholder-20", badge:"new" },
  { asin:"B09B8YWXDF", title:"Maybelline New York Fit Me Matte+Poreless Liquid Foundation", price:"₹299", originalPrice:"₹599", discount:"50% off", image:"https://m.media-amazon.com/images/I/61nBrNkVxzL._SL1500_.jpg", category:"beauty", market:"IN", couponCode:"BEAUTY50", fetchedAt:Date.now()-1000*60*20, url:"https://www.amazon.in/dp/B09B8YWXDF?tag=placeholder-21", badge:"hot" },
  { asin:"B08L5NP6NG", title:"Nike Men's Downshifter 11 Running Shoe", price:"$45.00", originalPrice:"$75.00", discount:"40% off", image:"https://m.media-amazon.com/images/I/61F9vLGTZpL._SL1500_.jpg", category:"fashion", market:"US", couponCode:null, fetchedAt:Date.now()-1000*60*25, url:"https://www.amazon.com/dp/B08L5NP6NG?tag=placeholder-20", badge:"new" },
  { asin:"B07XJ8C8F5", title:"Prestige Iris 750 W Mixer Grinder with 3 Stainless Steel Jar", price:"₹2,195", originalPrice:"₹4,995", discount:"56% off", image:"https://m.media-amazon.com/images/I/51XxEjqHMGL._SL1500_.jpg", category:"home", market:"IN", couponCode:null, fetchedAt:Date.now()-1000*60*30, url:"https://www.amazon.in/dp/B07XJ8C8F5?tag=placeholder-21", badge:"hot" },
  { asin:"B09BXGYFMZ", title:"Fitbit Charge 5 Advanced Fitness & Health Tracker", price:"$99.95", originalPrice:"$179.95", discount:"44% off", image:"https://m.media-amazon.com/images/I/61xaQ5FSMSL._SL1500_.jpg", category:"electronics", market:"US", couponCode:"FIT44", fetchedAt:Date.now()-1000*60*35, url:"https://www.amazon.com/dp/B09BXGYFMZ?tag=placeholder-20", badge:"new" },
  { asin:"B097G4WNFQ", title:"Adidas Men's Tiro 21 Track Pants", price:"₹999", originalPrice:"₹2,499", discount:"60% off", image:"https://m.media-amazon.com/images/I/61jF2sIJOOL._SL1500_.jpg", category:"fashion", market:"IN", couponCode:"ADIDAS60", fetchedAt:Date.now()-1000*60*40, url:"https://www.amazon.in/dp/B097G4WNFQ?tag=placeholder-21", badge:"hot" },
  { asin:"B08DFPV5HL", title:"Kindle Paperwhite (8 GB) – Now with a 6.8 display", price:"$99.99", originalPrice:"$139.99", discount:"29% off", image:"https://m.media-amazon.com/images/I/61FAVnEIScL._SL1500_.jpg", category:"books", market:"US", couponCode:null, fetchedAt:Date.now()-1000*60*50, url:"https://www.amazon.com/dp/B08DFPV5HL?tag=placeholder-20", badge:"" },
  { asin:"B08CFSZLQ4", title:"Lego Technic Bugatti Chiron 42083 Building Kit", price:"₹17,999", originalPrice:"₹24,999", discount:"28% off", image:"https://m.media-amazon.com/images/I/81gkO3IaFpL._SL1500_.jpg", category:"toys", market:"IN", couponCode:null, fetchedAt:Date.now()-1000*60*55, url:"https://www.amazon.in/dp/B08CFSZLQ4?tag=placeholder-21", badge:"" },
  { asin:"B07PVCVBN7", title:"Dyson V11 Torque Drive Cordless Vacuum Cleaner", price:"$449.99", originalPrice:"$699.99", discount:"36% off", image:"https://m.media-amazon.com/images/I/61C78l5KPRL._SL1500_.jpg", category:"home", market:"US", couponCode:"DYSON36", fetchedAt:Date.now()-1000*60*60, url:"https://www.amazon.com/dp/B07PVCVBN7?tag=placeholder-20", badge:"" },
  { asin:"B09HWRGSKC", title:"Himalaya Herbals Purifying Neem Face Wash, 200ml", price:"₹125", originalPrice:"₹175", discount:"29% off", image:"https://m.media-amazon.com/images/I/51u5xAWbVAL._SL1500_.jpg", category:"beauty", market:"IN", couponCode:null, fetchedAt:Date.now()-1000*60*65, url:"https://www.amazon.in/dp/B09HWRGSKC?tag=placeholder-21", badge:"" },
];

export const EXPIRED_DEALS = [
  { asin:"EXP001", title:"Apple AirPods Pro (2nd Generation)", price:"₹19,900", originalPrice:"₹26,900", discount:"26% off", image:"https://m.media-amazon.com/images/I/61f1YfTkTDL._SL1500_.jpg", category:"electronics", market:"IN", couponCode:"APPLE26", expiredAt: Date.now()-1000*60*60*5, url:"#" },
  { asin:"EXP002", title:"Beats Studio3 Wireless Noise Cancelling Headphones", price:"$169.95", originalPrice:"$349.95", discount:"51% off", image:"https://m.media-amazon.com/images/I/71bqFRSBIML._SL1500_.jpg", category:"electronics", market:"US", couponCode:"BEATS51", expiredAt: Date.now()-1000*60*60*8, url:"#" },
  { asin:"EXP003", title:"Philips Sonicare ProtectiveClean 6100 Electric Toothbrush", price:"$89.99", originalPrice:"$149.99", discount:"40% off", image:"https://m.media-amazon.com/images/I/41YifFqs+kL._SL1500_.jpg", category:"health", market:"US", couponCode:null, expiredAt: Date.now()-1000*60*60*12, url:"#" },
];
