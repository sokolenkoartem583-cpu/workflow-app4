export const useRequests = () => {
  const route = useRoute()
  const router = useRouter()

  const { data: requests, pending, error, refresh } = useFetch('/api/requests', {
    query: computed(() => ({
      status: route.query.status || 'all',
      search: route.query.search || ''
    }))
  })

  const updateQuery = (key: string, value: string) => {
    router.push({ query: { ...route.query, [key]: value } })
  }

  return { requests, pending, error, refresh, updateQuery }
}