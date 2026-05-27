// /**
//  * M&P ASSOCIATES - Premium Pre-Owned Cars
//  * Core Application Javascript
//  */

// // Comprehensive Specifications Database for Certified Units
// const CAR_DATA = {
//   "HYUNDAI_CRETA": {
//     name: "HYUNDAI CRETA",
//     price: "₹4.90 Lakh",
//     year: "2015",
//     fuel: "Petrol",
//     kms: "59,000 Kms",
//     transmission: "Manual",
//     owners: "1st Owner",
//     color: "White",
//     owner: "1st Owner",
//     variant: "SX+",
//     fueltype: "Petrol",
//     state: "Delhi",
//     photos: [
//       "./assets/car1.1.jpeg",
//       "./assets/car1.3.jpeg",
//       "./assets/car1.6.jpeg",
//       "./assets/car1.7.jpeg",
//       "./assets/car1.8.jpeg",
//       "./assets/car1.9.jpeg",
//       "./assets/car1.10.jpeg",
//       "./assets/car1.11.jpeg",
//       "./assets/car1.13.jpeg",
//       "./assets/car1.12.jpeg",
//     ],
//     description: "Experience the ultimate road presence with this company-maintained, pristine HYUNDAI CRETA. It offers unbeatable off-road resilience and unmatched highway comfort. Features meticulously logged showroom service history, clean body panels, and non-accidental guarantee certified by M&P Associates.",
//     features: []
//   },
//   "FORD_ENDEAVOUR": {
//     name: "FORD ENDEAVOUR",
//     price: "₹18.90 Lakh",
//     year: "2019",
//     fuel: "Diesel",
//     kms: "1.26k Kms",
//     transmission: "Manual",
//     owners: "1st Owner",
//     color: "White",
//     owner: "1st Owner",
//     variant: "Titanium",
//     fueltype: "Diesel",
//     state: "Delhi",
//     photos: [
//       "./assets/car2.1.jpeg",
//       "./assets/car2.2.jpeg",
//       "./assets/car2.3.jpeg",
//       "./assets/car2.4.jpeg",
//       "./assets/car2.5.jpeg",
//       "./assets/car2.6.jpeg",
//       "./assets/car2.7.jpeg",
//       "./assets/car2.8.jpeg",
//       "./assets/car2.9.jpeg",
//       "./assets/car2.10.jpeg",
//       "./assets/car2.11.jpeg",
      
//     ],
//     description: "This FORD ENDEAVOUR combines high-quality engineering with segment-first ride dynamics. Known for superb high-speed stability, pristine ride comfort. Kept in absolute mint condition inside a covered garage, guaranteed 100% non-accidental structural integrity.",
//     features: []
//   },
//   "RENAULT_DUSTER": {
//     name: "RENAULT DUSTER",
//     price: "₹4.85 Lakh",
//     year: "2018",
//     fuel: "Diesel",
//     kms: "68000 Kms",
//     transmission: "Manual",
//     owners: "2nd Owner",
//     color: "Brown",
//     owner: "2nd Owner",
//     variant: "RXZ 4x4",
//     fueltype: "Diesel",
//     state: "Delhi",
//     photos: [
//       "./assets/car3.1.jpeg",
//       "./assets/car3.2.jpeg",
//       "./assets/car3.3.jpeg",
//       "./assets/car3.4.jpeg",
//       "./assets/car3.5.jpeg",
//       "./assets/car3.6.jpeg",
//       "./assets/car3.7.jpeg",
//       "./assets/car3.8.jpeg",
//       "./assets/car3.9.jpeg",
//       "./assets/car3.10.jpeg",
//       "./assets/car3.11.jpeg",

//     ],
//     description: "RENAULT DUSTER comes with an insurance (till feb 2027), with immaculate condition. Amazing car to own with guaranteed 100% non-accidental structural integrity.",
//     features: []
//   },
//   "TOYOTA_FORTUNER": {
//     name: "TOYOTA FORTUNER",
//     price: "₹21.50 Lakh",
//     year: "2017",
//     fuel: "Diesel",
//     kms: "1.40k Kms",
//     transmission: "Automatic",
//     owners: "1st Owner",
//     color: "White",
//     owner: "1st Owner",
//     variant: "4x2",
//     fueltype: "Diesel",
//     state: "Delhi",
//     photos: [
//       "./assets/car4.1.jpeg",
//       "./assets/car4.2.jpeg",
//       "./assets/car4.3.jpeg",
//       "./assets/car4.4.jpeg",
//       "./assets/car4.5.jpeg",
//       "./assets/car4.6.jpeg",
//       "./assets/car4.7.jpeg",
//       "./assets/car4.8.jpeg",
//       "./assets/car4.9.jpeg",
//       "./assets/car4.10.jpeg",
//       "./assets/car4.11.jpeg",
//     ],
//     description: "Insured TOYOTA FORTUNER on your way. Double certified by M&P Associates, absolute zero crash history. Legender shape converted. Flawless vehicle",
//     features: []
//   },
//   "INNOVA_CRYSTA": {
//     name: "INNOVA_CRYSTA",
//     price: "₹12 Lakh",
//     year: "2018",
//     fuel: "Diesel",
//     kms: "1.05k Kms",
//     transmission: "Manual",
//     owners: "1st Owner",
//     color: "Grey",
//     owner: "1st Owner",
//     variant: "V",
//     fueltype: "Diesel",
//     state: " ",
//     photos: [
//       "./assets/car5.1.jpeg",
//       "./assets/car5.2.jpeg",
//       "./assets/car5.3.jpeg",
//       "./assets/car5.4.jpeg",
//       "./assets/car5.5.jpeg",
//       "./assets/car5.6.jpeg",
//       "./assets/car5.7.jpeg",
//       "./assets/car5.8.jpeg",
//     ],
//     description: "INNOVA CRYSTA on your way. Double certified by M&P Associates, absolute zero crash history.",
//     features: []
//   },
//   "HONDA_CITY": {
//     name: "HONDA CITY",
//     price: "₹4.10 Lakh",
//     year: "2018",
//     fuel: "Petrol",
//     kms: "55000 Kms",
//     transmission: "Automatic",
//     owners: "1st Owner",
//     color: "White",
//     owner: "1st Owner",
//     variant: "ZX CVT",
//     fueltype: "Petrol",
//     state: "HR10",
//     photos: [
//       "./assets/car6.1.jpeg",
//       "./assets/car6.2.jpeg",
//       "./assets/car6.3.jpeg",
//       "./assets/car6.4.jpeg",
//       "./assets/car6.5.jpeg",
//       "./assets/car6.6.jpeg",
//       "./assets/car6.7.jpeg",
//       "./assets/car6.8.jpeg",
//       "./assets/car6.9.jpeg",
//       "./assets/car6.11.jpeg",
//       "./assets/car6.12.jpeg",
//       "./assets/car6.13.jpeg",
//     ],
//     description: "HONDA CITY on your way. Double certified by M&P Associates, absolute zero crash history.",
//     features: []
//   },
//   "HYUNDAI_CRETA_22": {
//     name: "HYUNDAI CRETA",
//     price: "₹12 Lakh",
//     year: "2022",
//     fuel: "Petrol",
//     kms: "60,000 Kms",
//     transmission: "Automatic",
//     owners: "1st Owner",
//     color: "White",
//     owner: "1st Owner",
//     variant: "1.5 MPI SX",
//     fueltype: "Petrol",
//     state: "HR10 (Gurugram)",
//     photos: [
//       "./assets/car7.1.jpeg",
//       "./assets/car7.2.jpeg",
//       "./assets/car7.3.jpeg",
//       "./assets/car7.4.jpeg",
//       "./assets/car7.5.jpeg",
//       "./assets/car7.6.jpeg",
//       "./assets/car7.7.jpeg",
//     ],
//     description: "Experience the ultimate road presence with this company-maintained, pristine HYUNDAI CRETA. Features are Panaromic sunroof, Navigation System, Alloy Wheels, Well Maintained, under extended Warranty till december 2026 , and non-accidental guarantee certified by M&P Associates.",
//     features: []
//   },
//   "GRAND_VITARA": {
//     name: "GRAND VITARA",
//     price: "₹10.50 Lakh",
//     year: "2023",
//     fuel: "Petrol",
//     kms: "30000 Kms",
//     transmission: "Manual",
//     owners: "1st Owner",
//     color: "White",
//     owner: "1st Owner",
//     variant: "DELTA",
//     fueltype: "Petrol",
//     state: "Delhi",
//     photos: [
//       "./assets/car8.1.jpeg",
//       "./assets/car8.2.jpeg",
//       "./assets/car8.3.jpeg",
//       "./assets/car8.4.jpeg",
//       "./assets/car8.5.jpeg",
//       "./assets/car8.6.jpeg",
//       "./assets/car8.7.jpeg",
//       "./assets/car8.8.jpeg",
//       "./assets/car8.9.jpeg",
//       "./assets/car8.10.jpeg",
//       "./assets/car8.11.jpeg",
//       "./assets/car8.12.jpeg",
//     ],
//     description: "Experience the ultimate road presence with this company-maintained, pristine GRAND VITARA. Features 5 years extended warranty till july 2028, push start, Accessories worth Rs. 50000 and non-accidental guarantee certified by M&P Associates.",
//     features: []
//   },
//   "INNOVA_CRYSTA_18": {
//     name: "INNOVA CRYSTA",
//     price: "₹11.50 Lakh",
//     year: "2018",
//     fuel: "DIESEL",
//     kms: "60000 Kms",
//     transmission: "Manual",
//     owners: "1st Owner",
//     color: "Silver",
//     owner: "1st Owner",
//     variant: "2.4G",
//     fueltype: "Diesel",
//     state: "Delhi",
//     photos: [
//       "./assets/ car9.1.jpeg",
//       "./assets/car9.2.jpeg",
//       "./assets/car9.3.jpeg",
//       "./assets/car9.4.jpeg",
//       "./assets/car9.5.jpeg",
//       "./assets/car9.6.jpeg",
//       "./assets/car9.7.jpeg",
//       "./assets/car9.8.jpeg",
//       "./assets/car9.9.jpeg",
//       "./assets/car9.10.jpeg",
//     ],
//     description: "Experience the ultimate road presence with this company-maintained, pristine INNOVA CRYSTA. It offers unbeatable off-road resilience and unmatched highway comfort. Non-accidental guarantee certified by M&P Associates.",
//     features: []
//   },
//   "FORD_ENDEAVOUR_19": {
//     name: "FORD ENDEAVOUR",
//     price: "₹16.75 Lakh",
//     year: "2019",
//     fuel: "DIESEL",
//     kms: "1,10,000 Kms",
//     transmission: "Automatic",
//     owners: "2nd Owner",
//     color: "Silver",
//     owner: "2nd Owner",
//     variant: "2.2 Auto 4x2 Titanium Plus",
//     fueltype: "Diesel",
//     state: "Delhi",
//     photos: [
//       "./assets/car10.1.jpeg",
//       "./assets/car10.2.jpeg",
//       "./assets/car10.3.jpeg",
//       "./assets/car10.4.jpeg",
//       "./assets/car10.5.jpeg",
//       "./assets/car10.6.jpeg",
//       "./assets/car10.7.jpeg",
//       "./assets/car10.8.jpeg",
//       "./assets/car10.9.jpeg",
   
