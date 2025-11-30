import Button from "@/components/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/Card";
import Input from "@/components/Input";

function page() {
  return (
    <main className="pt-30 p-10 grid grid-cols-3 gap-4">
      <div className="flex flex-col space-y-3">
        <h2 className="font-bold">Buttons:</h2>
        <Button variant="default">Default</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="outline">Outline</Button>
      </div>
      <div className="flex flex-col space-y-3">
        <h2 className="font-bold">Card:</h2>
        <Card>
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
            <CardDescription>Card Description</CardDescription>
          </CardHeader>
          <CardContent>Card Content</CardContent>
          <CardFooter>Card Footer</CardFooter>
        </Card>
      </div>
      <div className="flex flex-col space-y-3">
        <h2 className="font-bold">Input:</h2>
        <Input name="name" type="text" placeholder="Input" />
        <Input name="file" type="file" />
      </div>
    </main>
  );
}

export default page;
