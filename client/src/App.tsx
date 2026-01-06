import { RegisterForm } from "./components/registerForm";
import { PatientsDetailsTable } from "./components/patientsDetailsTable";

export default function App() {
  return (
    <main className="min-h-screen bg-white px-4 py-12 dark:bg-gray-900">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
          Patient Registration System
        </h1>
      </div>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
          <RegisterForm />
        </div>
        <div className="lg:col-span-7">
          <PatientsDetailsTable />
        </div>
      </div>
    </main>
  );
}
