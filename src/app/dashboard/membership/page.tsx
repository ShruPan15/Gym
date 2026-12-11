import { Suspense } from "react";
import { MyMembership } from "./MyMembership";

export default function MyMembershipPage() {
  return (
    <Suspense>
      <MyMembership />
    </Suspense>
  );
}
