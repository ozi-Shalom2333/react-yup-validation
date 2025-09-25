import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const SUPPORTED_FORMATS = ["image/jpeg", "image/png"];
const FILE_SIZE_LIMIT = 2 * 1024 * 1024; // 2 MB

const schema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(8, "Password must be at least 8 characters").required("Password is required"),
  confirmPassword: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref("password")], "Passwords must match"),
  profile: Yup.mixed()
    .required("Profile picture is required")
    .test("fileSize", "File is too large", value =>
      value && value[0] && value[0].size <= FILE_SIZE_LIMIT
    )
    .test("fileType", "Unsupported File Format", value =>
      value && value[0] && SUPPORTED_FORMATS.includes(value[0].type)
    ),
});

export default function SignupWithPictureAndConfirm() {
  const [preview, setPreview] = useState(null);

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  // Image preview logic
  const profileFile = watch("profile");
  useEffect(() => {
    if (profileFile && profileFile[0]) {
      const url = URL.createObjectURL(profileFile[0]);
      setPreview(url);
      return () => URL.revokeObjectURL(url); 
    }
    setPreview(null);
  }, [profileFile]);

  const onSubmit = (data) => {
    alert("Signed up! Check your data in the console.");
    console.log(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <form
        className="max-w-md w-full bg-white rounded-xl shadow-xl p-8 space-y-6"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h2 className="text-2xl font-bold text-center text-indigo-800">Create Account</h2>
          {preview && (
            <div className="mt-4 flex justify-center">
              <img
                src={preview}
                alt="preview"
                className="h-24 w-24 rounded-full object-cover border-2 border-indigo-400 shadow"
              />
            </div>
          )}
        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            {...register("name")}
          />
          {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            {...register("email")}
          />
          {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              {...register("password")}
            />
            {errors.password && <p className="text-red-600 text-xs mt-1">{errors.password.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
            <input
              type="password"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && <p className="text-red-600 text-xs mt-1">{errors.confirmPassword.message}</p>}
          </div>
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700" htmlFor="profile">Profile Picture</label>
          <input
            id="profile"
            type="file"
            accept="image/jpeg,image/png"
            className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none"
            {...register("profile")}
          />
          <p className="mt-1 text-sm text-gray-500">JPEG or PNG, max size 2MB.</p>
          {errors.profile && <p className="text-red-600 text-xs mt-1">{errors.profile.message}</p>}
         
        </div>

        <button
          type="submit"
          className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-md shadow-sm hover:bg-indigo-700 transition"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}
