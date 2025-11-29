
import React, { useState } from 'react';
import { MasterProfile } from '../types';
import { Star, Phone, Award, MapPin, ChevronRight, ArrowLeft, User, Paintbrush, Hammer, Zap, Droplet, BrickWall, Ruler, HardHat, Home, Flame, Trees, PenTool, Search, X } from 'lucide-react';
import Button from './Button';

const REGIONS = [
  "Toshkent shahri",
  "Toshkent viloyati",
  "Andijon",
  "Buxoro",
  "Farg'ona",
  "Jizzax",
  "Xorazm",
  "Namangan",
  "Navoiy",
  "Qashqadaryo",
  "Qoraqalpog'iston",
  "Samarqand",
  "Sirdaryo",
  "Surxondaryo"
];

const MASTER_CATEGORIES = [
  { name: "Suvoq va Bo'yoq", icon: <Paintbrush size={24} /> },
  { name: "Santexnika", icon: <Droplet size={24} /> },
  { name: "Elektr montaj", icon: <Zap size={24} /> },
  { name: "G'isht va Beton", icon: <BrickWall size={24} /> },
  { name: "Tom yopish", icon: <Home size={24} /> },
  { name: "Eshik va Romlar", icon: <Ruler size={24} /> },
  { name: "Kafel va Bruschatka", icon: <Hammer size={24} /> },
  { name: "Payvandlash", icon: <Flame size={24} /> },
  { name: "Isitish tizimlari", icon: <User size={24} /> },
  { name: "Duradgorlik", icon: <PenTool size={24} /> },
  { name: "Landshaft", icon: <Trees size={24} /> },
  { name: "Bosh pudratchi", icon: <HardHat size={24} /> },
];

