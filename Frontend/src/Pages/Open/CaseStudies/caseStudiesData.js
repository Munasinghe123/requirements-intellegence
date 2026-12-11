import healthcareImg from "../../../Images/Results/healthcare.jpg";
import ecommerceImg from "../../../Images/Results/ecommerce.jpg";
import foodDeliveryImg from "../../../Images/Results/fooddelivery.jpg";
import taskManagementImg from "../../../Images/Results/taskmanagement.jpg";

export const FILTERS = [
  "All",
  "Healthcare",
  "E-Commerce",
  "Food Delivery",
  "Task Management",
];

export const CASE_STUDIES = [
  {
    id: "01",
    domain: "Healthcare",
    title: "Patient Portal & Telehealth Intake",
    summary:
      "Turn clinical discovery calls filled with broad privacy and speed goals into clear Functional & Non-Functional requirements before development starts.",
    image: healthcareImg,
    objectPosition: "50% 30%",
    breakdown: {
      challenge:
        "Clinical stakeholders naturally describe goals in broad terms like 'fast access' and 'HIPAA-safe', leaving critical access-control and performance details unspoken.",
      rawExcerpt:
        '"Doctors should be able to pull up patient history really fast, and of course everything has to be super secure and compliant."',
      ambiguityQuestion:
        "What is the maximum acceptable load time for patient records (e.g., < 1.5s), and should role-based access restrict nurses from exporting billing or psychiatric notes?",
      approvedSpec:
        "NFR-04: Patient record views must load in under 1.5s under peak clinic load. FR-19: Role-based access enforces department-scoped read/export permissions with audit logging.",
      outcome:
        "Engineering receives testable latency targets and explicit permission rules upfront instead of discovering compliance gaps mid-build.",
    },
  },
  {
    id: "02",
    domain: "E-Commerce",
    title: "Multi-Vendor Checkout & Refund Flows",
    summary:
      "Bring recorded stakeholder calls and raw spec documents into one pipeline so discount, refund, and vendor payout rules are aligned in one versioned spec.",
    image: ecommerceImg,
    objectPosition: "50% 40%",
    breakdown: {
      challenge:
        "Discount stacking, partial refunds, and vendor payout rules often conflict across voice memos, legacy docs, and recorded calls.",
      rawExcerpt:
        '"Customers should be able to return individual items from a multi-vendor cart without messing up promo codes or vendor payouts."',
      ambiguityQuestion:
        "When a single item from a discounted bundle is refunded, should the promo discount be prorated per item or revoked if the cart falls below the minimum spend?",
      approvedSpec:
        "FR-27: Partial refunds on multi-vendor orders automatically prorate percentage discounts per line item and deduct the exact net amount from the corresponding vendor ledger.",
      outcome:
        "Product, finance, and engineering agree on refund edge cases before checkout logic is implemented.",
    },
  },
  {
    id: "03",
    domain: "Food Delivery",
    title: "Real-Time Driver Dispatch & Live Tracking",
    summary:
      "Convert informal rush-hour expectations into measurable latency requirements and explicit offline fallback behavior for couriers on weak networks.",
    image: foodDeliveryImg,
    objectPosition: "50% 45%",
    breakdown: {
      challenge:
        "Operations teams describe peak dinner-hour behavior informally, leaving mobile and backend engineers guessing about GPS update intervals and offline retries.",
      rawExcerpt:
        '"Live tracking needs to feel smooth during Friday rush hour and shouldn\'t break when a driver enters a basement parking lot."',
      ambiguityQuestion:
        "What GPS update interval is required during active delivery, and how long should offline status updates queue locally before alerting dispatch?",
      approvedSpec:
        "NFR-09: Courier GPS coordinates stream every 5s while online. FR-14: Offline status updates queue locally with timestamps and sync automatically upon reconnection; extended offline periods trigger a dispatch alert.",
      outcome:
        "Mobile and backend teams build against one shared tracking and offline-sync specification.",
    },
  },
  {
    id: "04",
    domain: "Task Management",
    title: "Enterprise Workspace & Role Permissions",
    summary:
      "Guide product owners and clients through interactive line-by-line review so complex workspace roles and boundaries are locked before Sprint 1.",
    image: taskManagementImg,
    objectPosition: "50% 35%",
    breakdown: {
      challenge:
        "Enterprise admins, team leads, and external guests have overlapping permissions that easily drift when tracked in scattered email threads.",
      rawExcerpt:
        '"External guests should only see their assigned boards and shouldn\'t be able to invite anyone or change project settings."',
      ambiguityQuestion:
        "Can external guests mention internal team members in comments, download file attachments, or view time-tracking fields on assigned tasks?",
      approvedSpec:
        "FR-33: Guest accounts are scoped strictly to assigned boards with read, comment, and attachment-download access; mentions are restricted to board members, and billing or time-tracking fields remain hidden.",
      outcome:
        "Every permission boundary is reviewed, refined, and signed off directly by the client before UI or API work begins.",
    },
  },
];
