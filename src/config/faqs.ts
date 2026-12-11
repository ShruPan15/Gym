/** Frequently asked questions (demo answers, consistent with the configured rules). */
import { membershipFaqs } from "./plans";
import { bookingRules } from "./schedule";
import { shopSettings } from "./products";

export interface FaqGroup {
  id: string;
  title: string;
  items: { q: string; a: string }[];
}

export const faqGroups: FaqGroup[] = [
  {
    id: "getting-started",
    title: "Getting started",
    items: [
      { q: "I'm new to the gym. Is Iron Harbor right for me?", a: "Yes. Our coaches work with complete beginners every day, and every class offers easier and harder options. Yoga, Core & Mobility and Strength Training are great places to start." },
      { q: "How do I join?", a: "Choose a plan on the Membership page, create an account and complete checkout. Your membership is active straight away and appears in your dashboard." },
      { q: "What should I bring to my first visit?", a: "Comfortable training clothes, supportive shoes, a water bottle and a towel. Lockers are available. Each class page lists anything extra to bring." },
      { q: "Can I try a class before joining?", a: "Yes. With an account you can book most classes as a one-off drop-in, then choose a membership if you enjoy it." },
    ],
  },
  { id: "membership", title: "Membership and billing", items: membershipFaqs },
  {
    id: "classes",
    title: "Classes and booking",
    items: [
      { q: "How do I book a class?", a: "Open the class schedule, pick a day and select Book Now. If the class is included in your plan, confirm and you're booked. Otherwise you can pay for a drop-in." },
      { q: "How far ahead can I book?", a: `Plus and Basic members can book up to ${bookingRules.windowDays.plus} days ahead. Elite members get priority booking up to ${bookingRules.windowDays.elite} days ahead.` },
      { q: "What happens if a class is full?", a: "Full classes can't be booked. Check other times for the same class that week, or use the 'Available spots only' filter on the schedule." },
      { q: "How do I cancel a booking?", a: "Go to My Bookings in your dashboard and select Cancel Booking. You can cancel any time before the class starts and your spot is released for someone else." },
      { q: "Can I book two classes at the same time?", a: "No. The schedule won't let you book classes that overlap with one you've already booked." },
    ],
  },
  {
    id: "shop",
    title: "Shop and pickup",
    items: [
      { q: "Do you ship orders?", a: "No. All orders are collected at the front desk. You choose a pickup day and time window at checkout." },
      { q: "When will my order be ready?", a: `Usually about ${shopSettings.readyAfterMinutes / 60} hours after you order, or from the start of the pickup window you choose. Your order page shows the estimated time.` },
      { q: "How long will you hold my order?", a: `We'll hold it for ${shopSettings.holdDays} days after it's ready. Bring your order number when you collect it.` },
      { q: "Do members get a discount?", a: "Yes. Plus members save 10% and Elite members save 15% on eligible items. Freshly made shakes aren't included." },
      { q: "Can I cancel an order?", a: "Yes, from My Orders, until your order is ready for pickup." },
    ],
  },
  {
    id: "account",
    title: "Account and website",
    items: [
      { q: "I forgot my password. What do I do?", a: "Select 'Forgot password?' on the login page and enter your email. You'll get a link to choose a new password." },
      { q: "Are payments on this website real?", a: "Not yet. This preview runs in test mode: only test card numbers are accepted and no money is taken." },
      { q: "Where is my information stored?", a: "On this preview, your account and activity are stored only in your own browser. See our Privacy Policy for details." },
    ],
  },
];
