'use client';
export const dynamic = "force-dynamic";

export const fetchCache = "force-no-store";


import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { PaymentAPI } from '@/app/services/api';

export default function PaymentSuccess() {
if (typeof window === "undefined") return null; // <-- Prevent SSR crash

  const [status, setStatus] = useState('Checking your payment…');
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    async function verify() {
      const reference = searchParams.get('reference')
      if (!reference) {
        setStatus('Something is missing. We could not find your payment reference.');
        toast.error('We could not find your payment reference', { position: 'top-right' });
        setTimeout(() => router.push('/'), 2000);
        return;
      }

      try {
        const { data } = await PaymentAPI.verifyPayment(reference);
        setStatus('Payment confirmed. Thank you!');
        toast.success('Payment confirmed. Thank you!', { position: 'top-right' });
        localStorage.removeItem('paymentReference');
        localStorage.removeItem('pendingPublicationId');
      } catch (err) {
        const errorMessage = err.response?.data?.error || 'We could not confirm your payment. Please try again';
        setStatus(errorMessage);
        toast.error(errorMessage, { position: 'top-right' });
        localStorage.removeItem('paymentReference');
        localStorage.removeItem('pendingPublicationId');
        setTimeout(() => router.push('/'), 2000);
      }
    }
    verify();
  }, [searchParams, router]);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-lg my-8">
      <h1 className="text-2xl font-semibold mb-6 text-center">Your payment</h1>
      <p>{status}</p>
      <ToastContainer />
    </div>
  );
}
