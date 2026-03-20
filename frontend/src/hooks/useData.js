import { useQuery } from '@tanstack/react-query'
import { destinationsAPI, packagesAPI } from '../utils/api'

// ── Destinations ──────────────────────────────────────────────────────────────
export function useDestinations(params = {}) {
  return useQuery({
    queryKey: ['destinations', params],
    queryFn: () => destinationsAPI.getAll(params).then(r => r.data),
  })
}

export function useDestination(id) {
  return useQuery({
    queryKey: ['destination', id],
    queryFn: () => destinationsAPI.getById(id).then(r => r.data),
    enabled: !!id,
  })
}

// ── Packages ──────────────────────────────────────────────────────────────────
export function usePackages(params = {}) {
  return useQuery({
    queryKey: ['packages', params],
    queryFn: () => packagesAPI.getAll(params).then(r => r.data),
  })
}

export function usePackage(id) {
  return useQuery({
    queryKey: ['package', id],
    queryFn: () => packagesAPI.getById(id).then(r => r.data),
    enabled: !!id,
  })
}
