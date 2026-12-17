import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAppSelector } from "../../../app/store";
import { useSocket } from "../../../app/providers/socketContext";
import { formatHourLabel } from "../../../shared/utils/convertDateIntoTime";
import { fetchOccupancy } from "../services/fetchOccupancy";
import type { LiveOccupancyState } from "../types";
import { readOccupancy } from "../utils/readOccupancy";

const LIVE_OCCUPANCY_EVENT = "live_occupancy";

export function useLiveOccupancy() {
  const socket = useSocket();
  const selectedSite = useAppSelector((state) => state.selectedSite.item);
  const selectedSiteId = selectedSite?.siteId ?? selectedSite?.id;
  const siteId = selectedSiteId === undefined ? null : String(selectedSiteId);
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  yesterday.setHours(0, 0, 0, 0);
  const yesterdayStart = yesterday.getTime();
  const yesterdayEnd = new Date(yesterday);
  yesterdayEnd.setHours(23, 59, 59, 999);
  const comparisonQuery = useQuery({
    queryKey: ["live-occupancy-comparison", siteId, yesterdayStart],
    queryFn: () => {
      if (siteId === null) {
        throw new Error("Select a site to compare live occupancy.");
      }

      return fetchOccupancy({
        siteId,
        fromUtc: yesterdayStart,
        toUtc: yesterdayEnd.getTime(),
      });
    },
    enabled: siteId !== null && siteId.length > 0,
  });
  const [liveState, setLiveState] = useState<LiveOccupancyState>({
    siteId: null,
    occupancy: null,
    error: null,
    isStarting: false,
  });

  useEffect(() => {
    if (!siteId) {
      return;
    }

    let active = true;
    const request = { sitesId: [siteId] };
    const updateLiveState = (update: Partial<LiveOccupancyState>) => {
      if (!active) {
        return;
      }

      setLiveState((current) => ({
        siteId,
        occupancy: current.siteId === siteId ? current.occupancy : null,
        error: current.siteId === siteId ? current.error : null,
        isStarting: current.siteId === siteId ? current.isStarting : true,
        ...update,
      }));
    };

    const handleOccupancy = (payload: unknown) => {
      const nextOccupancy = readOccupancy(payload);
      if (nextOccupancy === null) {
        updateLiveState({
          error: "Received an invalid live occupancy update.",
        });
        return;
      }

      updateLiveState({ occupancy: nextOccupancy, error: null });
    };

    const emitSubscription = () => {
      if (active) {
        updateLiveState({ error: null });
        socket.emit(LIVE_OCCUPANCY_EVENT, request);
      }
    };

    const handleConnectError = (connectionError: Error) => {
      updateLiveState({
        error:
          connectionError.message || "Unable to connect to live occupancy.",
      });
    };

    socket.on(LIVE_OCCUPANCY_EVENT, handleOccupancy);
    socket.on("connect", emitSubscription);
    socket.on("connect_error", handleConnectError);

    if (!socket.connected) {
      socket.connect();
    }

    return () => {
      active = false;
      socket.off(LIVE_OCCUPANCY_EVENT, handleOccupancy);
      socket.off("connect", emitSubscription);
      socket.off("connect_error", handleConnectError);
    };
  }, [siteId, socket]);

  const isCurrentSite = liveState.siteId === siteId;
  const currentHourLabel = `${now.getHours()}:00`;
  const previousOccupancy = comparisonQuery.data?.buckets.find(
    (bucket) => formatHourLabel(bucket.local) === currentHourLabel,
  )?.avg;
  const currentOccupancy = isCurrentSite ? liveState.occupancy : null;
  const percentageChange =
    currentOccupancy !== null &&
    previousOccupancy !== undefined &&
    (previousOccupancy > 0 || currentOccupancy === 0)
      ? previousOccupancy === 0
        ? 0
        : ((currentOccupancy - previousOccupancy) / previousOccupancy) * 100
      : null;

  return {
    occupancy: isCurrentSite ? liveState.occupancy : null,
    error: isCurrentSite ? liveState.error : null,
    isStarting: Boolean(siteId) && (!isCurrentSite || liveState.isStarting),
    hasSite: Boolean(siteId),
    comparisonQuery,
    percentageChange,
    hasPreviousOccupancy: previousOccupancy !== undefined,
  };
}
