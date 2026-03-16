import { LuEyeOff } from "react-icons/lu";
import { FiEye } from "react-icons/fi";
import { useState } from "react";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const CashIn = () => {
  const [showPass, setShowPass] = useState(false);
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const handleCashIn = async (e) => {
    e.preventDefault();
    const form = e.target;
    const agent = form.agent.value;
    const amount = form.amount.value;
    const pin = form.pin.value;
    const info = { user, agent, amount, pin };
    console.log(info);

    try {
      const { data } = await axiosSecure.post("/cash-in", info);
      if (data.message === "Request send successful") {
        Swal.fire({
          position: "top",
          icon: "success",
          title: data?.message,
          showConfirmButton: false,
          timer: 1500,
        });
        form.reset();
      }
    } catch (error) {
      Swal.fire({
        position: "top",
        icon: "warning",
        title: error?.response?.data?.message,
        showConfirmButton: false,
        timer: 1500,
      });
    }
  };
  return (
    <div>
      {user?.Status === "Approved" ? (
        <div className="max-w-lg m-auto mt-20">
          <h1 className="text-2xl text-center font-semibold mb-10">Cash In</h1>
          <form
            onSubmit={handleCashIn}
            className="space-y-4 border-2 border-blue-300  p-10 rounded-lg bg-fuchsia-200"
          >
            <div className="flex items-center">
              <label htmlFor="Agent" className="px-4">
                <span>Agent</span>
              </label>
              <input
                required
                type="tel"
                id="Agent"

  return null;
};

export default CashIn;
