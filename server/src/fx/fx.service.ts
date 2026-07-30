import { Payment } from "../models/payment.model";

export class FXService {

    quote(payment: Payment): Payment {
        const usdRates: Record<string, number> = {
            USD: 1,
            GBP: 0.78,
            EUR: 0.92,
            USDC: 1,
            USDT: 1,
            DAI: 1,
            NGN: 1640,
            KES: 132,
            GHS: 12.5,
            ZAR: 19.2,
        };

        const sourceRate = usdRates[payment.sourceCurrency] || 1;
        const destRate = usdRates[payment.destinationCurrency] || 1;
        
        const rate = destRate / sourceRate;
    
        payment.exchangeRate = rate;
    
        payment.fee = payment.amount * 0.01;
    
        payment.destinationAmount =
            (payment.amount - payment.fee) * rate;
    
        return payment;
    }
}