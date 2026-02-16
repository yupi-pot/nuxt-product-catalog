<template>
  <section class="catalog">
    <div class="catalog__container">
      <h1 class="catalog__title">КАТАЛОГ</h1>

      <ProductList
        :products="products"
        :has-more="hasMore"
        :is-loading="isLoading"
        :error="error"
        @load-more="loadMore"
        @retry="retry"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ProductsResponse } from '~/types/product'

const { products, isLoading, error, hasMore, loadMore, retry, initFromSSR } =
  useProducts()

const { data } = await useFetch<ProductsResponse>(
  'https://test-task-api.tapir.ws/products',
  {
    params: { page: 1 },
  },
)

if (data.value) {
  initFromSSR(data.value)
}
</script>

<style lang="scss" scoped>
.catalog {
  padding: 32px 0 48px;

  &__container {
    @include container;
  }

  &__title {
    font-size: 24px;
    font-weight: $font-weight-medium;
    text-align: center;
    margin-bottom: 32px;

    @include tablet {
      font-size: 32px;
    }
  }
}
</style>
