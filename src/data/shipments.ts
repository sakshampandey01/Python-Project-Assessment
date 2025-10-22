export interface Shipment {
  id: string;
  trackingId: string;
  origin: string;
  destination: string;
  status: "pending" | "in-transit" | "delivered" | "delayed";
  carrier: string;
  eta: string; // Estimated Time of Arrival
}

export const mockShipments: Shipment[] = [
  {
    id: "sh1",
    trackingId: "TRK123456789",
    origin: "New York, USA",
    destination: "Los Angeles, USA",
    status: "in-transit",
    carrier: "FedEx",
    eta: "2024-07-25",
  },
  {
    id: "sh2",
    trackingId: "TRK987654321",
    origin: "London, UK",
    destination: "Paris, France",
    status: "pending",
    carrier: "DHL",
    eta: "2024-07-28",
  },
  {
    id: "sh3",
    trackingId: "TRK112233445",
    origin: "Shanghai, China",
    destination: "Berlin, Germany",
    status: "delivered",
    carrier: "UPS",
    eta: "2024-07-10",
  },
  {
    id: "sh4",
    trackingId: "TRK556677889",
    origin: "Sydney, Australia",
    destination: "Tokyo, Japan",
    status: "delayed",
    carrier: "Aramex",
    eta: "2024-07-26",
  },
];