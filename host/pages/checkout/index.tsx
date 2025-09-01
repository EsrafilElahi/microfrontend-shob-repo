// import CheckoutPage from "checkout/checkout";
// const Checkout = CheckoutPage;
// export default Checkout;


import React from 'react';

const CheckoutPage = React.lazy(() => import('checkout/checkout'))

const index = () => {
    return (
        <div>
            <CheckoutPage />
        </div>
    )
}

export default index