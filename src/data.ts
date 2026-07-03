import { Destination, TrustBadge, BenefitItem } from './types';

export const TRANSLATIONS = {
  EN: {
    tagline: 'BUDGET TRAVEL REAL EXPERIENCES',
    destinations: 'DESTINATIONS',
    trips: 'TRIPS',
    accommodation: 'ACCOMMODATION',
    info: 'INFO',
    aboutUs: 'ABOUT US',
    contact: 'CONTACT',
    faq: 'FAQ',
    exploreTrips: 'EXPLORE TRIPS',
    seeTripsPl: 'ZOBACZ WYCIECZKI',
    cityBreaksFrom: 'CITY BREAKS FROM',
    topDestinations: 'TOP DESTINATIONS',
    viewAll: 'VIEW ALL',
    whyVisit: 'WHY VISIT POLAND?',
    planTrip: 'PLAN YOUR TRIP',
    selectDest: 'SELECT DESTINATION',
    checkIn: 'CHECK-IN',
    checkOut: 'CHECK-OUT',
    travelers: 'TRAVELERS',
    search: 'SEARCH',
    getDeals: 'GET TRAVEL DEALS & TIPS',
    dealsSub: 'OTRZYMUJ OFERTY I PORADY PODRÓŻNICZE',
    emailPlaceholder: 'YOUR EMAIL / TWÓJ E-MAIL',
    subscribe: 'SUBSCRIBE',
    footerText: 'We show you Poland as it really is - beautiful, authentic and affordable.',
    rightsReserved: 'All rights reserved.',
    privacyPolicy: 'Privacy Policy',
    politykaPrywatnosci: 'Polityka prywatności',
    termsOfUse: 'Terms of Use',
    daysNights: 'DAYS / 2 NIGHTS',
    from: 'FROM',
    polandOnBudget: 'POLAND ON A BUDGET',
    greatExpTitle: "GREAT EXPERIENCES DON'T HAVE TO BE EXPENSIVE.",
    seeBudgetTips: 'SEE BUDGET TIPS',
    modalAttractions: 'Top Attractions',
    modalBudgetTips: 'Local Budget Tips',
    modalClose: 'Close',
    modalBookNow: 'Book This Budget Package',
    successTitle: 'Subscription Successful!',
    successMsg: 'Thank you! You will now receive hand-picked budget deals for Poland.',
    bookingTitle: 'Configure Your Budget Trip',
    bookingSummary: 'Trip Summary',
    nights: 'nights',
    totalEstimated: 'Estimated Total Cost',
    bookSuccess: 'Trip Booked!',
    bookSuccessMsg: 'Your budget itinerary is confirmed. Pack your bags for Poland!',
    noDestSelected: 'Please select a destination to continue planning.',
  },
  PL: {
    tagline: 'TANDETNE PODRÓŻE, PRAWDZIWE EMOCJE',
    destinations: 'DESTYNACJE',
    trips: 'WYCIECZKI',
    accommodation: 'NOCLEGI',
    info: 'INFORMACJE',
    aboutUs: 'O NAS',
    contact: 'KONTAKT',
    faq: 'FAQ',
    exploreTrips: 'ODKRYJ WYCIECZKI',
    seeTripsPl: 'ZOBACZ WYCIECZKI',
    cityBreaksFrom: 'WEEKENDY OD',
    topDestinations: 'NAJPOPULARNIEJSZE DESTYNACJE',
    viewAll: 'ZOBACZ WSZYSTKIE',
    whyVisit: 'DLACZEGO WARTO ODWIEDZIĆ POLSKĘ?',
    planTrip: 'ZAPLANUJ SWOJĄ PODRÓŻ',
    selectDest: 'WYBIERZ DESTYNACJĘ',
    checkIn: 'PRZYJAZD',
    checkOut: 'WYJAZD',
    travelers: 'PODRÓŻNI',
    search: 'SZUKAJ',
    getDeals: 'OTRZYMUJ OFERTY I PORADY PODRÓŻNICZE',
    dealsSub: 'Zapisz się, by otrzymywać najlepsze porady.',
    emailPlaceholder: 'TWÓJ E-MAIL / YOUR EMAIL',
    subscribe: 'SUBSKRYBUJ',
    footerText: 'Pokazujemy Polskę taką, jaka jest naprawdę – piękną, autentyczną i niedrogą.',
    rightsReserved: 'Wszelkie prawa zastrzeżone.',
    privacyPolicy: 'Polityka prywatności',
    politykaPrywatnosci: 'Polityka prywatności',
    termsOfUse: 'Regulamin',
    daysNights: 'DNI / 2 NOCLEGI',
    from: 'OD',
    polandOnBudget: 'POLSKA NA KAŻDĄ KIESZEŃ',
    greatExpTitle: 'WSPANIAŁE PRZEŻYCIA NIE MUSZĄ BYĆ DROGIE.',
    seeBudgetTips: 'ZOBACZ PORADY',
    modalAttractions: 'Główne Atrakcje',
    modalBudgetTips: 'Lokalne Porady Budżetowe',
    modalClose: 'Zamknij',
    modalBookNow: 'Zarezerwuj ten pakiet',
    successTitle: 'Zapisano pomyślnie!',
    successMsg: 'Dziękujemy! Od teraz będziesz otrzymywać najlepsze oferty budżetowe.',
    bookingTitle: 'Skonfiguruj budżetową podróż',
    bookingSummary: 'Podsumowanie wyjazdu',
    nights: 'nocy',
    totalEstimated: 'Szacowany koszt całkowity',
    bookSuccess: 'Podróż zarezerwowana!',
    bookSuccessMsg: 'Twój budżetowy plan podróży został potwierdzony. Pakuj się do Polski!',
    noDestSelected: 'Wybierz destynację, aby kontynuować planowanie.',
  }
};

