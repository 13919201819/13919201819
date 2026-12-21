// // "use client";

// // import { useState } from "react";
// // import Image from "next/image";
// // import Header from "@/components/layout/Header";
// // import Footer from "@/components/layout/Footer";

// // // Product data structure
// // interface Product {
// //   id: string;
// //   title: string;
// //   description: string;
// //   category: "AI Agents" | "AI SaaS Products" | "Workflow Automations" | "Platforms";
// //   logo: string;
// //   screenshot: string;
// //   demoUrl: string;
// //   purchaseUrl: string;
// // }

// // // Sample products data
// // const products: Product[] = [
// //   {
// //     id: "1",
// //     title: "Enterprise AI Assistant",
// //     description: "Intelligent AI agent that automates customer support, handles inquiries 24/7, and integrates seamlessly with your existing CRM systems.",
// //     category: "AI Agents",
// //     logo: "/logos/ai-assistant.svg",
// //     screenshot: "/screenshots/ai-assistant.jpg",
// //     demoUrl: "https://demo.ai-assistant.com",
// //     purchaseUrl: "/contact-sales"
// //   },
// //   {
// //     id: "2",
// //     title: "Workflow Optimizer Pro",
// //     description: "Streamline complex business processes with AI-powered automation that reduces operational costs by up to 60%.",
// //     category: "Workflow Automations",
// //     logo: "/logos/workflow-optimizer.svg",
// //     screenshot: "/screenshots/workflow-optimizer.jpg",
// //     demoUrl: "https://demo.workflow-optimizer.com",
// //     purchaseUrl: "/contact-sales"
// //   },
// //   {
// //     id: "3",
// //     title: "Predictive Analytics Suite",
// //     description: "Enterprise-grade analytics platform powered by machine learning for data-driven decision making at scale.",
// //     category: "AI SaaS Products",
// //     logo: "/logos/analytics-suite.svg",
// //     screenshot: "/screenshots/analytics-suite.jpg",
// //     demoUrl: "https://demo.analytics-suite.com",
// //     purchaseUrl: "/contact-sales"
// //   },
// //   {
// //     id: "4",
// //     title: "Enterprise AI Platform",
// //     description: "Complete AI infrastructure for Fortune 100 companies, enabling custom model deployment, governance, and compliance.",
// //     category: "Platforms",
// //     logo: "/logos/ai-platform.svg",
// //     screenshot: "/screenshots/ai-platform.jpg",
// //     demoUrl: "https://demo.ai-platform.com",
// //     purchaseUrl: "/contact-sales"
// //   },
// // ];

// // export default function ProductsPage() {
// //   const [activeCategory, setActiveCategory] = useState<Product["category"]>("AI Agents");

// //   const categories: Product["category"][] = [
// //     "AI Agents",
// //     "AI SaaS Products",
// //     "Workflow Automations",
// //     "Platforms"
// //   ];

// //   const filteredProducts = products.filter(
// //     (product) => product.category === activeCategory
// //   );

// //   return (
// //     <>
// //       <Header />
      
// //       <main className="relative w-full min-h-screen overflow-hidden bg-gradient-to-b from-black via-purple-950/10 to-black pt-42 pb-24">
// //       {/* Animated Background Elements */}
// //       <div className="absolute inset-0 overflow-hidden">
// //         <div
// //           className="absolute inset-0 z-0"
// //           style={{
// //             background: "radial-gradient(ellipse 100% 70% at 50% -20%, rgba(139, 92, 246, 0.25), transparent 60%)",
// //           }}
// //         />
// //         <div className="absolute top-32 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
// //         <div className="absolute bottom-32 left-20 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
// //       </div>

// //       {/* Content */}
// //       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         {/* Header Section */}
// //         <div className="text-center space-y-6 mb-16">
// //           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm">
// //             <span className="relative flex h-2 w-2">
// //               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
// //               <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
// //             </span>
// //             <span className="text-purple-300 text-sm font-medium">Customized Products</span>
// //           </div>
          
// //           <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
// //             <span className="text-white">AI-Powered Products Built for</span>
// //             <br />
// //             <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
// //               Fortune 100 Enterprises
// //             </span>
// //           </h1>
          
// //           <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
// //             Deploy enterprise-grade AI solutions that deliver measurable ROI, ensure compliance, 
// //             and scale seamlessly across your global operations.
// //           </p>
// //         </div>

