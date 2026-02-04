import React, { useEffect, useState, useMemo } from 'react';
import './StockLedger.css';

const StockLedger = () => {
    const [rawData, setRawData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch Data
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('https://oracleapex.com/ords/rest_malisiddiquie/tradingtr/sp/');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const json = await response.json();
                // Assuming API returns { items: [...] } or just [...]
                const items = json.items ? json.items : (Array.isArray(json) ? json : []);
                setRawData(items);
            } catch (err) {
                console.error("Fetch error:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Process Data
    const processedData = useMemo(() => {
        // 1. Filter tr_type = 'F'
        const filtered = rawData.filter(item => item.tr_type === 'F');

        // Helper to parse date (assuming format or ISO, adjusting to generic parser)
        const getMonthKey = (dateStr) => {
            if (!dateStr) return 'UNKNOWN';
            const d = new Date(dateStr);
            if (isNaN(d.getTime())) return 'UNKNOWN';
            return d.toLocaleString('default', { month: 'short', year: 'numeric' }).toUpperCase(); // JAN 2025
        };

        // Sort keys helper
        const getMonthSortValue = (dateStr) => {
            if (!dateStr) return 0;
            return new Date(dateStr).getTime();
        };


        // 2. Group by Month
        const months = {};

        filtered.forEach(item => {
            const monthKey = getMonthKey(item.due_date);
            if (!months[monthKey]) {
                months[monthKey] = {
                    key: monthKey,
                    sortValue: getMonthSortValue(item.due_date),
                    parties: {},
                    totalPurchases: 0, // Grand Qty
                    totalSales: 0
                };
            }

            // 3. Group by Party
            const partyName = item.pr_name || 'Unknown';
            if (!months[monthKey].parties[partyName]) {
                months[monthKey].parties[partyName] = {
                    name: partyName,
                    purchases: [],
                    sales: [],
                    pQty: 0,
                    sQty: 0
                };
            }

            // 4. Split by doc_type
            if (item.doc_type === 'P') {
                months[monthKey].parties[partyName].purchases.push(item);
                months[monthKey].parties[partyName].pQty += (Number(item.qty) || 0);
                months[monthKey].totalPurchases += (Number(item.qty) || 0);
            } else if (item.doc_type === 'S') {
                months[monthKey].parties[partyName].sales.push(item);
                months[monthKey].parties[partyName].sQty += (Number(item.qty) || 0);
                months[monthKey].totalSales += (Number(item.qty) || 0);
            }
        });

        // Convert map to sorted array
        const sortedMonths = Object.values(months).sort((a, b) => a.sortValue - b.sortValue);

        // Process parties within months (sort + structure)
        sortedMonths.forEach(month => {
            month.partyList = Object.values(month.parties).sort((a, b) => a.name.localeCompare(b.name));

            // Sort transactions within party: doc_no, i_name
            month.partyList.forEach(party => {
                const sorter = (a, b) => {
                    const docA = parseInt(a.doc_no) || 0;
                    const docB = parseInt(b.doc_no) || 0;
                    if (docA !== docB) return docA - docB;
                    return (a.i_name || '').localeCompare(b.i_name || '');
                };
                party.purchases.sort(sorter);
                party.sales.sort(sorter);
            });
        });

        // Grand totals for report
        const reportTotal = sortedMonths.reduce((acc, m) => ({
            p: acc.p + m.totalPurchases,
            s: acc.s + m.totalSales
        }), { p: 0, s: 0 });

        return { months: sortedMonths, reportTotal };

    }, [rawData]);


    if (loading) return <div className="p-4 text-center">Loading Data...</div>;
    if (error) return <div className="p-4 text-center text-red-500">Error: {error}</div>;

    return (
        <div className="stock-ledger-container bg-white">
            {/* Header Labels (Optional, based on image split) */}
            <div className="split-container font-bold border-b border-black">
                <div className="split-pane p-1 bg-gray-200">Purchase</div>
                <div className="split-pane p-1 bg-gray-200">Sales</div>
            </div>

            {processedData.months.map(month => (
                <React.Fragment key={month.key}>
                    {/* Month Header */}
                    <div className="month-header border-t-2 border-black">
                        {month.key.split(' ')[0]} {/* Show JAN, FEB */}
                    </div>

                    {month.partyList.map(party => {
                        // We need to render rows for both sides. 
                        // The visual alignment implies we just render P on left and S on right.
                        // If one side has more rows, the other side will just have empty space if we used a single row strategy.
                        // But the prompt image shows independent blocks side-by-side effectively. 
                        // However, strictly aligning row-for-row isn't shown in the image except for the Totals row at the bottom of the block.
                        // We will render Two independent Tables for the party block, but wrapper in a flex row.

                        // Calculate balance to show on Purchase side footer
                        const balance = party.pQty - party.sQty;

                        return (
                            <div key={party.name} className="split-container border-b border-gray-400 group-block">
                                {/* Purchase Side */}
                                <div className="split-pane p-0">
                                    <table className="ledger-table border-none">
                                        <thead>
                                            {/* Only show header for first party? Image shows headers repeatedly or once? 
                               Image shows headers for EACH block actually looks like.
                               Wait, image shows headers ONCE at top of sheet usually, but here...
                               Actually image has Docno, Prname, Iname... at the very top.
                               Let's assume implicit columns for rows.
                           */}
                                        </thead>
                                        <tbody>
                                            {party.purchases.map(p => (
                                                <tr key={p.id || Math.random()}>
                                                    <td className="col-doc">{p.doc_no}</td>
                                                    <td className="col-party" title={p.pr_name}>{p.pr_name}</td>
                                                    <td className="col-item text-center">{p.i_name}</td>
                                                    <td className="col-qty">{p.qty}</td>
                                                    <td className="col-rate">{p.rate}</td>
                                                </tr>
                                            ))}
                                            {/* Total Row For Party Purchase Side */}
                                            <tr className="row-total">
                                                <td colSpan="2" className="text-right">Total</td>
                                                <td className="bg-amber-400 text-center">{balance}</td> {/* Showing Balance in Iname col per prompt */}
                                                <td className="text-right">{party.pQty}</td>
                                                <td></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                {/* Sales Side */}
                                <div className="split-pane p-0">
                                    <table className="ledger-table border-none">
                                        <tbody>
                                            {party.sales.map(s => (
                                                <tr key={s.id || Math.random()}>
                                                    <td className="col-doc">{s.doc_no}</td>
                                                    <td className="col-party" title={s.pr_name}>{s.pr_name}</td>
                                                    <td className="col-item text-center">{s.i_name}</td>
                                                    <td className="col-qty">{s.qty}</td>
                                                    <td className="col-rate">{s.rate}</td>
                                                    <td className="col-qty"></td> {/* Adjustment col often exists in Sales */}
                                                </tr>
                                            ))}

                                            {/* Total Row For Party Sales Side */}
                                            <tr className="row-total">
                                                <td colSpan="3"></td>
                                                <td className="text-right">{party.sQty}</td>
                                                <td colSpan="2"></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        );
                    })}

                    {/* Month Grand Total */}
                    <div className="split-container bg-amber-400 font-bold border-t-2 border-black">
                        <div className="split-pane p-1 flex justify-between pr-4">
                            <span>Grand Total {month.key.split(' ')[0]}</span>
                            <span>{month.totalPurchases}</span>
                        </div>
                        <div className="split-pane p-1 flex justify-between pr-4 pl-4">
                            <span></span>
                            <span>{month.totalSales}</span>
                        </div>
                    </div>

                </React.Fragment>
            ))}

            {/* Report Grand Total */}
            <div className="split-container bg-black text-white font-bold text-lg mt-2">
                <div className="split-pane p-2 flex justify-between pr-4">
                    <span>REPORT TOTAL</span>
                    <span>{processedData.reportTotal.p}</span>
                </div>
                <div className="split-pane p-2 flex justify-between pr-4 pl-4">
                    <span></span>
                    <span>{processedData.reportTotal.s}</span>
                </div>
            </div>

        </div>
    );
};

export default StockLedger;
