import { useLanguage } from "../context/LanguageContext";
import { Link } from "react-router-dom";

function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="h-screen flex flex-col justify-center items-center text-white">
      <h1 className="text-7xl font-bold">
        404
      </h1>

      <p className="my-4">
        {t.notFound}
      </p>

      <Link
        to="/"
        className="bg-blue-600 px-6 py-3 rounded-lg"
      >
        {t.back}
      </Link>
    </div>
  );
}

export default NotFound;