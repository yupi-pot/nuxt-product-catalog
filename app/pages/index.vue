<template>
  <section class="hero">
    <div class="hero__container">
      <h1 class="hero__title">ТЕСТОВОЕ ЗАДАНИЕ</h1>
      <NuxtLink to="/catalog" class="hero__button">В каталог</NuxtLink>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.hero {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;

  &__container {
    @include container;
    width: 100%;
    padding-top: 32px;
    padding-bottom: 32px;
  }

  &__title {
    font-size: 32px;
    font-weight: $font-weight-medium;
    margin-bottom: 24px;

    @include tablet {
      font-size: 48px;
    }
  }

  &__button {
    display: inline-block;
    padding: 12px 24px;
    background-color: $color-primary;
    color: $color-white;
    font-size: 14px;
    font-weight: $font-weight-medium;
    border-radius: 4px;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.85;
    }
  }
}
</style>
