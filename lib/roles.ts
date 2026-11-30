// Staff roles and the permissions each one grants. Checked on the server for
// every admin page, server action and API route — hiding a button in the UI
// is never treated as access control.

export const ROLES = ["owner", "sales", "payment", "shipping"] as const;
export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  owner: "Owner / Admin",
  sales: "Sales Agent",
  payment: "Payment Agent",
  shipping: "Order / Shipping Agent",
};

export type Permission =
  | "dashboard.view"
  | "customers.view"
  | "customers.edit"
  | "requests.view"
  | "requests.edit"
  | "quotes.view"
  | "quotes.edit"
  | "orders.view"
  | "orders.confirm"
  | "orders.cancel"
  | "payments.record"
  | "shipping.update"
  | "sms.record"
  | "staff.manage"
  | "audit.view"
  | "reviews.moderate";

const GRANTS: Record<Role, Permission[]> = {
  owner: [
    "dashboard.view", "customers.view", "customers.edit", "requests.view", "requests.edit",
    "quotes.view", "quotes.edit", "orders.view", "orders.confirm", "orders.cancel",
    "payments.record", "shipping.update", "sms.record", "staff.manage", "audit.view", "reviews.moderate",
  ],
  sales: [
    "dashboard.view", "customers.view", "customers.edit", "requests.view", "requests.edit",
    "quotes.view", "quotes.edit", "orders.view", "sms.record", "reviews.moderate",
  ],
  payment: [
    "dashboard.view", "customers.view", "quotes.view", "orders.view", "orders.confirm",
    "orders.cancel", "payments.record", "sms.record",
  ],
  shipping: ["dashboard.view", "customers.view", "orders.view", "shipping.update", "sms.record"],
};

export function isRole(value: string): value is Role {
  return (ROLES as readonly string[]).includes(value);
}

export function can(roles: readonly string[], permission: Permission): boolean {
  return roles.some((r) => isRole(r) && GRANTS[r].includes(permission));
}
