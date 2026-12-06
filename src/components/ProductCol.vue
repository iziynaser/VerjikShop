
<template>
  <div class="product-col">
    <div class="title-product">
      <h3>کتاب</h3>

      <button>
        <router-link to="/books">
          مشاهده همه کتاب ها
        </router-link>
      </button>
    </div>

    <div class="show-book-product">
      <Swiper
        class="swiper"
        dir="rtl"
        :modules="modules"
        :slides-per-view="5"
        :space-between="12"
        :navigation="true"
        :breakpoints="breakpoints"
      >
        <SwiperSlide
          v-for="book in BookCol"
          :key="book.id"
        >
          <router-link :to="`/book/${book.id}`">
            <div class="card-col-1">
              <img :src="book.img" :alt="book.name" />

              <p class="p-title">
                {{ book.name }}
              </p>

              <p class="p-price">
                {{ Number(book.finalOffer).toLocaleString('fa-IR') }}
                تومان
              </p>
            </div>
          </router-link>
        </SwiperSlide>
      </Swiper>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'

import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'

export default {
  name: 'ProductCol',

  components: {
    Swiper,
    SwiperSlide
  },

  data() {
    return {
      modules: [Navigation],

      breakpoints: {
        320: {
          slidesPerView: 1
        },
        480: {
          slidesPerView: 2
        },
        768: {
          slidesPerView: 3
        },
        1024: {
          slidesPerView: 4
        },
        1200: {
          slidesPerView: 5
        }
      }
    }
  },

  computed: {
    ...mapState(['BookCol'])
  }
}
</script>

<style scoped>
.swiper {
  height: 400px;
  width: 100%;
}

:deep(.swiper-slide) {
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  font-weight: bold;
  font-size: 14px;
  background-color: #fff;
  border-radius: 10px;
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
  font-family: 'iranSans';
  border: none;
  border-radius: 8px;
  background-color: #333;
  color: #fff;
  cursor: pointer;
}

.product-col .title-product button a {
  color: #fff;
}

.product-col .show-book-product {
  width: 100%;
  overflow: hidden;
}

a {
  text-decoration: none;
  color: #333;
}

a:hover {
  color: #ef394e;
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
  padding: 2rem 1rem;
  width: 100%;
}

.product-col .show-book-product .card-col-1:hover {
  box-shadow: 0 2px 6px 0 rgba(51, 73, 94, 30%);
  transform: translate(-3px, -3px);
}

.product-col .show-book-product .card-col-1 img {
  width: 150px;
  height: 150px;
  object-fit: contain;
  border-radius: 8px 8px 0 0;
}

.product-col .show-book-product .card-col-1 .p-title {
  margin: 0.5rem 0;
  padding: 0.7rem;
  font-size: 10px;
}

.product-col .show-book-product div .p-price {
  padding: 0 0 1.4rem 0;
  margin: 1rem;
}

:deep(.swiper-button-next),
:deep(.swiper-button-prev) {
  background-color: #fff;
  padding: 2.5rem 1rem;
  color: #333;
  border-radius: 5px;
  box-shadow: 1px 1px 10px rgba(0, 0, 0, 30%);
}

:deep(.swiper-button-next::after),
:deep(.swiper-button-prev::after) {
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

  .product-col .title-product h3 {
    margin: 1rem 0;
  }
}

@media (max-width: 480px) {
  .swiper {
    height: 350px;
  }
}
</style>
