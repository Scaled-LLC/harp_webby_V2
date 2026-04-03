#!/bin/bash
supabase gen types typescript --project-id ulsrfseshjkmttxoltjx --schema scaled_landings > supabase/types.ts \
  && bunx prettier --write .