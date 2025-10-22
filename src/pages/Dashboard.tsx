"use client";

import React, { useState, useMemo } from "react"; // Added useMemo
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
} from "@/components/ui/select"; // Import Select components

const Dashboard = () => {
  const [shipments, setShipments] = useState<Shipment[]>(mockShipments);
  const [isAddShipmentDialogOpen, setIsAddShipmentDialogOpen] = useState(false);
  const [trackingInput, setTrackingInput] = useState("");
  const [searchTerm, setSearchTerm] = useState(""); // New state for general search
  const [statusFilter, setStatusFilter] = useState<string>("all"); // New state for status filter
  const navigate = useNavigate();

  const handleAddShipment = (newShipmentData: Omit<Shipment, "id">) => {
    const newShipment: Shipment = {
      id: `sh${shipments.length + 1}`,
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

  // Filtered shipments based on search term and status filter
  const filteredShipments = useMemo(() => {
    let currentShipments = shipments;

    if (statusFilter !== "all") {
      currentShipments = currentShipments.filter(
        (shipment) => shipment.status === statusFilter
      );
    }

    if (searchTerm) {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      currentShipments = currentShipments.filter(
        (shipment) =>
          shipment.trackingId.toLowerCase().includes(lowerCaseSearchTerm) ||
          shipment.origin.toLowerCase().includes(lowerCaseSearchTerm) ||
          shipment.destination.toLowerCase().includes(lowerCaseSearchTerm) ||
          shipment.carrier.toLowerCase().includes(lowerCaseSearchTerm)
      );
    }
    return currentShipments;
  }, [shipments, searchTerm, statusFilter]);

  // Dashboard metrics calculations for a client
  const totalShipments = shipments.length;
  const inTransitShipments = shipments.filter(s => s.status === "in-transit").length;
  const deliveredShipments = shipments.filter(s => s.status === "delivered").length;
  const delayedShipments = shipments.filter(s => s.status === "delayed").length;

  const shipmentStatusCounts = shipments.reduce((acc, shipment) => {
    acc[shipment.status] = (acc[shipment.status] || 0) + 1;
    return acc;
  }, {} as Record<Shipment["status"], number>);

  const recentActivities = [
    { id: 1, description: "Your shipment TRK123456789 delivered to Los Angeles.", time: "2 hours ago" },
    { id: 2, description: "Your shipment TRK987654321 status updated to 'In-Transit'.", time: "5 hours ago" },
    { id: 3, description: "New shipment TRK556677889 created.", time: "Yesterday" },
    { id: 4, description: "Your shipment TRK112233445 was delayed.", time: "2 days ago" },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">My Dashboard</h2>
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
        {/* Shipment Status Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Your Shipment Status Overview</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center text-sm font-medium">
                <Clock className="h-4 w-4 mr-2 text-yellow-500" /> Pending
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
                <XCircle className="h-4 w-4 mr-2 text-red-500" /> Delayed
              </span>
              <span className="font-bold">{shipmentStatusCounts.delayed || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center text-sm font-medium">
                <CheckCircle className="h-4 w-4 mr-2 text-green-500" /> Delivered
              </span>
              <span className="font-bold">{shipmentStatusCounts.delivered || 0}</span>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity Feed */}
        <Card>
          <CardHeader>
            <CardTitle>Your Recent Activity</CardTitle>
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


      <div className="flex items-center justify-between mt-8">
        <h3 className="text-2xl font-bold">Your Recent Shipments</h3>
        <Button onClick={() => setIsAddShipmentDialogOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Shipment
        </Button>
      </div>

      {/* Search and Filter for Recent Shipments */}
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <Input
          placeholder="Search shipments..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1"
        />
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="in-transit">In-Transit</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
            <SelectItem value="delayed">Delayed</SelectItem>
          </SelectContent>
        </Select>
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
            {filteredShipments.length > 0 ? (
              filteredShipments.map((shipment) => (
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
                  No shipments found matching your criteria.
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