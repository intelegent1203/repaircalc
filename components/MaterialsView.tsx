
import React, { useState } from 'react';
import { MaterialAd } from '../types';
import { Search, MapPin, Phone, Plus, Filter, Tag, ArrowLeft, ChevronRight, User, Share2, Info, X, Package, ShoppingBag } from 'lucide-react';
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

const CATEGORIES = [
  "Barchasi",
  "Qurilish qorishmalari",
  "G'isht va Bloklar",
  "Tom yopish",
  "Taxta va Yog'och",
  "Santexnika",
  "Elektr jihozlari",
  "Bo'yoqlar",
  "Pol qoplamalari",
  "Eshik va Romlar"
];

const MOCK_MATERIALS: MaterialAd[] = [
  {
    id: '1',
    title: 'Sement M-400 (50kg qop)',
    price: 45000,
    currency: 'UZS',
    image: '',
    sellerName: 'Ali Qurilish',
    phone: '+998 90 123 45 67',
    category: 'Qurilish qorishmalari',
    location: 'Toshkent shahri, Sergeli',
    description: 'Yuqori sifatli M-400 markali sement. Poydevor quyish va suvoq ishlari uchun juda mos keladi. Qotish vaqti standart. Namlikdan himoyalangan qoplarda yetkazib beriladi. Ulgurji oluvchilarga chegirmalar mavjud.'
  },
  {
    id: '2',
    title: 'Pishgan g\'isht (Qizil)',
    price: 1200,
    currency: 'UZS/dona',
    image: '',
    sellerName: 'Build Invest',
    phone: '+998 93 987 65 43',
    category: 'G\'isht va Bloklar',
    location: 'Toshkent viloyati, Zangiota',
    description: 'Standart o\'lchamdagi pishgan qizil g\'isht. Mustahkamligi yuqori, pechda yaxshi pishirilgan. Siniqlar foizi kam. Yetkazib berish xizmati kelishilgan holda mavjud.'
  },
  {
    id: '3',
    title: 'Laminat pol (Krono 8mm)',
    price: 85000,
    currency: 'UZS/kv.m',
    image: '',
    sellerName: 'Pol Markazi',
    phone: '+998 97 111 22 33',
    category: 'Pol qoplamalari',
    location: 'Samarqand shahri',
    description: 'Germaniya texnologiyasi asosida ishlab chiqarilgan 8mm qalinlikdagi laminat. Suvga chidamli qatlamga ega. O\'rnatish oson (click tizimi). 15 yil kafolat beriladi. Turli xil ranglar mavjud.'
  },
  {
    id: '4',
    title: 'Tom yopish shiferi (Asbest)',
    price: 60000,
    currency: 'UZS/list',
    image: '',
    sellerName: 'Tom Ustasi',
    phone: '+998 91 333 44 55',
    category: 'Tom yopish',
    location: 'Andijon, Asaka',
    description: '8 to\'lqinli standart shifer. O\'zbekistonda ishlab chiqarilgan. Qalinligi va mustahkamligi standartlarga javob beradi. Uzoq yillar xizmat qiladi.'
  },
  {
    id: '5',
    title: 'Rotband (Suvoq)',
    price: 35000,
    currency: 'UZS/qop',
    image: '',
    sellerName: 'Euro Remont',
    phone: '+998 99 888 77 66',
    category: 'Qurilish qorishmalari',
    location: 'Toshkent shahri, Yunusobod',
    description: 'Knauf Rotband gipsli suvoq qorishmasi. Devor va shiftlarni tekislash uchun ideal vosita. Tez quriydi va yoriqlar hosil qilmaydi. Ichki ishlar uchun mo\'ljallangan.'
  },
  {
    id: '6',
    title: 'Armatura 12mm',
    price: 8500,
    currency: 'UZS/metr',
    image: '',
    sellerName: 'Metall Baza',
    phone: '+998 90 555 44 33',
    category: 'Qurilish qorishmalari',
    location: 'Farg\'ona',
    description: 'A500C markali 12mm diametrli armatura. Beton konstruktsiyalarni mustahkamlash uchun ishlatiladi. Zanglamagan, yangi. Kesib berish xizmati bepul.'
  },
  {
    id: '7',
    title: 'Emal Bo\'yoq (Oq, 3kg)',
    price: 45000,
    currency: 'UZS',
    image: '',
    sellerName: 'Color House',
    phone: '+998 93 222 11 00',
    category: 'Bo\'yoqlar',
    location: 'Namangan',
    description: 'Yog\'och va metall yuzalar uchun yuqori sifatli emal bo\'yoq. Rangi oq, yaltiroq. Ob-havo injiqliklariga chidamli. Tashqi va ichki ishlar uchun to\'g\'ri keladi.'
  },
  {
    id: '8',
    title: 'Plastik quvur 25mm',
    price: 4500,
    currency: 'UZS/metr',
    image: '',
    sellerName: 'Santexnika Uz',
    phone: '+998 97 777 88 99',
    category: 'Santexnika',
    location: 'Toshkent shahri, Chilonzor',
    description: 'Issiq va sovuq suv uchun mo\'ljallangan polipropilen quvurlar. Shisha tola bilan mustahkamlangan. Bosimga chidamliligi yuqori. Oson payvandlanadi.'
  },
  {
    id: '9',
    title: 'Akfa Romlar (Buyurtma)',
    price: 850000,
    currency: 'UZS/kv.m',
    image: '',
    sellerName: 'Akfa Diler',
    phone: '+998 90 999 00 11',
    category: 'Eshik va Romlar',
    location: 'Buxoro',
    description: 'Sizning o\'lchamlaringiz asosida Akfa plastmass va alyuminiy romlar yasab beramiz. Turli xil ranglar (Oq, Zolotoy dub, Mokko) mavjud. O\'rnatish bepul.'
  },
  {
    id: '10',
    title: 'Shlakoblok (Sementli)',
    price: 3500,
    currency: 'UZS/dona',
    image: '',
    sellerName: 'Stroy Baza',
    phone: '+998 91 123 12 12',
    category: 'G\'isht va Bloklar',
    location: 'Qashqadaryo, Qarshi',
    description: 'Devor ko\'tarish uchun mustahkam shlakobloklar. Sement va maydalangan tosh aralashmasidan tayyorlangan. O\'lchami standart 20x20x40. '
  },
  {
    id: '11',
    title: 'Tsement M-500',
    price: 55000,
    currency: 'UZS/qop',
    image: '',
    sellerName: 'Surxon Sement',
    phone: '+998 90 111 22 33',
    category: 'Qurilish qorishmalari',
    location: 'Surxondaryo, Termiz',
    description: 'Yuqori markali M-500 sementi. Mas\'uliyatli beton ishlar, ko\'priklar va ko\'p qavatli uylar poydevori uchun tavsiya etiladi. Tez qotuvchan.'
  },
  {
    id: '12',
    title: 'Gipsokarton (Knauf)',
    price: 40000,
    currency: 'UZS/dona',
    image: '',
    sellerName: 'Navoiy Qurilish',
    phone: '+998 91 222 33 44',
    category: 'Qurilish qorishmalari',
    location: 'Navoiy',
    description: 'Asl Knauf gipsokartonlari. Shift va devorlarni tekislash, bo\'lish uchun ishlatiladi. Qalinligi 9.5mm va 12.5mm variantlari bor. Namlikka chidamli (yashil) turi ham mavjud.'
  }
];

