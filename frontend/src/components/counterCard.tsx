import { useState } from 'react';
import { counterMock } from '../mocks/counter';

export default function CounterCard() {
  const [value, setValue] = useState(counterMock.value);
  const [loading, setLoading] = useState(false);

  const handleIncrement = async () => {
    setLoading(true);
    const res = await counterMock.add_value(1);
    setValue(counterMock.value);
    setLoading(false);
  };

  return (
    <div className="p-4 bg-white rounded shadow-md flex flex-col items-center">
      <p className="text-lg font-bold mb-2">Counter: {value}</p>
      <button
        onClick={handleIncrement}
        disabled={loading}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
      >
        {loading ? 'Se procesează...' : 'Crește'}
      </button>
    </div>
  );
}
