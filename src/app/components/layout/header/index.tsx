"use client";
// import { useEffect, useState, useRef } from "react";
// import Image from "next/image";
// import MenuList from "./MenuList";
// import Link from "next/link";
// import ThemeToggler from "./ThemeToggle";
// import { usePathname } from "next/navigation";
// import { signOut, useSession } from "next-auth/react";
// import { Icon } from "@iconify/react/dist/iconify.js";
// import Logo from "../logo";

// const Header = () => {
//   const { data: session } = useSession();
//   const [user, setUser] = useState<{ user: any } | null>(null);
//   const [menuData, setMenuData] = useState<any>(null);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [isClosing, setIsClosing] = useState(false); // Track closing animation
//   const [sticky, setSticky] = useState(false);
//   const pathname = usePathname();
//   const menuRef = useRef<HTMLDivElement>(null);

//   const handleScroll = () => {
//     setSticky(window.scrollY >= 80);
//   };

//   useEffect(() => {
//     window.addEventListener("scroll", handleScroll);
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, [pathname]);

//   const handleSignOut = () => {
//     localStorage.removeItem("user");
//     signOut();
//     setUser(null);
//   };

//   // Close menu with animation when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
//         setIsClosing(true); // Start closing animation
//         setTimeout(() => {
//           setMenuOpen(false); // Hide menu after animation
//           setIsClosing(false);
//         }, 300); // Adjust timing to match animation duration
//       }
//     };

//     const fetchData = async () => {
//       try {
//         const res = await fetch("/api/layout-data");
//         if (!res.ok) throw new Error("Failed to fetch");
//         const data = await res.json();
//         setMenuData(data?.MenuData);
//       } catch (error) {
//         console.error("Error fetching services:", error);
//       }
//     };
//     fetchData();

//     if (menuOpen) {
//       document.addEventListener("mousedown", handleClickOutside);
//     }

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [menuOpen]);

//   return (
//     <header
//       className={`fixed top-0 z-50 w-full border-t-4 border-primary transition-all duration-500 ease-in-out before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-0 before:bg-primary before:transition-all before:duration-500 before:ease-in-out ${
//         sticky ? "before:h-full" : "before:h-0"
//       }`}
//     >
//       <div className='container'>
//         <nav
//           className={`relative flex item-center justify-between ${
//             sticky ? "py-5" : "py-7"
//           }`}
//         >
//           <div className='flex items-center'>
//             <Logo sticky={sticky} />
//           </div>
//           <div className='flex items-center gap-7'>
//             <div className='flex item-center gap-3'>
//               <ThemeToggler />
//               {user?.user || session?.user ? (
//                 <div className='relative group flex items-center justify-center'>
//                   <Image
//                     src='/images/avatar/avatar_1.jpg'
//                     alt='Image'
//                     width={35}
//                     height={35}
//                     quality={100}
//                     className='rounded-full cursor-pointer '
//                   />
//                   <p className='absolute w-fit text-sm font-medium text-center z-10 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-opacity duration-200 bg-gray text-white py-1 px-2 min-w-28 rounded-full shadow-2xl top-full left-1/2 transform -translate-x-1/2 mt-3'>
//                     {user?.user || session?.user?.name}
//                   </p>
//                 </div>
//               ) : (
//                 ""
//               )}
//             </div>

