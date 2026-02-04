<script setup lang="ts">
import Button from 'primevue/button'
import FloatLabel from 'primevue/floatlabel'
import InputText from 'primevue/inputtext'
import { reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'

import { extractZodErrors, validateZodSchema, type ValidateZodSchemaType } from '~/client-utils/zod'
import gsap from 'gsap'
import { emailZodRule, passwordZodRule } from '~/shared-api-dto/auth.dto'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'

const { t: $t } = useI18n()

const form = reactive({
  email: '',
  password: '',
})
type FormKey = keyof typeof form

const formErrorMsg = reactive<Record<FormKey, string>>({
  email: '',
  password: '',
})

const formValidationRules: Record<FormKey, ValidateZodSchemaType> = {
  email: emailZodRule,
  password: passwordZodRule,
}

const isShowPassword = ref(false)

function validateField(field: FormKey) {
  try {
    validateZodSchema(formValidationRules[field], form[field], { throwError: true })
  } catch (err) {
    const errors = extractZodErrors(err)
    if(errors) {
      errors.forEach((e) => {
        showHint(field, e.message)
      })
    }
  }
}

function showHint(field: FormKey, msg: string) {
  const hintHtmlId = `#${field}-hint`;
  formErrorMsg[field] = msg
  gsap
    .to(hintHtmlId, { bottom: '-50%', duration: 0.3 })
    .play()
}

function hideHint(field: FormKey) {
  const hintHtmlId = `#${field}-hint`;
  gsap
    .to(hintHtmlId, { bottom: '10%', duration: 0.1 })
    .eventCallback('onComplete', () => {
      formErrorMsg[field] = ''
    })
}


</script>

<template>
  <form @submit.prevent
    class="relative sign-in-form w-[360px] h-max flex flex-col gap-[1rem] bg-[--block-bg-color] px-[24px] pt-[16px] pb-[32px]">

    <h2 class="font-300 text-[24px] mx-auto mb-[8px]">{{ $t('Entrance') }}</h2>

    <div class="relative flex flex-col gap-[32px]">
      <div class="relative">
        <FloatLabel class="relative z-10" variant="on">
          <InputText
            id="email-input"
            size="small"
            class="input z-10 py-[10px]! text-[16px]! w-full"
            v-model="form.email"
            variant="filled"
            type="email"
            @focus="() => hideHint('email')"
            @blur="() => validateField('email')"
            autocomplete="username"
            />
          <label for="email-input" class>{{ $t('Email') }}</label>
        </FloatLabel>
        <span id="email-hint" class="text-[13px] text-[--danger-fg]">{{ formErrorMsg.email }}</span>
      </div>

      <div class="relative">
        <FloatLabel class="relative z-10" variant="on">
          <IconField>
            <InputText
              class="input py-[10px]! text-[16px]! w-full"
              id="password-input"
              size="small"
              v-model="form.password"
              variant="filled"
              :type="isShowPassword ? 'text' : 'password'"
              autocomplete="current-password"
              @focus="() => hideHint('password')"
              @blur="() => validateField('password')"
            />
            <InputIcon
              @click="isShowPassword = !isShowPassword"
              class="pi mr-[8px] cursor-pointer scale-[1.4]"
              :class="isShowPassword ? 'pi-eye-slash' : 'pi-eye'"
            />
          </IconField>
          <label for="password-input" class>{{ $t('Password') }}</label>
        </FloatLabel>
        <span id="password-hint" class="text-[13px] text-[--danger-fg]">{{ formErrorMsg.password }}</span>
      </div>
    </div>

    <Button
      class="button py-[2px!] px-[18px]! mt-[24px] ml-auto mr-[24px] text-[14px]!"
      :label="$t('Continue')"
      icon="pi pi-arrow-circle-right"
      icon-pos="right"
      variant="outlined"
    />
  </form>
</template>

<style scoped>
#email-hint {
  position: absolute;
  width: max-content;
  left: 40%;
  bottom: 10%;
}

#password-hint {
  position: absolute;
  width: max-content;
  left: 40%;
  bottom: 10%;
}

.sign-in-form {
  border-radius: 12px;
  box-shadow: var(--shadow-5);
  transition: box-shadow ease 0.6s;
}

.sign-in-form:hover {
  box-shadow: var(--shadow-3);
  transition: box-shadow ease 0.6s;
}

.input {
  box-shadow: var(--shadow-2);
  transition: box-shadow ease 0.6s;
}

.input:hover {
  box-shadow: var(--shadow-1);
  transition: box-shadow ease 0.6s;
}

.button {
  box-shadow: var(--shadow-4);
  transition: box-shadow ease 0.6s;
}

.button:hover {
  box-shadow: var(--shadow-1);
  transition: box-shadow ease 0.6s;
}
</style>
