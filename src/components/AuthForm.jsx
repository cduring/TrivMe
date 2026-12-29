import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { useSignIn, useSignUp, useSignInGoogle } from "../hooks/useAuth";
import Button from "./Button";
import CueCard from "./CueCard";
import FormRow from "./FormRow";
import { Input } from "./Input";
import Kicker from "./Kicker";
import Logo from "./Logo";
import Marquee from "./Marquee";

const COPY = {
  login: {
    welcome: "Welcome back to the",
    pitch: "Log in to write shows, host games and keep your standings.",
    title: "Log in",
    google: "Log in with Google",
    submit: "Log in",
    submitting: "Logging in...",
    switchText: "New here?",
    switchLabel: "Sign up",
    switchTo: "/signup",
  },
  signup: {
    welcome: "Take your place in the",
    pitch: "Sign up to write your own shows with AI and host them for friends.",
    title: "Sign up",
    google: "Sign up with Google",
    submit: "Sign up",
    submitting: "Signing up...",
    switchText: "Already have an account?",
    switchLabel: "Log in",
    switchTo: "/login",
  },
};

function AuthForm({ mode = "login" }) {
  const isSignup = mode === "signup";
  const copy = COPY[mode];
  const { signIn, isSigningIn } = useSignIn();
  const { signInGoogle, isSigningInGoogle } = useSignInGoogle();
  const { signUp, isSigningUp } = useSignUp();
  const navigate = useNavigate();

  const isSubmitting = isSigningIn || isSigningUp;
  const isBusy = isSubmitting || isSigningInGoogle;

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm();

  function onSubmit({ email, password }) {
    const authenticate = isSignup ? signUp : signIn;
    authenticate({ email, password }, { onSuccess: () => navigate("/") });
  }

  return (
    <div className="mx-auto flex w-full max-w-stage flex-1 flex-col gap-9 p-3 lg:flex-row lg:gap-10">
      <Marquee
        bulbs={14}
        className="flex flex-col gap-5 px-6 pt-6 pb-7 lg:flex-1 lg:px-11 lg:pt-7 lg:pb-11"
      >
        <div className="flex lg:mt-3">
          <Logo badge="ON AIR" to="/" />
        </div>
        <h1 className="font-display text-headline leading-[1.04] lg:mt-auto">
          {copy.welcome} <span className="text-spotlight">studio.</span>
        </h1>
        <p className="max-w-110 text-lead text-pretty text-soft max-sm:hidden">
          {copy.pitch}
        </p>
      </Marquee>

      <div className="mx-auto flex w-full max-w-120 flex-col justify-center gap-5.5">
        <div className="flex flex-col gap-1.5">
          <Kicker>Contestant check-in</Kicker>
          <h2 className="font-display text-section leading-tight">
            {copy.title}
          </h2>
        </div>

        <Button
          variant="plain"
          size="lg"
          className="gap-3"
          disabled={isBusy}
          onClick={() => signInGoogle()}
        >
          <FcGoogle aria-hidden="true" className="size-5" />
          {copy.google}
        </Button>

        <div
          aria-hidden="true"
          className="flex items-center gap-3.5 font-display text-xs text-faint before:h-px before:flex-1 before:bg-line-soft after:h-px after:flex-1 after:bg-line-soft"
        >
          OR
        </div>

        <CueCard
          as="form"
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 p-6"
        >
          <FormRow label="Email" error={errors.email?.message}>
            <Input
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
              {...register("email", {
                required: "Enter your email",
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: "That doesn't look like an email address",
                },
              })}
            />
          </FormRow>

          <FormRow label="Password" error={errors.password?.message}>
            <Input
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              placeholder={
                isSignup ? "Create a strong password" : "Your password"
              }
              aria-invalid={!!errors.password}
              {...register("password", {
                required: isSignup
                  ? "Choose a password"
                  : "Enter your password",
                minLength: {
                  value: 6,
                  message: "Passwords have at least 6 characters",
                },
              })}
            />
          </FormRow>

          {isSignup && (
            <FormRow
              label="Confirm password"
              error={errors.passwordConfirm?.message}
            >
              <Input
                type="password"
                autoComplete="new-password"
                placeholder="Same password again"
                aria-invalid={!!errors.passwordConfirm}
                {...register("passwordConfirm", {
                  required: "Enter your password again",
                  validate: (value) =>
                    value === getValues("password") || "Passwords do not match",
                })}
              />
            </FormRow>
          )}

          <Button
            type="submit"
            variant="buzzer"
            size="lg"
            className="mt-1"
            disabled={isBusy}
          >
            {isSubmitting ? copy.submitting : copy.submit}
          </Button>
        </CueCard>

        <p className="text-center text-base text-soft">
          {copy.switchText}{" "}
          <Link
            to={copy.switchTo}
            className="inline-block py-2 font-extrabold text-spotlight underline hover:text-spotlight-soft"
          >
            {copy.switchLabel}
          </Link>
        </p>
      </div>
    </div>
  );
}

export default AuthForm;