//             <div className='relative flex align-middle'>
//               {menuOpen === false ? (
//                 <div className='flex align-middle'>
//                   <button onClick={() => setMenuOpen(true)}>
//                     <Image
//                       src={
//                         sticky
//                           ? "/images/Icon/menu-button-sticky.svg"
//                           : "/images/Icon/menu-button.svg"
//                       }
//                       alt='icon'
//                       width={45}
//                       height={45}
//                       className='cursor-pointer'
//                     />
//                   </button>
//                 </div>
//               ) : (
//                 <div
//                   ref={menuRef}
//                   className={`absolute -top-5 right-0 flex flex-col gap-5 min-w-80 sm:min-w-96 bg-white p-6 rounded-3xl shadow-lg transition-all duration-300 ease-in-out z-10
//                                     ${
//                                       isClosing
//                                         ? "opacity-0 scale-95"
//                                         : "opacity-100 scale-100"
//                                     }`}
//                 >
//                   <div className='flex items-center justify-between pb-5 border-b border-secondary/15'>
//                     <p className='text-secondary'>Menu</p>
//                     <div
//                       onClick={() => setMenuOpen(false)}
//                       className='p-2 cursor-pointer'
//                     >
//                       <Image
//                         src='/images/Icon/close-icon.svg'
//                         alt='icon'
//                         width={16}
//                         height={16}
//                         className=''
//                       />
//                       <Image
//                         src='/images/Icon/close-icon-dark.svg'
//                         alt='icon'
//                         width={16}
//                         height={16}
//                         className='hidden'
//                       />
//                     </div>
//                   </div>
//                   <div>
//                     <ul className='flex flex-col gap-2 pb-4'>
//                       {menuData?.map((menuItem: any, index: any) => (
//                         <MenuList
//                           key={index}
//                           item={menuItem}
//                           closeMenu={() => setMenuOpen(false)}
//                         />
//                       ))}
//                     </ul>

//                     {user?.user || session?.user ? (
//                       <div className='flex flex-col gap-2'>
//                         <button
//                           onClick={() => handleSignOut()}
//                           className='flex justify-center items-center cursor-pointer gap-2 text-secondary hover:text-white bg-primary hover:bg-secondary text-xl font-bold rounded-full py-2.5 px-4.5 transition-all duration-300 ease-in-out'
//                         >
//                           Sign Out
//                           <Icon
//                             icon='solar:logout-outline'
//                             width='25'
//                             height='25'
//                           />
//                         </button>
//                       </div>
//                     ) : (
//                       <div className='flex gap-3'>
//                         <Link
//                           href={"/signin"}
//                           className='flex justify-center items-center gap-2 w-full text-secondary text-xl font-bold rounded-full border border-secondary/20 py-1.5 px-4.5 hover:bg-secondary/15'
//                         >
//                           Sign In
//                         </Link>
//                         <Link
//                           href={"/signup"}
//                           className='flex justify-center items-center gap-2 w-full text-white text-xl font-bold rounded-full bg-secondary py-2 px-4.5 hover:bg-secondary/90'
//                         >
//                           Sign Up
//                         </Link>
//                       </div>
//                     )}
//                   </div>
//                   <div>
//                     <Link
//                       href='tel:+1-212-456-7890'
//                       className='text-secondary/60 hover:text-secondary'
//                     >
//                       +1-212-456-7890
//                     </Link>
//                     <Link href='mailto:hola@creativehola.com'>
//                       <h4>hola@creativehola.com</h4>
//                     </Link>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </nav>
//       </div>
//     </header>
//   );
// };

// export default Header;

/********************* */

// import { useEffect, useState, useRef } from "react";
// import Image from "next/image";
// import MenuList from "./MenuList";
// import Link from "next/link";
// import ThemeToggler from "./ThemeToggle";
// import { usePathname } from "next/navigation";
// import { signOut, useSession } from "next-auth/react";
// import Logo from "../logo";

// // Types
// interface MenuItem {
//   id: string;
//   title: string;
//   url: string;
// }

// interface User {
//   user: {
//     name?: string;
//     email?: string;
//   };
// }

// const Header = () => {
//   const { data: session } = useSession();
//   const [user, setUser] = useState<User | null>(null);
//   const [menuData, setMenuData] = useState<MenuItem[]>([]);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [sticky, setSticky] = useState(false);
//   const pathname = usePathname();
//   const menuRef = useRef<HTMLDivElement>(null);

//   // Handle scroll for sticky header
//   const handleScroll = () => {
//     setSticky(window.scrollY >= 80);
//   };

//   // Initialize scroll listener and load user
//   useEffect(() => {
//     window.addEventListener("scroll", handleScroll);

//     if (typeof window !== "undefined") {
//       const storedUser = localStorage.getItem("user");
//       if (storedUser) {
//         try {
//           setUser(JSON.parse(storedUser));
//         } catch (error) {
//           console.error("Error parsing stored user:", error);
//           localStorage.removeItem("user");
//         }
//       }
//     }

