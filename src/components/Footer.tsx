import { Heart, Instagram, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-rose-50 to-rose-100 py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <Heart className="w-10 h-10 mx-auto mb-4 text-rose-400" />

        <h3 className="font-serif text-2xl text-gray-800 mb-2">Peter & Bettina</h3>
        <p className="text-gray-600 mb-6">October 10, 2025</p>

        <div className="mb-6">
          <p className="text-gray-700 font-medium mb-2">Wedding Hashtag</p>
          <p className="text-2xl font-serif text-rose-500">#PeterAndBettinaForever</p>
          <p className="text-sm text-gray-600 mt-2">
            Share your photos and memories using our hashtag!
          </p>
        </div>

        <div className="flex justify-center gap-6 mb-6">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-rose-400 hover:text-white transition-colors shadow-lg"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-rose-400 hover:text-white transition-colors shadow-lg"
            aria-label="Facebook"
          >
            <Facebook className="w-5 h-5" />
          </a>
          <a
            href="mailto:sarahandmichael@example.com"
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-rose-400 hover:text-white transition-colors shadow-lg"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        <div className="border-t border-rose-200 pt-6">
          <p className="text-gray-600 mb-2">For questions or concerns, please contact:</p>
          <a
            href="mailto:peterand bettina@example.com"
            className="text-rose-500 hover:text-rose-600 font-medium"
          >
            peterandbettina@example.com
          </a>
        </div>

        <div className="mt-8 text-sm text-gray-500">
          <p>© 2025 Peter & Bettina. All rights reserved.</p>
          <p className="mt-2">Made with ❤️ for our special day</p>
        </div>
      </div>
    </footer>
  );
}
