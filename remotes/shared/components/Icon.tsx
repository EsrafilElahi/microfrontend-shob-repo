// shared/components/Icon.jsx
import { createElement } from 'react';

// فقط آیکون‌های مورد استفاده را ایمپورت کنید
import { FaBook } from 'react-icons/fa';
import { FaSearch } from 'react-icons/fa';
import { FaShoppingCart } from 'react-icons/fa';
import { FaUser } from 'react-icons/fa';
import { FaHeart } from 'react-icons/fa';
import { FaStar } from 'react-icons/fa';
import { FaArrowRight } from 'react-icons/fa';

const iconMap: any = {
  FaBook,
  FaSearch,
  FaShoppingCart,
  FaUser,
  FaHeart,
  FaStar,
  FaArrowRight
};

const Icon = ({ name, ...props }: any) => {
  const IconComponent = iconMap[name];
  return IconComponent ? createElement(IconComponent, props) : null;
};

export default Icon;