import { supabase } from './client'
import { config } from '@/config'
import { createLogger } from '@/utils/logger'

const log = createLogger('Supabase')

interface OptInData {
  url: string
  formData: Record<string, unknown>
  utms?: Record<string, string> | null
  urlParams?: Record<string, string> | null
}

export async function insertOptIn({ url, formData, utms, urlParams }: OptInData) {
  log.debug('insert_opt_in', { url, hasUtms: !!utms })

  const { error } = await supabase.from('opt_ins').insert({
    url,
    workspace_id: config.workspaceId,
    form_data: formData as any,
    utms: (utms as any) ?? null,
    url_params: (urlParams as any) ?? null,
  })

  if (error) {
    log.error('insert_opt_in_failed', { error: error.message, url })
  } else {
    log.info('insert_opt_in_success', { url })
  }
}
