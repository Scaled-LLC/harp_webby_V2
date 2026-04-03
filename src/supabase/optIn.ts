import { supabase } from './client'
import { config } from '@/config'

interface OptInData {
  url: string
  formData: Record<string, unknown>
  utms?: Record<string, string> | null
  urlParams?: Record<string, string> | null
}

export async function insertOptIn({ url, formData, utms, urlParams }: OptInData) {
  const { error } = await supabase.from('opt_ins').insert({
    url,
    workspace_id: config.workspaceId,
    form_data: formData as any,
    utms: (utms as any) ?? null,
    url_params: (urlParams as any) ?? null,
  })

  if (error) {
    console.error('[Supabase] Failed to insert opt-in:', error.message)
  }
}