//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [pathname]);

//   // Fetch menu data once
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await fetch("/api/layout-data");
//         if (!res.ok) throw new Error("Failed to fetch menu data");
//         const data = await res.json();
//         setMenuData(data?.MenuData || []);
//       } catch (error) {
//         console.error("Error fetching menu data:", error);
//       }
//     };
//     fetchData();
//   }, []);

//   // Handle click outside to close menu
//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
//         setMenuOpen(false);
//       }
//     };

//     if (menuOpen) {
//       document.addEventListener("mousedown", handleClickOutside);
//     }

//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, [menuOpen]);

//   const handleSignOut = () => {
//     if (typeof window !== "undefined") {
//       localStorage.removeItem("user");
//     }
//     signOut();
//     setUser(null);
//   };

//   const getUserName = () => user?.user?.name || session?.user?.name || "User";
//   const isUserLoggedIn = Boolean(user?.user || session?.user);

//   return (
//     <>
//       {/* Brutalist Header - Ultra Performance */}
//       <header
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
//           sticky
//             ? "bg-black shadow-[0_4px_0_0_#000]"
//             : "bg-transparent"
//         }`}
//       >
//         <div className='border-b-4 border-black'>
//           <div className='container mx-auto px-4'>
//             <nav
//               className={`flex items-center justify-between transition-all duration-200 ${
//                 sticky ? "py-3" : "py-5"
//               }`}
//             >
//               {/* Logo */}
//               <div className='flex items-center'>
//                 <Logo sticky={sticky} />
//               </div>

//               {/* Right Side Actions */}
//               <div className='flex items-center gap-4'>
//                 {/* Theme Toggle */}
//                 <ThemeToggler />

//                 {/* User Avatar */}
//                 {isUserLoggedIn && (
//                   <div className='relative group'>
//                     <div className='w-10 h-10 border-2 border-black bg-white flex items-center justify-center font-bold text-black cursor-pointer transition-transform hover:scale-110'>
//                       {getUserName().charAt(0).toUpperCase()}
//                     </div>
//                     <div className='absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1 bg-black text-white text-sm font-bold whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none'>
//                       {getUserName()}
//                     </div>
//                   </div>
//                 )}

//                 {/* Menu Button - Brutalist Style */}
//                 <button
//                   onClick={() => setMenuOpen(!menuOpen)}
//                   aria-label={menuOpen ? "Close menu" : "Open menu"}
//                   className='relative w-10 h-10 border-2 border-black bg-white flex flex-col items-center justify-center gap-1 transition-transform hover:scale-110 active:scale-95'
//                 >
//                   <span
//                     className={`w-5 h-0.5 bg-black transition-all duration-200 ${
//                       menuOpen ? "rotate-45 translate-y-1.5" : ""
//                     }`}
//                   />
//                   <span
//                     className={`w-5 h-0.5 bg-black transition-all duration-200 ${
//                       menuOpen ? "opacity-0" : ""
//                     }`}
//                   />
//                   <span
//                     className={`w-5 h-0.5 bg-black transition-all duration-200 ${
//                       menuOpen ? "-rotate-45 -translate-y-1.5" : ""
//                     }`}
//                   />
//                 </button>
//               </div>
//             </nav>
//           </div>
//         </div>
//       </header>

//       {/* Brutalist Menu Overlay */}
//       {menuOpen && (
//         <div
//           className='fixed inset-0 z-40 bg-black/50 backdrop-blur-sm'
//           onClick={() => setMenuOpen(false)}
//         />
//       )}

//       {/* Brutalist Menu Panel */}
//       <div
//         ref={menuRef}
//         className={`fixed top-0 right-0 h-screen w-full max-w-md bg-white border-l-4 border-black z-50 transition-transform duration-300 ease-out ${
//           menuOpen ? "translate-x-0" : "translate-x-full"
//         }`}
//       >
//         <div className='flex flex-col h-full'>
//           {/* Menu Header */}
//           <div className='border-b-4 border-black p-6'>
//             <div className='flex items-center justify-between'>
//               <h2 className='text-3xl font-bold text-black uppercase tracking-tight'>
//                 Menu
//               </h2>
//               <button
//                 onClick={() => setMenuOpen(false)}
//                 aria-label='Close menu'
//                 className='w-10 h-10 border-2 border-black flex items-center justify-center text-black text-2xl font-bold transition-transform hover:scale-110 active:scale-95'
//               >
//                 ×
//               </button>
//             </div>
//           </div>

