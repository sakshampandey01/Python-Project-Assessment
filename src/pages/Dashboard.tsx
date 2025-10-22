"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Truck, Clock, PlusCircle, DollarSign, Package } from "lucide-react";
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
import { showSuccess } from "@/utils/toast";

const Dashboard = () => {
  const [shipments, setShipments] = useState<Shipment[]>(mockShipments);
  const [isAddShipmentDialogOpen, setIsAddShipmentDialogOpen] = useState(false);

  const handleAddShipment = (newShipmentData: Omit<Shipment, "id">) => {
    const newShipment: Shipment = {
      id: `sh${shipments.length + 1}`, // Simple ID generation
      ...newShipmentData,
    };
    setShipments((prevShipments) => [...prevShipments, newShipment]);
    showSuccess("Shipment added successfully!");
  };

  // Dashboard metrics calculations
  const totalClients = 1234; // Mock value
  const activeShipments = shipments.filter(s => s.status === "in-transit" || s.status === "pending").length;
  const deliveriesToday = shipments.filter(s => s.eta === new Date().toISOString().split('T')[0] && s.status === "delivered").length;
  const totalRevenue = "$250,000"; // Mock value

  const shipmentStatusCounts = shipments.reduce((acc, shipment) => {
    acc[shipment.status] = (acc[shipment.status] || 0) + 1;
    return acc;
  }, {} as Record<Shipment["status"], number>);

  const recentActivities = [
    { id: 1, description: "Shipment TRK123456789 delivered to Los Angeles.", time: "2 hours ago" },
    { id: 2, description: "New client 'Global Logistics Inc.' added.", time: "5 hours ago" },
    { id: 3, description: "Shipment TRK987654321 status updated to 'In-Transit'.", time: "Yesterday" },
    { id: 4, description: "Maintenance scheduled for Truck #45.", time: "2 days ago" },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Dashboard</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalClients}</div>
            <p className="text-xs text-muted-foreground">
              +20.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Shipments</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeShipments}</div>
            <p className="text-xs text-muted-foreground">
              Currently in transit or pending
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Deliveries Today</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{deliveriesToday}</div>
            <p className="text-xs text-muted-foreground">
              Shipments scheduled for today
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRevenue}</div>
            <p className="text-xs text-muted-foreground">
              Year-to-date earnings
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Shipment Status Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Shipment Status Overview</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center text-sm font-medium">
                <Package className="h-4 w-4 mr-2 text-yellow-500" /> Pending
              </span>
              <span className="font-bold">{shipmentStatusCounts.pending || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center text-sm font-medium">
                <Truck className="h-4 w-4 mr-2 text-blue-500" /> In-Transit
              </span>
              <span className="font-bold">{shipmentStatusCounts["in-transit"] || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center text-sm font-medium">
                <Clock className="h-4 w-4 mr-2 text-red-500" /> Delayed
              </span>
              <span className="font-bold">{shipmentStatusCounts.delayed || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center text-sm font-medium">
                <Package className="h-4 w-4 mr-2 text-green-500" /> Delivered
              </span>
              <span className="font-bold">{shipmentStatusCounts.delivered || 0}</span>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity Feed */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {recentActivities.map((activity) => (
                <li key={activity.id} className="flex items-start space-x-3">
                  <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                  <div>
                    <p className="text-sm">{activity.description}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>


      <div className="flex items-center justify-between mt-8">
        <h3 className="text-2xl font-bold">Recent Shipments</h3>
        <Button onClick={() => setIsAddShipmentDialogOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Shipment
        </Button>
      </div>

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
            {shipments.map((shipment) => (
              <TableRow key={shipment.id}>
                <TableCell className="font-medium">{shipment.trackingId}</TableCell>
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
            ))}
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