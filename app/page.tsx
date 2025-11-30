import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/Card";
import SignupForm from "@/components/SignupForm";

export default function Home() {
  return (
    <main className="w-full h-lvh flex items-center justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Signup</CardTitle>
          <CardDescription>Enter your information below</CardDescription>
        </CardHeader>
        <SignupForm />
      </Card>
    </main>
  );
}