//     ],
//     description: "Experience the ultimate road presence with this company-maintained, pristine FORD ENDEAVOUR. Features - Alloys Wheels, Sunroof, Leather seats, New tyres, Immaculate condition and non-accidental guarantee certified by M&P Associates.",
//     features: []
//   },
//   "INNOVA_CRYSTA_17": {
//     name: "INNOVA CRYSTA",
//     price: "₹11.75 Lakh",
//     year: "2017",
//     fuel: "DIESEL",
//     kms: "1.70k Kms",
//     transmission: "Manual",
//     owners: "1st Owner",
//     color: "A.Bronze",
//     owner: "1st Owner",
//     variant: "2.4Z, 7 seater",
//     fueltype: "Diesel",
//     state: "HR12 (Rohtak)",
//     photos: [
//       "./assets/car11.1.jpeg",
//       "./assets/car11.2.jpeg",
//       "./assets/car11.3.jpeg",
//       "./assets/car11.4.jpeg",
//       "./assets/car11.5.jpeg",
//       "./assets/car11.6.jpeg",
//       "./assets/car11.7.jpeg",
//       "./assets/car11.8.jpeg",
//       "./assets/car11.9.jpeg",
//       "./assets/car11.10.jpeg",
//       "./assets/car11.11.jpeg",
//       "./assets/car11.12.jpeg",
   
//     ],
//     description: "Experience the ultimate road presence with this company-maintained, pristine FORD ENDEAVOUR. Features - Alloys Wheels, Push Start, Immaculate condition and non-accidental guarantee certified by M&P Associates.",
//     features: []
//   },

//   "JEEP_COMPASS_18": {
//     name: "JEEP COMPASS",
//     price: "₹8.50 Lakh",
//     year: "2018",
//     fuel: "PETROL",
//     kms: "88000 Kms",
//     transmission: "Automatic",
//     owners: "1st Owner",
//     color: "White",
//     owner: "1st Owner",
//     variant: "LIMITED RWD",
//     fueltype: "PETROL",
//     state: "HR26 Haryana",
//     photos: [
//       "./assets/car12.1.jpeg",
//       "./assets/car12.2.jpeg",
//       "./assets/car12.3.jpeg",
//       "./assets/car12.4.jpeg",
//       "./assets/car12.5.jpeg",
//       "./assets/car12.6.jpeg",
//       "./assets/car12.7.jpeg",
//       "./assets/car12.8.jpeg",
//       "./assets/car12.9.jpeg",
//       "./assets/car12.10.jpeg",
//       "./assets/car12.11.jpeg",
   
//     ],
//     description: "Experience the ultimate road presence with this company-maintained, pristine JEEP COMPASS. Features - Features no. 9595, Alloys Wheels, Push Start, Immaculate condition and non-accidental guarantee certified by M&P Associates.",
//     features: []
//   },

//   "JEEP_COMPASS_19": {
//     name: "JEEP COMPASS",
//     price: "₹9.50 Lakh",
//     year: "2019",
//     fuel: "PETROL",
//     kms: "56000 Kms",
//     transmission: "Automatic (DCT)",
//     owners: "1st Owner",
//     color: "Dual tone Grey + Black",
//     owner: "1st Owner",
//     variant: "2.0 LIMITED+",
//     fueltype: "PETROL",
//     state: "PB03 (Bathinda)",
//     photos: [
//       "./assets/car13.1.jpeg",
//       "./assets/car13.2.jpeg",
//       "./assets/car13.3.jpeg",
//       "./assets/car13.4.jpeg",
//       "./assets/car13.5.jpeg",
//       "./assets/car13.6.jpeg",
//       "./assets/car13.7.jpeg",
   
//     ],
//     description: "Experience the ultimate road presence with this company-maintained, pristine JEEP COMPASS. Features - Panoramic sunroof, Alloys Wheels, Push Start, Dual tone, Immaculate condition and non-accidental guarantee certified by M&P Associates.",
//     features: []
//   },
//   "SWIFT_DZIRE": {
//     name: "SWIFT DZIRE",
//     price: "₹4.50 Lakh",
//     year: "2017",
//     fuel: "PETROL",
//     kms: "53000 Kms",
//     transmission: "Automatic",
//     owners: "1st Owner",
//     color: "White",
//     owner: "1st Owner",
//     variant: "DZIRE VXI",
//     fueltype: "PETROL",
//     state: "Delhi",
//     photos: [
//       "./assets/car14.1.jpeg",
//       "./assets/car14.2.jpeg",
//       "./assets/car14.3.jpeg",
//       "./assets/car14.4.jpeg",
//       "./assets/car14.5.jpeg",
//       "./assets/car14.6.jpeg",
//       "./assets/car14.7.jpeg",
//       "./assets/car14.8.jpeg",
//       "./assets/car14.9.jpeg",
//       "./assets/car14.10.jpeg",
//       "./assets/car14.11.jpeg",
//       "./assets/car14.12.jpeg",
   
//     ],
//     description: "Experience the ultimate road presence with this company-maintained, pristine JEEP COMPASS. Features - company music system, Steering maunted control, Alloys Wheels, Push Start, New tyre, Immaculate condition and non-accidental guarantee certified by M&P Associates.",
//     features: []
//   },

//   "TOYOTA_FORTUNER_20": {
//     name: "TOYOTA FORTUNER",
//     price: "₹25.50 Lakh",
//     year: "2020",
//     fuel: "DIESEL",
//     kms: "53000 Kms",
//     transmission: "Automatic",
//     owners: "2nd Owner",
//     color: "White",
//     owner: "2nd Owner",
//     variant: "SIGMA 4",
//     fueltype: "DIESEL",
//     state: "UP15 (Meerut) ",
//     photos: [
//       "./assets/car15.1.jpeg",
//       "./assets/car15.2.jpeg",
//       "./assets/car15.3.jpeg",
//       "./assets/car15.4.jpeg",
//       "./assets/car15.5.jpeg",
//       "./assets/car15.6.jpeg",
//       "./assets/car15.7.jpeg",
//       "./assets/car15.8.jpeg",
//       "./assets/car15.9.jpeg",
//       "./assets/car15.10.jpeg",
//       "./assets/car15.11.jpeg",
//     ],
//     description: "Experience the ultimate road presence with this company-maintained, pristine TOYOTA FORTUNER. It offers unbeatable off-road resilience and unmatched highway comfort. Features meticulously logged showroom service history, clean body panels, and non-accidental guarantee certified by M&P Associates.",
//     features: []
//   },
//   "TOYOTA_FORTUNER_18": {
//     name: "TOYOTA FORTUNER",
//     price: "₹22.50 Lakh",
//     year: "2018",
//     fuel: "DIESEL",
//     kms: "1.05k Kms",
//     transmission: "Automatic",
//     owners: "1st Owner",
//     color: "White",
//     owner: "1st Owner",
//     variant: "4x2",
//     fueltype: "DIESEL",
//     state: "Delhi",
//     photos: [
//       "./assets/car16.1.jpeg",
//       "./assets/car16.2.jpeg",
//       "./assets/car16.3.jpeg",
//       "./assets/car16.4.jpeg",
//       "./assets/car16.5.jpeg",
//       "./assets/car16.6.jpeg",
//       "./assets/car16.7.jpeg",
//       "./assets/car16.8.jpeg",
//       "./assets/car16.9.jpeg",
//       "./assets/car16.10.jpeg",
//     ],
//     description: "Experience the ultimate road presence with this company-maintained, pristine TOYOTA FORTUNER. It offers unbeatable off-road resilience and unmatched highway comfort. Features meticulously logged showroom service history, clean body panels, and non-accidental guarantee certified by M&P Associates.",
//     features: []
//   },
//   "SCORPIO": {
//     name: "SCORPIO N",
//     price: "₹17.50 Lakh",
//     year: "2022",
//     fuel: "DIESEL",
//     kms: "55000 Kms",
//     transmission: "Automatic",
//     owners: "1st Owner",
//     color: "Green",
//     owner: "1st Owner",
//     variant: "Z8L 2WD",
//     fueltype: "DIESEL",
//     state: "Delhi",
//     photos: [
//       "./assets/car17.1.jpeg",
//       "./assets/car17.2.jpeg",
//       "./assets/car17.3.jpeg",
//       "./assets/car17.4.jpeg",
//       "./assets/car17.5.jpeg",
//       "./assets/car17.6.jpeg",
//       "./assets/car17.7.jpeg",
//       "./assets/car17.8.jpeg",
//       "./assets/car17.9.jpeg",
//       "./assets/car17.10.jpeg",
//       "./assets/car17.11.jpeg",
//       "./assets/car17.12.jpeg",
//     ],
//     description: "Experience the ultimate road presence with this company-maintained, pristine SCORPIO. It offers unbeatable off-road resilience and unmatched highway comfort. Features - Fancy number 6669, well maintained, and non-accidental guarantee certified by M&P Associates.",
//     features: []
//   },

//   "KIA_CARENS": {
//     name: "KIA CARENS",
//     price: "₹14.50 Lakh",
//     year: "2022",
//     fuel: "DIESEL",
//     kms: "30000 Kms",
//     transmission: "Automatic",
//     owners: "1st Owner",
//     color: "Black",
//     owner: "1st Owner",
//     variant: "1.5 LUXURY+",
//     fueltype: "DIESEL",
//     state: "HR05 (Karnal)",
//     photos: [
//       "./assets/car18.1.jpeg",
//       "./assets/car18.2.jpeg",
//       "./assets/car18.3.jpeg",
//       "./assets/car18.4.jpeg",
//       "./assets/car18.5.jpeg",
//       "./assets/car18.6.jpeg",
//       "./assets/car18.7.jpeg",
//       "./assets/car18.8.jpeg",
//       "./assets/car18.9.jpeg",
//       "./assets/car18.10.jpeg",
//       "./assets/car18.11.jpeg",
//       "./assets/car18.12.jpeg",
//       "./assets/car18.13.jpeg",
//     ],
//     description: "Experience the ultimate road presence with this company-maintained, pristine KIA CARENS. It offers unbeatable off-road resilience and unmatched highway comfort. Features - Electric sunroof, 6 Air bags, Push start, 6 seater, well maintained, and non-accidental guarantee certified by M&P Associates.",
//     features: []
//   },

