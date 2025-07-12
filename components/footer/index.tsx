import Link from "next/link";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-gray-200 dark:border-gray-800 mt-auto pb-20">
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-2">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © {currentYear} Vinofy.app
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <Link href="/tyc" className="hover:underline">
                Términos y Condiciones
              </Link>
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <Link href="/privacidad" className="hover:underline">
                Política de Privacidad
              </Link>
            </p>
          </div>

          <a
            href="https://lucasdelgado.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
          >
            lucasdelgado.dev
          </a>
        </div>
      </div>
    </footer>
  );
};
