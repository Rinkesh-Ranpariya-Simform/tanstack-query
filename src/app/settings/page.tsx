"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  Settings,
  RefreshCw,
  Trash2,
  Wifi,
  WifiOff,
  Database,
  Activity,
  Clock,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { SectionHeader } from "@/components/shared/SectionHeader";

export default function SettingsPage() {
  const queryClient = useQueryClient();
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== "undefined" ? navigator.onLine : true,
  );
  const [refetchOnFocus, setRefetchOnFocus] = useState(false);

  const queryCache = queryClient.getQueryCache();
  const allQueries = queryCache.getAll();
  const activeQueries = allQueries.filter((q) => q.isActive());
  const staleQueries = allQueries.filter((q) => q.isStale());
  const inactiveQueries = allQueries.filter((q) => !q.isActive());

  const handleInvalidateAll = () => {
    queryClient.invalidateQueries();
  };

  const handleClearCache = () => {
    queryClient.clear();
  };

  const handleRefetchAll = () => {
    queryClient.refetchQueries();
  };

  const handleRemoveInactive = () => {
    queryClient.removeQueries({ type: "inactive" });
  };

  const handleResetAll = () => {
    queryClient.resetQueries();
  };

  const toggleOnlineStatus = () => {
    const newStatus = !isOnline;
    setIsOnline(newStatus);
    // Simulate offline/online
    if (!newStatus) {
      window.dispatchEvent(new Event("offline"));
    } else {
      window.dispatchEvent(new Event("online"));
    }
  };

  const toggleRefetchOnFocus = () => {
    const newValue = !refetchOnFocus;
    setRefetchOnFocus(newValue);
    queryClient.setDefaultOptions({
      queries: {
        refetchOnWindowFocus: newValue,
      },
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Query Playground</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Inspect, manipulate, and learn about TanStack Query cache
        </p>
      </div>

      {/* Cache Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <Database className="h-8 w-8 text-blue-500" />
            <div>
              <p className="text-2xl font-bold">{allQueries.length}</p>
              <p className="text-xs text-muted-foreground">Total Queries</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <Activity className="h-8 w-8 text-green-500" />
            <div>
              <p className="text-2xl font-bold">{activeQueries.length}</p>
              <p className="text-xs text-muted-foreground">Active</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <Clock className="h-8 w-8 text-yellow-500" />
            <div>
              <p className="text-2xl font-bold">{staleQueries.length}</p>
              <p className="text-xs text-muted-foreground">Stale</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <Zap className="h-8 w-8 text-purple-500" />
            <div>
              <p className="text-2xl font-bold">{inactiveQueries.length}</p>
              <p className="text-xs text-muted-foreground">Inactive</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Cache Actions
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button onClick={handleInvalidateAll} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Invalidate All
          </Button>
          <Button onClick={handleRefetchAll} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refetch All
          </Button>
          <Button onClick={handleRemoveInactive} variant="outline" size="sm">
            <Trash2 className="h-4 w-4 mr-2" />
            Remove Inactive
          </Button>
          <Button onClick={handleResetAll} variant="outline" size="sm">
            <Trash2 className="h-4 w-4 mr-2" />
            Reset All
          </Button>
          <Button onClick={handleClearCache} variant="destructive" size="sm">
            <Trash2 className="h-4 w-4 mr-2" />
            Clear Cache
          </Button>
        </CardContent>
      </Card>

      {/* Settings Toggles */}
      <Card>
        <CardHeader>
          <CardTitle>Query Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {isOnline ? (
                <Wifi className="h-4 w-4 text-green-500" />
              ) : (
                <WifiOff className="h-4 w-4 text-red-500" />
              )}
              <span className="text-sm font-medium">Network Status</span>
              <Badge variant={isOnline ? "default" : "destructive"}>
                {isOnline ? "Online" : "Offline"}
              </Badge>
            </div>
            <Switch checked={isOnline} onCheckedChange={toggleOnlineStatus} />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4" />
              <span className="text-sm font-medium">
                Refetch on Window Focus
              </span>
            </div>
            <Switch
              checked={refetchOnFocus}
              onCheckedChange={toggleRefetchOnFocus}
            />
          </div>
        </CardContent>
      </Card>

      {/* Query Cache Inspector */}
      <section>
        <SectionHeader title="Cache Inspector" />
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {allQueries.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">
              No queries in cache. Navigate to other pages first.
            </p>
          ) : (
            allQueries.map((query) => (
              <div
                key={query.queryHash}
                className="flex items-center justify-between p-3 rounded-lg border text-sm"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`h-2 w-2 rounded-full shrink-0 ${
                      query.isActive()
                        ? "bg-green-500"
                        : query.isStale()
                          ? "bg-yellow-500"
                          : "bg-gray-400"
                    }`}
                  />
                  <span className="font-mono text-xs truncate">
                    {query.queryHash}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="outline" className="text-xs">
                    {query.state.status}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      queryClient.invalidateQueries({
                        queryKey: query.queryKey,
                      })
                    }
                  >
                    <RefreshCw className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      queryClient.removeQueries({
                        queryKey: query.queryKey,
                      })
                    }
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
