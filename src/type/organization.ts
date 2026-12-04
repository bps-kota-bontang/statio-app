export type Organization = {
  id: string;
  name: string;
  table_count?: number;
};

export type CreateOrganizationRequest = {
  name: string;
};

export type UpdateOrganizationRequest = {
  name: string;
};
