// Early-access sign-ups for MyPro CRM.
// Rows go to the `crm_early_access_signups` table in the MyPro Market Supabase project
// (insert-only for visitors; view them in the Supabase Table Editor).

import { insertPublicRow } from './supabaseInsert';

export interface CrmSignup {
  full_name: string;
  email: string;
  company_name: string;
  phone: string | null;
  trades: string[];
  team_size: string | null;
  current_tools: string | null;
  biggest_challenge: string | null;
}

export function submitCrmSignup(signup: CrmSignup): Promise<void> {
  return insertPublicRow('crm_early_access_signups', { ...signup, source: 'myproproducts.com/crm' });
}
