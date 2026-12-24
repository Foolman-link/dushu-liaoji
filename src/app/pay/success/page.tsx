import { Suspense } from "react";
import { PaySuccessPage } from "@/components/PaySuccessPage";

export default function PaySuccessRoute() {
  return (
    <Suspense fallback={null}>
      <PaySuccessPage />
    </Suspense>
  );
}
