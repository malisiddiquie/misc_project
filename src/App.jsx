import React from 'react';
import StockLedger from './components/StockLedger';

const App = () => {
    return (
        <div className="min-h-screen bg-gray-100 p-4 flex justify-center">
            <div className="w-full max-w-[1400px] shadow-lg bg-white">
                <h1 className="text-2xl font-bold p-4 text-center border-b border-black">
                    Ledger Report
                </h1>
                <StockLedger />
            </div>
        </div>
    );
};

export default App;
