import { useQuery } from "@tanstack/react-query";
import { useAppSelector } from "../../../app/store";
import { fetchDemographics } from "../services/fetchDemographics";
import { getDayRangeInTimezone } from "../utils/getDayRangeInTimezone";

export function useDemographics() {
  const selectedSite = useAppSelector((state) => state.selectedSite.item);
  const selectedDate = useAppSelector(
    (state) => state.dashboardDate.selectedDate,
  );
  const selectedSiteId = selectedSite?.siteId ?? selectedSite?.id;
  const siteId = selectedSiteId === undefined ? null : String(selectedSiteId);
  const selected = selectedDate ? new Date(selectedDate) : null;
  const from = selected ? new Date(selected) : null;
  const to = selected ? new Date(selected) : null;

  if (from) {
    from.setHours(0, 0, 0, 0);
  }
  if (to) {
    to.setHours(23, 59, 59, 999);
  }

  const fromUtc = from?.getTime() ?? null;
  const toUtc = to?.getTime() ?? null;
  const enabled =
    siteId !== null && siteId.length > 0 && fromUtc !== null && toUtc !== null;

  const query = useQuery({
    queryKey: ["demographics", siteId, fromUtc, toUtc],
    queryFn: async () => {
      if (
        siteId === null ||
        fromUtc === null ||
        toUtc === null ||
        selected === null
      ) {
        throw new Error("Select a site and date to load demographics.");
      }

      const request = { siteId, fromUtc, toUtc };
      const initialResponse = await fetchDemographics(request);
      const siteLocalRange = getDayRangeInTimezone(
        selected,
        initialResponse.timezone,
      );

      if (
        siteLocalRange.fromUtc === fromUtc &&
        siteLocalRange.toUtc === toUtc
      ) {
        return initialResponse;
      }

      return fetchDemographics({ siteId, ...siteLocalRange });
    },
    enabled,
  });

  return { ...query, canFetch: enabled };
}
