
<template>
  <section class="login-page">
    <div class="login-card">
      <div>
        <router-link to="/">
          <h1 class="login-title">EchShopy</h1>
        </router-link>
      </div>

      <div class="login-content">
        <h4>ورود</h4>

        <div class="login-form-content">
          <label for="LoginEmail">ایمیل</label>
          <input
            type="email"
            id="LoginEmail"
            v-model="user.email"
          />
        </div>

        <div class="login-form-content">
          <label for="LoginPassword">پسوورد</label>
          <input
            type="password"
            id="LoginPassword"
            v-model="user.pass"
          />
        </div>

        <div class="login-form-content">
          <button @click="login()">ورود به</button>
        </div>

        <div class="for-signup">
          <p>
            برای ثبت نام
            <router-link to="/signup">اینجا</router-link>
            کلیک کنید
          </p>

          <router-link to="/forgotpassword">
            <p>رمز عبور خود را فراموش کرده اید؟</p>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { mapActions } from "vuex";
import { useVuelidate } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import sha from "sha.js";

export default {
  name: "Login",

  setup() {
    return {
      v$: useVuelidate(),
    };
  },

  data() {
    return {
      user: {
        email: "",
        pass: "",
      },
    };
  },

  validations() {
    return {
      user: {
        email: {
          required,
        },
        pass: {
          required,
        },
      },
    };
  },

  beforeMount() {
    const savedUser = localStorage.getItem("userAuth");

    if (savedUser) {
      try {
        const auth = JSON.parse(savedUser);

        if (auth.auth) {
          this.$router.push("/");
        }
      } catch (error) {
        console.error("Invalid userAuth data:", error);
      }
    }
  },

  mounted() {
    document.body.style.opacity = "1";
  },

  methods: {
    ...mapActions(["Login"]),

    async login() {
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

      const savedUser = localStorage.getItem("userAuth");

      if (!savedUser) {
        this.$swal({
          icon: "error",
          title: "کاربر یافت نشد",
          showConfirmButton: false,
          timer: 1000,
        });
        return;
      }

      let getUser;

      try {
        getUser = JSON.parse(savedUser);
      } catch (error) {
        this.$swal({
          icon: "error",
          title: "اطلاعات کاربر نامعتبر است",
          showConfirmButton: false,
          timer: 1000,
        });
        return;
      }

      const hashedPassword = sha("sha256")
        .update(this.user.pass)
        .digest("hex");

      if (
        getUser.email !== this.user.email ||
        getUser.token !== hashedPassword
      ) {
        this.$swal({
          icon: "error",
          title: "لطفا اطلاعات را به درستی وارد نمایید",
          showConfirmButton: false,
          timer: 1000,
        });
        return;
      }

      this.Login(this.user);
    },
  },
};
</script>
