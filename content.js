// Everything here is a pair: [English, বাংলা]
const SCENES=[["Haor","হাওর"],["Kusti","কুস্তি"],["Tanguar","টাঙ্গুয়া"],["Niladri","নীলাদ্রি"],["Jadukata","যাদুকাটা"],["Shimul Bagan","শিমুল বাগান"],["Bridge","সেতু"],["Songs","গান"],["Onward","সামনে"]];

const ROUNDS=[
 [["Fonar khela","ফনার খেলা"],["The open round. Newer wrestlers go first and the crowd warms up.","উন্মুক্ত পর্ব। নতুন কুস্তিগিররা আগে নামেন, মাঠ গরম হয়।"]],
 [["Sani daga","সানি দাগা"],["The second-best of each village, picked from the first round.","প্রথম পর্ব থেকে বাছাই করা, দুই গ্রামের দ্বিতীয় সেরারা।"]],
 [["Dagar khela","দাগার খেলা"],["The final. The top mal meet, the field goes quiet, and the day is decided.","চূড়ান্ত পর্ব। সেরা মালরা মুখোমুখি, মাঠ নিশ্চুপ, এখানেই জয়-পরাজয়।"]]];
const WORDS=[
 [["Mal","মাল"],["A wrestler. The best are “dagar mal”.","কুস্তিগির। সেরাদের বলে “দাগার মাল”।"]],
 [["Thola","থলা"],["The field where they wrestle.","যে মাঠে খেলা হয়।"]],
 [["Amin","আমীন"],["The judge, usually a famous wrestler of earlier years.","বিচারক, সাধারণত আগের দিনের নামকরা কুস্তিগির।"]],
 [["Hair","হাইর"],["The rhymed chant a village sings on the way to the match and, if it wins, all the way home.","ছড়ার মতো গান, গাইতে গাইতে গ্রামের মানুষ খেলায় যায়, আর জিতলে গেয়েই ঘরে ফেরে।"]],
 [["Pyach","প্যাছ"],["A hold or throw. Some have names: baima, aukra, balla, ghari mochka, bostatan.","হারানোর কৌশল। যেমন বাইমা, আউকরা, বাল্লা, ঘারি মোছকা, বস্তাটান।"]]];


const SINGERS=[
 {n:["Hason Raja","হাছন রাজা"],y:["1854 to 1922","১৮৫৪–১৯২২"],at:[26,74],
  t:["A landlord born at Teghoria, by the Surma, who gave away much of his land and wrote mystic songs about how little of the world we keep. Rabindranath Tagore quoted him in his lectures. Touch another star.","সুরমার পাড়ে তেঘরিয়ায় জন্ম নেওয়া জমিদার। অনেক জমি দান করে দিয়েছেন, আর লিখেছেন সংসারের অনিত্যতা নিয়ে মরমি গান। রবীন্দ্রনাথও তাঁর কথা উদ্ধৃত করেছেন। আরেকটি তারা ছুঁয়ে দেখুন।"]},
 {n:["Radharaman Dutta","রাধারমণ দত্ত"],y:["1833 to 1915","১৮৩৩–১৯১৫"],at:[47,51],
  t:["From Keshabpur in Jagannathpur, credited with more than 2,000 songs. He is called the father of dhamail, the circle dance still sung at weddings.","জগন্নাথপুরের কেশবপুরের সন্তান, দুই হাজারের বেশি গানের রচয়িতা। তাঁকে বলা হয় ধামাইল গানের জনক, বিয়েবাড়িতে আজও যে গান গোল হয়ে নেচে গাওয়া হয়।"]},
 {n:["Shah Abdul Karim","শাহ আবদুল করিম"],y:["1916 to 2009","১৯১৬–২০০৯"],at:[66,30],
  t:["A farmer from Derai who became the “Baul emperor”. He wrote over 1,600 songs, lived at Ujan Dhol and received the Ekushey Padak in 2001.","দিরাইয়ের কৃষক, যিনি হয়ে উঠলেন বাউল সম্রাট। লিখেছেন ১,৬০০-র বেশি গান। থাকতেন উজানধল গ্রামে, একুশে পদক পান ২০০১ সালে।"]},
 {n:["Durbin Shah","দুর্বিন শাহ"],y:["Born 1920","জন্ম ১৯২০"],at:[80,10],
  t:["Born at Nowarai in Chhatak, just north of the Surma, he wrote Sufi songs, still sung wherever bauls gather in Sylhet.","ছাতকের নোয়ারাই গ্রামে, সুরমার উত্তর পাড়ে জন্ম। লিখেছেন সুফি ধারার গান। সিলেটের বাউল আসরে আজও তাঁর গান গাওয়া হয়।"]}];