export const TRUST_BADGES: TrustBadge[] = [
  {
    id: 'badge-1',
    iconName: 'Wallet',
    title: {
      EN: 'BEST PRICES',
      PL: 'GWARANCJA NAJNIŻSZYCH CEN'
    },
    description: {
      EN: 'Budget accommodation & meals hand-vetted.',
      PL: 'Ręcznie sprawdzane tanie noclegi i wyżywienie.'
    }
  },
  {
    id: 'badge-2',
    iconName: 'MapPin',
    title: {
      EN: 'LOCAL EXPERIENCES',
      PL: 'LOKALNE DOŚWIADCZENIA'
    },
    description: {
      EN: 'Authentic off-the-beaten-path trails.',
      PL: 'Autentyczne szlaki z dala od tłumów turystów.'
    }
  },
  {
    id: 'badge-3',
    iconName: 'ShieldCheck',
    title: {
      EN: 'TRUSTED & SAFE',
      PL: 'ZAUFANIE I BEZPIECZEŃSTWO'
    },
    description: {
      EN: 'Verified hosts, safe transits & local assistance.',
      PL: 'Zweryfikowani gospodarze, bezpieczny transport.'
    }
  },
  {
    id: 'badge-4',
    iconName: 'Headphones',
    title: {
      EN: 'SUPPORT 24/7',
      PL: 'WSPARCIE 24/7'
    },
    description: {
      EN: 'Emergency chat assistance anytime on your trip.',
      PL: 'Całodobowe wsparcie i pomoc na każdym etapie.'
    }
  }
];

