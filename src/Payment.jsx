import { useLocation } from 'react-router-dom';

const Payment = () => {
  const { state } = useLocation();
  return (
    <div className='paymentLast'>
      <h2>Make Your Payment </h2>
      <p>Total Amount to Pay:  <strong className='llpa'>₹ {state?.total}</strong></p>
      <div className='pay'>
        <div className='upi'>Payment through UPI</div>
        <div className='cash'>Cash on Delivery</div>
      </div>
      <button className='btn'>Payment</button>
    </div>
  );
};
export default Payment