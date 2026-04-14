import { useEffect, useState } from "react";
import { getCart, placeOrder } from "@/services/api";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";

const CartPage = () => {
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    const data = await getCart();
    setCart(data);
  };

  const handleOrder = async () => {
    await placeOrder();
    loadCart();
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-4">Cart</h1>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="border p-3 mb-2 rounded">
            {item.name} - Qty: {item.quantity}
          </div>
        ))
      )}

      <Button onClick={handleOrder}>Place Order</Button>
    </DashboardLayout>
  );
};

export default CartPage;