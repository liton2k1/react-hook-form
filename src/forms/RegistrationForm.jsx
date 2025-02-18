import { useFieldArray, useForm } from "react-hook-form";
import Field from "../components/Field";
import FieldSet from "../components/FieldSet";

const RegistrationForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    control,
  } = useForm();

  const { fields, append, remove } = useFieldArray({
    name: "socials",
    control,
  });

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
        <FieldSet label="Enter register details">
          <div className="flex justify-between items-center">
            <Field label="Full Name" error={errors.f_name}>
              <input
                {...register("f_name", { required: "Full Name is required" })}
                className={`p-2 focus:outline-none border border-box w-full rounded-md ${
                  errors.f_name ? "border-red-600" : "border-gray-300"
                }`}
                type="text"
                name="f_name"
                id="f_name"
                placeholder="Enter Full Name"
              />
            </Field>
            <Field label="Age" error={errors.age}>
              <input
                {...register("age", { required: "Age is required" })}
                className={`p-2 focus:outline-none border border-box w-full rounded-md ${
                  errors.age ? "border-red-600" : "border-gray-300"
                }`}
                type="number"
                name="age"
                id="age"
                placeholder="Enter your age"
              />
            </Field>
          </div>
          <div className="flex justify-between items-center">
            <Field label="Email" error={errors.email}>
              <input
                {...register("email", { required: "Email is required" })}
                className={`p-2 focus:outline-none border border-box w-full rounded-md ${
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
                className={`p-2 focus:outline-none border border-box w-full rounded-md ${
                  errors.password ? "border-red-600" : "border-gray-300"
                }`}
                type="password"
                name="password"
                id="password"
                placeholder="Enter Password"
              />
            </Field>
          </div>
          <FieldSet>
            {fields.map((field, index) => {
              return (
                <div
                  key={field.id}
                  className="flex justify-between items-center"
                >
                  <Field label="Social Name">
                    <input
                      className="p-2 focus:outline-none border border-box w-full rounded-md"
                      type="text"
                      {...register(`socials [${index}].name`)}
                      name={`socials [${index}].name`}
                      id={`socials [${index}].name`}
                      placeholder="Enter Full Name"
                    />
                  </Field>

                  <Field label="Social Url">
                    <input
                      className="p-2 focus:outline-none border border-box w-full rounded-md"
                      type="text"
                      {...register(`socials [${index}].url`)}
                      name={`socials [${index}].url`}
                      id={`socials [${index}].url`}
                      placeholder="Enter url"
                    />
                  </Field>
                  <button
                    onClick={() => remove(index)}
                    className="text-red-600 mt-8 mr-2 text-2xl cursor-pointer"
                  >
                    &#8722;
                  </button>
                </div>
              );
            })}
            <button
              className="text-md text-white py-2 rounded-md bg-purple-600 cursor-pointer mt-5"
              onClick={() => append({ name: "", url: "" })}
            >
              Add
            </button>
          </FieldSet>

          <div>{errors?.root?.random?.message}</div>

          <Field>
            <button className="w-full text-md text-white py-2 rounded-md bg-purple-600 cursor-pointer">
              Register
            </button>
          </Field>
        </FieldSet>
      </form>
    </div>
  );
};

export default RegistrationForm;
