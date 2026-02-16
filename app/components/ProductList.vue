<template>
  <section class="product-list">
    <div class="product-list__grid">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>

    <div class="product-list__actions">
      <button
        v-if="hasMore && !isLoading && !error"
        class="product-list__button"
        type="button"
        @click="$emit('load-more')"
      >
        Показать ещё
      </button>

      <p v-if="isLoading" class="product-list__loading">Загрузка...</p>

      <div v-if="error && !isLoading" class="product-list__error">
        <p class="product-list__error-text">
          Произошла ошибка, попробуйте позже
        </p>
        <button
          class="product-list__button"
          type="button"
          @click="$emit('retry')"
        >
          Повторить
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Product } from '~/types/product'

defineProps<{
  products: Product[]
  hasMore: boolean
  isLoading: boolean
  error: boolean
}>()

defineEmits<{
  'load-more': []
  retry: []
}>()
</script>

<style lang="scss" scoped>
.product-list {
  &__grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;

    @include tablet {
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }
  }

  &__actions {
    display: flex;
    justify-content: center;
    margin-top: 32px;
  }

  &__button {
    padding: 12px 32px;
    border: 1px solid $color-black;
    font-size: 14px;
    font-weight: $font-weight-regular;
    transition: background-color 0.2s, color 0.2s;

    &:hover {
      background-color: $color-black;
      color: $color-white;
    }
  }

  &__loading {
    font-size: 14px;
    opacity: 0.7;
  }

  &__error {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }

  &__error-text {
    font-size: 14px;
    opacity: 0.7;
  }
}
</style>
