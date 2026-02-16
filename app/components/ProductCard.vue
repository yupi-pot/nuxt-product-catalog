<template>
  <a href="#" class="product-card">
    <div class="product-card__image-wrapper">
      <img
        :src="product.image"
        :alt="product.name"
        class="product-card__image"
        loading="lazy"
      />
      <button
        class="product-card__favorite"
        :class="{ 'product-card__favorite--active': isFavorite }"
        type="button"
        aria-label="Добавить в избранное"
        @click.prevent="toggleFavorite"
      >
        <svg
          width="16"
          height="15"
          viewBox="0 0 16 15"
          xmlns="http://www.w3.org/2000/svg"
          class="product-card__favorite-icon"
        >
          <path
            d="M8 14.5L6.95833 13.5625C5.56944 12.3264 4.42361 11.2674 3.52083 10.3854C2.61806 9.50347 1.90625 8.71875 1.38542 8.03125C0.864583 7.34375 0.503472 6.71528 0.302083 6.14583C0.100694 5.57639 0 4.99306 0 4.39583C0 3.15972 0.423611 2.11806 1.27083 1.27083C2.11806 0.423611 3.15972 0 4.39583 0C5.07639 0 5.73611 0.145833 6.375 0.4375C7.01389 0.729167 7.55556 1.13889 8 1.66667C8.44444 1.13889 8.98611 0.729167 9.625 0.4375C10.2639 0.145833 10.9236 0 11.6042 0C12.8403 0 13.8819 0.423611 14.7292 1.27083C15.5764 2.11806 16 3.15972 16 4.39583C16 4.99306 15.9028 5.56944 15.7083 6.125C15.5139 6.68056 15.1562 7.29861 14.6354 7.97917C14.1146 8.65972 13.3993 9.44792 12.4896 10.3438C11.5799 11.2396 10.4167 12.3264 9 13.6042L8 14.5Z"
          />
        </svg>
      </button>
    </div>

    <div class="product-card__info">
      <div class="product-card__prices">
        <span class="product-card__price">
          {{ formatPrice(product.price) }} ₽
        </span>
        <span class="product-card__price-old">
          {{ formatPrice(halfPrice) }} ₽ x2
        </span>
      </div>
      <p class="product-card__name">{{ product.name }}</p>
    </div>
  </a>
</template>

<script setup lang="ts">
import type { Product } from '~/types/product'

const props = defineProps<{
  product: Product
}>()

const isFavorite = ref(false)

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
}

const halfPrice = computed(() => Math.ceil(props.product.price / 2))

const formatPrice = (price: number): string => {
  return price.toLocaleString('ru-RU')
}
</script>

<style lang="scss" scoped>
.product-card {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;

  &__image-wrapper {
    position: relative;
    aspect-ratio: 1;
    overflow: hidden;
    margin-bottom: 8px;
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__favorite {
    position: absolute;
    top: 8px;
    right: 8px;
    padding: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.2s;

    &:hover {
      transform: scale(1.2);
    }

    &--active {
      animation: favorite-pulse 0.4s ease;
    }

    &--active &-icon {
      fill: $color-primary;
      stroke: $color-primary;
    }
  }

  &__favorite-icon {
    fill: transparent;
    stroke: $color-black;
    stroke-width: 1;
    transition: fill 0.3s, stroke 0.3s;
  }

  @keyframes favorite-pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.35); }
    100% { transform: scale(1); }
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__prices {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__price {
    font-size: 14px;
    font-weight: $font-weight-medium;
  }

  &__price-old {
    font-size: 11px;
    font-weight: $font-weight-medium;
    background-color: $color-black;
    color: $color-white;
    padding: 2px 6px;
    text-decoration: line-through;
  }

  &__name {
    font-size: 12px;
    font-weight: $font-weight-regular;
    opacity: 0.7;
  }
}
</style>