// //         {/* Category Toggle Bar */}
// //         <div className="flex flex-wrap justify-center gap-3 mb-12">
// //           {categories.map((category) => (
// //             <button
// //               key={category}
// //               onClick={() => setActiveCategory(category)}
// //               className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
// //                 activeCategory === category
// //                   ? "bg-gradient-to-r from-purple-600 via-violet-600 to-purple-600 text-white shadow-lg shadow-purple-500/30"
// //                   : "bg-purple-500/5 border border-purple-500/20 text-gray-300 hover:bg-purple-500/10 hover:border-purple-500/30"
// //               }`}
// //             >
// //               {category}
// //             </button>
// //           ))}
// //         </div>

// //         {/* Products Grid */}
// //         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
// //           {filteredProducts.map((product) => (
// //             <div
// //               key={product.id}
// //               className="group relative rounded-2xl bg-gradient-to-br from-purple-500/5 to-transparent border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300 overflow-hidden backdrop-blur-sm"
// //             >
// //               {/* Product Screenshot */}
// //               <div className="relative w-full h-48 bg-purple-950/20 overflow-hidden">
// //                 <div className="absolute inset-0 flex items-center justify-center text-gray-500">
// //                   {/* Placeholder for screenshot */}
// //                   <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
// //                   </svg>
// //                 </div>
// //               </div>

// //               {/* Product Info */}
// //               <div className="p-6 space-y-4">
// //                 {/* Logo & Title */}
// //                 <div className="flex items-start gap-3">
// //                   <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0">
// //                     <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
// //                     </svg>
// //                   </div>
// //                   <div>
// //                     <h3 className="text-white font-semibold text-lg">{product.title}</h3>
// //                   </div>
// //                 </div>

// //                 {/* Description */}
// //                 <p className="text-gray-400 text-sm leading-relaxed">
// //                   {product.description}
// //                 </p>

// //                 {/* Action Buttons */}
// //                 <div className="flex items-center gap-3 pt-2">
// //                   <button
// //                     onClick={() => window.open(product.demoUrl, '_blank')}
// //                     className="flex-1 px-4 py-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 font-medium text-sm hover:bg-purple-500/20 hover:border-purple-500/40 transition-all flex items-center justify-center gap-2 group/btn"
// //                   >
// //                     <span>Explore</span>
// //                     <svg className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
// //                     </svg>
// //                   </button>

// //                   <a
// //                     href={product.purchaseUrl}
// //                     className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 via-violet-600 to-purple-600 text-white font-medium text-sm hover:shadow-lg hover:shadow-purple-500/30 transition-all text-center"
// //                   >
// //                     Buy Now
// //                   </a>
// //                 </div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {/* Empty State */}
// //         {filteredProducts.length === 0 && (
// //           <div className="text-center py-16">
// //             <p className="text-gray-400 text-lg">No products available in this category yet.</p>
// //           </div>
// //         )}
// //       </div>

// //       {/* Bottom divider */}
// //       <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
// //     </main>
    
// //     <Footer />
// //     </>
// //   );
// // }






// "use client";

// import { useState } from "react";
// import Header from "@/components/layout/Header";
// import Footer from "@/components/layout/Footer";

// // Product data structure
// interface Product {
//   id: string;
//   title: string;
//   description: string;
//   category: "AI Agents" | "AI SaaS Products" | "Workflow Automations" | "Platforms";
//   logo: string;
//   screenshot: string;
//   demoUrl: string;
//   purchaseUrl: string;
// }

