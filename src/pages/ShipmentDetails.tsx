"use client";

import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockShipments } from "@/data/shipments";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Package, Truck, MapPin, CalendarDays, User } from "lucide-react";

const ShipmentDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const shipment = mockShipments.find((s) => s.id === id);

  if (!shipment) {
    return (
      <div className="space-y-6">
        <h2 className="text-3xl font-bold">Shipment Not Found</h2>
        <p className="text-muted-foreground">
          The shipment you are looking for does not exist.
        </p>
        <Button onClick={() => navigate("/dashboard")}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
        </Button>
      </div>
    );
  }

  const getStatusClasses = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "in-transit":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "delayed":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "pending":
      default:
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={() => navigate("/dashboard")}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
        </Button>
        <h2 className="text-3xl font-bold">Shipment Details</h2>
        <div></div> {/* Placeholder for potential right-aligned actions */}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-6 w-6" />
            Tracking ID: {shipment.trackingId}
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-muted-foreground" />
            <p>
              <span className="font-semibold">Origin:</span> {shipment.origin}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-muted-foreground" />
            <p>
              <span className="font-semibold">Destination:</span> {shipment.destination}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Truck className="h-5 w-5 text-muted-foreground" />
            <p>
              <span className="font-semibold">Carrier:</span> {shipment.carrier}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <CalendarDays className="h-5 w-5 text-muted-foreground" />
            <p>
              <span className="font-semibold">Estimated Arrival:</span> {shipment.eta}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <User className="h-5 w-5 text-muted-foreground" />
            <p>
              <span className="font-semibold">Current Status:</span>{" "}
              <span
                className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusClasses(
                  shipment.status
                )}`}
              >
                {shipment.status.charAt(0).toUpperCase() + shipment.status.slice(1)}
              </span>
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Additional details or timeline could go here */}
      <Card>
        <CardHeader>
          <CardTitle>Shipment History</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            <li className="flex items-start space-x-3">
              <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
              <div>
                <p className="text-sm">Shipment created and picked up from {shipment.origin}.</p>
                <p className="text-xs text-muted-foreground">2024-07-20 10:00 AM</p>
              </div>
            </li>
            {shipment.status === "in-transit" && (
              <li className="flex items-start space-x-3">
                <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                <div>
                  <p className="text-sm">In transit towards {shipment.destination}.</p>
                  <p className="text-xs text-muted-foreground">2024-07-21 03:00 PM</p>
                </div>
              </li>
            )}
            {shipment.status === "delivered" && (
              <>
                <li className="flex items-start space-x-3">
                  <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                  <div>
                    <p className="text-sm">In transit towards {shipment.destination}.</p>
                    <p className="text-xs text-muted-foreground">2024-07-21 03:00 PM</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="h-2 w-2 rounded-full bg-green-500 mt-1.5" />
                  <div>
                    <p className="text-sm">Delivered to {shipment.destination}.</p>
                    <p className="text-xs text-muted-foreground">2024-07-25 11:45 AM</p>
                  </div>
                </li>
              </>
            )}
            {shipment.status === "delayed" && (
              <li className="flex items-start space-x-3">
                <div className="h-2 w-2 rounded-full bg-red-500 mt-1.5" />
                <div>
                  <p className="text-sm">Shipment delayed due to unforeseen circumstances.</p>
                  <p className="text-xs text-muted-foreground">2024-07-24 09:00 AM</p>
                </div>
              </li>
            )}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default ShipmentDetails;