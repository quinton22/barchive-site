<script setup lang="ts">
useSeoMeta({
  title: 'Delete your data',
  description: 'How to delete your Barchive account and the data tied to it.',
});
</script>

<template>
  <UContainer class="py-12">
    <UPageHeader
      title="Delete User Data"
      description="How to delete your user data from the Barchive app."
    />
    <div class="mt-8 max-w-3xl space-y-4">
      <p>
        Please note that this action is irreversible and will permanently remove
        all your data from our servers. If you have any questions or concerns,
        please contact us at
        <ULink
          :to="`mailto:${contactEmails.support}`"
          class="text-primary underline"
          >{{ contactEmails.support }}</ULink
        >.
      </p>
      <p>
        First, go to the in app settings, then select <i>Delete account</i> as
        shown below. You may be asked to sign in again to confirm.
      </p>
      <p>
        Deleting your account permanently removes your account, collections,
        ratings, notes, profile, friends, and the other data listed in our
        <ULink to="/privacy-policy" class="text-primary underline"
          >Privacy Policy</ULink
        >. If you signed in with Apple, the app's access to your Apple ID is
        also revoked. Deleting your account does not cancel a subscription;
        cancel it in your Apple ID or Google Play settings.
      </p>
    </div>
    <div class="mt-8 flex flex-wrap gap-6">
      <PhoneShot
        path="/help/deleteAccountHome.png"
        alt="Barchive home screen with arrow pointing to settings"
        class="max-w-56 rounded-4xl border-4 border-default shadow-xl"
        :height="400"
        :width="'auto'"
      />

      <PhoneShot
        path="/help/deleteAccountSettings.png"
        alt="Barchive settings screen with arrow pointing to the edit account button"
        class="max-w-56 rounded-4xl border-4 border-default shadow-xl"
        :height="400"
        :width="'auto'"
      />
      <PhoneShot
        path="/help/deleteAccount.png"
        alt="Barchive settings screen with arrow pointing to delete account button"
        class="max-w-56 rounded-4xl border-4 border-default shadow-xl"
        :height="400"
        :width="'auto'"
      />
    </div>
  </UContainer>
</template>
