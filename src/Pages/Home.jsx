import { useEffect, useState } from "react";
import { getItemName } from "./setItem";

export function Home() {
  const [name, setUser] = useState({ name: "" });

  useEffect(() => {
    setUser({ name: getItemName()  || "GUEST" });
  }, []);

  return <h1>Welcome {name.name} to home page</h1>;
}
