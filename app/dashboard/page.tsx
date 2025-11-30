import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/Card";

interface user {
  address: { city: string; street: string; suite: string; zipcode: string };
  company: {
    bs: string;
    catchPhrase: string;
    name: string;
  };
  email: string;
  id: number;
  name: string;
  phone: string;
  username: string;
  website: string;
}

async function page() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    next: { revalidate: 120 },
  });
  const users: user[] = await res.json();
  return (
    <div className="grid grid-cols-3 gap-3 pt-30 p-10 ">
      {users.map(user => (
        <Card key={user.id} className="h-fit">
          <CardHeader>
            <CardTitle>{user.name}</CardTitle>
            <CardDescription>{user.email}</CardDescription>
          </CardHeader>
          <CardContent>
            <p>city: {user.address.city}</p>
            <p>address: {user.address.street}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default page;
