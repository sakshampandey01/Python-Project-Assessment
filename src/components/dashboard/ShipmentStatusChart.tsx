"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

interface ShipmentStatusChartProps {
  data: { name: string; value: number }[];
}

const COLORS = {
  "pending": "#FFBB28", // Yellow
  "in-transit": "#0088FE", // Blue
  "delivered": "#00C49F", // Green
  "delayed": "#FF8042", // Orange/Red
};

export const ShipmentStatusChart = ({ data }: ShipmentStatusChartProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Shipment Status Overview</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px] w-full">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[entry.name.toLowerCase() as keyof typeof COLORS]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            No shipment data available for chart.
          </div>
        )}
      </CardContent>
    </Card>
  );
};