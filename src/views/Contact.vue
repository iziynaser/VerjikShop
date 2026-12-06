<template>
  <div>
    <Header />
    <div class="contact-container">
      <div class="callHShopy">
        <h4 class="callHShopyTitle"> تماس با ما</h4>
        <div class="beforeCall">
          <p>
            لطفاً پیش از ارسال ایمیل یا تماس تلفنی، ابتدا پرسش‌های متداول را مشاهده کنید.
          </p>
          <button>پرسش های متداول</button>
        </div>
        <div class="callForm">
          <p>
            برای پیگیری یا سوال درباره سفارش و ارسال پیام بهتر است از فرم زیر استفاده
            کنید.
          </p>
          <div class="callFormGp">
            <div>
              <label>موضوع</label>
              <select>
                <option value>-- انتخاب موضوع --</option>
                <option value>پیشنهاد</option>
                <option value>انتقاد یا شکایت</option>
                <option value>خدمات پس از فروش</option>
                <option value>استعلام گارانتی</option>
              </select>
            </div>
            <div>
              <label>نام و نام خانوادگی</label>
              <input type="text" name="" id="" />
            </div>
          </div>
          <div class="callFormGp">
            <div>
              <label>ایمیل</label>
              <input type="text" name="" id="" />
            </div>
            <div>
              <label>تلفن تماس</label>
              <input type="text" name="" id="" />
            </div>
          </div>
          <div class="textarea">
            <div>
              <label>متن پیام</label>
              <textarea name="" id="" cols="30" rows="10"></textarea>
            </div>
          </div>
          <div class="buttonCall">
            <button>ثبت و ارسال</button>
          </div>
        </div>
      </div>
      <div class="callHShopy">
        <h4 class="callHShopyTitle">تعطیلات</h4>
        <div class="beforeCall">
          <p>
روزهایی که به دلیل تعطیلات رسمی نمی توانیم امکان پاسخگویی ، سرویس دهی و خدماتی داشته باشیم . تقویم تعطیلات به شکل زیر است

          </p>
        </div>
        <div class="cardForm">
          <div class="cardFormFirst">
            <div>
              <p>13</p>
              <p>فروردین</p>
              <p>روز طبیعت</p>
            </div>
            <div>
              <p>14</p>
              <p>خرداد</p>
              <p>رحلت امام خمینی (ره)</p>
            </div>
            <div>
              <p>27</p>
              <p>مرداد</p>
              <p>تاسوعا</p>
            </div>
            <div>
              <p>28</p>
              <p>مرداد</p>
              <p>عاشورا</p>
            </div>
          </div>
          <div class="cardFormSecond">
            <div>
              <p>5</p>
              <p>مهر</p>
              <p>اربعین حسینی</p>
            </div>
            <div>
              <p>13</p>
              <p>مهر</p>
              <p>رحلت حضرت رسول اکرم</p>
            </div>
            <div>
              <p>22</p>
              <p>بهمن</p>
              <p>سالگرد پیروزی انقلاب اسلامی</p>
            </div>
          </div>
        </div>
      </div>
      <!-- New One -->
      <div class="callHShopy">
        <h4 class="callHShopyTitle">اطلاعات</h4>
        <div class="callContent">
          <div class="callContentInformation">
            <div>
              <h4>دفتر مرکزی</h4>
              <p>
               ورجیک در حال حاضر در مرحله توسعه و آماده‌سازی نسخه‌های اولیه است و نشانی دفتر یا مرکز مراجعه حضوری برای آن اعلام نشده است. لطفاً پیش از مراجعه حضوری، از طریق راه‌های ارتباطی رسمی پروژه هماهنگ کنید.
              </p>
            </div>
            <div>
              <h4>مراکز امور مشتریان</h4>
              <ul>
                <li>
                  <p>
              امور مشتریان 1
                  </p>
                </li>
                <li>
                  <p>
                    امور مشتریان 2
                  </p>
                </li>
                <li>
                  <p>
                      امور مشتریان 3
                  </p>
                </li>
              </ul>
            </div>
            <div>
              <h4>خدمات پس از فروش</h4>
              <p>
                خدمات پس از فروش
              </p>
            </div>
          </div>
          <div class="callContentImage">
            <img src="../assets/images/contact/contact-us-img.png" alt="" />
          </div>
        </div>
        <div class="myInformationWebsite">
          <ul>
            <li>
              <i class="fas fa-phone"></i>
              <p>تلفن تماس و فکس ۰۰۰۰ - ۰۲۱</p>
            </li>
            <li>
              <i class="fas fa-envelope"></i>
              <p>ایمیل سازمانی matnebaz@gmail.com</p>
            </li>
            <li>
              <i class="far fa-clock"></i>
              <p>پاسخگویی ۲۴ ساعته و ۷ روز هفته</p>
            </li>
          </ul>
        </div>
        <div class="theEndInfo">
          <p>
وضعیت سرویس‌دهی و پردازش آزمایشی:

با توجه به اینکه سامانه ورجیک در فاز انتشار نسخه‌های اولیه است، پردازش درخواست‌ها و پشتیبانی فنی در روزهای تعطیل رسمی انجام نمی‌شود و پیگیری موارد به اولین روز کاری پس از تعطیلات موکول خواهد شد.
          </p>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script>
export default {
  name: "Contact",
};
</script>
