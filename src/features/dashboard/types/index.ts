export type DemographicsRequest = {
  siteId: string;
  fromUtc: number;
  toUtc: number;
};

export type DemographicsBucket = {
  utc: number;
  local: string;
  male: number;
  female: number;
};

export type DemographicsResponse = {
  siteId: string;
  fromUtc: number;
  toUtc: number;
  timezone: string;
  buckets: DemographicsBucket[];
};

export type DemographicsAnalysisProps = {
  buckets: DemographicsBucket[];
  statusMessage: string | null;
  isError: boolean;
};

export type OccupancyRequest = {
  siteId: string;
  fromUtc: number;
  toUtc: number;
};

export type OccupancyBucket = {
  utc: number;
  local: string;
  avg: number;
};

export type OccupancyResponse = {
  siteId: string;
  fromUtc: number;
  toUtc: number;
  timezone: string;
  buckets: OccupancyBucket[];
};

export type FootfallRequest = {
  siteId: string;
  fromUtc: number;
  toUtc: number;
};

export type FootfallResponse = {
  siteId: string;
  fromUtc: number;
  toUtc: number;
  footfall: number;
};

export type DwellRequest = {
  siteId: string;
  fromUtc: number;
  toUtc: number;
};

export type DwellResponse = {
  siteId: string;
  fromUtc: number;
  toUtc: number;
  avgDwellMinutes: number;
  dwellRecords: number;
};

export type MetricProps = {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral" | string;
  className?: string;
};

export type Trend = MetricProps["trend"];

export type LiveOccupancyState = {
  siteId: string | null;
  occupancy: number | null;
  error: string | null;
  isStarting: boolean;
};
