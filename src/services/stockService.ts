const baseUrl = import.meta.env.VITE_API_BASE_URL;

export class StockService {
  static async fetchStocks(priceGreaterThan?: number) {
    const url = priceGreaterThan 
      ? `${baseUrl}/stocks?priceGreaterThan=${priceGreaterThan}`
      : `${baseUrl}/stocks`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    
    return response.json();
  }
}