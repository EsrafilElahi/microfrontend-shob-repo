"use client"

import BookShopHome from "@/components/HomePage";
import { useRouter } from "next/router";

export default function HomePage({ title, onClick }: any) {
  const router = useRouter();

  // const handleNavigate = (path: string) => {
  //   router.push(path);
  // };

  console.log('title 2 :', title)

  return (
    <BookShopHome title={title} onClick={onClick} />
  );
}