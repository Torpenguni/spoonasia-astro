// SpoonAsia: the property files.
// One entry per project. /properties/ lists them, /properties/<slug>/ shows the
// full file. Say what is announced, open or planned, and never add a figure
// without a source. Write in plain, friendly business English: short sentences,
// no jargon (effective rent, catchment, ramp, tier), no dashes in place of a full stop.

export interface PropertySection {
  head: string;
  paragraphs: string[];
}

export type PropertyGroup = 'open' | 'next' | 'announced';

export const groupLabels: Record<PropertyGroup, string> = {
  open: 'Open now',
  next: 'Opening soon',
  announced: 'Planned or under construction',
};

export interface Property {
  slug: string;
  name: string;
  district: string;
  format: string;
  status: string;
  group: PropertyGroup;
  read: string; // the one-paragraph read shown on the card
  // Standardized factsheet (the spotlight spec): coarse, sourced, honest.
  owner: string;
  location: string;
  area: string;
  openYear: string;
  anchors: string;
  highlight: string;
  customers: string;
  tier: string;
  image: string;
  images?: string[]; // slideshow; falls back to [image]
  imageCredit?: string;
  imageCreditHref?: string;
  art?: string; // 4:3 cover graphic with the project name in it: solid red block = open, striped = not open yet
  artCredit?: string; // source of the picture inside the graphic
  artCreditHref?: string;
  imageNote?: string; // set when the photo shows the corridor, not the project
  sections: PropertySection[];
}

