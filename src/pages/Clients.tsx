"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PlusCircle, Edit, Trash2, Users } from "lucide-react";
import { Client } from "@/data/clients";
import { AddClientDialog } from "@/components/client/AddClientDialog";
import { EditClientDialog } from "@/components/client/EditClientDialog";
import { DeleteClientDialog } from "@/components/client/DeleteClientDialog";
import { useClients } from "@/hooks/use-clients"; // Import the new hook

const Clients = () => {
  const { clients, addClient, updateClient, deleteClient } = useClients(); // Use the custom hook
  const [isAddClientDialogOpen, setIsAddClientDialogOpen] = useState(false);
  const [isEditClientDialogOpen, setIsEditClientDialogOpen] = useState(false);
  const [isDeleteClientDialogOpen, setIsDeleteClientDialogOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const handleEditClick = (client: Client) => {
    setSelectedClient(client);
    setIsEditClientDialogOpen(true);
  };

  const handleDeleteClick = (client: Client) => {
    setSelectedClient(client);
    setIsDeleteClientDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedClient) {
      deleteClient(selectedClient.id, selectedClient.name); // Use deleteClient from hook
      setSelectedClient(null);
      setIsDeleteClientDialogOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold flex items-center gap-2">
          <Users className="h-7 w-7 text-primary" />
          Client Management
        </h2>
        <Button onClick={() => setIsAddClientDialogOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Client
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Activity</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clients.map((client) => (
              <TableRow key={client.id}>
                <TableCell className="font-medium">{client.name}</TableCell>
                <TableCell>{client.email}</TableCell>
                <TableCell>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      client.status === "active"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : client.status === "inactive"
                        ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                        : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                    }`}
                  >
                    {client.status.charAt(0).toUpperCase() + client.status.slice(1)}
                  </span>
                </TableCell>
                <TableCell>{client.lastActivity}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" onClick={() => handleEditClick(client)}>
                    <Edit className="h-4 w-4 mr-1" /> Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700"
                    onClick={() => handleDeleteClick(client)}
                  >
                    <Trash2 className="h-4 w-4 mr-1" /> Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AddClientDialog
        isOpen={isAddClientDialogOpen}
        onClose={() => setIsAddClientDialogOpen(false)}
        onAddClient={addClient} // Pass addClient from hook
      />

      {selectedClient && (
        <EditClientDialog
          isOpen={isEditClientDialogOpen}
          onClose={() => setIsEditClientDialogOpen(false)}
          client={selectedClient}
          onSaveClient={updateClient} // Pass updateClient from hook
        />
      )}

      {selectedClient && (
        <DeleteClientDialog
          isOpen={isDeleteClientDialogOpen}
          onClose={() => setIsDeleteClientDialogOpen(false)}
          onConfirm={handleConfirmDelete}
          clientName={selectedClient.name}
        />
      )}
    </div>
  );
};

export default Clients;