//   "KIA_SELTOS": {
//     name: "KIA SELTOS",
//     price: "₹8.750 Lakh",
//     year: "2021",
//     fuel: "DIESEL",
//     kms: "77000 Kms",
//     transmission: "Manual",
//     owners: "1st Owner",
//     color: "Gravity Grey",
//     owner: "1st Owner",
//     variant: "1.5 HTK+",
//     fueltype: "DIESEL",
//     state: "HR36 (Rewari)",
//     photos: [
//       "./assets/car19.1.jpeg",
//       "./assets/car19.2.jpeg",
//       "./assets/car19.3.jpeg",
//       "./assets/car19.4.jpeg",
//       "./assets/car19.5.jpeg",
//       "./assets/car19.6.jpeg",
//       "./assets/car19.7.jpeg",
//       "./assets/car19.8.jpeg",
//       "./assets/car19.9.jpeg",
//       "./assets/car19.10.jpeg",
//       "./assets/car19.11.jpeg",
//       "./assets/car19.12.jpeg",
//       "./assets/car19.13.jpeg",
//     ],
//     description: "Experience the ultimate road presence with this company-maintained, pristine KIA SELTOS. It offers unbeatable off-road resilience and unmatched highway comfort. Features - Alloy wheels, Push start, Immaculate condition, Insurance till JULY 2026, well maintained, and non-accidental guarantee certified by M&P Associates.",
//     features: []
//   },
// };

// document.addEventListener('DOMContentLoaded', () => {
//   // Initialize all features
//   initMobileNavbar();
//   initHeaderScroll();
//   initCarCarousel();
//   initSmoothScroll();
//   initScrollReveal();
//   initCTAHanders();
//   initCarDetailsPage();
// });

// /**
//  * 1. Mobile Hamburger Menu & Slide-down Navigation
//  */
// function initMobileNavbar() {
//   const hamburgerBtn = document.getElementById('mobile-menu-btn');
//   const mobileMenu = document.getElementById('mobile-menu');
//   const menuLinks = document.querySelectorAll('.mobile-menu-link');

//   if (!hamburgerBtn || !mobileMenu) return;

//   const toggleMenu = () => {
//     const isOpen = hamburgerBtn.classList.contains('nav-open');
//     if (isOpen) {
//       // Close menu
//       hamburgerBtn.classList.remove('nav-open');
//       mobileMenu.classList.add('hidden');
//       document.body.style.overflow = '';
//     } else {
//       // Open menu
//       hamburgerBtn.classList.add('nav-open');
//       mobileMenu.classList.remove('hidden');
//       document.body.style.overflow = 'hidden'; // Prevent background scrolling
//     }
//   };

//   hamburgerBtn.addEventListener('click', toggleMenu);

//   // Close menu when a link is clicked
//   menuLinks.forEach(link => {
//     link.addEventListener('click', () => {
//       hamburgerBtn.classList.remove('nav-open');
//       mobileMenu.classList.add('hidden');
//       document.body.style.overflow = '';
//     });
//   });
// }

// /**
//  * 2. Header Scroll Shadow & Sticky Shrink Effect
//  */
// function initHeaderScroll() {
//   const header = document.getElementById('sticky-header');
//   if (!header) return;

//   const handleScroll = () => {
//     if (window.scrollY > 20) {
//       header.classList.add('scrolled');
//     } else {
//       header.classList.remove('scrolled');
//     }
//   };

//   // Run on mount in case page loads scrolled down
//   handleScroll();
//   window.addEventListener('scroll', handleScroll, { passive: true });
// }

// /**
//  * 3. Featured Used Cars Carousel (Manual Desktop Arrows + Swipe with Dynamic Dots)
//  */
// function initCarCarousel() {
//   const carousel = document.getElementById('cars-carousel');
//   const prveBtn = document.getElementById('carousel-prev');
//   const nextBtn = document.getElementById('carousel-next');
//   const dotsContainer = document.getElementById('carousel-dots');
//   const viewAllBtn = document.getElementById('view-all-cars-btn');
//   const viewAllText = document.getElementById('view-all-text');
//   const carouselControls = document.getElementById('carousel-controls');
//   const priceSortSelect = document.getElementById('price-sort-select');

//   if (!carousel) return;

//   let isGridView = false;
//   const originalCardOrder = Array.from(carousel.querySelectorAll('.car-card'));

//   const parseCarPrice = (priceText) => {
//     if (!priceText) return 0;

//     const normalizedPrice = String(priceText).toLowerCase().replace(/,/g, '').trim();
//     const numericValue = parseFloat(normalizedPrice.replace(/[^0-9.]/g, '')) || 0;

//     if (normalizedPrice.includes('crore') || normalizedPrice.includes('cr')) {
//       return numericValue * 100;
//     }

//     return numericValue;
//   };

//   const getCardPriceValue = (card) => {
//     const carId = card.getAttribute('data-car-id') || card.querySelector('.view-details-btn')?.getAttribute('data-car-id');
//     const carPrice = carId && CAR_DATA[carId] ? CAR_DATA[carId].price : '';
//     return parseCarPrice(carPrice);
//   };

//   const updateCarouselDots = () => {
//     const cards = carousel.querySelectorAll('.car-card');
//     const totalCards = cards.length;

//     if (!dotsContainer || totalCards === 0) return;

//     dotsContainer.innerHTML = '';
//     for (let i = 0; i < totalCards; i++) {
//       const dot = document.createElement('button');
//       dot.className = `w-2.5 h-2.5 rounded-full bg-slate-300 transition-all duration-300 ${i === 0 ? 'bg-primary-brand w-6' : ''}`;
//       dot.setAttribute('aria-label', `Go to car slide ${i + 1}`);
//       dot.addEventListener('click', () => {
//         const step = getCardWidth();
//         carousel.scrollTo({ left: i * step, behavior: 'smooth' });
//       });
//       dotsContainer.appendChild(dot);
//     }
//   };

//   const sortCarCardsByPrice = (sortType) => {
//     const cardsToSort = Array.from(carousel.querySelectorAll('.car-card'));

//     let sortedCards = [...cardsToSort];
//     if (sortType === 'low-high') {
//       sortedCards.sort((a, b) => getCardPriceValue(a) - getCardPriceValue(b));
//     } else if (sortType === 'high-low') {
//       sortedCards.sort((a, b) => getCardPriceValue(b) - getCardPriceValue(a));
//     } else {
//       sortedCards = [...originalCardOrder];
//     }

//     sortedCards.forEach(card => carousel.appendChild(card));
//     carousel.scrollTo({ left: 0, behavior: 'smooth' });
//     updateCarouselDots();
//   };

//   const getCardWidth = () => {
//     const card = carousel.querySelector('.car-card');
//     if (!card) return 300;
//     // Include the gap (usually 16px to 24px in Tailwind)
//     const style = window.getComputedStyle(carousel);
//     const gap = parseFloat(style.columnGap || style.gap) || 20;
//     return card.offsetWidth + gap;
//   };

//   // Scroll carousel next
//   if (nextBtn) {
//     nextBtn.addEventListener('click', () => {
//       if (isGridView) return;
//       const step = getCardWidth();
//       carousel.scrollBy({ left: step, behavior: 'smooth' });
//     });
//   }

//   // Scroll carousel prev
//   if (prveBtn) {
//     prveBtn.addEventListener('click', () => {
//       if (isGridView) return;
//       const step = getCardWidth();
//       carousel.scrollBy({ left: -step, behavior: 'smooth' });
//     });
//   }

//   // Create & Manage Pagination Dots
//   const cards = carousel.querySelectorAll('.car-card');
//   const totalCards = cards.length;
  
//   if (dotsContainer && totalCards > 0) {
//     updateCarouselDots();

//     // Scroll listener to update active dot with debouncing
//     let scrollTimeout;
//     carousel.addEventListener('scroll', () => {
//       if (isGridView) return;
//       clearTimeout(scrollTimeout);
//       scrollTimeout = setTimeout(() => {
//         const step = getCardWidth();
//         if (step <= 0) return;
//         const scrollIndex = Math.round(carousel.scrollLeft / step);
//         const dots = dotsContainer.children;
//         for (let i = 0; i < dots.length; i++) {
//           if (dots[i]) {
//             if (i === scrollIndex) {
//               dots[i].className = 'w-2.5 h-2.5 rounded-full bg-primary-brand w-6 transition-all duration-300';
//             } else {
//               dots[i].className = 'w-2.5 h-2.5 rounded-full bg-slate-300 transition-all duration-300';
//             }
//           }
//         }
//       }, 50);
//     }, { passive: true });
//   }

//    // "View All Cars" Interactive Toggle for Carousel <-> Grid View
//   if (viewAllBtn) {
//     viewAllBtn.addEventListener('click', () => {
//       isGridView = !isGridView;
//       const cardsList = carousel.querySelectorAll('.car-card');

//       if (isGridView) {
//         // Switch to beautiful grid layout (rows & columns)
//         carousel.className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-6 select-none";
        
//         cardsList.forEach(card => {
//           card.classList.remove('snap-start', 'shrink-0', 'w-[280px]', 'sm:w-[320px]');
//           card.classList.add('w-full');
//         });

//         // Hide slider arrows and dots
//         if (carouselControls) {
//           carouselControls.classList.add('invisible', 'pointer-events-none', 'opacity-0');
//         }
//         if (dotsContainer) dotsContainer.classList.add('hidden');

//         // Scroll smoothly to start of section so cards can be viewed from top
//         carousel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

//         if (viewAllText) {
//           viewAllText.innerHTML = 'View as Slider <i class="fa-solid fa-arrows-left-right ml-1"></i>';
//         }
//       } else {
//         // Toggle back to horizontal carousel
//         carousel.className = "flex overflow-x-auto snap-x snap-mandatory gap-6 hide-scrollbar pb-6 select-none -mx-4 px-4 lg:mx-0 lg:px-0";
        
//         cardsList.forEach(card => {
//           card.classList.remove('w-full');
//           card.classList.add('snap-start', 'shrink-0', 'w-[280px]', 'sm:w-[320px]');
//         });

//         // Restore controls and dots
//         if (carouselControls) {
//           carouselControls.classList.remove('invisible', 'pointer-events-none', 'opacity-0');
//         }
//         if (dotsContainer) dotsContainer.classList.remove('hidden');

//         if (viewAllText) {
//           viewAllText.innerHTML = 'View All Cars →';
//         }
//       }
//     });
//   }

//   // Price sorting for Featured Used Cars
//   if (priceSortSelect) {
//     priceSortSelect.addEventListener('change', () => {
//       sortCarCardsByPrice(priceSortSelect.value);
//     });
//   }

//   // Dynamic swipe interaction visual indicator helper (no-op needed on desktop, active on touch)
//   let isDown = false;
//   let startX;
//   let scrollLeft;

//   carousel.addEventListener('mousedown', (e) => {
//     if (isGridView) return;
//     isDown = true;
//     carousel.classList.add('active');
//     startX = e.pageX - carousel.offsetLeft;
//     scrollLeft = carousel.scrollLeft;
//   });

//   carousel.addEventListener('mouseleave', () => {
//     isDown = false;
//     carousel.classList.remove('active');
//   });

//   carousel.addEventListener('mouseup', () => {
//     isDown = false;
//     carousel.classList.remove('active');
//   });

//   carousel.addEventListener('mousemove', (e) => {
//     if (!isDown || isGridView) return;
//     e.preventDefault();
//     const x = e.pageX - carousel.offsetLeft;
//     const walk = (x - startX) * 1.5; // Scroll speed multiplier
//     carousel.scrollLeft = scrollLeft - walk;
//   });
// }

