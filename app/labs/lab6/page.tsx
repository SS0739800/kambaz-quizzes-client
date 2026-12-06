import Connection from "./Connection";
import Todos from "./Todos";
import Users from "./Users";

export default function Lab6() {
  return (
    <div id="wd-lab6" className="space-y-6 p-2">
      <h2 className="text-2xl font-semibold">Lab 6</h2>
      <Connection />
      <hr />
      <Todos />
      <hr />
      <Users />
    </div>
  );
}
