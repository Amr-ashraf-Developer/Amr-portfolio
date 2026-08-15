import { useLanguage } from "../context/LanguageContext";
import React from "react";

const CV = () => {
  const { t } = useLanguage();
  return (
    <section className="py-20 text-center bg-slate-900">
      <h2 className="text-4xl text-white font-bold mb-8">
        {t.cv}
      </h2>

      {/* img CV */}
      <img
        src="/cv.png"
        alt="{t.cv}"
        className="mx-auto w-full max-w-3xl rounded-lg shadow-lg"
      />

      {/* download PDF */}
    <a
  href="./Amr_Ashraf.pdf"
  download="Amr_Ashraf.pdf"
  className="inline-block mt-8 bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-lg font-semibold duration-300"
>
  {t.download}
</a>
    </section>
  );
};

export default CV;