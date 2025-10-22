export interface Activity {
  id: string;
  description: string;
  time: string;
  type: "shipment" | "client" | "system"; // Categorize activity types
  status?: "delivered" | "in-transit" | "delayed" | "created" | "updated" | "deleted"; // Specific status for shipment activities
}

export const mockActivities: Activity[] = [
  {
    id: "act1",
    description: "Shipment TRK123456789 delivered to Los Angeles.",
    time: "2 hours ago",
    type: "shipment",
    status: "delivered",
  },
  {
    id: "act2",
    description: "Shipment TRK987654321 status updated to 'In-Transit'.",
    time: "5 hours ago",
    type: "shipment",
    status: "in-transit",
  },
  {
    id: "act3",
    description: "New shipment TRK556677889 created.",
    time: "Yesterday",
    type: "shipment",
    status: "created",
  },
  {
    id: "act4",
    description: "Shipment TRK112233445 was delayed.",
    time: "2 days ago",
    type: "shipment",
    status: "delayed",
  },
  {
    id: "act5",
    description: "Client 'Global Logistics Inc.' updated.",
    time: "3 days ago",
    type: "client",
    status: "updated",
  },
  {
    id: "act6",
    description: "System maintenance completed.",
    time: "1 week ago",
    type: "system",
  },
];