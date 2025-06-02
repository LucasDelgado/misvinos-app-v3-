import { LoginForm } from "@/components/login-form"


export default function AuthPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4 transition-colors">
      <LoginForm />
    </div>
  )
}
