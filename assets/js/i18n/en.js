/**
 * Tour Asia — English (en) Translations
 */
(function (global) {
  'use strict';

  global.TourAsiaI18nData = global.TourAsiaI18nData || {};
  global.TourAsiaI18nData.en = {
    meta: {
      title: 'Tour Asia — Explore Asia with Curated Journeys & Stays',
      description: 'Discover Singapore, Dubai, Thailand, Vietnam, China, Sri Lanka, Maldives, Bangladesh, and Oman with Tour Asia. Curated tours, boutique stays, and multi-language travel guides.'
    },
    brand: {
      name: 'Tour Asia',
      tagline: 'Curated Asian Journeys · Future Home at tripadvisor2u.com',
      domainBadge: 'tripadvisor2u.com'
    },
    nav: {
      destinations: 'Destinations',
      tours: 'Tours',
      stays: 'Hotels / Stays',
      guide: 'Travel Guide',
      contact: 'Contact',
      cta: 'Plan Your Trip',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      langLabel: 'Select language'
    },
    lang: {
      currentShort: 'English',
      en: 'English',
      si: 'සිංහල',
      ta: 'தமிழ்',
      ar: 'العربية',
      zh: '简体中文'
    },
    hero: {
      eyebrow: 'Signature Journeys Across Asia',
      title: 'Explore Asia with Tour Asia',
      subtitle: 'From mist-draped tea highlands and turquoise atolls to futuristic skylines and timeless Silk Road heritage — thoughtfully crafted journeys across nine extraordinary destinations.',
      primaryCta: 'Explore Destinations',
      secondaryCta: 'View Featured Tours',
      stat1Value: '9+',
      stat1Label: 'Flagship Destinations',
      stat2Value: '140+',
      stat2Label: 'Curated Tours & Stays',
      stat3Value: '5',
      stat3Label: 'Global Languages',
      badgeTop: 'Verified Local Hosts',
      badgeBottom: 'Asian Specialists · Expanding Worldwide'
    },
    search: {
      destinationLabel: 'Destination',
      destinationAll: 'All Asian Destinations',
      typeLabel: 'Travel Type',
      typeAll: 'All Travel Styles',
      typeCultural: 'Cultural & Heritage',
      typeLuxury: 'Luxury & Resorts',
      typeIsland: 'Island & Beach',
      typeAdventure: 'Adventure & Nature',
      typeCity: 'City & Culinary',
      dateLabel: 'Preferred Date',
      datePlaceholder: 'Select date',
      button: 'Explore',
      resultsTitle: 'Matching Journeys',
      resultsEmpty: 'No exact matches found for that combination. Try selecting "All Travel Styles" or another destination.',
      resultsCountSuffix: 'curated options found',
      clearSearch: 'Reset search'
    },
    destinations: {
      eyebrow: 'Primary Collection',
      title: 'Popular Asian Destinations',
      subtitle: 'Nine handpicked countries and iconic cities celebrating Asia’s vibrant contrasts — with global destinations arriving next.',
      filterAll: 'All (9)',
      filterSoutheast: 'Southeast Asia',
      filterSouth: 'South Asia',
      filterMiddleeast: 'Middle East',
      filterEast: 'East Asia',
      exploreBtn: 'Explore',
      fromPrefix: 'From',
      toursUnit: 'tours',
      bestTimeLabel: 'Best Season',
      currencyLabel: 'Currency',
      highlightsLabel: 'Signature Highlights',
      planBtn: 'Plan a Trip Here',
      items: {
        singapore: {
          name: 'Singapore',
          country: 'Singapore',
          tag: 'Garden Metropolis',
          shortDesc: 'Supertrees, Michelin-starred hawker trails, and waterfront luxury in Asia’s greenest city-state.',
          bestTime: 'Feb – Apr & Jul – Sep',
          currency: 'SGD ($)',
          overview: 'Singapore blends futuristic architecture with lush botanical sanctuaries and multicultural neighborhoods from Kampong Glam to Chinatown.',
          highlights: ['Gardens by the Bay & Marina Bay', 'Heritage Peranakan Shophouses', 'World-Class Hawker Dining']
        },
        dubai: {
          name: 'Dubai',
          country: 'United Arab Emirates',
          tag: 'Desert & Skyline',
          shortDesc: 'Architectural marvels, golden desert conservation dunes, and Arabian Gulf hospitality in the UAE.',
          bestTime: 'Nov – Mar',
          currency: 'AED',
          overview: 'Set in the United Arab Emirates, Dubai pairs record-breaking skylines and serene beach clubs with timeless desert camp evenings.',
          highlights: ['Burj Khalifa & Old Dubai Creek', 'Golden Dune Desert Safari', 'Palm Jumeirah Waterfront Stays']
        },
        thailand: {
          name: 'Thailand',
          country: 'Thailand',
          tag: 'Islands & Temples',
          shortDesc: 'Andaman limestone lagoons, gilded Bangkok temples, and misty northern lantern sanctuaries.',
          bestTime: 'Nov – Apr',
          currency: 'THB (฿)',
          overview: 'From Krabi’s emerald bays to Chiang Mai’s artisan highlands and Bangkok’s vibrant riverfront, Thailand welcomes every traveler warmly.',
          highlights: ['Krabi & Phi Phi Longtail Cruises', 'Chiang Mai Mountain Temples', 'Bangkok Culinary Night Markets']
        },
        vietnam: {
          name: 'Vietnam',
          country: 'Vietnam',
          tag: 'Bays & Heritage',
          shortDesc: 'Emerald Ha Long Bay karsts, lantern-lit Hoi An alleys, and terraced northern valleys.',
          bestTime: 'Feb – May & Sep – Nov',
          currency: 'VND (₫)',
          overview: 'Journey along limestone bays, historic imperial citadels, emerald rice terraces, and richly aromatic coffee and street-food culture.',
          highlights: ['Ha Long Bay Overnight Cruises', 'Hoi An Lantern Ancient Town', 'Sapa & Ninh Binh Valleys']
        },
        china: {
          name: 'China',
          country: 'China',
          tag: 'Dynasties & Karsts',
          shortDesc: 'Misty Li River peaks, Great Wall horizons, ancient tea trails, and futuristic skylines.',
          bestTime: 'Apr – May & Sep – Oct',
          currency: 'CNY (¥)',
          overview: 'Experience five millennia of living history across Beijing’s imperial landmarks, Guilin’s painterly rivers, and Shanghai’s skyline.',
          highlights: ['Guilin & Yangshuo Li River', 'Mutianyu Great Wall Sunrise', 'Chengdu & Historic Tea Houses']
        },
        srilanka: {
          name: 'Sri Lanka',
          country: 'Sri Lanka',
          tag: 'Tea Hills & Coast',
          shortDesc: 'Scenic highland train rides, ancient rock fortresses, leopard safaris, and golden southern coves.',
          bestTime: 'Dec – Apr (West/South) · May – Sep (East)',
          currency: 'LKR (Rs)',
          overview: 'The Pearl of the Indian Ocean packs eight UNESCO heritage wonders, misty Ceylon tea estates, and warm coastal retreats into one island.',
          highlights: ['Ella Nine Arch Scenic Rail', 'Sigiriya Lion Rock & Kandy', 'Galle Fort & Southern Beaches']
        },
        maldives: {
          name: 'Maldives',
          country: 'Maldives',
          tag: 'Turquoise Atolls',
          shortDesc: 'Private overwater villas, thriving coral reefs, and serene Indian Ocean sunsets.',
          bestTime: 'Nov – Apr',
          currency: 'MVR / USD',
          overview: 'Scattered across crystalline coral atolls, the Maldives offers unmatched barefoot luxury, manta ray snorkeling, and tranquil horizons.',
          highlights: ['Overwater Pool Villas', 'House Reef Snorkeling & Diving', 'Private Sandbank Sunset Dining']
        },
        bangladesh: {
          name: 'Bangladesh',
          country: 'Bangladesh',
          tag: 'Emerald Deltas',
          shortDesc: 'Misty Sylhet tea terraces, Sundarbans mangrove rivers, and vibrant riverine heritage.',
          bestTime: 'Nov – Feb',
          currency: 'BDT (৳)',
          overview: 'Discover South Asia’s hidden green heart — tranquil tea estates in Sreemangal, ancient terracotta temples, and serene delta waterways.',
          highlights: ['Sylhet & Sreemangal Tea Gardens', 'Sundarbans Mangrove Cruise', 'Old Dhaka & Sonargaon Heritage']
        },
        oman: {
          name: 'Oman',
          country: 'Oman',
          tag: 'Canyons & Forts',
          shortDesc: 'Turquoise Wadi pools, starlit Wahiba dunes, frankincense coasts, and timeless stone forts.',
          bestTime: 'Oct – Apr',
          currency: 'OMR',
          overview: 'Oman rewards curious explorers with dramatic Jebel Akhdar canyons, emerald desert wadis, and deeply authentic Arabian warmth.',
          highlights: ['Wadi Shab Emerald Canyon', 'Wahiba Sands Desert Camp', 'Nizwa Fort & Jebel Akhdar']
        }
      }
    },
    tours: {
      eyebrow: 'Tailored Itineraries',
      title: 'Featured Tours',
      subtitle: 'Small-group and private journeys designed with boutique stays, local storytellers, and seamless transfers.',
      daysUnit: 'Days',
      perPerson: '/ person',
      inquireBtn: 'Request Itinerary',
      items: {
        'srilanka-highlands': {
          badge: 'Best Seller',
          title: 'Ceylon Tea Highlands & Southern Coast',
          summary: 'Ride the misty mountain railway through Ella, explore Sigiriya at dawn, and unwind inside historic Galle Fort.'
        },
        'dubai-desert-skyline': {
          badge: 'Luxury Pick',
          title: 'Dubai Skyline & Conservation Dunes',
          summary: 'Private architectural tour, dhow creek sunset dining, and an overnight starlight luxury desert camp in the UAE.'
        },
        'vietnam-heritage-bay': {
          badge: 'Cultural',
          title: 'Ha Long Bay & Lantern Trails of Vietnam',
          summary: 'Sail emerald karst waters, cycle through Hoi An’s riverside rice paddies, and savor Hanoi’s hidden culinary alleys.'
        },
        'maldives-atoll-retreat': {
          badge: 'Honeymoon',
          title: 'Baa Atoll Overwater Sanctuary',
          summary: 'Seaplane arrival, private lagoon villa, guided coral reef conservation dive, and sunset dhoni sailing.'
        },
        'thailand-andaman-voyage': {
          badge: 'Island Hop',
          title: 'Andaman Limestone & Temple Discovery',
          summary: 'Combine Bangkok’s sacred river temples with private longtail island-hopping across Krabi’s turquoise coves.'
        },
        'oman-canyon-dunes': {
          badge: 'Explorer',
          title: 'Oman Wadis, Mountain Peaks & Sands',
          summary: 'Swim through Wadi Shab’s emerald canyon, explore Nizwa’s spice souks, and camp beneath desert stars.'
        }
      }
    },
    why: {
      eyebrow: 'The Tour Asia Standard',
      title: 'Why Travel With Tour Asia',
      subtitle: 'Built by regional travel specialists with global ambitions — combining deep local access across Asia with effortless multi-language care.',
      statValue: '98.4%',
      statLabel: 'Guest Satisfaction Across 140+ Curated Routes',
      pillars: {
        curated: {
          title: 'Hand-Inspected Stays & Routes',
          desc: 'Every hotel, private boat, and highland lodge is personally vetted for character, comfort, and authentic hospitality.'
        },
        local: {
          title: 'Trusted Local Specialists',
          desc: 'Travel alongside licensed local historians, culinary guides, and regional hosts across all nine flagship destinations.'
        },
        multilingual: {
          title: 'Seamless 5-Language Care',
          desc: 'Browse, plan, and receive concierge assistance in English, Sinhala, Tamil, Arabic, and Simplified Chinese.'
        },
        global: {
          title: 'Asia First, Ready for the World',
          desc: 'Starting with our signature Asian collection and expanding onto tripadvisor2u.com for worldwide journeys.'
        }
      }
    },
    experiences: {
      eyebrow: 'Curated Moments',
      title: 'Popular Travel Experiences',
      subtitle: 'Go beyond sightseeing with immersive cultural, culinary, and nature encounters.',
      exploreTag: 'Signature Experience',
      items: {
        'culinary-nights': {
          title: 'Lantern Night Markets & Hawker Trails',
          desc: 'Taste Michelin-recognized street classics and spice markets with local chefs in Singapore.'
        },
        'overwater-sanctuary': {
          title: 'Private Reef & Sandbank Sanctuary',
          desc: 'Wake above crystal Indian Ocean lagoons with marine biologist-guided snorkel safaris.'
        },
        'tea-train-journey': {
          title: 'Scenic Highland Tea Train',
          desc: 'Cross the iconic Nine Arch Bridge through emerald tea valleys and cloud forests in Sri Lanka.'
        },
        'karst-river-dawn': {
          title: 'Sunrise Bamboo Rafting on the Li River',
          desc: 'Glide past Guilin’s mist-wrapped limestone peaks as morning light warms the water.'
        },
        'wadi-oasis-trek': {
          title: 'Emerald Canyon & Oasis Swim',
          desc: 'Hike date-palm gorges to hidden waterfall caves inside Oman’s Wadi Shab.'
        },
        'sylhet-mist-trails': {
          title: 'Misty Tea Garden Walks at Dawn',
          desc: 'Wander serene rolling hills and seven-layer tea heritage estates in Sylhet, Bangladesh.'
        }
      }
    },
    stays: {
      eyebrow: 'Handpicked Collection',
      title: 'Hotels / Stays',
      subtitle: 'Boutique retreats, overwater sanctuaries, and skyline icons selected for remarkable architecture and location.',
      filterAll: 'All Stays',
      filterIsland: 'Beach & Island',
      filterCity: 'City Luxury',
      filterHeritage: 'Mountain & Heritage',
      perNight: '/ night',
      bookStayBtn: 'Check Availability',
      items: {
        'marina-sky-pavilion': {
          name: 'Marina Horizon Sky Pavilion',
          amenities: 'Infinity Sky Pool · Bay View · Michelin Dining'
        },
        'crescent-lagoon-villas': {
          name: 'Crescent Atoll Overwater Villas',
          amenities: 'Private Lagoon Deck · Seaplane · Coral Reef'
        },
        'ella-mist-sanctuary': {
          name: 'Ella Cloud & Tea Sanctuary',
          amenities: 'Valley Terrace · Ceylon Tea Spa · Rail Access'
        },
        'al-maha-oasis-suites': {
          name: 'Crescent Palm Waterfront Suites',
          amenities: 'Private Beach · Desert Concierge · Rooftop Lounge'
        },
        'halong-heritage-junks': {
          name: 'Indochine Heritage Bay Cruise',
          amenities: 'Private Balcony Suite · Kayaking · Sunset Deck'
        },
        'muscat-cliff-residence': {
          name: 'Al Hajar Canyon Cliff Residence',
          amenities: 'Cliffside Pool · Arabian Hammam · Canyon Trails'
        }
      }
    },
    guide: {
      eyebrow: 'Editorial Journal',
      title: 'Travel Guide & Insights',
      subtitle: 'Seasonal calendars, packing wisdom, and insider stories from our Asian travel editors.',
      minRead: 'min read',
      readBtn: 'Read Guide',
      items: {
        'best-seasons-asia': {
          category: 'Planning',
          title: 'When to Visit Asia: A Month-by-Month Monsoon & Sun Calendar',
          excerpt: 'Time your island escape, desert expedition, or mountain trek for clear skies and quieter trails across all nine destinations.',
          body: 'Asia spans tropical reefs, Himalayan foothills, and Arabian deserts — meaning there is always an ideal destination in season. From November through March, Dubai, Oman, Thailand’s Andaman coast, and the Maldives shine with dry sunny skies. Between February and May, Vietnam and Singapore offer warm breezy days ideal for coastal cruises and city gardens, while Sri Lanka’s dual monsoons keep either the southwest or northeast coast sunlit all year.'
        },
        'tea-trails-ceylon-sylhet': {
          category: 'Culture & Nature',
          title: 'From Ella to Sylhet: Asia’s Most Scenic Tea Highland Journeys',
          excerpt: 'Why cool misty estates in Sri Lanka and Bangladesh are captivating slow-travel enthusiasts.',
          body: 'Stepping off a coastal highway into Asia’s tea highlands feels like entering a softer, greener world. In Sri Lanka, historic blue trains wind past waterfalls and stone viaducts around Ella and Nuwara Eliya. In northeastern Bangladesh, Sreemangal and Sylhet reward early risers with quiet mist drifting across terraced slopes and famed seven-layer spiced teas.'
        },
        'arabian-luxury-dubai-oman': {
          category: 'Architecture & Desert',
          title: 'Contrasts of the Gulf: Pairing Dubai’s Skyline with Oman’s Wadis',
          excerpt: 'How a short regional flight connects futuristic UAE luxury with Oman’s ancient canyons and dunes.',
          body: 'Combining Dubai in the United Arab Emirates with neighboring Oman creates one of the region’s richest two-country itineraries. Spend three days enjoying Dubai’s architectural icons, museums, and desert conservation reserves, then journey south to swim in Oman’s Wadi Shab oasis and stargaze across the Wahiba Sands.'
        },
        'street-food-singapore-vietnam': {
          category: 'Culinary',
          title: 'Asia After Dusk: Navigating Iconic Hawker Centers & Night Markets',
          excerpt: 'Essential dishes, etiquette tips, and neighborhood markets from Singapore to Hanoi.',
          body: 'Some of Asia’s greatest culinary craftsmanship happens over open woks and charcoal grills after sunset. Start in Singapore’s heritage hawker centers for chili crab and Hainanese chicken rice, then follow aromatic pho broths, wood-fired banh mi, and egg coffee along Hanoi and Hoi An’s lantern-lit lanes.'
        }
      }
    },
    cta: {
      eyebrow: 'Bespoke Concierge',
      title: 'Ready to Design Your Asian Journey?',
      subtitle: 'Tell us where you dream of going and our multilingual travel planners will craft a tailored route within 24 hours.',
      button: 'Start Planning Now',
      secondary: 'Browse All Destinations'
    },
    contact: {
      eyebrow: 'Contact & Custom Trip Planner',
      title: 'Plan With Tour Asia',
      subtitle: 'Send an inquiry for private tours, hotel bookings, or multi-country Asian itineraries. Future global platform: tripadvisor2u.com.',
      infoTitle: 'Direct Travel Desk',
      infoDesc: 'Our regional specialists respond in English, Sinhala, Tamil, Arabic, and Simplified Chinese.',
      emailLabel: 'Concierge Email',
      domainLabel: 'Future Global Domain',
      hoursLabel: 'Support Hours',
      hoursValue: 'Daily · 08:00 – 22:00 (GMT+5:30 / GST / SGT)',
      formName: 'Full Name',
      formNamePlaceholder: 'e.g. Amaya Perera',
      formEmail: 'Email Address',
      formEmailPlaceholder: 'you@example.com',
      formDestination: 'Preferred Destination',
      formType: 'Travel Style',
      formDate: 'Target Travel Date',
      formGuests: 'Travelers',
      formMessage: 'Tell us about your ideal trip',
      formMessagePlaceholder: 'Share preferred cities, hotel style, family needs, or special occasions...',
      submitBtn: 'Send Trip Inquiry',
      successMsg: 'Thank you! Your Tour Asia inquiry has been prepared locally. A travel specialist will respond to your request shortly.',
      errorMsg: 'Please enter your name and a valid email address so we can reply to your inquiry.'
    },
    footer: {
      about: 'Tour Asia is a curated Asian travel and tourism guide highlighting nine flagship destinations today — and building toward global journeys at tripadvisor2u.com.',
      colDestinations: 'Destinations',
      colExplore: 'Explore',
      colLanguages: 'Languages',
      newsletterTitle: 'Travel Notes & Seasonal Guides',
      newsletterPlaceholder: 'Enter your email',
      newsletterBtn: 'Subscribe',
      newsletterSuccess: 'Subscribed! Seasonal Asian travel guides will be sent to your inbox.',
      newsletterError: 'Please enter a valid email address.',
      rights: '© 2026 Tour Asia · Planned for tripadvisor2u.com · All rights reserved.',
      localNote: 'Local Preview Build'
    },
    modal: {
      close: 'Close dialog'
    }
  };
})(window);
