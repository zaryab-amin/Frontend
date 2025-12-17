import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  useGetAllOrganizationsQuery,
  useGetOrganizationsQuery,
  useRegisterOrganizationMutation,
} from "../../../features/organization/organizationAPISlice";
import axios from "axios";

const Organization = () => {
  const [name, setName] = useState(null);
  const [email, setEmail] = useState(null);
  const [isValidEmail, setIsValidEmail] = useState(true);
  const [phoneNumber, setPhoneNumber] = useState(null);
  const [address, setAddress] = useState(null);
  const [city, setCity] = useState(null);
  const [country, setCountry] = useState(null);
  const [countries, setCountries] = useState([]);
  const [organization, setOrganization] = useState(null);

  const { data } = useGetAllOrganizationsQuery();

  const [registerOrganization, { isLoading }] =
    useRegisterOrganizationMutation();

  useEffect(() => {
    console.log(data);
    if (data) {
      setOrganization(data.data);
    }
  }, [data]);
  const handleSubmit = async () => {
    try {
      const body = {
        name,
        email,
        phoneNumber,
        address,
        city,
        country,
      };
      console.log(body);
      const resp = await registerOrganization(body).unwrap();
      toast.success(resp.message);
      setAddModal(false);
    } catch (error) {
      console.log(error);
      toast.error(error.data.message);
    }
  };

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get("https://restcountries.com/v3.1/all");
        const sortedCountries = response.data.sort((a, b) =>
          a.name.common.localeCompare(b.name.common)
        );
        console.log(sortedCountries);
        setCountries(sortedCountries);
      } catch (error) {
        console.error("Error fetching countries:", error);
        toast.error("Failed to fetch countries");
      }
    };

    fetchCountries();
  }, []);

  // useEffect(() => {
  //   const fetchCities = async () => {
  //     if (!country) return;
  //     try {
  //       // Replace with the actual API endpoint and query parameter
  //       const response = await axios.get(
  //         `https://api.example.com/cities?country=${country}`
  //       );
  //       setCities(response.data);
  //     } catch (error) {
  //       console.error(`Failed to fetch cities for country ${country}:`, error);
  //       toast.error(`Failed to load cities for ${country}`);
  //     }
  //   };

  //   fetchCities();
  // }, [country]);

  const handleChangeEmail = (e) => {
    const { value } = e.target;

    const emailRegex = /^(?!.*@gmail)[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
    const isValidEmail = emailRegex.test(value);
    setIsValidEmail(isValidEmail);
    setEmail(value);
  };

  const handleCountryChange = (e) => {
    setCountry(e.target.value);
    setCity("");
  };

  return (
    <div className="md:p-8 p-4 w-full sm:h-[90vh] lg:h-full bg-inputBg">
      <h1 className="md:text-[21px] text-xl text-heading font-bold mb-8">
        Apply for Organization
      </h1>

      {organization !== null ? (
        <div className=" px-4 py-8">
          <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
            <div className="flex ">
              <div className="mb-4 w-[50%]">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Name:
                </label>
                <span className="text-gray-800">{organization?.name}</span>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Email:
                </label>
                <span className="text-gray-800">{organization?.email}</span>
              </div>
            </div>
            <div className="flex">
              <div className="mb-4 w-[50%]">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Phone Number:
                </label>
                <span className="text-gray-800">
                  {organization?.phoneNumber}
                </span>
              </div>
              <div className="mb-4 w-[50%]">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Verified:
                </label>
                {organization?.isVerified === false ? (
                  <span className="text-red font-bold">Pending</span>
                ) : (
                  <span className="text-green-700 font-bold">Verified</span>
                )}
              </div>
            </div>

            <div className="flex">
              <div className="mb-4 w-[50%]">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Address:
                </label>
                <span className="text-gray-800">{organization?.address}</span>
              </div>
              <div className="mb-4 w-[50%]">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Active:
                </label>
                {organization?.isActive === false ? (
                  <span className="text-red font-bold">Disabled</span>
                ) : (
                  <span className="text-green-700 font-bold">Verified</span>
                )}
              </div>
            </div>
            <div className="flex">
              <div className="mb-4 w-[50%]">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  City:
                </label>
                <span className="text-gray-800">{organization?.city}</span>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Country:
                </label>
                <span className="text-gray-800">{organization?.country}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form className="px-[10%] w-[100%]">
          <div className="flex flex-col flex-wrap mb-4">
            <div className="w-full  px-3 mb-6 md:mb-0">
              <label className="block font-bold mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border py-2 px-3 w-full rounded-lg "
              />
            </div>
            <div className="w-full px-3 my-4">
              <label className="block font-bold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={handleChangeEmail}
                className={`border-[1px] py-2 px-3 w-full rounded-lg ${
                  isValidEmail === false ? "border-red-500" : "border-black"
                } `}
              />
              {isValidEmail === false && (
                <p className="text-red text-sm mt-1">
                  Please enter a valid email address.
                </p>
              )}
            </div>
            <div className="w-full  px-3 mb-6 md:mb-0">
              <label className="block font-bold mb-2">Phone Number</label>
              <input
                type="text"
                name="phoneNumber"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="border py-2 px-3 w-full rounded-lg "
              />
            </div>
            <div className="w-full px-3 my-2">
              <label className="block font-bold mb-2">Country</label>
              <select
                name="country"
                value={country}
                onChange={handleCountryChange}
                className="border py-2 px-3 w-full rounded-lg "
              >
                <option value="">Select a Country</option>
                {countries.map((country) => (
                  <option key={country.code} value={country.name.common}>
                    {country.name.common}
                  </option>
                ))}
              </select>
            </div>
            <div className="w-full px-3 my-2">
              <label className="block font-bold mb-2">City</label>
              <input
                type="text"
                name="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="border py-2 px-3 w-full rounded-lg "
              />
            </div>
            <div className="w-full px-3 my-2">
              <label className="block font-bold mb-2">Address</label>
              <input
                type="text"
                name="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="border py-2 px-3 w-full rounded-lg "
              />
            </div>
          </div>
          <div className="flex justify-end px-4">
            <button
              type="button"
              className=" bg-white border-[1px] border-red w-[20%] rounded-md text-red mx-2"
              onClick={() => setAddModal(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className=" w-[20%] bg-violet py-[1.5%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center"
            >
              {isLoading ? (
                <svg
                  className="animate-spin h-5 w-5 mr-3 text-gray-500"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <circle
                    className="animate-spin spinner"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                </svg>
              ) : (
                <p className="text-[15px] font-medium">Submit</p>
              )}
            </button>
          </div>
          <ToastContainer
            position="bottom-center"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
          />
        </form>
      )}
    </div>
  );
};

export default Organization;
