import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import api from "../lib/api";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
    department: "",
    institute: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const res = await api.post("/auth/register", form);
      alert(res.data.message);
    } catch (err: any) {
      alert(err.response?.data?.detail || "Registration failed");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle>Register</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input name="name" placeholder="Name" onChange={handleChange} />
          <Input name="email" placeholder="Email" onChange={handleChange} />
          <Input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
          />

          <select
            name="role"
            onChange={handleChange}
            className="w-full border rounded-md p-2"
          >
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
            <option value="hod">HOD</option>
          </select>

          <Input
            name="department"
            placeholder="Department"
            onChange={handleChange}
          />
          <Input
            name="institute"
            placeholder="Institute"
            onChange={handleChange}
          />

          <Button className="w-full" onClick={handleSubmit}>
            Register
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}