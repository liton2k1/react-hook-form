import { useForm } from "react-hook-form";
import Field from "../components/Field";
import FieldSet from "../components/FieldSet";

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm();

  const submitForm = (FormData) => {
    console.log(FormData);

    const user = { email: "x@gmail.com", password: "11111111" };

    const found =
      FormData.email === user.email && FormData.password === user.password;

    if (!found) {
      setError("root.random", {
        message: `User with email '${FormData.email}' is not found`,
        type: "random",
      });
    }
  };
  return (
    <div className="flex justify-center items-center mt-20">
      <form
        onSubmit={handleSubmit(submitForm)}
        className="bg-white p-5 shadow-md rounded-md"
      >
        <FieldSet label="Enter login details">
          <Field label="Email" error={errors.email}>
            <input
              {...register("email", { required: "Email is required" })}
              className={`p-2 focus:outline-none border border-box w-[300px] rounded-md ${
                errors.email ? "border-red-600" : "border-gray-300"
              }`}
              type="email"
              name="email"
              id="email"
              placeholder="Enter email address"
            />
          </Field>

          <Field label="Password" error={errors.password}>
            <input
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Your password must be at least 8 characters",
                },
              })}
              className={`p-2 focus:outline-none border border-box w-[300px] rounded-md ${
                errors.password ? "border-red-600" : "border-gray-300"
              }`}
              type="password"
              name="password"
              id="password"
              placeholder="Enter Password"
            />
          </Field>

          <div>{errors?.root?.random?.message}</div>

          <Field>
            <button className="w-full text-md text-white px-6 py-2 border rounded-md bg-purple-600 cursor-pointer">
              Login
            </button>
          </Field>
        </FieldSet>
      </form>
    </div>
  );
};

export default LoginForm;
