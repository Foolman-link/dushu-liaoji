import { Suspense } from "react";
import { OrdersPage } from "@/components/OrdersPage";

export default function OrdersRoute() {
  return (
    <Suspense fallback={null}>
      <OrdersPage />
    </Suspense>
  );
}
