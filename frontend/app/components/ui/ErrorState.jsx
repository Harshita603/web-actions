import Button from "./Button";

export default function ErrorState({ title = "Something went wrong", message, onRetry }) {
  return (
    <div role="alert" className="wrap py-20 text-center">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      {message && <p className="mt-3 text-grey">{message}</p>}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {onRetry && <Button onClick={onRetry}>Try again</Button>}
        <Button href="/" variant="secondary">Go to the home page</Button>
      </div>
    </div>
  );
}