// x, y are map units, produced from latitude and longitude
const PLACES=[
 {n:["Tanguar Haor","টাঙ্গুয়ার হাওর"],p:[148,97],img:"houseboat",cut:1,
  t:["About 100 km² of open water, reed beds and 46 villages. The Ramsar listing counts 208 kinds of birds, 98 of them migratory, and at least 135 kinds of fish.","প্রায় ১০০ বর্গকিলোমিটার জুড়ে জল, নলবন আর ৪৬টি গ্রাম। রামসারের হিসাবে এখানে ২০৮ প্রজাতির পাখি, যার ৯৮টি পরিযায়ী, আর অন্তত ১৩৫ প্রজাতির মাছ।"],
  w:["June to October for water, December to February for birds","জলের জন্য জুন–অক্টোবর, পাখির জন্য ডিসেম্বর–ফেব্রুয়ারি"],h:["By boat from Tahirpur","তাহিরপুর থেকে নৌকায়"]},
 {n:["Niladri Lake","নীলাদ্রি লেক"],p:[252,44],img:"niladri",
  t:["Limestone digging began here in 1940 and stopped for good in 1996. The flooded pit is now Shaheed Siraj Lake, named after Sirajul Islam, Bir Bikram.","১৯৪০ সালে এখানে চুনাপাথর তোলা শুরু হয়, একেবারে বন্ধ হয় ১৯৯৬ সালে। জলভরা সেই খনিই আজকের শহীদ সিরাজ লেক, শহীদ সিরাজুল ইসলাম বীর বিক্রমের নামে।"],
  w:["All year, greenest in the rains","সারা বছর, বর্ষায় সবচেয়ে সবুজ"],h:["At Tekerghat, by boat or motorbike","টেকেরঘাটে, নৌকা বা মোটরসাইকেলে"]},
 {n:["Barik Tila","বারেক টিলা"],p:[338,36],img:"jadukata",
  t:["A green hillock about 150 feet high, right on the Indian border. The Jadukata and its sandbanks spread out below.","প্রায় ১৫০ ফুট উঁচু সবুজ টিলা, একেবারে ভারত সীমান্তে। নিচে ছড়িয়ে আছে যাদুকাটা আর তার বালুচর।"],
  w:["October to March for clear views","পরিষ্কার দৃশ্যের জন্য অক্টোবর–মার্চ"],h:["Across the Jadukata from Laurergarh","লাউড়ের গড় থেকে যাদুকাটা পেরিয়ে"]},
 {n:["Shimul Bagan","শিমুল বাগান"],p:[331,68],img:"shimul-red",
  t:["Around 3,000 silk-cotton trees at Manigaon, planted from 2002 by Zainal Abedin, a local businessman and former union chairman.","মানিগাঁও গ্রামে প্রায় তিন হাজার শিমুল গাছ। ২০০২ সালে লাগানো শুরু করেন ব্যবসায়ী ও সাবেক ইউপি চেয়ারম্যান জয়নাল আবেদীন।"],
  w:["February and March, when it flowers","ফেব্রুয়ারি–মার্চ, ফুল ফোটার সময়"],h:["Beside the Jadukata, close to Barik Tila","যাদুকাটার পাশে, বারেক টিলার কাছে"]},
 {n:["Hason Raja Museum","হাছন রাজা জাদুঘর"],p:[462,186],img:"boat",cut:1,stand:1,
  t:["The poet's own house at Teghoria, beside the Surma in Sunamganj town, kept as a museum of his life.","সুনামগঞ্জ শহরে সুরমার পাড়ে তেঘরিয়ায় কবির নিজের বাড়ি, এখন তাঁর স্মৃতির জাদুঘর।"],
  w:["All year. Ask locally for opening hours","সারা বছর। খোলার সময় স্থানীয়ভাবে জেনে নিন"],h:["In town, by rickshaw","শহরের ভেতরে, রিকশায়"]},
 {n:["Abduz Zahur Bridge","আব্দুজ জহুর সেতু"],p:[486,160],draw:1,
  t:["Begun in 2005–06 and delayed for years, this steel-truss bridge over the Surma was designed at 402 metres. It opened the road to the haor upazilas.","২০০৫–০৬ অর্থবছরে কাজ শুরু, শেষ হতে লেগেছে বহু বছর। সুরমার ওপর স্টিল ট্রাসের এই সেতুর নকশায় দৈর্ঘ্য ৪০২ মিটার। হাওরের উপজেলাগুলোর সড়কপথ খুলেছে এটিই।"],
  w:["Late afternoon, for the river light","বিকেলে, নদীর আলো দেখতে"],h:["On the edge of Sunamganj town","সুনামগঞ্জ শহরের প্রান্তে"]},
 {n:["Pagla Jame Mosque","পাগলা জামে মসজিদ"],p:[520,331],img:"fishers",cut:1,stand:1,
  t:["A grand mosque at Raypur village, also called Raypur Boro Mosque, dated to 1941.","রায়পুর গ্রামের দৃষ্টিনন্দন মসজিদ, রায়পুর বড় মসজিদ নামেও পরিচিত। সময়কাল ১৯৪১।"],
  w:["Outside prayer times","নামাজের সময় বাদে"],h:["At Pagla, on the Sylhet road","পাগলায়, সিলেট সড়কের পাশে"]},
 {n:["Karim's Derai","করিমের দিরাই"],p:[438,478],img:"karim",
  t:["Shah Abdul Karim lived, farmed and wrote at Ujan Dhol village in Derai.","দিরাইয়ের উজানধল গ্রামে থাকতেন, চাষ করতেন আর গান লিখতেন শাহ আবদুল করিম।"],
  w:["All year","সারা বছর"],h:["By road to Derai, then on to Ujan Dhol","সড়কপথে দিরাই, সেখান থেকে উজানধল"]}];

