'use client';

import dynamic from 'next/dynamic';
import React, { useState } from 'react';

const Icon = dynamic(
  () => import('shared/Icon'),
  { ssr: false }
)
const Footer = dynamic(
  () => import('shared/Footer'),
  { ssr: false }
);



const BookShopHome = () => {
  const [cartItems, setCartItems] = useState(3);
  const [searchQuery, setSearchQuery] = useState('');

  // داده‌های نمونه برای کتاب‌ها
  const books = [
    {
      id: 1,
      title: "هزار خورشید تابان",
      author: "خالد حسینی",
      price: 45.00,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      category: "رمان"
    },
    {
      id: 2,
      title: "انسان خردمند",
      author: "یووال نوح هراری",
      price: 52.00,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      category: "تاریخ"
    },
    {
      id: 3,
      title: "اثر مرکب",
      author: "دارن هاردی",
      price: 38.00,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1536746803623-cef87080c7b2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      category: "توسعه فردی"
    },
    {
      id: 4,
      title: "قدرت عادت",
      author: "چارلز داهیگ",
      price: 42.00,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      category: "روانشناسی"
    },
    {
      id: 5,
      title: "بیگانه",
      author: "آلبر کامو",
      price: 36.00,
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1629992101753-56d196c8aabb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      category: "ادبیات کلاسیک"
    },
    {
      id: 6,
      title: "چشم‌هایش",
      author: "بزرگ علوی",
      price: 40.00,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      category: "ادبیات فارسی"
    }
  ];

  // دسته‌بندی‌ها
  const categories = [
    { name: "رمان", count: 124 },
    { name: "تاریخ", count: 87 },
    { name: "توسعه فردی", count: 76 },
    { name: "روانشناسی", count: 92 },
    { name: "ادبیات کلاسیک", count: 68 },
    { name: "ادبیات فارسی", count: 115 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* هدر */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* لوگو */}
            <div className="flex items-center space-x-2">
              <Icon name="FaBook" className="text-xl" />
              <span className="text-xl font-bold text-gray-800">کتاب‌باز</span>
            </div>

            {/* نوار جستجو */}
            <div className="flex-1 max-w-2xl mx-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="جستجوی کتاب، نویسنده یا دسته‌بندی..."
                  className="w-full py-2 px-4 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Icon name="FaSearch" className="absolute right-3 top-3 text-gray-400" />
              </div>
            </div>

            {/* منوی کاربر */}
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 hover:text-blue-600">
                <Icon name="FaHeart" className="text-xl" />
              </button>
              <button className="relative p-2 text-gray-600 hover:text-blue-600">
                <Icon name="FaShoppingCart" className="text-xl" />
                {cartItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItems}
                  </span>
                )}
              </button>
              <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600">
                <Icon name="FaUser" className="text-xl" />
                <span>حساب کاربری</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* بخش هیرو */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">کشف دنیای جدید با کتاب‌ها</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            بیش از ۱۰,۰۰۰ کتاب در دسته‌بندی‌های مختلف برای همه سلیقه‌ها
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition">
              مشاهده کتاب‌ها
            </button>
            <button className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-blue-600 transition">
              عضویت در کتاب‌باز
            </button>
          </div>
        </div>
      </section>

      {/* دسته‌بندی‌ها */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">دسته‌بندی‌های محبوب</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg text-center hover:shadow-md transition cursor-pointer">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="FaBook" className="text-blue-600 text-xl" />
                </div>
                <h3 className="font-medium text-gray-800">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.count} کتاب</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* کتاب‌های پرفروش */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">کتاب‌های پرفروش</h2>
            <button className="flex items-center text-blue-600 hover:text-blue-800">
              مشاهده همه
              <Icon name="FaArrowRight" className="mr-2" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {books.map(book => (
              <div key={book.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition">
                <div className="relative">
                  <img src={book.image} alt={book.title} className="w-full h-48 object-cover" />
                  <button className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md hover:text-red-500 transition">
                    <Icon name="FaHeart" className="text-xl" />
                  </button>
                </div>
                <div className="p-4">
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{book.category}</span>
                  <h3 className="font-bold text-lg mt-2 mb-1 text-gray-800">{book.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">{book.author}</p>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Icon name="FaStar" key={i} className={i < Math.floor(book.rating) ? "fill-current" : "text-gray-300"} />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500 mr-1">({book.rating})</span>
                    </div>
                    <span className="font-bold text-blue-600">{book.price.toLocaleString()} تومان</span>
                  </div>
                  <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                    افزودن به سبد خرید
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* بخش تبلیغاتی */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">عضویت در خبرنامه کتاب‌باز</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            با عضویت در خبرنامه، از جدیدترین کتاب‌ها و تخفیف‌های ویژه مطلع شوید
          </p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto sm:max-w-xl">
            <input
              type="email"
              placeholder="آدرس ایمیل شما"
              className="flex-1 py-3 px-4 rounded-lg sm:rounded-r-none text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button className="bg-purple-800 py-3 px-6 rounded-lg sm:rounded-l-none mt-2 sm:mt-0 hover:bg-purple-900 transition">
              عضویت
            </button>
          </div>
        </div>
      </section>

      {/* فوتر */}
      <Footer />

    </div>
  );
};

export default BookShopHome;