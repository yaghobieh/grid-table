export type Release119Deal = {
  id: number;
  account: string;
  region: string;
  revenue: number;
  margin: number;
};

export type Release119Node = {
  id: string;
  name: string;
  headcount: number;
  folder?: boolean;
};
