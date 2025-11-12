import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WalletKitProvider } from '@mysten/wallet-kit';
import Header from './components/header';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import Counter from './pages/Counter';

const queryClient = new QueryClient();

function App() {
  return (
    
    <QueryClientProvider client={queryClient}>
      <WalletKitProvider>
        <Router>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/counter" element={<Counter />} />
          </Routes>
        </Router>
      </WalletKitProvider>
    </QueryClientProvider>
  );
}

export default App;
