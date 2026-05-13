interface EmptyStateProps {
  message: string;
}
function Empty({ message }: EmptyStateProps) {
  return <h2 className="text-white">Start Adding Some {message}.</h2>;
}

export default Empty;
