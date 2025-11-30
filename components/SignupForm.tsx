"use client";

import { SubmitHandler, useForm } from "react-hook-form";
import Button from "./Button";
import { CardContent, CardFooter } from "./Card";
import Input from "./Input";

interface IFormInput {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

function SignupForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    clearErrors,
  } = useForm<IFormInput>();

  // handle submit
  const onSubmit: SubmitHandler<IFormInput> = function (data) {
    console.log(data);
  };

  // handle reset
  const onReset = function () {
    reset();
    clearErrors();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <CardContent className="space-y-1.5 mb-6">
        {/* name input */}
        <div className="h-16">
          <Input
            type="text"
            placeholder="Name"
            {...register("name", {
              required: { value: true, message: "This field is required" },
              maxLength: {
                value: 20,
                message: "Maximum number of charecters is 20",
              },
            })}
          />
          {errors?.name && (
            <span className="text-red-500 text-sm">
              {errors?.name?.message}
            </span>
          )}
        </div>

        {/* email input */}
        <div className="h-16">
          <Input
            type="text"
            placeholder="Email"
            {...register("email", {
              required: { value: true, message: "This field is required" },
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Please enter a valid email address",
              },
            })}
          />
          {errors?.email && (
            <span className="text-red-500 text-sm">
              {errors?.email?.message}
            </span>
          )}
        </div>

        {/* password input */}
        <div className="h-16">
          <Input
            type="password"
            placeholder="Password"
            {...register("password", {
              required: { value: true, message: "This field is required" },
              minLength: {
                value: 8,
                message: "Minimum number of charecters is 8",
              },
            })}
          />
          {errors?.password && (
            <span className="text-red-500 text-sm">
              {errors?.password?.message}
            </span>
          )}
        </div>

        {/* confirm password input */}
        <div className="h-16">
          <Input
            type="password"
            placeholder="Confirm Password"
            {...register("confirmPassword", {
              required: { value: true, message: "This field is required" },
              validate: {
                checkIsEqual: (confirmPassword, { password }) => {
                  if (confirmPassword !== password) return "Incorrect match";
                },
              },
            })}
          />
          {errors?.confirmPassword && (
            <span className="text-red-500 text-sm">
              {errors?.confirmPassword?.message}
            </span>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex-col space-y-2">
        <Button variant="default" type="submit" className="w-full">
          Submit
        </Button>
        <Button
          variant="outline"
          type="button"
          className="w-full"
          onClick={onReset}
        >
          Reset
        </Button>
        <p className="w-full text-center">
          Have an account?{" "}
          <span className="text-primary hover:underline cursor-pointer">
            login
          </span>
        </p>
      </CardFooter>
    </form>
  );
}

export default SignupForm;