const MON=[["Jan","জানু"],["Feb","ফেব"],["Mar","মার্চ"],["Apr","এপ্রিল"],["May","মে"],["Jun","জুন"],["Jul","জুলাই"],["Aug","আগস্ট"],["Sep","সেপ্টে"],["Oct","অক্টো"],["Nov","নভে"],["Dec","ডিসে"]];
// level: 0 dry to 1 full. land: field colour
const SEASONS={
 birds:{l:["Bird season","পাখির মৌসুম"],t:["The water shrinks into beels and flocks gather on them. Mornings are cold and misty. Farmers plant boro rice on the open land.","পানি কমে বিলে জমে, আর সেখানে নামে পাখির ঝাঁক। সকাল কুয়াশায় ঢাকা। জেগে ওঠা জমিতে বোরো ধান রোপণ চলে।"],c:"#7fae3a"},
 red:{l:["Shimul in flower","শিমুল ফোটার সময়"],t:["Shimul Bagan turns red. The Jadukata runs low and clear between wide sandbanks, and most roads are dry.","শিমুল বাগান লাল হয়ে ওঠে। যাদুকাটার জল কমে স্বচ্ছ, দুপাশে চওড়া বালুচর। বেশির ভাগ রাস্তা শুকনো।"],c:"#8cc02f"},
 gold:{l:["Boro harvest","বোরো ধান কাটা"],t:["The whole haor bed is ripe rice, and everyone races to bring it in before flash floods come down from the hills. Watch the weather.","হাওরজুড়ে পাকা ধান। পাহাড়ি ঢল নামার আগেই ঘরে তোলার তাড়া। আবহাওয়ার খবর রাখুন।"],c:"#e8a713"},
 rise:{l:["The water returns","পানি ফিরে আসে"],t:["Rivers spill into the haors and villages begin to turn into islands. Heavy rain can cut roads.","নদী উপচে হাওর ভরে, গ্রামগুলো দ্বীপ হতে শুরু করে। ভারী বৃষ্টিতে রাস্তা বন্ধ হতে পারে।"],c:"#b98f1c"},
 full:{l:["High water","ভরা হাওর"],t:["The best months for a boat. Trees stand in the water and the hills are green. Afternoon winds raise real waves, so start early.","নৌকায় ঘোরার সেরা সময়। গাছ দাঁড়িয়ে থাকে জলে, পাহাড় সবুজ। বিকেলে হাওয়ায় বড় ঢেউ ওঠে, তাই সকালেই রওনা দিন।"],c:"#b98f1c"},
 fall:{l:["Clear skies","পরিষ্কার আকাশ"],t:["The rain eases, the hills come into sharp view and there is still enough water for boats.","বৃষ্টি কমে, পাহাড় স্পষ্ট দেখা যায়, নৌকা চলার মতো পানিও থাকে।"],c:"#a8952b"}};
const YEAR=[["birds",.14],["red",.1],["red",.06],["gold",.05],["rise",.3],["rise",.62],["full",.86],["full",.92],["full",.84],["fall",.64],["fall",.36],["birds",.2]];