// /**
//  * 4. Smooth Anchor Scroll Navigation with Active State Indicator
//  */
// function initSmoothScroll() {
//   const links = document.querySelectorAll('a[href^="#"]');

//   links.forEach(link => {
//     link.addEventListener('click', function(e) {
//       const targetId = this.getAttribute('href');
//       if (targetId === '#') return;

//       const targetSection = document.querySelector(targetId);
//       if (targetSection) {
//         e.preventDefault();
        
//         // Offset header height
//         const header = document.querySelector('header');
//         const headerOffset = header ? header.offsetHeight : 80;
//         const position = targetSection.getBoundingClientRect().top + window.scrollY - headerOffset;

//         window.scrollTo({
//           top: position,
//           behavior: 'smooth'
//         });

//         // Set active class in navbar
//         document.querySelectorAll('.nav-link').forEach(nav => nav.classList.remove('active'));
//         if (this.classList.contains('nav-link')) {
//           this.classList.add('active');
//         }
//       }
//     });
//   });

//   // Track active section on scroll to update nav markers
//   const sections = document.querySelectorAll('section[id]');
//   const navLinks = document.querySelectorAll('.nav-link');

//   window.addEventListener('scroll', () => {
//     let currentId = '';
//     const headerHeight = document.querySelector('header')?.offsetHeight || 80;
//     const scrollPos = window.scrollY + headerHeight + 50;

//     sections.forEach(section => {
//       const top = section.offsetTop;
//       const height = section.offsetHeight;
//       if (scrollPos >= top && scrollPos < top + height) {
//         currentId = '#' + section.getAttribute('id');
//       }
//     });

//     if (currentId) {
//       navLinks.forEach(link => {
//         if (link.getAttribute('href') === currentId) {
//           link.classList.add('active');
//         } else {
//           link.classList.remove('active');
//         }
//       });
//     }
//   }, { passive: true });
// }

// /**
//  * 5. Scroll Reveal Animation using IntersectionObserver
//  */
// function initScrollReveal() {
//   const revealElements = document.querySelectorAll('.reveal-fade');
//   if (revealElements.length === 0) return;

//   const observerOptions = {
//     threshold: 0.1, // Element enters screen by 10%
//     rootMargin: '0px 0px -50px 0px' // Trigger slightly before viewport bottom
//   };

//   const observer = new IntersectionObserver((entries, obs) => {
//     entries.forEach(entry => {
//       if (entry.isIntersecting) {
//         entry.target.classList.add('revealed');
//         obs.unobserve(entry.target); // Animate once, don't repeat
//       }
//     });
//   }, observerOptions);

//   revealElements.forEach(el => observer.observe(el));
// }

// /**
//  * 6. Business CTA Anchors & Format Validations
//  */
// function initCTAHanders() {
//   // Bind simple analytics tracing if necessary or console validations.
//   // Both call and whatsapp have direct tel and wa.me hrefs handled by HTML.
//   // This function ensures correct trigger format and handles standard button feedbacks.
//   const callPrefix = 'tel:+919953443103';
//   const whatsappUrl = 'https://wa.me/919953443103?text=Hello%20M%26P%20Associates%2C%20I%20am%20interested%20in%20your%20certified%20used%20cars.';

//   const callButtons = document.querySelectorAll('.cta-call-btn');
//   const whatsappButtons = document.querySelectorAll('.cta-whatsapp-btn');

//   callButtons.forEach(btn => {
//     btn.dataset.href = callPrefix;
//     btn.addEventListener('click', (e) => {
//       // Small visual tap feedback
//       btn.style.transform = 'scale(0.95)';
//       setTimeout(() => { btn.style.transform = ''; }, 150);
//     });
//   });

//   whatsappButtons.forEach(btn => {
//     btn.dataset.href = whatsappUrl;
//     btn.addEventListener('click', (e) => {
//       // Small visual tap feedback
//       btn.style.transform = 'scale(0.95)';
//       setTimeout(() => { btn.style.transform = ''; }, 150);
//     });
//   });
// }

// /**
//  * 7. Premium Car Details Workspace Navigation and Dynamic Gallery
//  */
// function initCarDetailsPage() {
//   const detailsPage = document.getElementById('car-details-page-wrapper');
//   const homepage = document.getElementById('homepage-wrapper');
//   const viewDetailBtns = document.querySelectorAll('.view-details-btn');
//   const backBtn = document.getElementById('details-back-btn');
  
//   // Breadcrumbs click helpers to go back
//   const bcHome = document.getElementById('breadcrumb-home');
//   const bcCars = document.getElementById('breadcrumb-cars');

//   let activePhotos = [];
//   let currentPhotoIdx = 0;
//   let savedScrollY = 0;

//   if (!detailsPage || !homepage) return;

//   // Render spec sheet values
//   const populateSpecs = (carId) => {
//     const car = CAR_DATA[carId];
//     if (!car) return;

//     // Badges & Headers
//     const breadcrumbActive = document.getElementById('details-breadcrumb-active');
//     const carTitle = document.getElementById('details-car-title');
//     const badgeYear = document.getElementById('details-car-badge-year');
//     const badgeFuel = document.getElementById('details-car-badge-fuel');
//     const badgeKms = document.getElementById('details-car-badge-kms');
//     const badgeOwner = document.getElementById('details-car-badge-owner');
//     const carPrice = document.getElementById('details-car-price');
//     const carDescription = document.getElementById('details-car-description');
//     const carState = document.getElementById('details-car-state');

//     if (breadcrumbActive) breadcrumbActive.textContent = car.shortName || car.name;
//     if (carTitle) carTitle.textContent = car.name;
//     if (badgeYear) badgeYear.textContent = car.year;
//     if (badgeFuel) badgeFuel.textContent = car.fuel;
//     if (badgeKms) badgeKms.textContent = car.kms;
//     if (badgeOwner) badgeOwner.textContent = car.owners;
//     if (carPrice) carPrice.textContent = car.price;
//     if (carDescription) carDescription.textContent = car.description;
//     if (carState) carState.textContent = car.state;

//      // These IDs match the specification section in index.html.
//     const setSpecText = (id, value) => {
//       const element = document.getElementById(id);
//       if (element) element.textContent = value || "-";
//     };

//     setSpecText("spec-transmission", car.transmission);
//     setSpecText("spec-year", car.year);
//     setSpecText("spec-variant", car.variant);
//     setSpecText("spec-fueltype", car.fueltype || car.fuel);
//     setSpecText("spec-color", car.color);
//     setSpecText("spec-owner", car.owner || car.Owner || car.owners);
//     setSpecText("spec-state", car.state || car.State);

//     // Equipments/Features checklist
//     const checklistContainer = document.getElementById('details-features-checklist');
//     if (checklistContainer) {
//       checklistContainer.innerHTML = '';
//       car.features.forEach(feat => {
//         const item = document.createElement('div');
//         item.className = 'flex items-center gap-2.5 bg-slate-50 border border-slate-100 p-3 rounded-xl';
//         item.innerHTML = `
//           <i class="fa-solid fa-square-check text-emerald-500 text-sm shrink-0"></i>
//           <span class="text-xs text-slate-700 font-semibold">${feat}</span>
//         `;
//         checklistContainer.appendChild(item);
//       });
//     }

//     // Gallery initialization
//     activePhotos = car.photos;
//     currentPhotoIdx = 0;
//     updateGallery();

//     const encodedCarName = encodeURIComponent(car.name);
//     const encodedPrice = encodeURIComponent(car.price);
//     const waText = `Hello M&P Associates, I am interested in viewing details and booking a test drive for the certified ${encodedCarName} priced at ${encodedPrice}. Please share available slots.`;
    
//     // Call to Action Anchors
//     const waButton = document.getElementById('details-btn-whatsapp');
//     if (waButton) {
//       waButton.href = `https://wa.me/919953443103?text=${waText}`;
//     }
    
//     const testdriveButton = document.getElementById('details-btn-testdrive');
//     if (testdriveButton) {
//       testdriveButton.href = `https://wa.me/919953443103?text=Hello%20M%26P%20Associates%2C%20I%20want%20to%20schedule%20a%20test%20drive%20for%20the%20certified%20${encodedCarName}.`;
//     }
//   };

//   const updateGallery = () => {
//     const mainImg = document.getElementById('details-main-gallery-img');
//     const photoCounter = document.getElementById('details-photo-current-idx');
//     if (!mainImg || activePhotos.length === 0) return;

//     // Soft fade transition on photo change
//     mainImg.style.opacity = '0';
//     setTimeout(() => {
//       mainImg.src = activePhotos[currentPhotoIdx];
//       mainImg.style.opacity = '1';
//       if (photoCounter) photoCounter.textContent = currentPhotoIdx + 1;
      
//       // Update thumbnail active styles
//       const thumbs = document.querySelectorAll('.details-thumb');
//       thumbs.forEach((thumb, idx) => {
//         if (idx === currentPhotoIdx) {
//           thumb.classList.add('border-amber-500', 'ring-2', 'ring-amber-500/30');
//           thumb.classList.remove('border-slate-200');
//         } else {
//           thumb.classList.remove('border-amber-500', 'ring-2', 'ring-amber-500/30');
//           thumb.classList.add('border-slate-200');
//         }
//       });
//     }, 150);
//   };

//   // Thumbnail Builder
//   const rebuildThumbnails = (carId) => {
//     const thumbsGrid = document.getElementById('details-thumbnails-grid');
//     if (!thumbsGrid || !CAR_DATA[carId]) return;

//     thumbsGrid.innerHTML = '';
//     CAR_DATA[carId].photos.forEach((photoUrl, idx) => {
//       const thumb = document.createElement('button');
//       thumb.type = 'button';
//       thumb.className = 'details-thumb aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none cursor-pointer';
      
//       // Fallback images on thumbnail loads just in case
//       thumb.innerHTML = `
//         <img src="${photoUrl}" 
//              onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=200&q=80'" 
//              class="w-full h-full object-cover" 
//              alt="Thumbnail image ${idx + 1}" />
//       `;
      
//       thumb.addEventListener('click', () => {
//         currentPhotoIdx = idx;
//         updateGallery();
//       });
//       thumbsGrid.appendChild(thumb);
//     });
//   };

//   // Switch Views Helpers
//  const openCarDetails = (carId) => {
//   const car = CAR_DATA[carId];

//   if (!car) {
//     console.error(`Car details not found for data-car-id: ${carId}`);
//     return;
//   }

//   savedScrollY = window.scrollY;

//   const selectedCard = document
//     .querySelector(`.view-details-btn[data-car-id="${carId}"]`)
//     ?.closest('.car-card');

//   if (selectedCard) {
//     selectedCard.setAttribute('data-car-id', carId);
//   }

//   populateSpecs(carId);
//   rebuildThumbnails(carId);

//   homepage.classList.add('hidden');
//   detailsPage.classList.remove('hidden');

//   window.scrollTo(0, 0);
// };

//   const closeCarDetails = () => {
//     detailsPage.classList.add('hidden');
//     homepage.classList.remove('hidden');

//     // Restore user scroll spot
//     window.scrollTo(0, savedScrollY);
//   };