const MOCK_MASTERS: MasterProfile[] = [
  // --- Suvoq va Bo'yoq ---
  {
    id: '1',
    name: 'Rustam aka',
    specialization: 'Suvoq va Bo\'yoq',
    experience: 12,
    rating: 4.8,
    image: 'https://picsum.photos/150/150?random=10',
    phone: '+998 90 111 22 33',
    priceStart: '25 000 so\'m/m²',
    location: 'Toshkent shahri',
    description: '12 yillik tajribaga ega professional suvoqchi va bo\'yoqchi. Yevro remont uslubida ishlaymiz. Devorlarni ideal silliqlash, travertin, venetsianka va oddiy suvoq ishlarini sifatli bajaramiz. Ishimga kafolat beraman.'
  },
  {
    id: '15',
    name: 'Usta Olim',
    specialization: 'Suvoq va Bo\'yoq',
    experience: 30,
    rating: 4.7,
    image: 'https://picsum.photos/150/150?random=39',
    phone: '+998 91 100 20 30',
    priceStart: '30 000 so\'m/m²',
    location: 'Surxondaryo',
    description: 'Fasad bo\'yoqlari, "Do\'jik" va "Marmar" suvoqlari. Qadimiy uslubda naqsh solish. Tajribali va halol usta. Shogirdlarim bilan katta obyektlarni ham olamiz.'
  },
  {
    id: '19',
    name: 'Bekzod Pardozchi',
    specialization: 'Suvoq va Bo\'yoq',
    experience: 5,
    rating: 4.5,
    image: 'https://picsum.photos/150/150?random=50',
    phone: '+998 93 123 45 67',
    priceStart: '20 000 so\'m/m²',
    location: 'Andijon',
    description: 'Arzon va sifatli. Rotband, shpatlevka va oboy yopishtirish. Tez bitirib beramiz.'
  },
  {
    id: '20',
    name: 'Sardor Dekor',
    specialization: 'Suvoq va Bo\'yoq',
    experience: 8,
    rating: 4.9,
    image: 'https://picsum.photos/150/150?random=51',
    phone: '+998 97 789 01 23',
    priceStart: '50 000 so\'m/m²',
    location: 'Samarqand',
    description: 'Venetsianka, Leonardo va Otochento uslublari ustasi. Faqat sifatli materiallar bilan ishlayman. Dizaynerlik xizmatlari ham mavjud.'
  },
  {
    id: '21',
    name: 'Fozil Usta',
    specialization: 'Suvoq va Bo\'yoq',
    experience: 15,
    rating: 4.6,
    image: 'https://picsum.photos/150/150?random=52',
    phone: '+998 90 345 67 89',
    priceStart: '28 000 so\'m/m²',
    location: 'Farg\'ona',
    description: 'Tashqi fasad ishlari, "Muncha" va "Yomg\'ir" suvoqlari. Baland qavatli uylarda ham ishlayveramiz (lyulka bor).'
  },
  {
    id: '38',
    name: 'Mirshod Pardoz',
    specialization: 'Suvoq va Bo\'yoq',
    experience: 7,
    rating: 4.4,
    image: 'https://picsum.photos/150/150?random=69',
    phone: '+998 94 111 22 55',
    priceStart: '22 000 so\'m/m²',
    location: 'Namangan',
    description: 'Gipsokarton montaj va malyarka ishlari. Shiftlarga har xil shakl berish. Tez va toza ishlaymiz.'
  },
  {
    id: '39',
    name: 'Travertin Ustasi',
    specialization: 'Suvoq va Bo\'yoq',
    experience: 10,
    rating: 4.8,
    image: 'https://picsum.photos/150/150?random=70',
    phone: '+998 99 888 77 66',
    priceStart: '45 000 so\'m/m²',
    location: 'Jizzax',
    description: 'Travertin, mineral kroshka va fasad bo\'yoqlari. Uyingiz tashqi ko\'rinishini zamonaviy dizaynda qilib beramiz.'
  },

  // --- Santexnika ---
  {
    id: '2',
    name: 'Javlon Usta',
    specialization: 'Santexnika',
    experience: 8,
    rating: 4.9,
    image: 'https://picsum.photos/150/150?random=11',
    phone: '+998 90 222 33 44',
    priceStart: 'Nuqta boshiga 50 000 so\'m',
    location: 'Samarqand',
    description: 'Barcha turdagi santexnika xizmatlari. Issiq pol (Tyopliy pol) o\'rnatish, qozonxona (kotelniy) yig\'ish, suv nasoslarini o\'rnatish va ta\'mirlash.'
  },
  {
    id: '17',
    name: 'Jamshid Santex',
    specialization: 'Santexnika',
    experience: 5,
    rating: 4.5,
    image: 'https://picsum.photos/150/150?random=41',
    phone: '+998 94 400 50 60',
    priceStart: 'Xizmatga qarab (min 50k)',
    location: 'Qoraqalpog\'iston',
    description: 'Ariston va unitaz o\'rnatish, kranlarni almashtirish. Suv quvurlarini montaj qilish. Plastik quvurlar bilan ishlash.'
  },
  {
    id: '22',
    name: 'Otabek Kanalizatsiya',
    specialization: 'Santexnika',
    experience: 10,
    rating: 4.7,
    image: 'https://picsum.photos/150/150?random=53',
    phone: '+998 99 876 54 32',
    priceStart: 'Metriga 25 000 so\'m',
    location: 'Toshkent viloyati',
    description: 'Tashqi va ichki kanalizatsiya tizimlarini yotqizish. Septik o\'rnatish. Tiqilib qolgan quvurlarni tozalash.'
  },
  {
    id: '23',
    name: 'Murod Vanna',
    specialization: 'Santexnika',
    experience: 6,
    rating: 4.4,
    image: 'https://picsum.photos/150/150?random=54',
    phone: '+998 93 234 56 78',
    priceStart: 'O\'rnatish 100 000 dan',
    location: 'Buxoro',
    description: 'Dush kabina, vanna va rakovina o\'rnatish. Zamonaviy uskunalar bilan ishlayman. Sifatga kafolat.'
  },
  {
    id: '40',
    name: 'Davron Suvchi',
    specialization: 'Santexnika',
    experience: 12,
    rating: 4.8,
    image: 'https://picsum.photos/150/150?random=71',
    phone: '+998 91 123 45 67',
    priceStart: 'Kelishilgan',
    location: 'Andijon',
    description: 'Tomchilatib sug\'orish tizimlari, nasoslar va avtomatika. Hovli va issiqxonalar uchun suv tizimlari.'
  },
  {
    id: '41',
    name: 'Santexnik Pro',
    specialization: 'Santexnika',
    experience: 9,
    rating: 4.6,
    image: 'https://picsum.photos/150/150?random=72',
    phone: '+998 90 987 65 12',
    priceStart: 'Nuqta 40 000',
    location: 'Sirdaryo',
    description: 'Kvartiralarda santexnika almashtirish. Smesitel, unitaz, vanna o\'rnatish. Sifatli va tez.'
  },

  // --- G'isht va Beton ---
  {
    id: '3',
    name: 'Brigada Boshlig\'i Otabek',
    specialization: 'G\'isht va Beton',
    experience: 15,
    rating: 4.7,
    image: 'https://picsum.photos/150/150?random=12',
    phone: '+998 90 333 44 55',
    priceStart: 'G\'isht donasi 400 so\'m',
    location: 'Andijon',
    description: 'O\'z brigadamga egaman. Noldan kalitgacha uylar quramiz. Fundament quyish, g\'isht terish, seysmo-poyas va plita yotqizish ishlari.'
  },
  {
    id: '12',
    name: 'Botir Beton',
    specialization: 'G\'isht va Beton',
    experience: 11,
    rating: 4.3,
    image: 'https://picsum.photos/150/150?random=36',
    phone: '+998 97 123 12 12',
    priceStart: 'Kubiga 150 000 so\'m',
    location: 'Qashqadaryo',
    description: 'Monolit beton ishlari. Opalubka o\'rnatish va yechish. Fundament, kolonna va rigel quyish. Beton mechalkamiz bor.'
  },
  {
    id: '24',
    name: 'Sobir G\'ishtchi',
    specialization: 'G\'isht va Beton',
    experience: 20,
    rating: 4.8,
    image: 'https://picsum.photos/150/150?random=55',
    phone: '+998 91 345 67 00',
    priceStart: 'G\'isht donasi 350 so\'m',
    location: 'Navoiy',
    description: 'Xom va pishgan g\'isht terish. Shlakoblok va penoblokdan devor ko\'tarish. Tez va tekis teramiz.'
  },
  {
    id: '25',
    name: 'Azamat Fundament',
    specialization: 'G\'isht va Beton',
    experience: 9,
    rating: 4.6,
    image: 'https://picsum.photos/150/150?random=56',
    phone: '+998 90 567 89 01',
    priceStart: 'Kubiga 120 000 so\'m',
    location: 'Xorazm',
    description: 'Uy poydevorini mustahkam qilib quyib beramiz. Armatura to\'qish va beton quyish. Vibrator ishlatamiz.'
  },
  {
    id: '42',
    name: 'Shokir Beton',
    specialization: 'G\'isht va Beton',
    experience: 14,
    rating: 4.5,
    image: 'https://picsum.photos/150/150?random=73',
    phone: '+998 93 111 22 44',
    priceStart: 'Kelishilgan',
    location: 'Surxondaryo',
    description: 'Beton yo\'laklar, maydonchalar quyish. Styajka quyish. Sifatli sement ishlatamiz.'
  },
  {
    id: '43',
    name: 'G\'isht Teruvchilar Brigadasi',
    specialization: 'G\'isht va Beton',
    experience: 18,
    rating: 4.7,
    image: 'https://picsum.photos/150/150?random=74',
    phone: '+998 99 555 66 77',
    priceStart: 'Hajmga qarab',
    location: 'Namangan',
    description: 'Katta obyektlar uchun g\'isht teruvchilar brigadasi. Ko\'p qavatli uylar, do\'konlar. O\'z asbob-uskunalarimiz bor.'
  },

  // --- Elektr montaj ---
  {
    id: '4',
    name: 'Aziz Elektrik',
    specialization: 'Elektr montaj',
    experience: 5,
    rating: 4.5,
    image: 'https://picsum.photos/150/150?random=13',
    phone: '+998 90 444 55 66',
    priceStart: 'Nuqta boshiga 30 000 so\'m',
    location: 'Toshkent shahri',
    description: 'Xavfsizlik birinchi o\'rinda. Xonadon va ofislar uchun elektr montaj ishlari. Shit yig\'ish, qisqa tutashuvlarni aniqlash va bartaraf etish.'
  },
  {
    id: '13',
    name: 'Sanjar Elektro',
    specialization: 'Elektr montaj',
    experience: 7,
    rating: 4.8,
    image: 'https://picsum.photos/150/150?random=37',
    phone: '+998 99 111 00 22',
    priceStart: 'Loyiha bo\'yicha',
    location: 'Navoiy',
    description: 'Aqlli uy tizimlari (Smart Home) montaji. Videokuzatuv kameralari va domofon o\'rnatish. Lyustra va bra ilish.'
  },
  {
    id: '26',
    name: 'Dilshod 220V',
    specialization: 'Elektr montaj',
    experience: 12,
    rating: 4.9,
    image: 'https://picsum.photos/150/150?random=57',
    phone: '+998 93 111 22 33',
    priceStart: 'Nuqta 25 000 so\'m',
    location: 'Jizzax',
    description: 'Noldan elektr montaj. Kabel tortish, rozetka va viklyuchatellar o\'rnatish. Lyustralarni yig\'ish va ilish.'
  },
  {
    id: '44',
    name: 'Botir Tok',
    specialization: 'Elektr montaj',
    experience: 8,
    rating: 4.6,
    image: 'https://picsum.photos/150/150?random=75',
    phone: '+998 90 123 00 99',
    priceStart: 'Nuqta 35 000',
    location: 'Qashqadaryo',
    description: 'Elektr shitlarini yig\'ish, avtomatlar o\'rnatish. Eski simlarni almashtirish. Stabilizator o\'rnatish.'
  },
  {
    id: '45',
    name: '220 Volt Servis',
    specialization: 'Elektr montaj',
    experience: 10,
    rating: 4.7,
    image: 'https://picsum.photos/150/150?random=76',
    phone: '+998 97 123 45 67',
    priceStart: 'Kelishilgan',
    location: 'Toshkent viloyati',
    description: 'Zavod va fabrikalarda sanoat elektr montaji. 3 fazali toklarni ulash. Transformatorlar bilan ishlash.'
  },

  // --- Tom yopish ---
  {
    id: '5',
    name: 'Sherzod Tomchi',
    specialization: 'Tom yopish',
    experience: 10,
    rating: 4.6,
    image: 'https://picsum.photos/150/150?random=20',
    phone: '+998 91 555 66 77',
    priceStart: '50 000 so\'m/m²',
    location: 'Buxoro',
    description: 'Har qanday murakkablikdagi tomlarni yopamiz. Profnastil, cherepitsa, yumshoq tom (myagkiy krovlya). Suv o\'tkazmasligiga 100% javob beramiz.'
  },
  {
    id: '18',
    name: 'Alisher Tom Ustasi',
    specialization: 'Tom yopish',
    experience: 14,
    rating: 4.7,
    image: 'https://picsum.photos/150/150?random=42',
    phone: '+998 99 900 80 70',
    priceStart: '45 000 so\'m/m²',
    location: 'Toshkent viloyati',
    description: 'Tom karkasini yig\'ish va yopish. Tunuka fonarlari (jolob) yasash va o\'rnatish. Mansarda tomlarni qurish.'
  },
  {
    id: '27',
    name: 'Umid Tunukasoz',
    specialization: 'Tom yopish',
    experience: 8,
    rating: 4.5,
    image: 'https://picsum.photos/150/150?random=58',
    phone: '+998 97 123 45 67',
    priceStart: 'Kv.m 40 000 so\'m',
    location: 'Namangan',
    description: 'Eski tomlarni ta\'mirlash va yangisini yopish. Shifer, profnastil. Yomg\'ir suvlarini ketkazish tizimini o\'rnatish.'
  },
  {
    id: '46',
    name: 'Xamid Tom',
    specialization: 'Tom yopish',
    experience: 12,
    rating: 4.8,
    image: 'https://picsum.photos/150/150?random=77',
    phone: '+998 91 222 33 44',
    priceStart: '42 000 so\'m/m²',
    location: 'Xorazm',
    description: 'Tom yopish bo\'yicha malakali brigada. Isitish (uteplit) qilish. Shiftlarni to\'g\'irlash.'
  },
  {
    id: '47',
    name: 'Profnastil Usta',
    specialization: 'Tom yopish',
    experience: 6,
    rating: 4.4,
    image: 'https://picsum.photos/150/150?random=78',
    phone: '+998 90 555 44 33',
    priceStart: '38 000 so\'m/m²',
    location: 'Samarqand',
    description: 'Arzon va sifatli tom yopish xizmati. Profnastil va shifer. Tez bitirib beramiz.'
  },

  // --- Payvandlash ---
  {
    id: '6',
    name: 'Dilshod Payvandchi',
    specialization: 'Payvandlash',
    experience: 7,
    rating: 4.7,
    image: 'https://picsum.photos/150/150?random=30',
    phone: '+998 93 111 22 99',
    priceStart: 'Ish hajbiga qarab',
    location: 'Farg\'ona',
    description: 'Temir darvozalar, panjaralar, naveslar va zinapoyalar yasaymiz. Sifatli payvandlash va bo\'yash. O\'zbekiston bo\'ylab buyurtmalar olamiz.'
  },
  {
    id: '28',
    name: 'Akmal Svarka',
    specialization: 'Payvandlash',
    experience: 15,
    rating: 4.8,
    image: 'https://picsum.photos/150/150?random=59',
    phone: '+998 90 987 65 43',
    priceStart: 'Kv.m 250 000 so\'m',
    location: 'Toshkent shahri',
    description: 'Naveslar (polikarbonat, profnastil). Temir eshiklar va panjaralar. Og\'ir konstruksiyalarni ham yig\'amiz. Generator bor.'
  },
  {
    id: '29',
    name: 'Karim Temirchi',
    specialization: 'Payvandlash',
    experience: 20,
    rating: 4.9,
    image: 'https://picsum.photos/150/150?random=60',
    phone: '+998 91 234 56 78',
    priceStart: 'Kelishilgan narxda',
    location: 'Qashqadaryo',
    description: 'Darvoza va eshiklar yasash. Molxona va issiqxonalar uchun karkas yig\'ish. Sifatli elektrod ishlatamiz.'
  },
  {
    id: '48',
    name: 'Ravshan Temir',
    specialization: 'Payvandlash',
    experience: 9,
    rating: 4.6,
    image: 'https://picsum.photos/150/150?random=79',
    phone: '+998 93 444 55 66',
    priceStart: 'Kelishilgan',
    location: 'Sirdaryo',
    description: 'Reshyotkalar, ayvonlar, so\'rilar yasash. Ko\'chma payvandlash xizmati. Sifatli bo\'yoq sepish.'
  },
  {
    id: '49',
    name: 'Temirchi Usta',
    specialization: 'Payvandlash',
    experience: 12,
    rating: 4.7,
    image: 'https://picsum.photos/150/150?random=80',
    phone: '+998 94 111 22 33',
    priceStart: 'Hajmga qarab',
    location: 'Buxoro',
    description: 'Temir eshiklar (seyf), darvozalar milliy naqshlar bilan. Buyurtma asosida istalgan temir buyumlar.'
  },

  // --- Kafel va Bruschatka ---
  {
    id: '7',
    name: 'Usta Sobir',
    specialization: 'Kafel va Bruschatka',
    experience: 18,
    rating: 5.0,
    image: 'https://picsum.photos/150/150?random=31',
    phone: '+998 99 888 77 00',
    priceStart: '60 000 so\'m/m²',
    location: 'Namangan',
    description: 'Hammom, hojatxona va oshxona uchun kafel terish. Hovli uchun bruschatka va tamet toshlari. Lazerli uroven bilan ishlaymiz.'
  },
  {
    id: '16',
    name: 'Farhod Kafelchi',
    specialization: 'Kafel va Bruschatka',
    experience: 13,
    rating: 4.8,
    image: 'https://picsum.photos/150/150?random=40',
    phone: '+998 93 300 40 50',
    priceStart: '55 000 so\'m/m²',
    location: 'Sirdaryo',
    description: 'Kafel, granit va marmar terish. Zinapoyalar va ostonalarni bezash. Sifatga 10 yil kafolat.'
  },
  {
    id: '30',
    name: 'Anvar Bruschatka',
    specialization: 'Kafel va Bruschatka',
    experience: 6,
    rating: 4.6,
    image: 'https://picsum.photos/150/150?random=61',
    phone: '+998 94 567 89 00',
    priceStart: '45 000 so\'m/m²',
    location: 'Toshkent viloyati',
    description: 'Hovli va yo\'laklarga bruschatka terish. Beton quyib tagini mustahkamlash. Dizayn tanlashda yordam beramiz.'
  },
  {
    id: '50',
    name: 'Zafar Plitka',
    specialization: 'Kafel va Bruschatka',
    experience: 8,
    rating: 4.5,
    image: 'https://picsum.photos/150/150?random=81',
    phone: '+998 91 222 33 00',
    priceStart: '50 000 so\'m/m²',
    location: 'Qoraqalpog\'iston',
    description: 'Keramogranit va mayolika terish. Basseynlar uchun mozaika. Zamonaviy dizayn.'
  },
  {
    id: '51',
    name: 'Bruschatka Dizayn',
    specialization: 'Kafel va Bruschatka',
    experience: 5,
    rating: 4.3,
    image: 'https://picsum.photos/150/150?random=82',
    phone: '+998 90 123 45 67',
    priceStart: '40 000 so\'m/m²',
    location: 'Andijon',
    description: 'Rangli bruschatkalar terish. Bordyurlar o\'rnatish. Hovlini obodonlashtirish.'
  },

  // --- Duradgorlik ---
  {
    id: '8',
    name: 'Ikrom Duradgor',
    specialization: 'Duradgorlik',
    experience: 25,
    rating: 4.9,
    image: 'https://picsum.photos/150/150?random=32',
    phone: '+998 94 123 45 67',
    priceStart: 'Buyurtma asosida',
    location: 'Xorazm',
    description: 'Milliy va zamonaviy uslubda yog\'och o\'ymakorligi. Eshik, rom, so\'rilar va beshiklar yasaymiz. Qadimiy Xiva uslubi ustasi.'
  },
  {
    id: '31',
    name: 'Vali Mebelchi',
    specialization: 'Duradgorlik',
    experience: 10,
    rating: 4.7,
    image: 'https://picsum.photos/150/150?random=62',
    phone: '+998 90 123 32 10',
    priceStart: 'Kvadrat metrga',
    location: 'Toshkent shahri',
    description: 'MDF va DSP dan mebellar yasash va o\'rnatish. Oshxona mebellari, shkaflar. Zinapoyalar uchun yog\'och qoplamalar.'
  },
  {
    id: '32',
    name: 'Nosir Yog\'och',
    specialization: 'Duradgorlik',
    experience: 30,
    rating: 4.8,
    image: 'https://picsum.photos/150/150?random=63',
    phone: '+998 91 987 65 43',
    priceStart: 'Kelishilgan',
    location: 'Andijon',
    description: 'Tom uchun reyka va to\'sinlar tayyorlash. Pol taxtalarini yotqizish va laklash. Eski yog\'och pollarini ta\'mirlash.'
  },
  {
    id: '52',
    name: 'Alisher Mebel',
    specialization: 'Duradgorlik',
    experience: 15,
    rating: 4.8,
    image: 'https://picsum.photos/150/150?random=83',
    phone: '+998 93 555 66 77',
    priceStart: 'Kelishilgan',
    location: 'Toshkent shahri',
    description: 'Akril va kraskali mebellar. Spalniy garniturlar, ofis mebellari. Buyurtma asosida o\'lchab yasaymiz.'
  },
  {
    id: '53',
    name: 'Yog\'och Ustasi',
    specialization: 'Duradgorlik',
    experience: 20,
    rating: 4.6,
    image: 'https://picsum.photos/150/150?random=84',
    phone: '+998 99 111 22 33',
    priceStart: 'Loyiha bo\'yicha',
    location: 'Farg\'ona',
    description: 'Yog\'ochdan besedkalar, tapchanlar yasash. Zinapoyalar va panjaralar. Qimmatbaho yog\'ochlar bilan ishlash.'
  },

  // --- Isitish tizimlari ---
  {
    id: '9',
    name: 'Isitish Tizimlari Servis',
    specialization: 'Isitish tizimlari',
    experience: 6,
    rating: 4.4,
    image: 'https://picsum.photos/150/150?random=33',
    phone: '+998 90 900 88 77',
    priceStart: 'Nuqta boshiga 40 000 so\'m',
    location: 'Toshkent viloyati',
    description: 'Uyingizni qishda issiq bo\'lishini ta\'minlaymiz. Ariston, kotyol o\'rnatish va ta\'mirlash. Radiatorlar montaji. Pollarni isitish tizimi.'
  },
  {
    id: '33',
    name: 'Bahrom Kotyol',
    specialization: 'Isitish tizimlari',
    experience: 12,
    rating: 4.8,
    image: 'https://picsum.photos/150/150?random=64',
    phone: '+998 93 333 22 11',
    priceStart: 'Kelishilgan narxda',
    location: 'Farg\'ona',
    description: 'Gaz va elektr qozonlarini o\'rnatish. Tyopliy pol montaji va kollektor yig\'ish. Tizimdagi havoni chiqarish va sozlash.'
  },
  {
    id: '54',
    name: 'Sobir Usta',
    specialization: 'Isitish tizimlari',
    experience: 9,
    rating: 4.5,
    image: 'https://picsum.photos/150/150?random=85',
    phone: '+998 97 777 88 99',
    priceStart: 'Kelishilgan',
    location: 'Jizzax',
    description: 'Uy va issiqxonalar isitish tizimi. Iqtisodkor pechlar va qozonlar o\'rnatish. Gaz gorelkalarini sozlash.'
  },
  {
    id: '55',
    name: 'Issiq Uy',
    specialization: 'Isitish tizimlari',
    experience: 7,
    rating: 4.7,
    image: 'https://picsum.photos/150/150?random=86',
    phone: '+998 91 123 45 67',
    priceStart: 'Nuqta 45 000',
    location: 'Toshkent shahri',
    description: 'Zamonaviy isitish tizimlari. Kollektorlar montaji, nasoslar o\'rnatish. Radiatorlarni yuvish va tozalash.'
  },

  // --- Landshaft ---
  {
    id: '10',
    name: 'Akmal Landshaft',
    specialization: 'Landshaft',
    experience: 4,
    rating: 4.5,
    image: 'https://picsum.photos/150/150?random=34',
    phone: '+998 91 222 33 11',
    priceStart: 'Sotixiga 100$',
    location: 'Toshkent shahri',
    description: 'Hovlingizni jannatga aylantiramiz. Gazon ekish, archalar o\'tqazish, sharshara va favvoralar qurish. Avtomatik sug\'orish tizimlarini o\'rnatish.'
  },
  {
    id: '34',
    name: 'G\'ani Bog\'bon',
    specialization: 'Landshaft',
    experience: 20,
    rating: 4.9,
    image: 'https://picsum.photos/150/150?random=65',
    phone: '+998 97 777 66 55',
    priceStart: 'Kelishilgan',
    location: 'Namangan',
    description: 'Gullar ekish va daraxtlarga shakl berish. Mikroklimat yaratish. Toshlardan dekoratsiya yasash.'
  },
  {
    id: '56',
    name: 'Yashil Dunyo',
    specialization: 'Landshaft',
    experience: 6,
    rating: 4.6,
    image: 'https://picsum.photos/150/150?random=87',
    phone: '+998 93 111 22 33',
    priceStart: 'Loyiha asosida',
    location: 'Toshkent viloyati',
    description: 'Landshaft dizayn loyihalari. Sun\'iy va tabiiy gazon yotqizish. Hovuzlar va sharsharalar qurish.'
  },
  {
    id: '57',
    name: 'Bog\' Rog\'',
    specialization: 'Landshaft',
    experience: 15,
    rating: 4.8,
    image: 'https://picsum.photos/150/150?random=88',
    phone: '+998 94 555 66 77',
    priceStart: 'Kelishilgan',
    location: 'Farg\'ona',
    description: 'Mevali va manzarali daraxtlar ekish. Tok so\'rilar yasash. Bog\' parvarishi va dori sepish.'
  },

  // --- Eshik va Romlar ---
  {
    id: '11',
    name: 'Sardor Romchi',
    specialization: 'Eshik va Romlar',
    experience: 9,
    rating: 4.6,
    image: 'https://picsum.photos/150/150?random=35',
    phone: '+998 93 555 44 22',
    priceStart: 'Kv.m 750 000 so\'mdan',
    location: 'Jizzax',
    description: 'Akfa, Engelberg, Ekopen romlarini o\'rnatish va ta\'mirlash. Oyna almashtirish, setkalar o\'rnatish. Sifatli va tez bitirib beramiz.'
  },
  {
    id: '35',
    name: 'Elyor Eshiklar',
    specialization: 'Eshik va Romlar',
    experience: 7,
    rating: 4.5,
    image: 'https://picsum.photos/150/150?random=66',
    phone: '+998 99 123 45 67',
    priceStart: 'O\'rnatish 150 000 so\'m',
    location: 'Samarqand',
    description: 'MDF va temir eshiklarni o\'rnatish. Qulflarni almashtirish va ta\'mirlash. Eshik atrofini (otkos) to\'g\'irlash.'
  },
  {
    id: '58',
    name: 'Akfa Servis',
    specialization: 'Eshik va Romlar',
    experience: 5,
    rating: 4.4,
    image: 'https://picsum.photos/150/150?random=89',
    phone: '+998 90 999 88 77',
    priceStart: 'Kelishilgan',
    location: 'Navoiy',
    description: 'Alyuminiy va plastik romlar yasash va o\'rnatish. Vitrajlar. Rolstavni va jalyuzilar.'
  },
  {
    id: '59',
    name: 'Temir Eshiklar',
    specialization: 'Eshik va Romlar',
    experience: 11,
    rating: 4.7,
    image: 'https://picsum.photos/150/150?random=90',
    phone: '+998 91 222 33 44',
    priceStart: '1 500 000 dan',
    location: 'Buxoro',
    description: 'Mustahkam temir eshiklar. Shovqin va issiqlik o\'tkazmaydigan qilib tayyorlaymiz. Sifatli qulflar.'
  },

  // --- Bosh pudratchi ---
  {
    id: '14',
    name: 'Master Stroy Group',
    specialization: 'Bosh pudratchi',
    experience: 20,
    rating: 4.9,
    image: 'https://picsum.photos/150/150?random=38',
    phone: '+998 90 000 11 22',
    priceStart: 'Smeta asosida',
    location: 'Toshkent shahri',
    description: 'Katta qurilish kompaniyasi. Ko\'p qavatli uylar, ofislar va savdo markazlarini qurish. Barcha hujjatlar va litsenziyalar mavjud.'
  },
  {
    id: '36',
    name: 'Baraka Qurilish',
    specialization: 'Bosh pudratchi',
    experience: 15,
    rating: 4.7,
    image: 'https://picsum.photos/150/150?random=67',
    phone: '+998 91 111 22 22',
    priceStart: 'Kelishilgan',
    location: 'Buxoro',
    description: 'Kalitgacha (Pod klyuch) uy qurib beramiz. Loyihadan tortib to bitkazishgacha barcha jarayonni nazorat qilamiz. Sifat va muddat kafolati.'
  },
  {
    id: '37',
    name: 'Xorazm Stroy',
    specialization: 'Bosh pudratchi',
    experience: 10,
    rating: 4.6,
    image: 'https://picsum.photos/150/150?random=68',
    phone: '+998 93 333 44 44',
    priceStart: 'Loyiha bo\'yicha',
    location: 'Xorazm',
    description: 'Turar-joy va noturar-joy binolarini qurish. Tajribali muhandis va ustalar jamoasi. Qurilish materiallarini o\'zimiz yetkazamiz.'
  },
  {
    id: '60',
    name: 'Elite Stroy',
    specialization: 'Bosh pudratchi',
    experience: 12,
    rating: 4.8,
    image: 'https://picsum.photos/150/150?random=91',
    phone: '+998 99 777 66 55',
    priceStart: 'Smeta bo\'yicha',
    location: 'Samarqand',
    description: 'Zamonaviy kottejlar va dala hovlilar qurish. Dizayn va loyihalash xizmatlari. Sifat nazorati.'
  },
  {
    id: '61',
    name: 'Stroy Master',
    specialization: 'Bosh pudratchi',
    experience: 18,
    rating: 4.7,
    image: 'https://picsum.photos/150/150?random=92',
    phone: '+998 90 123 45 67',
    priceStart: 'Kelishilgan',
    location: 'Qashqadaryo',
    description: 'Uy va binolarni kapital ta\'mirlash va qurish. Tajribali brigadalar. Materiallarni arzon narxda yetkazib berish.'
  }
];