export const BENEFITS: BenefitItem[] = [
  {
    iconName: 'Shield',
    title: {
      EN: 'RICH HISTORY & CULTURE',
      PL: 'BOGATA HISTORIA I KULTURA'
    },
    subtitle: {
      EN: 'From medieval castles to vibrant local festivals.',
      PL: 'Od średniowiecznych zamków po barwne festiwale.'
    }
  },
  {
    iconName: 'Compass',
    title: {
      EN: 'BEAUTIFUL NATURE',
      PL: 'PIĘKNA PRZYRODA'
    },
    subtitle: {
      EN: 'Pristine national parks, massive lake districts & high peaks.',
      PL: 'Nienaruszone parki narodowe, kraina jezior i wysokie szczyty.'
    }
  },
  {
    iconName: 'ChefHat',
    title: {
      EN: 'DELICIOUS FOOD',
      PL: 'WYŚMIENITA KUCHNIA'
    },
    subtitle: {
      EN: 'Traditional pierogi, hearty soups & exceptional bakeries.',
      PL: 'Tradycyjne pierogi, pożywne zupy i wyjątkowe piekarnie.'
    }
  },
  {
    iconName: 'Sparkles',
    title: {
      EN: 'AFFORDABLE TRAVEL',
      PL: 'PODRÓŻE W DOBREJ CENIE'
    },
    subtitle: {
      EN: 'Unbeatable value for accommodation, transport & dining.',
      PL: 'Niezrównany stosunek jakości do ceny noclegów i jedzenia.'
    }
  }
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'krakow',
    name: {
      EN: 'KRAKÓW',
      PL: 'KRAKÓW'
    },
    price: 109,
    duration: {
      EN: '3 DAYS / 2 NIGHTS',
      PL: '3 DNI / 2 NOCLEGI'
    },
    imageUrl: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=800&q=80',
    description: {
      EN: 'Kraków, the former royal capital, is famous for its well-preserved medieval core and Jewish quarter. Walk through the Rynek Główny (Europe\'s largest medieval town square), visit the stunning Wawel Royal Castle, and experience the vibrant culture of Kazimierz.',
      PL: 'Kraków, dawna stolica królewska, słynie z doskonale zachowanego średniowiecznego centrum i dzielnicy żydowskiej. Przejdź się po Rynku Głównym (największym średniowiecznym placu w Europie), odwiedź wspaniały Zamek Królewski na Wawelu i poczuj tętniącą życiem kulturę Kazimierza.'
    },
    attractions: [
      {
        name: { EN: 'Wawel Royal Castle', PL: 'Zamek Królewski na Wawelu' },
        description: {
          EN: 'A breathtaking castle residency that exhibits centuries of Polish kings, tapestries, and armor.',
          PL: 'Wspaniała rezydencja zamkowa przedstawiająca wieki panowania królów, kolekcje gobelinów i zbrojownię.'
        }
      },
      {
        name: { EN: 'Main Market Square (Rynek)', PL: 'Rynek Główny' },
        description: {
          EN: 'The bustling heart of the city featuring the historic Cloth Hall (Sukiennice) and St. Mary\'s Basilica.',
          PL: 'Tętniące życiem serce miasta z zabytkowymi Sukiennicami i Kościołem Mariackim.'
        }
      },
      {
        name: { EN: 'Kazimierz (Jewish Quarter)', PL: 'Kazimierz' },
        description: {
          EN: 'An artistic neighborhood full of trendy cafes, independent galleries, synagogues, and outstanding street food.',
          PL: 'Artystyczna dzielnica pełna klimatycznych kawiarni, galerii sztuki, synagog i pysznego ulicznego jedzenia.'
        }
      }
    ],
    budgetTips: {
      EN: [
        'Buy a 24-hour tram & bus ticket for just under €4 (approx. 17 PLN) for unlimited rides.',
        'Visit state museums for free on designated weekdays (e.g., Rynek Underground is free on Tuesdays!).',
        'Grab lunch at traditional "Milk Bars" (Bar Mleczny) for a rich, hot 2-course meal under €5.'
      ],
      PL: [
        'Kup bilet 24-godzinny na tramwaj i autobus za około 17 zł (poniżej 4€) na nieograniczone przejazdy.',
        'Odwiedzaj muzea państwowe w darmowe dni (np. Podziemia Rynku są bezpłatne we wtorki!).',
        'Jedz w tradycyjnych "Barach Mlecznych" na pyszny, dwudaniowy obiad za mniej niż 20 zł.'
      ]
    }
  },
  {
    id: 'gdansk',
    name: {
      EN: 'GDAŃSK',
      PL: 'GDAŃSK'
    },
    price: 99,
    duration: {
      EN: '3 DAYS / 2 NIGHTS',
      PL: '3 DNI / 2 NOCLEGI'
    },
    imageUrl: 'https://images.unsplash.com/photo-1566140967404-b878994e204c?auto=format&fit=crop&w=800&q=80',
    description: {
      EN: 'A gorgeous port city on the Baltic coast, Gdańsk is the amber capital of the world. Walk along the Motława River, admire the colorful facades of Długi Targ, and feel the history at Westerplatte and the Solidarity Museum.',
      PL: 'Piękne miasto portowe na wybrzeżu Bałtyku, Gdańsk to światowa stolica bursztynu. Spaceruj wzdłuż Motławy, podziwiaj kolorowe fasady Długiego Targu i poczuj historię na Westerplatte oraz w Europejskim Centrum Solidarności.'
    },
    attractions: [
      {
        name: { EN: 'Długi Targ (Long Market)', PL: 'Długi Targ' },
        description: {
          EN: 'The majestic main street lined with gorgeous renaissance merchant houses and Neptune Fountain.',
          PL: 'Majestatyczna główna ulica otoczona renesansowymi kamienicami i Fontanną Neptuna.'
        }
      },
      {
        name: { EN: 'The Crane (Żuraw)', PL: 'Żuraw Gdański' },
        description: {
          EN: 'The iconic 15th-century double-towered port crane, a masterpiece of medieval harbour engineering.',
          PL: 'Ikoniczny XV-wieczny podwójny żuraw portowy, arcydzieło średniowiecznej inżynierii portowej.'
        }
      },
      {
        name: { EN: 'St. Mary\'s Basilica', PL: 'Bazylika Mariacka' },
        description: {
          EN: 'One of the largest brick churches in the world, offering sweeping panoramic views from its tower.',
          PL: 'Jeden z największych ceglanych kościołów na świecie, oferujący wspaniałą panoramę z wieży.'
        }
      }
    ],
    budgetTips: {
      EN: [
        'Take the water tram F5 or F6 in summer to cruise along the river to Westerplatte cheaply.',
        'Buy amber jewelry from small workshops on Mariacka Street instead of tourist boutiques.',
        'Walk or take the short local train (SKM) to nearby Sopot beach for a scenic, free day out.'
      ],
      PL: [
        'Wypłyń tramwajem wodnym F5 lub F6 w sezonie letnim na tanie zwiedzanie rzeki aż do Westerplatte.',
        'Kupuj bursztyn w małych pracowniach na ul. Mariackiej zamiast w drogich butikach dla turystów.',
        'Jedź kolejką podmiejską SKM do Sopotu, by spędzić darmowy dzień na plaży i spacerze.'
      ]
    }
  },
  {
    id: 'warszawa',
    name: {
      EN: 'WARSAW',
      PL: 'WARSZAWA'
    },
    price: 109,
    duration: {
      EN: '3 DAYS / 2 NIGHTS',
      PL: '3 DNI / 2 NOCLEGI'
    },
    imageUrl: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=800&q=80',
    description: {
      EN: 'Poland\'s dynamic capital is a mixture of meticulous historical reconstructions and modern skyscrapers. Explore the UNESCO-listed Old Town, rebuilt from ruins, and visit the interactive Warsaw Uprising Museum and royal Łazienki Park.',
      PL: 'Dynamiczna stolica Polski to mieszanka starannych rekonstrukcji historycznych i nowoczesnych wieżowców. Poznaj wpisaną na listę UNESCO Starówkę, odbudowaną z gruzów, i odwiedź interaktywne Muzeum Powstania Warszawskiego oraz Łazienki Królewskie.'
    },
    attractions: [
      {
        name: { EN: 'Royal Castle & Castle Square', PL: 'Zamek Królewski i Plac Zamkowy' },
        description: {
          EN: 'The monumental square facing the historic royal palace, with Sigismund\'s Column standing tall.',
          PL: 'Monumentalny plac naprzeciw zamku królewskiego z kolumną Zygmunta III Wazy w centrum.'
        }
      },
      {
        name: { EN: 'Łazienki Royal Park', PL: 'Łazienki Królewskie' },
        description: {
          EN: 'A massive 76-hectare royal park complex with palaces on water, peacocks, and free Chopin concerts on summer Sundays.',
          PL: 'Olbrzymi park o powierzchni 76 hektarów z Pałacem na Wyspie, pawiami i darmowymi koncertami chopinowskimi w letnie niedziele.'
        }
      },
      {
        name: { EN: 'Palace of Culture and Science', PL: 'Pałac Kultury i Nauki' },
        description: {
          EN: 'The monumental Soviet-era building with a popular 30th-floor observation deck for a 360-degree city skyline.',
          PL: 'Monumentalny budynek z okresu PRL-u z tarasem widokowym na 30. piętrze, z którego widać panoramę miasta.'
        }
      }
    ],
    budgetTips: {
      EN: [
        'Take the free Vistula ferry crossing services during the sunny summer months.',
        'Thursday is the magic day: the Royal Castle, National Museum, and Zachęta Art Gallery have FREE admission.',
        'Use Veturilo bike share – the first 20 minutes of riding are completely free!'
      ],
      PL: [
        'Korzystaj z darmowych promów przez Wisłę, kursujących w miesiącach letnich.',
        'Czwartek to darmowy dzień: Zamek Królewski, Muzeum Narodowe i Zachęta oferują darmowe wejście.',
        'Wypożyczaj rowery Veturilo – pierwsze 20 minut jazdy jest całkowicie bezpłatne!'
      ]
    }
  },
  {
    id: 'zakopane',
    name: {
      EN: 'ZAKOPANE',
      PL: 'ZAKOPANE'
    },
    price: 89,
    duration: {
      EN: '3 DAYS / 2 NIGHTS',
      PL: '3 DNI / 2 NOCLEGI'
    },
    imageUrl: 'https://images.unsplash.com/photo-1542318041-9542a1be4fa1?auto=format&fit=crop&w=800&q=80',
    description: {
      EN: 'Nestled at the foot of the Tatra Mountains, Zakopane is Poland\'s winter capital and a hiking paradise. Experience traditional highlander (Góral) culture, taste Oscypek cheese, and hike to the breathtaking Morskie Oko lake.',
      PL: 'Położone u stóp Tatr, Zakopane to zimowa stolica Polski i raj dla miłośników wędrówek. Poznaj tradycyjną kulturę góralską, spróbuj oscypka i wybierz się na wędrówkę nad zapierające dech w piersiach Morskie Oko.'
    },
    attractions: [
      {
        name: { EN: 'Morskie Oko Lake', PL: 'Jezioro Morskie Oko' },
        description: {
          EN: 'A majestic alpine lake surrounded by steep granite peaks, named one of the most beautiful lakes on Earth.',
          PL: 'Majestatyczne polodowcowe jezioro otoczone starymi granitowymi szczytami, uznawane za jedno z najpiękniejszych na świecie.'
        }
      },
      {
        name: { EN: 'Kasprowy Wierch', PL: 'Kasprowy Wierch' },
        description: {
          EN: 'An iconic alpine ridge accessible by historic cable car, opening into spectacular multi-border ridges.',
          PL: 'Ikoniczny szczyt w Tatrach, na który wjedziesz zabytkową kolejką linową, otwierający widok na pasmo graniczne.'
        }
      },
      {
        name: { EN: 'Krupówki Street', PL: 'Ulica Krupówki' },
        description: {
          EN: 'The vibrant mountain pedestrian zone filled with local taverns, folk shops, and warm highlander music.',
          PL: 'Tętniący życiem deptak pełen regionalnych karczm, oscypków, rzemiosła i tradycyjnej kapeli góralskiej.'
        }
      }
    ],
    budgetTips: {
      EN: [
        'Avoid horse carriages and hike the asphalt road to Morskie Oko; it is an easy, gorgeous, and free walk.',
        'Stay in traditional wooden "Pokoje Gościnne" (homestays) slightly outside the center for high comfort under €20.',
        'Try grilled Oscypek with cranberry sauce at local stalls on Krupówki – a delicious hot treat under €1.50.'
      ],
      PL: [
        'Zamiast płacić za dorożki, wejdź drogą do Morskiego Oka pieszo; to łatwy, malowniczy i zdrowy spacer.',
        'Wybieraj tradycyjne kwatery i pokoje gościnne kawałek od Krupówek – są piękne, drewniane i bardzo tanie.',
        'Kupuj grillowanego oscypka z żurawiną od stoisk na Krupówkach – niesamowita ciepła przekąska za grosze.'
      ]
    }
  },
  {
    id: 'wroclaw',
    name: {
      EN: 'WROCŁAW',
      PL: 'WROCŁAW'
    },
    price: 99,
    duration: {
      EN: '3 DAYS / 2 NIGHTS',
      PL: '3 DNI / 2 NOCLEGI'
    },
    imageUrl: 'https://images.unsplash.com/photo-1596482151624-9548483b8b17?auto=format&fit=crop&w=800&q=80',
    description: {
      EN: 'The city of 100 bridges and endless charm, Wrocław is famous for its Gothic architecture, beautiful islands, and the hundreds of adorable bronze dwarfs hidden throughout the streets. It\'s a vibrant student city with a warm vibe.',
      PL: 'Miasto 100 mostów i nieskończonego uroku, Wrocław słynie z gotyckiej architektury, malowniczych wysp i setek uroczych krasnali z brązu ukrytych na ulicach. To tętniące życiem miasto studenckie o ciepłej atmosferze.'
    },
    attractions: [
      {
        name: { EN: 'Ostrów Tumski (Cathedral Island)', PL: 'Ostrów Tumski' },
        description: {
          EN: 'The oldest part of the city, illuminated by original gas lamps hand-lit every evening by a cloaked lamplighter.',
          PL: 'Najstarsza, zabytkowa część miasta, nastrojowo oświetlana co wieczór przez latarnika zapalającego lampy gazowe.'
        }
      },
      {
        name: { EN: 'Wrocław Market Square (Rynek)', PL: 'Rynek we Wrocławiu' },
        description: {
          EN: 'A massive historic square lined with incredibly colored townhouse complexes and the beautiful Gothic Old Town Hall.',
          PL: 'Ogromny, zabytkowy plac otoczony bajecznie kolorowymi kamienicami i gotyckim Ratuszem Staromiejskim.'
        }
      },
      {
        name: { EN: 'The Dwarf Hunt', PL: 'Poszukiwanie Krasnali' },
        description: {
          EN: 'Search for the 600+ miniature bronze dwarfs celebrating local historical trades, legends, and humor.',
          PL: 'Zabawa w odnajdywanie ponad 600 miniaturowych krasnali z brązu, z których każdy ma swoje imię i zawód.'
        }
      }
    ],
    budgetTips: {
      EN: [
        'Walk through the romantic islands of the Odra river; they are all connected by bridges and completely free.',
        'Eat a massive lunch at the student "Bar Miś" or similar historical milk bars for a fraction of restaurant costs.',
        'Download a free dwarf-finding app rather than buying paper maps to track your sightings.'
      ],
      PL: [
        'Spaceruj po uroczych wyspach odrzańskich – wszystkie są połączone mostami kładkowymi i darmowe.',
        'Kup pyszny obiad w studenckim "Barze Miś" lub innych barach mlecznych za ułamek ceny restauracyjnej.',
        'Pobierz darmową aplikację do szukania krasnali zamiast kupować papierowe mapy u przewodników.'
      ]
    }
  }
];

