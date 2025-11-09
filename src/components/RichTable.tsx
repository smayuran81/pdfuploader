import React from 'react';
import { useEffect, useState } from 'react';
import { StockService } from '../services/stockService';



function RichTablePage() {
    const [data,setData] = useState([]);
    const[loading,setLoading] = useState(false);
    const[error,setError] = useState<string | null>(null);

    useEffect(() => {
        StockService.fetchStocks(100)
        .then(data=>{
            setData(data);
            setLoading(false);
        })
        .catch(error=>{
            setError(error.message);
            setLoading(false);
        });
    },[]);
    if(error) return <div>Error: {error}</div>;
    if(loading) return <div>Loading...</div>;
    return (
        <div>
            <h2>Rich Table</h2>
            <div>Test</div>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Price</th>
                        <th>Currency</th>
                        <th>Name</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map(row => {
                        console.log(row);
                        return (
                            <tr key={row.id}>
                                <td style={{ color: 'black' }}>{row.id}</td>
                                <td style={{ color: 'black' }}>{row.price}</td>
                                <td style={{ color: 'black' }}>{row.currency}</td>
                                <td style={{ color: 'black' }}>{row.name}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default RichTablePage