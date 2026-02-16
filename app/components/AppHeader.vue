<template>
  <header class="header">
    <div class="header__container">
      <NuxtLink to="/" class="header__logo">
        <img src="~/assets/img/logo.svg" alt="Logo" width="42" height="42" />
      </NuxtLink>

      <nav class="header__nav">
        <a href="#" class="header__nav-link">Мужчинам</a>
        <a href="#" class="header__nav-link">Женщинам</a>
        <NuxtLink to="/catalog" class="header__nav-link">Каталог</NuxtLink>
        <a href="#" class="header__nav-link">Доставка</a>
        <a href="#" class="header__nav-link">Блог</a>
        <a href="#" class="header__nav-link">О нас</a>
      </nav>

      <button class="header__burger" type="button" aria-label="Меню">
        <img src="~/assets/img/menu.svg" alt="" width="17" height="12" />
      </button>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.header {
  &__container {
    @include container;
    display: flex;
    align-items: center;
    padding-top: 16px;
    padding-bottom: 16px;
  }

  &__logo {
    flex-shrink: 0;
  }

  &__nav {
    display: none;
    gap: 0;
    margin: 0 auto;
    background-color: $color-gray;
    border-radius: 4px;

    @include tablet {
      display: flex;
    }
  }

  &__nav-link {
    font-size: 14px;
    font-weight: $font-weight-regular;
    transition: background-color 0.2s;
    background-color: transparent !important;
    color: inherit !important;
    padding: 8px 16px;

    &:hover {
      background-color: #e8e8e8 !important;
    }
  }

  &__burger {
    display: flex;
    align-items: center;

    @include tablet {
      display: none;
    }
  }
}
</style>
