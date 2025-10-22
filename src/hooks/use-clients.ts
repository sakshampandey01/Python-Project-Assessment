"use client";

import { useState } from "react";
import { Client, mockClients } from "@/data/clients";
import { showSuccess } from "@/utils/toast";

export const useClients = () => {
  const [clients, setClients] = useState<Client[]>(mockClients);

  const addClient = (newClientData: Omit<Client, "id" | "lastActivity">) => {
    const newClient: Client = {
      id: `cl${clients.length + 1}-${Date.now()}`, // More robust ID generation
      lastActivity: new Date().toISOString().split('T')[0],
      ...newClientData,
    };
    setClients((prevClients) => [...prevClients, newClient]);
    showSuccess("Client added successfully!");
  };

  const updateClient = (updatedClient: Client) => {
    setClients((prevClients) =>
      prevClients.map((client) =>
        client.id === updatedClient.id ? updatedClient : client
      )
    );
    showSuccess("Client updated successfully!");
  };

  const deleteClient = (clientId: string, clientName: string) => {
    setClients((prevClients) =>
      prevClients.filter((client) => client.id !== clientId)
    );
    showSuccess(`Client "${clientName}" deleted successfully!`);
  };

  return {
    clients,
    addClient,
    updateClient,
    deleteClient,
  };
};