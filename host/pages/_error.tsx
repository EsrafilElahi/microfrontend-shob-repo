'use client';

import { useEffect } from 'react';
import Error from 'next/error';

export default function CustomError({ statusCode }: any) {
  useEffect(() => {
    // جلوگیری از hydration errors در error page
  }, []);

  return <Error statusCode={statusCode} />;
}

CustomError.getInitialProps = ({ res, err }: any) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404;
  return { statusCode };
};