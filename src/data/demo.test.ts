import { describe, expect, it } from "vitest";
import { certificateStore } from "./certificates";
import { submissionStore, templateStore } from "./checklists";
import { countOpenWork } from "./dashboard";
import { documentStore } from "./documents";
import { orderStore } from "./orders";
import { productStore } from "./products";
import { roleStore } from "./roles";
import { ticketStore } from "./tickets";
import { userStore } from "./users";

// The invented records are written by hand, so the figures quoted around the app are checked.
describe("demo records", () => {
  it("leave the open work the screens describe", () => {
    const open = countOpenWork({
      orders: orderStore.initial(),
      products: productStore.initial(),
      users: userStore.initial(),
      roles: roleStore.initial(),
      tickets: ticketStore.initial(),
      certificates: certificateStore.initial(),
      documents: documentStore.initial(),
      submissions: submissionStore.initial(),
      templates: templateStore.initial(),
    });
    expect(open).toMatchObject({ waitingTickets: 3, openProblems: 2, dueSoon: 5, toReview: 0 });
  });
});
