import { login, signup } from "./actions";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-2 text-center">Solopreneur OS</h1>
        <p className="text-gray-500 text-center mb-8">Sign in to your portal</p>

        <form className="flex flex-col gap-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="••••••••"
              className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              formAction={login}
              className="flex-1 bg-black text-white rounded-md py-2 text-sm font-medium hover:bg-gray-800 transition-colors"
            >
              Sign in
            </button>
            <button
              formAction={signup}
              className="flex-1 border rounded-md py-2 text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Sign up
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
