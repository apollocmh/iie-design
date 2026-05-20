<script setup lang="ts">
import { ref } from 'vue'
import {
  Button,
  Input,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  Badge,
} from '@iie-design/ui'
import { useTheme } from '@iie-design/hooks'

const { isDark, setTheme } = useTheme()
const inputValue = ref('')
const loading = ref(false)

function handleClick() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 2000)
}
</script>

<template>
  <div class="min-h-screen bg-background p-8">
    <div class="mx-auto max-w-4xl space-y-8">
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold text-foreground">IIE Design Playground</h1>
        <div class="flex gap-2">
          <Button variant="outline" @click="setTheme('light')">Light</Button>
          <Button variant="outline" @click="setTheme('dark')">Dark</Button>
          <Button variant="outline" @click="setTheme('system')">System</Button>
        </div>
      </div>

      <div class="flex items-center gap-4">
        <Badge variant="default">Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Badge variant="outline">Outline</Badge>
      </div>

      <div class="text-sm text-muted-foreground">
        Current theme: {{ isDark ? 'Dark' : 'Light' }}
      </div>

      <div class="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Button Component</CardTitle>
            <CardDescription>Various button variants and states</CardDescription>
          </CardHeader>
          <CardContent class="flex flex-wrap gap-4">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button :loading="loading" @click="handleClick">
              {{ loading ? 'Loading...' : 'Click me' }}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Input Component</CardTitle>
            <CardDescription>Text input with v-model binding</CardDescription>
          </CardHeader>
          <CardContent class="space-y-4">
            <Input v-model="inputValue" placeholder="Type something..." />
            <p class="text-sm text-muted-foreground">Value: {{ inputValue }}</p>
            <Input disabled placeholder="Disabled input" />
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>
