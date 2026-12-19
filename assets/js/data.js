/**
 * Tour Asia — Structured Travel Catalog Data
 * All display text is resolved via i18n keys so the entire site translates cleanly.
 */
(function (global) {
  'use strict';

  const DESTINATIONS = [
    {
      id: 'singapore',
      flag: 'sg',
      region: 'southeast',
      travelTypes: ['city', 'luxury'],
      image: 'assets/images/dest-singapore.jpg',
      rating: '4.9',
      toursCount: 14,
      priceFrom: 890
    },
    {
      id: 'dubai',
      flag: 'ae',
      region: 'middleeast',
      travelTypes: ['luxury', 'city', 'adventure'],
      image: 'assets/images/dest-dubai.jpg',
      rating: '4.9',
      toursCount: 18,
      priceFrom: 1150
    },
    {
      id: 'thailand',
      flag: 'th',
      region: 'southeast',
      travelTypes: ['island', 'cultural', 'culinary'],
      image: 'assets/images/dest-thailand.jpg',
      rating: '4.8',
      toursCount: 22,
      priceFrom: 760
    },
    {
      id: 'vietnam',
      flag: 'vn',
      region: 'southeast',
      travelTypes: ['cultural', 'adventure', 'culinary'],
      image: 'assets/images/dest-vietnam.jpg',
      rating: '4.9',
      toursCount: 19,
      priceFrom: 820
    },
    {
      id: 'china',
      flag: 'cn',
      region: 'east',
      travelTypes: ['cultural', 'adventure', 'city'],
      image: 'assets/images/dest-china.jpg',
      rating: '4.8',
      toursCount: 24,
      priceFrom: 1290
    },
    {
      id: 'srilanka',
      flag: 'lk',
      region: 'south',
      travelTypes: ['cultural', 'adventure', 'island'],
      image: 'assets/images/dest-srilanka.jpg',
      rating: '4.9',
      toursCount: 16,
      priceFrom: 690
    },
    {
      id: 'maldives',
      flag: 'mv',
      region: 'south',
      travelTypes: ['island', 'luxury'],
      image: 'assets/images/dest-maldives.jpg',
      rating: '5.0',
      toursCount: 12,
      priceFrom: 1680
    },
    {
      id: 'bangladesh',
      flag: 'bd',
      region: 'south',
      travelTypes: ['cultural', 'adventure'],
      image: 'assets/images/dest-bangladesh.jpg',
      rating: '4.7',
      toursCount: 9,
      priceFrom: 540
    },
    {
      id: 'oman',
      flag: 'om',
      region: 'middleeast',
      travelTypes: ['adventure', 'luxury', 'cultural'],
      image: 'assets/images/dest-oman.jpg',
      rating: '4.9',
      toursCount: 11,
      priceFrom: 1080
    }
  ];

  const TOURS = [
    {
      id: 'srilanka-highlands',
      destinationId: 'srilanka',
      flag: 'lk',
      travelType: 'cultural',
      days: 8,
      price: 1190,
      rating: '4.9',
      reviews: 184,
      image: 'assets/images/dest-srilanka.jpg'
    },
    {
      id: 'dubai-desert-skyline',
      destinationId: 'dubai',
      flag: 'ae',
      travelType: 'luxury',
      days: 5,
      price: 1490,
      rating: '4.9',
      reviews: 236,
      image: 'assets/images/dest-dubai.jpg'
    },
    {
      id: 'vietnam-heritage-bay',
      destinationId: 'vietnam',
      flag: 'vn',
      travelType: 'cultural',
      days: 9,
      price: 1240,
      rating: '4.9',
      reviews: 162,
      image: 'assets/images/dest-vietnam.jpg'
    },
    {
      id: 'maldives-atoll-retreat',
      destinationId: 'maldives',
      flag: 'mv',
      travelType: 'island',
      days: 6,
      price: 2350,
      rating: '5.0',
      reviews: 198,
      image: 'assets/images/dest-maldives.jpg'
    },
    {
      id: 'thailand-andaman-voyage',
      destinationId: 'thailand',
      flag: 'th',
      travelType: 'island',
      days: 7,
      price: 980,
      rating: '4.8',
      reviews: 215,
      image: 'assets/images/dest-thailand.jpg'
    },
    {
      id: 'oman-canyon-dunes',
      destinationId: 'oman',
      flag: 'om',
      travelType: 'adventure',
      days: 6,
      price: 1380,
      rating: '4.9',
      reviews: 94,
      image: 'assets/images/dest-oman.jpg'
    }
  ];

  const EXPERIENCES = [
    {
      id: 'culinary-nights',
      destinationId: 'singapore',
      flag: 'sg',
      image: 'assets/images/exp-culture.jpg',
      featured: true
    },
    {
      id: 'overwater-sanctuary',
      destinationId: 'maldives',
      flag: 'mv',
      image: 'assets/images/dest-maldives.jpg',
      featured: false
    },
    {
      id: 'tea-train-journey',
      destinationId: 'srilanka',
      flag: 'lk',
      image: 'assets/images/dest-srilanka.jpg',
      featured: false
    },
    {
      id: 'karst-river-dawn',
      destinationId: 'china',
      flag: 'cn',
      image: 'assets/images/dest-china.jpg',
      featured: false
    },
    {
      id: 'wadi-oasis-trek',
      destinationId: 'oman',
      flag: 'om',
      image: 'assets/images/dest-oman.jpg',
      featured: false
    },
    {
      id: 'sylhet-mist-trails',
      destinationId: 'bangladesh',
      flag: 'bd',
      image: 'assets/images/dest-bangladesh.jpg',
      featured: false
    }
  ];

  const STAYS = [
    {
      id: 'marina-sky-pavilion',
      destinationId: 'singapore',
      flag: 'sg',
      category: 'city',
      stars: 5,
      pricePerNight: 420,
      rating: '4.9',
      image: 'assets/images/dest-singapore.jpg'
    },
    {
      id: 'crescent-lagoon-villas',
      destinationId: 'maldives',
      flag: 'mv',
      category: 'island',
      stars: 5,
      pricePerNight: 680,
      rating: '5.0',
      image: 'assets/images/stay-resort.jpg'
    },
    {
      id: 'ella-mist-sanctuary',
      destinationId: 'srilanka',
      flag: 'lk',
      category: 'heritage',
      stars: 5,
      pricePerNight: 245,
      rating: '4.9',
      image: 'assets/images/dest-srilanka.jpg'
    },
    {
      id: 'al-maha-oasis-suites',
      destinationId: 'dubai',
      flag: 'ae',
      category: 'city',
      stars: 5,
      pricePerNight: 510,
      rating: '4.9',
      image: 'assets/images/dest-dubai.jpg'
    },
    {
      id: 'halong-heritage-junks',
      destinationId: 'vietnam',
      flag: 'vn',
      category: 'island',
      stars: 5,
      pricePerNight: 290,
      rating: '4.8',
      image: 'assets/images/dest-vietnam.jpg'
    },
    {
      id: 'muscat-cliff-residence',
      destinationId: 'oman',
      flag: 'om',
      category: 'heritage',
      stars: 5,
      pricePerNight: 360,
      rating: '4.9',
      image: 'assets/images/dest-oman.jpg'
    }
  ];

  const GUIDES = [
    {
      id: 'best-seasons-asia',
      flag: 'th',
      readMinutes: 6,
      image: 'assets/images/dest-thailand.jpg'
    },
    {
      id: 'tea-trails-ceylon-sylhet',
      flag: 'lk',
      readMinutes: 5,
      image: 'assets/images/dest-bangladesh.jpg'
    },
    {
      id: 'arabian-luxury-dubai-oman',
      flag: 'ae',
      readMinutes: 7,
      image: 'assets/images/dest-oman.jpg'
    },
    {
      id: 'street-food-singapore-vietnam',
      flag: 'sg',
      readMinutes: 5,
      image: 'assets/images/exp-culture.jpg'
    }
  ];

  global.TourAsiaData = {
    destinations: DESTINATIONS,
    tours: TOURS,
    experiences: EXPERIENCES,
    stays: STAYS,
    guides: GUIDES
  };
})(window);
