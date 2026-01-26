const options = {
    key: "",   // your REAL test key
    amount: order.amount,      // FROM backend
    currency: "INR",
    order_id: order.id,        // 🔴 THIS IS REQUIRED
    name: "Test Store",
  
    handler: async function (response) {
      console.log("SUCCESS", response);
  
      const verifyRes = await fetch(
        "http://localhost:5000/api/payment/verify-payment",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response)
        }
      );
  
      const result = await verifyRes.json();
      alert(result.message);
    }
  };
  
  const rzp = new Razorpay(options);
  rzp.open();
  