const MaterialsView: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Barchasi');
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialAd | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  
  const filteredMaterials = MOCK_MATERIALS.filter(item => {
    const matchesRegion = selectedRegion ? item.location.toLowerCase().includes(selectedRegion.toLowerCase().split(' ')[0]) : true;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'Barchasi' || item.category === activeCategory;
    return matchesRegion && matchesSearch && matchesCategory;
  });

  // 1. DETAIL VIEW: Show full product details
  if (selectedMaterial) {
    return (
      <div className="pb-24 pt-0 bg-white min-h-full">
        {/* Detail Header */}
        <div className="sticky top-0 bg-white/90 backdrop-blur-md z-10 px-4 py-3 flex items-center justify-between border-b border-slate-100">
          <button 
            onClick={() => setSelectedMaterial(null)}
            className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h2 className="font-bold text-slate-800 text-sm uppercase tracking-wide">Batafsil ma'lumot</h2>
          <button className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors">
            <Share2 size={20} />
          </button>
        </div>

        {/* Product Title Section (No Image) */}
        <div className="px-4 py-8 bg-slate-50 border-b border-slate-200">
          <div className="flex items-start gap-4 mb-4">
             <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-primary shrink-0">
               <Package size={32} />
             </div>
             <div>
                <span className="bg-slate-200 text-slate-700 text-xs px-2 py-1 rounded-md font-medium mb-2 inline-block">
                  {selectedMaterial.category}
                </span>
                <h1 className="text-2xl font-bold text-slate-900 leading-tight">
                  {selectedMaterial.title}
                </h1>
             </div>
          </div>
          
          <div className="flex items-baseline gap-1 mt-2">
            <p className="text-3xl font-extrabold text-primary">
              {selectedMaterial.price.toLocaleString()}
            </p>
            <span className="text-lg font-medium text-slate-500">{selectedMaterial.currency}</span>
          </div>
        </div>

        <div className="px-4 py-6 space-y-6">
          {/* Location Info */}
          <div className="flex items-center gap-3 text-slate-600 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <MapPin className="text-primary shrink-0" size={24} />
            <div>
              <p className="text-xs text-slate-400 font-medium">Manzil</p>
              <p className="font-medium text-slate-900">{selectedMaterial.location}</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
              <Info size={18} className="text-primary" />
              Tavsif
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base bg-slate-50 p-4 rounded-xl border border-slate-100">
              {selectedMaterial.description}
            </p>
          </div>

          <hr className="border-slate-100" />

          {/* Seller Info & Contact */}
          <div className="bg-white rounded-xl">
            <h3 className="font-bold text-slate-800 mb-4">Sotuvchi haqida</h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-primary font-bold text-xl">
                {selectedMaterial.sellerName.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-lg text-slate-900">{selectedMaterial.sellerName}</p>
                <p className="text-slate-500 text-sm">Qurilish mollari do'koni</p>
              </div>
            </div>

            <a 
              href={`tel:${selectedMaterial.phone}`}
              className="w-full bg-green-600 text-white py-4 rounded-xl flex items-center justify-center gap-3 font-bold text-lg shadow-green-200 shadow-lg hover:bg-green-700 active:scale-[0.98] transition-all"
            >
              <Phone size={24} />
              Qo'ng'iroq qilish
            </a>
            <p className="text-center text-slate-400 text-xs mt-3">
              E'lon bo'yicha qo'ng'iroq qilayotganda "RepairCalc" ilovasida ko'rdim deng.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 2. REGION SELECT VIEW
  if (!selectedRegion) {
    return (
      <div className="pb-24 pt-4 px-4 bg-slate-50 min-h-full">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Hududni tanlang</h2>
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
  }

  // 3. MATERIALS LIST VIEW
  return (
    <div className="pb-24 pt-4 px-4 bg-slate-50 min-h-full">
      {/* Header with Back Button and Search Toggle */}
      <div className="flex items-center gap-3 mb-4">
        <button 
          onClick={() => {
            setSelectedRegion(null);
            setSearchTerm('');
            setActiveCategory('Barchasi');
            setShowSearch(false);
          }}
          className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-sm shrink-0"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1 min-w-0">
          <h2 className="text-lg sm:text-xl font-bold text-slate-800 truncate">{selectedRegion}</h2>
          <p className="text-xs text-slate-500">Qurilish mollari</p>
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
              placeholder={`${selectedRegion} bo'ylab qidirish...`}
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

      {/* Category Filters */}
      <div className="mb-6 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
        <div className="flex gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Materials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredMaterials.length > 0 ? (
          filteredMaterials.map((item) => (
            <div 
              key={item.id} 
              onClick={() => setSelectedMaterial(item)}
              className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:border-primary/50 hover:shadow-md transition-all duration-300 flex flex-col animate-fade-in cursor-pointer group relative"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <ShoppingBag size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 px-2 py-1 rounded">
                  {item.category.split(' ')[0]}
                </span>
              </div>
              
              <h3 className="font-bold text-slate-800 group-hover:text-primary transition-colors line-clamp-2 mb-2 min-h-[1.5rem]">
                {item.title}
              </h3>
              
              <div className="mt-auto">
                <p className="text-lg font-extrabold text-primary mb-3">
                  {item.price.toLocaleString()} <span className="text-xs font-medium text-slate-400">{item.currency}</span>
                </p>
                
                <div className="flex items-center text-slate-500 text-xs border-t border-slate-100 pt-3">
                  <MapPin size={14} className="mr-1 shrink-0 text-slate-400" />
                  <span className="truncate">{item.location.split(',')[0]}</span>
                  <div className="ml-auto flex items-center gap-1 text-slate-400">
                     <User size={12} />
                     <span className="truncate max-w-[80px]">{item.sellerName.split(' ')[0]}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-10">
            <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <Filter className="text-slate-400" size={32} />
            </div>
            <p className="text-slate-600 font-medium">Bu hududda hozircha e'lonlar yo'q</p>
            <p className="text-slate-400 text-sm">Boshqa toifani tanlab ko'ring yoki keyinroq tekshiring</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MaterialsView;