const HISTORY=[
 [["7th century","৭ম শতক"],["The kingdom of Laur is said to cover today's Sunamganj, with parts of Habiganj and Mymensingh.","ধারণা করা হয়, আজকের সুনামগঞ্জ এবং হবিগঞ্জ ও ময়মনসিংহের কিছু অংশ নিয়ে ছিল লাউড় রাজ্য।"]],
 [["1303","১৩০৩"],["Shah Jalal's campaign takes Sylhet. His companion Shah Kamal settles at Shaharpara.","শাহজালালের সিলেট বিজয়। তাঁর সঙ্গী শাহ কামাল শাহারপাড়ায় বসতি গড়েন।"]],
 [["1744","১৭৪৪"],["Laur is burnt in a Khasi raid and many families move to Baniachong. A fort built later survives as ruins.","খাসিয়া আক্রমণে লাউড় পুড়ে যায়, অনেকে চলে যান বানিয়াচংয়ে। পরে গড়া দুর্গের ধ্বংসাবশেষ আজও আছে।"]],
 [["1897","১৮৯৭"],["The great Assam earthquake wrecks homes across the region, Hason Raja's among them.","আসামের মহাভূমিকম্পে গোটা অঞ্চলের ঘরবাড়ি ভাঙে, হাছন রাজার বাড়িও।"]],
 [["1971","১৯৭১"],["Tekerghat is a base for freedom fighters. On 31 August, 126 people are killed at Sreeramshi in Jagannathpur.","টেকেরঘাট ছিল মুক্তিযোদ্ধাদের ঘাঁটি। ৩১ আগস্ট জগন্নাথপুরের শ্রীরামসিতে ১২৬ জনকে হত্যা করা হয়।"]],
 [["1984 to 2000","১৯৮৪–২০০০"],["Sunamganj becomes a district in 1984. Tanguar Haor is declared an Ecologically Critical Area in 1999 and a Ramsar site in 2000.","১৯৮৪ সালে সুনামগঞ্জ জেলা হয়। টাঙ্গুয়ার হাওর ১৯৯৯ সালে প্রতিবেশগত সংকটাপন্ন এলাকা, ২০০০ সালে রামসার সাইট।"]]];

const FOLK=[
 [["Baul and mystic song","বাউল ও মরমি গান"],["Hason Raja, Radharaman and Shah Abdul Karim all came from here. Listen for the dotara, the ektara and a boatman's sense of time.","হাছন রাজা, রাধারমণ, শাহ আবদুল করিম, সবাই এই মাটির। দোতারা, একতারা আর মাঝির সুরে কান পাতুন।"]],
 [["Dhamail","ধামাইল"],["Women circle, clap and sing together at weddings, often to Radharaman's songs.","বিয়েবাড়িতে মেয়েরা গোল হয়ে হাততালি দিয়ে একসঙ্গে গান করেন, প্রায়ই রাধারমণের গান।"]],
 [["Nouka baich","নৌকা বাইচ"],["When the water is high, villages crew long racing boats and row to the beat of a song.","ভরা বর্ষায় গ্রামের মানুষ লম্বা বাইচের নৌকা নামান, গানের তালে বৈঠা চলে।"]]];

const SOURCES=[["Banglapedia: Sunamganj District","https://en.banglapedia.org/index.php/Sunamganj_District"],["Wikipedia: Sunamganj District","https://en.wikipedia.org/wiki/Sunamganj_District"],["Ramsar: Tanguar Haor","https://rsis.ramsar.org/ris/1031"],["Wikipedia: Tanguar Haor","https://en.wikipedia.org/wiki/Tanguar_Haor"],["Wikipedia: Hason Raja","https://en.wikipedia.org/wiki/Hason_Raja"],["Wikipedia: Radharaman Dutta","https://en.wikipedia.org/wiki/Radharaman_Dutta"],["Wikipedia: Shah Abdul Karim","https://en.wikipedia.org/wiki/Shah_Abdul_Karim"],["Wikipedia: Laur Kingdom","https://en.wikipedia.org/wiki/Laur_Kingdom"],["উইকিপিডিয়া: শহীদ সিরাজ লেক","https://bn.wikipedia.org/wiki/শহীদ_সিরাজ_লেক"],["উইকিপিডিয়া: শিমুল বাগান","https://bn.wikipedia.org/wiki/শিমুল_বাগান"],["The Daily Star: places in Sunamganj","https://www.thedailystar.net/node/3135696"],["The Daily Star: the Surma bridge","https://www.thedailystar.net/8-years-over-much-needed-bridge-on-surma-yet-to-be-complete-42375"],["ডেইলি স্টার: ঐতিহ্যময় কুস্তি","https://bangla.thedailystar.net/sports/news-522816"],["শামস শামীম: কুস্তি খেইড় (২০০৮)","https://m.somewhereinblog.net/mobile/blog/shamsshamimblog/28858236"],["সুনামগঞ্জের ডাক: গৌরারংয়ের কুস্তি (২০২৬)","https://sunamganjerdak.com/archives/5078"],["গ্রামের কাগজ: কুস্তি টুর্নামেন্ট (২০২৬)","https://www.gramerkagoj.com/sports/318804"],["সুনামকণ্ঠ: জামালগঞ্জে ভাইয়াপি কুস্তি (২০২৫)","https://sunamkantha.com/post/print/7782"],["Prothom Alo: houseboat notice, June 2025","https://en.prothomalo.com/environment/kesya6ddll"],["Boundaries: geoBoundaries","https://www.geoboundaries.org"],["Place positions: OpenStreetMap contributors","https://www.openstreetmap.org/copyright"]];

