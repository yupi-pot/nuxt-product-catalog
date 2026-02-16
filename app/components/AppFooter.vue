<template>
  <footer class="footer">
    <div class="footer__container">
      <div class="footer__column">
        <h3 class="footer__title">Каталог</h3>
        <ul class="footer__list">
          <li><a href="#" class="footer__link">Все бренды</a></li>
          <li><a href="#" class="footer__link">Nike</a></li>
          <li><a href="#" class="footer__link">Adidas</a></li>
          <li><a href="#" class="footer__link">Puma</a></li>
          <li><a href="#" class="footer__link">New Balance</a></li>
        </ul>
      </div>

      <div class="footer__column">
        <h3 class="footer__title">Помощь</h3>
        <ul class="footer__list">
          <li><a href="#" class="footer__link">Доставка</a></li>
          <li><a href="#" class="footer__link">Заказ и оплата</a></li>
          <li><a href="#" class="footer__link">Обмен и Возврат</a></li>
          <li><a href="#" class="footer__link">F. A. Q.</a></li>
        </ul>
      </div>

      <div class="footer__column">
        <h3 class="footer__title">Информация</h3>
        <ul class="footer__list">
          <li><a href="#" class="footer__link">Преимущества</a></li>
          <li><a href="#" class="footer__link">Гарантия и безопасность</a></li>
          <li><a href="#" class="footer__link">Индивидуальный заказ</a></li>
          <li><a href="#" class="footer__link">Акции</a></li>
        </ul>
      </div>

      <div class="footer__column">
        <h3 class="footer__title">Компания</h3>
        <ul class="footer__list">
          <li><a href="#" class="footer__link">О нас</a></li>
          <li><a href="#" class="footer__link">Блог</a></li>
          <li><a href="#" class="footer__link">Отзывы</a></li>
          <li><a href="#" class="footer__link">Контакты</a></li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.footer {
  background-color: $color-black;
  color: $color-white;
  padding: 40px 0;
  margin-top: auto;

  &__container {
    @include container;
    display: grid;
    grid-template-columns: 1fr;
    gap: 32px;

    @include tablet {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  &__title {
    font-size: 14px;
    font-weight: $font-weight-medium;
    margin-bottom: 16px;
    opacity: 0.5;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__link {
    font-size: 14px;
    font-weight: $font-weight-regular;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.7;
    }
  }
}
</style>
