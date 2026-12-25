import { useState } from "react";
import { Link } from "react-router-dom";

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="mt-20">
      {/* Overlapping Black Newsletter Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 -mb-24 sm:-mb-20">
        <div className="bg-black text-white rounded-3xl px-6 sm:px-14 py-9 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="text-2xl sm:text-4xl font-black uppercase leading-tight max-w-lg text-center md:text-left">
            Stay Upto Date About Our Latest Offers
          </h2>

          <form
            onSubmit={handleSubscribe}
            className="w-full max-w-sm flex flex-col gap-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
              placeholder="Enter your email address"
              className="w-full bg-white text-black rounded-full px-5 py-3 text-sm outline-none placeholder:text-black/40"
            />
            <button
              type="submit"
              className="w-full bg-white text-black font-medium rounded-full px-5 py-3 text-sm hover:bg-white/90 cursor-pointer transition"
            >
              {subscribed ? "Subscribed ✓" : "Subscribe to Newsletter"}
            </button>
          </form>
        </div>
      </div>

      {/* Main #F0F0F0 Footer */}
      <div className="bg-[#F0F0F0] pt-36 sm:pt-32 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-10 border-b border-black/10">
            <div className="col-span-2 md:col-span-1">
              <Link
                to="/"
                className="text-3xl font-black tracking-tighter text-black"
              >
                SHOP.CO
              </Link>
              <p className="text-sm text-black/60 mt-4 leading-relaxed">
                We have products that suit your style and which you&apos;re
                proud to own.
              </p>
              <div className="flex items-center gap-3 mt-5">
                {["X", "f", "in", "GH"].map((label) => (
                  <span
                    key={label}
                    className="w-8 h-8 rounded-full border border-black/20 bg-white flex items-center justify-center text-xs font-bold"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-sm tracking-widest uppercase mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm text-black/60">
                <li>About</li>
                <li>Features</li>
                <li>Works</li>
                <li>Career</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-sm tracking-widest uppercase mb-4">
                Help
              </h3>
              <ul className="space-y-2.5 text-sm text-black/60">
                <li>Customer Support</li>
                <li>Delivery Details</li>
                <li>Terms &amp; Conditions</li>
                <li>Privacy Policy</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-sm tracking-widest uppercase mb-4">
                FAQ
              </h3>
              <ul className="space-y-2.5 text-sm text-black/60">
                <li>
                  <Link to="/login" className="hover:text-black">
                    Account
                  </Link>
                </li>
                <li>Manage Deliveries</li>
                <li>
                  <Link to="/cart" className="hover:text-black">
                    Orders
                  </Link>
                </li>
                <li>Payments</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-sm tracking-widest uppercase mb-4">
                Resources
              </h3>
              <ul className="space-y-2.5 text-sm text-black/60">
                <li>Free eBooks</li>
                <li>Development Tutorial</li>
                <li>How to - Blog</li>
                <li>Youtube Playlist</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-black/60">
            <p>Shop.co © 2000-{new Date().getFullYear()}, All Rights Reserved</p>
            <div className="flex items-center gap-2">
              {["Visa", "Mastercard", "PayPal", "Apple Pay", "G Pay"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="bg-white border border-black/10 rounded px-2.5 py-1 text-[10px] font-semibold text-black"
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;