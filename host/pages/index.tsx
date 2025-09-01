'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import ButtonShared from 'shared/ButtonShared'

const Test = dynamic(() => import('shared/Test'), { ssr: false })
const RemoteButton: any = dynamic(() => import('shared/Button'));


export default function Home() {
  return (
    <div>
      <span>host app</span>

      <div>
        <RemoteButton />
      </div>
    </div>
  );
}
