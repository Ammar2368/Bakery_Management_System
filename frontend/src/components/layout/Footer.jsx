import { Heart } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-white/10 px-8 py-5 text-center text-gray-400">

      <p className="flex items-center justify-center gap-2">

        © 2026 SweetCrust Admin • Built with

        <Heart
          size={16}
          className="text-red-500 fill-red-500"
        />

        using React & FastAPI

      </p>

    </footer>
  );
}

export default Footer;