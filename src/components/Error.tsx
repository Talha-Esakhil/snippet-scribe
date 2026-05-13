interface ErrorProps {
  error: string;
}

function Error({ error }: ErrorProps) {
  return <p className="bg-white text-red-500 rounded-sm">{error}</p>;
}

export default Error;