//   // Register Button Listeners
//   viewDetailBtns.forEach(btn => {
//     btn.addEventListener('click', (e) => {
//       e.stopPropagation();
//       const carId = btn.getAttribute('data-car-id');
//       if (carId) {
//         openCarDetails(carId);
//       }
//     });
//   });

//   if (backBtn) backBtn.addEventListener('click', closeCarDetails);
//   if (bcHome) bcHome.addEventListener('click', closeCarDetails);
//   if (bcCars) bcCars.addEventListener('click', closeCarDetails);

//   // Gallery Left/Right interactive navigation buttons
//   const prevArrow = document.getElementById('gallery-prev-arrow');
//   const nextArrow = document.getElementById('gallery-next-arrow');

//   if (prevArrow) {
//     prevArrow.addEventListener('click', (e) => {
//       e.stopPropagation();
//       if (activePhotos.length === 0) return;
//       currentPhotoIdx = (currentPhotoIdx - 1 + activePhotos.length) % activePhotos.length;
//       updateGallery();
//     });
//   }

//   if (nextArrow) {
//     nextArrow.addEventListener('click', (e) => {
//       e.stopPropagation();
//       if (activePhotos.length === 0) return;
//       currentPhotoIdx = (currentPhotoIdx + 1) % activePhotos.length;
//       updateGallery();
//     });
//   }
// }

/**
 * M&P ASSOCIATES - Premium Pre-Owned Cars
 * Core Application Javascript
 */