export const properties: Property[] = [
  {
    slug: 'one-bangkok',
    art: '/images/property-art/one-bangkok.webp',
    artCredit: 'Photo: Chainwit. · CC BY 4.0, edited',
    artCreditHref: 'https://commons.wikimedia.org/wiki/File:One_Bangkok_from_Witthayu_Junction_(2024-10-26)_03.jpg',
    group: 'open',
    name: 'One Bangkok',
    district: 'Rama IV / Wireless',
    format: 'Mixed-use: retail, offices, hotels, homes',
    status: 'Open, with more to come',
    read: 'One Bangkok adds a large amount of restaurant space to the city centre. Weekday lunch is already busy because the offices filled first. Evenings and weekends are still growing.',
    owner: 'TCC Assets × Frasers Property',
    location: 'Rama IV × Wireless Road, CBD',
    area: 'About 1.83 million sqm in total; retail share not disclosed',
    openYear: 'In phases since late 2024',
    anchors: 'Food halls and flagship restaurants; the line-up is still growing',
    highlight: 'A whole new district at one of Bangkok’s best-known addresses',
    customers: 'Office workers, hotel guests, higher-income Bangkok residents',
    tier: 'Premium to luxury',
    image: '/images/properties/one-bangkok.webp',
    images: ['/images/properties/one-bangkok.webp', '/images/properties/one-bangkok-2.webp', '/images/properties/one-bangkok-3.webp'],
    imageCredit: 'Magnamonkun · CC0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:Parade_at_One_Bangkok-2024-11-23.jpg',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'One Bangkok is a district rather than a mall. It stands on the old Suan Lum Night Bazaar land, beside Lumphini Park, and combines offices, hotels, homes and several shopping areas.',
          'It is opening in phases, so the offices, hotels and shops are not all filling at the same speed. That matters if your restaurant depends on all three.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'Weekday lunch works today, mainly thanks to the office towers. Evenings and weekends are less certain, because people do not yet think of Rama IV Road as a place to go out.',
          'The MRT stops at Lumphini, but many of the customers this project wants live along the BTS Sukhumvit line. Visit after 6 pm and on a Saturday before you decide.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'If you sign early, you pay full rent while the crowd is still building. Ask for terms that grow with the project: rent that rises in steps, a lower rent in the first years, or help with fit-out costs.',
          'The landlord is large and can wait for the right tenants. A concept that adds something new to the district has more room to negotiate than one that looks like its neighbours.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit if you can earn from weekday office lunches now and wait for evenings to grow, or if you want a flagship at a well-known address.',
          'Not a good fit if you have thin margins and need a full house from the first month. If two slow years would put you in trouble, wait for a later phase, when real visitor numbers are available.',
        ],
      },
    ],
  },
  {
    slug: 'dusit-central-park',
    art: '/images/property-art/dusit-central-park.webp',
    artCredit: 'Image: courtesy of Central Pattana, edited',
    artCreditHref: 'https://www.centralpattana.co.th/en/our-business/shopping-center',
    group: 'open',
    name: 'Dusit Central Park',
    district: 'Silom / Rama IV',
    format: 'Mixed-use: hotel, homes, offices, shopping centre',
    status: 'Open since 2025',
    read: 'A compact mall facing Lumphini Park, with both the BTS and MRT close by. It shares its weekday lunch crowd with One Bangkok and Samyan Mitrtown, so it is worth negotiating on rent.',
    owner: 'Dusit Thani × Central Pattana (JV)',
    location: 'Silom × Rama IV, opposite Lumphini Park',
    area: 'About 440,000 sqm in total, with a compact mall',
    openYear: 'Hotel in 2024, Central Park mall in 2025',
    anchors: 'Restaurants facing the park; Dusit Thani hotel dining',
    highlight: 'A rooftop park facing Lumphini Park, with two rail lines nearby',
    customers: 'Office workers, park visitors, hotel guests',
    tier: 'Premium',
    image: '/images/properties/dusit-central-park.webp',
    images: ['/images/properties/dusit-central-park.webp', '/images/properties/dusit-central-park-2.webp', '/images/properties/dusit-central-park-3.webp'],
    imageCredit: 'Chainwit. · CC BY 4.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:Dusit_Arun_at_Dusit_Central_Park_(07-09-2025)_-_img_02.jpg',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'This is the old Dusit Thani hotel corner, rebuilt with a new hotel, homes, offices and a mall called Central Park. BTS Sala Daeng and MRT Si Lom are both close, and Lumphini Park is across the road.',
          'Central Pattana runs the mall. It is one of Thailand’s largest mall operators, so you can expect professional leasing, marketing and customer events.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'On weekdays, most customers come from nearby offices. In the evenings and at weekends, the park and the hotel bring a different crowd.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'Three large projects on Rama IV Road now want the same office lunch customers: this one, One Bangkok and Samyan Mitrtown. Demand is real, but it is shared.',
          'When malls compete like this, the listed rent often stays the same while the deal gets better. Ask about fit-out support, rent-free months and rent based on sales. Compare offers before you sign the first one.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for brunch, coffee and healthy food that make the most of the park view, and for quick takeaway food near the train stations.',
          'Not a good fit for another casual dining brand that looks like the ones already here, especially at full rent.',
        ],
      },
    ],
  },
  {
    slug: 'emsphere',
    art: '/images/property-art/emsphere.webp',
    artCredit: 'Photo: courtesy of The Mall Group, edited',
    group: 'open',
    name: 'EmSphere',
    district: 'Sukhumvit / Phrom Phong',
    format: 'Retail: food halls and a live arena',
    status: 'Open since December 2023',
    read: 'EmSphere is a mall built around food, with a live arena upstairs. It is busy, but many of its customers used to eat at EmQuartier nearby. More restaurant space does not always bring more diners.',
    owner: 'The Mall Group',
    location: 'Sukhumvit / Phrom Phong (EM District)',
    area: 'About 200,000 sqm in total',
    openYear: 'December 2023',
    anchors: 'EM Market food hall, UOB Live arena, IKEA city store',
    highlight: 'Food comes first, and arena nights bring extra customers',
    customers: 'Young Bangkok residents, concert crowds, EM District shoppers',
    tier: 'Mid to premium',
    image: '/images/properties/emsphere.webp',
    images: ['/images/properties/emsphere.webp', '/images/properties/emsphere-2.webp', '/images/properties/emsphere-3.webp'],
    imageCredit: 'Suicasmo · CC BY-SA 4.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:EmSphere_20240915.jpg',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'EmSphere is the third mall in The Mall Group’s EM District at Phrom Phong, after Emporium and EmQuartier. It is younger and louder than the other two, and food takes up a large part of the building.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'Young Bangkok residents and district shoppers come every day. On event nights, UOB Live brings people who would not normally be in Phrom Phong.',
          'Our reading is that much of the everyday trade moved here from EmQuartier, a short walk away. The arena crowd is the part that is truly new.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'Decide which customer you are signing for. If you want the event crowd, you need long opening hours, fast service and strong drink sales. Ask the landlord for the arena calendar and for sales on nights with no event.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for lively, fast-moving concepts that can handle sudden peaks, and for brands opening their first shop in Thailand that want young customers to notice them.',
          'Not a good fit for quiet, premium dining. EmQuartier next door suits that better.',
        ],
      },
    ],
  },
  {
    slug: 'cloud-11',
    art: '/images/property-art/cloud-11.webp',
    artCredit: 'Photo: Magnamonkun · CC0, edited',
    artCreditHref: 'https://commons.wikimedia.org/wiki/File:Cloud_11_Bangkok.jpg',
    group: 'open',
    name: 'Cloud 11',
    district: 'South Sukhumvit / Punnawithi',
    format: 'Mixed-use: studios, offices, shops, hotels',
    status: 'Open since July 2026',
    read: 'Cloud 11 is a new complex for content creators, open since July 2026. The question for restaurants is how many people work there every day, because they are the regular lunch customers.',
    owner: 'MQDC',
    location: 'South Sukhumvit, near BTS Punnawithi and Udom Suk',
    area: 'About 250,000 sqm in total, including about 40,000 sqm of retail',
    openYear: '16 July 2026',
    anchors: 'Creator studios, theCOMMONS Cloud 11, event hall, hotels',
    highlight: 'Built for the creative industry, with a large rooftop park',
    customers: 'Creators, production teams, young visitors, local residents',
    tier: 'Mid to premium',
    image: '/images/properties/cloud-11.webp',
    images: ['/images/properties/cloud-11.webp', '/images/properties/cloud-11-2.webp'],
    imageCredit: 'Magnamonkun · CC0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:Cloud_11_Bangkok.jpg',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'Cloud 11 was built for people who make film, music, games and online content. It has studios, offices, shops, hotels, an event hall and a rooftop park. MQDC developed it, and it opened to the public on 16 July 2026.',
          'It is on the southern part of Sukhumvit Road, between BTS Punnawithi and Udom Suk. This is outside the areas most foreign brands look at first.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'There are two groups. People who work in the studios and offices eat here on weekdays and come back often. Visitors come for events, shops and the park, mostly in the evening and at weekends.',
          'A restaurant needs the first group to pay the rent and the second group to make a good profit.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'The project is still in its first year, and opening months are usually busier than normal. Ask how much of the office and studio space is occupied today, not how much is planned.',
          'Look at the streets around it too. If the offices fill up, small shops nearby will also get more customers, often at a lower rent than inside the project.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for coffee, quick lunch and casual dinner concepts aimed at young working people, and for small brands willing to try a newer area.',
          'Not a good fit if you need tourists or a proven dinner crowd from the start.',
        ],
      },
    ],
  },
  {
    slug: 'bangkok-mall',
    art: '/images/property-art/bangkok-mall.webp',
    artCredit: 'Artist’s impression: courtesy of The Mall Group, edited',
    group: 'announced',
    name: 'Bangkok Mall',
    district: 'Bangna',
    format: 'Regional mall with an arena',
    status: 'Under construction, planned for 2028',
    read: 'A very large mall planned for Bangna, in eastern Bangkok. Many families live nearby, but Mega Bangna and Central Bangna already serve them. There is time to watch before you commit.',
    owner: 'The Mall Group',
    location: 'Bangna intersection, eastern Bangkok',
    area: 'Not confirmed; announced as one of Southeast Asia’s largest malls',
    openYear: 'Planned for 2028',
    anchors: 'Bangkok Arena; other anchors not announced',
    highlight: 'Very large scale, with an arena for concerts and events',
    customers: 'Families in eastern Bangkok, people travelling to and from the airport',
    tier: 'Mid to premium',
    image: '/images/properties/bangkok-mall.webp',
    images: ['/images/properties/bangkok-mall.webp', '/images/properties/bangkok-mall-2.webp'],
    imageCredit: 'กสิณธร ราชโอรส · CC BY-SA 4.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:%E0%B8%96%E0%B8%99%E0%B8%99%E0%B8%9A%E0%B8%B2%E0%B8%87%E0%B8%99%E0%B8%B2-%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%94_Bangna-Trat_Road_(2).jpg',
    imageNote: 'Bangna–Trat Road, near the site. The mall is not finished yet.',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'Bangkok Mall is The Mall Group’s largest project, at the Bangna intersection in eastern Bangkok. It has been planned for many years and is now under construction.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'Eastern Bangkok has many families, and the road to Suvarnabhumi Airport runs through the area. They already have good choices: Mega Bangna and Central Bangna are both established.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'In a suburban mall, families spend more per table but come less often, and weekends are much busier than weekdays. Plan your staff and rent around that pattern.',
          'If you already have a branch at Mega Bangna, a second one here may take customers from your own shop. Work out the numbers for both branches together.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for well-known chains. The mall will need strong names to open with, so those brands can ask for better terms.',
          'Not a good fit for independent restaurants or a first suburban branch. There is no need to hurry, because better information will come as other tenants sign.',
        ],
      },
    ],
  },
  {
    slug: 'ics',
    art: '/images/property-art/ics.webp',
    artCredit: 'Photo: Idea Works Communications · CC BY-SA 4.0. This graphic carries the same licence',
    artCreditHref: 'https://commons.wikimedia.org/wiki/File:ICS_Night_copy.jpg',
    group: 'open',
    name: 'ICS',
    district: 'Charoen Nakhon / Thonburi riverside',
    format: 'Mixed-use: shops, hotel, offices',
    status: 'Open since 2023',
    read: 'ICS is the everyday mall across the road from ICONSIAM. Its main customers are local residents and office workers, not tourists, so prices need to work for people who visit every week.',
    owner: 'Siam Piwat consortium (ICONSIAM group)',
    location: 'Charoen Nakhon, Thonburi riverside',
    area: 'About 70,000 sqm (from launch reports)',
    openYear: '2023',
    anchors: 'Lotus’s, Hilton Garden Inn, offices',
    highlight: 'Everyday shopping beside ICONSIAM, on the BTS Gold Line',
    customers: 'Riverside residents, commuters, office workers',
    tier: 'Mid',
    image: '/images/properties/ics.webp',
    images: ['/images/properties/ics.webp', '/images/properties/ics-2.webp', '/images/properties/ics-3.webp'],
    imageCredit: 'Idea Works Communications · CC BY-SA 4.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:ICS_Night_copy.jpg',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'ICS stands opposite ICONSIAM on Charoen Nakhon Road, on the Thonburi side of the river. ICONSIAM is for tourists and special trips. ICS is for daily life, with a supermarket, offices and a hotel.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'Weekday customers come from the offices upstairs, the BTS Gold Line and the condominiums along Charoen Nakhon Road. Tourists add some trade at weekends, but most of them go to ICONSIAM first.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'The two buildings need different menus and prices. Decide which customer you want before you compare rents. If your plan only works with tourist prices, ICS is the wrong side of the road.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for coffee, quick meals and takeaway food that residents and office workers can afford several times a week.',
          'Not a good fit for special-occasion restaurants, or for menus priced for tourists.',
        ],
      },
    ],
  },
  {
    slug: 'the-forestias',
    art: '/images/property-art/the-forestias.webp',
    group: 'open',
    name: 'The Forestias',
    district: 'Bangna–Trad',
    format: 'Mixed-use town: homes, forest, mall',
    status: 'Happitat mall open since August 2026',
    read: 'The Forestias is a new town built around a forest in eastern Bangkok. Its mall, Happitat, opened in August 2026 with a large choice of food, so a new restaurant needs a clear reason to be chosen.',
    owner: 'MQDC',
    location: 'Bangna–Trad corridor, eastern Bangkok',
    area: '398 rai (about 64 hectares) in total; Happitat is about 200,000 sqm',
    openYear: 'Homes in phases; Happitat mall on 21 August 2026',
    anchors: 'Happitat mall, wellness and medical services',
    highlight: 'A private forest, and a mall designed for family days out',
    customers: 'Families from eastern Bangkok, weekend visitors, residents',
    tier: 'Mid to premium',
    image: '/images/properties/the-forestias.webp',
    images: ['/images/properties/the-forestias.webp', '/images/properties/the-forestias-2.webp'],
    imageCredit: 'กสิณธร ราชโอรส · CC BY-SA 4.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:%E0%B8%96%E0%B8%99%E0%B8%99%E0%B8%9A%E0%B8%B2%E0%B8%87%E0%B8%99%E0%B8%B2-%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%94_Bangna-Trat_Road_(2).jpg',
    imageNote: 'Bangna–Trat Road, near The Forestias. Not the project itself.',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'The Forestias is a town for families of all ages, with homes, health services and a forest in the middle. MQDC is the developer. It is on Bangna–Trat Road, near Mega Bangna.',
          'Happitat, the mall at the entrance, is run by Axtra, part of CP Group. It opened on 21 August 2026 and is designed for family outings, with play areas, shows and many places to eat. It has its own property file.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'There are two kinds of customers. Families come for a day out, mostly at weekends. Residents come more often, but their number grows slowly as people move in.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'The mall is still new, and a busy opening does not show what a normal month looks like. Ask for weekday visitor numbers from the last three months, and for the number of homes that people live in now.',
          'There is already a lot of food in the building. Check how many restaurants sell something close to your menu.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for family restaurants, bakeries and cafés that can earn at weekends and build regular customers during the week.',
          'Not a good fit if you need steady weekday office trade, or if your menu is easy to find at Mega Bangna.',
        ],
      },
    ],
  },
  {
    slug: 'iconsiam',
    art: '/images/property-art/iconsiam.webp',
    artCredit: 'Photo: courtesy of Siam Piwat, edited',
    group: 'open',
    name: 'ICONSIAM',
    district: 'Charoen Nakhon / Thonburi riverside',
    format: 'Riverside mall with luxury wing',
    status: 'Open since November 2018',
    read: 'ICONSIAM is a place people travel to, not a mall they pass on the way home. Tourists and special trips bring the crowds, so a restaurant here needs a strong first impression and a plan for the quiet season.',
    owner: 'Siam Piwat, MQDC and CP Group',
    location: 'Charoen Nakhon Road, Thonburi riverside. BTS Charoen Nakhon (Gold Line)',
    area: 'About 525,000 sqm of retail space (reported)',
    openYear: '9 November 2018',
    anchors: 'Siam Takashimaya, SOOKSIAM, Apple, ICONLUXE',
    highlight: 'The riverfront, and an indoor market with food from across Thailand',
    customers: 'Tourists, higher-income Bangkok residents, families at weekends',
    tier: 'Mid to luxury',
    image: '/images/properties/iconsiam.webp',
    images: ['/images/properties/iconsiam.webp', '/images/properties/iconsiam-2.webp'],
    imageCredit: 'Courtesy of Siam Piwat',
    imageCreditHref: 'https://www.siampiwat.com/en/our-business/iconsiam',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'ICONSIAM is a very large mall on the Thonburi side of the Chao Phraya River. Visitors arrive by boat, by car or on the BTS Gold Line, which stops beside the building.',
          'Food is spread across several price levels. SOOKSIAM, on the ground floor, sells regional Thai food in a market setting. Restaurants on the upper floors and the river side charge much more.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'Tourists matter more here than in most Bangkok malls. In its first full year, the mall reported that about 35% of visitors were foreign, with 80,000 to 120,000 visitors on a normal day. Those figures are from 2019, so ask for new ones.',
          'Festivals change everything. The mall counted more than 1.47 million visits over six days of Songkran in April 2026.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'Ask for visitor numbers by month, and by floor. A yearly average hides the gap between festival weeks and the low season.',
          'A river view brings customers but usually costs more. Check that your average bill can pay for it on a Tuesday, not only on a Saturday night.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for brands that want to be seen, for Thai food made for visitors, and for restaurants people book for an occasion.',
          'Not a good fit for everyday meals at everyday prices. ICS, across the road, was built for that customer.',
        ],
      },
    ],
  },
  {
    slug: 'siam-paragon',
    art: '/images/property-art/siam-paragon.webp',
    artCredit: 'Photo: courtesy of The Mall Group, edited',
    group: 'open',
    name: 'Siam Paragon',
    district: 'Siam / Pathum Wan',
    format: 'City-centre mall with luxury and food hall',
    status: 'Open since December 2005, renovated in 2025',
    read: 'Siam Paragon has one of the strongest locations in Bangkok and one of the most crowded food line-ups. Customers are already there. The hard part is giving them a reason to choose you.',
    owner: 'Siam Piwat and The Mall Group (joint venture)',
    location: 'Rama I Road, Siam. Direct link to BTS Siam',
    area: 'About 400,000 sqm of retail space (reported)',
    openYear: 'December 2005; food areas and level 5 renewed in 2025',
    anchors: 'Gourmet Market, Paragon Food Hall, NEXTOPIA, Sea Life Bangkok, cinemas',
    highlight: 'Beside the main BTS interchange, with a food hall known to locals and tourists',
    customers: 'Tourists, office workers, students, higher-income Bangkok residents',
    tier: 'Mid to luxury',
    image: '/images/properties/siam-paragon.webp',
    images: ['/images/properties/siam-paragon.webp', '/images/properties/siam-paragon-2.webp'],
    imageCredit: 'Courtesy of The Mall Group and Siam Piwat',
    imageCreditHref: 'https://www.siampiwat.com/en/our-business/siamparagon',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'Siam Paragon is a luxury mall that also sells everyday food. The ground floor has a supermarket, a food hall and many restaurants. More restaurants are on levels 4 and 5.',
          'For its 20th year the owners spent 1.25 billion baht on new attractions and a renewed food area. NEXTOPIA, a 15,000 sqm zone on level 5, opened in November 2025.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'BTS Siam is where the two main Skytrain lines meet, so customers come all day: tourists, students, shoppers and people who work nearby.',
          'The owners say the mall has more than 700 restaurants, cafés, dessert shops and kiosks. That number includes small counters, but it shows how much choice your customer has.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'The floor matters more than the mall. The ground floor gets people who are walking past. Upstairs, customers have to decide to come to you. Ask for sales or visitor data for the exact zone.',
          'Work out how many tables you must turn at lunch and dinner to pay the rent. A busy mall does not help if your kitchen cannot serve quickly.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for proven brands, first branches of well-known foreign names, and small fast formats in the food hall.',
          'Not a good fit for a new idea that still needs testing. Mistakes are expensive here, and many people see them.',
        ],
      },
    ],
  },
  {
    slug: 'centralworld',
    art: '/images/property-art/centralworld.webp',
    artCredit: 'Photo: courtesy of Central Pattana, edited',
    group: 'open',
    name: 'centralwOrld',
    district: 'Ratchaprasong / Pathum Wan',
    format: 'City-centre mall with offices and hotel',
    status: 'Open',
    read: 'centralwOrld sells food to almost everyone: tourists, office workers, families and event crowds. That makes it a strong place for casual restaurants with a wide menu, and a hard place for anything small and quiet.',
    owner: 'Central Pattana',
    location: 'Ratchaprasong intersection. Skywalk to BTS Siam and BTS Chit Lom',
    area: 'About 550,000 sqm in total, with about 187,000 sqm to rent (reported)',
    openYear: 'Rebuilt and expanded in 2006',
    anchors: 'Central department store, SF World Cinema, offices, Centara Grand hotel',
    highlight: 'Offices, a hotel and a large event square on one site',
    customers: 'Tourists, office workers, young people, families',
    tier: 'Mid to premium',
    image: '/images/properties/centralworld.webp',
    images: ['/images/properties/centralworld.webp'],
    imageCredit: 'Courtesy of Central Pattana',
    imageCreditHref: 'https://www.centralpattana.co.th/en/our-business/shopping-center',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'centralwOrld is one of the largest malls in Bangkok, at the Ratchaprasong intersection. Offices and a hotel are part of the same site, and the square in front hosts concerts, festivals and the New Year countdown.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'The mall reported an average of 150,000 visitors a day in October 2025. During large events, Central Pattana says the number reaches 180,000 to 200,000.',
          'The mix is the strength. Office workers fill weekday lunch, tourists spread through the day, and families and friends come in the evening and at weekends.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'The building is very large, so two units with the same rent can have very different customers. Visit your floor at weekday lunch, on a weekday evening and on Saturday before you decide.',
          'Event days bring crowds, but also queues and difficult deliveries. Ask how stock and staff get in when the square is closed for an event.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for casual restaurants with clear signs, a menu that works in several languages, and a kitchen that can handle high volume.',
          'Not a good fit for small restaurants that depend on regular customers and a calm room.',
        ],
      },
    ],
  },
  {
    slug: 'true-digital-park',
    art: '/images/property-art/true-digital-park.webp',
    artCredit: 'Photo: Magnamonkun · CC BY-SA 3.0, edited. This graphic carries the same licence',
    artCreditHref: 'https://commons.wikimedia.org/wiki/File:True_Digital_Park_Main_Building.JPG',
    group: 'open',
    name: 'True Digital Park',
    district: 'Punnawithi / South Sukhumvit',
    format: 'Offices and co-working with retail floors',
    status: 'Open: East since 2019, West since 2022',
    read: 'True Digital Park is an office campus with a neighbourhood mall below it. Weekday lunch is the main business. To earn at night and at weekends, a restaurant also needs the people who live around Punnawithi.',
    owner: 'True Digital Park (True Corporation, CP Group)',
    location: 'Sukhumvit 101, direct link to BTS Punnawithi',
    area: 'About 230,000 sqm in total; the West building has about 15,000 sqm of retail',
    openYear: 'East in 2019, West in 2022',
    anchors: 'Tech offices, co-working space, Tops, Lotus’s, food court',
    highlight: 'Work, food and daily shopping in one place beside the BTS',
    customers: 'Office and tech workers, freelancers, local condominium residents',
    tier: 'Mid',
    image: '/images/properties/true-digital-park.webp',
    images: ['/images/properties/true-digital-park.webp'],
    imageCredit: 'Magnamonkun · CC BY-SA 3.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:True_Digital_Park_Main_Building.JPG',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'True Digital Park is a campus for technology companies and start-ups at BTS Punnawithi. It has two sides, East and West, with offices above and shops and restaurants on the lower floors.',
          'It works like two businesses in one: a workplace during the day and a local mall in the evening.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'Weekday customers work in the building or use the co-working space. They want a quick lunch, good coffee and a place to meet.',
          'In the evening and at weekends, most customers live nearby. Many are young and rent condominiums along the BTS line.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'Ask how many people come to the offices each day, not how many companies are registered. Some teams work from home for part of the week.',
          'Cloud 11 has opened a short distance away and wants the same customers. Compare the two before you choose, and ask which side of the campus, East or West, has the stronger evening trade.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for coffee, quick lunch, healthy food and casual dinner at prices people can pay every week.',
          'Not a good fit for premium dining, or for a concept that needs tourists.',
        ],
      },
    ],
  },
  {
    slug: 'happitat',
    art: '/images/property-art/happitat.webp',
    group: 'open',
    name: 'Happitat',
    district: 'Bangna–Trad km 7',
    format: 'Family mall and entertainment centre',
    status: 'Open since August 2026, still filling',
    read: 'Happitat has the size and the attractions to bring families out for the day. It is also new, away from the BTS, and still filling its space. That gives a new tenant room to negotiate, and a reason to be careful.',
    owner: 'CP Axtra',
    location: 'Bangna–Trad Road km 7, Bang Phli, at the entrance to The Forestias',
    area: 'About 200,000 sqm in total',
    openYear: '21 August 2026',
    anchors: 'Whimsical Market, Lotus’s PRIVÉ, Axtra Club, Forest School, Lumis Theater Hall',
    highlight: 'Play areas, shows and an urban forest, with more than 100 restaurants and cafés',
    customers: 'Families from eastern Bangkok, weekend visitors, Forestias residents',
    tier: 'Mid to premium',
    image: '/images/properties/the-forestias-2.webp',
    images: ['/images/properties/the-forestias-2.webp'],
    imageCredit: 'กสิณธร ราชโอรส · CC BY-SA 4.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:%E0%B8%96%E0%B8%99%E0%B8%99%E0%B8%9A%E0%B8%B2%E0%B8%87%E0%B8%99%E0%B8%B2-%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%94_Bangna-Trat_Road_(2).jpg',
    imageNote: 'Bangna–Trad Road, near Happitat. Not the project itself.',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'Happitat is a family mall at the entrance to The Forestias. CP Axtra, the company behind Makro and Lotus’s, owns it and has invested about 15 billion baht.',
          'It has three parts. Bloominas has shops, restaurants and services. Wonderwild is for children and includes Whimsical Market, with more than 60 places to eat. Festie Town is a half-outdoor space for shows and events.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'Before opening, the project expected about 60% families, 30% working people and 10% active older visitors. Most come by car, or by free shuttle from BTS Udom Suk.',
          'The owner’s target is 50,000 to 80,000 visitors a day. That is a target, not a result.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'Ask how much of the mall is open today. In September 2026, the broker UOB Kay Hian reported that about half the space was in use, with more than 70% committed, and that most tenants were temporary ones testing the market. Empty units near you mean fewer people walking past.',
          'Because the mall is still filling, ask for help in your first year: a rent-free period, support for fit-out, or rent that rises with visitor numbers.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for family restaurants, desserts and themed concepts that children ask to visit again.',
          'Not a good fit if you need weekday office lunch from the first month, or if you cannot carry a slow first year.',
        ],
      },
    ],
  },
  {
    slug: 'asiatique-riverfront',
    art: '/images/property-art/asiatique-riverfront.webp',
    artCredit: 'Photo: กสิณธร ราชโอรส · CC BY-SA 4.0. This graphic carries the same licence',
    artCreditHref: 'https://commons.wikimedia.org/wiki/File:%E0%B8%B4%E0%B8%8A%E0%B8%B4%E0%B8%87%E0%B8%8A%E0%B9%89%E0%B8%B2%E0%B8%AA%E0%B8%A7%E0%B8%A3%E0%B8%A3%E0%B8%84%E0%B9%8C_%E0%B9%80%E0%B8%AD%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%97%E0%B8%B5%E0%B8%84_%E0%B9%80%E0%B8%94%E0%B8%AD%E0%B8%B0_%E0%B8%A3%E0%B8%B4%E0%B9%80%E0%B8%A7%E0%B8%AD%E0%B8%A3%E0%B9%8C%E0%B8%9F%E0%B8%A3%E0%B9%89%E0%B8%AD%E0%B8%99%E0%B8%97%E0%B9%8C_Ferris_wheel_of_ASIATIQUE_THE_RIVERFRONT_(1).jpg',
    group: 'open',
    name: 'Asiatique 2.0',
    district: 'Charoenkrung riverside',
    format: 'Riverside night market, with a mixed-use expansion planned',
    status: 'Open now, expansion planned',
    read: 'Asiatique is a riverside night market that tourists already know. The owner plans a much larger version with new attractions. Judge a lease on the customers who come today, not on the plan.',
    owner: 'Asset World Corp (AWC)',
    location: 'Charoenkrung riverside',
    area: 'About 40,000 sqm now; the plan is to reach about 224,000 sqm',
    openYear: 'Open now; THB 8 billion expansion announced in 2026',
    anchors: 'Night market, Asiatique Sky wheel, Jurassic World: The Experience',
    highlight: 'On the river, with a ferry link and new attractions planned',
    customers: 'Tourists, evening visitors, families',
    tier: 'Tourist, mid',
    image: '/images/properties/asiatique-riverfront.webp',
    images: ['/images/properties/asiatique-riverfront.webp', '/images/properties/asiatique-riverfront-2.webp', '/images/properties/asiatique-riverfront-3.webp'],
    imageCredit: 'Moel81 · CC BY-SA 4.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:Asiatique_Sky_Ferris_Wheel.jpg',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'Asiatique The Riverfront is a night market and entertainment area on Charoen Krung Road, owned by Asset World Corp (AWC). Many visitors arrive by boat.',
          'AWC announced a THB 8 billion expansion in 2026. The plan includes the Blue Dome event space, new attractions, a tower and a cable car across the river. Spending will depend on market conditions, so dates may change.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'Most customers are tourists. Evenings are busy, weekdays are quieter, and many people visit only once. If the expansion goes ahead, hotels and offices could bring customers who return more often.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'Make sure the shop can earn money from today’s customers. If you like the future plan, ask what happens to your space during construction, and whether you will have the first choice of a unit in the new part.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for restaurants that already know how to serve tourists, with menus that are quick to understand and strong evening sales.',
          'Not a good fit for concepts that need regulars, or for anyone paying extra today for a building that does not exist yet.',
        ],
      },
    ],
  },
  {
    slug: 'emporium',
    art: '/images/property-art/emporium.webp',
    artCredit: 'Photo of EmQuartier: Suicasmo · CC BY-SA 4.0. This graphic carries the same licence',
    artCreditHref: 'https://commons.wikimedia.org/wiki/File:EmQuartier_20240915.jpg',
    group: 'open',
    name: 'EM District Completion',
    district: 'Sukhumvit / Phrom Phong',
    format: 'Renovation of an existing mall',
    status: 'Open, renovation reported',
    read: 'Emporium is the oldest of the three EM District malls at Phrom Phong. When a mall renovates, restaurants move, close or sign new terms. That can open good positions for strong operators.',
    owner: 'The Mall Group',
    location: 'Sukhumvit / Phrom Phong (EM District)',
    area: 'Not disclosed',
    openYear: 'Open during the renovation',
    anchors: 'Department store, luxury brands, Gourmet Market',
    highlight: 'The original luxury mall in the EM District',
    customers: 'Higher-income Phrom Phong residents, including many Japanese families',
    tier: 'Premium to luxury',
    image: '/images/properties/emporium.webp',
    images: ['/images/properties/emporium.webp', '/images/properties/emporium-2.webp', '/images/properties/emporium-3.webp'],
    imageCredit: 'Chainwit. · CC BY-SA 4.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:Emporium_Bangkok_2020.jpg',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'Emporium opened in 1997 and is the first of The Mall Group’s three malls at BTS Phrom Phong. EmQuartier and EmSphere came later. The aim is for all three to work as one premium district.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'The area has many higher-income residents, including a large Japanese community. They know good food well and have plenty of choice within a short walk.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'A mall that stays open during a renovation usually works floor by floor. Tenants may be asked to move, offered new terms or not renewed. Ask for the schedule in writing, and what support you get if the work affects your trade.',
          'If you already have a shop in the district, talk about all three malls at the same time. You may be able to move to a better position.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for restaurants that already trade in the EM District and want a better location.',
          'Not a good fit for newcomers paying full rent while work is going on. Wait until the finished floors show steady trade.',
        ],
      },
    ],
  },
  {
    slug: 'the-central-phaholyothin',
    art: '/images/property-art/the-central-phaholyothin.webp',
    artCredit: 'Artist’s impression: courtesy of Central Pattana, edited',
    group: 'next',
    name: 'The Central Phaholyothin',
    district: 'Phahon Yothin / Vibhavadi, North Bangkok',
    format: 'Large mall with a convention hall',
    status: 'Announced for late 2026, opening date not confirmed',
    read: 'A THB 21 billion mall by Central Pattana in northern Bangkok, close to its own Central Ladprao. The question is whether it brings new diners to the area or shares the ones already there.',
    owner: 'Central Pattana (CPN)',
    location: 'Between Phahon Yothin and Vibhavadi Rangsit Roads (Ha Yaek Lat Phrao node)',
    area: 'About 457,000 sqm in total, on 49 rai (about 8 hectares)',
    openYear: 'Announced for the last quarter of 2026; date not confirmed',
    anchors: '6,700 sqm convention hall; other anchors not confirmed',
    highlight: 'The largest new mall in northern Bangkok, with space for big events',
    customers: 'Families in northern Bangkok, Lat Phrao office workers, event visitors',
    tier: 'Premium',
    image: '/images/properties/the-central-phaholyothin.webp',
    imageCredit: 'ILikelargeFries · CC0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:Phahonyothin_Road,_north_of_Ha_Yaek_Lat_Phrao_station.jpg',
    imageNote: 'Phahon Yothin Road at the Lat Phrao intersection, near the site. Not the mall itself.',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'The Central is one of Central Pattana’s biggest projects. It is between Phahon Yothin and Vibhavadi Rangsit roads, near the Lat Phrao intersection, where the BTS and MRT meet.',
          'It has a 6,700 sqm convention hall for concerts and events. Central Ladprao is within walking distance, and Union Mall nearby serves younger shoppers with smaller budgets.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'Many families and office workers live and work in northern Bangkok, but for a premium dinner they often travel to Sukhumvit. The Central wants to give them a reason to stay. That is possible, but not yet proven.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'If most customers simply move over from Central Ladprao, restaurants in both malls will share the same trade. Check which Ladprao tenants are moving, and which big names have signed.',
          'Event days bring sudden crowds. They help restaurants that can serve quickly and do less for places that need steady bookings.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for well-known brands that can ask for strong terms, and for fast concepts that do well on event days.',
          'Not a good fit if your plan needs premium customers from the first day.',
        ],
      },
    ],
  },
  {
    slug: 'central-central',
    art: '/images/property-art/central-central.webp',
    artCredit: 'Artist’s impression: courtesy of Central Pattana, edited',
    group: 'announced',
    name: 'CenTRal cENtrAL',
    district: 'Pathumwan / Siam Square',
    format: 'Mixed-use: shops, offices, hotel',
    status: 'Under construction, shops planned for 2027',
    read: 'A new building for young shoppers at the edge of Siam Square, planned for the second quarter of 2027. Expect many visitors, small bills and trends that change fast.',
    owner: 'Central Pattana × Mitsubishi Estate (JV)',
    location: 'Pathumwan intersection, Siam Square',
    area: 'About 141,000 sqm in total, with space for more than 300 brands',
    openYear: 'Shops in Q2 2027, offices in Q4 2027, hotel in Q1 2029 (all planned)',
    anchors: 'Youth fashion and entertainment brands, 25hours Hotel',
    highlight: 'Central Pattana and Mitsubishi Estate, building for young customers',
    customers: 'Students, young Bangkok residents, tourists around Siam',
    tier: 'Mid to premium',
    image: '/images/properties/central-central.webp',
    imageCredit: 'Fabio Achilli · CC BY 2.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:Siam_Square,_Bangkok_(48107977133).jpg',
    imageNote: 'Siam Square, near the site. The building is not finished yet.',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'CenTRal cENtrAL is a THB 11 billion project by Central Pattana and Mitsubishi Estate of Japan. It is at the Pathumwan intersection, within walking distance of Siam Paragon, MBK and CentralWorld.',
          'The shops come first, then offices, and later Thailand’s first 25hours Hotel.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'Siam Square is where Bangkok students meet. They come often, spend a little each time and like to try new things. Tourists pass through every day as well.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'Profit here depends on the number of customers, not the size of the bill. Test whether your kitchen can serve enough people at lunch and after school to cover the rent.',
          'Popular concepts can lose their appeal quickly in this area. Plan new menu items often, and be careful with a long lease or an expensive fit-out.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for fast, trend-led food and drink brands, and for international youth brands that want to be seen when they enter Thailand.',
          'Not a good fit for quiet, premium dining, or for a concept that will stay the same for five years.',
        ],
      },
    ],
  },
  {
    slug: 'central-northville',
    art: '/images/property-art/central-northville.webp',
    artCredit: 'Image: courtesy of Central Pattana, edited',
    group: 'open',
    name: 'Central NorthVille',
    district: 'Rattanathibet / Bang Yai, Nonthaburi',
    format: 'Regional mall, rebuilt',
    status: 'Open since July 2026',
    read: 'A large family mall in Nonthaburi, rebuilt on an older mall site and open since July 2026. Rents are usually lower than in the city, and customers are families who live nearby.',
    owner: 'Central Pattana (CPN)',
    location: 'Rattanathibet corridor, Bang Yai, Nonthaburi',
    area: 'About 210,000 sqm, with 215 stores (reported at opening)',
    openYear: 'July 2026',
    anchors: 'Department store, supermarket, cinema',
    highlight: 'A modern mall for a suburb that had few new places to eat',
    customers: 'Families in north-western Bangkok and Nonthaburi, MRT Purple Line commuters',
    tier: 'Mid',
    image: '/images/properties/central-northville.webp',
    imageCredit: 'Sry85 · CC BY-SA 4.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:Thanon_Rattanathibet.jpg',
    imageNote: 'Rattanathibet Road under the MRT Purple Line. Not the mall itself.',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'Central Pattana rebuilt its older mall on Rattanathibet Road into Central NorthVille. It opened in July 2026 with 215 stores, close to the MRT Purple Line.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'Most customers are families from nearby homes and condominiums. They come mainly at weekends, and they return if the food is good and the price is fair.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'A new mall is often busier in its first year than later. Base your plan on what you expect in the third year, not the first three months.',
          'Weekday trade will be slower than in the city. Check that you can cover your costs with a smaller team from Monday to Thursday.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'A good fit for family restaurants, everyday food, and chains that want more branches around Bangkok.',
          'Not a good fit for premium or experimental concepts. Customers here want food they know and trust.',
        ],
      },
    ],
  },
  {
    slug: 'aquatique-pattaya',
    art: '/images/property-art/aquatique-pattaya.webp',
    group: 'announced',
    name: 'Aquatique Pattaya',
    district: 'Pattaya beachfront',
    format: 'Mixed-use resort: hotels, shops, attractions',
    status: 'Planned, first phase expected in 2031',
    read: 'A large beachfront project planned for Pattaya, with hotels, shops and family attractions. The first phase is expected in 2031, so this is one to follow, not one to sign today.',
    owner: 'Asset World Corp (AWC)',
    location: 'Pattaya beachfront, Chonburi',
    area: 'More than 110,000 sqm of retail planned',
    openYear: 'First phase expected in 2031; two hotels planned for 2033',
    anchors: 'Planned: Ritz-Carlton, Moxy and DreamWorks-themed hotels, family attractions',
    highlight: 'Hotels and family attractions together on the beach',
    customers: 'Thai and international tourists, families, weekend visitors',
    tier: 'Tourist, mid to premium',
    image: '/images/properties/aquatique-pattaya.webp',
    imageCredit: 'PattayaPatrol · CC BY-SA 4.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:DZ6_0620_Aerial_view_of_a_bustling_coastal_city_with_a_long_sandy_beach_lined_by_hotels_and_palm_trees_and_numerous_boats_dotting_the_calm_bay_under_a_cloudy_sky.jpg',
    imageNote: 'Pattaya beach from above. The project is not built yet.',
    sections: [
      {
        head: 'What it is',
        paragraphs: [
          'Aquatique is a beachfront project by Asset World Corp (AWC), the company behind Asiatique in Bangkok. The plan brings hotels, shops, restaurants and family attractions together in one place.',
          'Several hotel agreements were announced in 2026, including The Ritz-Carlton and a hotel based on DreamWorks films. The dates given so far are several years away.',
        ],
      },
      {
        head: 'Who eats here',
        paragraphs: [
          'The main customers will be tourists and families. In places like this, evenings and weekends are busy, weekdays are quiet, and many people visit once. Pattaya also has business and convention visitors, who can help on weekdays.',
        ],
      },
      {
        head: 'Before you sign',
        paragraphs: [
          'There is no need to commit yet. When leasing starts, ask which attractions will be open on the day you open. An attraction that comes two years later will not help you pay the rent.',
        ],
      },
      {
        head: 'Who it suits',
        paragraphs: [
          'Worth following if you already run restaurants for tourists or families and want a beachfront site in the future.',
          'Not a good fit for concepts that need local regulars, or for anyone who needs a new branch in the next few years.',
        ],
      },
    ],
  },
];
