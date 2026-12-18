<script setup lang="ts">
useSeoMeta({ title: 'Support', description: 'Answers to common questions about Barchive and how to contact support.' })

const faqs = [
  {
    label: 'When will the app be available to download?',
    content: 'As soon as we can give you a great product! Check back here regularly, or sign up for the closed beta on the home page.',
  },
  {
    label: 'How can I delete my data?',
    slot: 'delete' as const,
  },
  {
    label: 'How can I report content or a user?',
    content: 'In the app, use the report option on the content or profile. You can also block a user at any time. See the EULA for details.',
  },
  {
    label: 'How can I contact support?',
    slot: 'contact' as const,
  },
]
</script>

<template>
  <UContainer class="py-12">
    <UPageHeader title="Support" description="Frequently asked questions about Barchive." />
    <UAccordion :items="faqs" type="multiple" :default-value="['0', '1', '2', '3']" class="mt-8">
      <template #delete-body>
        Deleting your account removes your data. Follow
        <ULink to="/delete-user-data" class="text-primary underline">these instructions</ULink>.
      </template>
      <template #contact-body>
        Email us at
        <ULink :to="`mailto:${contactEmails.support}`" class="text-primary underline">{{ contactEmails.support }}</ULink>.
      </template>
    </UAccordion>
  </UContainer>
</template>
