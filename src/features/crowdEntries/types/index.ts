export type CrowdEntry = {
  id: number | string;
  personName: string;
  gender: string;
  entryUtc: string | number | null;
  exitUtc: string | number | null;
  dwellMinutes: number | string | null;
};

export type CrowdEntriesRequest = {
  siteId: string;
  fromUtc: number;
  toUtc: number;
  pageSize: number;
  pageNumber: number;
};

export type CrowdEntriesResponse = {
  records: CrowdEntry[];
  totalPages: number;
  totalCount: number;
};

export type PageItem = number | "ellipsis";

export type DateRangeState = {
  fromDate: string | null;
  toDate: string | null;
};
