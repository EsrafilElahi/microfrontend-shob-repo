import React from 'react'
import Icon from './Icon'

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Icon name="FaBook" className="text-blue-400 text-2xl" />
              <span className="text-xl font-bold">کتاب‌باز</span>
            </div>
            <p className="text-gray-400">
              بزرگترین کتابفروشی آنلاین ایران با بیش از ۱۰,۰۰۰ کتاب در دسته‌بندی‌های مختلف
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">دسته‌بندی‌ها</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-white cursor-pointer">رمان</li>
              <li className="hover:text-white cursor-pointer">تاریخ</li>
              <li className="hover:text-white cursor-pointer">توسعه فردی</li>
              <li className="hover:text-white cursor-pointer">روانشناسی</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">خدمات مشتریان</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-white cursor-pointer">پیگیری سفارش</li>
              <li className="hover:text-white cursor-pointer">پرسش‌های متداول</li>
              <li className="hover:text-white cursor-pointer">قوانین و مقررات</li>
              <li className="hover:text-white cursor-pointer">تماس با ما</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">اطلاعات تماس</h3>
            <address className="not-italic text-gray-400">
              <p>تهران، خیابان انقلاب، جنب دانشگاه تهران</p>
              <p className="my-2">تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</p>
              <p>ایمیل: info@ketabbaz.ir</p>
            </address>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>© {new Date().getFullYear()} کتاب‌باز. تمام حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer