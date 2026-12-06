
<template>
  <section class="signup-page">
    <div class="signup-card">
      <div>
        <router-link to="/">
          <h1 class="signup-title">EchShopy</h1>
        </router-link>
      </div>

      <div class="signup-content">
        <h4>ثبت نام</h4>

        <div class="signup-form-content">
          <label for="UserName">نام</label>
          <input
            type="text"
            id="UserName"
            v-model="user.name"
          />
        </div>

        <div class="signup-form-content">
          <label for="UserEmail">ایمیل</label>
          <input
            type="email"
            id="UserEmail"
            v-model="user.email"
          />
        </div>

        <div class="signup-form-content">
          <label for="UserPassword">پسوورد</label>
          <input
            type="password"
            id="UserPassword"
            v-model="user.pass"
          />
        </div>

        <div class="signup-form-content">
          <button @click="signup()">تکمیل ثبت نام</button>
        </div>

        <div class="for-signup">
          <p>
            برای ورود
            <router-link to="/login">اینجا</router-link>
            کلیک کنید
          </p>
        </div>

        <div class="for-terms">
          <p>
            با ورود و یا ثبت نام در سایت شما شرایط و قوانین استفاده از سرویس های
و قوانین حریم خصوصی ان را می پذیرید.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { mapActions } from "vuex";
import { useVuelidate } from "@vuelidate/core";
import {
  required,
  email,
  minLength,
} from "@vuelidate/validators";

export default {
  name: "Signup",

  setup() {
    return {
      v$: useVuelidate(),
    };
  },

  data() {
    return {
      user: {
        name: "",
        email: "",
        pass: "",
      },
    };
  },

  validations() {
    return {
      user: {
        name: {
          required,
          minLength: minLength(4),
        },

        email: {
          required,
          email,
          minLength: minLength(4),
        },

        pass: {
          required,
          minLength: minLength(4),
        },
      },
    };
  },

  methods: {
    ...mapActions(["signUp"]),

    async signup() {
      const isValid = await this.v$.$validate();

      if (!isValid) {
        this.$swal({
          icon: "error",
          title: "لطفا اطلاعات را به درستی وارد نمایید",
          showConfirmButton: false,
          timer: 1000,
        });

        return;
      }

      this.signUp(this.user);
    },
  },
};
</script>
