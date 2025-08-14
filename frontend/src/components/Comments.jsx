import React from "react";

const Testimonials = () => {
  const quotes = [
    {
      text: "The doctors are extremely kind and attentive. My braces treatment is progressing really well. 5/5.",
      author: "– Manisha M",
    },
    {
      text: "I got my teeth cleaned and whitened here, and the results were amazing. The staff is so humble and professional. I’ve recommended Sakthi Dental Clinic to my entire family.",
      author: "— Mr. Arun Kumar",
    },
    {
      text: "Their attention to detail is outstanding. My daughter needed braces and the entire process from consultation to regular follow ups has been so smooth. Really grateful for their care.",
      author: "— Mrs. Revathi S.",
    },
  ];

  return (
    <section className="bg-gradient-to-l from-white via-blue-50 to-blue-100 py-14">
      <div className="max-w-6xl mx-auto px-4">
        {/* Top black line */}
        <div className="w-24 h-1 bg-black mx-auto mb-4 rounded"></div>

        {/* Heading */}
        <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-black via-gray-800 to-blue-500 bg-clip-text text-transparent mb-10">
          What Our <span className="text-blue-600">Patient Says</span>
        </h2>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {quotes.map((quote, index) => (
            <div
              key={index}
              className="bg-white shadow-xl rounded-2xl p-6 text-center transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-2xl"
            >
              <p className="text-lg italic text-black leading-relaxed">
                “{quote.text}”
              </p>

              {/* Divider line */}
              <hr className="my-4 border-gray-300" />

              <p className="mt-2 font-semibold text-blue-600">{quote.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
