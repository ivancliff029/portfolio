"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

const BuyMeCoffee = () => {
  const [amount, setAmount] = useState(1000);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  // Predefined donation amounts
  const presetAmounts = [1000, 5000, 10000, 20000];

  const handleAmountChange = (e) => {
    const value = parseInt(e.target.value);
    setAmount(isNaN(value) ? 1000 : Math.max(1000, value));
    setError('');
  };

  const handleSelectAmount = (value) => {
    setAmount(value);
    setError('');
  };

  const handleCancel = () => {
    router.back();
  };

  const handlePayment = async () => {
    try {
      setIsProcessing(true);
      setError('');

      if (amount < 1000) {
        setError('Minimum donation amount is 1,000 UGX');
        setIsProcessing(false);
        return;
      }

      // Generate a unique transaction reference
      const txRef = `coffee-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

      const flutterwaveConfig = {
        public_key: process.env.NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY,
        tx_ref: txRef,
        amount: amount,
        currency: 'UGX',
        payment_options: 'card,mobilemoney,ussd',
        customer: {
          email: 'user@example.com', // Ideally this would come from user context/auth
          phone_number: '0700000000', // Ideally this would come from user context/auth
          name: 'John Doe', // Ideally this would come from user context/auth
        },
        customizations: {
          title: 'Buy Me a Coffee',
          description: 'Support my work with a small donation',
          logo: 'https://yourwebsite.com/logo.png',
        },
        callback: (response) => {
          console.log('Payment Successful', response);
          // Store payment data and show success message
          onPaymentSuccess(response, txRef);
        },
        onclose: () => {
          setIsProcessing(false);
          console.log('Payment Closed');
        },
      };

      // Load Flutterwave script dynamically
      loadFlutterwaveScript(flutterwaveConfig);
    } catch (err) {
      console.error('Payment initialization error:', err);
      setError('Failed to initialize payment. Please try again.');
      setIsProcessing(false);
    }
  };

  const loadFlutterwaveScript = (config) => {
    // Check if script already exists
    if (document.getElementById('flutterwave-script')) {
      window.FlutterwaveCheckout(config);
      return;
    }

    const script = document.createElement('script');
    script.id = 'flutterwave-script';
    script.src = 'https://checkout.flutterwave.com/v3.js';
    script.async = true;
    script.onload = () => {
      window.FlutterwaveCheckout(config);
    };
    script.onerror = () => {
      setError('Failed to load payment gateway. Please try again later.');
      setIsProcessing(false);
    };
    document.body.appendChild(script);
  };

  const onPaymentSuccess = async (response, txRef) => {
    // Mark as processing until Firestore operation completes
    setIsProcessing(true);
    
    try {
      // Get the key data points from Flutterwave response
      const { transaction_id, tx_ref, flw_ref, amount, currency, status, payment_type } = response;
      
      // Get user information - ideally from authentication context
      // This is placeholder - replace with actual user data in your app
      const userData = {
        name: response.customer?.name || 'Anonymous',
        email: response.customer?.email || 'anonymous@example.com',
        phone: response.customer?.phone_number || 'N/A'
      };
      
      // Create donation record to store in Firestore
      const donationData = {
        transactionId: transaction_id,
        transactionReference: tx_ref || txRef, // Use the ref from response or our generated one
        flutterwaveReference: flw_ref,
        amount: parseFloat(amount),
        currency: currency,
        status: status,
        paymentMethod: payment_type,
        donor: userData,
        timestamp: new Date().toISOString(),
        metadata: response // Optionally store the complete response
      };
      
      // Log donation data (Firestore removed)
      console.log('Donation data:', donationData);
      
      // Show success message
      setSuccess(true);
      setIsProcessing(false);
      
      // Optional: Set a timeout to redirect after showing success message
      setTimeout(() => {
        router.back();
      }, 3000);
      
    } catch (error) {
      console.error('Error saving donation to Firestore:', error);
      setError('Payment was successful, but we encountered an error saving your donation. Please contact support.');
      setIsProcessing(false);
    }
  };

  // Clean up any scripts when component unmounts
  useEffect(() => {
    return () => {
      const script = document.getElementById('flutterwave-script');
      if (script) {
        script.remove();
      }
    };
  }, []);

  if (success) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/35 p-4 backdrop-blur-sm">
        <motion.div className="w-full max-w-md rounded-[2rem] border border-stone-900/10 bg-white p-7 text-center shadow-[0_24px_60px_rgba(15,23,42,0.12)]" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h2 className="mb-2 text-2xl font-semibold text-slate-950">Thank you</h2>
          <p className="mb-6 text-slate-600">
            Your donation of {amount.toLocaleString()} UGX has been received. Your support means a lot!
          </p>
          <button
            onClick={handleCancel}
            className="button-primary"
          >
            Close
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/35 p-4 backdrop-blur-sm">
      <motion.div className="w-full max-w-lg rounded-[2rem] border border-stone-900/10 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)] sm:p-8" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-6 text-center">
          <p className="section-label">Support</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950">Buy me a coffee</h2>
          <p className="mt-3 text-slate-600">A simple way to support ongoing work, experiments, and open technical writing.</p>
        </div>
        
        <div className="mb-6">
          <label htmlFor="amount" className="mb-3 block text-sm font-medium text-slate-700">
            Donation Amount (UGX)
          </label>
          
          <div className="mb-3 flex flex-wrap gap-2">
            {presetAmounts.map((presetAmount) => (
              <button
                key={presetAmount}
                onClick={() => handleSelectAmount(presetAmount)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  amount === presetAmount 
                    ? 'bg-slate-950 text-white' 
                    : 'border border-stone-900/10 bg-white text-slate-600 hover:bg-stone-50'
                }`}
              >
                {presetAmount.toLocaleString()} UGX
              </button>
            ))}
          </div>
          
          <div className="relative">
            <input
              id="amount"
              type="number"
              value={amount}
              onChange={handleAmountChange}
              className="mb-1 w-full rounded-2xl border border-stone-900/10 bg-white p-4 text-slate-900 outline-none focus:ring-2 focus:ring-slate-200"
              min="1000"
              step="500"
            />
            <span className="absolute right-4 top-4 text-slate-400">UGX</span>
          </div>
          
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          
          <p className="mt-2 text-xs text-slate-500">
            Minimum donation: 1,000 UGX
          </p>
        </div>
        
        <div className="flex justify-end gap-3">
          <button
            onClick={handleCancel}
            disabled={isProcessing}
            className="button-secondary"
          >
            Cancel
          </button>
          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className={`button-primary flex items-center ${
              isProcessing ? 'opacity-75 cursor-not-allowed' : ''
            }`}
          >
            {isProcessing ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : (
              'Donate Now'
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default BuyMeCoffee;