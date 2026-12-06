<template>
  <div class="product-col">
    <div class="title-product">
      <h3>موبایل</h3>
      <button type="button">مشاهده همه موبایل</button>
    </div>

    <div class="show-book-product">
      <Swiper
        class="swiper"
        :modules="modules"
        :slides-per-view="swiperOptions.slidesPerView"
        :slides-per-group="swiperOptions.slidesPerGroup"
        :space-between="swiperOptions.spaceBetween"
        :loop="swiperOptions.loop"
        :breakpoints="swiperOptions.breakpoints"
        :navigation="navigation"
      >
        <SwiperSlide
          v-for="(mobile, idx) in MobileCol"
          :key="mobile.id ?? idx"
        >
          <router-link :to="`/mobile/${mobile.id}`">
            <div class="card-col-1">
              <img :src="mobile.img" alt="" />
              <p class="p-title">{{ mobile.name }}</p>
              <p class="p-price">
                {{ Number(mobile.finalOffer).toLocaleString() }} تومان
              </p>
            </div>
          </router-link>
        </SwiperSlide>

        <button
          class="swiper-button-prev"
          type="button"
          aria-label="محصول قبلی"
        ></button>
        <button
          class="swiper-button-next"
          type="button"
          aria-label="محصول بعدی"
        ></button>
      </Swiper>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation } from "swiper/modules";
import { productColSwiperOption } from "../utils/ProductColSwiper";

import "swiper/css";
import "swiper/css/navigation";

export default {
  name: "ProductColThree",

  components: {
    Swiper,
    SwiperSlide,
  },

  data() {
    return {
      modules: [Navigation],
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      swiperOptions: productColSwiperOption,
    };
  },

  computed: {
    ...mapState(["MobileCol"]),
  },
};
</script>

<style scoped>
.swiper {
  height: 400px;
  width: 100%;
}

.swiper-slide {
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  font-weight: bold;
  font-size: 14px;
  background-color: #fff;
  border-radius: 10px;
}

a {
  text-decoration: none;
  color: #333;
}

a:hover {
  color: #ef394e;
}

.product-col {
  max-width: 1300px;
  display: flex;
  flex-direction: column;
  background-color: #fff;
  padding: 1.5rem 1rem;
  margin: 1rem auto;
  border-radius: 10px;
  overflow: hidden;
}

.product-col .title-product {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border-bottom: 1px solid #9999;
}

.product-col .title-product button {
  padding: 0.5rem 2rem;
  font-family: "iranSans";
  border: none;
  border-radius: 8px;
  background-color: #333;
  color: #fff;
  cursor: pointer;
}

.product-col .show-book-product {
  width: 100%;
  overflow: hidden;
}

.product-col .show-book-product .card-col-1 {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  margin: 1.5rem 0.7rem;
  border-radius: 8px;
  transition: all 0.2s ease;
  cursor: pointer;
  padding: 2rem;
}

.product-col .show-book-product .card-col-1:hover {
  box-shadow: 0 2px 6px 0 rgba(51, 73, 94, 0.3);
  transform: translate(-3px, -3px);
}

.product-col .show-book-product .card-col-1 img {
  width: 150px;
  height: 150px;
  border-radius: 8px 8px 0 0;
}

.product-col .show-book-product .card-col-1 .p-title {
  margin: 0.5rem 0;
  padding: 0.7rem;
  font-size: 11px;
}

.product-col .show-book-product .card-col-1 span {
  padding: 0.4rem;
  font-size: 12px;
  background-color: #333;
  color: #fff;
  border-radius: 8px;
  margin: 1rem 0;
}

.product-col .show-book-product div .p-price {
  padding: 0 0 1.4rem;
  margin: 1rem;
}

/* استایل عناصر داخلی Swiper در style scoped */
.show-book-product :deep(.swiper-button-next),
.show-book-product :deep(.swiper-button-prev) {
  background-color: #fff;
  padding: 2.5rem 1rem;
  color: #333;
  border-radius: 5px;
  box-shadow: 1px 1px 10px rgba(0, 0, 0, 0.3);
}

.show-book-product :deep(.swiper-button-next::after),
.show-book-product :deep(.swiper-button-prev::after) {
  font-size: 22px;
}

@media (max-width: 1350px) {
  .product-col {
    width: 100%;
    margin: 0;
  }

  .product-col .title-product {
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .product-col .show-book-product {
    flex-direction: column;
  }

  .product-col .title-product h3 {
    margin: 1rem 0;
  }

  .product-col .show-book-product div img {
    width: 320px;
    height: 220px;
  }
}
</style>
