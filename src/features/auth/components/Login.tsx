import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { loginInputSchema, type LoginInput } from "../schemas/loginInput";
import { handleLogin } from "../services/handleLogin";
import { getApiErrorMessage } from "../../../lib/axios";
import { useToast } from "../../../app/providers/ToastProvider";
import Button from "../../../shared/components/Button";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { success } = useToast();
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginInputSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (input: LoginInput) => {
    clearErrors("root.server");

    try {
      await handleLogin(input);
      success("Login successful.");
      navigate("/");
    } catch (error: unknown) {
      setError("root.server", {
        message: getApiErrorMessage(
          error,
          "Unable to log in. Please try again.",
        ),
      });
    }
  };

  return (
    <div className="w-[min(92vw,360px)] overflow-hidden rounded-sm bg-white shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
      <header
        className="flex h-[128px] items-center justify-center gap-2 bg-cover bg-center bg-no-repeat text-white"
        style={{
          backgroundImage:
            "url('/backgroundImages/Background login 1 (1).png'), radial-gradient(130.14% 50% at 50% 50%, #0A5D5C 0%, #282829 100%)",
        }}
      ></header>

      <form
        className="flex flex-col gap-5 px-8 py-7"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <label className="flex flex-col gap-1.5 text-sm">
          <span>
            <span className="text-[#290105]">Email</span>
            <span className="text-[#4f6671]">*</span>
          </span>
          <input
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="h-11 w-full rounded-sm border border-transparent bg-[#f5f5f5] px-3 text-sm text-slate-800 outline-none focus:border-[#20a3b4]"
            {...register("email")}
          />
          {errors.email && (
            <span
              id="email-error"
              className="text-xs text-red-600"
              role="alert"
            >
              {errors.email.message}
            </span>
          )}
        </label>

        <label className="flex flex-col gap-1.5 text-sm">
          <span>
            <span className="text-slate-500">Password</span>
            <span className="text-[#190104]">*</span>
          </span>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="********"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
              className="h-11 w-full rounded-sm border border-transparent bg-[#f5f5f5] px-3 pr-12 text-sm text-slate-800 outline-none focus:border-[#20a3b4]"
              {...register("password")}
            />
            <Button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((visible) => !visible)}
              className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-slate-700"
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </Button>
          </div>
          {errors.password && (
            <span
              id="password-error"
              className="text-xs text-red-600"
              role="alert"
            >
              {errors.password.message}
            </span>
          )}
        </label>

        {errors.root?.server && (
          <p className="text-sm text-red-600" role="alert">
            {errors.root.server.message}
          </p>
        )}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 h-12 w-full rounded-md bg-[#20a3b4] text-base font-medium text-white transition-colors hover:bg-[#198f9e] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </Button>
      </form>
    </div>
  );
};

export default Login;
