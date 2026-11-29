"use client";
import { usePathname } from "next/navigation";
import Header from "../header";
import Footer from "../footer";

const HIDDEN_ON = ["/documentation"];

export default function LayoutChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hide = HIDDEN_ON.includes(pathname);
  return (
    <>
      {!hide && <Header />}
      {children}
      {!hide && <Footer />}
    </>
  );
}
