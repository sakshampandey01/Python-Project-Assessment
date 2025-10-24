"use client";

import React, { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, Truck, Clock, PlusCircle, CheckCircle, XCircle, Search } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Shipment, mockShipments } from "@/data/shipments";
import { AddShipmentDialog } from "@/components/dashboard/AddShipmentDialog";
import { showError, showSuccess } from "@/utils/toast";
import { Link, useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { mockActivities } from "@/data/activities";
import { ShipmentStatusChart } from "@/components/dashboard/ShipmentStatusChart";

const RECENT_SHIPMENTS_LIMIT = 5; // Define the limit for recent shipments

const Dashboard = () => {
  const [shipments, setShipments] = useState<Shipment[]>(mockShipments);
  const [isAddShipmentDialogOpen, setIsAddShipmentDialogOpen] = useState(false);
  const [trackingInput, setTrackingInput] = useState("");
  // Removed searchTerm and statusFilter from dashboard state as they are for the dedicated Shipments page
  const navigate = useNavigate();

  const handleAddShipment = (newShipmentData: Omit<Shipment, "id">) => {
    const newShipment: Shipment = {
      id: `sh${shipments.length + 1}-${Date.now()}`, // More robust ID generation
      ...newShipmentData,
    };
    setShipments((prevShipments) => [...prevShipments, newShipment]);
    showSuccess("Shipment added successfully!");
  };

  const handleTrackShipment = () => {
    const foundShipment = shipments.find(
      (s) => s.trackingId.toLowerCase() === trackingInput.toLowerCase()
    );
    if (foundShipment) {
      navigate(`/shipments/${foundShipment.id}`);
      setTrackingInput("");
    } else {
      showError("Shipment not found. Please check the tracking ID.");
    }
  };

  // Sort shipments by ETA to get the most recent ones for the dashboard's table
  const recentDashboardShipments = useMemo(() => {
    return [...shipments]
      .sort((a, b) => new Date(b.eta).getTime() - new Date(a.eta).getTime()) // Sort descending by ETA
      .slice(0, RECENT_SHIPMENTS_LIMIT); // Take only the recent ones
  }, [shipments]);

  const totalShipments = shipments.length;
  const inTransitShipments = shipments.filter(s => s.status === "in-transit").length;
  const deliveredShipments = shipments.filter(s => s.status === "delivered").length;
  const delayedShipments = shipments.filter(s => s.status === "delayed").length;

  const shipmentStatusCounts = useMemo(() => {
    const counts = shipments.reduce((acc, shipment) => {
      acc[shipment.status] = (acc[shipment.status] || 0) + 1;
      return acc;
    }, {} as Record<Shipment["status"], number>);

    return [
      { name: "Pending", value: counts.pending || 0 },
      { name: "In-Transit", value: counts["in-transit"] || 0 },
      { name: "Delivered", value: counts.delivered || 0 },
      { name: "Delayed", value: counts.delayed || 0 },
    ];
  }, [shipments]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">My Dashboard</h2>
        <Button onClick={() => setIsAddShipmentDialogOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Shipment
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Total Shipments</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalShipments}</div>
            <p className="text-xs text-muted-foreground">
              All your shipments
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My In-Transit Shipments</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inTransitShipments}</div>
            <p className="text-xs text-muted-foreground">
              Currently on the way
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Delivered Shipments</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{deliveredShipments}</div>
            <p className="text-xs text-muted-foreground">
              Successfully completed
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Delayed Shipments</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{delayedShipments}</div>
            <p className="text-xs text-muted-foreground">
              Experiencing delays
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Shipment Status Overview Chart */}
        <ShipmentStatusChart data={shipmentStatusCounts} />

        {/* Recent Activity Feed */}
        <ActivityFeed activities={mockActivities} />
      </div>

      {/* Track Shipment Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" /> Track Your Shipment
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-4">
          <Input
            placeholder="Enter Tracking ID"
            value={trackingInput}
            onChange={(e) => setTrackingInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                handleTrackShipment();
              }
            }}
            className="flex-1"
          />
          <Button onClick={handleTrackShipment}>
            <Search className="mr-2 h-4 w-4" /> Track Shipment
          </Button>
        </CardContent>
      </Card>

      {/* Your Recent Shipments Section */}
      <div className="flex items-center justify-between mt-8">
        <h3 className="text-2xl font-bold">Your Recent Shipments</h3>
        <Button variant="outline" onClick={() => navigate("/shipments")}>
          View All
        </Button>
      </div>

      {/* Removed Search and Filter for Recent Shipments from Dashboard */}
      {/* The dedicated Shipments page will handle comprehensive search and filter */}

      <div className="rounded-md border mt-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tracking ID</TableHead>
              <TableHead>Origin</TableHead>
              <TableHead>Destination</TableHead>
              <TableHead>Carrier</TableHead>
              <TableHead>ETA</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentDashboardShipments.length > 0 ? (
              recentDashboardShipments.map((shipment) => (
                <TableRow key={shipment.id}>
                  <TableCell className="font-medium">
                    <Link to={`/shipments/${shipment.id}`} className="text-blue-600 hover:underline">
                      {shipment.trackingId}
                    </Link>
                  </TableCell>
                  <TableCell>{shipment.origin}</TableCell>
                  <TableCell>{shipment.destination}</TableCell>
                  <TableCell>{shipment.carrier}</TableCell>
                  <TableCell>{shipment.eta}</TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        shipment.status === "delivered"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                          : shipment.status === "in-transit"
                          ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                          : shipment.status === "delayed"
                          ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                          : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                      }`}
                    >
                      {shipment.status.charAt(0).toUpperCase() + shipment.status.slice(1)}
                    </span>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  No recent shipments found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <AddShipmentDialog
        isOpen={isAddShipmentDialogOpen}
        onClose={() => setIsAddShipmentDialogOpen(false)}
        onAddShipment={handleAddShipment}
      />
    </div>
  );
};

export default Dashboard;