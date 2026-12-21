// Invented support tickets. Three are waiting for an answer.
import { createStore } from "@/lib/store";
import type { Ticket, TicketMessage } from "@/lib/tickets";
import { daysAgo } from "./demo";

const them = (
  id: string,
  author: string,
  ago: number,
  time: string,
  text: string,
  photos?: TicketMessage["photos"],
): TicketMessage => ({ id, side: "them", author, date: daysAgo(ago), time, text, photos });

const us = (
  id: string,
  author: string,
  ago: number,
  time: string,
  text: string,
): TicketMessage => ({ id, side: "us", author, date: daysAgo(ago), time, text });

export const ticketStore = createStore<Ticket>([
  {
    id: "T-208",
    subject: "Cannot download invoice",
    requester: "Dana Ruiz",
    company: "Northwind Traders",
    assignee: "Sam Lee",
    priority: "High",
    closed: false,
    messages: [
      them(
        "m1",
        "Dana Ruiz",
        1,
        "16:05",
        "The download button on last month's invoice does nothing.",
      ),
      us("m2", "Sam Lee", 1, "16:40", "Sorry about that. Which browser are you using?"),
      them("m3", "Dana Ruiz", 0, "08:12", "Edge. Here is what I see after I press it.", [
        { id: "p1", url: "/samples/error-screen.svg", name: "Error on screen" },
      ]),
    ],
  },
  {
    id: "T-207",
    subject: "Parcel arrived damaged",
    requester: "Felix Grant",
    company: "Bluebird Studio",
    assignee: "",
    priority: "High",
    closed: false,
    messages: [
      them("m1", "Felix Grant", 1, "11:20", "One corner of the box was crushed. Photo attached.", [
        { id: "p1", url: "/samples/parcel.svg", name: "Crushed parcel" },
      ]),
    ],
  },
  {
    id: "T-206",
    subject: "Delivery date before Friday",
    requester: "Priya Nair",
    company: "Internal",
    assignee: "Alex Morgan",
    priority: "Normal",
    closed: false,
    messages: [
      them(
        "m1",
        "Priya Nair",
        2,
        "14:02",
        "Can you check the delivery date on the Northwind order before Friday?",
      ),
    ],
  },
  {
    id: "T-205",
    subject: "Change delivery address",
    requester: "Hana Park",
    company: "Globex",
    assignee: "Priya Nair",
    priority: "Normal",
    closed: false,
    messages: [
      them("m1", "Hana Park", 2, "09:30", "We have moved. Can you send the next order to Suite 4?"),
      us(
        "m2",
        "Priya Nair",
        1,
        "10:15",
        "Done. The new address is on the order and on your account.",
      ),
    ],
  },
  {
    id: "T-204",
    subject: "Question about annual billing",
    requester: "Omar Aziz",
    company: "Initech",
    assignee: "Maria Silva",
    priority: "Low",
    closed: false,
    messages: [
      them("m1", "Omar Aziz", 5, "13:45", "Is there a discount if we pay for a year at once?"),
      us(
        "m2",
        "Maria Silva",
        4,
        "09:05",
        "There is: two months free. I can switch you over today.",
      ),
    ],
  },
  {
    id: "T-203",
    subject: "Add two more seats",
    requester: "Lena Ortiz",
    company: "Umbrella Works",
    assignee: "Sam Lee",
    priority: "Low",
    closed: true,
    messages: [
      them("m1", "Lena Ortiz", 9, "10:00", "Please add two seats to our plan."),
      us("m2", "Sam Lee", 9, "10:20", "Added. They can sign in now."),
    ],
  },
  {
    id: "T-202",
    subject: "Wrong colour sent",
    requester: "Theo Marsh",
    company: "Hooli",
    assignee: "Chen Wei",
    priority: "Normal",
    closed: true,
    messages: [
      them("m1", "Theo Marsh", 14, "15:10", "We ordered the oak desk and received walnut."),
      us("m2", "Chen Wei", 13, "08:30", "A replacement is on its way, with a return label."),
    ],
  },
]);
