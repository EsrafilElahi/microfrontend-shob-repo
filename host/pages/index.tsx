'use client';

import React, { Suspense, lazy } from 'react';
import dynamic from 'next/dynamic';



const Button = dynamic(() => import('shared/Button'), { ssr: false })



export default function Home() {
  return (
    <div>
      <span className='text-red-400'>host app</span>

      <div>
        <Button />
      </div>
    </div>
  );
}
