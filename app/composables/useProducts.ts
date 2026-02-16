import type { Product, ProductsResponse } from '~/types/product'

const API_URL = 'https://test-task-api.tapir.ws/products'

export const useProducts = () => {
  const products = ref<Product[]>([])
  const currentPage = ref(0)
  const totalPages = ref(1)
  const isLoading = ref(false)
  const error = ref(false)

  const hasMore = computed(() => currentPage.value < totalPages.value)

  const initFromSSR = (data: ProductsResponse) => {
    products.value = data.products
    currentPage.value = data.currentPage
    totalPages.value = data.totalPages
  }

  const fetchNextPage = async () => {
    isLoading.value = true
    error.value = false

    try {
      const data = await $fetch<ProductsResponse>(API_URL, {
        params: { page: currentPage.value + 1 },
      })

      products.value.push(...data.products)
      currentPage.value = data.currentPage
      totalPages.value = data.totalPages
    } catch {
      error.value = true
    } finally {
      isLoading.value = false
    }
  }

  const loadMore = () => {
    if (hasMore.value && !isLoading.value) {
      fetchNextPage()
    }
  }

  const retry = () => {
    fetchNextPage()
  }

  return {
    products,
    isLoading,
    error,
    hasMore,
    loadMore,
    retry,
    initFromSSR,
  }
}