// // Products data
// const products: Product[] = [
//   {
//     id: "1",
//     title: "PropOS",
//     description: "The operating system for real estate teams. Manage listings, leads, tenants, and transactions in one place, with AI that keeps every deal moving.",
//     category: "AI SaaS Products",
//     logo: "/logos/propos.svg",
//     screenshot: "/propOS_banner.svg",
//     demoUrl: "https://demo.propos.com",
//     purchaseUrl: "/contact-sales"
//   },
//   {
//     id: "2",
//     title: "GrowthOS",
//     description: "An AI-driven growth engine that unifies marketing, sales, and revenue data to find your best opportunities and act on them automatically.",
//     category: "AI SaaS Products",
//     logo: "/logos/growthos.svg",
//     screenshot: "/screenshots/growthos.jpg",
//     demoUrl: "https://demo.growthos.com",
//     purchaseUrl: "/contact-sales"
//   },
//   {
//     id: "3",
//     title: "LegalOS",
//     description: "AI-powered legal operations for contract review, compliance tracking, and matter management, built for in-house legal teams.",
//     category: "AI SaaS Products",
//     logo: "/logos/legalos.svg",
//     screenshot: "/screenshots/legalos.jpg",
//     demoUrl: "https://demo.legalos.com",
//     purchaseUrl: "/contact-sales"
//   },
//   {
//     id: "4",
//     title: "AI Executive Assistant",
//     description: "An AI agent that manages your inbox, calendar, meeting prep, and follow-ups so executives can focus on decisions instead of logistics.",
//     category: "AI Agents",
//     logo: "/logos/ai-executive-assistant.svg",
//     screenshot: "/screenshots/ai-executive-assistant.jpg",
//     demoUrl: "https://demo.ai-executive-assistant.com",
//     purchaseUrl: "/contact-sales"
//   },
//   {
//     id: "5",
//     title: "Enterprise Product Catalogue (EPC)",
//     description: "A central, searchable catalogue of your products and services with versioning, pricing, and governance across every region and team.",
//     category: "Platforms",
//     logo: "/logos/epc.svg",
//     screenshot: "/screenshots/epc.jpg",
//     demoUrl: "https://demo.epc.com",
//     purchaseUrl: "/contact-sales"
//   },
//   {
//     id: "6",
//     title: "Client Portal",
//     description: "A secure, branded portal where clients track projects, share documents, approve work, and communicate, with workflows that run automatically.",
//     category: "Workflow Automations",
//     logo: "/logos/client-portal.svg",
//     screenshot: "/screenshots/client-portal.jpg",
//     demoUrl: "https://demo.client-portal.com",
//     purchaseUrl: "/contact-sales"
//   },
// ];

// export default function ProductsPage() {
//   const [activeCategory, setActiveCategory] = useState<Product["category"]>("AI Agents");

//   const categories: Product["category"][] = [
//     "AI Agents",
//     "AI SaaS Products",
//     "Workflow Automations",
//     "Platforms"
//   ];

//   const filteredProducts = products.filter(
//     (product) => product.category === activeCategory
//   );

//   return (
//     <>
//       <Header />

//       <main className="relative w-full min-h-screen overflow-hidden bg-gradient-to-b from-black via-purple-950/10 to-black pt-42 pb-24">
//         {/* Animated Background Elements */}
//         <div className="absolute inset-0 overflow-hidden">
//           <div
//             className="absolute inset-0 z-0"
//             style={{
//               background: "radial-gradient(ellipse 100% 70% at 50% -20%, rgba(139, 92, 246, 0.25), transparent 60%)",
//             }}
//           />
//           <div className="absolute top-32 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
//           <div className="absolute bottom-32 left-20 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }} />
//         </div>

//         {/* Content */}
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           {/* Header Section */}
//           <div className="text-center space-y-6 mb-16">
//             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm">
//               <span className="relative flex h-2 w-2">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
//               </span>
//               <span className="text-purple-300 text-sm font-medium">Customized Products</span>
//             </div>

//             <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
//               <span className="text-white">AI-Powered Products Built for</span>
//               <br />
//               <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
//                 Fortune 100 Enterprises
//               </span>
//             </h1>

//             <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
//               Deploy enterprise-grade AI solutions that deliver measurable ROI, ensure compliance,
//               and scale seamlessly across your global operations.
//             </p>
//           </div>

//           {/* Category Toggle Bar */}
//           <div className="flex flex-wrap justify-center gap-3 mb-12">
//             {categories.map((category) => (
//               <button
//                 key={category}
//                 onClick={() => setActiveCategory(category)}
//                 className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
//                   activeCategory === category
//                     ? "bg-gradient-to-r from-purple-600 via-violet-600 to-purple-600 text-white shadow-lg shadow-purple-500/30"
//                     : "bg-purple-500/5 border border-purple-500/20 text-gray-300 hover:bg-purple-500/10 hover:border-purple-500/30"
//                 }`}
//               >
//                 {category}
//               </button>
//             ))}
//           </div>

