export type AppRole = "super_admin" | "tenant_admin" | "tenant_user";
export type RecordStatus = "active" | "inactive";

export type Profile = {
  id: string;
  full_name: string | null;
  email: string | null;
  global_role: AppRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type Tenant = {
  id: string;
  name: string;
  slug: string;
  legal_name: string | null;
  document_number: string | null;
  email: string | null;
  phone: string | null;
  status: RecordStatus;
  created_at: string;
  updated_at: string;
};

export type TenantMember = {
  id: string;
  tenant_id: string;
  user_id: string;
  role: AppRole;
  status: RecordStatus;
  created_at: string;
  updated_at: string;
};

export type Company = {
  id: string;
  tenant_id: string;
  name: string;
  legal_name: string | null;
  document_number: string | null;
  email: string | null;
  phone: string | null;
  city: string | null;
  state: string | null;
  notes: string | null;
  status: RecordStatus;
  created_at: string;
  updated_at: string;
};