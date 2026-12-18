<script setup lang="ts">
import type { FormError, FormSubmitEvent } from '@nuxt/ui'

type SignupState = {
  firstName: string
  lastName: string
  email: string
  os: '' | 'android' | 'ios'
}

const state = reactive<SignupState>({ firstName: '', lastName: '', email: '', os: '' })
const submitting = ref(false)
const toast = useToast()

const osOptions = [
  { label: 'Android', value: 'android' },
  { label: 'iOS', value: 'ios' },
]

const validate = (s: Partial<SignupState>): FormError[] => {
  const errors: FormError[] = []
  if (!s.firstName?.trim()) errors.push({ name: 'firstName', message: 'Enter your first name.' })
  if (!s.lastName?.trim()) errors.push({ name: 'lastName', message: 'Enter your last name.' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email ?? '')) errors.push({ name: 'email', message: 'Enter a valid email address.' })
  if (s.os !== 'android' && s.os !== 'ios') errors.push({ name: 'os', message: 'Pick your phone.' })
  return errors
}

// Writes to the same `barchiveSignup` collection the old qbitcore page used:
// one document per anonymous user, so each browser can submit once.
const onSubmit = async (event: FormSubmitEvent<SignupState>) => {
  submitting.value = true
  try {
    const [{ getAuth, signInAnonymously }, { doc, getFirestore, serverTimestamp, setDoc }] = await Promise.all([
      import('firebase/auth'),
      import('firebase/firestore/lite'),
    ])
    const app = getQbitcoreApp()
    const cred = await signInAnonymously(getAuth(app))
    await setDoc(doc(getFirestore(app), 'barchiveSignup', cred.user.uid), {
      firstName: event.data.firstName.trim(),
      lastName: event.data.lastName.trim(),
      email: event.data.email.trim(),
      os: event.data.os,
      timestamp: serverTimestamp(),
      type: 'closedBeta',
    })
    toast.add({
      title: 'Thank you for your interest!',
      description: 'If there are spots open, you will receive an email with instructions on how to install the beta.',
      color: 'success',
    })
  }
  catch (e) {
    console.warn(e)
    toast.add({
      title: 'Something went wrong',
      description: 'There was an error submitting your email. Only one submission is allowed.',
      color: 'error',
    })
  }
  finally {
    submitting.value = false
  }
}
</script>

<template>
  <UForm :state="state" :validate="validate" class="grid gap-4 sm:grid-cols-2" @submit="onSubmit">
    <UFormField label="First name" name="firstName">
      <UInput v-model="state.firstName" autocomplete="given-name" class="w-full" />
    </UFormField>
    <UFormField label="Last name" name="lastName">
      <UInput v-model="state.lastName" autocomplete="family-name" class="w-full" />
    </UFormField>
    <UFormField label="Email" name="email" class="sm:col-span-2">
      <UInput v-model="state.email" type="email" autocomplete="email" class="w-full" />
    </UFormField>
    <UFormField label="Phone" name="os" class="sm:col-span-2">
      <URadioGroup v-model="state.os" :items="osOptions" orientation="horizontal" />
    </UFormField>
    <div class="sm:col-span-2">
      <UButton type="submit" label="Request early access" :loading="submitting" />
    </div>
  </UForm>
</template>