//           {/* Menu Content - Scrollable */}
//           <div className='flex-1 overflow-y-auto'>
//             {/* Navigation Links */}
//             <nav className='p-6'>
//               <ul className='space-y-1'>
//                 {menuData.map((menuItem, index) => (
//                   <li key={menuItem.id || index}>
//                     <MenuList
//                       item={menuItem}
//                       closeMenu={() => setMenuOpen(false)}
//                     />
//                   </li>
//                 ))}
//               </ul>
//             </nav>

//             {/* Auth Section */}
//              <div className='px-6 pb-6'>
//               {isUserLoggedIn ? (
//                 <button
//                   onClick={handleSignOut}
//                   className='w-full bg-black text-white border-2 border-black py-3 px-6 font-bold text-lg uppercase tracking-tight transition-all hover:bg-white hover:text-black active:translate-y-1'
//                 >
//                   Sign Out →
//                 </button>
//               ) : (
//                 <div className='space-y-3'>
//                   <Link
//                     href='/signin'
//                     onClick={() => setMenuOpen(false)}
//                     className='block w-full bg-white text-black border-2 border-black py-3 px-6 font-bold text-lg uppercase tracking-tight text-center transition-all hover:bg-black hover:text-white active:translate-y-1'
//                   >
//                     Sign In
//                   </Link>
//                   <Link
//                     href='/signup'
//                     onClick={() => setMenuOpen(false)}
//                     className='block w-full bg-black text-white border-2 border-black py-3 px-6 font-bold text-lg uppercase tracking-tight text-center transition-all hover:bg-white hover:text-black active:translate-y-1'
//                   >
//                     Sign Up
//                   </Link>
//                 </div>
//               )}
//             </div>

//             {/* Contact Info */}
//             <div className='border-t-4 border-black p-6 space-y-2'>
//               <Link
//                 href='tel:+1-212-456-7890'
//                 className='block text-black font-bold hover:underline'
//               >
//                 +1-212-456-7890
//               </Link>
//               <Link
//                 href='mailto:hola@creativehola.com'
//                 className='block text-black font-bold hover:underline'
//               >
//                 hola@creativehola.com
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         /* Prevent body scroll when menu is open */
//         ${menuOpen ? "body { overflow: hidden; }" : ""}
//       `}</style>
//     </>
//   );
// };

// export default Header;