// Comprehensive Specifications Database for Certified Units
const CAR_DATA = {
  "HYUNDAI_CRETA": {
    name: "HYUNDAI CRETA",
    price: "₹4.90 Lakh",
    year: "2015",
    fuel: "Petrol",
    kms: "59,000 Kms",
    transmission: "Manual",
    owners: "1st Owner",
    color: "White",
    owner: "1st Owner",
    variant: "SX+",
    fueltype: "Petrol",
    state: " ",
    photos: [
      "./assets/car1.1.jpeg",
      "./assets/car1.3.jpeg",
      "./assets/car1.6.jpeg",
      "./assets/car1.7.jpeg",
      "./assets/car1.8.jpeg",
      "./assets/car1.9.jpeg",
      "./assets/car1.10.jpeg",
      "./assets/car1.11.jpeg",
      "./assets/car1.13.jpeg",
      "./assets/car1.12.jpeg",
    ],
    description: "Experience the ultimate road presence with this company-maintained, pristine HYUNDAI CRETA. It offers unbeatable off-road resilience and unmatched highway comfort. Features meticulously logged showroom service history, clean body panels, and non-accidental guarantee certified by M&P Associates.",
    features: []
  },
  "FORD_ENDEAVOUR": {
    name: "FORD ENDEAVOUR",
    price: "₹18.90 Lakh",
    year: "2019",
    fuel: "Diesel",
    kms: "1.26k Kms",
    transmission: "Manual",
    owners: "1st Owner",
    color: "White",
    owner: "1st Owner",
    variant: "Titanium",
    fueltype: "Diesel",
    state: " ",
    photos: [
      "./assets/car2.1.jpeg",
      "./assets/car2.2.jpeg",
      "./assets/car2.3.jpeg",
      "./assets/car2.4.jpeg",
      "./assets/car2.5.jpeg",
      "./assets/car2.6.jpeg",
      "./assets/car2.7.jpeg",
      "./assets/car2.8.jpeg",
      "./assets/car2.9.jpeg",
      "./assets/car2.10.jpeg",
      "./assets/car2.11.jpeg",
      
    ],
    description: "This FORD ENDEAVOUR combines high-quality engineering with segment-first ride dynamics. Known for superb high-speed stability, pristine ride comfort. Kept in absolute mint condition inside a covered garage, guaranteed 100% non-accidental structural integrity.",
    features: []
  },
  "RENAULT_DUSTER": {
    name: "RENAULT DUSTER",
    price: "₹4.85 Lakh",
    year: "2018",
    fuel: "Diesel",
    kms: "68000 Kms",
    transmission: "Manual",
    owners: "2nd Owner",
    color: "Brown",
    owner: "2nd Owner",
    variant: "RXZ 4x4",
    fueltype: "Diesel",
    state: "Delhi",
    photos: [
      "./assets/car3.1.jpeg",
      "./assets/car3.2.jpeg",
      "./assets/car3.3.jpeg",
      "./assets/car3.4.jpeg",
      "./assets/car3.5.jpeg",
      "./assets/car3.6.jpeg",
      "./assets/car3.7.jpeg",
      "./assets/car3.8.jpeg",
      "./assets/car3.9.jpeg",
      "./assets/car3.10.jpeg",
      "./assets/car3.11.jpeg",

    ],
    description: "The absolute gold standard in family sedans. Featuring the iconic 1.5L i-VTEC high-rev petrol system that represents class-leading refinement, amazing fuel economy, and outstanding executive cabin comfort. This top ZX variant comes loaded with leather treatment and premium safety credentials. Certified with zero structural damage.",
    features: []
  },
  "TOYOTA_FORTUNER": {
    name: "TOYOTA FORTUNER",
    price: "₹21.50 Lakh",
    year: "2017",
    fuel: "Diesel",
    kms: "1.40k Kms",
    transmission: "Automatic",
    owners: "1st Owner",
    color: "White",
    owner: "1st Owner",
    variant: "4x2",
    fueltype: "Diesel",
    state: "Delhi",
    photos: [
      "./assets/car4.1.jpeg",
      "./assets/car4.2.jpeg",
      "./assets/car4.3.jpeg",
      "./assets/car4.4.jpeg",
      "./assets/car4.5.jpeg",
      "./assets/car4.6.jpeg",
      "./assets/car4.7.jpeg",
      "./assets/car4.8.jpeg",
      "./assets/car4.9.jpeg",
      "./assets/car4.10.jpeg",
      "./assets/car4.11.jpeg",
    ],
    description: "Insured TOYOTA FORTUNER on your way. Double certified by M&P Associates, absolute zero crash history.",
    features: []
  },
  "INNOVA_CRYSTA": {
    name: "INNOVA_CRYSTA",
    price: "₹12 Lakh",
    year: "2018",
    fuel: "Diesel",
    kms: "1.05k Kms",
    transmission: "Manual",
    owners: "1st Owner",
    color: "Grey",
    owner: "1st Owner",
    variant: "V",
    fueltype: "Diesel",
    state: " ",
    photos: [
      "./assets/car5.1.jpeg",
      "./assets/car5.2.jpeg",
      "./assets/car5.3.jpeg",
      "./assets/car5.4.jpeg",
      "./assets/car5.5.jpeg",
      "./assets/car5.6.jpeg",
      "./assets/car5.7.jpeg",
      "./assets/car5.8.jpeg",
    ],
    description: "INNOVA CRYSTA on your way. Double certified by M&P Associates, absolute zero crash history.",
    features: []
  },
  "HONDA_CITY": {
    name: "HONDA CITY",
    price: "₹6.75 Lakh",
    year: "2018",
    fuel: "Petrol",
    kms: "55000 Kms",
    transmission: "Automatic",
    owners: "1st Owner",
    color: "White",
    owner: "1st Owner",
    variant: "ZX CVT",
    fueltype: "Petrol",
    state: "HR10",
    photos: [
      "./assets/car6.1.jpeg",
      "./assets/car6.2.jpeg",
      "./assets/car6.3.jpeg",
      "./assets/car6.4.jpeg",
      "./assets/car6.5.jpeg",
      "./assets/car6.6.jpeg",
      "./assets/car6.7.jpeg",
      "./assets/car6.8.jpeg",
      "./assets/car6.9.jpeg",
      "./assets/car6.11.jpeg",
      "./assets/car6.12.jpeg",
      "./assets/car6.13.jpeg",
    ],
    description: "HONDA CITY on your way. Double certified by M&P Associates, absolute zero crash history.",
    features: []
  },
  "HYUNDAI_CRETA_22": {
    name: "HYUNDAI CRETA",
    price: "₹12 Lakh",
    year: "2022",
    fuel: "Petrol",
    kms: "60,000 Kms",
    transmission: "Automatic",
    owners: "1st Owner",
    color: "White",
    owner: "1st Owner",
    variant: "1.5 MPI SX",
    fueltype: "Petrol",
    state: "HR10 (Gurugram)",
    photos: [
      "./assets/car7.1.jpeg",
      "./assets/car7.2.jpeg",
      "./assets/car7.3.jpeg",
      "./assets/car7.4.jpeg",
      "./assets/car7.5.jpeg",
      "./assets/car7.6.jpeg",
      "./assets/car7.7.jpeg",
    ],
    description: "Experience the ultimate road presence with this company-maintained, pristine HYUNDAI CRETA. It offers unbeatable off-road resilience and unmatched highway comfort. Features meticulously logged showroom service history, clean body panels, and non-accidental guarantee certified by M&P Associates.",
    features: []
  },
  "GRAND_VITARA": {
    name: "GRAND VITARA",
    price: "₹10.50 Lakh",
    year: "2023",
    fuel: "Petrol",
    kms: "30000 Kms",
    transmission: "Manual",
    owners: "1st Owner",
    color: "White",
    owner: "1st Owner",
    variant: "DELTA",
    fueltype: "Petrol",
    state: "Delhi",
    photos: [
      "./assets/car8.1.jpeg",
      "./assets/car8.2.jpeg",
      "./assets/car8.3.jpeg",
      "./assets/car8.4.jpeg",
      "./assets/car8.5.jpeg",
      "./assets/car8.6.jpeg",
      "./assets/car8.7.jpeg",
      "./assets/car8.8.jpeg",
      "./assets/car8.9.jpeg",
      "./assets/car8.10.jpeg",
      "./assets/car8.11.jpeg",
      "./assets/car8.12.jpeg",
    ],
    description: "Experience the ultimate road presence with this company-maintained, pristine HYUNDAI CRETA. It offers unbeatable off-road resilience and unmatched highway comfort. Features meticulously logged showroom service history, clean body panels, and non-accidental guarantee certified by M&P Associates.",
    features: []
  },
  "INNOVA_CRYSTA_18": {
    name: "INNOVA CRYSTA",
    price: "₹11.50 Lakh",
    year: "2018",
    fuel: "DIESEL",
    kms: "60000 Kms",
    transmission: "Manual",
    owners: "1st Owner",
    color: "Silver",
    owner: "1st Owner",
    variant: "2.4G",
    fueltype: "Diesel",
    state: "Delhi",
    photos: [
      "./assets/ car9.1.jpeg",
      "./assets/car9.2.jpeg",
      "./assets/car9.3.jpeg",
      "./assets/car9.4.jpeg",
      "./assets/car9.5.jpeg",
      "./assets/car9.6.jpeg",
      "./assets/car9.7.jpeg",
      "./assets/car9.8.jpeg",
      "./assets/car9.9.jpeg",
      "./assets/car9.10.jpeg",
    ],
    description: "Experience the ultimate road presence with this company-maintained, pristine HYUNDAI CRETA. It offers unbeatable off-road resilience and unmatched highway comfort. Features meticulously logged showroom service history, clean body panels, and non-accidental guarantee certified by M&P Associates.",
    features: []
  },
  "FORD_ENDEAVOUR_19": {
    name: "FORD ENDEAVOUR",
    price: "₹16.75 Lakh",
    year: "2019",
    fuel: "DIESEL",
    kms: "1,10,000 Kms",
    transmission: "Automatic",
    owners: "2nd Owner",
    color: "Silver",
    owner: "2nd Owner",
    variant: "2.2 Auto 4x2 Titanium Plus",
    fueltype: "Diesel",
    state: "Delhi",
    photos: [
      "./assets/car10.1.jpeg",
      "./assets/car10.2.jpeg",
      "./assets/car10.3.jpeg",
      "./assets/car10.4.jpeg",
      "./assets/car10.5.jpeg",
      "./assets/car10.6.jpeg",
      "./assets/car10.7.jpeg",
      "./assets/car10.8.jpeg",
      "./assets/car10.9.jpeg",
   
    ],
    description: "Experience the ultimate road presence with this company-maintained, pristine HYUNDAI CRETA. It offers unbeatable off-road resilience and unmatched highway comfort. Features meticulously logged showroom service history, clean body panels, and non-accidental guarantee certified by M&P Associates.",
    features: []
  },
  "INNOVA_CRYSTA_17": {
    name: "INNOVA CRYSTA",
    price: "₹11.75 Lakh",
    year: "2017",
    fuel: "DIESEL",
    kms: "1.70k Kms",
    transmission: "Manual",
    owners: "1st Owner",
    color: "A.Bronze",
    owner: "1st Owner",
    variant: "2.4Z, 7 seater",
    fueltype: "Diesel",
    state: "HR12 (Rohtak)",
    photos: [
      "./assets/car11.1.jpeg",
      "./assets/car11.2.jpeg",
      "./assets/car11.3.jpeg",
      "./assets/car11.4.jpeg",
      "./assets/car11.5.jpeg",
      "./assets/car11.6.jpeg",
      "./assets/car11.7.jpeg",
      "./assets/car11.8.jpeg",
      "./assets/car11.9.jpeg",
      "./assets/car11.10.jpeg",
      "./assets/car11.11.jpeg",
      "./assets/car11.12.jpeg",
   
    ],
    description: "Experience the ultimate road presence with this company-maintained, pristine HYUNDAI CRETA. It offers unbeatable off-road resilience and unmatched highway comfort. Features meticulously logged showroom service history, clean body panels, and non-accidental guarantee certified by M&P Associates.",
    features: []
  },

  "JEEP_COMPASS_18": {
    name: "JEEP COMPASS",
    price: "₹8.50 Lakh",
    year: "2018",
    fuel: "PETROL",
    kms: "88000 Kms",
    transmission: "Automatic",
    owners: "1st Owner",
    color: "White",
    owner: "1st Owner",
    variant: "LIMITED RWD",
    fueltype: "PETROL",
    state: "HR26 Haryana",
    photos: [
      "./assets/car12.1.jpeg",
      "./assets/car12.2.jpeg",
      "./assets/car12.3.jpeg",
      "./assets/car12.4.jpeg",
      "./assets/car12.5.jpeg",
      "./assets/car12.6.jpeg",
      "./assets/car12.7.jpeg",
      "./assets/car12.8.jpeg",
      "./assets/car12.9.jpeg",
      "./assets/car12.10.jpeg",
      "./assets/car12.11.jpeg",
   
    ],
    description: "Experience the ultimate road presence with this company-maintained, pristine JEEP COMPASS. It offers unbeatable off-road resilience and unmatched highway comfort. Features meticulously logged showroom service history, clean body panels, and non-accidental guarantee certified by M&P Associates.",
    features: []
  },

  "JEEP_COMPASS_19": {
    name: "JEEP COMPASS",
    price: "₹9.50 Lakh",
    year: "2019",
    fuel: "PETROL",
    kms: "56000 Kms",
    transmission: "Automatic (DCT)",
    owners: "1st Owner",
    color: "Dual tone Grey + Black",
    owner: "1st Owner",
    variant: "2.0 LIMITED+",
    fueltype: "PETROL",
    state: "PB03 (Bathinda)",
    photos: [
      "./assets/car13.1.jpeg",
      "./assets/car13.2.jpeg",
      "./assets/car13.3.jpeg",
      "./assets/car13.4.jpeg",
      "./assets/car13.5.jpeg",
      "./assets/car13.6.jpeg",
      "./assets/car13.7.jpeg",
   
    ],
    description: "Experience the ultimate road presence with this company-maintained, pristine JEEP COMPASS. It offers unbeatable off-road resilience and unmatched highway comfort. Features meticulously logged showroom service history, clean body panels, and non-accidental guarantee certified by M&P Associates.",
    features: []
  },
  "SWIFT_DZIRE": {
    name: "SWIFT DZIRE",
    price: "₹4.50 Lakh",
    year: "2017",
    fuel: "PETROL",
    kms: "53000 Kms",
    transmission: "Automatic",
    owners: "1st Owner",
    color: "White",
    owner: "1st Owner",
    variant: "DZIRE VXI",
    fueltype: "PETROL",
    state: "Delhi",
    photos: [
      "./assets/car14.1.jpeg",
      "./assets/car14.2.jpeg",
      "./assets/car14.3.jpeg",
      "./assets/car14.4.jpeg",
      "./assets/car14.5.jpeg",
      "./assets/car14.6.jpeg",
      "./assets/car14.7.jpeg",
      "./assets/car14.8.jpeg",
      "./assets/car14.9.jpeg",
      "./assets/car14.10.jpeg",
      "./assets/car14.11.jpeg",
      "./assets/car14.12.jpeg",
   
    ],
    description: "Experience the ultimate road presence with this company-maintained, pristine JEEP COMPASS. It offers unbeatable off-road resilience and unmatched highway comfort. Features meticulously logged showroom service history, clean body panels, and non-accidental guarantee certified by M&P Associates.",
    features: ["Insured July 2027", "Alloy Wheels", "Emaculate comdition", "Push Start", "Dual tone", "Limited addition", "PANORAMIC SUNROOF", "Smart Touchscreen Infotainment"]
  },

  "TOYOTA_FORTUNER_20": {
    name: "TOYOTA FORTUNER",
    price: "₹25.50 Lakh",
    year: "2020",
    fuel: "DIESEL",
    kms: "53000 Kms",
    transmission: "Automatic",
    owners: "2nd Owner",
    color: "White",
    owner: "2nd Owner",
    variant: "SIGMA 4",
    fueltype: "DIESEL",
    state: "UP15 (Meerut) ",
    photos: [
      "./assets/car15.1.jpeg",
      "./assets/car15.2.jpeg",
      "./assets/car15.3.jpeg",
      "./assets/car15.4.jpeg",
      "./assets/car15.5.jpeg",
      "./assets/car15.6.jpeg",
      "./assets/car15.7.jpeg",
      "./assets/car15.8.jpeg",
      "./assets/car15.9.jpeg",
      "./assets/car15.10.jpeg",
      "./assets/car15.11.jpeg",
    ],
    description: "Experience the ultimate road presence with this company-maintained, pristine JEEP COMPASS. It offers unbeatable off-road resilience and unmatched highway comfort. Features meticulously logged showroom service history, clean body panels, and non-accidental guarantee certified by M&P Associates.",
    features: []
  },
  "TOYOTA_FORTUNER_18": {
    name: "TOYOTA FORTUNER",
    price: "₹22.50 Lakh",
    year: "2018",
    fuel: "DIESEL",
    kms: "1.05k Kms",
    transmission: "Automatic",
    owners: "1st Owner",
    color: "White",
    owner: "1st Owner",
    variant: "4x2",
    fueltype: "DIESEL",
    state: "Delhi",
    photos: [
      "./assets/car16.1.jpeg",
      "./assets/car16.2.jpeg",
      "./assets/car16.3.jpeg",
      "./assets/car16.4.jpeg",
      "./assets/car16.5.jpeg",
      "./assets/car16.6.jpeg",
      "./assets/car16.7.jpeg",
      "./assets/car16.8.jpeg",
      "./assets/car16.9.jpeg",
      "./assets/car16.10.jpeg",
    ],
    description: "Experience the ultimate road presence with this company-maintained, pristine JEEP COMPASS. It offers unbeatable off-road resilience and unmatched highway comfort. Features meticulously logged showroom service history, clean body panels, and non-accidental guarantee certified by M&P Associates.",
    features: []
  },

  "SCORPIO": {
    name: "SCORPIO N",
    price: "₹17.50 Lakh",
    year: "2022",
    fuel: "DIESEL",
    kms: "55000 Kms",
    transmission: "Automatic",
    owners: "1st Owner",
    color: "Green",
    owner: "1st Owner",
    variant: "Z8L 2WD",
    fueltype: "DIESEL",
    state: "Delhi",
    photos: [
      "./assets/car17.1.jpeg",
      "./assets/car17.2.jpeg",
      "./assets/car17.3.jpeg",
      "./assets/car17.4.jpeg",
      "./assets/car17.5.jpeg",
      "./assets/car17.6.jpeg",
      "./assets/car17.7.jpeg",
      "./assets/car17.8.jpeg",
      "./assets/car17.9.jpeg",
      "./assets/car17.10.jpeg",
      "./assets/car17.11.jpeg",
      "./assets/car17.12.jpeg",
    ],
    description: "Experience the ultimate road presence with this company-maintained, pristine SCORPIO. It offers unbeatable off-road resilience and unmatched highway comfort. Features - Fancy number 6669, well maintained, and non-accidental guarantee certified by M&P Associates.",
    features: []
  },

  "KIA_CARENS": {
    name: "KIA CARENS",
    price: "₹14.50 Lakh",
    year: "2022",
    fuel: "DIESEL",
    kms: "30000 Kms",
    transmission: "Automatic",
    owners: "1st Owner",
    color: "Black",
    owner: "1st Owner",
    variant: "1.5 LUXURY+",
    fueltype: "DIESEL",
    state: "HR05 (Karnal)",
    photos: [
      "./assets/car18.1.jpeg",
      "./assets/car18.2.jpeg",
      "./assets/car18.3.jpeg",
      "./assets/car18.4.jpeg",
      "./assets/car18.5.jpeg",
      "./assets/car18.6.jpeg",
      "./assets/car18.7.jpeg",
      "./assets/car18.8.jpeg",
      "./assets/car18.9.jpeg",
      "./assets/car18.10.jpeg",
      "./assets/car18.11.jpeg",
      "./assets/car18.12.jpeg",
      "./assets/car18.13.jpeg",
    ],
    description: "Experience the ultimate road presence with this company-maintained, pristine KIA CARENS. It offers unbeatable off-road resilience and unmatched highway comfort. Features - Electric sunroof, 6 Air bags, Push start, 6 seater, well maintained, and non-accidental guarantee certified by M&P Associates.",
    features: []
  },

  "KIA_SELTOS": {
    name: "KIA SELTOS",
    price: "₹8.75 Lakh",
    year: "2021",
    fuel: "DIESEL",
    kms: "77000 Kms",
    transmission: "Manual",
    owners: "1st Owner",
    color: "Gravity Grey",
    owner: "1st Owner",
    variant: "1.5 HTK+",
    fueltype: "DIESEL",
    state: "HR36 (Rewari)",
    photos: [
      "./assets/car19.1.jpeg",
      "./assets/car19.2.jpeg",
      "./assets/car19.3.jpeg",
      "./assets/car19.4.jpeg",
      "./assets/car19.5.jpeg",
      "./assets/car19.6.jpeg",
      "./assets/car19.7.jpeg",
      "./assets/car19.8.jpeg",
      "./assets/car19.9.jpeg",
      "./assets/car19.10.jpeg",
      "./assets/car19.11.jpeg",
      "./assets/car19.12.jpeg",
      "./assets/car19.13.jpeg",
    ],
    description: "Experience the ultimate road presence with this company-maintained, pristine KIA SELTOS. It offers unbeatable off-road resilience and unmatched highway comfort. Features - Alloy wheels, Push start, Immaculate condition, Insurance till JULY 2026, well maintained, and non-accidental guarantee certified by M&P Associates.",
    features: []
  },

  "ERTIGA": {
    name: "ERTIGA",
    price: "₹3.50 Lakh",
    year: "2013",
    fuel: "CNG",
    kms: "72000 Kms",
    transmission: "Manual",
    owners: "2nd Owner",
    color: "Silver",
    owner: "2nd Owner",
    variant: "VXI",
    fueltype: "CNG",
    state: "Delhi",
    photos: [
      "./assets/car20.1.jpeg",
      "./assets/car20.2.jpeg",
      "./assets/car20.3.jpeg",
      "./assets/car20.4.jpeg",
      "./assets/car20.5.jpeg",
      "./assets/car20.6.jpeg",
      "./assets/car20.7.jpeg",
      "./assets/car20.8.jpeg",
      "./assets/car20.9.jpeg",
      "./assets/car20.10.jpeg",
      "./assets/car20.11.jpeg",
      "./assets/car20.12.jpeg",
      "./assets/car20.13.jpeg",
    ],
    description: "Experience the ultimate road presence with this maintained, pristine ERTIGA. Fully insured Non-accidental guarantee certified by M&P Associates.",
    features: []
  },
  "MAHINDRA_MARAZZO": {
    name: "MAHINDRA MARAZZO",
    price: "₹3.50 Lakh",
    year: "2019",
    fuel: "DIESEL",
    kms: "75000 Kms",
    transmission: "Manual",
    owners: "1st Owner",
    color: "Black",
    owner: "1st Owner",
    variant: "M6",
    fueltype: "DIESEL",
    state: "Delhi",
    photos: [
      "./assets/car21.1.jpeg",
      "./assets/car21.2.jpeg",
      "./assets/car21.3.jpeg",
      "./assets/car21.4.jpeg",
      "./assets/car21.5.jpeg",
      "./assets/car21.6.jpeg",
   
    ],
    description: "Experience the ultimate road presence with this maintained, pristine MAHINDRA MARAZZO, 7 seater with Alloy wheels. Fully insured Non-accidental guarantee certified by M&P Associates.",
    features: []
  },
};

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all features
  initMobileNavbar();
  initHeaderScroll();
  initCarCarousel();
  initSmoothScroll();
  initScrollReveal();
  initCTAHanders();
  initCarDetailsPage();
});