export const BUDGET_CATEGORIES = {
  EN: [
    {
      title: '🏠 Accommodation',
      tips: [
        'Choose "Pokoje Gościnne" (Private rooms) or cozy local hostels over large hotels. Prices start from just €15-€20 per night.',
        'Look for apartments on local sites or choose locations slightly outside the historic centers near train/tram stops.',
        'Consider mountain shelters (Schronisko) if hiking; they offer cheap communal rooms and unbeatable morning views.'
      ]
    },
    {
      title: '🍲 Dining & Food',
      tips: [
        'Always look for "Bar Mleczny" (Milk Bar) signs. These are state-subsidised cafeterias offering delicious, authentic Polish cuisine like pierogi and barszcz at incredible prices.',
        'Buy local sourdough bread, cheese (like twaróg or oscypek), and cold cuts from local morning markets ("Rynek") for a great, cheap picnic.',
        'Get hot street treats like Zapiekanka (toasted open-face baguette with mushrooms and cheese) for just €2-€3.'
      ]
    },
    {
      title: '🚌 Transportation',
      tips: [
        'Book intercity trains (PKP Intercity) exactly 30 days in advance to get promotional tickets with discounts up to 50%.',
        'Use the app "Jakdojade" to plan public transport journeys inside cities. It has cheap single-use and group tickets integrated.',
        'FlixBus and regional bus services (like local minibuses) are extremely cheap and connect even the smallest mountain towns.'
      ]
    },
    {
      title: '🎟️ Attractions',
      tips: [
        'Every major Polish city has at least one day when public museums have completely FREE entry. Plan your days accordingly!',
        'Explore local parks, botanical gardens, and old town squares which are completely free and rich in medieval history.',
        'Climb parish church towers for a fraction of the price of modern observation decks.'
      ]
    }
  ],
  PL: [
    {
      title: '🏠 Noclegi',
      tips: [
        'Wybieraj "Pokoje Gościnne" lub hostele zamiast drogich hoteli. Ceny zaczynają się już od 70-90 zł za dobę.',
        'Szukaj kwater kawałek poza ścisłym centrum, ale blisko przystanków tramwajowych lub stacji kolejowych.',
        'Górskie schroniska PTTK to doskonała opcja dla wędrowców, oferująca tanie noclegi i niesamowite widoki o poranku.'
      ]
    },
    {
      title: '🍲 Wyżywienie',
      tips: [
        'Szukaj tradycyjnych "Barów Mlecznych". Państwowo dotowane jadłodajnie oferują domowe pierogi, zupy i schabowe za grosze.',
        'Rób zakupy na lokalnych targowiskach ("ryneczkach") – świeże pieczywo, twaróg i wędliny pozwolą przygotować tani posiłek.',
        'Spróbuj kultowej zapiekanki na rynkach (np. na Placu Nowym w Krakowie) – olbrzymia porcja kosztuje zaledwie 10-15 zł.'
      ]
    },
    {
      title: '🚌 Transport',
      tips: [
        'Kupuj bilety na pociągi PKP Intercity z 30-dniowym wyprzedzeniem – upolujesz zniżki SuperPromo dochodzące do 50-70%.',
        'Używaj darmowej aplikacji "Jakdojade" do wyszukiwania połączeń i kupowania biletów komunikacji miejskiej.',
        'Autobusy FlixBus oraz lokalne busy są bardzo tanie i dojadą nawet do najmniejszych zakątków kraju.'
      ]
    },
    {
      title: '🎟️ Atrakcje',
      tips: [
        'Każde duże miasto w Polsce ma wyznaczony dzień tygodnia, w którym muzea państwowe mają DARMOWY wstęp. Sprawdź to wcześniej!',
        'Zwiedzaj starówki, rynki i bezpłatne parki narodowe/krajobrazowe, które skrywają setki lat niesamowitej historii.',
        'Wchodź na wieże kościelne, by podziwiać widoki – bilet kosztuje ułamek ceny komercyjnych tarasów widokowych.'
      ]
    }
  ]
};
