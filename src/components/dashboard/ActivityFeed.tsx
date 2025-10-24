"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity } from "@/data/activities";
import { CheckCircle, Clock, Truck, XCircle, Users, Info } from "lucide-react";
import { Link } from "react-router-dom"; // Import Link for navigation

interface ActivityFeedProps {
  activities: Activity[];
}

const getActivityIcon = (activity: Activity) => {
  switch (activity.type) {
    case "shipment":
      switch (activity.status) {
        case "delivered":
          return <CheckCircle className="h-4 w-4 text-green-500" />;
        case "in-transit":
          return <Truck className="h-4 w-4 text-blue-500" />;
        case "delayed":
          return <XCircle className="h-4 w-4 text-red-500" />;
        case "created":
          return <Clock className="h-4 w-4 text-yellow-500" />;
        default:
          return <Info className="h-4 w-4 text-muted-foreground" />;
      }
    case "client":
      return <Users className="h-4 w-4 text-purple-500" />;
    case "system":
      return <Info className="h-4 w-4 text-gray-500" />;
    default:
      return <Info className="h-4 w-4 text-muted-foreground" />;
  }
};

const renderDescriptionWithLink = (activity: Activity) => {
  if (activity.linkedEntityType === "shipment" && activity.linkedEntityId) {
    const trackingIdMatch = activity.description.match(/TRK\d+/);
    if (trackingIdMatch) {
      const trackingId = trackingIdMatch[0];
      const parts = activity.description.split(trackingId);
      return (
        <>
          {parts[0]}
          <Link to={`/shipments/${activity.linkedEntityId}`} className="text-blue-600 hover:underline font-semibold">
            {trackingId}
          </Link>
          {parts[1]}
        </>
      );
    }
  }
  // For client activities, we could also add a link if needed
  // if (activity.linkedEntityType === "client" && activity.linkedEntityId) {
  //   const clientNameMatch = activity.description.match(/'([^']+)'/); // Example regex to find name in quotes
  //   if (clientNameMatch) {
  //     const clientName = clientNameMatch[1];
  //     const parts = activity.description.split(`'${clientName}'`);
  //     return (
  //       <>
  //         {parts[0]}
  //         <Link to={`/clients/${activity.linkedEntityId}`} className="text-purple-600 hover:underline font-semibold">
  //           '{clientName}'
  //         </Link>
  //         {parts[1]}
  //       </>
  //     );
  //   }
  // }
  return activity.description;
};

export const ActivityFeed = ({ activities }: ActivityFeedProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {activities.length > 0 ? (
            activities.map((activity) => (
              <li key={activity.id} className="flex items-start space-x-3">
                <div className="mt-1.5">{getActivityIcon(activity)}</div>
                <div>
                  <p className="text-sm">{renderDescriptionWithLink(activity)}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </li>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No recent activity.</p>
          )}
        </ul>
      </CardContent>
    </Card>
  );
};