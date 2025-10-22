export interface Client {
  id: string;
  name: string;
  email: string;
  status: "active" | "inactive" | "pending";
  lastActivity: string;
}

export const mockClients: Client[] = [
  {
    id: "cl1",
    name: "Global Logistics Inc.",
    email: "contact@globallogistics.com",
    status: "active",
    lastActivity: "2024-07-20",
  },
  {
    id: "cl2",
    name: "Swift Freight Solutions",
    email: "info@swiftfreight.net",
    status: "active",
    lastActivity: "2024-07-19",
  },
  {
    id: "cl3",
    name: "Oceanic Cargo Services",
    email: "support@oceaniccargo.org",
    status: "inactive",
    lastActivity: "2024-06-15",
  },
  {
    id: "cl4",
    name: "Mountain Movers Co.",
    email: "sales@mountainmovers.co",
    status: "pending",
    lastActivity: "2024-07-21",
  },
  {
    id: "cl5",
    name: "Urban Delivery Network",
    email: "hello@urbandelivery.com",
    status: "active",
    lastActivity: "2024-07-18",
  },
];