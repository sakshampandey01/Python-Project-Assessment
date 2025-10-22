"use client";

import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ShipmentStatusChartProps {
  data: { name: string; value: number; color: string }[];
}

const COLORS = ["#FFBB28", "#0088FE", "#00C49F", "#FF8042"]; // Yellow, Blue, Green, Orange

export const ShipmentStatusChart = ({ data }: ShipmentStatusChartProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Shipment Status Distribution</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px] w-full">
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
              nameKey="name"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};