const MastersView: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedMaster, setSelectedMaster] = useState<MasterProfile | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Filter masters based on selection
  const filteredMasters = MOCK_MASTERS.filter(master => {
    // Basic region filter (first word match usually works for "Toshkent shahri" vs "Toshkent")
    const regionMatch = selectedRegion 
      ? master.location.toLowerCase().includes(selectedRegion.split(' ')[0].toLowerCase())
      : true;
    const categoryMatch = selectedCategory ? master.specialization === selectedCategory : true;
    const searchMatch = searchTerm 
      ? master.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        master.description.toLowerCase().includes(searchTerm.toLowerCase())
      : true;
    return regionMatch && categoryMatch && searchMatch;
  });

  // 1. MASTER PROFILE DETAIL VIEW
  if (selectedMaster) {
    return (
      <div className="pb-24 pt-0 bg-white min-h-full animate-fade-in">
         <div className="sticky top-0 bg-white/90 backdrop-blur-md z-10 px-4 py-3 flex items-center justify-between border-b border-slate-100">
          <button 
            onClick={() => setSelectedMaster(null)}
            className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h2 className="font-bold text-slate-800 text-sm uppercase tracking-wide">Usta profili</h2>
          <div className="w-10"></div> {/* Spacer */}
        </div>

        <div className="flex flex-col items-center pt-8 px-4 pb-6 bg-slate-50">
          <div className="relative">
             <img 
              src={selectedMaster.image} 
              alt={selectedMaster.name} 
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
            />
            <div className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full border-2 border-white">
              <User size={20} />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mt-4 text-center">{selectedMaster.name}</h1>
          <p className="text-primary font-medium">{selectedMaster.specialization}</p>
          
          <div className="flex items-center gap-1 mt-2 bg-yellow-50 px-3 py-1 rounded-full border border-yellow-100">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-bold text-slate-800">{selectedMaster.rating}</span>
            <span className="text-slate-400 text-xs ml-1">Reyting</span>
          </div>
        </div>

        <div className="px-4 py-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                <p className="text-slate-400 text-xs uppercase font-bold mb-1">Tajriba</p>
                <p className="text-lg font-bold text-slate-800">{selectedMaster.experience} yil</p>
             </div>
             <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                <p className="text-slate-400 text-xs uppercase font-bold mb-1">Narxlar</p>
                <p className="text-sm font-bold text-slate-800">{selectedMaster.priceStart}</p>
             </div>
          </div>

          <div>
            <h3 className="font-bold text-slate-800 mb-2">Usta haqida</h3>
            <p className="text-slate-600 leading-relaxed text-sm">
              {selectedMaster.description}
            </p>
          </div>

          <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
             <MapPin className="text-primary shrink-0" size={24} />
             <div>
               <p className="text-xs text-slate-400 font-bold">Hudud</p>
               <p className="text-slate-800 font-medium">{selectedMaster.location}</p>
             </div>
          </div>
        </div>

        <div className="fixed bottom-20 left-0 w-full px-4">
           <a 
              href={`tel:${selectedMaster.phone}`}
              className="w-full bg-green-600 text-white py-4 rounded-xl flex items-center justify-center gap-3 font-bold text-lg shadow-green-200 shadow-lg hover:bg-green-700 active:scale-[0.98] transition-all max-w-4xl mx-auto"
            >
              <Phone size={24} />
              Bog'lanish
            </a>
        </div>
      </div>
    );
  }

  // 2. MASTERS LIST VIEW (Filtered by Region & Category)
  if (selectedCategory) {
    return (
      <div className="pb-24 pt-4 px-4 bg-slate-50 min-h-full">
        {/* Header with Search Toggle */}
        <div className="flex items-center gap-3 mb-4">
          <button 
            onClick={() => {
              setSelectedCategory(null);
              setShowSearch(false);
              setSearchTerm('');
            }}
            className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors shadow-sm shrink-0"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex-1 min-w-0">
            <h2 className="text-lg sm:text-xl font-bold text-slate-800 truncate">{selectedCategory}</h2>
            <p className="text-xs text-slate-500">{selectedRegion}</p>
          </div>
           <button 
            onClick={() => setShowSearch(!showSearch)}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-sm shrink-0 ${showSearch ? 'bg-primary text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
          >
            <Search size={20} />
          </button>
        </div>

         {/* Collapsible Search Bar */}
        {showSearch && (
          <div className="mb-4 animate-fade-in">
            <div className="relative">
              <input
                type="text"
                autoFocus
                placeholder={`${selectedCategory} bo'ylab qidirish...`}
                className="w-full pl-10 pr-10 py-3 rounded-xl border border-primary/50 ring-2 ring-primary/20 outline-none shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-3 top-3.5 text-primary" size={20} />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600"
                >
                  <X size={20} />
                </button>
              )}
            </div>
          </div>
        )}

        <div className="space-y-4">
          {filteredMasters.length > 0 ? (
            filteredMasters.map((master) => (
              <div 
                key={master.id} 
                onClick={() => setSelectedMaster(master)}
                className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex gap-4 items-start cursor-pointer hover:shadow-md transition-all animate-fade-in"
              >
                <img 
                  src={master.image} 
                  alt={master.name} 
                  className="w-20 h-20 rounded-full object-cover border-2 border-slate-100 bg-slate-100 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-slate-800 truncate">{master.name}</h3>
                    <div className="flex items-center text-yellow-500 text-xs font-bold bg-yellow-50 px-1.5 py-0.5 rounded shrink-0 ml-2">
                      <Star size={10} className="fill-current mr-1" />
                      {master.rating}
                    </div>
                  </div>
                  
                  <p className="text-primary font-medium text-xs mb-1 truncate">{master.specialization}</p>
                  
                  <div className="flex items-center text-slate-500 text-xs mb-2">
                    <Award size={14} className="mr-1" />
                    {master.experience} yil tajriba
                  </div>
                  
                  <p className="text-slate-600 text-xs">
                    Narx: <span className="font-bold text-slate-800">{master.priceStart}</span>
                  </p>
                </div>
                <div className="flex items-center justify-center h-full text-slate-300">
                  <ChevronRight size={20} />
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10">
              <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <User className="text-slate-400" size={32} />
              </div>
              <p className="text-slate-600 font-medium">Bu hududda hozircha {selectedCategory.toLowerCase()}lar yo'q</p>
              <Button variant="outline" className="mt-4" onClick={() => setSelectedCategory(null)}>
                Boshqa turni tanlash
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 3. CATEGORY SELECTION VIEW
  if (selectedRegion) {
    return (
      <div className="pb-24 pt-4 px-4 bg-slate-50 min-h-full">
        <div className="flex items-center gap-3 mb-6">
          <button 
            onClick={() => setSelectedRegion(null)}
            className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors shadow-sm"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Usta turini tanlang</h2>
            <p className="text-xs text-slate-500">{selectedRegion}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {MASTER_CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-3 hover:border-primary hover:shadow-md transition-all aspect-square"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-primary">
                {cat.icon}
              </div>
              <span className="font-semibold text-slate-700 text-center text-sm">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // 4. REGION SELECTION VIEW (Initial)
  return (
    <div className="pb-24 pt-4 px-4 bg-slate-50 min-h-full">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Ustalarni qidirish</h2>
        <p className="text-slate-500 text-sm">O'zingizga yaqin hududni tanlang</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {REGIONS.map((region) => (
          <button
            key={region}
            onClick={() => setSelectedRegion(region)}
            className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between group hover:border-primary hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <MapPin size={20} />
              </div>
              <span className="font-semibold text-slate-700 group-hover:text-slate-900">{region}</span>
            </div>
            <ChevronRight size={20} className="text-slate-300 group-hover:text-primary transition-colors" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default MastersView;