//           {/* Products Grid */}
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredProducts.map((product) => (
//               <div
//                 key={product.id}
//                 className="group relative rounded-2xl bg-gradient-to-br from-purple-500/5 to-transparent border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300 overflow-hidden backdrop-blur-sm"
//               >
//                 {/* Product Screenshot */}
//                 {/* Product Screenshot */}
//                 <div className="relative w-full h-48 bg-purple-950/20 overflow-hidden">
//                   {product.screenshot ? (
//                     // eslint-disable-next-line @next/next/no-img-element
//                     <img
//                       src={product.screenshot}
//                       alt={`${product.title} banner`}
//                       className="absolute inset-0 w-full h-full object-cover"
//                     />
//                   ) : (
//                     <div className="absolute inset-0 flex items-center justify-center text-gray-500">
//                       <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                       </svg>
//                     </div>
//                   )}
//                 </div>

//                 {/* Product Info */}
//                 <div className="p-6 space-y-4">
//                   {/* Logo & Title */}
//                   <div className="flex items-start gap-3">
//                     <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0">
//                       <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//                       </svg>
//                     </div>
//                     <div>
//                       <h3 className="text-white font-semibold text-lg">{product.title}</h3>
//                     </div>
//                   </div>

//                   {/* Description */}
//                   <p className="text-gray-400 text-sm leading-relaxed">
//                     {product.description}
//                   </p>

//                   {/* Action Buttons */}
//                   <div className="flex items-center gap-3 pt-2">
//                     <button
//                       onClick={() => window.open(product.demoUrl, "_blank")}
//                       className="flex-1 px-4 py-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 font-medium text-sm hover:bg-purple-500/20 hover:border-purple-500/40 transition-all flex items-center justify-center gap-2 group/btn"
//                     >
//                       <span>Explore</span>
//                       <svg className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
//                       </svg>
//                     </button>

//                     <a
//                       href={product.purchaseUrl}
//                       className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 via-violet-600 to-purple-600 text-white font-medium text-sm hover:shadow-lg hover:shadow-purple-500/30 transition-all text-center"
//                     >
//                       Buy Now
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Empty State */}
//           {filteredProducts.length === 0 && (
//             <div className="text-center py-16">
//               <p className="text-gray-400 text-lg">No products available in this category yet.</p>
//             </div>
//           )}
//         </div>

//         {/* Bottom divider */}
//         <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
//       </main>

//       <Footer />
//     </>
//   );
// }




"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Product data structure
type Category = "AI Agents" | "AI SaaS Products" | "Workflow Automations" | "Platforms";
type Filter = "All" | Category;

interface Product {
  id: string;
  title: string;
  description: string;
  category: Category;
  logo: string;
  screenshot: string;
  demoUrl: string;
  purchaseUrl: string;
}

// Products data (images are in the /public folder)
const products: Product[] = [
  {
    id: "1",
    title: "PropOS",
    description: "The operating system for real estate teams. Manage listings, leads, tenants, and transactions in one place, with AI that keeps every deal moving.",
    category: "AI SaaS Products",
    logo: "/propos_logo.svg",
    screenshot: "/propOS_banner.svg",
    demoUrl: "https://demo.propos.com",
    purchaseUrl: "/contact-sales"
  },
  {
    id: "2",
    title: "GrowthOS",
    description: "An AI-driven growth engine for chartered accountants that unifies client, revenue, and compliance data to find opportunities and act on them automatically.",
    category: "AI SaaS Products",
    logo: "/growthos_logo.svg",
    screenshot: "/growthos_banner.svg",
    demoUrl: "https://demo.growthos.com",
    purchaseUrl: "/contact-sales"
  },
  {
    id: "3",
    title: "LegalOS",
    description: "AI-powered practice management for lawyers, covering contract review, compliance tracking, and matter management.",
    category: "AI SaaS Products",
    logo: "/legalos_logo.svg",
    screenshot: "/legalos_banner.svg",
    demoUrl: "https://demo.legalos.com",
    purchaseUrl: "/contact-sales"
  },
  {
    id: "4",
    title: "AI Executive Assistant",
    description: "An AI agent that manages your inbox, calendar, meeting prep, and follow-ups so executives can focus on decisions instead of logistics.",
    category: "AI Agents",
    logo: "/aiexecutiveassistant_logo.svg",
    screenshot: "/aiexecutiveassistant_banner.svg",
    demoUrl: "https://demo.ai-executive-assistant.com",
    purchaseUrl: "/contact-sales"
  },

  {
    id: "5",
    title: "AI Booking Agent",
    description: "An AI agent that manages your meetings and calendar like a personal assistant. All you need is a Google account. Accept free bookings from anywhere in the world for your business, with no custom domain required.",
    category: "AI Agents",
    logo: "/aibookingagent_logo.svg",
    screenshot: "/aibookingagent_banner.svg",
    demoUrl: "https://demo.ai-booking-agent.com",
    purchaseUrl: "/contact-sales"
  },
  {
    id: "6",
    title: "Enterprise Product Catalogue (EPC)",
    description: "A central, searchable catalogue of your products and services with versioning, pricing, and governance across every region and team.",
    category: "Platforms",
    logo: "/epc_logo.svg",
    screenshot: "/epc_banner.svg",
    demoUrl: "https://demo.epc.com",
    purchaseUrl: "/contact-sales"
  },
  {
    id: "7",
    title: "Client Portal",
    description: "A secure, branded portal where clients track projects, share documents, approve work, and communicate, with workflows that run automatically.",
    category: "Platforms",
    logo: "/clientportal_logo.svg",
    screenshot: "/clientportal_banner.svg",
    demoUrl: "https://demo.client-portal.com",
    purchaseUrl: "/contact-sales"
  },
];

// "All" comes first, then the rest of the filter buttons
const filters: Filter[] = [
  "All",
  "AI Agents",
  "AI SaaS Products",
  "Workflow Automations",
  "Platforms"
];

export default function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const filteredProducts =
    activeFilter === "All"
      ? products
      : products.filter((product) => product.category === activeFilter);

  return (
    <>
      <Header />

      <main className="relative w-full min-h-screen overflow-hidden bg-gradient-to-b from-black via-purple-950/10 to-black pt-42 pb-24">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 z-0"
            style={{
              background: "radial-gradient(ellipse 100% 70% at 50% -20%, rgba(139, 92, 246, 0.25), transparent 60%)",
            }}
          />
          <div className="absolute top-32 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-32 left-20 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }} />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="text-center space-y-6 mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
              </span>
              <span className="text-purple-300 text-sm font-medium">Customized Products</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              <span className="text-white">AI-Powered Products Built for</span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                Fortune 100 Enterprises
              </span>
            </h1>

            <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
              Deploy enterprise-grade AI solutions that deliver measurable ROI, ensure compliance,
              and scale seamlessly across your global operations.
            </p>
          </div>

          {/* Filter Toggle Bar */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`cursor-pointer px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-gradient-to-r from-purple-600 via-violet-600 to-purple-600 text-white shadow-lg shadow-purple-500/30"
                    : "bg-purple-500/5 border border-purple-500/20 text-gray-300 hover:bg-purple-500/10 hover:border-purple-500/30"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group relative flex flex-col rounded-2xl bg-gradient-to-br from-purple-500/5 to-transparent border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300 overflow-hidden backdrop-blur-sm"
              >
                {/* Product Banner */}
                <div className="relative w-full aspect-[1926/816] bg-white overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.screenshot}
                    alt={`${product.title} banner`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>

                {/* Product Info */}
                <div className="p-6 flex flex-col flex-1 gap-4">
                  {/* Logo & Title */}
                  <div className="flex items-center gap-3 min-h-14">
                    <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.logo}
                        alt={`${product.title} logo`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-white font-semibold text-lg line-clamp-2">{product.title}</h3>
                  </div>

                  {/* Description */}
                  <p
                    className="text-gray-400 text-sm leading-relaxed line-clamp-3"
                    title={product.description}
                  >
                    {product.description}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 mt-auto pt-2">
                    <button
                      onClick={() => window.open(product.demoUrl, "_blank")}
                      className="cursor-pointer flex-1 px-4 py-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 font-medium text-sm hover:bg-purple-500/20 hover:border-purple-500/40 transition-all flex items-center justify-center gap-2 group/btn"
                    >
                      <span>Explore</span>
                      <svg className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </button>

                    <a
                      href={product.purchaseUrl}
                      className="cursor-pointer flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 via-violet-600 to-purple-600 text-white font-medium text-sm hover:shadow-lg hover:shadow-purple-500/30 transition-all text-center"
                    >
                      Buy Now
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-400 text-lg">No products available in this category yet.</p>
            </div>
          )}
        </div>

        {/* Bottom divider */}
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
      </main>

      <Footer />
    </>
  );
}