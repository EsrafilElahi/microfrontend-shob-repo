// 'use client'; // این خط را به تمام کامپوننت‌های remote اضافه کنید

// import SharedPage from "shared/shared";
// const Shared = SharedPage;
// export default Shared;


'use client';

import dynamic from 'next/dynamic';

// استفاده از dynamic import با ssr: false برای جلوگیری از hydration error
const SharedPage = dynamic(
  () => import('shared/shared'),
  {
    ssr: false,
    loading: () => (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-teal-400">Loading Shared Page...</div>
      </div>
    )
  }
);

const Button = dynamic(() => import('shared/Button'), { ssr: false })

export default function Shared() {


  return (
    <>
      <span className='text-neutral-500'>inside host app</span>
      <div className='text-teal-400'>
        <SharedPage />
        <Button />
      </div>
    </>
  )
}