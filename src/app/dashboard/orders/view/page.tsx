import { Suspense } from "react";
import { OrderView } from "./OrderView";

export default function OrderViewPage() {
  return (
    <Suspense>
      <OrderView />
    </Suspense>
  );
}
