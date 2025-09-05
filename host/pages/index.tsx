'use client';

import dynamic from 'next/dynamic';

const HomePage = dynamic(
  () => import('home/home'),
  {
    ssr: false,
    loading: () => (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-teal-400">Loading Shared Page...</div>
      </div>
    )
  }
);

export default function Home() {
  return (
    <>
      <HomePage title='کتاب‌باز' />
    </>
  );
}
