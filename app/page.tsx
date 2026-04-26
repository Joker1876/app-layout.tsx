import React from 'react';

// Temporary dummy data for MVP testing
const flashDeals = [
  { id: 1, name: "Pro Gaming Headset", price: 49.99, oldPrice: 99.99, discount: "-50%", image: "/headset.jpg" },
  { id: 2, name: "Magnetic Power Bank", price: 29.99, oldPrice: 45.00, discount: "-33%", image: "/powerbank.jpg" },
  { id: 3, name: "Mechanical Keyboard", price: 65.00, oldPrice: 100.00, discount: "-35%", image: "/keyboard.jpg" },
  { id: 4, name: "Smart Watch V2", price: 39.99, oldPrice: 80.00, discount: "-50%", image: "/watch.jpg" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 pb-10">
      
      {/* Navbar (Basic for now) */}
      <nav className="flex justify-between items-center p-4 bg-white shadow-sm sticky top-0 z-50">
        <h1 className="text-2xl font-black tracking-tighter text-indigo-600">TECHDROP</h1>
        <div className="flex gap-4">
          <button className="font-bold">🔍 Search</button>
          <button className="font-bold">🛒 Cart (0)</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-indigo-600 text-white p-8 text-center mt-2 mx-2 rounded-xl">
        <h2 className="text-4xl font-black mb-2">THE BIG TECH SALE</h2>
        <p className="mb-4">Up to 70% off trending gadgets. Ends tonight!</p>
        <button className="bg-white text-indigo-600 font-bold py-2 px-6 rounded-full hover:bg-gray-100 transition">
          Shop Now
        </button>
      </section>

      {/* Flash Deals Section ⚡ */}
      <section className="p-4 mt-6">
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-2xl font-black flex items-center gap-2">
            Flash Deals ⚡ 
            <span className="text-sm bg-red-100 text-red-600 px-2 py-1 rounded font-bold">Ends in 04:12:59</span>
          </h3>
          <a href="#" className="text-sm font-bold text-gray-500 underline">View All</a>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {flashDeals.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm overflow-hidden relative cursor-pointer hover:shadow-md transition">
              
              {/* Discount Badge */}
              <div className="absolute top-2 left-2 bg-black text-white text-xs font-bold px-2 py-1 rounded z-10">
                {product.discount}
              </div>

              {/* Product Image Placeholder */}
              <div className="h-48 bg-gray-200 w-full flex items-center justify-center text-gray-400">
                [Image: {product.name}]
              </div>

              {/* Product Details */}
              <div className="p-3">
                <h4 className="text-sm font-semibold truncate">{product.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-lg font-black text-red-600">${product.price}</span>
                  <span className="text-xs line-through text-gray-400">${product.oldPrice}</span>
                </div>
                <button className="w-full mt-3 bg-black text-white text-sm font-bold py-2 rounded">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
