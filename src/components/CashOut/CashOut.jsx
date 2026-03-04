import { LuEyeOff } from "react-icons/lu";
import { FiEye } from "react-icons/fi";
import { useState } from "react";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const CashOut = () => {
  const [showPass, setShowPass] = useState(false);
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const handleCashOut = async (e) => {
    e.preventDefault();
    const form = e.target;
    const agent = form.receiver.value;
    const amount = form.amount.value;
    const pin = form.pin.value;
    const info = { user, agent, amount, pin };
    console.log(info);

    try {
      const { data } = await axiosSecure.post("/cash-out", info);
      if (data.message === "Cash out request successful") {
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
          <h1 className="text-2xl text-center font-semibold mb-10">Cash Out</h1>
          <form
            onSubmit={handleCashOut}
            className="space-y-4 border-2 p-10 rounded-lg bg-sky-200 border-fuchsia-300"
          >
            <div className="flex items-center">
              <label htmlFor="receiver" className="px-4">
                <span>Agent</span>
              </label>
              <input
                required
                type="tel"
                id="receiver"

  return null;
};

export default CashOut;
