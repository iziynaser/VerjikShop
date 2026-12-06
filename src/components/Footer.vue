<template>
  <div>
    <section class="footer">
      <div class="f-1">
        <h2>ورجیک</h2>
        <button @click="backToUp()">
          بازگشت به بالا <i class="fas fa-arrow-up"></i>
        </button>
      </div>
      <div class="f-2">
        <span>
         در حال حاضر سامانه ورجیک (Verjik) در فاز توسعه و راه‌اندازی نسخه‌های اولیه قرار دارد. در صورت اتصال درگاه پیامکی، سرشماره‌های رسمی ارسال پیامک وضعیت سفارش‌ها و احراز هویت صرفاً از طریق همین صفحه و مستندات رسمی پروژه اعلام خواهد شد. هرگونه پیامک دریافتی خارج از سرشماره‌های اعلام‌شده فاقد اعتبار است. خواهشمند است در صورت مشاهده موارد مشکوک یا سوءاستفاده از نام پروژه، مراتب را از طریق ایمیل پشتیبانی یا ثبت Issue در گیت‌هاب ورجیک اطلاع دهید.
        </span>
      </div>
      <div class="f-3">
        <div>
          <img src="../assets/images/footer/8f570b58.svg" alt="ExpressComing" />
          <p>امکان تحویل اکسپرس</p>
        </div>
        <div>
          <img src="../assets/images/footer/22414818.svg" alt="Payment Place" />
          <p>امکان پرداخت درب محل</p>
        </div>
        <div>
          <img
            src="../assets/images/footer/a9286d2f.svg"
            alt="SevendayTwentyFourHourse"
          />
          <p>7 روز هفته , 24 ساعته</p>
        </div>
        <div>
          <img src="../assets/images/footer/514926b1.svg" alt="SevendayReback" />
          <p>هفت روز ضمانت بازگشت کالا</p>
        </div>
        <div>
          <img src="../assets/images/footer/fdb293e6.svg" alt="OrginalThings" />
          <p>ضمانت اصل بودن کالا</p>
        </div>
      </div>
      <hr />
      <div class="f-4">
        <div>
          <h3>با ورجیک</h3>
          <ul>
            <li>
              <span> اتاق خبر </span>
            </li>
            <li>
              <span> فروش </span>
            </li>
            <li>
              <span> فرصت های شغلی </span>
            </li>
            <li>
              <span> تماس با ورجیک </span>
            </li>
            <li>
              <span> درباره ورجیک </span>
            </li>
          </ul>
        </div>
        <div>
          <h3>خدمات مشتریان</h3>
          <ul>
            <li>
              <span> پاسخ به پرسش های متداول </span>
            </li>
            <li>
              <span> رویه های بازگرداندن کالا </span>
            </li>
            <li>
              <span> شرایط استفاده </span>
            </li>
            <li>
              <span> حریم خصوصی </span>
            </li>
            <li>
              <span> گزارش باگ </span>
            </li>
          </ul>
        </div>
        <div>
          <h3>راهنمای خرید</h3>
          <ul>
            <li>
              <span> نحوه ثبت سفارش </span>
            </li>
            <li>
              <span> رویه ارسال سفارش </span>
            </li>
            <li>
              <span> شیوه های پرداخت </span>
            </li>
          </ul>
        </div>
        <div>
          <h3>با ما همرا باشید</h3>
          <ul class="s-f">
            <li>
              <i class="fab fa-instagram"></i>
            </li>
            <li>
              <i class="fab fa-twitter"></i>
            </li>
            <li>
              <i class="fab fa-youtube"></i>
            </li>
            <li>
              <i class="fab fa-linkedin"></i>
            </li>
          </ul>
          <h3>از جدیدترین تخفیف ها با خبر شوید</h3>
          <ul>
            <input type="text" placeholder="آدرس ایمیل خود را وارد کنید" />
            <button>ثبت</button>
          </ul>
        </div>
      </div>
      <hr />
      <div class="f-5">
        <div>
          <h3>فروشگاه اینترنتی ورجیک (Verjik) | پلتفرم متن‌باز، شفاف و در حال توسعه</h3>
          <p>
ورجیک (Verjik) یک پلتفرم فروشگاه اینترنتی متن‌باز (Open-Source) است که با هدف ارائه راهکاری مدرن، ماژولار و شفاف برای تجارت الکترونیک در حال توسعه است. این سامانه هم‌اکنون در مرحله آزمایش و استقرار نسخه‌های اولیه قرار دارد و تیم توسعه در تلاش است تا با پیاده‌سازی استانداردهای روز نرم‌افزاری، بستری پایدار و امن را برای مدیریت کالا، سفارش‌ها و ارتباط مستقیم میان خریدار و فروشنده فراهم آورد. شما می‌توانید روند توسعه این پروژه را از طریق مخزن گیت‌هاب دنبال کرده یا در بهبود آن مشارکت داشته باشید.
          </p>
        </div>
        <div>
          <div>
            <img src="../assets/images/footer/236e437c.png" />
          </div>
          <div>
            <img src="../assets/images/footer/6e2d6b38.png" />
          </div>
          <div>
            <img src="../assets/images/footer/logo.png" />
          </div>
        </div>
      </div>
      <hr />
      <div class="f-6">
        <p>فروشگاه اینترنتی verjik</p>
      </div>
    </section>
  </div>
</template>

<script>
import { mapActions } from "vuex";
export default {
  name: "Footer",
  methods: {
    ...mapActions(["backToUp"]),
  },
};
</script>