/******** Fast ********/
import { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../logo";
import NavigationLink from "../../shared/navigation-link";

interface MenuItem {
  id: string;
  title: string;
  url: string;
  submenu?: SubMenuItem[];
}

interface SubMenuItem {
  id: string;
  title: string;
  url: string;
  description: string;
}

const SUB_SERVICES: SubMenuItem[] = [
  {
    id: "s1",
    title: "SEO Local",
    url: "/#services",
    description: "Domina búsquedas locales en Palma de Mallorca",
  },
  {
    id: "s2",
    title: "SEO Técnico",
    url: "/#services",
    description: "Optimiza la base técnica de tu sitio web",
  },
  {
    id: "s3",
    title: "Marketing de Contenidos",
    url: "/#services",
    description: "Contenido atractivo que posiciona y convierte",
  },
  {
    id: "s4",
    title: "Link Building",
    url: "/#services",
    description: "Construye autoridad con enlaces de calidad",
  },
  {
    id: "s5",
    title: "Auditorías SEO",
    url: "/#services",
    description: "Análisis completo y recomendaciones",
  },
];

const MENU_ITEMS: MenuItem[] = [
  { id: "2", title: "Nosotros", url: "/about" },
  { id: "3", title: "Proyectos", url: "/projects" },
  { id: "4", title: "Blog", url: "/blog" },
  { id: "5", title: "Servicios", url: "/#services", submenu: SUB_SERVICES },
  { id: "6", title: "Contacto", url: "/contact" },
];

const Header = () => {
  const [sticky, setSticky] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  // Simple scroll handler - RAF is overkill for this use case
  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Consolidated close function
  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    document.body.style.overflow = "unset";
  }, []);

  // Keyboard and click handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mobileOpen) closeMobile();
        if (servicesOpen) setServicesOpen(false);
      }
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (menuRef.current && !menuRef.current.contains(target) && mobileOpen) {
        closeMobile();
      }
      if (
        servicesRef.current &&
        !servicesRef.current.contains(target) &&
        servicesOpen
      ) {
        setServicesOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    if (mobileOpen || servicesOpen) {
      document.addEventListener("mousedown", handleClick);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [mobileOpen, servicesOpen, closeMobile]);

  const stickyStyles = sticky
    ? "bg-white/95 backdrop-blur-md shadow-lg py-4"
    : "bg-transparent py-7";

  const linkColor = (active: boolean) =>
    active
      ? "text-primary"
      : sticky
      ? "text-gray-800 hover:text-primary"
      : "text-white hover:text-gray-200";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full border-t-4 border-primary transition-all duration-300 ${stickyStyles}`}
      >
        <div className='container mx-auto px-4'>
          <nav className='flex items-center justify-between'>
            <Logo sticky={sticky} />

            {/* Desktop Navigation */}
            <div className='hidden lg:flex uppercase items-center space-x-8'>
              {MENU_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className='relative'
                  ref={item.submenu ? servicesRef : null}
                >
                  {item.submenu ? (
                    <>
                      <button
                        onClick={() => setServicesOpen(!servicesOpen)}
                        onMouseEnter={() => setServicesOpen(true)}
                        className={`font-light uppercase transition-colors duration-200 flex items-center gap-1 ${linkColor(
                          pathname.startsWith(item.url)
                        )}`}
                        aria-expanded={servicesOpen}
                        aria-haspopup='true'
                        aria-label={`${item.title} menu`}
                      >
                        {item.title}
                        <svg
                          className={`w-4 h-4 transition-transform duration-200 ${
                            servicesOpen ? "rotate-180" : ""
                          }`}
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                          aria-hidden='true'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M19 9l-7 7-7-7'
                          />
                        </svg>
                      </button>

                      {servicesOpen && (
                        <div
                          className='absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 py-2 animate-in fade-in slide-in-from-top-2 duration-200'
                          onMouseEnter={() => setServicesOpen(true)}
                          onMouseLeave={() => setServicesOpen(false)}
                          role='menu'
                        >
                          {item.submenu.map((sub) => (
                            <Link
                              key={sub.id}
                              href={sub.url}
                              onClick={() => setServicesOpen(false)}
                              className={`block px-4 py-3 hover:bg-gray-50 transition-colors duration-200 ${
                                pathname === sub.url ? "bg-primary/5" : ""
                              }`}
                              role='menuitem'
                            >
                              <div
                                className={`font-semibold mb-1 ${
                                  pathname === sub.url
                                    ? "text-primary"
                                    : "text-gray-800"
                                }`}
                              >
                                {sub.title}
                              </div>
                              <div className='text-sm text-gray-600'>
                                {sub.description}
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.url}
                      className={`font-light tracking-wider text-sm transition-colors duration-200 ${linkColor(
                        pathname === item.url
                      )}`}
                    >
                      {item.title}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Right Actions */}
            <div className='flex items-center gap-4'>
              <NavigationLink
                navigationTitle='Llamanos'
                navigationLink='/'
                transform={true}
                aria-label='Solicitar auditoría SEO gratuita'
              />

              <button
                onClick={() => {
                  if (mobileOpen) {
                    closeMobile();
                  } else {
                    setMobileOpen(true);
                    document.body.style.overflow = "hidden";
                  }
                }}
                className='lg:hidden p-2 transition-all duration-200'
                aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={mobileOpen}
              >
                <Image
                  src={
                    sticky || mobileOpen
                      ? "/images/Icon/menu-button-sticky.svg"
                      : "/images/Icon/menu-button.svg"
                  }
                  alt=''
                  width={45}
                  height={45}
                  priority
                />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className='absolute inset-0 bg-black/30'
          onClick={closeMobile}
          aria-hidden='true'
        />

        <div
          ref={menuRef}
          className={`absolute top-0 right-0 h-full w-full max-w-[85vw] bg-white shadow-2xl transform transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
          role='dialog'
          aria-modal='true'
          aria-label='Menú de navegación'
        >
          <div className='flex flex-col h-full'>
            <div className='flex items-center justify-between p-6 border-b border-gray-200'>
              <span className='text-secondary font-medium'>
                Menú
              </span>
              <button
                onClick={closeMobile}
                className='p-2 hover:bg-gray-100 rounded-lg transition-colors'
                aria-label='Cerrar menú'
              >
                <Image
                  src='/images/Icon/close-icon.svg'
                  alt=''
                  width={16}
                  height={16}
                  className=''
                  priority
                />
                <Image
                  src='/images/Icon/close-icon-dark.svg'
                  alt=''
                  width={16}
                  height={16}
                  className='hidden'
                  priority
                />
              </button>
            </div>

            <nav className='flex-1 uppercase overflow-y-auto py-4'>
              <ul className='flex flex-col gap-1 px-4'>
                {MENU_ITEMS.map((item) => (
                  <li key={item.id}>
                    {item.submenu ? (
                      <div>
                        <button
                          onClick={() =>
                            setMobileServicesOpen(!mobileServicesOpen)
                          }
                          className={`flex items-center justify-between w-full text-lg font-normal py-3 px-4 rounded-lg transition-all duration-200 ${
                            pathname.startsWith(item.url)
                              ? "text-primary bg-primary/5"
                              : "text-secondary hover:bg-gray-100"
                          }`}
                          aria-expanded={mobileServicesOpen}
                        >
                          {item.title}
                          <svg
                            className={`w-4 h-4 transition-transform duration-200 ${
                              mobileServicesOpen ? "rotate-180" : ""
                            }`}
                            fill='none'
                            stroke='currentColor'
                            viewBox='0 0 24 24'
                            aria-hidden='true'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth={2}
                              d='M19 9l-7 7-7-7'
                            />
                          </svg>
                        </button>

                        <div
                          className={`overflow-hidden transition-all duration-300 ${
                            mobileServicesOpen
                              ? "max-h-96 opacity-100"
                              : "max-h-0 opacity-0"
                          }`}
                        >
                          <ul className='mt-1 ml-4 space-y-1'>
                            {item.submenu.map((sub) => (
                              <li key={sub.id}>
                                <Link
                                  href={sub.url}
                                  onClick={closeMobile}
                                  className={`block text-sm font-normal py-2 px-4 rounded-lg transition-all duration-200 ${
                                    pathname === sub.url
                                      ? "text-primary bg-primary/5"
                                      : "text-secondary/80 hover:bg-gray-100"
                                  }`}
                                >
                                  {sub.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : (
                      <Link
                        href={item.url}
                        onClick={closeMobile}
                        className={`block text-lg font-normal py-3 px-4 rounded-lg transition-all duration-200 ${
                          pathname === item.url
                            ? "text-primary bg-primary/5"
                            : "text-secondary hover:bg-gray-100"
                        }`}
                      >
                        {item.title}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className='p-6 border-t border-gray-200'>
              <div className='space-y-2'>
                <Link
                  href='tel:+34971123456'
                  onClick={closeMobile}
                  className='block text-secondary/60 hover:text-secondary transition-colors duration-200 text-sm'
                >
                  +34 971 123 456
                </Link>
                <Link
                  href='mailto:hola@creativehola.com'
                  onClick={closeMobile}
                  className='block text-secondary/60 hover:text-secondary transition-colors duration-200 text-sm'
                >
                  hola@creativehola.com
                </Link>
              </div>

              <div className='mt-4 pt-4 border-t border-gray-200'>
                <p className='text-xs text-secondary/60 leading-relaxed'>
                  Creamos estrategias SEO que posicionan tu marca en los
                  primeros resultados de Google.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