/**
 * 1. Mobile Hamburger Menu & Slide-down Navigation
 */
function initMobileNavbar() {
  const hamburgerBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuLinks = document.querySelectorAll('.mobile-menu-link');

  if (!hamburgerBtn || !mobileMenu) return;

  const toggleMenu = () => {
    const isOpen = hamburgerBtn.classList.contains('nav-open');
    if (isOpen) {
      // Close menu
      hamburgerBtn.classList.remove('nav-open');
      mobileMenu.classList.add('hidden');
      document.body.style.overflow = '';
    } else {
      // Open menu
      hamburgerBtn.classList.add('nav-open');
      mobileMenu.classList.remove('hidden');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
  };

  hamburgerBtn.addEventListener('click', toggleMenu);

  // Close menu when a link is clicked
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburgerBtn.classList.remove('nav-open');
      mobileMenu.classList.add('hidden');
      document.body.style.overflow = '';
    });
  });
}

/**
 * 2. Header Scroll Shadow & Sticky Shrink Effect
 */
function initHeaderScroll() {
  const header = document.getElementById('sticky-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  // Run on mount in case page loads scrolled down
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * 3. Featured Used Cars Carousel (Manual Desktop Arrows + Swipe with Dynamic Dots)
 */
function initCarCarousel() {
  const carousel = document.getElementById('cars-carousel');
  const prveBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');
  const viewAllBtn = document.getElementById('view-all-cars-btn');
  const viewAllText = document.getElementById('view-all-text');
  const carouselControls = document.getElementById('carousel-controls');
  const priceSortSelect = document.getElementById('price-sort-select');

  if (!carousel) return;

  let isGridView = false;
  const originalCardOrder = Array.from(carousel.querySelectorAll('.car-card'));

  const parseCarPrice = (priceText) => {
    if (!priceText) return 0;

    const normalizedPrice = String(priceText).toLowerCase().replace(/,/g, '').trim();
    const numericValue = parseFloat(normalizedPrice.replace(/[^0-9.]/g, '')) || 0;

    if (normalizedPrice.includes('crore') || normalizedPrice.includes('cr')) {
      return numericValue * 100;
    }

    return numericValue;
  };

  const getCardPriceValue = (card) => {
    const carId = card.getAttribute('data-car-id') || card.querySelector('.view-details-btn')?.getAttribute('data-car-id');
    const carPrice = carId && CAR_DATA[carId] ? CAR_DATA[carId].price : '';
    return parseCarPrice(carPrice);
  };

  const updateCarouselDots = () => {
    const cards = carousel.querySelectorAll('.car-card');
    const totalCards = cards.length;

    if (!dotsContainer || totalCards === 0) return;

    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalCards; i++) {
      const dot = document.createElement('button');
      dot.className = `w-2.5 h-2.5 rounded-full bg-slate-300 transition-all duration-300 ${i === 0 ? 'bg-primary-brand w-6' : ''}`;
      dot.setAttribute('aria-label', `Go to car slide ${i + 1}`);
      dot.addEventListener('click', () => {
        const step = getCardWidth();
        carousel.scrollTo({ left: i * step, behavior: 'smooth' });
      });
      dotsContainer.appendChild(dot);
    }
  };

  const sortCarCardsByPrice = (sortType) => {
    const cardsToSort = Array.from(carousel.querySelectorAll('.car-card'));

    let sortedCards = [...cardsToSort];
    if (sortType === 'low-high') {
      sortedCards.sort((a, b) => getCardPriceValue(a) - getCardPriceValue(b));
    } else if (sortType === 'high-low') {
      sortedCards.sort((a, b) => getCardPriceValue(b) - getCardPriceValue(a));
    } else {
      sortedCards = [...originalCardOrder];
    }

    sortedCards.forEach(card => carousel.appendChild(card));
    carousel.scrollTo({ left: 0, behavior: 'smooth' });
    updateCarouselDots();
  };



  const getCardWidth = () => {
    const card = carousel.querySelector('.car-card');
    if (!card) return 300;
    // Include the gap (usually 16px to 24px in Tailwind)
    const style = window.getComputedStyle(carousel);
    const gap = parseFloat(style.columnGap || style.gap) || 20;
    return card.offsetWidth + gap;
  };

  // Scroll carousel next
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (isGridView) return;
      const step = getCardWidth();
      carousel.scrollBy({ left: step, behavior: 'smooth' });
    });
  }

  // Scroll carousel prev
  if (prveBtn) {
    prveBtn.addEventListener('click', () => {
      if (isGridView) return;
      const step = getCardWidth();
      carousel.scrollBy({ left: -step, behavior: 'smooth' });
    });
  }

  // Create & Manage Pagination Dots
  const cards = carousel.querySelectorAll('.car-card');
  const totalCards = cards.length;
  
  if (dotsContainer && totalCards > 0) {
    updateCarouselDots();

    // Scroll listener to update active dot with debouncing
    let scrollTimeout;
    carousel.addEventListener('scroll', () => {
      if (isGridView) return;
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const step = getCardWidth();
        if (step <= 0) return;
        const scrollIndex = Math.round(carousel.scrollLeft / step);
        const dots = dotsContainer.children;
        for (let i = 0; i < dots.length; i++) {
          if (dots[i]) {
            if (i === scrollIndex) {
              dots[i].className = 'w-2.5 h-2.5 rounded-full bg-primary-brand w-6 transition-all duration-300';
            } else {
              dots[i].className = 'w-2.5 h-2.5 rounded-full bg-slate-300 transition-all duration-300';
            }
          }
        }
      }, 50);
    }, { passive: true });
  }

   // "View All Cars" Interactive Toggle for Carousel <-> Grid View
  if (viewAllBtn) {
    viewAllBtn.addEventListener('click', () => {
      isGridView = !isGridView;
      const cardsList = carousel.querySelectorAll('.car-card');

      if (isGridView) {
        // Switch to beautiful grid layout (rows & columns)
        carousel.className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-6 select-none";
        
        cardsList.forEach(card => {
          card.classList.remove('snap-start', 'shrink-0', 'w-[280px]', 'sm:w-[320px]');
          card.classList.add('w-full');
        });

        // Hide slider arrows and dots
        if (carouselControls) {
          carouselControls.classList.add('invisible', 'pointer-events-none', 'opacity-0');
        }
        if (dotsContainer) dotsContainer.classList.add('hidden');

        // Scroll smoothly to start of section so cards can be viewed from top
        carousel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        if (viewAllText) {
          viewAllText.innerHTML = 'View as Slider <i class="fa-solid fa-arrows-left-right ml-1"></i>';
        }
      } else {
        // Toggle back to horizontal carousel
        carousel.className = "flex overflow-x-auto snap-x snap-mandatory gap-6 hide-scrollbar pb-6 select-none -mx-4 px-4 lg:mx-0 lg:px-0";
        
        cardsList.forEach(card => {
          card.classList.remove('w-full');
          card.classList.add('snap-start', 'shrink-0', 'w-[280px]', 'sm:w-[320px]');
        });

        // Restore controls and dots
        if (carouselControls) {
          carouselControls.classList.remove('invisible', 'pointer-events-none', 'opacity-0');
        }
        if (dotsContainer) dotsContainer.classList.remove('hidden');

        if (viewAllText) {
          viewAllText.innerHTML = 'View All Cars →';
        }
      }
    });
  }
  // Price sorting for Featured Used Cars
  if (priceSortSelect) {
    priceSortSelect.addEventListener('change', () => {
      sortCarCardsByPrice(priceSortSelect.value);
    });
  }


  // Dynamic swipe interaction visual indicator helper (no-op needed on desktop, active on touch)
  let isDown = false;
  let startX;
  let scrollLeft;

  carousel.addEventListener('mousedown', (e) => {
    if (isGridView) return;
    isDown = true;
    carousel.classList.add('active');
    startX = e.pageX - carousel.offsetLeft;
    scrollLeft = carousel.scrollLeft;
  });

  carousel.addEventListener('mouseleave', () => {
    isDown = false;
    carousel.classList.remove('active');
  });

  carousel.addEventListener('mouseup', () => {
    isDown = false;
    carousel.classList.remove('active');
  });

  carousel.addEventListener('mousemove', (e) => {
    if (!isDown || isGridView) return;
    e.preventDefault();
    const x = e.pageX - carousel.offsetLeft;
    const walk = (x - startX) * 1.5; // Scroll speed multiplier
    carousel.scrollLeft = scrollLeft - walk;
  });
}

