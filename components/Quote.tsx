// const Trial = () => {
//   return (
//     <section className="py-20 px-6 bg-gray-100">
//         <h2 className="text-4xl font-bold text-center mb-6 text-gray-700">
//             Get Updated On The News
//         </h2>

//         <p className="text-lg max-w-2xl mx-auto mb-8 text-center text-gray-600">
//             Experience all the features of our platform with a 14-day free trial. No credit card required.
//         </p>
//     </section>
//   );
// }
// export default Trial;

// 


"use client";

import { useState } from "react";

export default function QuoteGenerator() {
  // Declare state variables
  const [quote, setQuote] = useState("Click the button to get a quote!");
  const [loading, setLoading] = useState(false);

  async function getNewQuote() {
    setLoading(true);

    try {
      const res = await fetch("/api/quote", { cache: "no-store" });
      const data = await res.json();

      if (data.error) {
        setQuote("Failed to fetch quote. Please try again.");
      } else {
        setQuote(`${data.content} — ${data.author}`);
      }
    } catch (error) {
      setQuote("Failed to fetch quote. Please try again.");
    }

    setLoading(false);
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="bg-white shadow-lg rounded-xl p-8 max-w-lg text-center">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Random Quote Generator
        </h1>

        <p className="text-lg text-gray-700 mb-6 italic">
          {loading ? "Fetching a new quote..." : quote}
        </p>

        <button
          onClick={getNewQuote}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Get New Quote
        </button>
      </div>
    </div>
  );
}
