export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
};

export type Property = {
  id: string;
  customerId: string;
  address: string;
  type: "Apartment" | "House" | "Townhouse";
  activeProjectIds: string[];
};

export type Project = {
  id: string;
  propertyId: string;
  title: string;
  status: "scheduled" | "in_progress" | "quote_pending" | "completed";
  trade: string;
  tradesperson: string;
  nextAppointment: string | null;
  checklist: string[];
};

export const customers: Customer[] = [
  {
    id: "cust_charlie",
    name: "Charlie",
    email: "charlie@example.com",
    phone: "+61 400 000 101"
  },
  {
    id: "cust_amanda",
    name: "Amanda",
    email: "amanda@example.com",
    phone: "+61 400 000 202"
  }
];

export const properties: Property[] = [
  {
    id: "prop_king_st",
    customerId: "cust_charlie",
    address: "12 King St, Sydney NSW",
    type: "Apartment",
    activeProjectIds: ["proj_kitchen_tap"]
  },
  {
    id: "prop_garden_rd",
    customerId: "cust_charlie",
    address: "8 Garden Rd, Marrickville NSW",
    type: "House",
    activeProjectIds: ["proj_front_door"]
  },
  {
    id: "prop_harbour_view",
    customerId: "cust_amanda",
    address: "3 Harbour View, Balmain NSW",
    type: "Townhouse",
    activeProjectIds: ["proj_bathroom_tiles"]
  }
];

export const projects: Project[] = [
  {
    id: "proj_kitchen_tap",
    propertyId: "prop_king_st",
    title: "Kitchen tap replacement",
    status: "scheduled",
    trade: "plumbing",
    tradesperson: "James Kane",
    nextAppointment: "2026-05-18T10:00:00+10:00",
    checklist: [
      "Confirm Estilo mixer is on site before James arrives.",
      "Ask James to isolate water and photograph shut-off valve position.",
      "Run hot and cold flow test, then check under-sink joints for leaks."
    ]
  },
  {
    id: "proj_front_door",
    propertyId: "prop_garden_rd",
    title: "Front door alignment repair",
    status: "in_progress",
    trade: "carpentry",
    tradesperson: "Mia Chen",
    nextAppointment: "2026-05-19T14:30:00+10:00",
    checklist: [
      "Check hinge screws and strike plate alignment.",
      "Confirm door closes without scraping the frame.",
      "Record before and after photos."
    ]
  },
  {
    id: "proj_bathroom_tiles",
    propertyId: "prop_harbour_view",
    title: "Bathroom tile replacement",
    status: "quote_pending",
    trade: "tiling",
    tradesperson: "North Shore Tiling",
    nextAppointment: null,
    checklist: [
      "Confirm tile match and waterproofing scope.",
      "Ask for itemised quote before approving work."
    ]
  }
];