/**
 * 4. Smooth Anchor Scroll Navigation with Active State Indicator
 */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();
        
        // Offset header height
        const header = document.querySelector('header');
        const headerOffset = header ? header.offsetHeight : 80;
        const position = targetSection.getBoundingClientRect().top + window.scrollY - headerOffset;

        window.scrollTo({
          top: position,
          behavior: 'smooth'
        });

        // Set active class in navbar
        document.querySelectorAll('.nav-link').forEach(nav => nav.classList.remove('active'));
        if (this.classList.contains('nav-link')) {
          this.classList.add('active');
        }
      }
    });
  });

  // Track active section on scroll to update nav markers
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentId = '';
    const headerHeight = document.querySelector('header')?.offsetHeight || 80;
    const scrollPos = window.scrollY + headerHeight + 50;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = '#' + section.getAttribute('id');
      }
    });

    if (currentId) {
      navLinks.forEach(link => {
        if (link.getAttribute('href') === currentId) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  }, { passive: true });
}

/**
 * 5. Scroll Reveal Animation using IntersectionObserver
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-fade');
  if (revealElements.length === 0) return;

  const observerOptions = {
    threshold: 0.1, // Element enters screen by 10%
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before viewport bottom
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target); // Animate once, don't repeat
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

/**
 * 6. Business CTA Anchors & Format Validations
 */
function initCTAHanders() {
  // Bind simple analytics tracing if necessary or console validations.
  // Both call and whatsapp have direct tel and wa.me hrefs handled by HTML.
  // This function ensures correct trigger format and handles standard button feedbacks.
  const callPrefix = 'tel:+919953443103';
  const whatsappUrl = 'https://wa.me/919953443103?text=Hello%20M%26P%20Associates%2C%20I%20am%20interested%20in%20your%20certified%20used%20cars.';

  const callButtons = document.querySelectorAll('.cta-call-btn');
  const whatsappButtons = document.querySelectorAll('.cta-whatsapp-btn');

  callButtons.forEach(btn => {
    btn.dataset.href = callPrefix;
    btn.addEventListener('click', (e) => {
      // Small visual tap feedback
      btn.style.transform = 'scale(0.95)';
      setTimeout(() => { btn.style.transform = ''; }, 150);
    });
  });

  whatsappButtons.forEach(btn => {
    btn.dataset.href = whatsappUrl;
    btn.addEventListener('click', (e) => {
      // Small visual tap feedback
      btn.style.transform = 'scale(0.95)';
      setTimeout(() => { btn.style.transform = ''; }, 150);
    });
  });
}

/**
 * 7. Premium Car Details Workspace Navigation and Dynamic Gallery
 */
function initCarDetailsPage() {
  const detailsPage = document.getElementById('car-details-page-wrapper');
  const homepage = document.getElementById('homepage-wrapper');
  const viewDetailBtns = document.querySelectorAll('.view-details-btn');
  const backBtn = document.getElementById('details-back-btn');
  
  // Breadcrumbs click helpers to go back
  const bcHome = document.getElementById('breadcrumb-home');
  const bcCars = document.getElementById('breadcrumb-cars');

  let activePhotos = [];
  let currentPhotoIdx = 0;
  let savedScrollY = 0;

  if (!detailsPage || !homepage) return;

  // Render spec sheet values
  const populateSpecs = (carId) => {
    const car = CAR_DATA[carId];
    if (!car) return;

    // Badges & Headers
    const breadcrumbActive = document.getElementById('details-breadcrumb-active');
    const carTitle = document.getElementById('details-car-title');
    const badgeYear = document.getElementById('details-car-badge-year');
    const badgeFuel = document.getElementById('details-car-badge-fuel');
    const badgeKms = document.getElementById('details-car-badge-kms');
    const badgeOwner = document.getElementById('details-car-badge-owner');
    const carPrice = document.getElementById('details-car-price');
    const carDescription = document.getElementById('details-car-description');
    const carState = document.getElementById('details-car-state');

    if (breadcrumbActive) breadcrumbActive.textContent = car.shortName || car.name;
    if (carTitle) carTitle.textContent = car.name;
    if (badgeYear) badgeYear.textContent = car.year;
    if (badgeFuel) badgeFuel.textContent = car.fuel;
    if (badgeKms) badgeKms.textContent = car.kms;
    if (badgeOwner) badgeOwner.textContent = car.owners;
    if (carPrice) carPrice.textContent = car.price;
    if (carDescription) carDescription.textContent = car.description;
    if (carState) carState.textContent = car.state;

     // These IDs match the specification section in index.html.
    const setSpecText = (id, value) => {
      const element = document.getElementById(id);
      if (element) element.textContent = value || "-";
    };

    setSpecText("spec-transmission", car.transmission);
    setSpecText("spec-year", car.year);
    setSpecText("spec-variant", car.variant);
    setSpecText("spec-fueltype", car.fueltype || car.fuel);
    setSpecText("spec-color", car.color);
    setSpecText("spec-owner", car.owner || car.Owner || car.owners);
    setSpecText("spec-state", car.state || car.State);

    // Equipments/Features checklist
    const checklistContainer = document.getElementById('details-features-checklist');
    if (checklistContainer) {
      checklistContainer.innerHTML = '';
      car.features.forEach(feat => {
        const item = document.createElement('div');
        item.className = 'flex items-center gap-2.5 bg-slate-50 border border-slate-100 p-3 rounded-xl';
        item.innerHTML = `
          <i class="fa-solid fa-square-check text-emerald-500 text-sm shrink-0"></i>
          <span class="text-xs text-slate-700 font-semibold">${feat}</span>
        `;
        checklistContainer.appendChild(item);
      });
    }

    // Gallery initialization
    activePhotos = car.photos;
    currentPhotoIdx = 0;
    updateGallery();

    const encodedCarName = encodeURIComponent(car.name);
    const encodedPrice = encodeURIComponent(car.price);
    const waText = `Hello M&P Associates, I am interested in viewing details and booking a test drive for the certified ${encodedCarName} priced at ${encodedPrice}. Please share available slots.`;
    
    // Call to Action Anchors
    const waButton = document.getElementById('details-btn-whatsapp');
    if (waButton) {
      waButton.href = `https://wa.me/919953443103?text=${waText}`;
    }
    
    const testdriveButton = document.getElementById('details-btn-testdrive');
    if (testdriveButton) {
      testdriveButton.href = `https://wa.me/919953443103?text=Hello%20M%26P%20Associates%2C%20I%20want%20to%20schedule%20a%20test%20drive%20for%20the%20certified%20${encodedCarName}.`;
    }
  };

  const updateGallery = () => {
    const mainImg = document.getElementById('details-main-gallery-img');
    const photoCounter = document.getElementById('details-photo-current-idx');
    if (!mainImg || activePhotos.length === 0) return;

    // Soft fade transition on photo change
    mainImg.style.opacity = '0';
    setTimeout(() => {
      mainImg.src = activePhotos[currentPhotoIdx];
      mainImg.style.opacity = '1';
      if (photoCounter) photoCounter.textContent = currentPhotoIdx + 1;
      
      // Update thumbnail active styles
      const thumbs = document.querySelectorAll('.details-thumb');
      thumbs.forEach((thumb, idx) => {
        if (idx === currentPhotoIdx) {
          thumb.classList.add('border-amber-500', 'ring-2', 'ring-amber-500/30');
          thumb.classList.remove('border-slate-200');
        } else {
          thumb.classList.remove('border-amber-500', 'ring-2', 'ring-amber-500/30');
          thumb.classList.add('border-slate-200');
        }
      });
    }, 150);
  };

  // Thumbnail Builder
  const rebuildThumbnails = (carId) => {
    const thumbsGrid = document.getElementById('details-thumbnails-grid');
    if (!thumbsGrid || !CAR_DATA[carId]) return;

    thumbsGrid.innerHTML = '';
    CAR_DATA[carId].photos.forEach((photoUrl, idx) => {
      const thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.className = 'details-thumb aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none cursor-pointer';
      
      // Fallback images on thumbnail loads just in case
      thumb.innerHTML = `
        <img src="${photoUrl}" 
             onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=200&q=80'" 
             class="w-full h-full object-cover" 
             alt="Thumbnail image ${idx + 1}" />
      `;
      
      thumb.addEventListener('click', () => {
        currentPhotoIdx = idx;
        updateGallery();
      });
      thumbsGrid.appendChild(thumb);
    });
  };

  // Switch Views Helpers
  const openCarDetails = (carId) => {
    savedScrollY = window.scrollY; // Save original position on home screen
    const selectedCard = document.querySelector(`.view-details-btn[data-car-id="${carId}"]`)?.closest('.car-card');
    if (selectedCard) selectedCard.setAttribute('data-car-id', carId);
    populateSpecs(carId);
    rebuildThumbnails(carId);

    // Hide homepage resources & display detailed view
    homepage.classList.add('hidden');
    detailsPage.classList.remove('hidden');

    // Scroll details page right to top
    window.scrollTo(0, 0);
  };

  const closeCarDetails = () => {
    detailsPage.classList.add('hidden');
    homepage.classList.remove('hidden');

    // Restore user scroll spot
    window.scrollTo(0, savedScrollY);
  };

  // Register Button Listeners
  viewDetailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const carId = btn.getAttribute('data-car-id');
      if (carId) {
        openCarDetails(carId);
      }
    });
  });

  if (backBtn) backBtn.addEventListener('click', closeCarDetails);
  if (bcHome) bcHome.addEventListener('click', closeCarDetails);
  if (bcCars) bcCars.addEventListener('click', closeCarDetails);

  // Gallery Left/Right interactive navigation buttons
  const prevArrow = document.getElementById('gallery-prev-arrow');
  const nextArrow = document.getElementById('gallery-next-arrow');

  if (prevArrow) {
    prevArrow.addEventListener('click', (e) => {
      e.stopPropagation();
      if (activePhotos.length === 0) return;
      currentPhotoIdx = (currentPhotoIdx - 1 + activePhotos.length) % activePhotos.length;
      updateGallery();
    });
  }

  if (nextArrow) {
    nextArrow.addEventListener('click', (e) => {
      e.stopPropagation();
      if (activePhotos.length === 0) return;
      currentPhotoIdx = (currentPhotoIdx + 1) % activePhotos.length;
      updateGallery();
    });
  }
}
