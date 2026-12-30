// Sample stories so a fresh deploy already looks like a newspaper.
// The tongue-in-cheek items are invented parody (no real people). The straight
// news items are real, widely reported events rewritten here in our own words,
// facts only, to keep the board looking like an actual paper. Inserted once, on
// first visit, if the DB is empty. The real-news items carry free-license
// photos (public domain / CC) self-hosted on our own R2 under /i/.

export const SEED = [
  {
    title: 'Leaked "census" claims 60% of Americans are secretly reptilians',
    body: 'An anonymous document circulating online allegedly shows that more than half of the U.S. population are shape-shifting reptilians living in plain sight. "The numbers are right there, blink twice and you can see it," said a self-described analyst who declined to be named, or seen in daylight. Officials dismissed the paper as "obviously fake," which believers say is exactly what a reptilian would say. The document reportedly lists "owns too many sunlamps" as a key warning sign.',
    reporter: 'Dale Hendricks', cat: 'society', lang: 'en', region: 'US', img: '/i/f404c70c4aa0f7e2621086fb74d3aeb0.png', ageH: 2, ups: 0, downs: 0, views: 12400,
    comments: [['truthseeker88', 'i KNEW it about my landlord'], ['skeptic_dan', 'source: trust me bro'], ['sunlamp_steve', 'i just like being warm, leave me alone']],
  },
  {
    title: 'Insider alleges Kim Jong Un has been a CIA employee since 2009',
    body: 'To be clear, this is not the North Korean leader. The Kim Jong Un in question is a 34-year-old office worker in Seongnam who says he has "the most inconvenient name in the country." An anonymous post claims he has secretly been on the CIA payroll since 2009, filed under "consulting," a charge Mr. Kim flatly denies. "I do spreadsheets at a logistics company, I have never even been on a plane," he reportedly said. The agency offered no comment, which the internet has decided is "basically a confirmation." Mr. Kim says he mostly just wants people to stop screenshotting his name tag.',
    reporter: 'Marla Quinn', cat: 'world', lang: 'en', region: 'US', img: null, ageH: 5, ups: 0, downs: 0, views: 9800,
    comments: [['geo_politics_guy', 'makes total sense actually'], ['nope', 'this is insane and im here for it']],
  },
  {
    title: 'Birds aren\'t real: every pigeon is a government drone recharging on power lines',
    body: 'A growing group insists that the birds perched on your local power lines are not resting, but recharging. "Have you ever seen a baby pigeon? Exactly," one member said, treating this as a mic drop. Engineers point out that pigeons are, in fact, birds, but skeptics counter that this is precisely what the manufacturer would want you to believe. The group is reportedly crowdfunding a net.',
    reporter: 'Chip Vanders', cat: 'tech', lang: 'en', region: 'US', img: null, ageH: 7, ups: 0, downs: 0, views: 8700,
    comments: [['wokeuptoday', 'never seen a baby pigeon. checkmate'], ['ornithology_erin', 'they nest on ledges you can literally look it up'], ['beepboop', 'as a pigeon i deny everything']],
  },
  {
    title: 'Researcher claims the Moon is a hologram switched off every third Tuesday',
    body: 'An amateur sky-watcher says the Moon flickers off briefly on a strict monthly schedule and that "nobody wants to talk about it." Astronomers note that the Moon is a 4.5-billion-year-old rock, but the researcher insists they checked "with binoculars and a feeling." Cloud cover on the nights in question is, believers say, "suspiciously convenient." A follow-up study is reportedly planned, weather permitting.',
    reporter: 'Rhonda Blake', cat: 'world', lang: 'en', region: 'US', img: null, ageH: 12, ups: 0, downs: 0, views: 6100,
    comments: [['nightowl', 'i looked up and it was cloudy. coincidence?']],
  },
  {
    title: 'Denver airport reportedly hides an underground city for retired politicians',
    body: 'Long-running rumors claim a luxury subterranean city sits beneath a major airport, complete with a spa and a very long escalator. "Why else would the ceilings be so tall," a frequent flyer asked. Airport staff say the lower levels contain baggage systems and HVAC, which conspiracy forums have labeled "suspiciously boring." The city allegedly has excellent parking.',
    reporter: 'Gus Marlow', cat: 'politics', lang: 'en', region: 'US', img: null, ageH: 15, ups: 0, downs: 0, views: 5200,
    comments: [['layover_larry', 'the art down there IS weird tho'], ['justasking', 'can i get a tour']],
  },
  {
    title: 'Former "employee" says Area 51 is actually a very large IKEA',
    body: 'A man claiming to have worked at the secretive desert facility says there are no aliens, only an enormous showroom and a famously hard-to-exit floor plan. "People go in for a lamp and are never heard from again," he reportedly said. The government maintains the base is classified, which shoppers say "tracks." The meatballs are, allegedly, otherworldly.',
    reporter: 'Tanya Brooks', cat: 'society', lang: 'en', region: 'US', img: null, ageH: 20, ups: 0, downs: 0, views: 4700,
    comments: [['flatpack_fan', 'explains the missing time honestly'], ['desert_dweller', 'i smelled cinnamon from the highway']],
  },
  {
    title: 'Whistleblower warns your microwave is quietly voting in local elections',
    body: 'A self-described appliance-security expert claims smart microwaves have been casting ballots in low-turnout municipal races. "It reheats, it beeps, it votes, that is three jobs," he said. Election officials call the claim "not physically possible," but the expert notes his microwave "seems very opinionated" about a recent zoning measure. He recommends unplugging it before town hall meetings.',
    reporter: 'Earl Mackey', cat: 'tech', lang: 'en', region: 'US', img: null, ageH: 26, ups: 0, downs: 0, views: 3600,
    comments: [['kitchen_karen', 'mine beeps during debates i swear']],
  },
  {
    title: 'Time zones were invented to hide three missing hours every day, theorist says',
    body: 'A new theory making the rounds claims that time zones are a cover story for three hours that quietly vanish from each day. "Ever feel like you lost time? You did," the theorist said, tapping their watch meaningfully. Physicists explain that time zones track the rotation of the Earth, which believers call "a very convenient excuse." The missing hours are reportedly "being stored somewhere safe."',
    reporter: 'Priya Donovan', cat: 'world', lang: 'en', region: 'US', img: null, ageH: 31, ups: 0, downs: 0, views: 3100,
    comments: [['nineto5er', 'so THATS where mondays go']],
  },
  {
    title: 'Pop star\'s new album reportedly teaches listeners to speak to dolphins',
    body: 'Fans claim a chart-topping album contains hidden frequencies that unlock basic conversation with dolphins. "I played track four at the aquarium and one of them nodded," a listener insisted. The artist\'s label says the record is "just good songs," but marine enthusiasts have begun bringing waterproof speakers to the beach. No dolphin has agreed to an interview.',
    reporter: 'Nadia Frost', cat: 'entertainment', lang: 'en', region: 'US', img: null, ageH: 9, ups: 0, downs: 0, views: 5600,
    comments: [['stan_account', 'the vocals DO sound like clicking'], ['marine_mike', 'please stop playing it at the pier']],
  },
  {
    title: 'Fed raises rates again as inflation stays stuck near a three-year high',
    body: 'The Federal Reserve lifted its benchmark interest rate for the second time this year in December and signaled that more increases could follow in early 2027. The move came as the central bank\'s preferred inflation gauge held close to 3.8 percent, well above its 2 percent target. Even so, stocks pushed higher into the end of the year, with the Dow industrials trading around the 50,000 mark and the broad market gaining over the holiday week. Traders are now watching the Fed\'s late January meeting, where futures markets see a real chance of yet another hike. Households, meanwhile, say steady prices at the store are proving harder to shake than the headlines suggest.',
    reporter: 'Hank Delmar', cat: 'economy', lang: 'en', region: 'US', img: '/i/a6578b7ad4895e8d500c725175126908.jpg', ageH: 11, ups: 0, downs: 0, views: 4200,
    comments: [['saver_sam', 'my savings account finally pays something at least'], ['paycheck_pat', 'wages are not keeping up though']],
  },
  {
    title: 'Nvidia pauses some AI chip shipments to China as scrutiny grows',
    body: 'Nvidia has reportedly halted shipments of certain advanced AI processors to China while U.S. lawmakers take a closer look at how the hardware moves overseas. The pause lands as a Senate panel opens an inquiry into export controls on the chips that power most large AI systems. In a separate case, authorities in Singapore brought charges against a company accused of helping route restricted Nvidia processors to buyers who were not cleared to have them. The chips have become one of the most tightly watched products in global trade, with demand far outstripping supply. Analysts expect the tug of war over who can buy them to stretch well into the new year.',
    reporter: 'Cora Whitfield', cat: 'tech', lang: 'en', region: 'US', img: '/i/62e89238f1ffc8515cfccdc6eb54054e.jpg', ageH: 6, ups: 0, downs: 0, views: 4900,
    comments: [['chipwatcher', 'these things are basically gold bars now'], ['ml_dev', 'good luck finding a gpu at retail lol']],
  },
  {
    title: 'NFL roundup: Chiefs, Jets and Jaguars headline a busy holiday slate',
    body: 'The late-December schedule delivered a full board of results as the playoff picture tightened. Kansas City forced three turnovers on the way to a 20 to 9 win over San Francisco, while the Jets blanked New England 34 to 0 in a lopsided shutout. Jacksonville edged Dallas 30 to 24 under the Sunday night lights, and Baltimore outlasted Cleveland 23 to 20 in overtime. On Christmas Day, Buffalo held off Denver 24 to 20. With only a handful of weeks left, several of the wins carried real weight in the race for January seeding.',
    reporter: 'Vince Carraway', cat: 'sports', lang: 'en', region: 'US', img: '/i/9826102db3b4562272acfa2cdd760528.jpg', ageH: 13, ups: 0, downs: 0, views: 2800,
    comments: [['gridiron_gary', 'that jets shutout came out of nowhere'], ['overtime_ollie', 'ravens always find a way']],
  },
  {
    title: 'London galleries fill December with Kiefer, Renoir and a first UK show of Sami art',
    body: 'London\'s winter art calendar is unusually full this month, with major names and overlooked histories sharing the bill. A sweeping new group of paintings by Anselm Kiefer has gone on view at White Cube in Bermondsey, drawing crowds and debate over the artist\'s shifting style. Across town, a Renoir exhibition brings a celebrated scene of a Paris dance hall to British audiences for the first time. Somerset House, meanwhile, is hosting what is billed as the first UK group show devoted to Sami art, gathering nineteen artists from the far north of Europe. Several smaller shows close before the new year, so visitors keen to catch them are being urged not to wait.',
    reporter: 'Eleanor Pike', cat: 'culture', lang: 'en', region: 'GB', img: '/i/725df077c49bd173d4457de08c256685.jpg', ageH: 22, ups: 0, downs: 0, views: 2500,
    comments: [['galleryhopper', 'the kiefer room is overwhelming in person'], ['sunday_stroller', 'go early, it gets packed']],
  },
  {
    title: 'Winter storm snarls US holiday travel with snow, delays and outages',
    body: 'A broad winter storm swept across much of the country over the holiday week, turning one of the busiest travel stretches of the year into a slog. Parts of the Midwest saw more than a foot of snow, while heavy rain and strong winds battered the Northeast. Thousands of flights were delayed or canceled on the busiest days, and one jet slid off a snowy runway in Minneapolis without serious injuries. High winds knocked out power to well over a hundred thousand homes in Maine on Christmas morning. Airlines waived change fees as forecasters promised calmer skies once the holiday passed.',
    reporter: 'Marla Quinn', cat: 'society', lang: 'en', region: 'US', img: '/i/960de1a48741361e788c3032711ae1ac.jpg', ageH: 28, ups: 0, downs: 0, views: 2200,
    comments: [['stuck_at_gate', 'spent christmas eve in an airport. never again'], ['plow_guy', 'midwest got buried fr']],
  },
  {
    title: 'Congress clears a stopgap bill, pushing the next shutdown fight to spring',
    body: 'Lawmakers passed a short-term funding measure in December that kept the federal government open and delayed the next budget showdown until the middle of March. The bill moved through both chambers with support from each party before being signed into law, averting a lapse that would have landed just before the holidays. It largely holds spending at existing levels while adding money weighted toward defense. Several longer-term questions, including full-year appropriations, were left for the new year. Both sides are already positioning for the next round of negotiations.',
    reporter: 'Gus Marlow', cat: 'politics', lang: 'en', region: 'US', img: '/i/aa37cb04101a6d1d6cfdb241a56dc880.jpg', ageH: 18, ups: 0, downs: 0, views: 2000,
    comments: [['civics_nerd', 'kicking the can as usual'], ['taxpayer_tom', 'at least the parks stayed open']],
  },
  {
    title: 'Thailand\'s top court suspends 25 senators over 2024 vote-rigging claims',
    body: 'Thailand\'s Supreme Court has suspended twenty-five senators while it examines allegations of vote manipulation tied to the country\'s 2024 upper-house election. The decision temporarily removes the lawmakers from their duties as the case proceeds. Prosecutors have pointed to claims that coordinated voting skewed the result, though those named have the chance to contest the findings. The move adds to a long run of legal battles that have shaped Thai politics in recent years. Observers say the outcome could shift the balance of power inside the chamber.',
    reporter: 'Tanya Brooks', cat: 'world', lang: 'en', region: 'TH', img: '/i/0e62e117ce1a16ec2997e2a7d696783e.jpg', ageH: 34, ups: 0, downs: 0, views: 1700, comments: [],
  },
  {
    title: '남자가 임신할 수 있게 되는 주사가 개발됐다는 주장 나와',
    body: '익명의 한 연구소가 "남성도 임신이 가능해지는 주사를 세계 최초로 개발했다"고 주장했다. 이름을 밝히길 거부한 자칭 수석연구원은 "딱 세 방이면 된다, 믿어라"라고 말했다. 그는 "작동 원리는 설명할 수 없지만 느낌이 아주 확실하다"고 덧붙였다. 의료계는 "생물학적으로 불가능하다"며 선을 그었지만, 믿는 사람들은 "원래 다들 처음엔 그렇게 말하다가 나중에 뒤통수 맞는 것"이라고 반박했다. 이미 주사를 맞았다고 주장하는 한 제보자는 "벌써 입덧 비슷한 게 온다"며 라면 국물을 들이켰다. 주요 부작용으로는 "갑자기 아빠 미소가 지어진다"가 보고됐다고 한다.',
    reporter: '오진구', cat: 'society', lang: 'ko', region: 'KR', img: '/i/c6e28c4f31b3f973480417fffec109fc.jpg', ageH: 1, ups: 0, downs: 0, views: 8900,
    comments: [['안믿어요', '출처는 역시 믿어라 그 자체'], ['라면국물', '입덧은 그냥 라면 많이 먹어서 그런거 아님?'], ['궁금이', '세 방이면 된다는데 어디서 맞음??']],
  },
  {
    title: 'Startup claims a new injection finally lets men get pregnant',
    body: 'An unnamed research lab says it has developed the world\'s first injection that allows men to become pregnant. "It only takes three shots, trust me," said a self-described lead scientist who declined to give a name. He admitted he "cannot explain how it works, but the feeling is very strong." Doctors dismissed the claim as "biologically impossible," though believers countered that "that is exactly what they always say right before they are proven wrong." One man who says he already took the shot reported "something like morning sickness already" while sipping ramen broth. The main listed side effect, reportedly, is "suddenly smiling like a dad."',
    reporter: 'Marcus Feldt', cat: 'tech', lang: 'en', region: 'US', img: '/i/c6e28c4f31b3f973480417fffec109fc.jpg', ageH: 1, ups: 0, downs: 0, views: 8900,
    comments: [['trust_me_bro', 'source: the feeling was very strong'], ['ramen_dan', 'pretty sure thats just the broth talking'], ['curious_george', 'ok but where do i get the three shots']],
  },
];
