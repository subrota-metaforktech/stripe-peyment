import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import PaymentForm from "./Page/PaymentForm";

const stripePromise = loadStripe("pk_live_51RwTlCDF3WCp2LrhjDXjrm0bCIEtr9KEsEJvRLOaB4roUPFPkQs97yvs2UIJFGq8XHMJYvfLKZDvGqZP2sICueIP00tBB4PlO3");

const App = () => {
  return (
    <Elements stripe={stripePromise}>
      <PaymentForm />
    </Elements>
  );
};

export default App;