const CREDITS=[["Tanguar haor , shunamgonj.Bangladesh 2", "Asikul Islam Himel", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tanguar_haor_,_shunamgonj.Bangladesh_2.jpg"],
 ["Tanguar Haor - 07", "Anik Sarker", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tanguar_Haor_-_07.jpg"],
 ["The beautiful corchar haour, Sunamganj,Sylhet", "Mazharul Sabuz", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:The_beautiful_corchar_haour,_Sunamganj,Sylhet.jpg"],
 ["Tanguar Haor -04", "Anik Sarker", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tanguar_Haor_-04.jpg"],
 ["Tanguar Haor -05", "Anik Sarker", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tanguar_Haor_-05.jpg"],
 ["Glossy ibis (Plegadis falcinellus) in flight, Tanguar Haor, Sunamganj, Bangladesh", "Ehsan Ali Biswas", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Glossy_ibis_(Plegadis_falcinellus)_in_flight,_Tanguar_Haor,_Sunamganj,_Bangladesh.jpg"],
 ["Beauty of Tanguar Haor, Sunamganj", "Anik Sarker", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Beauty_of_Tanguar_Haor,_Sunamganj.jpg"],
 ["Stone carrying vessels in Surma river, Sunamganj, Bangladesh", "Balaram Mahalder", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Stone_carrying_vessels_in_Surma_river,_Sunamganj,_Bangladesh.jpg"],
 ["Tanguar Haor, Sunamganj", "Priom Pritom", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tanguar_Haor,_Sunamganj.jpg"],
 ["জয়নাল আবেদীন শিমুল বাগান, সুনামগঞ্জ", "Mohammad Nur Alom", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%9C%E0%A6%AF%E0%A6%BC%E0%A6%A8%E0%A6%BE%E0%A6%B2_%E0%A6%86%E0%A6%AC%E0%A7%87%E0%A6%A6%E0%A7%80%E0%A6%A8_%E0%A6%B6%E0%A6%BF%E0%A6%AE%E0%A7%81%E0%A6%B2_%E0%A6%AC%E0%A6%BE%E0%A6%97%E0%A6%BE%E0%A6%A8,_%E0%A6%B8%E0%A7%81%E0%A6%A8%E0%A6%BE%E0%A6%AE%E0%A6%97%E0%A6%9E%E0%A7%8D%E0%A6%9C.jpg"],
 ["The blue lake of niladri", "Emonjnu", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:The_blue_lake_of_niladri.jpg"],
 ["Jadukata River Barik tila", "Abdul Momin", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Jadukata_River_Barik_tila.jpg"],
 ["শিমুল বাগান", "Prantz007", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%B6%E0%A6%BF%E0%A6%AE%E0%A7%81%E0%A6%B2_%E0%A6%AC%E0%A6%BE%E0%A6%97%E0%A6%BE%E0%A6%A8.jpg"],
 ["শিমুল বাগান, তাহিরপুর, সুনামগঞ্জ।", "Sumon65", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%B6%E0%A6%BF%E0%A6%AE%E0%A7%81%E0%A6%B2_%E0%A6%AC%E0%A6%BE%E0%A6%97%E0%A6%BE%E0%A6%A8,_%E0%A6%A4%E0%A6%BE%E0%A6%B9%E0%A6%BF%E0%A6%B0%E0%A6%AA%E0%A7%81%E0%A6%B0,_%E0%A6%B8%E0%A7%81%E0%A6%A8%E0%A6%BE%E0%A6%AE%E0%A6%97%E0%A6%9E%E0%A7%8D%E0%A6%9C%E0%A5%A4.jpg"],
 ["Shah Abdul Karim", "Ujjal Das", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Shah_Abdul_Karim.jpg"],
 ["Tanguar Haor Houseboat", "Ahnaf Tahmid Manan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tanguar_Haor_Houseboat.jpg"]];
