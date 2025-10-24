export interface Activity {
  id: string;
  description: string;
  time: string;
  type: "shipment" | "client" | "system"; // Categorize activity types
  status?: "delivered" | "in-transit" | "delayed" | "created" | "updated" | "deleted"; // Specific status for shipment activities
  linkedEntityId?: string; // ID of the linked entity (e.g., shipment.id, client.id)
  linkedEntityType?: "shipment" | "client"; // Type of the linked entity
}

export const mockActivities: Activity[] = [
  {
    id: "act1",
    description: "Shipment TRK123456789 delivered to Los Angeles.",
    time: "2 hours ago",
    type: "shipment",
    status: "delivered",
    linkedEntityId: "sh1",
    linkedEntityType: "shipment",
  },
  {
    id: "act2",
    description: "Shipment TRK987654321 status updated to 'In-Transit'.",
    time: "5 hours ago",
    type: "shipment",
    status: "in-transit",
    linkedEntityId: "sh2",
    linkedEntityType: "shipment",
  },
  {
    id: "act3",
    description: "New shipment TRK556677889 created.",
    time: "Yesterday",
    type: "shipment",
    status: "created",
    linkedEntityId: "sh4",
    linkedEntityType: "shipment",
  },
  {
    id: "act4",
    description: "Shipment TRK112233445 was delayed.",
    time: "2 days ago",
    type: "shipment",
    status: "delayed",
    linkedEntityId: "sh3",
    linkedEntityType: "shipment",
  },
  {
    id: "act5",
    description: "Client 'Global Logistics Inc.' updated.",
    time: "3 days ago",
    type: "client",
    status: "updated",
    linkedEntityId: "cl1", // Assuming 'cl1' is the ID for 'Global Logistics Inc.'
    linkedEntityType: "client",
  },
  {
    id: "act6",
    description: "System maintenance completed.",
    time: "1 week ago",
    type: "system",
  },
];