import { useEffect } from 'react';

export const useMercadoPago = (publicKey: string) => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://sdk.mercadopago.com/js/v2';
    script.type = 'text/javascript';
    script.onload = () => {
      // @ts-ignore
      const mp = new window.MercadoPago(publicKey);
      // Aquí inicializas el Checkout o CardForm
    };
    document.body.appendChild(script);
  }, [publicKey]);
};