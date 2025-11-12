import { ConnectButton } from '@mysten/wallet-kit';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
      {/* Left: Logo / App Name */}
      <div className="text-2xl font-bold">
        <Link to="/">PriceLess</Link>
      </div>

      {/* Center: Navigation links */}
      <nav className="flex gap-6">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <Link to="/marketplace" className="hover:text-blue-600">Marketplace</Link>
        <Link to="/counter" className="hover:text-blue-600">Counter</Link>
      </nav>

      {/* Right: Connect Wallet */}
      <div>
        <ConnectButton />
      </div>
    </header>
  );
}
